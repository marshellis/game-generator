(()=>{var Dd=0,Mu=1,kd=2;var ra=1,Fd=2,Hr=3,Jn=0,Ri=1,_e=2,Qs=0,Wr=1,oa=2,bu=3,Su=4,rh=5;var gs=100,Ud=101,zd=102,Od=103,Bd=104,Vd=200,Gd=201,oh=202,Hd=203,wu=204,Tu=205,Wd=206,qd=207,ah=208,Xd=209,Yd=210,$d=211,Zd=212,Jd=213,Kd=214,Sl=0,wl=1,Tl=2,kr=3,Al=4,El=5,Cl=6,Rl=7,Au=0,jd=1,Qd=2,Kn=0,Eu=1,Cu=2,Ru=3,Pu=4,Iu=5,Lu=6,Nu=7;var Du=300,xs=301,Os=302,aa=303,la=304,Pl=1e3,fn=1001,Il=1002,Ze=1003,lh=1004;var ku=1005;var si=1006,tp=1007;var tn=1008;var fi=1009,Fu=1010,Uu=1011,qr=1012,hh=1013,gn=1014,Wi=1015,xn=1016,ch=1017,uh=1018,tr=1020,zu=35902,Ou=35899,Bu=1021,Vu=1022,vi=1023,$n=1026,jn=1027,er=1028,fh=1029,Qn=1030,dh=1031;var ph=1033,ha=33776,ca=33777,ua=33778,fa=33779,mh=35840,gh=35841,xh=35842,vh=35843,yh=36196,_h=37492,Mh=37496,bh=37488,Sh=37489,da=37490,wh=37491,Th=37808,Ah=37809,Eh=37810,Ch=37811,Rh=37812,Ph=37813,Ih=37814,Lh=37815,Nh=37816,Dh=37817,kh=37818,Fh=37819,Uh=37820,zh=37821,Oh=36492,Bh=36494,Vh=36495,Gh=36283,Hh=36284,pa=36285,Wh=36286;var Po=2300,Ll=2301,Ml=2302,uu=2303,fu=2400,du=2401,pu=2402;var ep=3200;var Gu=0,ip=1,vs="",Fi="srgb",Ks="srgb-linear",Io="linear",Be="srgb";var bl=7680;var np=519,sp=512,rp=513,op=514,Hu=515,ap=516,lp=517,Wu=518,qu=519,hp=35044,Bn=35048;var Te="300 es",Tn=2e3,Lo=2001;function c0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var u0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(u0.Float16Array=Float16Array);function f0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function No(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cp(){let s=No("canvas");return s.style.display="block",s}var Qf={},Fr=null;function Xu(...s){let t="THREE."+s.shift();Fr?Fr("log",t,...s):console.log(t,...s)}function up(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function me(...s){s=up(s);let t="THREE."+s.shift();if(Fr)Fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function pe(...s){s=up(s);let t="THREE."+s.shift();if(Fr)Fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Yn(...s){let t=s.join(" ");t in Qf||(Qf[t]=!0,me(...s))}function fp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dp={[Sl]:Sl,[Tl]:Cl,[Al]:Al,[kr]:El,[wl]:wl,[Cl]:Tl,[Rl]:Rl,[El]:kr},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,Nl=180/Math.PI;function Xr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Di[s&255]+Di[s>>8&255]+Di[s>>16&255]+Di[s>>24&255]+"-"+Di[t&255]+Di[t>>8&255]+"-"+Di[t>>16&15|64]+Di[t>>24&255]+"-"+Di[e&63|128]+Di[e>>8&255]+"-"+Di[e>>16&255]+Di[e>>24&255]+Di[i&255]+Di[i>>8&255]+Di[i>>16&255]+Di[i>>24&255]).toLowerCase()}function Pe(s,t,e){return Math.max(t,Math.min(e,s))}function d0(s,t){return(s%t+t)%t}function Bc(s,t,e){return(1-e)*s+e*t}function qh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Yu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function p0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function m0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],p=r[o+0],d=r[o+1],f=r[o+2],v=r[o+3];if(u!==v||l!==p||h!==d||c!==f){let m=l*p+h*d+c*f+u*v;m<0&&(p=-p,d=-d,f=-f,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+p*a,h=h*g+d*a,c=c*g+f*a,u=u*g+v*a}else{l=l*g+p*a,h=h*g+d*a,c=c*g+f*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=y,h*=y,c*=y,u*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return t[e]=a*f+c*u+l*d-h*p,t[e+1]=l*f+c*p+h*u-a*d,t[e+2]=h*f+c*d+a*p-l*u,t[e+3]=c*f-a*u-l*p-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(n/2),u=a(r/2),p=l(i/2),d=l(n/2),f=l(r/2);switch(o){case"XYZ":this._x=p*c*u+h*d*f,this._y=h*d*u-p*c*f,this._z=h*c*f+p*d*u,this._w=h*c*u-p*d*f;break;case"YXZ":this._x=p*c*u+h*d*f,this._y=h*d*u-p*c*f,this._z=h*c*f-p*d*u,this._w=h*c*u+p*d*f;break;case"ZXY":this._x=p*c*u-h*d*f,this._y=h*d*u+p*c*f,this._z=h*c*f+p*d*u,this._w=h*c*u-p*d*f;break;case"ZYX":this._x=p*c*u-h*d*f,this._y=h*d*u+p*c*f,this._z=h*c*f-p*d*u,this._w=h*c*u+p*d*f;break;case"YZX":this._x=p*c*u+h*d*f,this._y=h*d*u+p*c*f,this._z=h*c*f-p*d*u,this._w=h*c*u-p*d*f;break;case"XZY":this._x=p*c*u-h*d*f,this._y=h*d*u-p*c*f,this._z=h*c*f+p*d*u,this._w=h*c*u+p*d*f;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-h)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+n*h-r*l,this._y=n*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-n*a,this._w=o*c-i*a-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*n-a*i),c=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=n+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new G,td=new ve,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,h)}set(t,e,i,n,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],p=i[2],d=i[5],f=i[8],v=n[0],m=n[3],g=n[6],y=n[1],_=n[4],b=n[7],M=n[2],w=n[5],x=n[8];return r[0]=o*v+a*y+l*M,r[3]=o*m+a*_+l*w,r[6]=o*g+a*b+l*x,r[1]=h*v+c*y+u*M,r[4]=h*m+c*_+u*w,r[7]=h*g+c*b+u*x,r[2]=p*v+d*y+f*M,r[5]=p*m+d*_+f*w,r[8]=p*g+d*b+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+n*r*h-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,p=a*l-c*r,d=h*r-o*l,f=e*u+i*p+n*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(a*i-n*o)*v,t[3]=p*v,t[4]=(c*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=d*v,t[7]=(i*l-h*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-n*h,n*l,-n*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new ye,ed=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let s={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(n.r=cs(n.r),n.g=cs(n.g),n.b=cs(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(n.r=Dr(n.r),n.g=Dr(n.g),n.b=Dr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vs?Io:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ks]:{primaries:t,whitePoint:i,transfer:Io,toXYZ:ed,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fi},outputColorSpaceConfig:{drawingBufferColorSpace:Fi}},[Fi]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:ed,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fi}}}),s}var Fe=g0();function cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _r,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=No("canvas")),_r.width=t.width,_r.height=t.height;let n=_r.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Hc(n[o].image)):r.push(Hc(n[o]))}else r=Hc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var v0=0,Wc=new G,Gi=class s extends Zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=fn,n=fn,r=si,o=tn,a=vi,l=fi,h=s.DEFAULT_ANISOTROPY,c=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Xr(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pl:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pl:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gi.DEFAULT_IMAGE=null;Gi.DEFAULT_MAPPING=Du;Gi.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],u=l[8],p=l[1],d=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-p)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,b=(d+1)/2,M=(g+1)/2,w=(c+p)/4,x=(u+v)/4,S=(f+m)/4;return _>b&&_>M?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=w/i,r=x/i):b>M?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=S/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=x/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(p-c)*(p-c));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(u-v)/y,this.z=(p-c)/y,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Zn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Do=class extends Gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,h,c,u,p,d,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,h,c,u,p,d,f,v,m)}set(t,e,i,n,r,o,a,l,h,c,u,p,d,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*c,d=o*u,f=a*c,v=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+f*h,e[5]=p-v*h,e[9]=-a*l,e[2]=v-p*h,e[6]=f+d*h,e[10]=o*l}else if(t.order==="YXZ"){let p=l*c,d=l*u,f=h*c,v=h*u;e[0]=p+v*a,e[4]=f*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-f,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*c,d=l*u,f=h*c,v=h*u;e[0]=p-v*a,e[4]=-o*u,e[8]=f+d*a,e[1]=d+f*a,e[5]=o*c,e[9]=v-p*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*c,d=o*u,f=a*c,v=a*u;e[0]=l*c,e[4]=f*h-d,e[8]=p*h+v,e[1]=l*u,e[5]=v*h+p,e[9]=d*h-f,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*h,f=a*l,v=a*h;e[0]=l*c,e[4]=v-p*u,e[8]=f*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*u+f,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,d=o*h,f=a*l,v=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=p*u+v,e[5]=o*c,e[9]=d*u-f,e[2]=f*u-d,e[6]=a*c,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,_0)}lookAt(t,e,i){let n=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Cs.crossVectors(i,cn),Cs.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Cs.crossVectors(i,cn)),Cs.normalize(),Wa.crossVectors(cn,Cs),n[0]=Cs.x,n[4]=Wa.x,n[8]=cn.x,n[1]=Cs.y,n[5]=Wa.y,n[9]=cn.y,n[2]=Cs.z,n[6]=Wa.z,n[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],p=i[9],d=i[13],f=i[2],v=i[6],m=i[10],g=i[14],y=i[3],_=i[7],b=i[11],M=i[15],w=n[0],x=n[4],S=n[8],A=n[12],E=n[1],C=n[5],N=n[9],R=n[13],U=n[2],k=n[6],O=n[10],z=n[14],q=n[3],T=n[7],L=n[11],W=n[15];return r[0]=o*w+a*E+l*U+h*q,r[4]=o*x+a*C+l*k+h*T,r[8]=o*S+a*N+l*O+h*L,r[12]=o*A+a*R+l*z+h*W,r[1]=c*w+u*E+p*U+d*q,r[5]=c*x+u*C+p*k+d*T,r[9]=c*S+u*N+p*O+d*L,r[13]=c*A+u*R+p*z+d*W,r[2]=f*w+v*E+m*U+g*q,r[6]=f*x+v*C+m*k+g*T,r[10]=f*S+v*N+m*O+g*L,r[14]=f*A+v*R+m*z+g*W,r[3]=y*w+_*E+b*U+M*q,r[7]=y*x+_*C+b*k+M*T,r[11]=y*S+_*N+b*O+M*L,r[15]=y*A+_*R+b*z+M*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],d=t[14],f=t[3],v=t[7],m=t[11],g=t[15],y=l*d-h*p,_=a*d-h*u,b=a*p-l*u,M=o*d-h*c,w=o*p-l*c,x=o*u-a*c;return e*(v*y-m*_+g*b)-i*(f*y-m*M+g*w)+n*(f*_-v*M+g*x)-r*(f*b-v*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-i*(r*c-a*l)+n*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],d=t[11],f=t[12],v=t[13],m=t[14],g=t[15],y=e*a-i*o,_=e*l-n*o,b=e*h-r*o,M=i*l-n*a,w=i*h-r*a,x=n*h-r*l,S=c*v-u*f,A=c*m-p*f,E=c*g-d*f,C=u*m-p*v,N=u*g-d*v,R=p*g-d*m,U=y*R-_*N+b*C+M*E-w*A+x*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(a*R-l*N+h*C)*k,t[1]=(n*N-i*R-r*C)*k,t[2]=(v*x-m*w+g*M)*k,t[3]=(p*w-u*x-d*M)*k,t[4]=(l*E-o*R-h*A)*k,t[5]=(e*R-n*E+r*A)*k,t[6]=(m*b-f*x-g*_)*k,t[7]=(c*x-p*b+d*_)*k,t[8]=(o*N-a*E+h*S)*k,t[9]=(i*E-e*N-r*S)*k,t[10]=(f*w-v*b+g*y)*k,t[11]=(u*b-c*w-d*y)*k,t[12]=(a*A-o*C-l*S)*k,t[13]=(e*C-i*A+n*S)*k,t[14]=(v*_-f*M-m*y)*k,t[15]=(c*M-u*_+p*y)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-n*l,h*l+n*a,0,h*a+n*l,c*a+i,c*l-n*o,0,h*l-n*a,c*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,p=r*h,d=r*c,f=r*u,v=o*c,m=o*u,g=a*u,y=l*h,_=l*c,b=l*u,M=i.x,w=i.y,x=i.z;return n[0]=(1-(v+g))*M,n[1]=(d+b)*M,n[2]=(f-_)*M,n[3]=0,n[4]=(d-b)*w,n[5]=(1-(p+g))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(f+_)*x,n[9]=(m-y)*x,n[10]=(1-(p+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Mr.set(n[0],n[1],n[2]).length(),a=Mr.set(n[4],n[5],n[6]).length(),l=Mr.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Ln.copy(this);let h=1/o,c=1/a,u=1/l;return Ln.elements[0]*=h,Ln.elements[1]*=h,Ln.elements[2]*=h,Ln.elements[4]*=c,Ln.elements[5]*=c,Ln.elements[6]*=c,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Tn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-n),p=(e+t)/(e-t),d=(i+n)/(i-n),f,v;if(l)f=r/(o-r),v=o*r/(o-r);else if(a===Tn)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Lo)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Tn,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),p=-(e+t)/(e-t),d=-(i+n)/(i-n),f,v;if(l)f=1/(o-r),v=o/(o-r);else if(a===Tn)f=-2/(o-r),v=-(o+r)/(o-r);else if(a===Lo)f=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mr=new G,Ln=new jt,y0=new G(0,0,0),_0=new G(1,1,1),Cs=new G,Wa=new G,cn=new G,nd=new jt,sd=new ve,Ve=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],h=n[5],c=n[9],u=n[2],p=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,rd=new G,br=new ve,rs=new jt,qa=new G,Mo=new G,b0=new G,S0=new ve,od=new G(1,0,0),ad=new G(0,1,0),ld=new G(0,0,1),hd={type:"added"},w0={type:"removed"},Sr={type:"childadded",child:null},qc={type:"childremoved",child:null},Xc=!0,Yc=!0,Ki=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Ve,i=new ve,n=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new ye}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Mo,qa,this.up):rs.lookAt(qa,Mo,this.up),this.quaternion.setFromRotationMatrix(rs),n&&(rs.extractRotation(n.matrixWorld),br.setFromRotationMatrix(rs),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=n,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=t}};Ki.DEFAULT_UP=new G(0,1,0);var Je=class extends Ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=c.position.distanceTo(u.position),d=.02,f=.005;h.inputState.pinching&&p>d+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=d-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function $c(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Fe.workingColorSpace){if(t=d0(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$c(o,r,t+1/3),this.g=$c(o,r,t),this.b=$c(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,n),this}setStyle(t,e=Fi){function i(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fi){let i=pp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fi){return Fe.workingToColorSpace(ki.copy(this),t),Math.round(Pe(ki.r*255,0,255))*65536+Math.round(Pe(ki.g*255,0,255))*256+Math.round(Pe(ki.b*255,0,255))}getHexString(t=Fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(ki.copy(this),e);let i=ki.r,n=ki.g,r=ki.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(ki.copy(this),e),t.r=ki.r,t.g=ki.g,t.b=ki.b,t}getStyle(t=Fi){Fe.workingToColorSpace(ki.copy(this),t);let e=ki.r,i=ki.g,n=ki.b;return t!==Fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Xs),Nn.s===0&&(Nn.h=Xs.h),Xs.s===0&&(Xs.h=Nn.h);let i=Bc(Nn.h,Xs.h,e),n=Bc(Nn.s,Xs.s,e),r=Bc(Nn.l,Xs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ki=new Ae;Ae.NAMES=pp;var Ls=class extends Ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new G,os=new G,Zc=new G,as=new G,wr=new G,Tr=new G,cd=new G,Jc=new G,Kc=new G,jc=new G,Qc=new Ke,tu=new Ke,eu=new Ke,Fo=class s{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Dn.subVectors(t,e),n.cross(Dn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Dn.subVectors(n,e),os.subVectors(i,e),Zc.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(os),l=Dn.dot(Zc),h=os.dot(os),c=os.dot(Zc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(h*l-a*c)*p,f=(o*c-a*l)*p;return r.set(1-d-f,f,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Qc.setScalar(0),tu.setScalar(0),eu.setScalar(0),Qc.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,i),eu.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(tu,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(t,e,i,n){return Dn.subVectors(i,e),os.subVectors(t,e),Dn.cross(os).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Dn.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;wr.subVectors(n,i),Tr.subVectors(r,i),Jc.subVectors(t,i);let l=wr.dot(Jc),h=Tr.dot(Jc);if(l<=0&&h<=0)return e.copy(i);Kc.subVectors(t,n);let c=wr.dot(Kc),u=Tr.dot(Kc);if(c>=0&&u<=c)return e.copy(n);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(i).addScaledVector(wr,o);jc.subVectors(t,r);let d=wr.dot(jc),f=Tr.dot(jc);if(f>=0&&d<=f)return e.copy(r);let v=d*h-l*f;if(v<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(i).addScaledVector(Tr,a);let m=c*f-d*u;if(m<=0&&u-c>=0&&d-f>=0)return cd.subVectors(r,n),a=(u-c)/(u-c+(d-f)),e.copy(n).addScaledVector(cd,a);let g=1/(m+v+p);return o=v*g,a=p*g,e.copy(i).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bo),Ya.subVectors(this.max,bo),Ar.subVectors(t.a,bo),Er.subVectors(t.b,bo),Cr.subVectors(t.c,bo),!iu(A0,Ar,Er,Cr,Ya)))return!1;Rs.subVectors(Er,Ar),Ps.subVectors(Cr,Er),Ys.subVectors(Ar,Cr);let e=[0,-Rs.z,Rs.y,0,-Ps.z,Ps.y,0,-Ys.z,Ys.y,Rs.z,0,-Rs.x,Ps.z,0,-Ps.x,Ys.z,0,-Ys.x,-Rs.y,Rs.x,0,-Ps.y,Ps.x,0,-Ys.y,Ys.x,0];return iu(e,Ar,Er,Cr,Ya)?($a.crossVectors(Rs,Ps),e=[$a.x,$a.y,$a.z],iu(e,Ar,Er,Cr,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new G,new G,new G,new G,new G,new G,new G,new G],kn=new G,Xa=new ji,Ar=new G,Er=new G,Cr=new G,Rs=new G,Ps=new G,Ys=new G,bo=new G,Ya=new G,$a=new G,$s=new G,A0=[1,0,0,0,1,0,0,0,1];function iu(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){$s.fromArray(s,r);let a=n.x*Math.abs($s.x)+n.y*Math.abs($s.y)+n.z*Math.abs($s.z),l=t.dot($s),h=e.dot($s),c=i.dot($s);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var xi=new G,Za=new Nt,E0=0,ni=class extends Zn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hp,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=t!==void 0?Yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):p0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):m0(t,this.array)}};var Uo=class extends ni{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends ni{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends ni{constructor(t,e,i){super(new Float32Array(t),e,i)}},C0=new ji,So=new G,nu=new G,dn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):C0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(So,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(nu)),this.expandByPoint(So.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R0=0,wn=new jt,su=new Ki,Rr=new G,un=new ji,wo=new ji,qn=new G,Ja=new G,Ka=new G,Ie=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(c0(t)?zo:Uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return su.lookAt(t),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,un.min),Ka.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ja.addVectors(un.min,wo.min),Ka.addVectors(un.max,wo.max),un.expandByPoint(Ja),un.expandByPoint(Ka)):(un.expandByPoint(wo.min),un.expandByPoint(wo.max))}un.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)qn.fromBufferAttribute(a,h),l&&(Rr.fromBufferAttribute(t,h),qn.add(Rr)),n=Math.max(n,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new G,l[A]=new G;let c=new G,u=new G,p=new G,d=new Nt,f=new Nt,v=new Nt,m=new G,g=new G;function y(A,E,C){h[A]=h[E]=h[C]=1,c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),p.fromBufferAttribute(i,C),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,E),v.fromBufferAttribute(r,C),u.sub(c),p.sub(c),f.sub(d),v.sub(d);let N=1/(f.x*v.y-v.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-f.y).multiplyScalar(N),g.copy(p).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(N),a[A].add(m),a[E].add(m),a[C].add(m),l[A].add(g),l[E].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,E=_.length;A<E;++A){let C=_[A],N=C.start,R=C.count;for(let U=N,k=Math.min(t.count,N+R);U<k;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new G,M=new G,w=new G,x=new G;function S(A){w.fromBufferAttribute(n,A),x.copy(w);let E=a[A];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),M.crossVectors(x,E);let N=M.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,N)}for(let A=0,E=i.count;A<E;++A)h[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let n=new G,r=new G,o=new G,a=new G,l=new G,h=new G,c=new G,u=new G;if(t)for(let p=0,d=t.count;p<d;p+=3){let f=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(n,r),c.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,d=e.count;p<d;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),c.subVectors(o,r),u.subVectors(n,r),c.cross(u),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,p=new h.constructor(l.length*c),d=0,f=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*c;for(let g=0;g<c;g++)p[f++]=h[d++]}return new ni(p,c,u)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let p=h[c],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let p=0,d=u.length;p<d;p++)c.push(u[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ru=new G,P0=new G,I0=new ye,Fn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ru.subVectors(i,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(ru),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||I0.getNormalMatrix(t),n=this.coplanarPoint(ru).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},L0=0,Ns=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Wr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Tu,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ja=new G,ud=new G,Oo=class extends Ki{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){ja.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(ja);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ja.setFromMatrixPosition(t.matrixWorld),ud.setFromMatrixPosition(this.matrixWorld);let i=ja.distanceTo(ud)/t.zoom;e[0].object.visible=!0;let n,r;for(n=1,r=e.length;n<r;n++){let o=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(o-=o*e[n].hysteresis),i>=o)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&e[n].hysteresis>0){let o=e[n].distance,a=o*(1-Math.min(e[n].hysteresis,1));i>a&&(e[n].object.visible=!0,this._transitionProgress=(i-a)/(o-a),n++)}for(;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let o=i[n];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},hs=new G,ou=new G,Qa=new G,tl=new G,Bo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ou.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(ou);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=tl.dot(this.direction),l=-tl.dot(Qa),h=tl.lengthSq(),c=Math.abs(1-o*o),u,p,d,f;if(c>0)if(u=o*l-a,p=o*a-l,f=r*c,u>=0)if(p>=-f)if(p<=f){let v=1/c;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+h;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+h):p<=f?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ou).addScaledVector(Qa,p),d}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),n=hs.dot(hs)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(i=(t.min.x-p.x)*h,n=(t.max.x-p.x)*h):(i=(t.max.x-p.x)*h,n=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,o=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,o=(t.min.y-p.y)*c),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,p=t.y-o.y,d=t.z-o.z,f=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,_=i.z-o.z,b=Math.abs(l),M=Math.abs(h),w=Math.abs(c),x,S,A,E,C,N,R,U,k,O,z,q;if(b>=M&&b>=w?(A=l,N=u,k=f,q=g,l>=0?(x=h,S=c,E=p,C=d,R=v,U=m,O=y,z=_):(x=c,S=h,E=d,C=p,R=m,U=v,O=_,z=y)):M>=w?(A=h,N=p,k=v,q=y,h>=0?(x=c,S=l,E=d,C=u,R=m,U=f,O=_,z=g):(x=l,S=c,E=u,C=d,R=f,U=m,O=g,z=_)):(A=c,N=d,k=m,q=_,c>=0?(x=l,S=h,E=u,C=p,R=f,U=v,O=g,z=y):(x=h,S=l,E=p,C=u,R=v,U=f,O=y,z=g)),A===0)return null;let T=x/A,L=S/A,W=1/A,Y=E-T*N,nt=C-L*N,B=R-T*k,j=U-L*k,et=O-T*q,Z=z-L*q,rt=et*j-Z*B,pt=Y*Z-nt*et,_t=B*nt-j*Y;if(n){if(rt<0||pt<0||_t<0)return null}else if((rt<0||pt<0||_t<0)&&(rt>0||pt>0||_t>0))return null;let ut=rt+pt+_t;if(ut===0)return null;let gt=W*(rt*N+pt*k+_t*q);return(ut>0?gt<0:gt>0)?null:this.at(gt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ul=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new jt,Zs=new Bo,el=new dn,dd=new G,il=new G,nl=new G,sl=new G,pd=new G,md=new G,gd=new G,rl=new Nt,ol=new Nt,al=new Nt,au=new Ke,ll=new Ke,xd=new G,hl=new G,he=class extends Ki{constructor(t=new Ie,e=new Ul){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ll.setScalar(0);for(let h=0,c=o.length;h<c;h++){let u=l[h];u!==0&&(au.fromBufferAttribute(o[h],e),a?ll.addScaledVector(au,u):ll.addScaledVector(au.sub(i),u))}i.add(ll)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(el.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(el,dd)===null||Zs.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(fd),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,M=_;b<M;b+=3){let w=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);n=cl(this,g,t,i,h,c,u,w,x,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=f,g=v;m<g;m+=3){let y=a.getX(m),_=a.getX(m+1),b=a.getX(m+2);n=cl(this,o,t,i,h,c,u,y,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,M=_;b<M;b+=3){let w=b,x=b+1,S=b+2;n=cl(this,g,t,i,h,c,u,w,x,S),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=f,g=v;m<g;m+=3){let y=m,_=m+1,b=m+2;n=cl(this,o,t,i,h,c,u,y,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function N0(s,t,e,i,n,r,o,a){let l;if(t.side===Ri?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Jn,a),l===null)return null;hl.copy(a),hl.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(hl);return h<e.near||h>e.far?null:{distance:h,point:hl.clone(),object:s}}function cl(s,t,e,i,n,r,o,a,l,h){s.getVertexAttribute("position",a,il),s.getVertexAttribute("position",l,nl),s.getVertexAttribute("position",h,sl);let c=N0(s,t,e,i,il,nl,sl,xd);if(c){let u=new G;Fo.getBarycoord(xd,il,nl,sl,u),n&&(s.getVertexAttribute("uv",a,rl),s.getVertexAttribute("uv",l,ol),s.getVertexAttribute("uv",h,al),c.uv=new Nt().addScaledVector(rl,u.x).addScaledVector(ol,u.y).addScaledVector(al,u.z)),r&&(s.getVertexAttribute("uv1",a,rl),s.getVertexAttribute("uv1",l,ol),s.getVertexAttribute("uv1",h,al),c.uv1=new Nt().addScaledVector(rl,u.x).addScaledVector(ol,u.y).addScaledVector(al,u.z)),o&&(s.getVertexAttribute("normal",a,pd),s.getVertexAttribute("normal",l,md),s.getVertexAttribute("normal",h,gd),c.normal=new G().addScaledVector(pd,u.x).addScaledVector(md,u.y).addScaledVector(gd,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new G,materialIndex:0};Fo.getNormal(il,nl,sl,p.normal),c.face=p,c.barycoord=u}return c}var us=class extends Gi{constructor(t=null,e=1,i=1,n,r,o,a,l,h=Ze,c=Ze,u,p){super(null,o,a,l,h,c,n,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends ni{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new jt,vd=new jt,ul=[],yd=new ji,D0=new jt,To=new he,Ao=new dn,Qi=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,D0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),yd.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),Ao.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Pr),vd.multiplyMatrices(i,Pr),To.matrixWorld=vd,To.raycast(t,ul);for(let o=0,a=ul.length;o<a;o++){let l=ul[o];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(n*this.count),n,this.count,er,Wi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new dn,k0=new Nt(.5,.5),fl=new G,fs=class{constructor(t=new Fn,e=new Fn,i=new Fn,n=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Tn,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],p=r[6],d=r[7],f=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],b=r[14],M=r[15];if(n[0].setComponents(h-o,d-c,g-f,M-y).normalize(),n[1].setComponents(h+o,d+c,g+f,M+y).normalize(),n[2].setComponents(h+a,d+u,g+v,M+_).normalize(),n[3].setComponents(h-a,d-u,g-v,M-_).normalize(),i)n[4].setComponents(l,p,m,b).normalize(),n[5].setComponents(h-l,d-p,g-m,M-b).normalize();else if(n[4].setComponents(h-l,d-p,g-m,M-b).normalize(),e===Tn)n[5].setComponents(h+l,d+p,g+m,M+b).normalize();else if(e===Lo)n[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=k0.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(fl.x=n.normal.x>0?t.max.x:t.min.x,fl.y=n.normal.y>0?t.max.y:t.min.y,fl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new jt,zl=class s{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new fs),i[n].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new fs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ol=class extends Ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new jt,mu=new Bo,dl=new dn,pl=new G,Vo=class extends Ki{constructor(t=new Ie,e=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(n),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;Md.copy(n).invert(),mu.copy(t.ray).applyMatrix4(Md);let a=r/n.getMaxScaleOnAxis(),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let f=p,v=d;f<v;f++){let m=h.getX(f);pl.fromBufferAttribute(u,m),bd(pl,m,l,n,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let f=p,v=d;f<v;f++)pl.fromBufferAttribute(u,f),bd(pl,f,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bd(s,t,e,i,n,r,o){let a=mu.distanceSqToPoint(s);if(a<e){let l=new G;mu.closestPointToPoint(s,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends Gi{constructor(t=[],e=xs,i,n,r,o,a,l,h,c){super(t,e,i,n,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends Gi{constructor(t,e,i,n,r,o,a,l,h){super(t,e,i,n,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends Gi{constructor(t,e,i=gn,n,r,o,a=Ze,l=Ze,h,c=$n,u=1){if(c!==$n&&c!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,n,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ho=class extends Un{constructor(t,e=gn,i=xs,n,r,o=Ze,a=Ze,l,h=$n){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ds=class s extends Ie{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],p=0,d=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,n,o,2),f("x","z","y",1,-1,t,i,-e,n,o,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(u,2));function f(v,m,g,y,_,b,M,w,x,S,A){let E=b/x,C=M/S,N=b/2,R=M/2,U=w/2,k=x+1,O=S+1,z=0,q=0,T=new G;for(let L=0;L<O;L++){let W=L*C-R;for(let Y=0;Y<k;Y++){let nt=Y*E-N;T[v]=nt*y,T[m]=W*_,T[g]=U,h.push(T.x,T.y,T.z),T[v]=0,T[m]=0,T[g]=w>0?1:-1,c.push(T.x,T.y,T.z),u.push(Y/x),u.push(1-L/S),z+=1}}for(let L=0;L<S;L++)for(let W=0;W<x;W++){let Y=p+W+k*L,nt=p+W+k*(L+1),B=p+(W+1)+k*(L+1),j=p+(W+1)+k*L;l.push(Y,nt,j),l.push(nt,B,j),q+=6}a.addGroup(d,q,A),d+=q,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class s extends Ie{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],p=[],d=[],f=0,v=[],m=i/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(d,2));function y(){let b=new G,M=new G,w=0,x=(e-t)/i;for(let S=0;S<=r;S++){let A=[],E=S/r,C=E*(e-t)+t;for(let N=0;N<=n;N++){let R=N/n,U=R*l+a,k=Math.sin(U),O=Math.cos(U);M.x=C*k,M.y=-E*i+m,M.z=C*O,u.push(M.x,M.y,M.z),b.set(k,x,O).normalize(),p.push(b.x,b.y,b.z),d.push(R,1-E),A.push(f++)}v.push(A)}for(let S=0;S<n;S++)for(let A=0;A<r;A++){let E=v[A][S],C=v[A+1][S],N=v[A+1][S+1],R=v[A][S+1];(t>0||A!==0)&&(c.push(E,C,R),w+=3),(e>0||A!==r-1)&&(c.push(C,N,R),w+=3)}h.addGroup(g,w,0),g+=w}function _(b){let M=f,w=new Nt,x=new G,S=0,A=b===!0?t:e,E=b===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*E,0),p.push(0,E,0),d.push(.5,.5),f++;let C=f;for(let N=0;N<=n;N++){let U=N/n*l+a,k=Math.cos(U),O=Math.sin(U);x.x=A*O,x.y=m*E,x.z=A*k,u.push(x.x,x.y,x.z),p.push(0,E,0),w.x=k*.5+.5,w.y=O*.5*E+.5,d.push(w.x,w.y),f++}for(let N=0;N<n;N++){let R=M+N,U=C+N;b===!0?c.push(U,U+1,R):c.push(U+1,U,R),S+=3}h.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),h=i[n]-o,h<0)a=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let c=i[n],p=i[n+1]-c,d=(o-c)/p;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,n=[],r=[],o=[],a=new G,l=new jt;for(let d=0;d<=t;d++){let f=d/t;n[d]=this.getTangentAt(f,new G)}r[0]=new G,o[0]=new G;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),p=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),p<=h&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Pe(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,f))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],d*f)),o[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends pn{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Nt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=h-this.aY;l=p*c-d*u+this.aX,h=p*u+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Or{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){n(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let p=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+u)+(l-a)/u;p*=c,d*=c,n(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Sd=new G,wd=new G,lu=new $u,hu=new $u,cu=new $u,Br=class extends pn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new G){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=n[(a-1)%r]:(wd.subVectors(n[0],n[1]).add(n[0]),h=wd);let u=n[a%r],p=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Sd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(c),d);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),lu.initNonuniformCatmullRom(h.x,u.x,p.x,c.x,f,v,m),hu.initNonuniformCatmullRom(h.y,u.y,p.y,c.y,f,v,m),cu.initNonuniformCatmullRom(h.z,u.z,p.z,c.z,f,v,m)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(h.x,u.x,p.x,c.x,this.tension),hu.initCatmullRom(h.y,u.y,p.y,c.y,this.tension),cu.initCatmullRom(h.z,u.z,p.z,c.z,this.tension));return i.set(lu.calc(l),hu.calc(l),cu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new G().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Td(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function F0(s,t){let e=1-s;return e*e*t}function U0(s,t){return 2*(1-s)*s*t}function z0(s,t){return s*s*t}function Co(s,t,e,i){return F0(s,t)+U0(s,e)+z0(s,i)}function O0(s,t){let e=1-s;return e*e*e*t}function B0(s,t){let e=1-s;return 3*e*e*s*t}function V0(s,t){return 3*(1-s)*s*s*t}function G0(s,t){return s*s*s*t}function Ro(s,t,e,i,n){return O0(s,t)+B0(s,e)+V0(s,i)+G0(s,n)}var qo=class extends pn{constructor(t=new Nt,e=new Nt,i=new Nt,n=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Nt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ro(t,n.x,r.x,o.x,a.x),Ro(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends pn{constructor(t=new G,e=new G,i=new G,n=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new G){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ro(t,n.x,r.x,o.x,a.x),Ro(t,n.y,r.y,o.y,a.y),Ro(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends pn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends pn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends pn{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Co(t,n.x,r.x,o.x),Co(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends pn{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Co(t,n.x,r.x,o.x),Co(t,n.y,r.y,o.y),Co(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],h=n[o],c=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Td(a,l.x,h.x,c.x,u.x),Td(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Nt().fromArray(n))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Br,CubicBezierCurve:qo,CubicBezierCurve3:Vl,EllipseCurve:Or,LineCurve:Xo,LineCurve3:Gl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:$o,SplineCurve:Zo}),Wl=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Hl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Jo=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Xo(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Yo(this.currentPoint.clone(),new Nt(t,e),new Nt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new qo(this.currentPoint.clone(),new Nt(t,e),new Nt(i,n),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Zo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let h=new Or(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hi=class extends Jo{constructor(t){super(t),this.uuid=Xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Jo().fromJSON(n))}return this}};function H0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=mp(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(i&&(r=$0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let c=a,u=l;for(let p=e;p<n;p+=e){let d=s[p],f=s[p+1];d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Ko(r,o,e,a,l,h,0),o}function mp(s,t,e,i,n){let r;if(n===rg(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ad(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ad(o/i|0,s[o],s[o+1],r);return r&&Vr(r,r.next)&&(Qo(r),r=r.next),r}function js(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||oi(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ko(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Q0(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(r?q0(s,i,n,r):W0(s)){t.push(l.i,s.i,h.i),Qo(s),s=h.next,a=h.next;continue}if(s=h,s===a){o?o===1?(s=X0(js(s),t),Ko(s,t,e,i,n,r,2)):o===2&&Y0(s,t,e,i,n,r):Ko(js(s),t,e,i,n,r,1);break}}}function W0(s){let t=s.prev,e=s,i=s.next;if(oi(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=Math.min(n,r,o),u=Math.min(a,l,h),p=Math.max(n,r,o),d=Math.max(a,l,h),f=i.next;for(;f!==t;){if(f.x>=c&&f.x<=p&&f.y>=u&&f.y<=d&&Eo(n,a,r,l,o,h,f.x,f.y)&&oi(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function q0(s,t,e,i){let n=s.prev,r=s,o=s.next;if(oi(n,r,o)>=0)return!1;let a=n.x,l=r.x,h=o.x,c=n.y,u=r.y,p=o.y,d=Math.min(a,l,h),f=Math.min(c,u,p),v=Math.max(a,l,h),m=Math.max(c,u,p),g=gu(d,f,t,e,i),y=gu(v,m,t,e,i),_=s.prevZ,b=s.nextZ;for(;_&&_.z>=g&&b&&b.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==n&&_!==o&&Eo(a,c,l,u,h,p,_.x,_.y)&&oi(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=v&&b.y>=f&&b.y<=m&&b!==n&&b!==o&&Eo(a,c,l,u,h,p,b.x,b.y)&&oi(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==n&&_!==o&&Eo(a,c,l,u,h,p,_.x,_.y)&&oi(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=f&&b.y<=m&&b!==n&&b!==o&&Eo(a,c,l,u,h,p,b.x,b.y)&&oi(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function X0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Vr(i,n)&&xp(i,e,e.next,n)&&jo(i,n)&&jo(n,i)&&(t.push(i.i,e.i,n.i),Qo(e),Qo(e.next),e=s=n),e=e.next}while(e!==s);return js(e)}function Y0(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ig(o,a)){let l=vp(o,a);o=js(o,o.next),l=js(l,l.next),Ko(o,t,e,i,n,r,0),Ko(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function $0(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,h=mp(s,a,l,i,!1);h===h.next&&(h.steiner=!0),n.push(eg(h))}n.sort(Z0);for(let r=0;r<n.length;r++)e=J0(n[r],e);return e}function Z0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function J0(s,t){let e=K0(s,t);if(!e)return t;let i=vp(e,s);return js(i,i.next),js(e,e.next)}function K0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Vr(s,e))return e;do{if(Vr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&gp(n<h?i:r,n,l,h,n<h?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);jo(e,s)&&(u<c||u===c&&(e.x>o.x||e.x===o.x&&j0(o,e)))&&(o=e,c=u)}e=e.next}while(e!==a);return o}function j0(s,t){return oi(s.prev,s,t.prev)<0&&oi(t.next,s,s.next)<0}function Q0(s,t,e,i){let n=s;do n.z===0&&(n.z=gu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,tg(n)}function tg(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function gu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function eg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gp(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function Eo(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&gp(s,t,e,i,n,r,o,a)}function ig(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ng(s,t)&&(jo(s,t)&&jo(t,s)&&sg(s,t)&&(oi(s.prev,s,t.prev)||oi(s,t.prev,t))||Vr(s,t)&&oi(s.prev,s,s.next)>0&&oi(t.prev,t,t.next)>0)}function oi(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vr(s,t){return s.x===t.x&&s.y===t.y}function xp(s,t,e,i){let n=gl(oi(s,t,e)),r=gl(oi(s,t,i)),o=gl(oi(e,i,s)),a=gl(oi(e,i,t));return!!(n!==r&&o!==a||n===0&&ml(s,e,t)||r===0&&ml(s,i,t)||o===0&&ml(e,s,i)||a===0&&ml(e,t,i))}function ml(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function gl(s){return s>0?1:s<0?-1:0}function ng(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function jo(s,t){return oi(s.prev,s,s.next)<0?oi(s,t,s.next)>=0&&oi(s,s.prev,t)>=0:oi(s,t,s.prev)<0||oi(s,s.next,t)<0}function sg(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function vp(s,t){let e=xu(s.i,s.x,s.y),i=xu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ad(s,t,e,i){let n=xu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Qo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var vu=class{static triangulate(t,e,i=2){return H0(t,e,i)}},Ji=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Ed(t),Cd(i,t);let o=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Cd(i,e[l]);let a=vu.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ed(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Cd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ms=class s extends Ie{constructor(t=new Hi([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new ee(n,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:og,_,b=!1,M,w,x,S;if(g){_=g.getSpacedPoints(c),b=!0,p=!1;let at=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(c,at),w=new G,x=new G,S=new G}p||(m=0,d=0,f=0,v=0);let A=a.extractPoints(h),E=A.shape,C=A.holes;!Ji.isClockWise(E)&&(E=E.reverse());for(let at=0,xt=C.length;at<xt;at++){let mt=C[at];Ji.isClockWise(mt)&&(C[at]=mt.reverse())}function R(at){let mt=10000000000000001e-36,tt=at[0];for(let lt=1;lt<=at.length;lt++){let Ot=lt%at.length,Rt=at[Ot],Ht=Rt.x-tt.x,ae=Rt.y-tt.y,le=Ht*Ht+ae*ae,X=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(tt.x),Math.abs(tt.y)),Le=mt*X*X;if(le<=Le){at.splice(Ot,1),lt--;continue}tt=Rt}}R(E),C.forEach(R);let U=C.length,k=E;for(let at=0;at<U;at++){let xt=C[at];E=E.concat(xt)}function O(at,xt,mt){return xt||pe("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(xt,mt)}let z=E.length;function q(at,xt,mt){let tt,lt,Ot,Rt=at.x-xt.x,Ht=at.y-xt.y,ae=mt.x-at.x,le=mt.y-at.y,X=Rt*Rt+Ht*Ht,Le=Rt*le-Ht*ae;if(Math.abs(Le)>Number.EPSILON){let xe=Math.sqrt(X),Ne=Math.sqrt(ae*ae+le*le),Pt=xt.x-Ht/xe,Ue=xt.y+Rt/xe,Qt=mt.x-le/Ne,te=mt.y+ae/Ne,F=((Qt-Pt)*le-(te-Ue)*ae)/(Rt*le-Ht*ae);tt=Pt+Rt*F-at.x,lt=Ue+Ht*F-at.y;let P=tt*tt+lt*lt;if(P<=2)return new Nt(tt,lt);Ot=Math.sqrt(P/2)}else{let xe=!1;Rt>Number.EPSILON?ae>Number.EPSILON&&(xe=!0):Rt<-Number.EPSILON?ae<-Number.EPSILON&&(xe=!0):Math.sign(Ht)===Math.sign(le)&&(xe=!0),xe?(tt=-Ht,lt=Rt,Ot=Math.sqrt(X)):(tt=Rt,lt=Ht,Ot=Math.sqrt(X/2))}return new Nt(tt/Ot,lt/Ot)}let T=[];for(let at=0,xt=k.length,mt=xt-1,tt=at+1;at<xt;at++,mt++,tt++)mt===xt&&(mt=0),tt===xt&&(tt=0),T[at]=q(k[at],k[mt],k[tt]);let L=[],W,Y=T.concat();for(let at=0,xt=U;at<xt;at++){let mt=C[at];W=[];for(let tt=0,lt=mt.length,Ot=lt-1,Rt=tt+1;tt<lt;tt++,Ot++,Rt++)Ot===lt&&(Ot=0),Rt===lt&&(Rt=0),W[tt]=q(mt[tt],mt[Ot],mt[Rt]);L.push(W),Y=Y.concat(W)}let nt;if(m===0)nt=Ji.triangulateShape(k,C);else{let at=[],xt=[];for(let mt=0;mt<m;mt++){let tt=mt/m,lt=d*Math.cos(tt*Math.PI/2),Ot=f*Math.sin(tt*Math.PI/2)+v;for(let Rt=0,Ht=k.length;Rt<Ht;Rt++){let ae=O(k[Rt],T[Rt],Ot);pt(ae.x,ae.y,-lt),tt===0&&at.push(ae)}for(let Rt=0,Ht=U;Rt<Ht;Rt++){let ae=C[Rt];W=L[Rt];let le=[];for(let X=0,Le=ae.length;X<Le;X++){let xe=O(ae[X],W[X],Ot);pt(xe.x,xe.y,-lt),tt===0&&le.push(xe)}tt===0&&xt.push(le)}}nt=Ji.triangulateShape(at,xt)}let B=nt.length,j=f+v;for(let at=0;at<z;at++){let xt=p?O(E[at],Y[at],j):E[at];b?(x.copy(M.normals[0]).multiplyScalar(xt.x),w.copy(M.binormals[0]).multiplyScalar(xt.y),S.copy(_[0]).add(x).add(w),pt(S.x,S.y,S.z)):pt(xt.x,xt.y,0)}for(let at=1;at<=c;at++)for(let xt=0;xt<z;xt++){let mt=p?O(E[xt],Y[xt],j):E[xt];b?(x.copy(M.normals[at]).multiplyScalar(mt.x),w.copy(M.binormals[at]).multiplyScalar(mt.y),S.copy(_[at]).add(x).add(w),pt(S.x,S.y,S.z)):pt(mt.x,mt.y,u/c*at)}for(let at=m-1;at>=0;at--){let xt=at/m,mt=d*Math.cos(xt*Math.PI/2),tt=f*Math.sin(xt*Math.PI/2)+v;for(let lt=0,Ot=k.length;lt<Ot;lt++){let Rt=O(k[lt],T[lt],tt);pt(Rt.x,Rt.y,u+mt)}for(let lt=0,Ot=C.length;lt<Ot;lt++){let Rt=C[lt];W=L[lt];for(let Ht=0,ae=Rt.length;Ht<ae;Ht++){let le=O(Rt[Ht],W[Ht],tt);b?pt(le.x,le.y+_[c-1].y,_[c-1].x+mt):pt(le.x,le.y,u+mt)}}}et(),Z();function et(){let at=n.length/3;if(p){let xt=0,mt=z*xt;for(let tt=0;tt<B;tt++){let lt=nt[tt];_t(lt[2]+mt,lt[1]+mt,lt[0]+mt)}xt=c+m*2,mt=z*xt;for(let tt=0;tt<B;tt++){let lt=nt[tt];_t(lt[0]+mt,lt[1]+mt,lt[2]+mt)}}else{for(let xt=0;xt<B;xt++){let mt=nt[xt];_t(mt[2],mt[1],mt[0])}for(let xt=0;xt<B;xt++){let mt=nt[xt];_t(mt[0]+z*c,mt[1]+z*c,mt[2]+z*c)}}i.addGroup(at,n.length/3-at,0)}function Z(){let at=n.length/3,xt=0;rt(k,xt),xt+=k.length;for(let mt=0,tt=C.length;mt<tt;mt++){let lt=C[mt];rt(lt,xt),xt+=lt.length}i.addGroup(at,n.length/3-at,1)}function rt(at,xt){let mt=at.length;for(;--mt>=0;){let tt=mt,lt=mt-1;lt<0&&(lt=at.length-1);for(let Ot=0,Rt=c+m*2;Ot<Rt;Ot++){let Ht=z*Ot,ae=z*(Ot+1),le=xt+tt+Ht,X=xt+lt+Ht,Le=xt+lt+ae,xe=xt+tt+ae;ut(le,X,Le,xe)}}}function pt(at,xt,mt){l.push(at),l.push(xt),l.push(mt)}function _t(at,xt,mt){gt(at),gt(xt),gt(mt);let tt=n.length/3,lt=y.generateTopUV(i,n,tt-3,tt-2,tt-1);Lt(lt[0]),Lt(lt[1]),Lt(lt[2])}function ut(at,xt,mt,tt){gt(at),gt(xt),gt(tt),gt(xt),gt(mt),gt(tt);let lt=n.length/3,Ot=y.generateSideWallUV(i,n,lt-6,lt-3,lt-2,lt-1);Lt(Ot[0]),Lt(Ot[1]),Lt(Ot[3]),Lt(Ot[1]),Lt(Ot[2]),Lt(Ot[3])}function gt(at){n.push(l[at*3+0]),n.push(l[at*3+1]),n.push(l[at*3+2])}function Lt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ag(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Hl[n.type]().fromJSON(n)),new s(i,t.options)}},og={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],h=t[n*3],c=t[n*3+1];return[new Nt(r,o),new Nt(a,l),new Nt(h,c)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],p=t[n*3],d=t[n*3+1],f=t[n*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new Nt(o,1-l),new Nt(h,1-u),new Nt(p,1-f),new Nt(v,1-g)]:[new Nt(a,1-l),new Nt(c,1-u),new Nt(d,1-f),new Nt(m,1-g)]}};function ag(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zn=class s extends Ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),h=a+1,c=l+1,u=t/a,p=e/l,d=[],f=[],v=[],m=[];for(let g=0;g<c;g++){let y=g*p-o;for(let _=0;_<h;_++){let b=_*u-r;f.push(b,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+h*g,b=y+h*(g+1),M=y+1+h*(g+1),w=y+1+h*g;d.push(_,b,w),d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var An=class s extends Ie{constructor(t=new Hi([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ee(n,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function h(c){let u=n.length/3,p=c.extractPoints(e),d=p.shape,f=p.holes;Ji.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let y=f[m];Ji.isClockWise(y)===!0&&(f[m]=y.reverse())}let v=Ji.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let y=f[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];n.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],_=y[0]+u,b=y[1]+u,M=y[2]+u;i.push(_,b,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lg(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let o=e[t.shapes[n]];i.push(o)}return new s(i,t.curveSegments)}};function lg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var ta=class s extends Ie{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new G,p=new G,d=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],_=g/i,b=o+_*a,M=t*Math.cos(b),w=Math.sqrt(t*t-M*M),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,E=n+A*r;u.x=-w*Math.cos(E),u.y=M,u.z=w*Math.sin(E),f.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(A+x,1-_),y.push(h++)}c.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let _=c[g][y+1],b=c[g][y],M=c[g+1][y],w=c[g+1][y+1];(g!==0||o>0)&&d.push(_,b,w),(g!==i-1||l<Math.PI)&&d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ea=class s extends Ie{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],h=[],c=[],u=[],p=new G,d=new G,f=new G;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=n;g++){let y=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),h.push(d.x,d.y,d.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),f.subVectors(d,p).normalize(),c.push(f.x,f.y,f.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,y=(n+1)*(v-1)+m-1,_=(n+1)*(v-1)+m,b=(n+1)*v+m;l.push(g,y,b),l.push(y,_,b)}this.setIndex(l),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ia=class s extends Ie{constructor(t=new $o(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,h=new Nt,c=new G,u=[],p=[],d=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),g()}function m(_){c=t.getPointAt(_/e,c);let b=o.normals[_],M=o.binormals[_];for(let w=0;w<=n;w++){let x=w/n*Math.PI*2,S=Math.sin(x),A=-Math.cos(x);l.x=A*b.x+S*M.x,l.y=A*b.y+S*M.y,l.z=A*b.z+S*M.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let b=1;b<=n;b++){let M=(n+1)*(_-1)+(b-1),w=(n+1)*_+(b-1),x=(n+1)*_+b,S=(n+1)*(_-1)+b;f.push(M,w,S),f.push(w,x,S)}}function y(){for(let _=0;_<=e;_++)for(let b=0;b<=n;b++)h.x=_/e,h.y=b/n,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ir(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Rd(n))n.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Rd(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ui(s){let t={};for(let e=0;e<s.length;e++){let i=ir(s[e]);for(let n in i)t[n]=i[n]}return t}function Rd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Zu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var yp={clone:ir,merge:Ui},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(n.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new G().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ye().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xl=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ks=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends ks{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=t,a=2*e-i;break;case pu:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=t,l=2*i-e;break;case pu:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-e)/(n-e),v=f*f,m=v*f,g=-p*m+2*p*v-p*f,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*f+1,_=(-1-d)*m+(1.5+d)*v+.5*f,b=d*m-d*v;for(let M=0;M!==a;++M)r[M]=g*o[c+M]+y*o[h+M]+_*o[l+M]+b*o[u+M];return r}},Zl=class extends ks{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(n-e),u=1-c;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*c;return r}},Jl=class extends ks{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends ks{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(i-e)/(n-e),v=1-f;for(let m=0;m!==a;++m)r[m]=o[h+m]*v+o[l+m]*f;return r}let p=a*2,d=t-1;for(let f=0;f!==a;++f){let v=o[h+f],m=o[l+f],g=d*p+f*2,y=u[g],_=u[g+1],b=t*p+f*2,M=c[b],w=c[b+1],x=dg(i,e,y,M,n);r[f]=_p(x,v,_,w,m)}return r}};function _p(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function fg(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function dg(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=_p(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=fg(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),xl(t.settings)&&(i.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;xl(this.settings)&&(Pd(this.settings.inTangents,t),Pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;xl(this.settings)&&(Id(this.settings.inTangents,t),Id(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){pe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&f0(n))for(let a=0,l=n.length;a!==l;++a){let h=n[a];if(isNaN(h)){pe("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(n)l=!0;else{let u=a*i,p=u-i,d=u+i;for(let f=0;f!==i;++f){let v=e[u+f];if(v!==e[p+f]||v!==e[d+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,xl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Pd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Id(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ll;var Fs=class extends mn{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Po;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}};jl.prototype.ValueTypeName="color";var Ql=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}};Ql.prototype.ValueTypeName="number";var th=class extends ks{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),h=t*a;for(let c=h+a;h!==c;h+=4)ve.slerpFlat(r,0,o,h-a,o,h,l);return r}},na=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends mn{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Po;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}};eh.prototype.ValueTypeName="vector";var ih=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&n.onStart!==void 0&&n.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,p=h.length;u<p;u+=2){let d=h[u],f=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new ih,nh=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var vl=new G,yl=new ve,Xn=new G,sa=class extends Ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,yl,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(vl,yl,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Xn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Is=new G,Ld=new Nt,Nd=new Nt,Vi=class extends sa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Nd),e.subVectors(Nd,Ld)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zs=class extends sa{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var On=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Nr=1,Gr=class extends Ki{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Vi(Lr,Nr,t,e);n.layers=this.layers,this.add(n);let r=new Vi(Lr,Nr,t,e);r.layers=this.layers,this.add(r);let o=new Vi(Lr,Nr,t,e);o.layers=this.layers,this.add(o);let a=new Vi(Lr,Nr,t,e);a.layers=this.layers,this.add(a);let l=new Vi(Lr,Nr,t,e);l.layers=this.layers,this.add(l);let h=new Vi(Lr,Nr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,p,d),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},sh=class extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",pg=new RegExp("["+Ju+"]","g"),Ku="[^"+Ju+"]",mg="[^"+Ju.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",Ku),xg=/(WCOD+)?/.source.replace("WCOD",mg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),_g=new RegExp("^"+gg+xg+vg+yg+"$"),Mg=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],yu=class{constructor(t,e,i){let n=i||ti.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ti=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=_g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(i)||_l.includes(e.objectIndex)||_l.includes(n)||_l.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[n];if(o===void 0){let h=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ti.Composite=yu;ti.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ti.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ti.prototype.GetterByBindingType=[ti.prototype._getValue_direct,ti.prototype._getValue_array,ti.prototype._getValue_arrayElement,ti.prototype._getValue_toArray];ti.prototype.SetterByBindingTypeAndVersioning=[[ti.prototype._setValue_direct,ti.prototype._setValue_direct_setNeedsUpdate,ti.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_array,ti.prototype._setValue_array_setNeedsUpdate,ti.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_arrayElement,ti.prototype._setValue_arrayElement_setNeedsUpdate,ti.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_fromArray,ti.prototype._setValue_fromArray_setNeedsUpdate,ti.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var _u=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function ju(s,t,e,i){let n=bg(i);switch(e){case Bu:return s*t;case er:return s*t/n.components*n.byteLength;case fh:return s*t/n.components*n.byteLength;case Qn:return s*t*2/n.components*n.byteLength;case dh:return s*t*2/n.components*n.byteLength;case Vu:return s*t*3/n.components*n.byteLength;case vi:return s*t*4/n.components*n.byteLength;case ph:return s*t*4/n.components*n.byteLength;case ha:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gh:case vh:return Math.max(s,16)*Math.max(t,8)/4;case mh:case xh:return Math.max(s,8)*Math.max(t,8)/2;case yh:case _h:case bh:case Sh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mh:case da:case wh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oh:case Bh:case Vh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gh:case Hh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pa:case Wh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(s){switch(s){case fi:case Fu:return{byteLength:1,components:1};case qr:case Uu:case xn:return{byteLength:2,components:1};case ch:case uh:return{byteLength:2,components:4};case gn:case hh:case Wi:return{byteLength:4,components:1};case zu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wg(s){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,p=c.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,c,u),l.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,h,c){let u=h.array,p=h.updateRanges;if(s.bindBuffer(c,l),p.length===0)s.bufferSubData(c,0,u);else{p.sort(n);let d=0;for(let f=1;f<p.length;f++){let v=p[d],m=p[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,p[d]=m)}p.length=d+1;for(let f=0,v=p.length;f<v;f++){let m=p[f];s.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,f1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g1=`#ifdef USE_ANISOTROPY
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
#endif`,x1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,b1=`uniform sampler2D dfgLUT;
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
}`,S1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,k1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z1=`#if defined( USE_MORPHCOLORS )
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
#endif`,O1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Eg,alphamap_pars_fragment:Cg,alphatest_fragment:Rg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Ng,batching_vertex:Dg,begin_vertex:kg,beginnormal_vertex:Fg,bsdfs:Ug,iridescence_fragment:zg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Hg,color_fragment:Wg,color_pars_fragment:qg,color_pars_vertex:Xg,color_vertex:Yg,common:$g,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Kg,emissivemap_fragment:jg,emissivemap_pars_fragment:Qg,colorspace_fragment:t1,colorspace_pars_fragment:e1,envmap_fragment:i1,envmap_common_pars_fragment:n1,envmap_pars_fragment:s1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:g1,envmap_vertex:o1,fog_vertex:a1,fog_pars_vertex:l1,fog_fragment:h1,fog_pars_fragment:c1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:f1,lights_lambert_fragment:d1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:x1,lights_toon_pars_fragment:v1,lights_phong_fragment:y1,lights_phong_pars_fragment:_1,lights_physical_fragment:M1,lights_physical_pars_fragment:b1,lights_fragment_begin:S1,lights_fragment_maps:w1,lights_fragment_end:T1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:L1,map_particle_fragment:N1,map_particle_pars_fragment:D1,metalnessmap_fragment:k1,metalnessmap_pars_fragment:F1,morphinstance_vertex:U1,morphcolor_vertex:z1,morphnormal_vertex:O1,morphtarget_pars_vertex:B1,morphtarget_vertex:V1,normal_fragment_begin:G1,normal_fragment_maps:H1,normal_pars_fragment:W1,normal_pars_vertex:q1,normal_vertex:X1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:Z1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:K1,opaque_fragment:j1,packing:Q1,premultiplied_alpha_fragment:tx,project_vertex:ex,dithering_fragment:ix,dithering_pars_fragment:nx,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:ax,shadowmap_vertex:lx,shadowmask_pars_fragment:hx,skinbase_vertex:cx,skinning_pars_vertex:ux,skinning_vertex:fx,skinnormal_vertex:dx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:vx,transmission_pars_fragment:yx,uv_pars_fragment:_x,uv_pars_vertex:Mx,uv_vertex:bx,worldpos_vertex:Sx,background_vert:wx,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Ex,cube_vert:Cx,cube_frag:Rx,depth_vert:Px,depth_frag:Ix,distance_vert:Lx,distance_frag:Nx,equirect_vert:Dx,equirect_frag:kx,linedashed_vert:Fx,linedashed_frag:Ux,meshbasic_vert:zx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:Vx,meshmatcap_vert:Gx,meshmatcap_frag:Hx,meshnormal_vert:Wx,meshnormal_frag:qx,meshphong_vert:Xx,meshphong_frag:Yx,meshphysical_vert:$x,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:Kx,points_vert:jx,points_frag:Qx,shadow_vert:tv,shadow_frag:ev,sprite_vert:iv,sprite_frag:nv},xa=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Go(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ds(5,5,5),r=new ge({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ri,blending:Qs});r.uniforms.tEquirect.value=e;let o=new he(n,r),a=e.minFilter;return e.minFilter===tn&&(e.minFilter=si),new Gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},$h=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new he(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===xs||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zh(s,t,e){return new xa(s,{minFilter:tn,generateMipmaps:t,type:xn,colorSpace:Ks,depthBuffer:e})}function $r(s,t,e){return new ge({name:s,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:Ri,blending:Qs,depthTest:!1,depthWrite:!1})}function bp(s){return $r(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(s){return $r(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sv=256,wp=256,rv=512,ef=class{constructor(t){this._cubeMapGenerator=new $h(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(qh(6/r),16),sv),a=Math.min(2*o,wp),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Zh(o,!1,!1),i.texture.minFilter=si);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ov());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(c*c),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===xs||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qh(n),wp),rv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ov(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},es={basic:{uniforms:Ui([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Ui([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Ui([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Ui([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Ui([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Ui([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Ui([Xt.points,Xt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Ui([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Ui([Xt.common,Xt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Ui([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Ui([Xt.sprite,Xt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Ui([Xt.common,Xt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Ui([Xt.lights,Xt.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};es.physical={uniforms:Ui([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Xh={r:0,b:0,g:0},av=new jt,Wp=new ye;Wp.set(-1,0,0,0,1,0,0,0,1);function lv(s,t,e,i,n,r){let o=new Ae(0),a=n===!0?0:1,l,h,c=null,u=0,p=null,d=new WeakMap,f=null;function v(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let x=w.mapping;(x===xs||x===Os||x===aa||x===la)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(M):w=t.get(w)}return w}function m(M){let w=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let S=M.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new ef(s)),x.renderTarget=f.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(M){let w=!1,x=v(M);x===null?_(o,a):x&&x.isColor&&(_(x,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(M,w){let x=v(w);x&&x.isCubeTexture?(h===void 0&&(h=new he(new Ds(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:ir(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wp),h.material.toneMapped=Fe.getTransfer(x.colorSpace)!==Be,(c!==x||u!==x.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,p=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new he(new zn(2,2),new ge({name:"BackgroundMaterial",uniforms:ir(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,p=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,w){M.getRGB(Xh,Zu(s)),e.buffers.color.setClear(Xh.r,Xh.g,Xh.b,w,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,_(o,a)},render:g,addToRenderList:y,dispose:b}}function hv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null),r=n,o=!1;function a(C,N,R,U,k){let O=!1,z=u(C,U,R,N);r!==z&&(r=z,h(r.object)),O=d(C,U,R,k),O&&f(C,U,R,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(C,N,R,U),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function h(C){return s.bindVertexArray(C)}function c(C){return s.deleteVertexArray(C)}function u(C,N,R,U){let k=U.wireframe===!0,O=i[N.id];O===void 0&&(O={},i[N.id]=O);let z=C.isInstancedMesh===!0?C.id:0,q=O[z];q===void 0&&(q={},O[z]=q);let T=q[R.id];T===void 0&&(T={},q[R.id]=T);let L=T[k];return L===void 0&&(L=p(l()),T[k]=L),L}function p(C){let N=[],R=[],U=[];for(let k=0;k<e;k++)N[k]=0,R[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,N,R,U){let k=r.attributes,O=N.attributes,z=0,q=R.getAttributes();for(let T in q)if(q[T].location>=0){let W=k[T],Y=O[T];if(Y===void 0&&(T==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),T==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function f(C,N,R,U){let k={},O=N.attributes,z=0,q=R.getAttributes();for(let T in q)if(q[T].location>=0){let W=O[T];W===void 0&&(T==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),T==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),k[T]=Y,z++}r.attributes=k,r.attributesNum=z,r.index=U}function v(){let C=r.newAttributes;for(let N=0,R=C.length;N<R;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let R=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;R[C]=1,U[C]===0&&(s.enableVertexAttribArray(C),U[C]=1),k[C]!==N&&(s.vertexAttribDivisor(C,N),k[C]=N)}function y(){let C=r.newAttributes,N=r.enabledAttributes;for(let R=0,U=N.length;R<U;R++)N[R]!==C[R]&&(s.disableVertexAttribArray(R),N[R]=0)}function _(C,N,R,U,k,O,z){z===!0?s.vertexAttribIPointer(C,N,R,k,O):s.vertexAttribPointer(C,N,R,U,k,O)}function b(C,N,R,U){v();let k=U.attributes,O=R.getAttributes(),z=N.defaultAttributeValues;for(let q in O){let T=O[q];if(T.location>=0){let L=k[q];if(L===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(L=C.instanceColor)),L!==void 0){let W=L.normalized,Y=L.itemSize,nt=t.get(L);if(nt===void 0)continue;let B=nt.buffer,j=nt.type,et=nt.bytesPerElement,Z=j===s.INT||j===s.UNSIGNED_INT||L.gpuType===hh;if(L.isInterleavedBufferAttribute){let rt=L.data,pt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,_t=L.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let ut=0;ut<T.locationSize;ut++)g(T.location+ut,rt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ut=0;ut<T.locationSize;ut++)m(T.location+ut);s.bindBuffer(s.ARRAY_BUFFER,B);for(let ut=0;ut<T.locationSize;ut++)_(T.location+ut,Y/T.locationSize,j,W,pt*et,(_t+Y/T.locationSize*ut)*et,Z)}else{if(L.isInstancedBufferAttribute){for(let rt=0;rt<T.locationSize;rt++)g(T.location+rt,L.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let rt=0;rt<T.locationSize;rt++)m(T.location+rt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let rt=0;rt<T.locationSize;rt++)_(T.location+rt,Y/T.locationSize,j,W,Y*et,Y/T.locationSize*rt*et,Z)}}else if(z!==void 0){let W=z[q];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(T.location,W);break;case 3:s.vertexAttrib3fv(T.location,W);break;case 4:s.vertexAttrib4fv(T.location,W);break;default:s.vertexAttrib1fv(T.location,W)}}}}y()}function M(){A();for(let C in i){let N=i[C];for(let R in N){let U=N[R];for(let k in U){let O=U[k];for(let z in O)c(O[z].object),delete O[z];delete U[k]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let R in N){let U=N[R];for(let k in U){let O=U[k];for(let z in O)c(O[z].object),delete O[z];delete U[k]}}delete i[C.id]}function x(C){for(let N in i){let R=i[N];for(let U in R){let k=R[U];if(k[C.id]===void 0)continue;let O=k[C.id];for(let z in O)c(O[z].object),delete O[z];delete k[C.id]}}}function S(C){for(let N in i){let R=i[N],U=C.isInstancedMesh===!0?C.id:0,k=R[U];if(k!==void 0){for(let O in k){let z=k[O];for(let q in z)c(z[q].object),delete z[q];delete k[O]}delete R[U],Object.keys(R).length===0&&delete i[N]}}}function A(){E(),o=!0,r!==n&&(r=n,h(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function cv(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=h[d];e.update(p,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function uv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==vi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fi&&x!==Wi&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(me("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:M,samples:w}}function fv(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Fn,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||n;return n=p,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=c(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||f===null||f.length===0||r&&!m)r?c(null):h();else{let y=r?0:i,_=y*4,b=g.clippingState||null;l.value=b,b=c(f,p,_,d);for(let M=0;M!==_;++M)b[M]=e[M];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,p,d,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=d+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=d;_!==v;++_,b+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Tp=256,dv=3,pv=20,qp=256,Xp=16,mv=3,gv=new G,xv=new Ae,Jh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $h(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=gv}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(xv));let m=new Gr(i,n,c);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=f,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,qh(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Os?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Zh(t,!1,!1),i=Math.log2(t)-dv;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vv(),this._integrationMaterial=yv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xp);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-mv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qp*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_v());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function vv(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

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
	`)}function yv(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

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
	`)}function _v(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pv}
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
	`)}function Mv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===aa||d===la)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let v=new xa(f.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",h),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,f=d===aa||d===la,v=d===xs||d===Os;if(f||v){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new Jh(s)),m=f?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return f&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Jh(s)),m=f?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",c),m.texture):null}}}return p}function a(p,d){return d===aa?p.mapping=xs:d===la&&(p.mapping=Os),p}function l(p){let d=0,f=6;for(let v=0;v<f;v++)p[v]!==void 0&&d++;return d===f}function h(p){let d=p.target;d.removeEventListener("dispose",h);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function c(p){let d=p.target;d.removeEventListener("dispose",c);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function bv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Yn("WebGLRenderer: "+i+" extension not supported."),n}}}function Sv(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(f=>delete n[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete n[f.id],o.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function h(f,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function c(f){let v=f.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,_=m.count>=65535?zo:Uo,b=new _(Math.ceil(y/3)*6,1),M=b.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,A=0;S<y;S+=3){let E=x[S+0],C=x[S+1],N=x[S+2];M[A++]=E,M[A++]=C,M[A++]=C,M[A++]=N,M[A++]=N,M[A++]=E}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let A=x+0,E=x+1,C=x+2;M[S++]=A,M[S++]=E,M[S++]=E,M[S++]=C,M[S++]=C,M[S++]=A}}b.version=g;let w=r.get(f);w&&t.remove(w),r.set(f,b)}function p(f){let v=r.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return r.get(f)}function d(){for(let f in n){let v=n[f].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:p,dispose:d}}function wv(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(i,p,r,u*o),e.update(p,i,1)}function h(u,p,d){d!==0&&(s.drawElementsInstanced(i,p,r,u*o,d),e.update(p,i,d))}function c(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=p[m];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Tv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:pe("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Av(s,t,e){let i=new WeakMap,n=new Ke;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,p=i.get(a);if(p===void 0||p.count!==u){let A=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),v===!0&&(_=3);let b=a.attributes.position.count*_,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*M*4*u),x=new Do(w,b,M,u);x.type=Wi,x.needsUpdate=!0;let S=_*4;for(let E=0;E<u;E++){let C=m[E],N=g[E],R=y[E],U=b*M*4*E;for(let k=0;k<C.count;k++){let O=k*S;d===!0&&(n.fromBufferAttribute(C,k),w[U+O+0]=n.x,w[U+O+1]=n.y,w[U+O+2]=n.z,w[U+O+3]=0),f===!0&&(n.fromBufferAttribute(N,k),w[U+O+4]=n.x,w[U+O+5]=n.y,w[U+O+6]=n.z,w[U+O+7]=0),v===!0&&(n.fromBufferAttribute(R,k),w[U+O+8]=n.x,w[U+O+9]=n.y,w[U+O+10]=n.z,w[U+O+11]=R.itemSize===4?n.w:1)}}p={count:u,texture:x,size:new Nt(b,M)},i.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];let f=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Ev(s,t,e,i,n){let r=new WeakMap;function o(h){let c=n.render.frame,u=h.geometry,p=t.get(h,u);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return p}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var Cv={[Eu]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function Rv(s,t,e,i,n,r){let o=new Ci(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new Ie;c.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new he(c,u),d=new zs(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,y=null,_=[],b=!1,M=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<_.length;S++){let A=_[S];A.setSize&&A.setSize(w,x)}},this.setEffects=function(w){_=w,b=_.length>0&&_[0].isRenderPass===!0;let x=o.width,S=o.height;_.length>0&&a===null&&(a=new Ci(x,S,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(x,S,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let A=n===!0&&_.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&h===null&&(h=new Un(x,S),r===!0&&(h.format=jn,h.type=tr)),o.dispose(),o.depthTexture=A?h:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<_.length;E++){let C=_[E];C.setSize&&C.setSize(x,S),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(w,x){if(m||w.toneMapping===Kn&&_.length===0)return!1;if(y=x,x!==null){let S=x.width,A=x.height;(o.width!==S||o.height!==A)&&this.setSize(S,A)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Kn,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-M)/1e3;M=x;let A=o,E=a;for(let C=0;C<_.length;C++){let N=_[C];N.enabled!==!1&&(N.render(w,E,A,S),N.needsSwap!==!1&&(A=E,E=E===a?l:a))}if(f!==w.outputColorSpace||v!==w.toneMapping){f=w.outputColorSpace,v=w.toneMapping,u.defines={},Fe.getTransfer(f)===Be&&(u.defines.SRGB_TRANSFER="");let C=Cv[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(y),w.render(p,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Yp=new Gi,$p=new Un(1,1),Zp=new Ho(1),Jp=new Do,Kp=new Fl,jp=new Go,Ap=[],Ep=[],Cp=new Float32Array(16),Rp=new Float32Array(9),Pp=new Float32Array(4);function Zr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ap[n];if(r===void 0&&(r=new Float32Array(n),Ap[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Mi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function bi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function jh(s,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Pv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;s.uniform2fv(this.addr,t),bi(e,t)}}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mi(e,t))return;s.uniform3fv(this.addr,t),bi(e,t)}}function Nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;s.uniform4fv(this.addr,t),bi(e,t)}}function Dv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),bi(e,t)}else{if(Mi(e,i))return;Pp.set(i),s.uniformMatrix2fv(this.addr,!1,Pp),bi(e,i)}}function kv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),bi(e,t)}else{if(Mi(e,i))return;Rp.set(i),s.uniformMatrix3fv(this.addr,!1,Rp),bi(e,i)}}function Fv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),bi(e,t)}else{if(Mi(e,i))return;Cp.set(i),s.uniformMatrix4fv(this.addr,!1,Cp),bi(e,i)}}function Uv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;s.uniform2iv(this.addr,t),bi(e,t)}}function Ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mi(e,t))return;s.uniform3iv(this.addr,t),bi(e,t)}}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;s.uniform4iv(this.addr,t),bi(e,t)}}function Vv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;s.uniform2uiv(this.addr,t),bi(e,t)}}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mi(e,t))return;s.uniform3uiv(this.addr,t),bi(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;s.uniform4uiv(this.addr,t),bi(e,t)}}function Qh(s){return s.version===0&&(s.compareFunction=qu,s.needsUpdate=!0),s}function qv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Qh($p):r=Yp,e.setTexture2D(t||r,n)}function Xv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Kp,n)}function Yv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Qh(Zp):r=jp,e.setTextureCube(t||r,n)}function $v(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Jp,n)}function Zv(s){switch(s){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Nv;case 35674:return Dv;case 35675:return kv;case 35676:return Fv;case 5124:case 35670:return Uv;case 35667:case 35671:return zv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return Vv;case 36294:return Gv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return $v}}function Jv(s,t){s.uniform1fv(this.addr,t)}function Kv(s,t){let e=Zr(t,this.size,2);s.uniform2fv(this.addr,e)}function jv(s,t){let e=Zr(t,this.size,3);s.uniform3fv(this.addr,e)}function Qv(s,t){let e=Zr(t,this.size,4);s.uniform4fv(this.addr,e)}function ty(s,t){let e=Zr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ey(s,t){let e=Zr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function iy(s,t){let e=Zr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ny(s,t){s.uniform1iv(this.addr,t)}function sy(s,t){s.uniform2iv(this.addr,t)}function ry(s,t){s.uniform3iv(this.addr,t)}function oy(s,t){s.uniform4iv(this.addr,t)}function ay(s,t){s.uniform1uiv(this.addr,t)}function ly(s,t){s.uniform2uiv(this.addr,t)}function hy(s,t){s.uniform3uiv(this.addr,t)}function cy(s,t){s.uniform4uiv(this.addr,t)}function uy(s,t,e){let i=this.cache,n=t.length,r=jh(e,n);Mi(i,r)||(s.uniform1iv(this.addr,r),bi(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Qh($p):o=Yp;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function fy(s,t,e){let i=this.cache,n=t.length,r=jh(e,n);Mi(i,r)||(s.uniform1iv(this.addr,r),bi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Kp,r[o])}function dy(s,t,e){let i=this.cache,n=t.length,r=jh(e,n);Mi(i,r)||(s.uniform1iv(this.addr,r),bi(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Qh(Zp):o=jp;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function py(s,t,e){let i=this.cache,n=t.length,r=jh(e,n);Mi(i,r)||(s.uniform1iv(this.addr,r),bi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Jp,r[o])}function my(s){switch(s){case 5126:return Jv;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return ty;case 35675:return ey;case 35676:return iy;case 5124:case 35670:return ny;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return hy;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var nf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zv(e.type)}},sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=my(e.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Ip(s,t){s.seq.push(t),s.map[t.id]=t}function gy(s,t,e){let i=s.name,n=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),o=Qu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===n){Ip(e,h===void 0?new nf(a,s,t):new sf(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new rf(a),Ip(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);gy(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Lp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var xy=37297,vy=0;function yy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Np=new ye;function _y(s){Fe._getMatrix(Np,Fe.workingColorSpace,s);let t=`mat3( ${Np.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(s)){case Io:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yy(s.getShaderSource(t),a)}else return r}function My(s,t){let e=_y(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[Eu]:"Linear",[Cu]:"Reinhard",[Ru]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Nu]:"Neutral",[Iu]:"Custom"};function Sy(s,t){let e=by[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yh=new G;function wy(){Fe.getLuminanceCoefficients(Yh);let s=Yh.x.toFixed(4),t=Yh.y.toFixed(4),e=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Ay(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ey(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ga(s){return s!==""}function kp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(s){return s.replace(Cy,Ry)}function Ry(s,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return of(e)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(s){return s.replace(Py,Iy)}function Iy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function zp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ly={[ra]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function Ny(s){return Ly[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[Os]:"ENVMAP_MODE_REFRACTION"};function ky(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[Au]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function Uy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[s.combine]||"ENVMAP_BLENDING_NONE"}function zy(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ny(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ky(e),u=Uy(e),p=Ty(e),d=Ay(r),f=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ga).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(v=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,My("linearToOutputTexel",e.outputColorSpace),wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=of(o),o=kp(o,e),o=Fp(o,e),a=of(a),a=kp(a,e),a=Fp(a,e),o=Up(o),a=Up(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Te?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Te?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,_=g+m+a,b=Lp(n,n.VERTEX_SHADER,y),M=Lp(n,n.FRAGMENT_SHADER,_);n.attachShader(f,b),n.attachShader(f,M),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function w(E){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(f)||"",N=n.getShaderInfoLog(b)||"",R=n.getShaderInfoLog(M)||"",U=C.trim(),k=N.trim(),O=R.trim(),z=!0,q=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,b,M);else{let T=Dp(n,b,"vertex"),L=Dp(n,M,"fragment");pe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+T+`
`+L)}else U!==""?me("WebGLProgram: Program Info Log:",U):(k===""||O==="")&&(q=!1);q&&(E.diagnostics={runnable:z,programLog:U,vertexShader:{log:k,prefix:v},fragmentShader:{log:O,prefix:m}})}n.deleteShader(b),n.deleteShader(M),x=new Yr(n,f),S=Ey(n,f)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(f,xy)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vy++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=M,this}var Oy=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lf(t),e.set(t,i)),i}},lf=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function By(s){return s===Qn||s===da||s===pa}function Vy(s,t,e,i,n,r){let o=new ko,a=new af,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,S,A,E,C,N){let R=E.fog,U=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||k,O),q=p[x.type],T=i.precision;x.precision!==null&&(T=i.getMaxPrecision(x.precision),T!==x.precision&&me("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));let L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,W=L!==void 0?L.length:0,Y=0;U.morphAttributes.position!==void 0&&(Y=1),U.morphAttributes.normal!==void 0&&(Y=2),U.morphAttributes.color!==void 0&&(Y=3);let nt,B,j,et;if(q){let Vt=es[q];nt=Vt.vertexShader,B=Vt.fragmentShader}else{nt=x.vertexShader,B=x.fragmentShader;let Vt=a.getVertexShaderStage(x),ue=a.getFragmentShaderStage(x);a.update(x,Vt,ue),j=Vt.id,et=ue.id}let Z=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),pt=C.isInstancedMesh===!0,_t=C.isBatchedMesh===!0,ut=!!x.map,gt=!!x.matcap,Lt=!!z,at=Lt&&z.isPMREMTexture===!0,xt=!!x.aoMap,mt=!!x.lightMap,tt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Ot=!!x.displacementMap,Rt=!!x.emissiveMap,Ht=!!x.metalnessMap,ae=!!x.roughnessMap,le=x.anisotropy>0,X=x.clearcoat>0,Le=x.diffuseRoughness>0,xe=x.dispersion>0,Ne=x.retroreflectivity>0,Pt=x.iridescence>0,Ue=x.sheen>0,Qt=x.transmission>0,te=le&&!!x.anisotropyMap,F=X&&!!x.clearcoatMap,P=X&&!!x.clearcoatNormalMap,Q=X&&!!x.clearcoatRoughnessMap,wt=Le&&!!x.diffuseRoughnessMap,vt=Pt&&!!x.iridescenceMap,It=Pt&&!!x.iridescenceThicknessMap,Dt=Ue&&!!x.sheenColorMap,dt=Ue&&!!x.sheenRoughnessMap,ht=!!x.specularMap,Ct=!!x.specularColorMap,kt=!!x.specularIntensityMap,H=Qt&&!!x.transmissionMap,ft=Qt&&!!x.thicknessMap,Tt=!!x.gradientMap,yt=!!x.alphaMap,zt=x.alphaTest>0,Bt=!!x.alphaHash,ne=!!x.extensions,At=Kn;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(At=s.toneMapping);let ce=at?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Kt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:nt,fragmentShader:B,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:_t,batchingColor:_t&&C._colorsTexture!==null,instancing:pt,instancingColor:pt&&C.instanceColor!==null,instancingMorph:pt&&C.morphTexture!==null,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ut,matcap:gt,envMap:Lt,envMapMode:Lt&&z.mapping,envMapPMREM:at,envMapMaxLod:at?ce.length-1:null,envMapSize:at?ce[0].width:null,aoMap:xt,lightMap:mt,bumpMap:tt,normalMap:lt,displacementMap:Ot,emissiveMap:Rt,normalMapObjectSpace:lt&&x.normalMapType===ip,normalMapTangentSpace:lt&&x.normalMapType===Gu,packedNormalMap:lt&&x.normalMapType===Gu&&By(x.normalMap.format),metalnessMap:Ht,roughnessMap:ae,anisotropy:le,anisotropyMap:te,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:Q,diffuseRoughness:Le,diffuseRoughnessMap:wt,dispersion:xe,retroreflection:Ne,iridescence:Pt,iridescenceMap:vt,iridescenceThicknessMap:It,sheen:Ue,sheenColorMap:Dt,sheenRoughnessMap:dt,specularMap:ht,specularColorMap:Ct,specularIntensityMap:kt,transmission:Qt,transmissionMap:H,thicknessMap:ft,gradientMap:Tt,opaque:x.transparent===!1&&x.blending===Wr&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:zt,alphaHash:Bt,combine:x.combine,mapUv:ut&&d(x.map.channel),aoMapUv:xt&&d(x.aoMap.channel),lightMapUv:mt&&d(x.lightMap.channel),bumpMapUv:tt&&d(x.bumpMap.channel),normalMapUv:lt&&d(x.normalMap.channel),displacementMapUv:Ot&&d(x.displacementMap.channel),emissiveMapUv:Rt&&d(x.emissiveMap.channel),metalnessMapUv:Ht&&d(x.metalnessMap.channel),roughnessMapUv:ae&&d(x.roughnessMap.channel),anisotropyMapUv:te&&d(x.anisotropyMap.channel),clearcoatMapUv:F&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(x.sheenRoughnessMap.channel),specularMapUv:ht&&d(x.specularMap.channel),specularColorMapUv:Ct&&d(x.specularColorMap.channel),specularIntensityMapUv:kt&&d(x.specularIntensityMap.channel),transmissionMapUv:H&&d(x.transmissionMap.channel),thicknessMapUv:ft&&d(x.thicknessMap.channel),alphaMapUv:yt&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(lt||le),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(ut||yt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:ut&&x.map.isVideoTexture===!0&&Fe.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_e,flipSided:x.side===Ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=p[x.type],A;if(S){let E=es[S];A=yp.clone(E.uniforms)}else A=x.uniforms;return A}function _(x,S){let A=c.get(S);return A!==void 0?++A.usedTimes:(A=new zy(s,S,x,n),h.push(A),c.set(S,A)),A}function b(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function w(){a.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:h,dispose:w}}function Gy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Hy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Op(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,f,v,m,g){let y=s[t];return y===void 0?(y={id:p.id,object:p,geometry:d,material:f,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:g},s[t]=y):(y.id=p.id,y.object=p,y.geometry=d,y.material=f,y.materialVariant=o(p),y.groupOrder=v,y.renderOrder=p.renderOrder,y.z=m,y.group=g),t++,y}function l(p,d,f,v,m,g,y){y.reversedDepth===!0&&(m=-m);let _=a(p,d,f,v,m,g);f.transmission>0?i.push(_):f.transparent===!0?n.push(_):e.push(_)}function h(p,d,f,v,m,g){let y=a(p,d,f,v,m,g);f.transmission>0?i.unshift(y):f.transparent===!0?n.unshift(y):e.unshift(y)}function c(p,d){e.length>1&&e.sort(p||Hy),i.length>1&&i.sort(d||Op),n.length>1&&n.sort(d||Op)}function u(){for(let p=t,d=s.length;p<d;p++){let f=s[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function Wy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Bp,s.set(i,[o])):n>=r.length?(o=new Bp,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function qy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ae};break;case"SpotLight":e={position:new G,direction:new G,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Xy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Yy=0;function $y(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Zy(s){let t=new qy,e=Xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new G,r=new jt,o=new jt;function a(h){let c=0,u=0,p=0,d=0,f=0,v=0,m=0,g=0,y=0,_=0,b=0,M=0,w=0,x=0,S=0,A=0;h.sort($y);for(let C=0,N=h.length;C<N;C++){let R=h[C],U=R.color,k=R.intensity,O=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Qn?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=U.r*k,u+=U.g*k,p+=U.b*k;else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let T=R.shadow,L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),i.sunShadow[f]=L,i.sunShadowMap[f]=z;let W=T.getViewportCount();for(let Y=0;Y<W;Y++)i.sunShadowMatrix[v+Y]=T.getMatrix(Y),i.sunShadowCascade[v+Y]=T._cascadeData[Y];v+=W,f++}i.sun[d]=q,d++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let T=R.shadow,L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=q,m++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(U).multiplyScalar(k),q.distance=O,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[y]=q;let T=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,T.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[y]=T.matrix,R.castShadow){let L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,i.spotShadow[y]=L,i.spotShadowMap[y]=z,x++}y++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(U).multiplyScalar(k),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[_]=q,_++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let T=R.shadow,L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,L.shadowCameraNear=T.camera.near,L.shadowCameraFar=T.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(k),q.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[b]=q,b++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=p;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==_||E.hemiLength!==b||E.numSunShadows!==f||E.numDirectionalShadows!==M||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=y,E.rectAreaLength=_,E.hemiLength=b,E.numSunShadows=f,E.numDirectionalShadows=M,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=S,i.version=Yy++)}function l(h,c){let u=0,p=0,d=0,f=0,v=0,m=0,g=c.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let b=h[y];if(b.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let M=i.directional[p];M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),p++}else if(b.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Vp(s){let t=new Zy(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Jy(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Vp(s),t.set(n,[a])):r>=o.length?(a=new Vp(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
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
}`,Qy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],t_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Gp=new jt,ma=new G,tf=new G;function e_(s,t,e){let i=new fs,n=new Nt,r=new Nt,o=new Ke,a=new Xl,l=new Yl,h={},c=e.maxTextureSize,u={[Jn]:Ri,[Ri]:Jn,[_e]:_e},p=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Ky,fragmentShader:jy}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ie;f.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Fd&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let A=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Qs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=w.length;U<k;U++){let O=w[U],z=O.shadow;if(z===void 0){me("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let q=z.getFrameExtents();n.multiply(q),r.copy(z.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/q.x),n.x=r.x*q.x,z.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/q.y),n.y=r.y*q.y,z.mapSize.y=r.y));let T=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=T,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hr){if(O.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ci(n.x,n.y,{format:Qn,type:xn,minFilter:si,magFilter:si,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Un(n.x,n.y,Wi),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=$n,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze}else O.isPointLight?(z.map=new xa(n.x),z.map.depthTexture=new Ho(n.x,gn)):(z.map=new Ci(n.x,n.y),z.map.depthTexture=new Un(n.x,n.y,gn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=$n,this.type===ra?(z.map.depthTexture.compareFunction=T?Wu:Hu,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let L=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,S);let W=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Y=0;Y<L;Y++){let nt=z.getCamera(Y);if(O.isPointLight){let B=z.camera,j=z.matrix,et=O.distance||B.far;et!==B.far&&(B.far=et,B.updateProjectionMatrix()),ma.setFromMatrixPosition(O.matrixWorld),B.position.copy(ma),tf.copy(B.position),tf.add(Qy[Y]),B.up.copy(t_[Y]),B.lookAt(tf),B.updateMatrixWorld(),j.makeTranslation(-ma.x,-ma.y,-ma.z),Gp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Gp,B.coordinateSystem,B.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Y),s.clear();else{Y===0&&(s.setRenderTarget(z.map),s.clear());let B=z.getViewport(Y);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),N.viewport(o)}i=z.getFrustum(Y),b(x,S,nt,O,W,this.type)}z.isPointLightShadow!==!0&&this.type===Hr&&y(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,E,C)};function y(w,x){let S=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ci(n.x,n.y,{format:Qn,type:xn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,S,p,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,S,d,v,null)}function _(w,x,S,A){let E=null,C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,R=x.uuid,U=h[N];U===void 0&&(U={},h[N]=U);let k=U[R];k===void 0&&(k=E.clone(),U[R]=k,x.addEventListener("dispose",M)),E=k}if(E.visible=x.visible,E.wireframe=x.wireframe,A===Hr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=s.properties.get(E);N.light=S}return E}function b(w,x,S,A,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Hr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let U=t.update(w),k=w.material;if(Array.isArray(k)){let O=U.groups;for(let z=0,q=O.length;z<q;z++){let T=O[z],L=k[T.materialIndex];if(L&&L.visible){let W=_(w,L,A,C);w.onBeforeShadow(s,w,x,S,U,W,T),s.renderBufferDirect(S,null,U,W,w,T),w.onAfterShadow(s,w,x,S,U,W,T)}}}else if(k.visible){let O=_(w,k,A,C);w.onBeforeShadow(s,w,x,S,U,O,null),s.renderBufferDirect(S,null,U,O,w,null),w.onAfterShadow(s,w,x,S,U,O,null)}}let R=w.children;for(let U=0,k=R.length;U<k;U++)b(R[U],x,S,A,E,C)}function M(w){w.target.removeEventListener("dispose",M);for(let S in h){let A=h[S],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function i_(s,t){function e(){let H=!1,ft=new Ke,Tt=null,yt=new Ke(0,0,0,0);return{setMask:function(zt){Tt!==zt&&!H&&(s.colorMask(zt,zt,zt,zt),Tt=zt)},setLocked:function(zt){H=zt},setClear:function(zt,Bt,ne,At,ce){ce===!0&&(zt*=At,Bt*=At,ne*=At),ft.set(zt,Bt,ne,At),yt.equals(ft)===!1&&(s.clearColor(zt,Bt,ne,At),yt.copy(ft))},reset:function(){H=!1,Tt=null,yt.set(-1,0,0,0)}}}function i(){let H=!1,ft=!1,Tt=null,yt=null,zt=null;return{setReversed:function(Bt){if(ft!==Bt){let ne=t.get("EXT_clip_control");Bt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ft=Bt;let At=zt;zt=null,this.setClear(At)}},getReversed:function(){return ft},setTest:function(Bt){Bt?rt(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(Bt){Tt!==Bt&&!H&&(s.depthMask(Bt),Tt=Bt)},setFunc:function(Bt){if(ft&&(Bt=dp[Bt]),yt!==Bt){switch(Bt){case Sl:s.depthFunc(s.NEVER);break;case wl:s.depthFunc(s.ALWAYS);break;case Tl:s.depthFunc(s.LESS);break;case kr:s.depthFunc(s.LEQUAL);break;case Al:s.depthFunc(s.EQUAL);break;case El:s.depthFunc(s.GEQUAL);break;case Cl:s.depthFunc(s.GREATER);break;case Rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Bt}},setLocked:function(Bt){H=Bt},setClear:function(Bt){zt!==Bt&&(zt=Bt,ft&&(Bt=1-Bt),s.clearDepth(Bt))},reset:function(){H=!1,Tt=null,yt=null,zt=null,ft=!1}}}function n(){let H=!1,ft=null,Tt=null,yt=null,zt=null,Bt=null,ne=null,At=null,ce=null;return{setTest:function(Kt){H||(Kt?rt(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(Kt){ft!==Kt&&!H&&(s.stencilMask(Kt),ft=Kt)},setFunc:function(Kt,Vt,ue){(Tt!==Kt||yt!==Vt||zt!==ue)&&(s.stencilFunc(Kt,Vt,ue),Tt=Kt,yt=Vt,zt=ue)},setOp:function(Kt,Vt,ue){(Bt!==Kt||ne!==Vt||At!==ue)&&(s.stencilOp(Kt,Vt,ue),Bt=Kt,ne=Vt,At=ue)},setLocked:function(Kt){H=Kt},setClear:function(Kt){ce!==Kt&&(s.clearStencil(Kt),ce=Kt)},reset:function(){H=!1,ft=null,Tt=null,yt=null,zt=null,Bt=null,ne=null,At=null,ce=null}}}let r=new e,o=new i,a=new n,l={},h=new WeakMap,c={},u={},p={},d=new WeakMap,f=[],v=null,m=!1,g=null,y=null,_=null,b=null,M=null,w=null,x=null,S=new Ae(0,0,0),A=0,E=!1,C=null,N=null,R=null,U=null,k=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,T=s.getParameter(s.VERSION);T.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(T)[1]),z=q>=1):T.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),z=q>=2);let L=null,W={},Y=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),B=new Ke().fromArray(Y),j=new Ke().fromArray(nt);function et(H,ft,Tt,yt){let zt=new Uint8Array(4),Bt=s.createTexture();s.bindTexture(H,Bt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<Tt;ne++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,zt):s.texImage2D(ft+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,zt);return Bt}let Z={};Z[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(kr),lt(!1),Ot(Mu),rt(s.CULL_FACE),mt(Qs);function rt(H){c[H]!==!0&&(s.enable(H),c[H]=!0)}function pt(H){c[H]!==!1&&(s.disable(H),c[H]=!1)}function _t(H,ft){return H===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===ft&&p[s.READ_FRAMEBUFFER]===ft?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ft),p[s.DRAW_FRAMEBUFFER]=ft,p[s.READ_FRAMEBUFFER]=ft,!0):p[H]===ft?!1:(s.bindFramebuffer(H,ft),p[H]=ft,!0)}function ut(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),p[H]||null}function gt(H,ft){let Tt=f,yt=!1;if(H){Tt=d.get(ft),Tt===void 0&&(Tt=[],d.set(ft,Tt));let zt=H.textures;if(Tt.length!==zt.length||Tt[0]!==s.COLOR_ATTACHMENT0){for(let Bt=0,ne=zt.length;Bt<ne;Bt++)Tt[Bt]=s.COLOR_ATTACHMENT0+Bt;Tt.length=zt.length,yt=!0}}else Tt[0]!==s.BACK&&(Tt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(Tt)}function Lt(H){return v!==H?(s.useProgram(H),v=H,!0):!1}let at={[gs]:s.FUNC_ADD,[Ud]:s.FUNC_SUBTRACT,[zd]:s.FUNC_REVERSE_SUBTRACT};at[Od]=s.MIN,at[Bd]=s.MAX;let xt={[Vd]:s.ZERO,[Gd]:s.ONE,[oh]:s.SRC_COLOR,[wu]:s.SRC_ALPHA,[Yd]:s.SRC_ALPHA_SATURATE,[ah]:s.DST_COLOR,[Wd]:s.DST_ALPHA,[Hd]:s.ONE_MINUS_SRC_COLOR,[Tu]:s.ONE_MINUS_SRC_ALPHA,[Xd]:s.ONE_MINUS_DST_COLOR,[qd]:s.ONE_MINUS_DST_ALPHA,[$d]:s.CONSTANT_COLOR,[Zd]:s.ONE_MINUS_CONSTANT_COLOR,[Jd]:s.CONSTANT_ALPHA,[Kd]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(H,ft,Tt,yt,zt,Bt,ne,At,ce,Kt){if(H===Qs){m===!0&&(pt(s.BLEND),m=!1);return}if(m===!1&&(rt(s.BLEND),m=!0),H!==rh){if(H!==g||Kt!==E){if((y!==gs||M!==gs)&&(s.blendEquation(s.FUNC_ADD),y=gs,M=gs),Kt)switch(H){case Wr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oa:s.blendFunc(s.ONE,s.ONE);break;case bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Su:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:pe("WebGLState: Invalid blending: ",H);break}else switch(H){case Wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bu:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",H);break}_=null,b=null,w=null,x=null,S.set(0,0,0),A=0,g=H,E=Kt}return}zt=zt||ft,Bt=Bt||Tt,ne=ne||yt,(ft!==y||zt!==M)&&(s.blendEquationSeparate(at[ft],at[zt]),y=ft,M=zt),(Tt!==_||yt!==b||Bt!==w||ne!==x)&&(s.blendFuncSeparate(xt[Tt],xt[yt],xt[Bt],xt[ne]),_=Tt,b=yt,w=Bt,x=ne),(At.equals(S)===!1||ce!==A)&&(s.blendColor(At.r,At.g,At.b,ce),S.copy(At),A=ce),g=H,E=!1}function tt(H,ft){H.side===_e?pt(s.CULL_FACE):rt(s.CULL_FACE);let Tt=H.side===Ri;ft&&(Tt=!Tt),lt(Tt),H.blending===Wr&&H.transparent===!1?mt(Qs):mt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let yt=H.stencilWrite;a.setTest(yt),yt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){C!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),C=H)}function Ot(H){H!==Dd?(rt(s.CULL_FACE),H!==N&&(H===Mu?s.cullFace(s.BACK):H===kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),N=H}function Rt(H){H!==R&&(z&&s.lineWidth(H),R=H)}function Ht(H,ft,Tt){H?(rt(s.POLYGON_OFFSET_FILL),(U!==ft||k!==Tt)&&(U=ft,k=Tt,o.getReversed()&&(ft=-ft,Tt=-Tt),s.polygonOffset(ft,Tt))):pt(s.POLYGON_OFFSET_FILL)}function ae(H){H?rt(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function le(H){H===void 0&&(H=s.TEXTURE0+O-1),L!==H&&(s.activeTexture(H),L=H)}function X(H,ft,Tt){Tt===void 0&&(L===null?Tt=s.TEXTURE0+O-1:Tt=L);let yt=W[Tt];yt===void 0&&(yt={type:void 0,texture:void 0},W[Tt]=yt),(yt.type!==H||yt.texture!==ft)&&(L!==Tt&&(s.activeTexture(Tt),L=Tt),s.bindTexture(H,ft||Z[H]),yt.type=H,yt.texture=ft)}function Le(){let H=W[L];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xe(){try{s.compressedTexImage2D(...arguments)}catch(H){pe("WebGLState:",H)}}function Ne(){try{s.compressedTexImage3D(...arguments)}catch(H){pe("WebGLState:",H)}}function Pt(){try{s.texSubImage2D(...arguments)}catch(H){pe("WebGLState:",H)}}function Ue(){try{s.texSubImage3D(...arguments)}catch(H){pe("WebGLState:",H)}}function Qt(){try{s.compressedTexSubImage2D(...arguments)}catch(H){pe("WebGLState:",H)}}function te(){try{s.compressedTexSubImage3D(...arguments)}catch(H){pe("WebGLState:",H)}}function F(){try{s.texStorage2D(...arguments)}catch(H){pe("WebGLState:",H)}}function P(){try{s.texStorage3D(...arguments)}catch(H){pe("WebGLState:",H)}}function Q(){try{s.texImage2D(...arguments)}catch(H){pe("WebGLState:",H)}}function wt(){try{s.texImage3D(...arguments)}catch(H){pe("WebGLState:",H)}}function vt(H){return u[H]!==void 0?u[H]:s.getParameter(H)}function It(H,ft){u[H]!==ft&&(s.pixelStorei(H,ft),u[H]=ft)}function Dt(H){B.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),B.copy(H))}function dt(H){j.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),j.copy(H))}function ht(H,ft){let Tt=h.get(ft);Tt===void 0&&(Tt=new WeakMap,h.set(ft,Tt));let yt=Tt.get(H);yt===void 0&&(yt=s.getUniformBlockIndex(ft,H.name),s.uniformBlockBinding(ft,yt,yt),Tt.set(H,yt))}function Ct(H,ft,Tt){let zt=h.get(ft).get(H);l[zt]!==Tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,zt,Tt),l[zt]=Tt)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},L=null,W={},p={},l={},d=new WeakMap,f=[],v=null,m=!1,g=null,y=null,_=null,b=null,M=null,w=null,x=null,S=new Ae(0,0,0),A=0,E=!1,C=null,N=null,R=null,U=null,k=null,B.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:pt,bindFramebuffer:_t,getBoundFramebuffer:ut,drawBuffers:gt,useProgram:Lt,setBlending:mt,setMaterial:tt,setFlipSided:lt,setCullFace:Ot,setLineWidth:Rt,setPolygonOffset:Ht,setScissorTest:ae,activeTexture:le,bindTexture:X,unbindTexture:Le,compressedTexImage2D:xe,compressedTexImage3D:Ne,texImage2D:Q,texImage3D:wt,pixelStorei:It,getParameter:vt,updateUBOMapping:ht,uniformBlockBinding:Ct,texStorage2D:F,texStorage3D:P,texSubImage2D:Pt,texSubImage3D:Ue,compressedTexSubImage2D:Qt,compressedTexSubImage3D:te,scissor:Dt,viewport:dt,reset:kt}}function n_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,c=new WeakMap,u=new Set,p,d=new WeakMap,f=new Set,v=new FinalizationRegistry(F=>f.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,P){return m?new OffscreenCanvas(F,P):No("canvas")}function y(F,P,Q){let wt=1,vt=te(F);if((vt.width>Q||vt.height>Q)&&(wt=Q/Math.max(vt.width,vt.height)),wt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let It=Math.floor(wt*vt.width),Dt=Math.floor(wt*vt.height);p===void 0&&(p=g(It,Dt));let dt=P?g(It,Dt):p;return dt.width=It,dt.height=Dt,dt.getContext("2d").drawImage(F,0,0,It,Dt),me("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+It+"x"+Dt+")."),dt}else return"data"in F&&me("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),F;return F}function _(F){return F.type===Wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function b(F){s.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(F,P,Q,wt,vt,It=!1){if(F!==null){if(s[F]!==void 0)return s[F];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Dt;wt&&(Dt=t.get("EXT_texture_norm16"),Dt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=P;if(P===s.RED&&(Q===s.FLOAT&&(dt=s.R32F),Q===s.HALF_FLOAT&&(dt=s.R16F),Q===s.UNSIGNED_BYTE&&(dt=s.R8),Q===s.UNSIGNED_SHORT&&Dt&&(dt=Dt.R16_EXT),Q===s.SHORT&&Dt&&(dt=Dt.R16_SNORM_EXT)),P===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.R8UI),Q===s.UNSIGNED_SHORT&&(dt=s.R16UI),Q===s.UNSIGNED_INT&&(dt=s.R32UI),Q===s.BYTE&&(dt=s.R8I),Q===s.SHORT&&(dt=s.R16I),Q===s.INT&&(dt=s.R32I)),P===s.RG&&(Q===s.FLOAT&&(dt=s.RG32F),Q===s.HALF_FLOAT&&(dt=s.RG16F),Q===s.UNSIGNED_BYTE&&(dt=s.RG8),Q===s.UNSIGNED_SHORT&&Dt&&(dt=Dt.RG16_EXT),Q===s.SHORT&&Dt&&(dt=Dt.RG16_SNORM_EXT)),P===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.RG8UI),Q===s.UNSIGNED_SHORT&&(dt=s.RG16UI),Q===s.UNSIGNED_INT&&(dt=s.RG32UI),Q===s.BYTE&&(dt=s.RG8I),Q===s.SHORT&&(dt=s.RG16I),Q===s.INT&&(dt=s.RG32I)),P===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(dt=s.RGB16UI),Q===s.UNSIGNED_INT&&(dt=s.RGB32UI),Q===s.BYTE&&(dt=s.RGB8I),Q===s.SHORT&&(dt=s.RGB16I),Q===s.INT&&(dt=s.RGB32I)),P===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(dt=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(dt=s.RGBA16UI),Q===s.UNSIGNED_INT&&(dt=s.RGBA32UI),Q===s.BYTE&&(dt=s.RGBA8I),Q===s.SHORT&&(dt=s.RGBA16I),Q===s.INT&&(dt=s.RGBA32I)),P===s.RGB&&(Q===s.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGB16_EXT),Q===s.SHORT&&Dt&&(dt=Dt.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(dt=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(dt=s.R11F_G11F_B10F)),P===s.RGBA){let ht=It?Io:Fe.getTransfer(vt);Q===s.FLOAT&&(dt=s.RGBA32F),Q===s.HALF_FLOAT&&(dt=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(dt=ht===Be?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGBA16_EXT),Q===s.SHORT&&Dt&&(dt=Dt.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(F,P){let Q;return F?P===null||P===gn||P===tr?Q=s.DEPTH24_STENCIL8:P===Wi?Q=s.DEPTH32F_STENCIL8:P===qr&&(Q=s.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===gn||P===tr?Q=s.DEPTH_COMPONENT24:P===Wi?Q=s.DEPTH_COMPONENT32F:P===qr&&(Q=s.DEPTH_COMPONENT16),Q}function S(F,P){return _(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ze&&F.minFilter!==si?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function A(F){let P=new WeakRef(F);i.get(F).__ref=P,f.add(P),v.register(F,P,P)}function E(F){let P=i.get(F).__ref;P!==void 0&&(f.delete(P),v.unregister(P))}function C(F){R(F.target)}function N(F){U(F.target)}function R(F){F.removeEventListener("dispose",C),E(F),O(F),F.isVideoTexture&&c.delete(F),F.isHTMLTexture&&u.delete(F)}function U(F){F.removeEventListener("dispose",N),E(F),q(F)}function k(){for(let F of f){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?U(P):R(P))}f.clear(),u.clear()}function O(F){let P=i.get(F);if(P.__webglInit===void 0)return;let Q=F.source,wt=d.get(Q);if(wt){let vt=wt[P.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&z(F),Object.keys(wt).length===0&&d.delete(Q)}i.remove(F)}function z(F){let P=i.get(F);s.deleteTexture(P.__webglTexture);let Q=F.source,wt=d.get(Q);delete wt[P.__cacheKey],o.memory.textures--}function q(F){let P=i.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Q=F.depthTexture;if(Q&&Q.renderTarget===F&&R(Q),F.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(P.__webglFramebuffer[vt]))for(let It=0;It<P.__webglFramebuffer[vt].length;It++)s.deleteFramebuffer(P.__webglFramebuffer[vt][It]);else s.deleteFramebuffer(P.__webglFramebuffer[vt]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[vt])}else{if(Array.isArray(P.__webglFramebuffer))for(let vt=0;vt<P.__webglFramebuffer.length;vt++)s.deleteFramebuffer(P.__webglFramebuffer[vt]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let vt=0;vt<P.__webglColorRenderbuffer.length;vt++)P.__webglColorRenderbuffer[vt]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[vt]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let wt=F.textures;for(let vt=0,It=wt.length;vt<It;vt++){let Dt=i.get(wt[vt]);Dt.__webglTexture&&(s.deleteTexture(Dt.__webglTexture),o.memory.textures--),i.remove(wt[vt])}i.remove(F)}let T=0;function L(){T=0}function W(){return T}function Y(F){T=F}function nt(){let F=T;return F>=n.maxTextures&&me("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+n.maxTextures),T+=1,F}function B(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function j(F,P){let Q=i.get(F);if(F.isVideoTexture&&Ue(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Q.__version!==F.version){let wt=F.image;if(wt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Q,F,P);return}}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+P)}function et(F,P){let Q=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){mt(Q,F,P);return}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+P)}function Z(F,P){let Q=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){mt(Q,F,P);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+P)}function rt(F,P){let Q=i.get(F);if(F.version>0&&Q.__version!==F.version){tt(Q,F,P);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+P)}let pt={[Pl]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[Il]:s.MIRRORED_REPEAT},_t={[Ze]:s.NEAREST,[lh]:s.NEAREST_MIPMAP_NEAREST,[ku]:s.NEAREST_MIPMAP_LINEAR,[si]:s.LINEAR,[tp]:s.LINEAR_MIPMAP_NEAREST,[tn]:s.LINEAR_MIPMAP_LINEAR},ut={[sp]:s.NEVER,[qu]:s.ALWAYS,[rp]:s.LESS,[Hu]:s.LEQUAL,[op]:s.EQUAL,[Wu]:s.GEQUAL,[ap]:s.GREATER,[lp]:s.NOTEQUAL};function gt(F,P){let Q=P.magFilter,wt=P.minFilter;if(P.type===Wi&&P.format!==$n&&P.format!==jn&&t.has("OES_texture_float_linear")===!1&&((Q!==Ze||wt!==Ze&&wt!==lh)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Ze,wt=wt!==Ze&&wt!==si&&P.mipmaps.length>0?lh:Ze),s.texParameteri(F,s.TEXTURE_WRAP_S,pt[P.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,pt[P.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,pt[P.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,_t[Q]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,_t[wt]),P.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ut[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ze||P.minFilter!==ku&&P.minFilter!==tn||P.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let vt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,n.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Lt(F,P){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",C),A(P));let wt=P.source,vt=d.get(wt);vt===void 0&&(vt={},d.set(wt,vt));let It=B(P);if(It!==F.__cacheKey){vt[It]===void 0&&(vt[It]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),vt[It].usedTimes++;let Dt=vt[F.__cacheKey];Dt!==void 0&&(vt[F.__cacheKey].usedTimes--,Dt.usedTimes===0&&z(P)),F.__cacheKey=It,F.__webglTexture=vt[It].texture}return Q}function at(F,P,Q){return Math.floor(Math.floor(F/Q)/P)}function xt(F,P,Q,wt){let It=F.updateRanges;if(It.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,Q,wt,P.data);else{It.sort((kt,H)=>kt.start-H.start);let Dt=0;for(let kt=1;kt<It.length;kt++){let H=It[Dt],ft=It[kt],Tt=H.start+H.count,yt=at(ft.start,P.width,4),zt=at(H.start,P.width,4);ft.start<=Tt+1&&yt===zt&&at(ft.start+ft.count-1,P.width,4)===yt?H.count=Math.max(H.count,ft.start+ft.count-H.start):(++Dt,It[Dt]=ft)}It.length=Dt+1;let dt=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,P.width);for(let kt=0,H=It.length;kt<H;kt++){let ft=It[kt],Tt=Math.floor(ft.start/4),yt=Math.ceil(ft.count/4),zt=Tt%P.width,Bt=Math.floor(Tt/P.width),ne=yt,At=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(s.TEXTURE_2D,0,zt,Bt,ne,At,Q,wt,P.data)}F.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,dt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function mt(F,P,Q){let wt=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(wt=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(wt=s.TEXTURE_3D);let vt=Lt(F,P),It=P.source;e.bindTexture(wt,F.__webglTexture,s.TEXTURE0+Q);let Dt=i.get(It);if(It.version!==Dt.__version||vt===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let At=Fe.getPrimaries(Fe.workingColorSpace),ce=P.colorSpace===vs?null:Fe.getPrimaries(P.colorSpace),Kt=P.colorSpace===vs||At===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment);let ht=y(P.image,!1,n.maxTextureSize);ht=Qt(P,ht);let Ct=r.convert(P.format,P.colorSpace),kt=r.convert(P.type),H=w(P.internalFormat,Ct,kt,P.normalized,P.colorSpace,P.isVideoTexture);gt(wt,P);let ft,Tt=P.mipmaps,yt=P.isVideoTexture!==!0,zt=Dt.__version===void 0||vt===!0,Bt=It.dataReady,ne=S(P,ht);if(P.isDepthTexture)H=x(P.format===jn,P.type),zt&&(yt?e.texStorage2D(s.TEXTURE_2D,1,H,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,H,ht.width,ht.height,0,Ct,kt,null));else if(P.isDataTexture)if(Tt.length>0){yt&&zt&&e.texStorage2D(s.TEXTURE_2D,ne,H,Tt[0].width,Tt[0].height);for(let At=0,ce=Tt.length;At<ce;At++)ft=Tt[At],yt?Bt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ft.width,ft.height,Ct,kt,ft.data):e.texImage2D(s.TEXTURE_2D,At,H,ft.width,ft.height,0,Ct,kt,ft.data);P.generateMipmaps=!1}else yt?(zt&&e.texStorage2D(s.TEXTURE_2D,ne,H,ht.width,ht.height),Bt&&xt(P,ht,Ct,kt)):e.texImage2D(s.TEXTURE_2D,0,H,ht.width,ht.height,0,Ct,kt,ht.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){yt&&zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,H,Tt[0].width,Tt[0].height,ht.depth);for(let At=0,ce=Tt.length;At<ce;At++)if(ft=Tt[At],P.format!==vi)if(Ct!==null)if(yt){if(Bt)if(P.layerUpdates.size>0){let Kt=ju(ft.width,ft.height,P.format,P.type);for(let Vt of P.layerUpdates){let ue=ft.data.subarray(Vt*Kt/ft.data.BYTES_PER_ELEMENT,(Vt+1)*Kt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,Vt,ft.width,ft.height,1,Ct,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,ht.depth,Ct,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,At,H,ft.width,ft.height,ht.depth,0,ft.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,At,0,0,0,ft.width,ft.height,ht.depth,Ct,kt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,At,H,ft.width,ft.height,ht.depth,0,Ct,kt,ft.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{yt&&zt&&e.texStorage2D(s.TEXTURE_2D,ne,H,Tt[0].width,Tt[0].height);for(let At=0,ce=Tt.length;At<ce;At++)ft=Tt[At],P.format!==vi?Ct!==null?yt?Bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,At,0,0,ft.width,ft.height,Ct,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,At,H,ft.width,ft.height,0,ft.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Bt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,ft.width,ft.height,Ct,kt,ft.data):e.texImage2D(s.TEXTURE_2D,At,H,ft.width,ft.height,0,Ct,kt,ft.data)}else if(P.isDataArrayTexture)if(yt){if(zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,H,ht.width,ht.height,ht.depth),Bt)if(P.layerUpdates.size>0){let At=ju(ht.width,ht.height,P.format,P.type);for(let ce of P.layerUpdates){let Kt=ht.data.subarray(ce*At/ht.data.BYTES_PER_ELEMENT,(ce+1)*At/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,ht.width,ht.height,1,Ct,kt,Kt)}P.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,kt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,ht.width,ht.height,ht.depth,0,Ct,kt,ht.data);else if(P.isData3DTexture)yt?(zt&&e.texStorage3D(s.TEXTURE_3D,ne,H,ht.width,ht.height,ht.depth),Bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,kt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,H,ht.width,ht.height,ht.depth,0,Ct,kt,ht.data);else if(P.isFramebufferTexture){if(zt)if(yt)e.texStorage2D(s.TEXTURE_2D,ne,H,ht.width,ht.height);else{let At=ht.width,ce=ht.height;for(let Kt=0;Kt<ne;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,H,At,ce,0,Ct,kt,null),At>>=1,ce>>=1}}else if(P.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let At=s.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==At){At.appendChild(ht),u.add(P),At.onpaint=ue=>{let Qe=ue.changedElements;for(let pi of u)Qe.includes(pi.image)&&(pi.needsUpdate=!0)},At.requestPaint();return}let ce;try{ce=At.getElementImageDefaultSize(ht)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;At.requestPaint();return}let Kt=Math.ceil(ce.width),Vt=Math.ceil(ce.height);if(Kt===0||Vt===0)return;(zt||F.__width!==Kt||F.__height!==Vt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Kt,Vt,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=Kt,F.__height=Vt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ht,{width:Kt,height:Vt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(yt&&zt){let At=te(Tt[0]);e.texStorage2D(s.TEXTURE_2D,ne,H,At.width,At.height)}for(let At=0,ce=Tt.length;At<ce;At++)ft=Tt[At],yt?Bt&&e.texSubImage2D(s.TEXTURE_2D,At,0,0,Ct,kt,ft):e.texImage2D(s.TEXTURE_2D,At,H,Ct,kt,ft);P.generateMipmaps=!1}else if(yt){if(zt){let At=te(ht);e.texStorage2D(s.TEXTURE_2D,ne,H,At.width,At.height)}Bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,kt,ht)}else e.texImage2D(s.TEXTURE_2D,0,H,Ct,kt,ht);_(P)&&P.mipmapsAutoUpdate===!0&&b(wt),Dt.__version=It.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function tt(F,P,Q){if(P.image.length!==6)return;let wt=Lt(F,P),vt=P.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+Q);let It=i.get(vt);if(vt.version!==It.__version||wt===!0){e.activeTexture(s.TEXTURE0+Q);let Dt=Fe.getPrimaries(Fe.workingColorSpace),dt=P.colorSpace===vs?null:Fe.getPrimaries(P.colorSpace),ht=P.colorSpace===vs||Dt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ct=P.isCompressedTexture||P.image[0].isCompressedTexture,kt=P.image[0]&&P.image[0].isDataTexture,H=[];for(let Vt=0;Vt<6;Vt++)!Ct&&!kt?H[Vt]=y(P.image[Vt],!0,n.maxCubemapSize):H[Vt]=kt?P.image[Vt].image:P.image[Vt],H[Vt]=Qt(P,H[Vt]);let ft=H[0],Tt=r.convert(P.format,P.colorSpace),yt=r.convert(P.type),zt=w(P.internalFormat,Tt,yt,P.normalized,P.colorSpace),Bt=P.isVideoTexture!==!0,ne=It.__version===void 0||wt===!0,At=vt.dataReady,ce=S(P,ft);gt(s.TEXTURE_CUBE_MAP,P);let Kt;if(P.isDepthTexture){if(zt=x(P.format===jn,P.type),ne)if(Bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,zt,ft.width,ft.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,ft.width,ft.height,0,Tt,yt,null)}else if(Ct){Bt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,zt,ft.width,ft.height);for(let Vt=0;Vt<6;Vt++){Kt=H[Vt].mipmaps;for(let ue=0;ue<Kt.length;ue++){let Qe=Kt[ue];P.format!==vi?Tt!==null?Bt?At&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue,0,0,Qe.width,Qe.height,Tt,Qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue,zt,Qe.width,Qe.height,0,Qe.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue,0,0,Qe.width,Qe.height,Tt,yt,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue,zt,Qe.width,Qe.height,0,Tt,yt,Qe.data)}}}else{if(Kt=P.mipmaps,Bt&&ne){Kt.length>0&&ce++;let Vt=te(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,zt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(kt){Bt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,H[Vt].width,H[Vt].height,Tt,yt,H[Vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,H[Vt].width,H[Vt].height,0,Tt,yt,H[Vt].data);for(let ue=0;ue<Kt.length;ue++){let pi=Kt[ue].image[Vt].image;Bt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue+1,0,0,pi.width,pi.height,Tt,yt,pi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue+1,zt,pi.width,pi.height,0,Tt,yt,pi.data)}}else{Bt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Tt,yt,H[Vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,zt,Tt,yt,H[Vt]);for(let ue=0;ue<Kt.length;ue++){let Qe=Kt[ue];Bt?At&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue+1,0,0,Tt,yt,Qe.image[Vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ue+1,zt,Tt,yt,Qe.image[Vt])}}}_(P)&&P.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),It.__version=vt.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function lt(F,P,Q,wt,vt,It){let Dt=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),ht=w(Q.internalFormat,Dt,dt,Q.normalized,Q.colorSpace),Ct=i.get(P),kt=i.get(Q);if(kt.__renderTarget=P,!Ct.__hasExternalTextures){let H=Math.max(1,P.width>>It),ft=Math.max(1,P.height>>It);vt===s.TEXTURE_3D||vt===s.TEXTURE_2D_ARRAY?e.texImage3D(vt,It,ht,H,ft,P.depth,0,Dt,dt,null):e.texImage2D(vt,It,ht,H,ft,0,Dt,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),Pt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,vt,kt.__webglTexture,0,Ne(P)):(vt===s.TEXTURE_2D||vt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,wt,vt,kt.__webglTexture,It),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(F,P,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,F),P.depthBuffer){let wt=P.depthTexture,vt=wt&&wt.isDepthTexture?wt.type:null,It=x(P.stencilBuffer,vt),Dt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Pt(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne(P),It,P.width,P.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne(P),It,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,It,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,F)}else{let wt=P.textures;for(let vt=0;vt<wt.length;vt++){let It=wt[vt],Dt=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),ht=w(It.internalFormat,Dt,dt,It.normalized,It.colorSpace);Pt(P)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne(P),ht,P.width,P.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne(P),ht,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,ht,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(F,P,Q){let wt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=i.get(P.depthTexture);vt.__renderTarget=P;let It=wt?P.depthTexture.image[0]:P.depthTexture.image;(!vt.__webglTexture||It.width!==P.width||It.height!==P.height)&&(It.width=P.width,It.height=P.height,P.depthTexture.needsUpdate=!0),wt?rt(P.depthTexture,0):j(P.depthTexture,0);let Dt=vt.__webglTexture,dt=Ne(P),ht=wt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Ct=P.depthTexture.format===jn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(P.depthTexture.format===$n)Pt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ht,Dt,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ht,Dt,0);else if(P.depthTexture.format===jn)Pt(P)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,ht,Dt,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,ht,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(F){let P=i.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let wt=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),wt){let vt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,wt.removeEventListener("dispose",vt)};wt.addEventListener("dispose",vt),P.__depthDisposeCallback=vt}P.__boundDepthTexture=wt}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(Q)for(let wt=0;wt<6;wt++)Rt(P.__webglFramebuffer[wt],F,wt);else F.texture.mipmaps.length>0?Rt(P.__webglFramebuffer[0],F,0):Rt(P.__webglFramebuffer,F,0);else if(Q){P.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[wt]),P.__webglDepthbuffer[wt]===void 0)P.__webglDepthbuffer[wt]=s.createRenderbuffer(),Ot(P.__webglDepthbuffer[wt],F,!1);else{let vt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=P.__webglDepthbuffer[wt];s.bindRenderbuffer(s.RENDERBUFFER,It),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,It)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),Ot(P.__webglDepthbuffer,F,!1);else{let vt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,It),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,It)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(F,P,Q){let wt=i.get(F);P!==void 0&&lt(wt.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Ht(F)}function le(F){let P=F.texture,Q=i.get(F),wt=i.get(P);F.addEventListener("dispose",N),A(F);let vt=F.textures,It=F.isWebGLCubeRenderTarget===!0,Dt=vt.length>1;if(Dt||(wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture()),wt.__version=P.version,o.memory.textures++),It){Q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(P.mipmaps.length>0){Q.__webglFramebuffer[dt]=[];for(let ht=0;ht<P.mipmaps.length;ht++)Q.__webglFramebuffer[dt][ht]=s.createFramebuffer()}else Q.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(P.mipmaps.length>0){Q.__webglFramebuffer=[];for(let dt=0;dt<P.mipmaps.length;dt++)Q.__webglFramebuffer[dt]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let dt=0,ht=vt.length;dt<ht;dt++){let Ct=i.get(vt[dt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&Pt(F)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let dt=0;dt<vt.length;dt++){let ht=vt[dt];Q.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[dt]);let Ct=r.convert(ht.format,ht.colorSpace),kt=r.convert(ht.type),H=w(ht.internalFormat,Ct,kt,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),ft=Ne(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,H,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,Q.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ot(Q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(It){e.bindTexture(s.TEXTURE_CUBE_MAP,wt.__webglTexture),gt(s.TEXTURE_CUBE_MAP,P);for(let dt=0;dt<6;dt++)if(P.mipmaps.length>0)for(let ht=0;ht<P.mipmaps.length;ht++)lt(Q.__webglFramebuffer[dt][ht],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ht);else lt(Q.__webglFramebuffer[dt],F,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);_(P)?b(s.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let dt=0,ht=vt.length;dt<ht;dt++){let Ct=vt[dt],kt=i.get(Ct),H=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(H=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,kt.__webglTexture),gt(H,Ct),lt(Q.__webglFramebuffer,F,Ct,s.COLOR_ATTACHMENT0+dt,H,0),_(Ct)&&b(H)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),gt(dt,P),P.mipmaps.length>0)for(let ht=0;ht<P.mipmaps.length;ht++)lt(Q.__webglFramebuffer[ht],F,P,s.COLOR_ATTACHMENT0,dt,ht);else lt(Q.__webglFramebuffer,F,P,s.COLOR_ATTACHMENT0,dt,0);_(P)?b(dt):P.mipmaps.length>0&&s.texParameteri(dt,s.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Ht(F)}function X(F){let P=F.textures;for(let Q=0,wt=P.length;Q<wt;Q++){let vt=P[Q];if(_(vt)&&vt.mipmapsAutoUpdate===!0){let It=M(F),Dt=i.get(vt).__webglTexture;e.bindTexture(It,Dt),b(It),e.unbindTexture()}}}let Le=[];function xe(F){if(F.samples>0){if(Pt(F)===!1){let P=F.textures,Q=F.width,wt=F.height,vt=s.COLOR_BUFFER_BIT,It=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=i.get(F),dt=P.length>1;if(dt)for(let Ct=0;Ct<P.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<P.length;Ct++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(vt|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(vt|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let kt=i.get(P[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,Q,wt,0,0,Q,wt,vt,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+Ct),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Le.push(It),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Ct=0;Ct<P.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let kt=i.get(P[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let P=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function Ne(F){return Math.min(n.maxSamples,F.samples)}function Pt(F){let P=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ue(F){let P=o.render.frame;c.get(F)!==P&&(c.set(F,P),F.update())}function Qt(F,P){let Q=F.colorSpace,wt=F.format,vt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==Ks&&Q!==vs&&(Fe.getTransfer(Q)===Be?(wt!==vi||vt!==fi)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",Q)),P}function te(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=nt,this.resetTextureUnits=L,this.getTextureUnits=W,this.setTextureUnits=Y,this.setTexture2D=j,this.setTexture2DArray=et,this.setTexture3D=Z,this.setTextureCube=rt,this.rebindTextures=ae,this.setupRenderTarget=le,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Pt,this.dispose=k}function s_(s,t){function e(i,n=vs){let r,o=Fe.getTransfer(n);if(i===fi)return s.UNSIGNED_BYTE;if(i===ch)return s.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return s.BYTE;if(i===Uu)return s.SHORT;if(i===qr)return s.UNSIGNED_SHORT;if(i===hh)return s.INT;if(i===gn)return s.UNSIGNED_INT;if(i===Wi)return s.FLOAT;if(i===xn)return s.HALF_FLOAT;if(i===Bu)return s.ALPHA;if(i===Vu)return s.RGB;if(i===vi)return s.RGBA;if(i===$n)return s.DEPTH_COMPONENT;if(i===jn)return s.DEPTH_STENCIL;if(i===er)return s.RED;if(i===fh)return s.RED_INTEGER;if(i===Qn)return s.RG;if(i===dh)return s.RG_INTEGER;if(i===ph)return s.RGBA_INTEGER;if(i===ha||i===ca||i===ua||i===fa)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mh||i===gh||i===xh||i===vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===_h||i===Mh||i===bh||i===Sh||i===da||i===wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yh||i===_h)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bh)return r.COMPRESSED_R11_EAC;if(i===Sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===Ah||i===Eh||i===Ch||i===Rh||i===Ph||i===Ih||i===Lh||i===Nh||i===Dh||i===kh||i===Fh||i===Uh||i===zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Th)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ch)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ph)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zh)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oh||i===Bh||i===Vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oh)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===Hh||i===pa||i===Wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ge({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Zn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,p=null,d=null,f=null,v=typeof XRWebGLBinding<"u",m=new hf,g={},y=e.getContextAttributes(),_=null,b=null,M=[],w=[],x=new Nt,S=null,A=null,E=new Vi;E.viewport=new Ke;let C=new Vi;C.viewport=new Ke;let N=[E,C],R=new sh,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=M[B];return j===void 0&&(j=new zr,M[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=M[B];return j===void 0&&(j=new zr,M[B]=j),j.getGripSpace()},this.getHand=function(B){let j=M[B];return j===void 0&&(j=new zr,M[B]=j),j.getHandSpace()};function O(B){let j=w.indexOf(B.inputSource);if(j===-1)return;let et=M[j];et!==void 0&&(et.update(B.inputSource,B.frame,h||o),et.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",q);for(let B=0;B<M.length;B++){let j=w[B];j!==null&&(w[B]=null,M[B].disconnect(j))}U=null,k=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(_),d=null,p=null,u=null,n=null,b=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let B=A.camera;B.fov=A.fov,B.zoom=A.zoom,B.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(B){h=B},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(B){if(n=B,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",z),n.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,Z=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=y.stencil?jn:$n,Z=y.stencil?tr:gn);let pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(pt),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Ci(p.textureWidth,p.textureHeight,{format:vi,type:fi,depthTexture:new Un(p.textureWidth,p.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ci(d.framebufferWidth,d.framebufferHeight,{format:vi,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(a),nt.setContext(n),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(B){for(let j=0;j<B.removed.length;j++){let et=B.removed[j],Z=w.indexOf(et);Z>=0&&(w[Z]=null,M[Z].disconnect(et))}for(let j=0;j<B.added.length;j++){let et=B.added[j],Z=w.indexOf(et);if(Z===-1){for(let pt=0;pt<M.length;pt++)if(pt>=w.length){w.push(et),Z=pt;break}else if(w[pt]===null){w[pt]=et,Z=pt;break}if(Z===-1)break}let rt=M[Z];rt&&rt.connect(et)}}function T(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(n===null)return;let j=B.near,et=B.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(et=m.depthFar)),R.near=C.near=E.near=j,R.far=C.far=E.far=et,(U!==R.near||k!==R.far)&&(n.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,k=R.far),R.layers.mask=B.layers.mask|6,E.layers.mask=R.layers.mask&-5,C.layers.mask=R.layers.mask&-3;let Z=B.parent,rt=R.cameras;T(R,Z);for(let pt=0;pt<rt.length;pt++)T(rt[pt],Z);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&B.isPerspectiveCamera&&(A={camera:B,fov:B.fov,zoom:B.zoom}),L(B,R,Z)};function L(B,j,et){et===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(et.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Nl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(B){return g[B]};let W=null;function Y(B,j){if(c=j.getViewerPose(h||o),f=j,c!==null){let et=c.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Z=!1;et.length!==R.cameras.length&&(R.cameras.length=0,Z=!0);for(let ut=0;ut<et.length;ut++){let gt=et[ut],Lt=null;if(d!==null)Lt=d.getViewport(gt);else{let xt=u.getViewSubImage(p,gt);Lt=xt.viewport,ut===0&&(t.setRenderTargetTextures(b,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(b))}let at=N[ut];at===void 0&&(at=new Vi,at.layers.enable(ut),at.viewport=new Ke,N[ut]=at),at.matrix.fromArray(gt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(gt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),ut===0&&(R.matrix.copy(at.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Z===!0&&R.cameras.push(at)}let rt=n.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let ut=u.getDepthInformation(et[0]);ut&&ut.isValid&&ut.texture&&m.init(ut,n.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let ut=0;ut<et.length;ut++){let gt=et[ut].camera;if(gt){let Lt=g[gt];Lt||(Lt=new Wo,g[gt]=Lt);let at=u.getCameraImage(gt);Lt.sourceTexture=at}}}}for(let et=0;et<M.length;et++){let Z=w[et],rt=M[et];Z!==null&&rt!==void 0&&rt.update(Z,j,h||o)}W&&W(B,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),f=null}let nt=new Hp;nt.setAnimationLoop(Y),this.setAnimationLoop=function(B){W=B},this.dispose=function(){}}},a_=new jt,Qp=new ye;Qp.set(-1,0,0,0,1,0,0,0,1);function l_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Zu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,b=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function h_(s,t,e,i){let n={},r={};function o(y,_){let b=_.program;i.uniformBlockBinding(y,b,n[y.id])}function a(y,_){let b=n[y.id];b===void 0&&(f(y),b=l(y),n[y.id]=b,y.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(h(y),r[y.id]=w)}function l(y){let _=s.createBuffer(),b=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function h(y){let _=n[y.id],b=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,x=b.length;w<x;w++){let S=b[w];if(Array.isArray(S))for(let A=0,E=S.length;A<E;A++)c(S[A],w,A,M);else c(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(y,_,b,M){if(p(y,_,b,M)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let E=x[A],C=v(E,!0);u(E,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function u(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function p(y,_,b,M){let w=y.value,x=_+"_"+b;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);let S=M[x],A=!1;for(let E=0;E<w.length;E++)d(w[E],S,E)===!0&&(A=!0);return A}return d(w,M,x)}function d(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let M=_[b];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function f(y){let _=y.uniforms,b=0,M=16;for(let x=0,S=_.length;x<S;x++){let A=Array.isArray(_[x])?_[x]:[_[x]];for(let E=0,C=A.length;E<C;E++){let N=A[E],R=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(_[x])||Array.isArray(N.value),k=b;for(let z=0,q=R.length;z<q;z++){let T=R[z],L=v(T,U),W=b%M,Y=W%L.boundary,nt=W+Y;b+=Y,nt!==0&&M-nt<L.storage&&(b+=M-nt),z===0&&(k=b),b+=L.storage}let O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((b-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let w=b%M;return w>0&&(b+=M-w),y.__size=b,y.__cache={},this}function v(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):me("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let _=y.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function u_(){return ts===null&&(ts=new us(c_,16,16,Qn,xn),ts.name="DFG_LUT",ts.minFilter=si,ts.magFilter=si,ts.wrapS=fn,ts.wrapT=fn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Kh=class{constructor(t={}){let{canvas:e=cp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=fi}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let v=d,m=new Set([ph,dh,fh]),g=new Set([fi,gn,qr,tr,ch,uh]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,N=null,R=null,U=null,k=null;this._outputColorSpace=Fi;let O=0,z=0,q=null,T=-1,L=null,W=new Ke,Y=new Ke,nt=null,B=new Ae(0),j=0,et=e.width,Z=e.height,rt=1,pt=null,_t=null,ut=new Ke(0,0,et,Z),gt=new Ke(0,0,et,Z),Lt=!1,at=new fs,xt=new zl,mt=!1,tt=!1,lt=new jt,Ot=new G,Rt=new Ke,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function le(){return q===null?rt:1}let X=i;function Le(I,$){return e.getContext(I,$)}let xe,Ne,Pt,Ue,Qt,te,F,P,Q,wt,vt,It,Dt,dt,ht,Ct,kt,H,ft,Tt,yt,zt,Bt;try{let I={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),X===null){let $="webgl2";if(X=Le($,I),X===null)throw Le($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(I){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),pe("WebGLRenderer: "+I.message),I}function ne(){xe=new bv(X),xe.init(),yt=new s_(X,xe),Ne=new uv(X,xe,t,yt),Pt=new i_(X,xe),Ne.reversedDepthBuffer&&p&&Pt.buffers.depth.setReversed(!0),R=X.createFramebuffer(),U=X.createFramebuffer(),k=X.createFramebuffer(),Ue=new Tv(X),Qt=new Gy,te=new n_(X,xe,Pt,Qt,Ne,yt,Ue),F=new Mv(E),P=new wg(X),zt=new hv(X,P),Q=new Sv(X,P,Ue,zt),wt=new Ev(X,Q,P,zt,Ue),H=new Av(X,Ne,te),ht=new fv(Qt),vt=new Vy(E,F,xe,Ne,zt,ht),It=new l_(E,Qt),Dt=new Wy,dt=new Jy(xe),kt=new lv(E,F,Pt,wt,f,l),Ct=new e_(E,wt,Ne),Bt=new h_(X,Ue,Ne,Pt),ft=new cv(X,xe,Ue),Tt=new wv(X,xe,Ue),Ue.programs=vt.programs,E.capabilities=Ne,E.extensions=xe,E.properties=Qt,E.renderLists=Dt,E.shadowMap=Ct,E.state=Pt,E.info=Ue}v!==fi&&(A=new Rv(v,e.width,e.height,a,n,r));let At=new cf(E,X);this.xr=At,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=xe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=xe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(I){I===void 0||I===rt||(rt=I,this.setSize(et,Z,!1))},this.getSize=function(I){return I.set(et,Z)},this.setSize=function(I,$,ct=!0){if(At.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}et=I,Z=$,e.width=Math.floor(I*rt),e.height=Math.floor($*rt),ct===!0&&(e.style.width=I+"px",e.style.height=$+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(et*rt,Z*rt).floor()},this.setDrawingBufferSize=function(I,$,ct){et=I,Z=$,rt=ct,e.width=Math.floor(I*ct),e.height=Math.floor($*ct),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(v===fi){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(W)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,$,ct,it){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,$,ct,it),Pt.viewport(W.copy(ut).multiplyScalar(le()).round())},this.getScissor=function(I){return I.copy(gt)},this.setScissor=function(I,$,ct,it){I.isVector4?gt.set(I.x,I.y,I.z,I.w):gt.set(I,$,ct,it),Pt.scissor(Y.copy(gt).multiplyScalar(le()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){Pt.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){pt=I},this.setTransparentSort=function(I){_t=I},this.getClearColor=function(I){return I.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ct=!0){let it=0;if(I){let ot=!1;if(q!==null){let Ft=q.texture.format;ot=m.has(Ft)}if(ot){let Ft=q.texture.type,Zt=g.has(Ft),Ut=kt.getClearColor(),qt=kt.getClearAlpha(),re=Ut.r,fe=Ut.g,Se=Ut.b;Zt?(y[0]=re,y[1]=fe,y[2]=Se,y[3]=qt,X.clearBufferuiv(X.COLOR,0,y)):(_[0]=re,_[1]=fe,_[2]=Se,_[3]=qt,X.clearBufferiv(X.COLOR,0,_))}else it|=X.COLOR_BUFFER_BIT}$&&(it|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(it|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&X.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),N=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),A!==null&&A.dispose(),kt.dispose(),Dt.dispose(),dt.dispose(),te.dispose(),Qt.dispose(),F.dispose(),wt.dispose(),Q.dispose(),zt.dispose(),Bt.dispose(),vt.dispose(),At.dispose(),At.removeEventListener("sessionstart",mr),At.removeEventListener("sessionend",ze),Wn.stop()};function ce(I){I.preventDefault(),Xu("WebGLRenderer: Context Lost."),C=!0}function Kt(){Xu("WebGLRenderer: Context Restored."),C=!1;let I=Ue.autoReset,$=Ct.enabled,ct=Ct.autoUpdate,it=Ct.needsUpdate,ot=Ct.type;ne(),Ue.autoReset=I,Ct.enabled=$,Ct.autoUpdate=ct,Ct.needsUpdate=it,Ct.type=ot}function Vt(I){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ue(I){let $=I.target;$.removeEventListener("dispose",ue),Qe($)}function Qe(I){pi(I),Qt.remove(I)}function pi(I){let $=Qt.get(I).programs;$!==void 0&&($.forEach(function(ct){vt.releaseProgram(ct)}),(I.isShaderMaterial||I.isNodeMaterial)&&vt.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ct,it,ot,Ft){$===null&&($=Ht);let Zt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ut=Ga(I,$,ct,it,ot);Pt.setMaterial(it,Zt);let qt=ct.index,re=1;if(it.wireframe===!0){if(qt=Q.getWireframeAttribute(ct),qt===void 0)return;re=2}let fe=ct.drawRange,Se=ct.attributes.position,Jt=fe.start*re,be=(fe.start+fe.count)*re;Ft!==null&&(Jt=Math.max(Jt,Ft.start*re),be=Math.min(be,(Ft.start+Ft.count)*re)),qt!==null?(Jt=Math.max(Jt,0),be=Math.min(be,qt.count)):Se!=null&&(Jt=Math.max(Jt,0),be=Math.min(be,Se.count));let ii=be-Jt;if(ii<0||ii===1/0)return;zt.setup(ot,it,Ut,ct,qt);let Oe,Xe=ft;if(qt!==null&&(Oe=P.get(qt),Xe=Tt,Xe.setIndex(Oe)),ot.isMesh)it.wireframe===!0?(Pt.setLineWidth(it.wireframeLinewidth*le()),Xe.setMode(X.LINES)):Xe.setMode(X.TRIANGLES);else if(ot.isLine){let ui=it.linewidth;ui===void 0&&(ui=1),Pt.setLineWidth(ui*le()),ot.isLineSegments?Xe.setMode(X.LINES):ot.isLineLoop?Xe.setMode(X.LINE_LOOP):Xe.setMode(X.LINE_STRIP)}else ot.isPoints?Xe.setMode(X.POINTS):ot.isSprite&&Xe.setMode(X.TRIANGLES);if(ot.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let ui=ot._multiDrawStarts,$t=ot._multiDrawCounts,Ei=ot._multiDrawCount,De=qt?P.get(qt).bytesPerElement:1,Pn=Qt.get(it).currentProgram.getUniforms();for(let wi=0;wi<Ei;wi++)Pn.setValue(X,"_gl_DrawID",wi),Xe.render(ui[wi]/De,$t[wi])}else if(ot.isInstancedMesh)Xe.renderInstances(Jt,ii,ot.count);else if(ct.isInstancedBufferGeometry){let ui=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,$t=Math.min(ct.instanceCount,ui);Xe.renderInstances(Jt,ii,$t)}else Xe.render(Jt,ii)};function Zi(I,$,ct,it){N!==null&&I.isNodeMaterial&&N.setObject(it,I),mt===!0&&ht.setState(I,ct,!1),I.transparent===!0&&I.side===_e&&I.forceSinglePass===!1?(I.side=Ri,I.needsUpdate=!0,hi(I,$,it),I.side=Jn,I.needsUpdate=!0,hi(I,$,it),I.side=_e):hi(I,$,it)}this.compile=function(I,$,ct=null){ct===null&&(ct=I),N!==null&&N.renderStart(I,$,ct),w=dt.get(ct),w.init($),S.push(w),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test($.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),I!==ct&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test($.layers)&&(w.pushLight(ot),ot.castShadow&&w.pushShadow(ot))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),tt=this.localClippingEnabled,mt=ht.init(this.clippingPlanes,tt),mt===!0&&ht.setGlobalState(this.clippingPlanes,$),N!==null&&Ct.render(w.state.shadowsArray,ct,$);let it=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ft=ot.material;if(Ft)if(Array.isArray(Ft))for(let Zt=0;Zt<Ft.length;Zt++){let Ut=Ft[Zt];Zi(Ut,ct,$,ot),it.add(Ut)}else Zi(Ft,ct,$,ot),it.add(Ft)}),w=S.pop(),N!==null&&N.renderEnd(),it},this.compileAsync=function(I,$,ct=null){let it=this.compile(I,$,ct);return new Promise(ot=>{function Ft(){if(it.forEach(function(Zt){let qt=Qt.get(Zt).currentProgram;(qt===void 0||qt.isReady())&&it.delete(Zt)}),it.size===0){ot(I);return}setTimeout(Ft,10)}xe.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let As=null;function Ua(I){As&&As(I)}function mr(){Wn.stop()}function ze(){Wn.start()}let Wn=new Hp;Wn.setAnimationLoop(Ua),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(I){As=I,At.setAnimationLoop(I),I===null?Wn.stop():Wn.start()},At.addEventListener("sessionstart",mr),At.addEventListener("sessionend",ze),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(I,$);let ct=At.enabled===!0&&At.isPresenting===!0,it=A!==null&&(q===null||ct)&&A.begin(E,q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera($),$=At.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,$,q),w=dt.get(I,S.length),w.init($),w.state.textureUnits=te.getTextureUnits(),S.push(w),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?xt.setFromArrayCamera($):at.setFromProjectionMatrix(lt,Tn,$.reversedDepth),tt=this.localClippingEnabled,mt=ht.init(this.clippingPlanes,tt),M=Dt.get(I,x.length),M.init(),x.push(M),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Zt=E.xr.getDepthSensingMesh();Zt!==null&&hn(Zt,$,-1/0,E.sortObjects)}hn(I,$,0,E.sortObjects),M.finish(),N!==null&&N.updateLights(w.state.lightsArray),E.sortObjects===!0&&M.sort(pt,_t),ae=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,ae&&kt.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ht.beginShadows();let ot=w.state.shadowsArray;if(Ct.render(ot,I,$),mt===!0&&ht.endShadows(),(it&&A.hasRenderPass())===!1){let Zt=M.opaque,Ut=M.transmissive;if(w.setupLights(),$.isArrayCamera){let qt=$.cameras;if(Ut.length>0)for(let re=0,fe=qt.length;re<fe;re++){let Se=qt[re];za(Zt,Ut,I,Se)}ae&&kt.render(I);for(let re=0,fe=qt.length;re<fe;re++){let Se=qt[re];gr(M,I,Se,Se.viewport)}}else Ut.length>0&&za(Zt,Ut,I,$),ae&&kt.render(I),gr(M,I,$)}q!==null&&z===0&&(te.updateMultisampleRenderTarget(q),te.updateRenderTargetMipmap(q)),it&&A.end(E),I.isScene===!0&&I.onAfterRender(E,I,$),zt.resetDefaultState(),T=-1,L=null,S.pop(),S.length>0?(w=S[S.length-1],te.setTextureUnits(w.state.textureUnits),mt===!0&&ht.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,N!==null&&N.renderEnd()};function hn(I,$,ct,it){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)w.pushLight(I),I.castShadow&&w.pushShadow(I);else if(I.isSprite){let Zt=$.isArrayCamera?xt:at;if(!I.frustumCulled||I.intersectsFrustum(Zt)){it&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(lt);let Ut=wt.update(I),qt=I.material;qt.visible&&M.push(I,Ut,qt,ct,Rt.z,null,$)}}else if(I.isMesh||I.isLine||I.isPoints){let Zt=$.isArrayCamera?xt:at;if(!I.frustumCulled||I.intersectsFrustum(Zt)){let Ut=wt.update(I),qt=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Rt.copy(Ut.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(lt)),Array.isArray(qt)){let re=Ut.groups;for(let fe=0,Se=re.length;fe<Se;fe++){let Jt=re[fe],be=qt[Jt.materialIndex];be&&be.visible&&M.push(I,Ut,be,ct,Rt.z,Jt,$)}}else qt.visible&&M.push(I,Ut,qt,ct,Rt.z,null,$)}}}let Ft=I.children;for(let Zt=0,Ut=Ft.length;Zt<Ut;Zt++)hn(Ft[Zt],$,ct,it)}function gr(I,$,ct,it){let{opaque:ot,transmissive:Ft,transparent:Zt}=I;w.setupLightsView(ct),mt===!0&&ht.setGlobalState(E.clippingPlanes,ct),it&&Pt.viewport(W.copy(it)),ot.length>0&&xr(ot,$,ct),Ft.length>0&&xr(Ft,$,ct),Zt.length>0&&xr(Zt,$,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function za(I,$,ct,it){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[it.id]===void 0){let Jt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[it.id]=new Ci(1,1,{generateMipmaps:!0,type:Jt?xn:fi,minFilter:tn,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let Ft=w.state.transmissionRenderTarget[it.id],Zt=it.viewport||W;Ft.setSize(Zt.z*E.transmissionResolutionScale,Zt.w*E.transmissionResolutionScale);let Ut=E.getRenderTarget(),qt=E.getActiveCubeFace(),re=E.getActiveMipmapLevel();E.setRenderTarget(Ft),E.getClearColor(B),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),ae&&kt.render(ct);let fe=E.toneMapping;E.toneMapping=Kn;let Se=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),w.setupLightsView(it),mt===!0&&ht.setGlobalState(E.clippingPlanes,it),xr(I,ct,it),te.updateMultisampleRenderTarget(Ft),te.updateRenderTargetMipmap(Ft),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let be=0,ii=$.length;be<ii;be++){let Oe=$[be],{object:Xe,geometry:ui,material:$t,group:Ei}=Oe;if($t.side===_e&&Xe.layers.test(it.layers)){let De=$t.side;$t.side=Ri,$t.needsUpdate=!0,Oa(Xe,ct,it,ui,$t,Ei),$t.side=De,$t.needsUpdate=!0,Jt=!0}}Jt===!0&&(te.updateMultisampleRenderTarget(Ft),te.updateRenderTargetMipmap(Ft))}E.setRenderTarget(Ut,qt,re),E.setClearColor(B,j),Se!==void 0&&(it.viewport=Se),E.toneMapping=fe}function xr(I,$,ct){let it=$.isScene===!0?$.overrideMaterial:null;for(let ot=0,Ft=I.length;ot<Ft;ot++){let Zt=I[ot],{object:Ut,geometry:qt,group:re}=Zt,fe=Zt.material;fe.allowOverride===!0&&it!==null&&(fe=it),Ut.layers.test(ct.layers)&&Oa(Ut,$,ct,qt,fe,re)}}function Oa(I,$,ct,it,ot,Ft){N!==null&&ot.isNodeMaterial&&N.setObject(I,ot),I.onBeforeRender(E,$,ct,it,ot,Ft),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(E,$,ct,it,I,Ft),ot.transparent===!0&&ot.side===_e&&ot.forceSinglePass===!1?(ot.side=Ri,ot.needsUpdate=!0,E.renderBufferDirect(ct,$,it,ot,I,Ft),ot.side=Jn,ot.needsUpdate=!0,E.renderBufferDirect(ct,$,it,ot,I,Ft),ot.side=_e):E.renderBufferDirect(ct,$,it,ot,I,Ft),I.onAfterRender(E,$,ct,it,ot,Ft)}function Ba(I){let $=0;for(let ct of I)ct.texture!==null&&$++;return $}function hi(I,$,ct){$.isScene!==!0&&($=Ht);let it=Qt.get(I),ot=w.state.lights,Ft=w.state.shadowsArray,Zt=ot.state.version,Ut=vt.getParameters(I,ot.state,Ft,$,ct,w.state.lightProbeGridArray),qt=vt.getProgramCacheKey(Ut),re=it.programs;it.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,it.fog=$.fog;let fe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;it.envMap=F.get(I.envMap||it.environment,fe),it.envMapRotation=it.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,re===void 0&&(I.addEventListener("dispose",ue),re=new Map,it.programs=re,it.programVariants=new Map);let Se=re.get(qt);if(Se!==void 0){if(it.currentProgram===Se&&it.lightsStateVersion===Zt)return Va(I,Ut),Se}else Ut.uniforms=vt.getUniforms(I),N!==null&&I.isNodeMaterial&&N.build(I,ct,Ut),I.onBeforeCompile(Ut,E),Se=vt.acquireProgram(Ut,qt),re.set(qt,Se),it.uniforms=Ut.uniforms;let Jt=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=ht.uniform),Va(I,Ut),it.needsLights=qe(I),it.lightsStateVersion=Zt,it.needsLights&&(Jt.ambientLightColor.value=ot.state.ambient,Jt.sunLights.value=ot.state.sun,Jt.sunLightShadows.value=ot.state.sunShadow,Jt.directionalLights.value=ot.state.directional,Jt.directionalLightShadows.value=ot.state.directionalShadow,Jt.spotLights.value=ot.state.spot,Jt.spotLightShadows.value=ot.state.spotShadow,Jt.rectAreaLights.value=ot.state.rectArea,Jt.ltc_1.value=ot.state.rectAreaLTC1,Jt.ltc_2.value=ot.state.rectAreaLTC2,Jt.pointLights.value=ot.state.point,Jt.pointLightShadows.value=ot.state.pointShadow,Jt.hemisphereLights.value=ot.state.hemi,Jt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Jt.sunShadowCascade.value=ot.state.sunShadowCascade,Jt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Jt.spotLightMatrix.value=ot.state.spotLightMatrix,Jt.spotLightMap.value=ot.state.spotLightMap,Jt.pointShadowMatrix.value=ot.state.pointShadowMatrix),it.numLightProbeGrids=Ba(w.state.lightProbeGridArray),it.currentProgram=Se,it.uniformsList=null,Se}function kc(I,$,ct,it,ot){let Ft=Qt.get(I),Zt=Ft.currentProgram.id+","+it+","+ot,Ut=Ft.programVariants.get(Zt);return Ut===void 0?(Ut=hi(I,$,ct),Ft.programVariants.set(Zt,Ut)):(Ft.currentProgram=Ut,Ft.uniformsList=null,Ft.outputColorSpace=it,Ft.toneMapping=ot),Ut}function vr(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Yr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Va(I,$){let ct=Qt.get(I);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Ga(I,$,ct,it,ot){$.isScene!==!0&&($=Ht),te.resetTextureUnits();let Ft=$.fog,Zt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?$.environment:null,Ut=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Fe.workingColorSpace,qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,re=F.get(it.envMap||Zt,qt),fe=it.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Se=!!ct.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Jt=!!ct.morphAttributes.position,be=!!ct.morphAttributes.normal,ii=!!ct.morphAttributes.color,Oe=Kn;it.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Oe=E.toneMapping);let Xe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ui=Xe!==void 0?Xe.length:0,$t=Qt.get(it),Ei=w.state.lights;if(mt===!0&&(tt===!0||I!==L)){let K=I===L&&it.id===T;ht.setState(it,I,K)}let De=!1,Pn=!1;it.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==Ei.state.version||ot.isBatchedMesh&&$t.batching===!1||!ot.isBatchedMesh&&$t.batching===!0||ot.isBatchedMesh&&$t.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&$t.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&$t.instancing===!1||!ot.isInstancedMesh&&$t.instancing===!0||ot.isSkinnedMesh&&$t.skinning===!1||!ot.isSkinnedMesh&&$t.skinning===!0||ot.isInstancedMesh&&$t.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&$t.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&$t.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&$t.instancingMorph===!1&&ot.morphTexture!==null||$t.envMap!==re||it.fog===!0&&$t.fog!==Ft||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ht.numPlanes||$t.numIntersection!==ht.numIntersection)||$t.vertexAlphas!==fe||$t.vertexTangents!==Se||$t.morphTargets!==Jt||$t.morphNormals!==be||$t.morphColors!==ii||$t.morphTargetsCount!==ui||$t.numLightProbeGrids!==Ba(w.state.lightProbeGridArray)?De=!0:($t.outputColorSpace!==Ut||$t.toneMapping!==Oe)&&(Pn=!0):(De=!0,$t.__version=it.version);let wi=$t.currentProgram;(De===!0||Pn===!0)&&(wi=Pn===!0?kc(it,$,ot,Ut,Oe):hi(it,$,ot),N&&it.isNodeMaterial&&N.onUpdateProgram(it,wi,$t));let Es=!1,bn=!1,Sn=!1,D=wi.getUniforms(),V=$t.uniforms;if(Pt.useProgram(wi.program)&&(Es=!0,bn=!0,Sn=!0),it.id!==T&&(T=it.id,bn=!0),Es||L!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),D.setValue(X,"projectionMatrix",I.projectionMatrix),D.setValue(X,"viewMatrix",I.matrixWorldInverse);let St=D.map.cameraPosition;St!==void 0&&St.setValue(X,Ot.setFromMatrixPosition(I.matrixWorld)),Ne.logarithmicDepthBuffer&&D.setValue(X,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&D.setValue(X,"isOrthographic",I.isOrthographicCamera===!0),L!==I&&(L=I,bn=!0,Sn=!0)}if($t.needsLights&&(Ei.state.sunShadowMap.length>0&&D.setValue(X,"sunShadowMap",Ei.state.sunShadowMap,te),Ei.state.directionalShadowMap.length>0&&D.setValue(X,"directionalShadowMap",Ei.state.directionalShadowMap,te),Ei.state.spotShadowMap.length>0&&D.setValue(X,"spotShadowMap",Ei.state.spotShadowMap,te),Ei.state.pointShadowMap.length>0&&D.setValue(X,"pointShadowMap",Ei.state.pointShadowMap,te)),ot.isSkinnedMesh){D.setOptional(X,ot,"bindMatrix"),D.setOptional(X,ot,"bindMatrixInverse");let K=ot.skeleton;K&&(K.boneTexture===null&&K.computeBoneTexture(),D.setValue(X,"boneTexture",K.boneTexture,te))}ot.isBatchedMesh&&(D.setOptional(X,ot,"batchingTexture"),D.setValue(X,"batchingTexture",ot._matricesTexture,te),D.setOptional(X,ot,"batchingIdTexture"),D.setValue(X,"batchingIdTexture",ot._indirectTexture,te),D.setOptional(X,ot,"batchingColorTexture"),ot._colorsTexture!==null&&D.setValue(X,"batchingColorTexture",ot._colorsTexture,te));let J=ct.morphAttributes;if((J.position!==void 0||J.normal!==void 0||J.color!==void 0)&&H.update(ot,ct,wi),(bn||$t.receiveShadow!==ot.receiveShadow)&&($t.receiveShadow=ot.receiveShadow,D.setValue(X,"receiveShadow",ot.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&$.environment!==null&&(V.envMapIntensity.value=$.environmentIntensity),V.dfgLUT!==void 0&&(V.dfgLUT.value=u_()),bn){if(D.setValue(X,"toneMappingExposure",E.toneMappingExposure),$t.needsLights&&ci(V,Sn),Ft&&it.fog===!0&&It.refreshFogUniforms(V,Ft),It.refreshMaterialUniforms(V,it,rt,Z,w.state.transmissionRenderTarget[I.id]),$t.needsLights&&$t.numLightProbeGrids>0){let K=b,St=0;for(let Wt of w.state.lightProbeGridArray)Wt.texture!==null&&(K.textures[St]=Wt.texture,K.min[St]=Wt.boundingBox.min,K.max[St]=Wt.boundingBox.max,K.resolution[St]=Wt.resolution,K.intensity[St]=Wt.intensity,St++);for(let Wt in K)K[Wt].length=St;V.probesSH.value=K.textures,V.probesMin.value=K.min,V.probesMax.value=K.max,V.probesResolution.value=K.resolution,V.probesIntensity.value=K.intensity}Yr.upload(X,vr($t),V,te)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Yr.upload(X,vr($t),V,te),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&D.setValue(X,"center",ot.center),D.setValue(X,"modelViewMatrix",ot.modelViewMatrix),D.setValue(X,"normalMatrix",ot.normalMatrix),D.setValue(X,"modelMatrix",ot.matrixWorld),it.uniformsGroups!==void 0){let K=it.uniformsGroups;for(let St=0,Wt=K.length;St<Wt;St++){let Gt=K[St];Bt.update(Gt,wi),Bt.bind(Gt,wi)}}return wi}function ci(I,$){I.ambientLightColor.needsUpdate=$,I.sunLights.needsUpdate=$,I.sunLightShadows.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function qe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,$,ct){let it=Qt.get(I);it.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Qt.get(I.texture).__webglTexture=$,Qt.get(I.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ct,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ct=Qt.get(I);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,ct=0){q=I,O=$,z=ct;let it=null,ot=!1,Ft=!1;if(I){let Ut=Qt.get(I);if(Ut.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(X.FRAMEBUFFER,Ut.__webglFramebuffer),W.copy(I.viewport),Y.copy(I.scissor),nt=I.scissorTest,Pt.viewport(W),Pt.scissor(Y),Pt.setScissorTest(nt),T=-1;return}else if(Ut.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(Ut.__hasExternalTextures)te.rebindTextures(I,Qt.get(I.texture).__webglTexture,Qt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let fe=I.depthTexture;if(Ut.__boundDepthTexture!==fe){if(fe!==null&&Qt.has(fe)&&(I.width!==fe.image.width||I.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ft=!0);let re=Qt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(re[$])?it=re[$][ct]:it=re[$],ot=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?it=Qt.get(I).__webglMultisampledFramebuffer:Array.isArray(re)?it=re[ct]:it=re,W.copy(I.viewport),Y.copy(I.scissor),nt=I.scissorTest}else W.copy(ut).multiplyScalar(rt).round(),Y.copy(gt).multiplyScalar(rt).round(),nt=Lt;if(ct!==0&&(it=R),Pt.bindFramebuffer(X.FRAMEBUFFER,it)&&Pt.drawBuffers(I,it),Pt.viewport(W),Pt.scissor(Y),Pt.setScissorTest(nt),ot){let Ut=Qt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ct)}else if(Ft){let Ut=$;for(let qt=0;qt<I.textures.length;qt++){let re=Qt.get(I.textures[qt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+qt,re.__webglTexture,ct,Ut)}}else if(I!==null&&ct!==0){let Ut=Qt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ut.__webglTexture,ct)}T=-1};function yr(I){let $=Qt.get(I);return($.__readFormat!==I.format||$.__readType!==I.type)&&($.__readFormat=I.format,$.__readType=I.type,$.__formatReadable=Ne.textureFormatReadable(I.format),$.__typeReadable=Ne.textureTypeReadable(I.type)),$}this.readRenderTargetPixels=function(I,$,ct,it,ot,Ft,Zt,Ut=0){if(!(I&&I.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),Array.isArray(qt)&&(qt=qt[0]),qt){let re=Pt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Pt.bindFramebuffer(X.READ_FRAMEBUFFER,qt);try{let fe=I.textures[Ut],Se=fe.format,Jt=fe.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ut);let be=yr(fe);if(be.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-it&&ct>=0&&ct<=I.height-ot&&X.readPixels($,ct,it,ot,yt.convert(Se),yt.convert(Jt),Ft)}finally{Pt.bindFramebuffer(X.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(I,$,ct,it,ot,Ft,Zt,Ut=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Qt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),Array.isArray(qt)&&(qt=qt[0]),qt)if($>=0&&$<=I.width-it&&ct>=0&&ct<=I.height-ot){let re=Pt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Pt.bindFramebuffer(X.READ_FRAMEBUFFER,qt);let fe=I.textures[Ut],Se=fe.format,Jt=fe.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ut);let be=yr(fe);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ii=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ii),X.bufferData(X.PIXEL_PACK_BUFFER,Ft.byteLength,X.STREAM_READ),X.readPixels($,ct,it,ot,yt.convert(Se),yt.convert(Jt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(X.READ_FRAMEBUFFER,re);let Oe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await fp(X,Oe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ii),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ft),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ii),X.deleteSync(Oe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ct=0){let it=Math.pow(2,-ct),ot=Math.floor(I.image.width*it),Ft=Math.floor(I.image.height*it),Zt=$!==null?$.x:0,Ut=$!==null?$.y:0;te.setTexture2D(I,0),Pt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ct,0,0,Zt,Ut,ot,Ft),Pt.unbindTexture()},this.copyTextureToTexture=function(I,$,ct=null,it=null,ot=0,Ft=0){let Zt,Ut,qt,re,fe,Se,Jt,be,ii,Oe=I.isCompressedTexture?I.mipmaps[Ft]:I.image;if(ct!==null)Zt=ct.max.x-ct.min.x,Ut=ct.max.y-ct.min.y,qt=ct.isBox3?ct.max.z-ct.min.z:1,re=ct.min.x,fe=ct.min.y,Se=ct.isBox3?ct.min.z:0;else{let D=Math.pow(2,-ot);Zt=Math.floor(I.width*D),Ut=Math.floor(I.height*D),I.isDataArrayTexture?qt=Oe.depth:I.isData3DTexture?qt=Math.floor(Oe.depth*D):qt=1,re=0,fe=0,Se=0}it!==null?(Jt=it.x,be=it.y,ii=it.z):(Jt=0,be=0,ii=0);let Xe=yt.convert($.format),ui=yt.convert($.type),$t;$.isData3DTexture?(te.setTexture3D($,0),$t=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(te.setTexture2DArray($,0),$t=X.TEXTURE_2D_ARRAY):(te.setTexture2D($,0),$t=X.TEXTURE_2D),Pt.activeTexture(X.TEXTURE0),Pt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),Pt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pt.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);let Ei=Pt.getParameter(X.UNPACK_ROW_LENGTH),De=Pt.getParameter(X.UNPACK_IMAGE_HEIGHT),Pn=Pt.getParameter(X.UNPACK_SKIP_PIXELS),wi=Pt.getParameter(X.UNPACK_SKIP_ROWS),Es=Pt.getParameter(X.UNPACK_SKIP_IMAGES);Pt.pixelStorei(X.UNPACK_ROW_LENGTH,Oe.width),Pt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Oe.height),Pt.pixelStorei(X.UNPACK_SKIP_PIXELS,re),Pt.pixelStorei(X.UNPACK_SKIP_ROWS,fe),Pt.pixelStorei(X.UNPACK_SKIP_IMAGES,Se);let bn=I.isDataArrayTexture||I.isData3DTexture,Sn=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let D=Qt.get(I),V=Qt.get($),J=Qt.get(D.__renderTarget),K=Qt.get(V.__renderTarget);Pt.bindFramebuffer(X.READ_FRAMEBUFFER,J.__webglFramebuffer),Pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let St=0;St<qt;St++)bn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.get(I).__webglTexture,ot,Se+St),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.get($).__webglTexture,Ft,ii+St)),X.blitFramebuffer(re,fe,re+Zt,fe+Ut,Jt,be,Jt+Zt,be+Ut,X.DEPTH_BUFFER_BIT,X.NEAREST);Pt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||Qt.has(I)){let D=Qt.get(I),V=Qt.get($);Pt.bindFramebuffer(X.READ_FRAMEBUFFER,U),Pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,k);for(let J=0;J<qt;J++)bn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,D.__webglTexture,ot,Se+J):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,D.__webglTexture,ot),Sn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,V.__webglTexture,Ft,ii+J):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,V.__webglTexture,Ft),ot!==0?X.blitFramebuffer(re,fe,re+Zt,fe+Ut,Jt,be,Jt+Zt,be+Ut,X.COLOR_BUFFER_BIT,X.NEAREST):Sn?X.copyTexSubImage3D($t,Ft,Jt,be,ii+J,re,fe,Zt,Ut):X.copyTexSubImage2D($t,Ft,Jt,be,re,fe,Zt,Ut);Pt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Sn?I.isDataTexture||I.isData3DTexture?X.texSubImage3D($t,Ft,Jt,be,ii,Zt,Ut,qt,Xe,ui,Oe.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D($t,Ft,Jt,be,ii,Oe.width,Oe.height,qt,Xe,Oe.data):X.texSubImage3D($t,Ft,Jt,be,ii,Zt,Ut,qt,Xe,ui,Oe):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ft,Jt,be,Zt,Ut,Xe,ui,Oe.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ft,Jt,be,Oe.width,Oe.height,Xe,Oe.data):X.texSubImage2D(X.TEXTURE_2D,Ft,Jt,be,Zt,Ut,Xe,ui,Oe);Pt.pixelStorei(X.UNPACK_ROW_LENGTH,Ei),Pt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De),Pt.pixelStorei(X.UNPACK_SKIP_PIXELS,Pn),Pt.pixelStorei(X.UNPACK_SKIP_ROWS,wi),Pt.pixelStorei(X.UNPACK_SKIP_IMAGES,Es),Ft===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&X.generateMipmap($t),Pt.unbindTexture()},this.initRenderTarget=function(I){Qt.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){O=0,z=0,q=null,Pt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var Jr={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]],rails:{off:0,kinds:["box","rail","box","rainbow"]}},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},village:1,lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]],rails:{off:-8,kinds:["box","rail","rainbow","kink"]}}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]},breck:{name:"Breckenridge",short:"Breck",size:6144,data:"breck",start:"Colorado SuperChair",blurb:"Ski the real Breckenridge, built from a laser survey of the mountain. Peaks 6 to 10, with the runs, chairlifts and trees where they stand in Colorado, up to the top of the Imperial.",box:[150,300,6e3,6e3],fly:{x:3300,y:3950,z:700,dx:1100,dz:300,at:[2600,3450,3300]},village:1,lodges:{"Vista House":"Vista Haus","The Overlook":"The Overlook","TenMile Station":"TenMile Station","Pioneer Crossing":"Pioneer Crossing"},parks:[{name:"Freeway",run:"Freeway",d:"intermediate",line:[[3820,3305],[3836,3286],[3928,3169],[3989,3094],[4031,3043],[4040,3031],[4097,2957],[4147,2788],[4167,2698]],from:60,to:640,wide:28,lines:[["medium",-13],["large",13]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}},{name:"Eldorado",run:"Eldorado Park",d:"easy",line:[[5012,3979],[5030,3947],[5144,3836],[5187,3808]],from:34,to:210,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","box","rail"]}}],jumps:[["Cashier",[.3,.6]],["Bonanza",[.35,.65]],["Springmeier",[.3,.6]],["Duke's Run",[.4,.7]],["Crystal",[.3,.6]],["Columbia",[.4,.7]],["Monte Cristo",[.35,.65]],["Pioneer",[.4,.7]],["Wirepatch",[.4]],["Angels Rest",[.4]],["Cimarron",[.4,.7]],["Centennial",[.35,.65]]]},keystone:{name:"Keystone",short:"Keystone",size:8192,data:"keystone",start:"River Run Gondola",blurb:"Ski the real Keystone, built from a laser survey of the mountain. Dercum Mountain, North Peak, the Outback and Bergman Bowl, with two gondolas to ride and the runs, lifts and trees where they stand in Colorado.",box:[1650,150,6650,8050],fly:{x:3500,y:3900,z:700,dx:1100,dz:300,at:[3300,3420,3300]},village:1,lodges:{"Summit House":"Summit House","Timber Ridge Lodge":"The Outpost","Labonte's Smokehouse BBQ":"LaBonte's Smokehouse","Mountain House Lodge":"Mountain House"},parks:[{name:"A51",run:"Park Lane",from:70,to:600,wide:24,lines:[["medium",-12],["large",12]],rails:{off:0,kinds:["rail","kink","box","rainbow"]}},{name:"Easy Street",run:"Easy Street",from:60,to:480,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","rail","box","rainbow"]}}],jumps:[["Paymaster",[.3,.6]],["Frenchman",[.35,.65]],["Wild Irishman",[.3,.6]],["Flying Dutchman",[.35,.65]],["Spring Dipper",[.3,.6]],["Jackwhacker",[.4,.7]],["Mozart",[.35,.65]],["Anticipation",[.4,.7]],["Elk Run",[.3,.6]],["Porcupine",[.45]],["Foxtrot",[.4]],["Wichita",[.4,.7]],["Schoolmarm",[.3]],["Last Alamo",[.5]]]},vail:{name:"Vail",short:"Vail",size:9216,data:"vail",start:"Gondola One",blurb:"Ski the real Vail, built from a laser survey of the mountain. The front side, the wide open Back Bowls and Blue Sky Basin, with two gondolas to ride and the runs, lifts and trees where they stand in Colorado.",box:[100,80,8900,9150],fly:{x:3400,y:3850,z:700,dx:1100,dz:300,at:[3300,3330,3500]},village:1,lodges:{"Mid-Vail":"Mid-Vail","Eagle's Nest":"Eagle's Nest","Two Elk Lodge":"Two Elk Lodge","The 10th":"The 10th","Buffalo's":"Buffalo's"},parks:[{name:"Golden Peak",run:"Golden Peak Terrain Park",from:80,to:760,wide:28,lines:[["medium",-13],["large",13]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}},{name:"Bwana",run:"Bwana",from:60,to:480,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","rail","box","rainbow"]}}],jumps:[["Born Free",[.3,.6]],["Simba",[.35,.65]],["Avanti",[.4,.7]],["Lodgepole",[.35,.65]],["Pickeroon",[.4,.7]],["Swingsville",[.3,.6]],["Ramshorn",[.35,.65]],["Christmas",[.4,.7]],["Northwoods",[.4,.7]],["Riva Ridge",[.4]],["Genghis Khan",[.4,.7]],["Poppyfields",[.35,.65]],["Red Zinger",[.4]],["The Star",[.35,.65]],["Grand Review - Lower",[.4,.7]],["Pride",[.4]]]}},tm=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,ys=Object.hasOwn(Jr,tm||"")?tm:"abasin",Ti=Jr[ys];var uf=(s,t,e)=>Math.min(e,Math.max(t,s)),Kr=s=>Math.atan2(Math.sin(s),Math.cos(s));var ff={box:{name:"Box",len:7,wide:.26,bend:[[0,0],[1,0]]},rail:{name:"Rail",len:10,wide:.06,bend:[[0,0],[1,0]]},rainbow:{name:"Rainbow rail",len:9,wide:.06,bend:Array.from({length:13},(s,t)=>[t/12,.75*Math.sin(Math.PI*t/12)])},kink:{name:"Kinked rail",len:12,wide:.06,bend:[[0,0],[.36,-.12],[.64,.3],[1,0]]}};function Bs(s,t){let e=s.k.bend,i=uf(t/s.len,0,1),n=1;for(;n<e.length-1&&e[n][0]<i;)n++;let[r,o]=e[n-1],[a,l]=e[n],h=(l-o)/(a-r);return[s.y+s.fall*i*s.len+o+h*(i-r),s.fall+h/s.len]}function em(s,t,e){let i=[],{off:n,kinds:r}=t.rails;for(let o=t.from+12;o<t.to-22;){let a=r[i.length%r.length],l=ff[a],h=e(o,n),c=e(o+l.len,n),u=Math.hypot(c[0]-h[0],c[1]-h[1]),p=(c[0]-h[0])/u,d=(c[1]-h[1])/u,f=(y,_)=>[h[0]+p*y-d*_,h[1]+d*y+p*_],v={x:h[0],z:h[1],dx:p,dz:d,yaw:Math.atan2(p,-d),len:l.len,kind:a,k:l,park:t.name};v.y=s.y(...h)+.55-.02,v.fall=(s.y(...f(l.len,0))+.55-.05-v.y)/l.len;let m=v.fall<-.05&&v.fall>-.45;for(let y=-20;y<=l.len+14&&m;y+=1){for(let M of[-2.7,0,2.7]){let w=f(y,M);y>-4.2-1&&y<l.len+4&&s.jumps.some(x=>{let S=w[0]-x.x,A=w[1]-x.z,E=S*x.dx+A*x.dz,C=Math.abs(A*x.dx-S*x.dz);return E>-x.up-1&&E<x.flat+x.down+1&&C<x.w+1.7})&&(m=!1)}let _=f(y,0),b=s.slope(_[0],_[1],5);(Math.abs(b[0]*d-b[1]*p)>.18||s.surface(_[0],_[1],2)<.7)&&(m=!1),s.eachTree(_[0],_[1],4,M=>{Math.hypot(s.tx[M]-_[0],s.tz[M]-_[1])<4&&(m=!1)})}for(let y=1;y<l.len&&m;y+=.5){let _=Bs(v,y)[0]-s.y(...f(y,0));(_<.25||_>1.6)&&(m=!1)}if(!m){o+=3;continue}let g={x:h[0],z:h[1],dx:p,dz:d,run:t.run,park:t.name,rail:v};s.addJump(g,.55,{up:4.2,flat:.6,w:.9}),v.ramp=g,i.push(v),s.rails.push(v);for(let[y,_]of new Set(Array.from({length:24},(b,M)=>f(-20+M*(l.len+24)/23,0)).flatMap(([b,M])=>[-3,3].flatMap(w=>[-3,3].map(x=>(b+w>>5)*1024+(M+x>>5))))).entries())s.railsAt.has(_)||s.railsAt.set(_,[]),s.railsAt.get(_).push(v);o+=l.len+24}return i}var nr=(s,t,e)=>{let i=t-s.x,n=e-s.z;return[i*s.dx+n*s.dz,n*s.dx-i*s.dz]};function im(s){for(let t of s.w.railsNear(s.x,s.z)){let[e,i]=nr(t,s.x,s.z);if(!(e>-.3||e<-17||Math.abs(i)>2.4||Math.abs(Kr(s.yaw-t.yaw))>.45))return uf(Kr(t.yaw-Math.atan2(i,5)-s.yaw)*2.2,-.7,.7)}return 0}function nm(s,t,e){for(let i of s.w.railsNear(s.x,s.z)){let[n,r]=nr(i,s.x,s.z);if(n<0||n>i.len||Math.abs(r)>1.3)continue;let[o,a]=Bs(i,n),l=s.y-o,h=s.vx*i.dx+s.vz*i.dz,c=Math.hypot(s.vx,s.vz),u=n<1.2,p=u?s.easy?1.15:.7:s.easy?.75:.45,d=s.vy<=h*a+.3,f=s.air?l<.12&&l>-.45&&(d||u&&!s.jumped):l>-.25&&l<.35;if(!s.down&&!s.rise&&f&&h>2&&h>c*.75&&Math.abs(r)<p&&n<i.len-.8){f_(s,i,n,r,h);return}let v=i.k.wide+.2;if(Math.abs(r)>v||l>-.12||u)continue;let m=Math.sign(nr(i,t,e)[1])||1,g=-i.dz*m,y=i.dx*m,_=-(s.vx*g+s.vz*y);s.x+=g*(v+.02-r*m),s.z+=y*(v+.02-r*m),_>0&&(s.vx+=g*_*1.1,s.vz+=y*_*1.1,_>(s.easy?5:4.5)&&!s.down&&s.crash("Caught a rail",_))}}function f_(s,t,e,i,n){if(s.air&&Math.abs(Kr(s.flip))>(s.easy?1.5:.85))return s.crash("Flip not finished",5);s.air&&s.airT>.3&&s.emit("land",{air:s.airT,dist:Math.hypot(s.x-s.tx,s.z-s.tz),hit:2,spin:Math.round(Math.abs(s.spin)/Math.PI)*180,flips:Math.round(Math.abs(s.flip)/(2*Math.PI)),back:s.flip<0,grab:s.grabT,clean:!0,switch:!1});let r=Kr(s.yaw-t.yaw);Math.abs(r)>Math.PI/2&&(r=Kr(r+Math.PI)),s.rail={r:t,u:e,u0:e,t:i,up:s.y-Bs(t,e)[0],v:n*Math.hypot(1,Bs(t,e)[1]),a:r,side:Math.sign(r)||1,far:0,time:0},s.air=!1,s.airT=s.spin=s.flip=s.spinV=s.flipV=0,s.emit("rail",{kind:t.kind})}function sm(s,t,e,i){let n=s.rail,r=n.r,o=r.kind==="box",[,a]=Bs(r,n.u),l=1/Math.hypot(1,a);n.time+=i,n.v+=(-9.81*a*l-(t.brake?.3:.05)*9.81-(s.easy?Math.max(0,n.v-11)*.045:0)-.004*n.v*n.v)*i,n.u+=n.v*l*i,n.t*=Math.exp(-9*i),n.up*=Math.exp(-14*i),e&&(n.side=Math.sign(e));let h=!e&&n.u>r.len-1.2?0:(o?e:n.side)*1.4;n.a+=(h-n.a)*Math.min(1,i*7),n.far=Math.max(n.far,Math.abs(n.a));let[c,u]=Bs(r,n.u),p=1/Math.hypot(1,u);s.x=r.x+r.dx*n.u-r.dz*n.t,s.z=r.z+r.dz*n.u+r.dx*n.t,s.y=c+n.up,s.vx=r.dx*n.v*p,s.vz=r.dz*n.v*p,s.vy=n.v*p*u,s.n[0]=-u*r.dx*p,s.n[1]=p,s.n[2]=-u*r.dz*p,s.yaw=Kr(r.yaw+n.a),s.edge=s.slip=s.carve=0,s.skating=!1,s.load=1,s.lean*=1-i*6,s.legV=0,s.crouch=uf(s.crouch+(t.jump?i*3.2:-i*7),0,1),s.leg+=(.86-.28*s.crouch-s.leg)*Math.min(1,i*10);let d=0;s.wasJump&&!t.jump&&(d=1.7+2.5*s.jumpLoad),t.jump&&(s.jumpLoad=s.crouch),s.wasJump=!!t.jump,(d||n.u>=r.len||n.v<.7)&&df(s,d,e)}function df(s,t=0,e=0){let i=s.rail,n=i.r;if(s.rail=null,s.air=!0,s.airT=0,s.y+=.02,s.vy+=t,s.tx=s.x,s.tz=s.z,s.grabT=0,s.jumped=!!t,s.airYaw=n.yaw,s.spin=i.a,s.square=!0,s.spinV=t?e*2.6:0,s.flip=s.flipV=0,s.wasJump=!1,s.lastG=s.vy,!t&&i.v<.7){let r=i.side;s.x-=n.dz*r*.6,s.z+=n.dx*r*.6,s.vx-=n.dz*r,s.vz+=n.dx*r}t&&s.emit("pop"),s.emit("grind",{kind:n.kind,dist:i.u-i.u0,whole:i.u0<1.2&&i.u>=n.len-1,across:i.far>1,time:i.time})}var se=Ti.size,Re=se/2;function gf(s){return new Promise((t,e)=>{let i=document.createElement("script"),n=s.replace(".","-");i.src=`./${Ti.data}/${n}.js`,i.onerror=()=>e(new Error(s+" did not arrive")),i.onload=()=>{let r=window.SKI[n];delete window.SKI[n];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);i.remove(),t(a)},document.head.append(i)})}async function pf(s){let t=new Blob([await gf(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function rm(s,t,e,i,n){let r=t*t,o=new Float32Array(r),a=new Int32Array(t),l=0;for(let h=0;h<t;h++){let c=0;for(let u=0;u<t;u++){let p=h*t+u,d=s[p]|s[p+r]<<8,f=d>>>1^-(d&1);u===0?(l+=f,c=l):c+=n?a[u]+=f:f,o[p]=e+c*i}}return o}async function va(s){let t=await createImageBitmap(new Blob([await gf(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=t.width,i=t.height,n=Math.min(i,1024),r=document.createElement("canvas"),o=new Uint8ClampedArray(e*i*4);r.width=e,r.height=n;let a=r.getContext("2d",{willReadFrequently:!0});a.globalCompositeOperation="copy";for(let l=0;l<i;l+=n){let h=Math.min(n,i-l);a.drawImage(t,0,l,e,h,0,0,e,h),o.set(a.getImageData(0,0,e,h).data,l*e*4)}return t.close(),{w:e,data:o}}var xf={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function om(s=()=>{}){let t=0,e=d=>d.then(f=>(s(++t/9),f)),i=await e(gf("world.json").then(d=>JSON.parse(new TextDecoder().decode(d)))),[n,r,o,a,l,h,c,u]=await Promise.all([e(pf("height.bin")),e(pf("far.bin")),e(pf("trees.bin")),e(va("mask.png")),e(va("light.webp")),e(va("photo.webp")),e(va("paved.png")),e(va("lane.png"))]),p=new mf(i,rm(n,Re,i.base,i.q,i.rows),a.data);return p.light=l.data,p.photo=h,p.paved=c,p.lane=u,p.far=rm(r,i.far.n,i.far.base,i.far.q),p.readTrees(o),p.placeJumps(),p}var am=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e));function d_(s){let t=[],e=s.lifts.flatMap(({line:i})=>[[i[0],i[1]],[i.at(-1),i.at(-2)]].flatMap(([n,r])=>{let o=Math.hypot(r[0]-n[0],r[1]-n[1])||1,a=(r[0]-n[0])/o,l=(r[1]-n[1])/o,h=[];for(let c=-3;c<=13;c+=2)for(let u of[-4,-2,0,2,4])h.push([n[0]+a*c-l*u,n[1]+l*c+a*u]);return h}));return s.buildings=s.buildings.filter(i=>{if(Ti.lodges[i.name])return!0;let n=i.p,r=0;n.forEach((c,u)=>{let p=n[(u+1)%n.length];r+=c[0]*p[1]-p[0]*c[1]});let o=n.map(c=>c[0]),a=n.map(c=>c[1]),l=[Math.min(...o),Math.max(...o),Math.min(...a),Math.max(...a)],h=e.some(([c,u])=>{if(c<l[0]||c>l[1]||u<l[2]||u>l[3])return!1;let p=!1;for(let d=0,f=n.length-1;d<n.length;f=d++)n[d][1]>u!=n[f][1]>u&&c<(n[f][0]-n[d][0])*(u-n[d][1])/(n[f][1]-n[d][1])+n[d][0]&&(p=!p);return p});return h&&t.push([i.name,Math.round(Math.abs(r)/2)]),!h}),t}var p_=[],mf=class{constructor(t,e,i){this.info=t,d_(t),this.height=e,this.mask=i,this.jumps=[],this.parks=[],this.near=new Map,this.rails=[],this.railsAt=new Map,this.rand=new Uint8Array(256*256*4);let n=12345;for(let r=0;r<this.rand.length;r++)n=Math.imul(n,1103515245)+12345&2147483647,this.rand[r]=n>>>16}readTrees(t){let e=this.info.trees,i=256,n=se/i,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),h=this.tdead=new Uint8Array(e),c=this.tstart=new Uint32Array(i*i+1),u=new Uint32Array(e);for(let f=0;f<e;f++)o[f]=(t[f]|t[f+e]<<8)/r,a[f]=(t[f+2*e]|t[f+3*e]<<8)/r,l[f]=(t[f+4*e]&127)/4,h[f]=t[f+4*e]>>7,u[f]=Math.min(i-1,a[f]/n|0)*i+Math.min(i-1,o[f]/n|0),c[u[f]+1]++;for(let f=0;f<i*i;f++)c[f+1]+=c[f];let p=c.slice(),d=this.tlist=new Uint32Array(e);for(let f=0;f<e;f++)d[p[u[f]]++]=f}eachTree(t,e,i,n){let r=se/256,o=Math.max(0,(t-i)/r|0),a=Math.min(255,(t+i)/r|0),l=Math.max(0,(e-i)/r|0),h=Math.min(255,(e+i)/r|0);for(let c=l;c<=h;c++)for(let u=o;u<=a;u++){let p=c*256+u;for(let d=this.tstart[p];d<this.tstart[p+1];d++)n(this.tlist[d])}}base(t,e){let i=t/2-.5,n=e/2-.5,r=Math.floor(i),o=Math.floor(n),a=i-r,l=n-o,h=this.height,c=(1-a)**3/6,u=(3*a*a*a-6*a*a+4)/6,p=a*a*a/6,d=1-c-u-p,f=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,g=1-f-v-m,y=S=>S<0?0:S>Re-1?Re-1:S,_=y(r-1),b=y(r),M=y(r+1),w=y(r+2),x=S=>(S=y(S)*Re,h[S+_]*c+h[S+b]*u+h[S+M]*d+h[S+w]*p);return x(o-1)*f+x(o)*v+x(o+1)*g+x(o+2)*m}surface(t,e,i){let n=Math.min(Re-2,Math.max(0,t/2-.5)),r=Math.min(Re-2,Math.max(0,e/2-.5)),o=n|0,a=r|0,l=n-o,h=r-a,c=this.mask,u=(a*Re+o)*4+i;return((c[u]*(1-l)+c[u+4]*l)*(1-h)+(c[u+Re*4]*(1-l)+c[u+Re*4+4]*l)*h)/255}rnd(t,e,i){return this.rand[(((e&255)<<8)+(t&255))*4+i]/255}detail(t,e){let i=0,n=this.surface(t,e,1);n>.01&&(i+=n*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-n);i+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)i+=m_(a,t,e);return i}noise(t,e){let i=Math.floor(t),n=Math.floor(e),r=t-i,o=e-n;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(i,n,2),l=this.rnd(i+1,n,2),h=this.rnd(i,n+1,2),c=this.rnd(i+1,n+1,2);return(a+(l-a)*r+(h-a)*o+(a-l-h+c)*r*o)*2-1}mogul(t,e){let n=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let u=o-1;u<=o+1;u++){let p=(u&1)*.5,d=Math.floor(n-p+.5);for(let f=d-1;f<=d+1;f++){let v=f+p+(this.rnd(f,u,0)-.5)*.42,m=u+(this.rnd(f,u,1)-.5)*.42,g=n-v,y=(r-m)*.866,_=Math.sqrt(g*g+y*y);_<a?(l=a,a=_):_<l&&(l=_)}}let h=Math.min(1,(l-a)*1.25);return .78*(h*h*(3-2*h)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,i=.5,n=[0,1,0]){let r=(this.y(t-i,e)-this.y(t+i,e))/(2*i),o=(this.y(t,e-i)-this.y(t,e+i))/(2*i),a=1/Math.sqrt(r*r+o*o+1);return n[0]=r*a,n[1]=a,n[2]=o*a,n}slope(t,e,i=6){return[(this.base(t+i,e)-this.base(t-i,e))/(2*i),(this.base(t,e+i)-this.base(t,e-i))/(2*i)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,i=32){let n=null,r=i*i;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,h)=>[Math.min(l[0],h[0]),Math.min(l[1],h[1]),Math.max(l[2],h[0]),Math.max(l[3],h[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-i||t>a[2]+i||e<a[1]-i||e>a[3]+i))for(let l=1;l<o.line.length;l++){let h=g_(t,e,o.line[l-1],o.line[l]);h<r&&(r=h,n=o)}}return n}addJump(t,e,i){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,w:4.5+e*.6,...i,down:e*5}),this.jumps.push(t);let n=Math.hypot(Math.max(t.up,t.flat+t.down),t.w+2);for(let r=t.x-n>>5;r<=t.x+n>>5;r++)for(let o=t.z-n>>5;o<=t.z+n>>5;o++){let a=r*1024+o;this.near.has(a)||this.near.set(a,[]),this.near.get(a).push(t)}}placePark(t){t.line&&!this.run(t.run)&&this.info.runs.push({name:t.run,d:t.d,m:0,line:t.line});let e=this.run(t.run);if(!e)return;let i=e.line;this.base(...i[0])<this.base(...i.at(-1))&&(i=[...i].reverse());let n=f=>{let v=Ge(i,f-8),m=Ge(i,f+8),g=Math.hypot(m[0]-v[0],m[1]-v[1])||1;return[(m[0]-v[0])/g,(m[1]-v[1])/g]},r=(f,v)=>{let m=Ge(i,f),g=n(f);return[m[0]-g[1]*v,m[1]+g[0]*v]},o=this.mask,a=t.wide||26;for(let f=Math.max(9,t.from-40);f<t.to+40;f+=1.5)for(let v=-a-4;v<=a+4;v+=1.5){let[m,g]=r(f,v),y=((g>>1)*Re+(m>>1))*4,_=1-am(a-2,a+4,Math.abs(v));o[y+2]=Math.max(o[y+2],255*_*(1-o[y]/255)),o[y+1]*=1-_}let l=t.lines.map(([f,v])=>{let{h:m,gap:g}=xf[f],y=[];for(let _=t.from;_<t.to;){let b=m[0]+(m[1]-m[0])*(_-t.from)/(t.to-t.from),[M,w]=r(_,v),x=r(_-b*3.1,v),S=r(_+b*7.2,v),A=Math.hypot(S[0]-x[0],S[1]-x[1]),E=(S[0]-x[0])/A,C=(S[1]-x[1])/A,N=O=>{let z=this.slope(O[0],O[1],6);return-(z[0]*E+z[1]*C)},R=O=>{let z=this.slope(O[0],O[1],6);return Math.abs(z[0]*C-z[1]*E)},U=[M+E*b*5,w+C*b*5],k=N(x)>.08&&N([M,w])>.1&&N([M,w])<.4&&N(U)>.13&&N(U)<.42&&R([M,w])<.16&&R(U)<.16&&this.surface(M,w,2)>.7;for(let O=-b*3.1-14;O<b*7.2+14&&k;O+=4){let z=M+E*O,q=w+C*O,T=6.5+b*.6;this.eachTree(z,q,T,L=>{Math.hypot(this.tx[L]-z,this.tz[L]-q)<T&&(k=!1)})}if(k){let O={x:M,z:w,dx:E,dz:C,run:t.run,park:t.name,size:f};this.addJump(O,b),y.push(O),_+=g}else _+=4}return{size:f,off:v,jumps:y}}).filter(f=>f.jumps.length);if(!l.length)return;let h=Math.max(4,t.from-34),c=Ge(i,h),u=n(h),p=f=>[c[0]-u[1]*f,c[1]+u[0]*f],d=[c];for(let f=h+15;f<t.to+30;f+=15)d.push(Ge(i,f));this.parks.push({...t,spot:r,lines:l,line:d,at:h,dir:u,posts:[p(-7),p(7)],start:Ge(i,Math.max(1,h-14))})}housesNear(t,e){if(!this.houses){this.houses=new Map;for(let i of this.info.buildings){let n=[i.p.reduce((r,o)=>r+o[0],0)/i.p.length,i.p.reduce((r,o)=>r+o[1],0)/i.p.length];for(let r=n[0]-60>>7;r<=n[0]+60>>7;r++)for(let o=n[1]-60>>7;o<=n[1]+60>>7;o++){let a=r*1024+o;this.houses.has(a)||this.houses.set(a,[]),this.houses.get(a).push(i)}}}return this.houses.get((t>>7)*1024+(e>>7))||[]}postHit(t,e,i=0){for(let n of this.parks)for(let r of n.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+i)return[r[0],r[1],.4+i,o]}return null}railsNear(t,e){return this.railsAt.get((t>>5)*1024+(e>>5))||p_}railHit(t,e,i=0){for(let n of this.railsNear(t,e)){let[r,o]=nr(n,t,e);if(r>-n.ramp.up&&r<n.len&&Math.abs(o)<n.k.wide+i)return n}return null}placeJumps(){for(let e of Ti.parks)this.placePark(e);let t=Ti.jumps;for(let[e,i]of t){let n=this.run(e);if(!n)continue;let r=en(n.line);i.forEach((o,a)=>{let l=null;for(let h=-40;h<=40;h+=4){let c=Ge(n.line,o*r+h),[u,p]=this.slope(c[0],c[1],8),d=Math.hypot(u,p);if(d<.14||d>.5)continue;let f=-u/d,v=-p/d,m=c[0]+v*7,g=c[1]-f*7,y=!0;for(let b=-20;b<45&&y;b+=6)this.eachTree(m+f*b,g+v*b,5,M=>{Math.hypot(this.tx[M]-m-f*b,this.tz[M]-g-v*b)<5&&(y=!1)});this.jumps.some(b=>Math.hypot(b.x-m,b.z-g)<60)&&(y=!1);let _=this.surface(m,g,2)-Math.abs(d-.3)*2;y&&(!l||_>l.score)&&(l={x:m,z:g,dx:f,dz:v,score:_,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}for(let e of this.parks)e.rails&&(e.rails={...e.rails,all:em(this,e,e.spot)})}};function m_(s,t,e){let i=t-s.x,n=e-s.z,r=i*s.dx+n*s.dz,o=Math.abs(i*-s.dz+n*s.dx);if(r<-s.up||r>s.flat+s.down||o>s.w+1.6)return 0;let a;if(r<=0){let l=1+r/s.up;a=s.h*l*l}else if(r<.5)a=s.h*(1-r*.5);else if(r<s.flat)a=s.h*.75;else{let l=(r-s.flat)/s.down;a=s.h*.75*(1-l*l*(3-2*l))}return a*(1-am(s.w,s.w+1.6,o))}function g_(s,t,e,i){let n=i[0]-e[0],r=i[1]-e[1],o=n*n+r*r,a=o?((s-e[0])*n+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(s-e[0]-n*a)**2+(t-e[1]-r*a)**2}var en=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function Ge(s,t){for(let e=1;e<s.length;e++){let i=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=i||e===s.length-1){let n=i?Math.min(1,Math.max(0,t/i)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*n,s[e-1][1]+(s[e][1]-s[e-1][1])*n]}t-=i}return s[0]}var $e=`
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
`,En=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 8; i++) { float k = (float(i) + .5) / 8., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 8.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,lm=`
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
float detail(vec2 p){ vec3 m = textureLod(tMask, p/${se}., 0.).rgb; float y = 0.; if (m.g > .01) y += m.g*mogul(p);
  y += (1.-m.b)*(1.-m.g)*(.10*rn(p*.23)+.035*rn(p*.9)); return y; }
`;var jr="#f3f6fb",tc="#22384a",Vs={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Vista House":{wall:"#5f574a",trim:"#3d5f80",roof:"#2b5a88",seam:"#234c75",doors:"#5a4a3c",gableGlass:1,lower:1,parts:[{at:[3,12,-16.8,-2],along:"v",rise:4.1},{at:[6,17.1,-11,-2],along:"u",rise:3.9},{at:[-14.9,-6,-16.8,-3],along:"v",rise:4.1},{at:[-5.5,5.5,5,16.8],along:"v",rise:4.3}]},"Pioneer Crossing":{wall:"#8a4a2c",trim:"#4c2a20",roof:"#54524f",doors:"#7c2f22",stone:1,tight:1,tall:1,parts:[{at:[-23,22.7,-18.8,18.8],hi:"+v",rise:5.2,struts:1},{at:[-28.5,-23,-18.8,5.6],hi:"+u",rise:1.3},{at:[22.7,28.5,-18.8,5.2],hi:"-u",rise:1.3}]},Aerie:{wall:"#c5852f",trim:"#2d2e31",roof:"#3a3b3e",rafter:"#d79a3e",doors:"#a93a24",tight:1,tall:1,lower:1,parts:[{at:[-24,19.6,-17.7,0],hi:"-v",rise:3.2},{at:[-23.2,-6,.2,16.4],hi:"+v",rise:3}]},"The Overlook":{wall:"#6a4c33",trim:"#33402f",roof:"#4d5a50",doors:"#6d2f1c",stone:1,bare:.25,lower:1,parts:[{at:[-16.3,16.3,-14.1,1.7],along:"u",rise:3.7},{at:[-11.3,-4.8,-6,9.6],along:"v",rise:2.4},{at:[-4.8,2.7,-6,14.1],along:"v",rise:3,glass:1},{at:[5,15,-6,8.9],along:"v",rise:3.2}]},"TenMile Station":{wall:"#59402b",trim:"#2a1d14",roof:"#6b4433",doors:"#6d2f1c",stone:1,bare:.3,lower:1,parts:[{at:[-16,16,-14.7,14.7],along:"u",rise:5.4},{at:[1,12,-14.9,14.9],along:"v",rise:4.3,glass:1}]},"Flyer's":{wall:"#6e4d31",trim:"#2f3b30",roof:"#4b5148",pitch:.62,stone:1,bare:.2,doors:"#7a2f1f"},"Koko's Hut":{wall:"#5c4630",trim:"#2b2119",roof:"#5a4a3e",pitch:.46,stone:1,bare:.3,front:1,doors:"#6d2f1c",lower:1},"T-Rex Grill":{wall:"#4f5a43",trim:"#33271d",roof:"#5a4638",pitch:.7,bare:.3,doors:"#b5622a"},"Summit House":{wall:"#6b4b32",trim:"#2c2a22",roof:"#4a5550",doors:"#7a2f1f",stone:1,bare:.2,lower:1,parts:[{at:[-15.8,25.5,3,21.2],along:"u",rise:4.8},{at:[-15.9,-5.4,-12,12],along:"v",rise:3.3},{at:[-25.5,-2.6,-21,-12],along:"u",rise:2.8},{at:[5.8,14.9,-7.1,9],along:"v",rise:3.2,glass:1}]},"Timber Ridge Lodge":{wall:"#7d5230",trim:"#3a2616",roof:"#5b4034",doors:"#274a35",stone:1,bare:.25,lower:1,parts:[{at:[-2.7,33.5,14.2,33.4],along:"u",rise:5.2},{at:[-.7,15.8,-5,17],along:"v",rise:4.2},{at:[-12,11,-20,-5],along:"u",rise:4,glass:1},{at:[-30,-10,-31,-18],along:"u",rise:3.4,glass:1}]},"Labonte's Smokehouse BBQ":{wall:"#7b3324",trim:"#2b211b",roof:"#4c4a48",pitch:.6,stone:1,bare:.25,front:1,doors:"#d9a441"},"Mountain House Lodge":{wall:"#80694c",trim:"#33291f",roof:"#48584f",doors:"#6d2f1c",stone:1,bare:.2,parts:[{at:[-33.9,33.9,-18.5,0],along:"u",rise:5},{at:[-6.3,6.3,-31.4,-5],along:"v",rise:3.8,glass:1},{at:[-17.5,-9.2,7,31.4],along:"v",rise:2.6}]},"Two Elk Lodge":{wall:"#7a4f2e",trim:"#38261a",roof:"#4f5a52",doors:"#7a2f1f",stone:1,bare:.2,lower:1,parts:[{at:[-34.2,19,-10,10],along:"u",rise:6},{at:[-34,-15.1,-29.7,29.7],along:"v",rise:5.2,glass:1},{at:[-5,12,-22.5,23.1],along:"v",rise:5,glass:1},{at:[16,38,-10.9,10],along:"u",rise:4.6,glass:1}]},"Eagle's Nest":{wall:"#8b6f50",trim:"#3a2d22",roof:"#4a5058",doors:"#274a35",stone:1,bare:.2,lower:1,parts:[{at:[-28.6,30.5,-23.2,0],along:"u",rise:5.4},{at:[-33,21.6,0,22.7],along:"u",rise:5.2},{at:[12.4,22.4,-33.6,-12],along:"v",rise:3},{at:[4.2,12.6,11,33.4],along:"v",rise:3,glass:1},{at:[12,34,-5,9.7],along:"u",rise:4,glass:1}]},"Mid-Vail":{wall:"#6d5a45",trim:"#2f2a25",roof:"#5a4438",doors:"#a93a24",stone:1,bare:.25,lower:1,parts:[{at:[-23.9,23.9,-13.8,12.7],along:"u",rise:5.4},{at:[-17.4,-4.1,-21.7,21.7],along:"v",rise:4.2,glass:1},{at:[6,20,-21.7,18],along:"v",rise:4.4,glass:1}]},"The 10th":{wall:"#5b4a3c",trim:"#26221f",roof:"#3f4246",doors:"#6d2f1c",stone:1,bare:.2,lower:1,parts:[{at:[-24.7,22.6,-12.8,9],along:"u",rise:4.8},{at:[2.7,20.6,-14.6,19],along:"v",rise:4.6,glass:1},{at:[-22,-5.2,-19.1,12.3],along:"v",rise:4.2}]},"Buffalo's":{wall:"#7b4a2c",trim:"#2f2219",roof:"#4d5a50",doors:"#2f4f63",stone:1,bare:.25,parts:[{at:[-10.9,6.5,-9.6,9.6],along:"v",rise:4},{at:[-2,10.9,-3.4,8.5],along:"u",rise:3,glass:1}]},"Union Creek":{wall:"#8b7455",trim:"#3d3024",roof:"#56604f",pitch:.4,stone:1,cross:1,bare:.2,doors:"#6d2f1c",lower:1},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},Qr={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45},hm=[["#6b4a30","#33261b","#4e5a50"],["#8a6b48","#3b2c20","#5b5753"],["#59493a","#2c2520","#6a4433"],["#7d3f2b","#33241c","#4f4d4b"],["#6f7466","#38352c","#4d5358"],["#a08a68","#4a3827","#5b5f58"]].map(([s,t,e])=>({...Qr,wall:s,trim:t,roof:e,town:1,pitch:.7})),x_=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++)s[n][1]>e!=s[r][1]>e&&t<(s[r][0]-s[n][0])*(e-s[n][1])/(s[r][1]-s[n][1])+s[n][0]&&(i=!i);return i};function v_(s){let t=0,e=1,i=0;s.forEach((d,f)=>{let v=s[(f+1)%s.length],m=Math.hypot(v[0]-d[0],v[1]-d[1]);m>t&&(t=m,e=(v[0]-d[0])/m,i=(v[1]-d[1])/m)});let n=s.map(d=>d[0]*e+d[1]*i),r=s.map(d=>-d[0]*i+d[1]*e),o=[Math.min(...n),Math.max(...n)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],h=a[1]-a[0],c=(o[0]+o[1])/2,u=(a[0]+a[1])/2,p=[c*e-u*i,c*i+u*e];return h>l&&([l,h]=[h,l],[e,i]=[-i,e]),{c:p,dx:e,dz:i,l,w:h}}var cm=(s,t)=>{let e=new Hi;return e.moveTo(-s/2,0),e.lineTo(s/2,0),e.lineTo(0,t),e.closePath(),new An(e)};function ya(s,t,e,i,n={}){let r=[],o=bt(s.c[0],t,s.c[1],0,Math.atan2(-s.dz,s.dx)),a=(v,m,...g)=>r.push([v,m,o.clone().multiply(bt(...g))]),l=n.over??.9,h=s.w/2,c=Math.atan2(e,h),u=Math.hypot(h,e)+l,p=s.l+(n.end??1)*2,d=u/2,f=i.bare??.12;for(let v of[-1,1]){let m=(g,y,_,b,M=0)=>a(g,y,M,e-Math.sin(c)*_+Math.cos(c)*b,v*(Math.cos(c)*_+Math.sin(c)*b),v*c,0,0);m(st(p,.16,u),i.roof,d,.08),m(st(p+.1,.26,.14),i.trim,u,.02);for(let g of[-1,1])m(st(.12,.34,u),i.trim,d,.02,g*p/2);if(i.seam){for(let g=-p/2+.3;g<p/2;g+=.55)m(st(.05,.08,u),i.seam,d,.18,g);m(st(p*.5,.12,u*.2),jr,u*.88,.2,v*p*.16)}else if(n.metal){for(let g=-p/2+.5;g<p/2;g+=.62)m(st(.05,.07,u),"#8f979d",d,.18,g);m(st(p*.96,.16,u*.16),jr,u*.09,.22),m(st(p*.5,.13,u*.3),jr,u*.82,.2,v*p*.18);for(let g=-p/2+4;g<p/2-3;g+=4.4)m(st(1.5,.9,1.5),"#6f777d",u*.62,.35,g),m(st(1.15,.1,1),tc,u*.62,.83,g)}else if(m(st(p*.98,.26,u*(1-f)),jr,u*(1-f)/2,.26),f>.2)for(let g=0;g<3;g++)m(st(p*.16,.2,u*f*.8),jr,u*(1-f*.55),.24,(g-1+(v>0?.25:-.2))*p*.3)}for(let v of[-1,1]){let m=v*(s.l/2+.02),g=cm(s.w,e);a(g,i.wall,m,0,0,0,Math.PI/2,0);let y=Math.max(2,Math.floor(e/.42));for(let _=1;_<y;_++){let b=s.w*(1-_/y);a(st(.05,.035,b),i.trim,m+v*.02,e*_/y,0)}if(n.glass||i.gableGlass){let _=s.w*.62,b=e*.72;a(cm(_,b),tc,m+v*.07,e*.08,0,0,Math.PI/2,0);for(let M=-2;M<=2;M++){let w=M*_/5,x=b*(1-Math.abs(w)/(_/2));x>.2&&a(st(.1,x,.1),i.trim,m+v*.1,e*.08+x/2,w)}a(st(.1,.12,_),i.trim,m+v*.1,e*.08,0),a(st(.1,.1,_*.55),i.trim,m+v*.1,e*.08+b*.45,0)}else e>1.7&&(a(st(.08,.8,1.1),tc,m+v*.05,e*.34,0),a(st(.06,1,1.3),i.trim,m+v*.02,e*.34,0))}return r}function y_(s,t,{at:[e,i,n,r],hi:o,rise:a,struts:l},h){let c=[],u={"+v":[s.dx,s.dz],"-v":[-s.dx,-s.dz],"+u":[s.dz,-s.dx],"-u":[-s.dz,s.dx]}[o],p=(e+i)/2,d=(n+r)/2,f=o[1]==="v",v=f?i-e:r-n,m=f?r-n:i-e,g=bt(s.c[0]+p*s.dx-d*s.dz,t,s.c[1]+p*s.dz+d*s.dx,0,Math.atan2(-u[1],u[0])),y=(A,E,...C)=>c.push([A,E,g.clone().multiply(bt(...C))]),_=Math.atan2(a,m),b=l?3:a>2?1.6:.5,M=.8,w=Math.hypot(m,a)+b+M,x=(A,E,C,N=0,R=0)=>{let U=(b-M)/2+N;y(A,E,R,a/2+Math.sin(_)*U+Math.cos(_)*C,Math.cos(_)*U-Math.sin(_)*C,-_)},S=h.rafter||h.trim;x(st(v+1.6,.2,w),h.roof,.3),x(st(v+1.4,.26,w-.5),jr,.5,-.2),x(st(v+1.7,.5,.16),h.trim,.22,w/2);for(let A of[-1,1])x(st(.16,.5,w),h.trim,.22,0,A*(v/2+.8));if(y(st(v,a,.16),h.wall,0,a/2,m/2),a>2){let A=Math.max(2,Math.round(v/3.2)),E=v/A;for(let C=0;C<A;C++){let N=-v/2+(C+.5)*E;y(st(E-.7,a-.75,.1),tc,N,a/2-.05,m/2+.1);for(let R of[-.5,0,.5])y(st(.1,a-.75,.14),h.trim,N+R*(E-.7),a/2-.05,m/2+.14);for(let R of[.33,a/2,a-.43])y(st(E-.6,.1,.14),h.trim,N,R,m/2+.14)}for(let C=0;C<=A;C++){let N=-v/2+C*E;if(x(st(.2,.3,b+1.2),S,.02,w/2-(b+1.2)/2,N),l){let R=b-.7,U=a+R*Math.tan(_)-.1,k=U+2.4;y(st(.26,Math.hypot(k,R),.26),h.trim,N,U-k/2,m/2+.1+R/2,Math.atan2(R,k))}}}for(let A of[-1,1]){let E=new Hi;E.moveTo(-m/2,0),E.lineTo(m/2,0),E.lineTo(m/2,a),E.closePath(),y(new An(E),h.wall,A*v/2,0,0,0,-Math.PI/2);for(let C=.4;C<a;C+=.42){let N=-m/2+m*C/a;y(st(.05,.035,m/2-N),h.trim,A*(v/2+.02),C,(N+m/2)/2)}}return c}function __(s,t,e,i,n){let r=t>0?1:-1;s.forEach((o,a)=>{let l=s[(a+1)%s.length],h=Math.hypot(l[0]-o[0],l[1]-o[1]);if(h<13)return;let c=(l[0]-o[0])/h,u=(l[1]-o[1])/h,p=u*r,d=-c*r,f=Math.max(1,Math.round(h/24)),v=Math.min(14,h/f*.62),m=8;for(let g=0;g<f;g++){let y=(g+.5)*h/f,_=o[0]+c*y,b=o[1]+u*y;x_(s,_-p*(m+1),b-d*(m+1))&&n.push(...ya({c:[_-p*(m/2-.3),b-d*(m/2-.3)],dx:p,dz:d,l:m,w:v},e,v/2*.95,i,{over:.6,end:.5}))}})}var M_=(s,t,e,i)=>{if(e.hi)return y_(s,t,e,i);let[n,r,o,a]=e.at,l=(n+r)/2,h=(o+a)/2,c=[s.c[0]+l*s.dx-h*s.dz,s.c[1]+l*s.dz+h*s.dx],u=e.along==="v";return ya({c,dx:u?-s.dz:s.dx,dz:u?s.dx:s.dz,l:u?a-o:r-n,w:u?r-n:a-o},t,e.rise,i,{glass:e.glass,over:.8,end:.9})};function ec(s,t,e){let i=!Vs[s]&&Ti.village,n=Vs[s]||(i?hm[Math.abs(Math.round(t[0][0]*7+t[0][1]*13))%hm.length]:Qr),r=v_(t),o=[];if(n.parts){for(let h of n.parts)o.push(...M_(r,e,h,n));return{k:n,f:r,out:o,flat:!0}}if(n.aframe){let h=n.aframe,c=h.to[0]-h.from[0],u=h.to[1]-h.from[1],p=Math.hypot(c,u),d=c/p,f=u/p,v=p+h.back,m=(p-h.back)/2,g=[h.from[0]+d*m-f*-h.wide/2*1,h.from[1]+f*m+d*-h.wide/2*1];return o.push(...ya({c:g,dx:d,dz:f,l:v,w:h.wide},e-.1,h.rise,n,{metal:1,glass:1,over:.5,end:.7})),{k:n,f:r,out:o,flat:!0}}if(!Vs[s]){let h=0;if(t.forEach((c,u)=>{let p=t[(u+1)%t.length];h+=c[0]*p[1]-p[0]*c[1]}),Math.abs(h)/2<r.l*r.w*.8||r.w>22)return i&&__(t,h,e,n,o),{k:n,f:r,out:o,flat:!0,plain:!0}}let a=r.w/2*n.pitch;o.push(...ya(r,e,a,n));let l=bt(r.c[0],e,r.c[1],0,Math.atan2(-r.dz,r.dx));if(n.cross||n.middle||n.front){let h=n.front?r.l*.34:n.cross?r.l*.42:6.4,c=Math.min(a*.95,h/2*(n.front?.42:.8)),u={c:r.c,dx:-r.dz,dz:r.dx,l:r.w+1.6,w:h};o.push(...ya(u,e,c,{...n,wall:n.middle||n.wall,bare:.1},{over:.6,end:.9}))}return{k:n,f:r,out:o,flat:!1,rise:a,R:l}}function qi(s,t,e={}){return new ge({glslVersion:Te,side:e.side??Jn,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${se}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${$e}${En} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var b_=(s,t)=>{let e=new Ae(t).getRGB({},Fi),i=s.attributes.position.count,n=new Float32Array(i*3);for(let r=0;r<i;r++)n.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new ni(n,3)),s};function He(s){let t=[],e=[],i=[],n=[];for(let[o,a,l]of s){o=o.clone(),l&&o.applyMatrix4(l),b_(o,a);let h=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),i.push(...o.attributes.color.array);let c=o.attributes.position.count;if(o.index)for(let u of o.index.array)n.push(u+h);else for(let u=0;u<c;u++)n.push(u+h)}let r=new Ie;return r.setAttribute("position",new ee(t,3)),r.setAttribute("normal",new ee(e,3)),r.setAttribute("color",new ee(i,3)),r.setIndex(n),r}var bt=(s,t,e,i=0,n=0,r=0)=>new jt().compose(new G(s,t,e),new ve().setFromEuler(new Ve(i,n,r)),new G(1,1,1)),st=(s,t,e)=>new Ds(s,t,e),Ee=(s,t,e,i=10)=>new ps(s,t,e,i);function um(s,t,e,i={}){let r=new Set;for(let x of[...s.info.runs,...s.info.lifts])for(let S=1;S<x.line.length;S++){let A=x.line[S-1],E=x.line[S],C=Math.ceil(Math.hypot(E[0]-A[0],E[1]-A[1])/60)||1;for(let N=0;N<=C;N++){let R=(A[0]+(E[0]-A[0])*N/C)/60|0,U=(A[1]+(E[1]-A[1])*N/C)/60|0;for(let k=-1;k<=1;k++)for(let O=-1;O<=1;O++)r.add((R+k)*1e3+U+O)}}let o=512,a=new Map,l,h,c,u,p=x=>{let S=(x.p[0][0]/o|0)*1e3+(x.p[0][1]/o|0),A=a.get(S);A||a.set(S,A={P:[],C:[],X:[],D:[],x:((x.p[0][0]/o|0)+.5)*o,z:((x.p[0][1]/o|0)+.5)*o,y:x.y}),{P:l,C:h,X:c,D:u}=A},d=(x,S,A,E)=>{l.push(...x,...S,...A);for(let C=0;C<3;C++)h.push(...E)},f=(x,S,A,E,C)=>{d(x,S,A,C),d(x,A,E,C)},v=[.45,.43,.41],m=[.16,.22,.28],g=x=>new Ae(x).getRGB({},Fi),y=x=>{let S=g(x);return[S.r,S.g,S.b]};for(let x of s.info.buildings){if(i[x.name])continue;p(x);let S=x.p,A=S.length,E=x.y-3,C=x.y+x.h,N=0;for(let z=0;z<A;z++)N+=S[z][0]*S[(z+1)%A][1]-S[(z+1)%A][0]*S[z][1];let R=N<0?S:[...S].reverse(),U=Vs[x.name]||S.some(z=>r.has((z[0]/60|0)*1e3+(z[1]/60|0))),k=U?ec(x.name,S,C):{k:Qr,out:[],plain:!0},O=y(k.k.wall);if(c.push(...k.out),k.plain){let z=R.reduce((Y,nt)=>Y+nt[0],0)/A,q=R.reduce((Y,nt)=>Y+nt[1],0)/A,T=R.map(Y=>{let nt=Math.hypot(Y[0]-z,Y[1]-q);return[Y[0]+(Y[0]-z)/nt*.9,Y[1]+(Y[1]-q)/nt*.9]}),L=[.95,.96,.98],W=Ji.triangulateShape(T.map(Y=>new Nt(Y[0],Y[1])),[]);for(let Y of W)d(...Y.map(nt=>[T[nt][0],C+.5,T[nt][1]]),L);T.forEach((Y,nt)=>{let B=T[(nt+1)%A];f([Y[0],C-.15,Y[1]],[Y[0],C+.5,Y[1]],[B[0],C+.5,B[1]],[B[0],C-.15,B[1]],L)})}R.forEach((z,q)=>{let T=R[(q+1)%A],L=Math.hypot(T[0]-z[0],T[1]-z[1]),W=(T[0]-z[0])/L,Y=(T[1]-z[1])/L,nt=Y*.16,B=-W*.16,j=k.k.town&&x.h>9?4.2:1.1,et=(Z,rt,pt=0)=>[z[0]+W*Z+nt*pt,rt,z[1]+Y*Z+B*pt];if(f(et(0,E),et(0,x.y+j),et(L,x.y+j),et(L,E),k.k.town?[.52,.46,.38]:v),f(et(0,x.y+j),et(0,C),et(L,C),et(L,x.y+j),O),k.k.town){let Z=Math.atan2(-Y,W);for(let rt=x.y+j;rt<C-1;rt+=3)u.push([[L,.24,.3],k.k.trim,bt((z[0]+T[0])/2,rt,(z[1]+T[1])/2,0,Z)])}for(let Z=x.y+1.5;Z+1.5<C;Z+=3)for(let rt=1.2;rt+1.6<L;rt+=2.8)for(let pt of[-1,1]){let _t=[et(rt,Z,pt),et(rt,Z+1.4,pt),et(rt+1.7,Z+1.4,pt),et(rt+1.7,Z,pt)];f(..._t,m);let ut=rt+.85,gt=z[0]+W*ut+nt*pt,Lt=z[1]+Y*ut+B*pt,at=Math.atan2(-Y,W);if(pt>0&&U)for(let[xt,mt,tt,lt]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])u.push([[xt,mt,.14],k.k.trim,bt(gt+W*tt,Z+lt,Lt+Y*tt,0,at)])}if(U&&u.push([[.22,C-x.y+.4,.22],k.k.trim,bt(z[0],(C+x.y)/2,z[1])]),k.k.middle&&L>15){let Z=L/2,rt=Math.atan2(-Y,W),pt=(_t,ut)=>bt(z[0]+W*Z+Y*.06*_t,ut,z[1]+Y*Z-W*.06*_t,0,rt);for(let _t of[-1,1]){c.push([st(6.2,C-x.y,.3),k.k.middle,pt(_t*3,(C+x.y)/2)],[st(4.4,C-x.y-2.2,.36),"#22384a",pt(_t*3.4,(C+x.y)/2+.6)]);for(let ut of[-1.5,0,1.5])c.push([st(.16,C-x.y-2.2,.46),k.k.trim,pt(_t*3.4,(C+x.y)/2+.6).multiply(bt(ut,0,0))])}}if(k.k.porch&&L>14){let Z=L/2,rt=Math.atan2(-Y,W),pt=(_t,ut,gt)=>bt(z[0]+W*(Z+_t)-Y*-ut,gt,z[1]+Y*(Z+_t)+W*-ut,0,rt);for(let _t of[-1,1]){for(let ut of[-5,-1.7,1.7,5])c.push([st(.34,3.1,.34),k.k.porch,pt(ut,_t*2.2,x.y+1.55)]);c.push([st(11,.3,2.6),k.k.porch,pt(0,_t*1.1,x.y+3.2)],[st(11.4,.22,2.9),"#f3f6fb",pt(0,_t*1.15,x.y+3.46)],[st(10.6,.12,.12),k.k.porch,pt(0,_t*2.2,x.y+1.05)])}}})}let _=new Je,b=qi(t,e,{side:_e}),M=new G;for(let x of a.values()){let S=new Ie;if(S.setAttribute("position",new ee(x.P,3)),S.setAttribute("color",new ee(x.C,3)),S.computeVertexNormals(),_.add(new he(S,b)),x.X.length&&_.add(new he(He(x.X),b)),x.D.length){let A=st(1,1,1),E=x.D.length,C=new Float32Array(E*3),N=new Qi(A,b,E),R=new Oo;R.position.set(x.x,x.y,x.z),x.D.forEach(([U,k,O],z)=>{O.elements[12]-=x.x,O.elements[13]-=x.y,O.elements[14]-=x.z,N.setMatrixAt(z,O.scale(M.set(...U))),C.set(y(k),z*3)}),A.setAttribute("color",new _i(C,3)),N.computeBoundingSphere(),R.addLevel(N,0),R.addLevel(new Ki,o*1.4),_.add(R)}}let w=[];for(let x of s.jumps)for(let S of[-1,1])for(let[A,E]of[[0,"#e8581c"],[-x.up,"#1c62e8"]]){let C=x.x+x.dx*A-x.dz*S*(x.w+1.2),N=x.z+x.dz*A+x.dx*S*(x.w+1.2);w.push([Ee(.035,.035,2,6),E,bt(C,s.y(C,N)+.8,N)])}if(w.length){let x=new he(He(w),qi(t,e));x.frustumCulled=!1,_.add(x)}return _}var Vn=.54,to=3.12,so=3.55,ri=2.9,vn=3.72,eo=(s,t,e)=>new G(s,t,e),Ma=(s,t,e=14,i=7)=>new ia(new Br(s.map(n=>eo(...n)),!1,"catmullrom",.35),e,t,i),io=(s,t,e,i=.03)=>{let n=new Hi,r=s/2-i,o=t/2-i;n.moveTo(-r,-o-i),n.lineTo(r,-o-i),n.quadraticCurveTo(r+i,-o-i,r+i,-o),n.lineTo(r+i,o),n.quadraticCurveTo(r+i,o+i,r,o+i),n.lineTo(-r,o+i),n.quadraticCurveTo(-r-i,o+i,-r-i,o),n.lineTo(-r-i,-o),n.quadraticCurveTo(-r-i,-o-i,-r,-o-i);let a=new ms(n,{depth:e-i,bevelEnabled:!0,bevelSize:i*.5,bevelThickness:i*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-i)/2),a},je="#a3abb0",is="#2a2e32",no="#23272c",vf="#e2b117";function S_(s,t){let e=s*Vn,i=e/2+.05,n=-to,r=[];if(r.push([st(.13,.15,t?.62:.34),is,bt(0,-.02,0)],[Ee(.05,.05,.3,8),je,bt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([Ee(.07,.07,.05,10),"#111",bt(.12,.06,o,0,0,Math.PI/2)]);r.push([Ma([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),je]),r.push([Ma([[-i,n+.02,-.12],[-i,n+.05,.2],[-i,n+.55,.28],[-i,-2,.27],[-i+.14,-1.82,.25],[0,-1.8,.24],[i-.14,-1.82,.25],[i,-2,.27],[i,n+.55,.28],[i,n+.05,.2],[i,n+.02,-.12]],.032,60,7),je]),r.push([st(e+.1,.05,.05),je,bt(0,n-.1,.12)],[st(e+.1,.05,.05),je,bt(0,n-.1,-.22)],[st(e+.06,.05,.04),je,bt(0,n+.62,.32)]);for(let o=0;o<s;o++){let a=(o-(s-1)/2)*Vn;r.push([io(Vn-.05,.09,.46),no,bt(a,n-.045,-.1,.05)],[io(Vn-.05,.56,.08),no,bt(a,n+.34,.27,-.16)],[io(Vn-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",bt(a,n+.53,.245,-.16)])}return He(r)}var w_=s=>{let t=s*Vn,e=-to;return He([[st(.07,1.8,.07),je,bt(.12,-.9,.1)],[st(t+.1,.05,.05),je,bt(0,-1.82,.25)],...[-1,1].map(i=>[st(.05,1.35,.05),je,bt(i*(t/2+.05),e+.66,.25)]),[st(t,.09,.46),no,bt(0,e-.04,-.1)],[st(t,.56,.08),no,bt(0,e+.34,.27,-.16)]])},_f={w:4*Vn+.22,z0:-1.86,z1:.52,y0:-3.66,y1:-1.46},_a="#1f4a78";function fm(s){let{w:t,z0:e,z1:i,y0:n,y1:r}=_f,o=i-e,a=(e+i)/2,l=t/2,h=n+.84,c=[[Ma([[.12,-.06,0],[.3,-.22,0],[.33,-.7,-.1],[.2,-1.1,a*.7],[0,r+.05,a]],.05,18,8),je],[st(.13,.15,.62),is,bt(0,-.02,0)]];if(c.push([io(t+.06,.2,o+.06,.09),"#dfe5e9",bt(0,r+.04,a)],[st(t,.1,o),is,bt(0,n+.05,a)]),s)return c.push([st(t,h-n,o),_a,bt(0,(n+h)/2,a)],[st(t-.05,r-h,o-.05),"#16222c",bt(0,(r+h)/2,a)]),He(c);let u=(n+h)/2,p=h-n;for(let f of[e,i])c.push([st(t,p,.05),_a,bt(0,u,f)],[st(t,.05,.07),je,bt(0,h,f)]);c.push([st(.05,p,o),_a,bt(-l,u,a)],[st(.07,.05,o),je,bt(-l,h,a)]);let d=(o-sr)/2;for(let f of[-1,1]){let v=a+f*(sr+d)/2;c.push([st(.05,p,d),_a,bt(l,u,v)],[st(.07,.05,d),je,bt(l,h,v)],[st(.07,r-n,.07),je,bt(l,(n+r)/2,a+f*sr/2)]);for(let m of[-l,l])c.push([st(.08,r-n,.08),je,bt(m,(n+r)/2,a+f*o/2)])}for(let[f,v]of[[-.1,1],[a*2+.1,-1]])c.push([st(t-.12,.09,.46),no,bt(0,-to-.045,f)],[st(t-.12,.5,.07),no,bt(0,-to+.3,f+v*.36,v*-.12)],[st(t-.12,.4,.05),"#59636b",bt(0,-to-.28,f+v*.16)]);for(let f of[n+.25,h+.1])c.push([st(.16,.05,.62),is,bt(-l-.1,f,a)]);for(let[f,v]of["#d9431e","#2a75c9","#f1b62c","#3aa06b"].entries())c.push([st(.03,1.75,.09),v,bt(-l-.12,n+1.05,a-.24+f*.16)]);return He(c)}var sr=.92,T_=()=>{let{w:s,z0:t,z1:e,y0:i,y1:n}=_f,r=(t+e)/2,o=s/2+.05;return He([[st(.04,.82,sr),_a,bt(o,i+.42,r)],[st(.05,.06,sr),je,bt(o,n-.05,r)],...[-1,1].map(a=>[st(.05,n-i-.06,.06),je,bt(o,(i+n)/2,r+a*(sr/2-.03))])])},A_=()=>{let{w:s,z0:t,z1:e,y0:i,y1:n}=_f,r=i+.84,o=n-r,a=(r+n)/2,l=(t+e)/2;return He([[st(s,o,.01),"#fff",bt(0,a,t)],[st(s,o,.01),"#fff",bt(0,a,e)],[st(.01,o,e-t),"#fff",bt(-s/2,a,l)],[st(.01,o,e-t),"#fff",bt(s/2,a,l)]])},dm=s=>s.kind==="gondola"?"g":[2,4,6].includes(s.seats)?s.seats:4;function E_(s){let t=s*Vn,e=t/2-.02,i=[[Ma([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),is]];for(let n=0;n<s;n+=2){let r=(n-(s-1)/2)*Vn+Vn/2,o=s===2?0:r;i.push([Ma([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),is],[Ee(.02,.02,s===2?.8:.86,6),is,bt(o,-1,-.6,0,0,Math.PI/2)])}return He(i)}function pm(s){let t=[[st(ri*2+.5,.34,.36),je,bt(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([st(.16,.5,3.2),is,bt(e*(ri-.1),-.45,0)]);return He(t)}for(let e of[-1,1]){let i=e*ri;t.push([st(.1,.16,3),"#7d868c",bt(i-e*.13,-.52,0)],[st(.12,.42,.5),je,bt(i-e*.13,-.7,0)]);for(let n of[-1,1])t.push([st(.08,.12,1.25),"#6b747a",bt(i-e*.11,-.36,n*.82)]);for(let n=0;n<6;n++){let r=(n-2.5)*.53;t.push([Ee(.215,.215,.07,18),"#17191b",bt(i,-.24,r,0,0,Math.PI/2)],[Ee(.15,.15,.09,12),"#9aa3a9",bt(i,-.24,r,0,0,Math.PI/2)])}t.push([st(.42,.03,3.6),"#868f95",bt(i-e*.52,-.92,0)]);for(let n of[-.45,0])t.push([st(.03,.03,3.6),vf,bt(i-e*.73,n,0)]);for(let n of[-1.78,0,1.78])t.push([st(.03,.95,.03),vf,bt(i-e*.73,-.45,n)]);t.push([st(.11,1.75,.11),je,bt(i-e*.95,0,0)],[st(.12,.1,.12),vf,bt(i-e*.3,.86,0)])}return t.push([st(ri*2+.6,.13,.13),je,bt(0,.88,0)],[Ee(.05,.05,.5,8),is,bt(0,1.1,0)]),He(t)}var C_=He([[new ps(.27,.43,1,18,1,!0),je,bt(0,.5,0)]]),R_=(()=>{let s=[];for(let t of[-.2,.2])s.push([st(.035,1,.035),"#79828a",bt(t,.5,.62)]);for(let t=0;t<4;t++)s.push([st(.4,.025,.025),"#79828a",bt(0,(t+.5)/4,.62)]);return s.push([st(.03,.03,.32),"#79828a",bt(0,.5,.46)]),He(s)})();function P_(s,t,e,i){let n=new Hi;n.moveTo(-t/2,0),n.lineTo(t/2,0),n.lineTo(t/2+.16,e*.45),n.absarc(t/2-i,e-i,i,0,Math.PI/2,!1),n.absarc(-t/2+i,e-i,i,Math.PI/2,Math.PI,!1),n.lineTo(-t/2-.16,e*.45),n.lineTo(-t/2,0);let r=new ms(n,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var yf=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),ic=class{constructor(t,e,i){this.group=new Je,this.lifts=[];let n=qi(e,i,{gloss:.35}),r=qi(e,i,{gloss:.7,side:_e}),o=qi(e,i,{gloss:2.4,side:_e}),a=[],l=[],h=[],c=[],u=[];this.world=t,this.booths=[],this.lines=[];for(let y of t.info.lifts){let _=y.line;!y.oneway&&t.base(..._[0])>t.base(..._.at(-1))&&(_=[..._].reverse());let b=en(_);if(b<60)continue;let M=_[0],w=_.at(-1),x=Math.hypot(w[0]-M[0],w[1]-M[1]),S=(w[0]-M[0])/x,A=(w[1]-M[1])/x,E=Math.atan2(-S,-A),C=!!y.fast,N=C?5:2.4,R=t.info.pylons.map(T=>{let L=(T[0]-M[0])*S+(T[1]-M[1])*A;return Math.abs((T[0]-M[0])*-A+(T[1]-M[1])*S)<9&&L>12&&L<b-12?L:-1}).filter(T=>T>0).sort((T,L)=>T-L);if(R=R.filter((T,L)=>!L||T-R[L-1]>8),R.length<2){let T=Math.round(b/85);R=Array.from({length:T-1},(L,W)=>(W+1)*b/T)}let U=T=>{let L=-1e9;for(let W of[-1,1])for(let Y of[-4,0,4])L=Math.max(L,t.base(T[0]-A*W*ri+S*Y,T[1]+S*W*ri+A*Y));return L},k=[{s:0,y:U(M)+vn},...R.map(T=>{let L=Ge(_,T);return{s:T,y:t.base(...L)+9.6,p:L,tower:!0}}),{s:b,y:U(w)+vn}],O={...y,line:_,len:b,dx:S,dz:A,yaw:E,pts:k,gap:ri,v:N,fast:C,arc:Math.PI*ri,rate:1,phase:0};O.total=2*(b+O.arc),this.lifts.push(O);for(let T=0;T<60;T++){let L=0;for(let W=5;W<b-5;W+=4)for(let Y of[-1,1]){let nt=this.at(O,W,Y),B=t.y(nt[0],nt[2])+vn+Math.min(2.2,Math.min(W,b-W)*.06)-nt[1];if(B<=.01)continue;L++;let j=1;for(;j<k.length-1&&k[j].s<W;)j++;((W-k[j-1].s)/(k[j].s-k[j-1].s)>.5||j===1)&&j<k.length-1?k[j].y+=B*.6:j>1&&(k[j-1].y+=B*.6)}if(!L)break}let z=T=>{if(!C)return N;let L=(T+O.arc/2)%(O.total/2),W=Math.abs(L>O.total/4?L-O.total/2:L)-O.arc/2;return .95+(N-.95)*yf((W-3)/11)};O.T=[0];for(let T=0;T<O.total;T+=.5)O.T.push(O.T.at(-1)+.5/z(T+.25));O.time=O.T.at(-1),O.n=Math.round(O.time/(y.kind==="gondola"?12:{6:8.5,4:7.5,2:6.2}[y.seats]||7)),O.gapT=O.time/O.n,O.booth=[],k.forEach((T,L)=>{if(T.tower){let W=t.base(...T.p)-1.2;c.push({x:T.p[0],z:T.p[1],y:T.y,g:W,yaw:E}),h.push([String(L),T.p[0]-S*.46,Math.min(T.y-2,W+5.2),T.p[1]-A*.46,E,.62])}}),[[M,k[0].y,1],[w,k.at(-1).y,-1]].forEach(([T,L,W])=>{let Y=L-vn,nt=bt(T[0],L,T[1],0,E),B=(gt,Lt,...at)=>a.push([gt,Lt,nt.clone().multiply(bt(...at))]),j=-W;if(C){l.push(["shell",nt.clone().multiply(bt(0,-.32,j*3.4))]),B(st(1.3,vn+4,1.6),"#b9c0c4",0,-vn/2-2,j*-.6),B(st(.8,vn+4,1.1),"#b9c0c4",0,-vn/2-2,j*6.6),B(st(5,.25,14.4),"#50585e",0,-.3,j*3.4);for(let gt of[-1,1]){B(st(.12,.14,13.4),"#7f888e",gt*ri,.22,j*3.4);for(let Lt=0;Lt<16;Lt++)B(Ee(.16,.16,.1,10),"#16181a",gt*ri,.42,j*(3.4+(Lt-7.5)*.8),0,0,Math.PI/2)}B(Ee(2.7,2.7,.16,36),"#6b7379",0,.1,-j*.2)}else{B(Ee(ri,ri,.1,40),"#8b9399",0,0,0),B(new ea(ri-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let gt=0;gt<6;gt++)B(st(ri*1.9,.16,.14),"#666f75",0,.1,0,0,gt*Math.PI/6);B(Ee(.34,.34,.7,14),is,0,.1,0),B(Ee(.36,.5,vn+4,18),je,0,-vn/2-2.1,0),B(st(.5,.42,5.6),je,0,.72,j*1.9),B(st(.6,vn+5,.6),je,0,-vn/2-1.6,j*4.4);for(let gt of[-1.5,1.5])B(st(.1,2.5,.1),je,gt,1.9,-j*.13);B(st(3.1,.1,.1),je,0,.72,-j*.13),B(st(3.62,.74,.05),"#3a4046",0,2.75,-j*.165),W>0&&(B(io(1.7,1.25,3,.18),"#2f5d8c",0,1.55,j*1.3),B(st(1.74,.14,3.04),"#e8ecef",0,1.25,j*1.3))}let et=ri+3.1,Z=j*1.5,rt=T[0]-A*et+-S*Z,pt=T[1]+S*et-A*Z,_t=Math.max(t.base(rt,pt),Y-.6)-L,ut=(gt,Lt,at,xt,mt,...tt)=>B(gt,Lt,et+at,_t+xt,Z+mt,...tt);this.booths.push([rt,pt]),O.booth.push([rt,pt]),ut(st(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[gt,Lt]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])ut(st(.14,1.4,.14),"#4d3826",gt,1.65,Lt);if(ut(st(3.1,.14,3.5),"#3b2c20",0,2.38,0),ut(io(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",st(2.16,1.3,2.56),nt.clone().multiply(bt(et,_t+1.62,Z))]),ut(st(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),ut(st(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),ut(Ee(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),h.push([y.name,T[0]+S*j*(C?-4.36:-.2)*-1*(W>0,1),L+(C?.95:2.75),T[1]+A*j*(C?-4.36:-.2)*-1,W>0?E+Math.PI:E,3.6,1]),W>0){let gt=Math.min(4,Math.max(2,y.seats/2+1)),Lt=-vn+.1;for(let at=0;at<=gt;at++)for(let xt=0;xt<5;xt++){let mt=ri+(at-gt/2)*1.35,tt=3.5+xt*2.4,lt=T[0]-A*mt-S*tt,Ot=T[1]+S*mt-A*tt,Rt=t.y(lt,Ot)-L;if(!this.blocked(rt,pt,lt,Ot)&&(B(Ee(.028,.028,1.3,7),"#e8641c",mt,Rt+.5,tt),xt)){let Ht=T[0]-A*mt-S*(tt-2.4),ae=T[1]+S*mt-A*(tt-2.4),le=t.y(Ht,ae)-L,X=Math.hypot(2.4,Rt-le);B(st(.022,.022,X),"#1c3f8f",mt,(Rt+le)/2+1,tt-1.2,Math.atan2(-(Rt-le),2.4))}}for(let at=0;at<gt;at++)for(let xt=0;xt<4;xt++){let mt=ri+(at+.5-gt/2)*1.35,tt=4.2+xt*2+(at*7+xt*3)%5*.1;this.lines.push([T[0]-A*mt-S*tt,T[1]+S*mt-A*tt,E+((at*5+xt*3)%7-3)*.07,O])}B(st(2.6,.05,.16),"#c81e1e",ri,Lt-.02,1.4)}});let q=[];for(let T=0;T<O.total;){let L=this.loop(O,T);q.push([L[0],L[1]+0,L[2]]),T+=T>b&&T<b+O.arc||T>2*b+O.arc?.6:5}u.push(q)}let p=(y,_,b=!0)=>{let M=new he(y,_);return M.frustumCulled=!1,this.group.add(M),b&&this.solid.push(M),M};this.solid=[],p(He(a),n);let d=P_(15.4,6.5,2.35,.85),f=[],v=[];for(let y of l)if(y[0]==="glass")v.push([y[1],"#1d2a33",y[2]]);else{let _=y[1];f.push([d,"#dfe5e9",_]);for(let b of[-1,1])v.push([st(.05,.72,12.6),"#101820",_.clone().multiply(bt(b*3.4,1.12,0))]),f.push([st(.06,.16,13.2),"#b3261e",_.clone().multiply(bt(b*3.36,.42,0,0,0,b*-.1))]);for(let b of[-1,1])v.push([st(4.6,.85,.05),"#101820",_.clone().multiply(bt(0,1.2,b*7.7))])}p(He(f),r),p(He(v),o);let m=(y,_,b=!0)=>{let M=new Qi(y,n,_);return M.frustumCulled=!1,M.count=0,this.group.add(M),b&&this.solid.push(M),M};this.towers=c,this.tube=m(C_,c.length),this.heads=m(pm(!1),24),this.ladders=m(R_,24),this.headF=m(pm(!0),c.length,!1),this.kinds={};let g=new Set(this.lifts.map(dm));for(let y of[2,4,6])this.kinds[y]={near:m(S_(y,y===6),14),far:m(w_(y),320,!1),bar:m(E_(y),14)};if(g.has("g")){this.kinds.g={near:m(fm(!1),14),far:m(fm(!0),320),bar:m(T_(),14)};let y=new ge({glslVersion:Te,side:_e,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP; void main(){ vec4 p = modelMatrix*instanceMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${$e} in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(SKYC*.22,vP)),.26); }`}),_=this.kinds.g.glass=new Qi(A_(),y,14);_.frustumCulled=!1,_.count=0,_.renderOrder=3,this.group.add(_)}this.ribbon=Mf(u,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(rr(h,e,i)),this.cx=this.cz=1e9,this.m=new jt,this.riders=null}blocked(t,e,i,n){return Math.hypot(t-i,e-n)<1.9}at(t,e,i){let n=1;for(;n<t.pts.length-1&&t.pts[n].s<e;)n++;let r=t.pts[n-1],o=t.pts[n],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,h=Ge(t.line,e);return[h[0]-t.dz*i*ri,l,h[1]+t.dx*i*ri]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let i=e<t.len+t.arc;if(!i&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let n=i?(e-t.len)/ri:(e-2*t.len-t.arc)/ri,r=i?t.line.at(-1):t.line[0],o=(i?t.pts.at(-1):t.pts[0]).y,a=i?1:-1,l=a*ri*Math.cos(n),h=a*ri*Math.sin(n);return[r[0]-t.dz*l+t.dx*h,o,r[1]+t.dx*l+t.dz*h,t.yaw+n+(i?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let i=0,n=t.T.length-1;for(;n-i>1;){let r=i+n>>1;t.T[r]<=e?i=r:n=r}return Math.min(t.total,(i+(e-t.T[i])/(t.T[n]-t.T[i]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}bring(t,e,i){let n=Math.min(t.T.length-2,Math.max(0,i/.5)),r=n|0,o=t.T[r]+(t.T[r+1]-t.T[r])*(n-r)-e*t.gapT;t.phase=(o%t.time+t.time)%t.time}pickChair(t,e){let i=0,n=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<n&&(n=a,i=r)}return i}seat(t,e,i){return(i-(t.seats-1)/2)*Vn}taken(t,e,i){if(t.kind==="gondola"||this.held&&this.held.has(this.lifts.indexOf(t)+":"+e+":"+i))return!1;let n=Math.imul(e*31+i*7+t.seats*101+(t.len|0),2654435761)>>>0;return n=(n^n>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&n<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let i=new Ve(0,0,0,"YXZ"),n=new ve,r=eo(0,0,0),o=eo(1,1,1),a=this.m,l=new jt,h={2:[0,0],4:[0,0],6:[0,0],g:[0,0]},c=this.riders;c&&c.begin();for(let u of this.lifts){let p=dm(u),d=this.kinds[p],f=h[p];for(let v=0;v<u.n;v++){let m=this.chairU(u,v),g=this.loop(u,m),y=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(y>1500)continue;let _=e&&e.L===u&&e.i===v,b=_?0:Math.sin(u.phase*1.3+v*2.1)*.018;if(n.setFromEuler(i.set(b,- -g[3],0)),a.compose(r.set(g[0],g[1],g[2]),n,o),y<42&&f[0]<14){d.near.setMatrixAt(f[0],a);let M=m<u.len,w=M?1-yf((m-14)/8)+yf((m-u.len+26)/8):1;d.glass&&d.glass.setMatrixAt(f[0],a),d.bar.setMatrixAt(f[0]++,l.copy(a).multiply(d.glass?bt(0,0,w*sr*.9):bt(0,-to+.64,.22,w*1.75)))}else f[1]<320&&d.far.setMatrixAt(f[1]++,a);if(c&&y<420&&m>1.5&&m<u.len-2)for(let M=0;M<u.seats;M++)this.taken(u,v,M)&&!(_&&M===e.k)&&c.add(l.copy(a).multiply(bt(this.seat(u,v,M),-so,0)),v*7+M*3+u.seats,y)}}for(let u in this.kinds){let p=this.kinds[u],d=[p.near,p.bar,p.far];p.glass&&(p.glass.count=h[u][0],d.push(p.glass)),p.near.count=p.bar.count=h[u][0],p.far.count=h[u][1];for(let f of d)f.instanceMatrix.needsUpdate=!0}if(c&&c.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let u=0,p=0,d=0;for(let f of this.towers){let v=f.y-.7-f.g,m=Math.hypot(f.x-t.x,f.z-t.z);n.setFromEuler(i.set(0,f.yaw,0)),this.tube.setMatrixAt(d++,a.compose(r.set(f.x,f.g,f.z),n,eo(1,v,1))),m<170&&u<24?(this.ladders.setMatrixAt(u,a),this.heads.setMatrixAt(u++,a.compose(r.set(f.x,f.y,f.z),n,o))):this.headF.setMatrixAt(p++,a.compose(r.set(f.x,f.y,f.z),n,o))}this.tube.count=d,this.heads.count=this.ladders.count=u,this.headF.count=p;for(let f of[this.tube,this.heads,this.ladders,this.headF])f.instanceMatrix.needsUpdate=!0}}near(t,e,i=24){return this.lifts.find(n=>Math.hypot(n.line[0][0]-t,n.line[0][1]-e)<i)}hit(t,e,i=.3){for(let n of this.towers){let r=Math.hypot(t-n.x,e-n.z);if(r<.43+i)return[n.x,n.z,.43+i,r]}for(let n of this.lifts)for(let r of[0,1]){let o=r?n.line.at(-1):n.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+i)return[o[0],o[1],.75+i,a];let l=n.booth[r],h=Math.hypot(t-l[0],e-l[1]);if(h<1.5+i)return[l[0],l[1],1.5+i,h]}return null}};function Mf(s,t,e,i,n=0){let r=[],o=[],a=[],l=[];for(let p of s)for(let d=0;d<p.length;d++){let f=p[Math.max(0,d-1)],v=p[Math.min(p.length-1,d+1)],m=eo(v[0]-f[0],v[1]-f[1],v[2]-f[2]).normalize(),g=r.length/3;for(let y of[-1,1])r.push(...p[d]),o.push(m.x,m.y,m.z),a.push(y);d&&l.push(g-2,g-1,g,g-1,g+1,g)}let h=new Ie,c=(p,d)=>new ee(p,d);h.setAttribute("position",c(r,3)),h.setAttribute("aD",c(o,3)),h.setAttribute("aS",c(a,1)),h.setIndex(l);let u=new he(h,new ge({glslVersion:Te,side:_e,uniforms:{...t,uR:{value:e},uCol:{value:eo(...i)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${$e} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${n.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return u.frustumCulled=!1,u.renderOrder=2,u}function rr(s,t,e,i={}){let n=[...new Set(s.map(M=>M[0]))],r=M=>M.length>3,o=document.createElement("canvas"),a=128,l=[],h=0;for(let M of n)l.push([M,h]),h+=a;let c=Math.ceil(h/2048),u=640;o.width=u*c,o.height=Math.min(2048,h||1);let p=o.getContext("2d"),d={};p.textAlign="center",p.textBaseline="middle";for(let[M,w]of l){let x=Math.floor(w/2048)*u,S=w%2048,A=i[M]||{},E=A.w||(r(M)?u:128);p.fillStyle=A.bg||(r(M)?"#163a5c":"#f4f4f0"),p.fillRect(x,S,E,a),p.strokeStyle=A.fg||(r(M)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(x+7,S+7,E-14,a-14),p.fillStyle=A.fg||(r(M)?"#fff":"#111");let C=M.split("|");C.forEach((N,R)=>{let U=A.f||(r(M)?C.length>1?50:66:84);do p.font=`800 ${U}px system-ui,sans-serif`;while(p.measureText(N).width>E-44&&(U-=3)>14);p.fillText(N,x+E/2,S+a*(R+.5)/C.length*(C.length>1?.84:1)+(C.length>1?a*.08:4))}),d[M]=[x/o.width,S/o.height,E/o.width,a/o.height,E/a]}let f=[],v=[],m=[],g=[];for(let[M,w,x,S,A,E]of s){let[C,N,R,U,k]=d[M],O=E/k,z=Math.cos(A),q=Math.sin(A),T=f.length/3;for(let[L,W]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])f.push(w+z*L*E,x+W*O,S-q*L*E),m.push(q,0,z),v.push(C+R*(L+.5),N+U*(.5-W));g.push(T,T+1,T+2,T,T+2,T+3)}let y=new ds(o);y.flipY=!1,y.anisotropy=8,y.generateMipmaps=!0,y.minFilter=tn;let _=new Ie;_.setAttribute("position",new ee(f,3)),_.setAttribute("normal",new ee(m,3)),_.setAttribute("uv",new ee(v,2)),_.setIndex(g);let b=new he(_,new ge({glslVersion:Te,side:_e,uniforms:{...t,tLight:e,tS:{value:y}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${$e} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return b.frustumCulled=!1,b}var I_="#2a63d8",mm=["#e8731a","#f2c21b","#d9342b","#2f9e5b"],L_="#2b3036";function N_(s,t,e,i){let n=(c,u,p=0)=>new G(s.x+s.dx*c-s.dz*p,u,s.z+s.dz*c+s.dx*p),r=c=>Bs(s,c)[0],o=mm[t%mm.length],a=s.k.bend.map(([c])=>c*s.len),l=(c,u,p,d,f,v=0)=>{let m=n(...c),g=n(...u),y=m.clone().sub(g),_=y.length();y.normalize();let b=new G(-s.dz,0,s.dx),M=new G().crossVectors(y,b).normalize(),w=new jt().makeBasis(b,M,y).setPosition(m.add(g).multiplyScalar(.5).addScaledVector(M,v));return x=>i.push([x||st(p,d,_+.02),f,w])};for(let c=1;c<a.length;c++){let u=[a[c-1],r(a[c-1])],p=[a[c],r(a[c])],d=Math.hypot(p[0]-u[0],p[1]-u[1]);if(s.kind==="box"){l(u,p,.5,.05,"#eef2f5",-.025)(),l(u,p,.54,.16,o,-.13)();for(let f of[-.26,.26])l([...u,f],[...p,f],.035,.05,"#9aa4ac",-.02)()}else l(u,p,0,0,o,-.06)(Ee(.06,.06,d+.04,12).rotateX(Math.PI/2))}for(let c of[0,s.len]){let u=c?.28:-.28;s.kind!=="box"&&l([c,r(c)],[c+u,r(c)-.42],0,0,o,-.05)(Ee(.055,.055,.55,10).rotateX(Math.PI/2))}let h=Math.round(s.len/2.4);for(let c=0;c<=h;c++){let u=.35+(s.len-.7)*c/h,p=r(u)-.08,d=e.y(s.x+s.dx*u,s.z+s.dz*u)-.5;for(let f of s.kind==="box"?[-.2,.2]:[0]){let v=n(u,(p+d)/2,f);i.push([Ee(.035,.035,p-d,8),L_,bt(v.x,v.y,v.z)])}}}function gm(s,t,e){let i=new Je,n=[],r=[],o={},a=d=>Math.atan2(-d[0],-d[1]);for(let d of s.parks){let[f,v]=d.posts,m=[(f[0]+v[0])/2,(f[1]+v[1])/2],g=a(d.dir),y=Math.max(s.y(...f),s.y(...v))+4.6,_=`${d.name.toUpperCase()}|TERRAIN PARK`;o[_]={bg:"#e0471c",fg:"#fff"};for(let[M,w]of[f,v]){let x=s.y(M,w),S=y-x+.9;n.push([Ee(.16,.19,S,12),"#20262d",bt(M,x+S/2-.5,w)])}let b=Math.hypot(f[0]-v[0],f[1]-v[1]);for(let M of[-.85,.85])n.push([st(b,.12,.12),"#20262d",bt(m[0],y-.6+M,m[1],0,g)]);for(let M of[0,Math.PI])r.push([_,m[0]+Math.sin(g+M)*.07,y-.6,m[1]+Math.cos(g+M)*.07,g+M,7.6]);for(let M of d.lines){let w=M.jumps[0],x=xf[M.size],S=[w.dx,w.dz],A=`${x.name.toUpperCase()}|JUMPS`,E=w.x-w.dx*(w.up+9)-w.dz*(w.w+2.2),C=w.z-w.dz*(w.up+9)+w.dx*(w.w+2.2),N=s.y(E,C);o[A]={bg:x.bg,fg:"#fff"},n.push([Ee(.05,.05,2.6,8),"#20262d",bt(E,N+1,C)]);for(let R of[0,Math.PI])r.push([A,E+Math.sin(a(S)+R)*.07,N+2.1,C+Math.cos(a(S)+R)*.07,a(S)+R,2.3])}d.rails?.all.forEach((M,w)=>{if(N_(M,w,s,n),w)return;let x=M.x-M.dx*7-M.dz*2.6,S=M.z-M.dz*7+M.dx*2.6,A=s.y(x,S),E="RAILS|& BOXES",C=a([M.dx,M.dz]);o[E]={bg:"#7a3cc2",fg:"#fff"},n.push([Ee(.05,.05,2.6,8),"#20262d",bt(x,A+1,S)]);for(let N of[0,Math.PI])r.push([E,x+Math.sin(C+N)*.07,A+2.1,S+Math.cos(C+N)*.07,C+N,2.3])})}if(n.length){let d=new he(He(n),qi(t,e));d.frustumCulled=!1,i.add(d),i.solid=[d],i.add(rr(r,t,e,o))}let l=[],h=[],c=new Ae(I_),u=(d,f,v)=>{let m=d.x+d.dx*f-d.dz*v,g=d.z+d.dz*f+d.dx*v;return[m,s.y(m,g)+.045,g]},p=(d,f,v,m,g,y,_)=>{for(let b=0;b<y;b++)for(let M=0;M<_;M++){let w=A=>f+(v-f)*A/y,x=A=>m+(g-m)*A/_,S=[u(d,w(b),x(M)),u(d,w(b+1),x(M)),u(d,w(b+1),x(M+1)),u(d,w(b),x(M+1))];for(let A of[0,1,2,0,2,3])l.push(...S[A]),h.push(c.r,c.g,c.b)}};for(let d of s.jumps)if(d.park){p(d,-.38,-.04,-d.w+.1,d.w-.1,1,10);for(let f of[-1,1])p(d,-d.up*.8,-.38,f*(d.w-.1),f*(d.w-.32),8,1)}if(l.length){let d=new Ie;d.setAttribute("position",new ee(l,3)),d.setAttribute("color",new ee(h,3)),d.computeVertexNormals();let f=new he(d,qi(t,e,{side:_e,gloss:0}));f.frustumCulled=!1,i.add(f)}return i}var ns=9.81,xm=78,vm=.86,oo=1/120,bf=.98,ym=.5,_m=1.16,nn=(s,t,e)=>Math.min(e,Math.max(t,s)),_s=s=>Math.atan2(Math.sin(s),Math.cos(s)),ba=s=>(s=nn(s,0,1),s*s*(3-2*s)),Mm=.95,D_={},ro=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,i){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:i,edge:0,air:!1,airT:0,leg:bf,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:i,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1,rail:null,square:!1,sw:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.rail&&df(this),this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let i of[0,.5,-.5,1,-1,1.45,-1.45]){let n=!0;for(let r=1.5;r<14&&n;r+=1.5){let o=this.x+Math.sin(e+i)*r,a=this.z-Math.cos(e+i)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(n=!1)})}if(n)return _s(e+i)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),i=this.w;if(this.away=0,e<3||this.air)return t;let n=Math.atan2(this.vx,-this.vz),r=nn(e*1.7,9,30),o=t*.5,a=h=>{let c=n+h,u=Math.sin(c),p=-Math.cos(c),d=r;return i.eachTree(this.x+u*r/2,this.z+p*r/2,r/2+2,f=>{let v=i.tx[f]-this.x,m=i.tz[f]-this.z,g=v*u+m*p;g>0&&g<d&&Math.abs(v*p-m*u)<1.5&&(d=g)}),d},l=a(o);if(l<r){let h=-1e9;for(let c of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let u=a(c)-Math.abs(c-o)*r*.35;u>h&&(h=u,this.away=c)}h<=l?this.away=0:this.away=nn((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return nn(t+this.away,-1,1)}step(t,e=oo){let i=this.x,n=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=D_);let o=this.down>0?0:nn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&!this.rail&&(o=this.help(o||r.rails.length&&im(this))),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.sw=!1,this.yaw=this.clearWay(),this.rise=Mm,this.edge=this.lean=0,this.emit("up")))),this.rail?sm(this,t,o,e):(this.air?this.fly(t,o,e):this.ski(t,o,e),r.rails.length&&nm(this,i,n)),this.x=nn(this.x,12,se-12),this.z=nn(this.z,12,se-12),r.ropes&&this.hitRopes(i,n),this.hitTrees(this.down>0)}ski(t,e,i){let n=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));n.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),h=-Math.cos(this.yaw),c=-(l*r[0]+h*r[2])/r[1],u=Math.hypot(l,c,h);l/=u,c/=u,h/=u;let p=c*r[2]-h*r[1],d=h*r[0]-l*r[2],f=l*r[1]-c*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let m=this.vx*l+this.vy*c+this.vz*h,g=this.vx*p+this.vy*d+this.vz*f,y=Math.hypot(m,g),_=n.surface(this.x,this.z,0),b=n.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,i*((this.board?4.1:5)+2*b));let M=t.tuck&&!o,w=t.brake&&!o,x=Math.abs(this.edge),S=(this.board?13.2:15)*Math.cos(x*1.02)/(M?.62:1),A=0;if(!o){let Lt=y/S*Math.sign(this.edge)*ba(x/.25),at=(1.25+.35*b-.5*_)*ns/Math.max(y,2.5),xt=this.edge*(this.easy?3.2/(1+(y/11)**2):2.5/(1+(y/7)**2));if(A=nn(Lt+xt,-at-.5,at+.5),w&&y>.4){let mt=Math.atan2(this.vx,-this.vz);!this.brakeSide&&this.board&&!e&&Math.abs(_s(this.yaw-mt))<.3&&(this.brakeSide=this.sw?1:-1),this.brakeSide||(this.brakeSide=(e||_s(this.yaw-mt)||1)>0?1:-1),A=nn(_s(mt+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=_s(this.yaw+A*i)}let E=ns*r[1],C=this.load,N=-ns*c,R=-ns*d,U=o?.7:M?.2:.52,k=.5*vm*U*y/xm+(this.easy&&!o?Math.max(0,y-(M?17:11))*.045:0),O=(o?.45:.032+.012*(this.fresh||0)+.035*(1-b)+_*.4)*E*C;m+=(N-k*m)*i,g+=(R-k*g)*i,m-=Math.sign(m)*Math.min(Math.abs(m),O*i);let z=(o?.3:w?this.easy?.95:.62:(1.05+.5*b)*(.55+.45*ba(x*1.6)+.35*ba(1-y/4)))*E*Math.max(.15,C),q=Math.abs(g),T=Math.min(q,z*i);if(g-=Math.sign(g)*T,!o&&!w&&(m+=Math.sign(m)*T*.32*Math.min(1,Math.abs(m)/6)),this.slip=q,this.carve=Math.abs(A)*y/ns,o){let Lt=Math.hypot(m,g),at=Math.max(0,Math.min(Lt,y)-(3.5+1.1*y)*i),xt=Lt?at/Lt:0;m*=xt,g*=xt}if(this.vx=l*m+p*g,this.vy=c*m+d*g,this.vz=h*m+f*g,this.lean+=(nn(Math.atan2(A*y,ns),-1.05,1.05)-this.lean)*Math.min(1,i*9),this.rise>0){let Lt=Math.exp(-7*i);this.vx*=Lt,this.vy*=Lt,this.vz*=Lt}this.skating=!!M&&y<(this.board?3.6:4.2)&&N<1.2;let L=this.board?2.2:2.6;this.skating&&(this.vx+=l*L*i,this.vy+=c*L*i,this.vz+=h*L*i);let W=this.y,Y=W+this.leg;this.x+=this.vx*i,this.z+=this.vz*i;let nt=n.y(this.x,this.z),B=(nt-W)/i,j=t.jump&&!o;this.crouch=nn(this.crouch+(j?i*3.2:-i*7),0,1);let et=0;this.wasJump&&!j&&!o&&(et=1.7+2.5*this.jumpLoad),j&&(this.jumpLoad=this.crouch),this.wasJump=j;let Z=!o&&this.speed>4&&this.lastG-B>1.6&&this.lastG>this.vy-1,rt=this.lastG;this.lastG=Z?0:B;let pt=(o?.3:this.rise>0?.56+(bf-.56)*ba(1-this.rise/Mm):M?.68:bf)-(j?.28*this.crouch:0),_t=this.legV,ut=nn(95*(pt-this.leg)+15*(B-_t)+ns,0,62);_t+=(ut-ns)*i;let gt=Y+_t*i-nt;this.load+=(ut/ns-this.load)*.2,gt<ym&&!o&&(_t=Math.max(_t,B),gt=ym),o&&(gt=nn(gt,.25,.45),_t=B),this.leg=gt,this.legV=_t,this.y=nt,!o&&(Z||et||this.rise<=0&&gt>_m||ut<=0&&gt>pt+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=et||Z?Math.max(this.vy,Z?rt:B*.92)+(et||(j?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(_t,this.vy+3)),this.y=nt+.02,this.square=!1,this.jumped=!!et||Z&&!!j,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(gt,_m),(et||Z&&j)&&this.emit("pop"))}fly(t,e,i){let n=.5*vm*(t.tuck?.3:.55)*this.speed/xm;if(this.vx-=this.vx*n*i,this.vy-=(ns+this.vy*n)*i,this.vz-=this.vz*n*i,this.x+=this.vx*i,this.y+=this.vy*i,this.z+=this.vz*i,this.airT+=i,this.down<=0){let o=this.jumped?1:ba((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,i*(e?3.2:5));let a=nn(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,i*(a?4:6)),this.spin+=this.spinV*i,this.flip+=this.flipV*i,e?this.square=!1:this.square&&(this.spin*=1-Math.min(1,i*11)),this.yaw=_s(this.airYaw+this.spin),t.grab&&(this.grabT+=i)}else this.flip+=i*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*i*6,this.lean*=1-i*3,this.edge*=1-i*4,this.crouch=Math.max(0,this.crouch-i*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let i=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),n=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(_s(this.yaw-n)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(_s(this.flip)),h=this.airT,c=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let u=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),d=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(i>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",i);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",i);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&h>.35)this.crash("Landed sideways",i);else{let v=1-Math.max(0,i-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!a&&r>2&&(this.yaw=n),a&&r>1&&(this.yaw=_s(this.yaw+Math.PI),this.board&&(this.sw=!this.sw)),h>.3&&this.emit("land",{air:h,dist:c,hit:i,spin:u,flips:p,back:d,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let f=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];f<0&&(this.vx-=f*e[0],this.vy-=f*e[1],this.vz-=f*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let i=this.w.ropes.cross(t,e,this.x,this.z);if(!i)return;let n=this.speed;if(i.kind==="rope"&&n<5&&this.down<=0){this.emit("duck");return}this.x=t+i.nx*.06,this.z=e+i.nz*.06;let r=-(this.vx*i.nx+this.vz*i.nz);r>0&&(this.vx=(this.vx+i.nx*r*1.2)*.45,this.vz=(this.vz+i.nz*r*1.2)*.45),n>5&&r>2&&this.down<=0&&this.crash(i.kind==="rope"?"Caught the rope":"Hit the fence",n*.6)}hitTrees(t){let e=this.w;{let i=e.postHit(this.x,this.z),n=i||e.liftHit&&e.liftHit(this.x,this.z);if(n&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=n,h=l?(this.x-r)/l:1,c=l?(this.z-o)/l:0,u=-(this.vx*h+this.vz*c);this.x=r+h*(a+.02),this.z=o+c*(a+.02),u>0&&(this.vx=(this.vx+h*u*1.25)*.55,this.vz=(this.vz+c*u*1.25)*.55),u>3.5&&!t&&this.crash(i?"Hit the park sign":"Hit a lift tower",u)}}e.eachTree(this.x,this.z,1.2,i=>{let n=e.th[i],r=this.x-e.tx[i],o=this.z-e.tz[i],a=.32+n*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[i],e.tz[i])+n*.85)return;let h=l?r/l:1,c=l?o/l:0,u=-(this.vx*h+this.vz*c);this.x=e.tx[i]+h*(a+.24),this.z=e.tz[i]+c*(a+.24),u>0&&(this.vx=(this.vx+h*u*1.25)*.55,this.vz=(this.vz+c*u*1.25)*.55),u>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",u)});for(let i of e.housesNear(this.x,this.z)){let n=i.c||(i.c=[i.p.reduce((h,c)=>h+c[0],0)/i.p.length,i.p.reduce((h,c)=>h+c[1],0)/i.p.length]);if(Math.abs(this.x-n[0])>60||Math.abs(this.z-n[1])>60||this.y>i.y+i.h||!or(this.x,this.z,i.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-n[0],a=this.z-n[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function or(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++)e[n][1]>t!=e[r][1]>t&&s<(e[r][0]-e[n][0])*(t-e[n][1])/(e[r][1]-e[n][1])+e[n][0]&&(i=!i);return i}var bm="out vec4 o; in vec2 vUv;",k_="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",ar=(s,t,e,i,n,r={})=>{let o=new us(s,t,e,i,n);return Object.assign(o,{magFilter:si,minFilter:si,wrapS:fn,wrapT:fn},r),o.needsUpdate=!0,o},nc=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),sc=class{constructor(t,e,i,n,r){this.r=t,this.w=e,this.shared=i;let o={generateMipmaps:!0,minFilter:tn,anisotropy:8},a={magFilter:Ze,minFilter:Ze},l=ar(e.height,Re,Re,er,Wi,a),h=ar(nc(e.mask),Re,Re,vi,fi,o),c=ar(nc(e.light),Re,Re,vi,fi,o),u=e.photo,p=ar(nc(u.data),u.w,u.w,vi,fi,o),d=ar(e.rand,256,256,vi,fi,a);this.quadCam=new zs(-1,1,1,-1,0,1),this.quad=new he(new zn(2,2)),this.quad.frustumCulled=!1,this.qs=new Ls,this.qs.add(this.quad);let f=(M,w,x=vi)=>new Ci(M,M,{type:xn,format:x,depthBuffer:!1,generateMipmaps:!!w,minFilter:w?tn:si,magFilter:si,anisotropy:w?8:1}),v=f(Re,!0,Qn);this.pass(new ge({glslVersion:Te,uniforms:{tH:{value:l}},vertexShader:k_,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${bm}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Re-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let m=new On,g=[null,...e.jumps],y=M=>new _i(new Float32Array(g.flatMap(w=>w?M(w):[0,0,0,0])),4);m.setAttribute("position",new ee([0,0,0,1,0,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aJA",y(M=>[M.x,M.z,M.dx,M.dz])),m.setAttribute("aJB",y(M=>[M.h,M.up,M.flat,M.w])),m.instanceCount=g.length,this.plain=this.quad.geometry,this.patches=m,this.levels=[[n?1024:512,200,14],[n?2048:1024,1400,160]].map(([M,w,x])=>({rt:f(M,!0),n:M,size:w,step:x,c:new Nt(-1e6,0)})),this.dm=new ge({glslVersion:Te,uniforms:{tMask:{value:h},tRand:{value:d},uC:{value:new Nt},uS:{value:1},uE:{value:.1}},side:_e,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${lm} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${bm} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=new Uint8Array(Re*Re);for(let M=0;M<_.length;M++)_[M]=e.lane.data[M*4];e.lane=null;let b=this.uniforms={...i,tH:{value:l},tG:{value:v.texture},tMask:{value:h},tLight:{value:c},tPhoto:{value:p},tPaved:{value:ar(nc(e.paved.data),e.paved.w,e.paved.w,vi,fi,o)},tLane:{value:ar(_,Re,Re,er,fi,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new G},uD1:{value:new G}};this.mesh=this.build(n?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let i=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(i)}build(t){let e=[],i=[],n=t+3,r=h=>Math.min(1,Math.max(0,(h-1)/t));for(let h=0;h<n;h++)for(let c=0;c<n;c++)e.push(r(c),c===0||h===0||c===n-1||h===n-1?1:0,r(h));for(let h=0;h<n-1;h++)for(let c=0;c<n-1;c++){let u=h*n+c;i.push(u,u+n,u+1,u+1,u+n,u+n+1)}let o=new On;o.setAttribute("position",new ee(e,3)),o.setIndex(i),this.inst=new _i(new Float32Array(3*600),3).setUsage(Bn),o.setAttribute("aNode",this.inst);let a=new ge({glslVersion:Te,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Re-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${$e}${En} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/${se}.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
        vec2 g = texture(tG,uv).xy, a = (vP.xz-uD0.xy)/uD0.z, b = (vP.xz-uD1.xy)/uD1.z;
        float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        vec4 d0 = texture(tD0,a+.5), d1 = texture(tD1,b+.5); vec4 D = mix(d1*fb, d0, fa); g += D.yz;
        vec3 m = texture(tMask,uv).rgb, L = texture(tLight,uv).rgb;
        float px = length(fwidth(vP.xz));                                      // metres of snow in one pixel
        // corduroy: rounded ridges with narrow grooves, following the run; crumbled in places, skied smooth in others, and lost under new snow
        float fine = 1.-smoothstep(.02,.11,px), close = 1.-smoothstep(.006,.035,px), groove = 0., cover = 1.-.85*uWx.w, worn = 0.;
        float patchy = dist < 260. ? vn(vP.xz*.11)*.6+vn(vP.xz*.43+3.)*.4 : .5;
        if (m.b > .02 && dist < 90.) { worn = smoothstep(.46,.72,patchy)*.8; float ln = texture(tLane,uv).r*25.5; vec2 gl = vec2(dFdx(ln),dFdy(ln)); vec2 dx = dFdx(vP.xz), dy = dFdy(vP.xz); float det = dx.x*dy.y-dx.y*dy.x;
          vec2 dl = abs(det) > 1e-9 ? vec2(gl.x*dy.y-gl.y*dx.y, gl.y*dx.x-gl.x*dy.x)/det : vec2(0.); if (length(dl) < 1.6 && ln < 24.) { float w = ln+(vn(vP.xz*9.)-.5)*.014, k = w*6.2832/.16, on = fine*smoothstep(.3,.8,m.b)*cover*(1.-worn)*(.72+.28*vn(vP.xz*2.7)); float sl = cos(k)*(1.+.55*sin(k)); g += dl*sl*.19*on; groove = on*smoothstep(.25,1.,-sin(k));
            float seam = abs(fract(ln/5.2+.5)-.5)*5.2; g += dl*sign(fract(ln/5.2+.5)-.5)*-.30*(1.-smoothstep(.0,.16,seam))*(1.-smoothstep(.03,.25,px))*smoothstep(.3,.8,m.b)*cover; } }  // the low ridge where two passes of the groomer meet
        // everywhere else the wind has been at it: long ripples with a steep side, and lumps
        float fine2 = 1.-smoothstep(.05,.5,px), wild = 1.-m.b*.9; if (fine2 > 0.) { vec2 q = vP.xz*vec2(1.7,2.9); float e=.12; float n0=vn(q)+.5*vn(q*3.1); g += fine2*wild*.10*vec2(vn(q+vec2(e,0.))+.5*vn((q+vec2(e,0.))*3.1)-n0, vn(q+vec2(0.,e))+.5*vn((q+vec2(0.,e))*3.1)-n0)/e;
          vec2 wd = vec2(.94,.34); float al = dot(vP.xz,wd), ac = dot(vP.xz,vec2(-wd.y,wd.x)), wv = al*3.1+vn(vP.xz*.55)*5.+vn(vec2(ac*.9,al*.3))*2.4, rp = sin(wv); g += wd*(rp*.5+.5*sin(wv*2.+.9)*.5)*.14*wild*smoothstep(.42,.70,patchy)*fine2*(1.-.5*uWx.w)*(1.-smoothstep(.25,.6,m.g)); }
        // up close: the grains, and small crumbs lying about
        if (close > 0.) { vec2 q = vP.xz*34.; float e = .35, n0 = vn(q)+.6*vn(q*2.7+4.); g += close*.030*(1.+worn*.6)*vec2(vn(q+vec2(e,0.))+.6*vn((q+vec2(e,0.))*2.7+4.)-n0, vn(q+vec2(0.,e))+.6*vn((q+vec2(0.,e))*2.7+4.)-n0)/e;
          vec2 cq = vP.xz*7., ci = floor(cq); float ch = h12(ci+2.3); if (ch > .945) { vec2 cc = ci+.5+(vec2(h12(ci+5.),h12(ci+8.))-.5)*.6, cd = cq-cc; float cr = .10+.16*h12(ci+1.), cl = length(cd); if (cl < cr) g -= cd/cr*-.55*close*(1.-uWx.w)*smoothstep(cr,cr*.6,cl); } }
        vec3 Nn = normalize(vec3(-g.x,1.,-g.y));
        float steep = length(texture(tG,uv).xy);
        float rn = m.r > .01 || dist < 220. ? fbm(vP.xz*.35+vP.y*.2)*.65+vn(vP.xz*2.3+vP.y)*.35 : .5;
        float rock = smoothstep(.34,.50,m.r+(rn-.5)*.62*smoothstep(.02,.35,m.r)-.10*D.x-.07*uWx.w);
        float NL = dot(Nn,uSun), base = max(dot(normalize(vec3(-texture(tG,uv).x,1.,-texture(tG,uv).y)),uSun),0.);
        float tree = mix(dynShadow(vP+Nn*.01,.00006), L.g, shadowEdge(vP));
        float vis = smoothstep(.12,.88,L.r)*tree;
        float rut = clamp(.5+D.x*.9,0.,1.);                                    // the bottom of a rut sees less sky
        float sky = L.b*mix(1.,.62+.38*rut,smoothstep(.0,.3,m.g))*(.5+.5*Nn.y);
        // snow lets light in and passes it on: the sun bleeds past the edge of a bump, bluer the further it went; hollows glow blue
        vec3 wr = vec3(.07,.12,.22), wrap = max(vec3(0.),(NL+wr)/(1.+wr)); wrap = mix(wrap,vec3(pow(max(NL,0.),.85)),.35);
        vec3 alb = vec3(.935,.955,.98)*(.955+.045*rn)*(1.-.035*worn)*mix(1.,.985+.03*patchy,1.-smoothstep(120.,260.,dist));
        vec3 H2 = normalize(V+uSun); float gz = pow(1.-max(dot(Nn,V),0.),4.), hollow = (1.-rut)*smoothstep(.0,.3,m.g)+groove*.55;
        vec3 c = alb*(SUNC*vis*wrap*.565*(1.-.22*groove) + SKYC*sky*(.62+.18*gz)*mix(vec3(1.),vec3(.80,.93,1.06),hollow) + vec3(.20,.21,.23)*sky*max(0.,1.-Nn.y+.35));
        c += vec3(.10,.24,.42)*pow(max(dot(-V,uSun),0.),3.)*(1.-NL)*vis*.35;                          // looking towards the sun, the crests shine through
        float slick = worn*(1.-uWx.w)*m.b; c += SUNC*vis*(pow(max(dot(Nn,H2),0.),28.)*(.10+.16*slick) + pow(max(dot(reflect(-uSun,Nn),V),0.),6.)*(.05+.03*slick));
        // ice crystals catching the sun one at a time, always about a pixel or two across, a few of them coloured
        float gl = 1.-smoothstep(70.,130.,dist); if (gl > 0. && vis > .1) { float lv = max(log2(sqrt(length(dFdx(vP.xz))*length(dFdy(vP.xz)))*2.1*46.),0.), l0 = floor(lv); vec3 nn = normalize(vec3(-texture(tG,uv).x,1.,-texture(tG,uv).y)*.5+Nn*.5); vec3 sp = vec3(0.); for (int k = 0; k < 2; k++) { float L2 = l0+float(k), w = k == 0 ? 1.-fract(lv) : fract(lv); vec2 q = vP.xz*46./exp2(L2)+L2*17.; vec2 i = floor(q), f = fract(q)-.5; float r = h12(i), r2 = h12(i+7.1), r3 = h12(i+3.7); vec3 mn = normalize(vec3(r2-.5,.62,r3-.5)); float s = pow(max(dot(normalize(mn+nn*.35),H2),0.),420.); float dotty = 1.-smoothstep(.08,.33,length(f-(vec2(r2,r3)-.5)*.6)); vec3 hue = mix(vec3(1.),.55+.45*cos(6.2832*(r*7.+vec3(0.,.33,.67))),.30); sp += hue*s*dotty*step(.45,r)*w; } c += SUNC*sp*gl*(1.-smoothstep(3.2,4.6,lv))*vis*(7.+5.*uWx.w)*(1.-.7*worn)*(1.-rock); }
        if (rock > .003) { vec3 ph = pow(texture(tPhoto,uv).rgb,vec3(2.2)); float l = dot(ph,vec3(.33)); vec3 rc = mix(vec3(l),ph,.75)*1.15+.018; rc *= .45+.95*rn;
          float e = .25; vec2 q = vec2(vP.x+vP.z*.4,vP.y*1.3+vP.z*.6); vec2 rg = vec2(fbm(q*.9+vec2(e,0.))-fbm(q*.9),fbm(q*.9+vec2(0.,e))-fbm(q*.9))/e; vec3 rnl = normalize(vec3(-g.x-rg.x*1.5,1.-rg.y,-g.y-rg.y*1.3));
          c = mix(c, rc*(SUNC*vis*max(dot(rnl,uSun),0.)+SKYC*sky*.8), rock); }
        float pv = texture(tPaved,uv).r; if (pv > .01) c = mix(c, (vec3(.13,.135,.15)+.22*rn)*(SUNC*vis*max(base,.2)*.6+SKYC*sky*.7), smoothstep(.25,.7,pv+(rn-.5)*.5)*.85);
        // snow snaking over the ground when it blows
        if (uWx.z > .01 && dist < 160.) { vec2 w = vec2(dot(vP.xz,vec2(.94,.34)),dot(vP.xz,vec2(-.34,.94))); float bend = vn(w*.05)*5.; float sn = vn(vec2(w.x*.10-uTime*1.7,w.y*.75+bend))*.6+vn(vec2(w.x*.33-uTime*4.6,w.y*2.1+bend*2.))*.4; c = mix(c, vec3(.97,.98,1.)*(SUNC*.3+SKYC*.92), smoothstep(.50,.80,sn)*uWx.z*.75*(1.-smoothstep(60.,160.,dist))); }
        o = vec4(film(haze(c,vP)),1.); }`}),l=new he(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Re>>4,i=new Float32Array(e*e).fill(1e9),n=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Re;r++)for(let o=0;o<Re;o++){let a=(r>>4)*e+(o>>4),l=t[r*Re+o];l<i[a]&&(i[a]=l),l>n[a]&&(n[a]=l)}for(this.pyr=[{n:e,lo:i,hi:n}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let h=0;h<o;h++)for(let c=0;c<o;c++){let u=2*h*e+2*c;a[h*o+c]=Math.min(r.lo[u],r.lo[u+1],r.lo[u+e],r.lo[u+e+1]),l[h*o+c]=Math.max(r.hi[u],r.hi[u+1],r.hi[u+e],r.hi[u+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,i){this.levels.forEach((c,u)=>{if(Math.max(Math.abs(e.x-c.c.x),Math.abs(e.z-c.c.y))<c.step)return;let p=c.size/c.n*8;c.c.set(Math.round(e.x/p)*p,Math.round(e.z/p)*p),this.dm.uniforms.uC.value.copy(c.c),this.dm.uniforms.uS.value=c.size,this.dm.uniforms.uE.value=c.size/c.n,this.quad.geometry=this.patches,this.pass(this.dm,c.rt),this.quad.geometry=this.plain,this.uniforms["uD"+u].value.set(c.c.x,c.c.y,c.size)});let n=0,r=this.inst.array,o=new ji,a=(c,u,p)=>{let d=32<<c,f=this.pyr[c],v=p*f.n+u,m=u*d,g=p*d,y=f.lo[v]-4,_=f.hi[v]+4;if(o.min.set(m,y,g),o.max.set(m+d,_,g+d),!i.intersectsBox(o))return;let b=Math.hypot(Math.max(m-t.x,0,t.x-m-d),Math.max(y-t.y,0,t.y-_),Math.max(g-t.z,0,t.z-g-d));if(c&&b<d*1.7){for(let M=0;M<4;M++)a(c-1,2*u+(M&1),2*p+(M>>1));return}n<600&&(r[n*3]=m,r[n*3+1]=g,r[n*3+2]=d,n++)},l=this.pyr.length-1,h=this.pyr[l].n;for(let c=0;c<h;c++)for(let u=0;u<h;u++)a(l,u,c);this.mesh.geometry.instanceCount=n,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,i=this.w.far,n=e/2,r=new Float32Array(n*n*3),o=new Float32Array(n*n*3),a=[],l=(u,p)=>i[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,u))];for(let u=0;u<n;u++)for(let p=0;p<n;p++){let d=(u*n+p)*3,f=2*p,v=2*u;r[d]=t.x+(f+.5)*t.cell,r[d+1]=l(f,v),r[d+2]=t.z+(v+.5)*t.cell;let m=(l(f+1,v)-l(f-1,v))/80,g=(l(f,v+1)-l(f,v-1))/80,y=Math.hypot(m,1,g);o[d]=-m/y,o[d+1]=1/y,o[d+2]=-g/y}for(let u=0;u<n-1;u++)for(let p=0;p<n-1;p++){let d=u*n+p,f=r[d*3],v=r[d*3+2];f>90&&f<se-170&&v>90&&v<se-170||a.push(d,d+n,d+1,d+1,d+n,d+n+1)}let h=new Ie;h.setAttribute("position",new ni(r,3)),h.setAttribute("normal",new ni(o,3)),h.setIndex(a);let c=new he(h,new ge({glslVersion:Te,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${$e} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${se-8}.&&vP.z>8.&&vP.z<${se-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return c.frustumCulled=!1,c}};function Sm(s){let t=new he(new ta(1,48,24),new ge({glslVersion:Te,side:Ri,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${$e} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function F_(){let e=document.createElement("canvas");e.width=512,e.height=1024;let i=e.getContext("2d"),n=5,r=()=>(n=n*16807%2147483647)/2147483647,o=(u,p)=>{i.strokeStyle=p?"#6d6660":"#3a2c22",i.lineCap="round";for(let f=1022;f>24;f-=8)i.lineWidth=2+11*(f/1024),i.beginPath(),i.moveTo(u,f),i.lineTo(u,f-9),i.stroke();let d=p?34:74;for(let f=0;f<d;f++){let v=f/d,m=14+v*(1024*(p?.8:.93)),g=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let y=0;y<(p?2:7);y++){let _=y%2?1:-1,b=g*(y<2?1:.35+.6*r()),M=b*(p?.1:.34+.2*r()),w=m+(r()-.5)*12;if(p){i.lineWidth=2.2,i.strokeStyle="#77706a",i.beginPath(),i.moveTo(u,w),i.quadraticCurveTo(u+_*b*.5,w-4,u+_*b,w+M),i.stroke();continue}let x=Math.max(3,b/3.2|0);for(let S=0;S<=x;S++){let A=S/x,E=u+_*b*A,C=w+M*A*A,N=11*(1-A*.55)+3,R=18+30*r()*(.5+A*.5);i.strokeStyle=`rgb(${R*.72|0},${R*1.22|0},${R*.88|0})`,i.lineWidth=1.9;for(let U=0;U<3;U++)i.beginPath(),i.moveTo(E,C),i.lineTo(E+_*N*(.3+.5*r()),C+N*(r()*1.25-.15)),i.stroke()}if(r()<.3)for(let S=1;S<=x;S++){let A=S/x;r()<.45||(i.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,i.beginPath(),i.ellipse(u+_*b*A,w+M*A*A-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*A,0,7),i.fill())}}}};o(128,!1),o(384,!0);let a=i.getImageData(0,0,512,1024),l=a.data,h=new Uint8Array(l);for(let u=0;u<l.length;u+=4)if(!h[u+3]){let p=u/4%512;l[u]=p<256?38:110,l[u+1]=p<256?56:104,l[u+2]=p<256?48:98,l[u+3]=0}let c=new us(new Uint8Array(l.buffer),512,1024,vi,fi);return c.generateMipmaps=!0,c.minFilter=tn,c.magFilter=si,c.anisotropy=4,c.needsUpdate=!0,c}var wm=s=>`${$e}${s?En:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,rc=class{constructor(t,e,i,n){this.w=t,this.group=new Je,this.near=n?120:75,this.max=n?2600:1100;let r=this.u={...e,tTree:{value:F_()},uNear:{value:this.near},tLight:i},o=t.info.trees,a=this.ty=new Float32Array(o);for(let x=0;x<o;x++)a[x]=t.base(t.tx[x],t.tz[x])-.25;let l=new Ie;l.setAttribute("position",new ee([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let h=new ge({glslVersion:Te,side:_e,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${se}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:wm(!1)}),c=256,u=se/c,p=Array.from({length:u*u},()=>[]);for(let x=0;x<o;x++)p[Math.min(u-1,t.tz[x]/c|0)*u+Math.min(u-1,t.tx[x]/c|0)].push(x);let d=o>7e5;if(this.keep=n?[[2200,.5]]:d?[[2600,.25],[1100,.5]]:[[1500,.5]],this.thin=d||!n&&o>3e5,this.thin)for(let x of p)x.sort((S,A)=>(Math.imul(S,2654435761)>>>0)-(Math.imul(A,2654435761)>>>0));for(let x of p){if(!x.length)continue;let S=new Float32Array(x.length*4),A=new Float32Array(x.length),E=new ji;x.forEach((R,U)=>{S.set([t.tx[R],a[R],t.tz[R],t.th[R]],U*4),A[U]=t.tdead[R],E.expandByPoint(new G(t.tx[R],a[R],t.tz[R])),E.expandByPoint(new G(t.tx[R],a[R]+t.th[R],t.tz[R]))});let C=new On;C.index=l.index,C.setAttribute("position",l.attributes.position),C.setAttribute("aT",new _i(S,4)),C.setAttribute("aK",new _i(A,1)),C.instanceCount=x.length,C.boundingSphere=E.getBoundingSphere(new dn),C.boundingSphere.radius+=6;let N=new he(C,h);this.group.add(N),(this.cards||=[]).push(N)}let f=[],v=[],m=[],g=[],y=(x,S,A)=>(f.push(...x),v.push(...S),m.push(...A),f.length/3-1);for(let x=0;x<4;x++){let S=x*Math.PI/4,A=Math.cos(S),E=Math.sin(S),C=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([N,R])=>y([N*A,R,N*E],[(N*.98+.5)*.5,1-R],[N*A*1.8,.5,N*E*1.8]));g.push(C[0],C[1],C[2],C[0],C[2],C[3])}let _=9,b=()=>(_=_*16807%2147483647)/2147483647;for(let x=0;x<64;x++){let S=Math.pow((x+.5)/64,.8),A=x*2.39996,E=.93-.84*S,C=(.06+.44*Math.pow(S,.75))*(.8+.4*b()),N=C*.38,R=.075+.1*S,U=Math.cos(A),k=Math.sin(A),O=.3+.6*b(),z=(L,W,Y)=>[U*L-k*W,E-Y,k*L+U*W],q=[U*.7,.75,k*.7],T=[y(z(0,-R*.4,0),[.25,O-.05],q),y(z(0,R*.4,0),[.25,O+.05],q),y(z(C*.6,R*.6,N*.4),[.25+.13,O+.05],q),y(z(C*.6,-R*.6,N*.4),[.25+.13,O-.05],q),y(z(C,R*.35,N),[.25+.205,O+.05],q),y(z(C,-R*.35,N),[.25+.205,O-.05],q)];g.push(T[0],T[1],T[2],T[0],T[2],T[3],T[3],T[2],T[4],T[3],T[4],T[5])}for(let x=0;x<=6;x++){let S=x/6*Math.PI*2,A=Math.cos(S),E=Math.sin(S);if(y([A*.035,-.03,E*.035],[.25,.97],[A,.1,E]),y([A*.012,.7,E*.012],[.25,.97],[A,.1,E]),x){let C=f.length/3-4;g.push(C,C+1,C+3,C,C+3,C+2)}}let M=new On;M.setAttribute("position",new ee(f,3)),M.setAttribute("uv",new ee(v,2)),M.setAttribute("normal",new ee(m,3)),M.setIndex(g),this.a=new _i(new Float32Array(this.max*4),4).setUsage(Bn),this.k=new _i(new Float32Array(this.max),1).setUsage(Bn),M.setAttribute("aT",this.a),M.setAttribute("aK",this.k),M.instanceCount=0;let w=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${se}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new he(M,new ge({glslVersion:Te,side:_e,uniforms:r,vertexShader:w+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:wm(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new he(M,new ge({glslVersion:Te,side:_e,uniforms:{...r,uTime:e.uTime},vertexShader:w+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count,h=Math.hypot(a.center.x-t.x,a.center.z-t.z),c=this.keep.find(u=>h>u[0]);o.instanceCount=c?Math.ceil(l*c[1]):l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,i=this.near+9,n=[];e.eachTree(t.x,t.z,i,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<i*i&&n.push([o,r])}),n.length>this.max?(n.sort((r,o)=>r[0]-o[0]),n.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(n.at(-1)[0])-9)):this.u.uNear.value=this.near,n.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=n.length}};var Sf=(s,t)=>(s>>4)*1024+(t>>4);function Am(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},i=(f,v)=>f>6&&v>6&&f<se-6&&v<se-6,n=(f,v,m,g)=>m.some(y=>y.some((_,b)=>b&&U_(f,v,y[b-1],_)<g*g)),r=t.lifts.map(f=>f.line),o=t.buildings.map(f=>[...f.p,f.p[0]]),a=(f,v,m)=>{let g={a:f,b:v,kind:m},y=Math.ceil(Math.hypot(v[0]-f[0],v[1]-f[1])/6);for(let _=0;_<=y;_++){let b=Sf(f[0]+(v[0]-f[0])*_/y,f[1]+(v[1]-f[1])*_/y),M=e.grid.get(b);M||e.grid.set(b,M=[]),M.includes(g)||M.push(g)}return g},l=(f,v)=>{let m=[];for(let g=1;g<f.length;g++){let y=f[g-1],_=f[g],b=Math.max(1,Math.round(Math.hypot(_[0]-y[0],_[1]-y[1])/v));for(let M=g>1?1:0;M<=b;M++)m.push([y[0]+(_[0]-y[0])*M/b,y[1]+(_[1]-y[1])*M/b])}return m},h=(f,v)=>t.runs.some(m=>m.line.some((g,y)=>{if(!y)return!1;let _=m.line[y-1],b=g[0]-_[0],M=g[1]-_[1],w=v[0]-f[0],x=v[1]-f[1],S=b*x-M*w;if(!S)return!1;let A=((f[0]-_[0])*x-(f[1]-_[1])*w)/S,E=((f[0]-_[0])*M-(f[1]-_[1])*b)/S;return A>=0&&A<=1&&E>-.35&&E<1.35})),c=(f,v,m)=>{let g=null,y=0;for(let[_,b]of l(f,8)){if(g&&Math.hypot(_-g[0],b-g[2])<.05)continue;let M=Math.hypot(...s.slope(_,b,3));if(!i(_,b)||M>1.35||n(_,b,o,5)||n(_,b,r,7)||v&&n(_,b,t.roads,12)){g=null;continue}let x=s.y(_,b),S=[_,x,b];if(e.poles.push(S),g&&!h([g[0],g[2]],[_,b])&&(e.spans.push([g,S]),a([g[0],g[2]],[_,b],"rope"),e.m+=Math.hypot(_-g[0],b-g[2]),v&&++y%8===4)){let A=_-g[0],E=b-g[2],C=Math.hypot(A,E),N=(_+g[0])/2,R=(b+g[2])/2,U=-E/C,k=A/C;m(N+U*3,R+k*3)||(U=-U,k=-k),e.signs.push([N,(x+g[1])/2,R,Math.atan2(U,k)])}g=S}},u=t.boundary,p=[...u,u[0]],d=(f,v)=>{let m=!1;for(let g=0,y=u.length-1;g<u.length;y=g++)u[g][1]>v!=u[y][1]>v&&f<(u[y][0]-u[g][0])*(v-u[g][1])/(u[y][1]-u[g][1])+u[g][0]&&(m=!m);return m};e.inside=d,c(p,!0,d);for(let f of t.ropes)c(f,!1);for(let f of t.gates)e.gates.push(f.map(([v,m])=>[v,s.y(v,m),m]));for(let f of t.fences){let v=null;for(let[m,g]of l(f,2.4)){if(!i(m,g)){v=null;continue}let y=[m,s.y(m,g),g];e.posts.push(y),v&&!h([v[0],v[2]],[m,g])&&(e.rails.push([v,y]),a([v[0],v[2]],[m,g],"fence")),v=y}}return e.cross=(f,v,m,g)=>{for(let y of new Set([Sf(f,v),Sf(m,g)]))for(let _ of e.grid.get(y)||[]){let{a:b,b:M}=_,w=m-f,x=g-v,S=M[0]-b[0],A=M[1]-b[1],E=w*A-x*S;if(Math.abs(E)<1e-9)continue;let C=((b[0]-f)*A-(b[1]-v)*S)/E,N=((b[0]-f)*x-(b[1]-v)*w)/E;if(C>=0&&C<=1&&N>=0&&N<=1){let R=Math.hypot(S,A),U=-A/R,k=S/R;return U*w+k*x>0&&(U=-U,k=-k),{kind:_.kind,nx:U,nz:k}}}return null},e}function U_(s,t,e,i){let n=i[0]-e[0],r=i[1]-e[1],o=Math.min(1,Math.max(0,((s-e[0])*n+(t-e[1])*r)/(n*n+r*r||1)));return(s-e[0]-n*o)**2+(t-e[1]-r*o)**2}var Tm=1.12;function Em(s,t,e){let i=s.ropes,n=new Je,r=qi(t,e),o=(M,w)=>{let x=new Qi(M,r,Math.max(1,w.length));return x.count=w.length,w.forEach((S,A)=>x.setMatrixAt(A,S)),x.frustumCulled=!1,n.add(x),x},a=He([[Ee(.017,.021,2.1,6),"#c9a767",bt(0,.55,0)],[Ee(.024,.024,.22,6),"#e4561b",bt(0,1.5,0)],...[.2,.6,1].map(M=>[Ee(.024,.024,.02,6),"#8f7340",bt(0,M,0)])]),l=o(a,i.poles.map((M,w)=>bt(M[0],M[1],M[2],Math.sin(w*12.9)*.06,w,Math.sin(w*7.7)*.06))),h=(M,w,x,S,A=5)=>Array.from({length:A+1},(E,C)=>{let N=C/A;return[M[0]+(w[0]-M[0])*N,M[1]+(w[1]-M[1])*N+x-4*N*(1-N)*S,M[2]+(w[2]-M[2])*N]});n.add(Mf(i.spans.map(([M,w],x)=>h(M,w,Tm,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let c=[],u=[];i.spans.forEach(([M,w],x)=>{let S=Math.max(2,Math.round(Math.hypot(M[0]-w[0],M[2]-w[2])/1.6)),A=.16+x*7%5*.025,E=Math.hypot(w[0]-M[0],w[2]-M[2])||1,C=(w[0]-M[0])/E*.05,N=(w[2]-M[2])/E*.05;for(let R=0;R<S;R++){let U=(R+.5)/S,k=M[0]+(w[0]-M[0])*U,O=M[1]+(w[1]-M[1])*U+Tm-4*U*(1-U)*A,z=M[2]+(w[2]-M[2])*U,q=.26+R*3%4*.03;for(let[T,L]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])c.push(k+C*T,O-q*L,z+N*T),u.push(L,x*3.7+R*1.3)}});let p=new Ie;p.setAttribute("position",new ee(c,3)),p.setAttribute("uv",new ee(u,2));let d=new he(p,new ge({glslVersion:Te,side:_e,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${$e} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));d.frustumCulled=!1,n.add(d);let f=i.signs.map(([M,w,x,S])=>["SKI AREA|BOUNDARY",M+Math.sin(S)*.05,w+1.02,x+Math.cos(S)*.05,S,1.5]),v=[];for(let[M,w]of i.gates){let x=[(M[0]+w[0])/2,(M[1]+w[1])/2,(M[2]+w[2])/2],S=Math.hypot(w[0]-M[0],w[2]-M[2]),A=Math.atan2(-(w[2]-M[2]),w[0]-M[0]);for(let E of[M,w])v.push([Ee(.07,.07,3.4,10),"#5b4630",bt(E[0],E[1]+1.3,E[2])]);v.push([st(S+.3,.12,.1),"#5b4630",bt(x[0],x[1]+2.95,x[2],0,A)]);for(let E of[0,Math.PI])f.push(["OPEN|ACCESS GATE",x[0]+Math.sin(A+E)*.08,x[1]+2.55,x[2]+Math.cos(A+E)*.08,A+E,Math.min(2.6,S*.8)])}if(v.length){let M=new he(He(v),r);M.frustumCulled=!1,n.add(M),n.solid2=M}f.length&&n.add(rr(f,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let m=He([[st(.11,1.7,.11),"#6d5a45",bt(0,.45,0)]]),g=o(m,i.posts.map((M,w)=>bt(M[0],M[1],M[2],0,w*.3,Math.sin(w*5.1)*.03))),y=He([.42,.8,1.16].map(M=>[st(1,.14,.035),"#8a7459",bt(0,M,0)])),_=i.rails.map(([M,w])=>{let x=new G(w[0]-M[0],w[1]-M[1],w[2]-M[2]),S=x.length(),A=Math.atan2(-x.z,x.x);return bt((M[0]+w[0])/2,(M[1]+w[1])/2,(M[2]+w[2])/2,0,A,Math.asin(x.y/S)).scale(new G(S+.1,1,1))}),b=o(y,_);return n.solid=[l,g,b,...n.solid2?[n.solid2]:[]],n}var wf=.158,oc=1.9,ac=.95,lr=(s=0,t=0,e=0)=>new G(s,t,e),Pm=(s,t,e)=>Math.min(e,Math.max(t,s)),ao=(s,t,e)=>(e=Pm((e-s)/(t-s),0,1),e*e*e*(e*(6*e-15)+10)),Cm="out vec3 vP, vN; out vec2 vU; void main(){ vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(modelMatrix)*normal); vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",Sa=(s,t,e)=>{let i=new Hi,n=s/2,r=t/2;return i.moveTo(-n+e,-r),i.lineTo(n-e,-r),i.absarc(n-e,-r+e,e,-Math.PI/2,0),i.lineTo(n,r-e),i.absarc(n-e,r-e,e,0,Math.PI/2),i.lineTo(-n+e,r),i.absarc(-n+e,r-e,e,Math.PI/2,Math.PI),i.lineTo(-n,-r+e),i.absarc(-n+e,-r+e,e,Math.PI,Math.PI*1.5),i},lo=class{constructor(t,e,i){this.shared=t,this.root=new Je,this.root.matrixAutoUpdate=!1,this.mat=(n,r)=>new ge({glslVersion:Te,uniforms:{...t,uC:{value:new G(...n)},uM:{value:r}},vertexShader:Cm,fragmentShader:$e+"in vec3 vP, vN; uniform vec3 uC; uniform float uM; out vec4 o; void main(){ vec3 n = normalize(vN), v = normalize(uEye - vP), h = normalize(v + uSun); vec3 c = uC*(SUNC*max(dot(n,uSun),0.)*.8 + SKYC*(.55+.45*n.y)) + skyBase(reflect(-v,n))*uM*(.35+.65*pow(1.-max(dot(n,v),0.),3.)) + SUNC*pow(max(dot(n,h),0.),90.)*uM; o = vec4(film(c),1.); }"}),this.glass=new ge({glslVersion:Te,uniforms:{...t,tMap:{value:i||null},uOn:{value:1},uHas:{value:i?1:0}},vertexShader:Cm,fragmentShader:$e+"in vec3 vP, vN; in vec2 vU; uniform sampler2D tMap; uniform float uOn, uHas; out vec4 o; void main(){ vec3 n = normalize(vN), v = normalize(uEye - vP); float f = pow(1.-max(dot(n,v),0.),4.); vec3 s = uHas > .5 ? texture(tMap,vU).rgb : mix(vec3(.10,.30,.70),vec3(.75,.87,1.),vU.y); o = vec4(mix(s*uOn, film(skyBase(reflect(-v,n))), clamp(.03+f*.8,0.,.8)*(1.-uOn*.55)), 1.); }"}),this.shape(.49)}shape(t){if(this.aspect===t)return;this.aspect=t;for(let f of[...this.root.children])f.geometry.dispose(),this.root.remove(f);let e=wf,i=e*t,n=.0125,r=this.mats||=[this.mat([.03,.035,.045],.5),this.mat([.55,.58,.64],.9),this.mat([.01,.01,.014],1)],o=(f,v,m,g=0,y=0)=>{let _=new he(f,v);return _.position.set(g,y,m),_.frustumCulled=!1,_.updateMatrix(),this.root.add(_),_};o(new ms(Sa(i-.002,e-.002,n-.001),{depth:.006,bevelThickness:.001,bevelSize:.001,bevelSegments:3,curveSegments:8}),r[1],-.0075),o(new An(Sa(i-.0012,e-.0012,n),10),r[2],55e-5);let a=.0032,l=new An(Sa(i-a*2,e-a*2,n-a),10),h=l.attributes.position,c=l.attributes.uv;for(let f=0;f<h.count;f++)c.setXY(f,h.getX(f)/(i-a*2)+.5,h.getY(f)/(e-a*2)+.5);o(l,this.glass,8e-4);let u=o(new An(Sa(i-.003,e-.003,n),10),r[0],-.0087);u.rotation.y=Math.PI,u.updateMatrix();let p=Math.min(i,e)/2-.021,d=e/2-.021;o(new ms(Sa(.034,.034,.008),{depth:.0012,bevelEnabled:!1}),r[0],-.0102,p,d);for(let[f,v]of[[-.008,.008],[-.008,-.008],[.008,0]]){let m=o(new ps(.0062,.0062,.0014,20),r[2],-.0112,p+f,d+v);m.rotation.x=Math.PI/2,m.updateMatrix()}}},Rm=new ve,z_=new jt,O_=lr(1,1,1);function Tf(s,t,e,i,n,r){let o=n?ao(0,.19,s)*(1-ao(.23,.4,s)):0,a=ao(n?.22:.06,.4,s),l=ao(.49,.84,s),h=Math.sin(Math.PI*Pm((s-.39)/.11,0,1)),c=t(.17,1.045-.035*h,-.155),u=t(.3,1.16,-.47),p=t(.045,1.355,-.43),d=1-l,f=lr().addScaledVector(c,d*d).addScaledVector(u,2*d*l).addScaledVector(p,l*l),v=lr().subVectors(i,p).normalize(),m=lr(0,1,0).applyQuaternion(e),g=lr().crossVectors(m,v).normalize();m.crossVectors(v,g);let y=new ve().setFromRotationMatrix(z_.makeBasis(g,m,v)),_=e.clone().multiply(Rm.setFromEuler(new Ve(.15,.25,.1))),b=_.slerp(y,ao(.52,.86,s));b.multiply(Rm.setFromAxisAngle(lr(0,1,0),Math.sin(Math.PI*l)*.9));let M=lr(.006,r?-.08:-.092,r?-.03:-.022).applyQuaternion(b).add(f);return{pass:o,pocket:a,up:l,pos:f,q:b,glove:M,shown:s>.455,look:ao(.42,.75,s),m:new jt().compose(f,b,O_)}}var B_=Math.PI*2,Ef=(s,t,e)=>Math.min(e,Math.max(t,s)),Xi=(s,t,e)=>s+(t-s)*e,wa=s=>(s=Ef(s,0,1),s*s*(3-2*s)),V_=.105,G_=-.17,Im=1.7,Lm=3.7,H_=s=>.72+.3*Math.abs(s),Cf=(s,t=0)=>Math.max(Math.abs(s)/H_(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),Af=(s,t)=>{let e=t>0?V_:G_;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function Nm(s,t,e=0){let i=Math.abs(Cf(t,e)),n=wa((Math.abs(t)-2)/1.4),r=Xi(.61,.37,n),o=i?r*Math.abs(t)/i/2:0,a=Ef(o/.3,0,1),l=.3*a*(1-n*.75),h=-Xi(.56,.74,n)*a;if(s-=Math.floor(s),s<r){let _=s/r,b=_<.16?l*(1-wa(_/.16)):_>.55?h*wa((_-.55)/.45)**1.3:0;return[...Af(Xi(-o,o,_),b),b]}let c=(s-r)/(1-r),u=Af(o,h),p=Af(-o,l),d=i?(1-r)/i*Math.abs(t):0,f=2*c**3-3*c*c+1,v=c**3-2*c*c+c,m=-2*c**3+3*c*c,g=c**3-c*c,y=Xi(.055+.035*a,.23,n)*Math.sin(Math.PI*c**Xi(.8,.62,n));return[f*u[0]+m*p[0]+y,f*u[1]+m*p[1]+(v+g)*d*.8,c<.72?Xi(h,l,wa(c/.72))-n*.45*Math.sin(Math.PI*Ef(c/.7,0,1)):l]}function Dm(s,t,e=0){let i=wa((Math.abs(t)-2)/1.4),n=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(B_*o*(s-a));return{run:i,drop:Xi(.018*n,.072,i),bob:Xi(.018*n*r(2,.3),-.042*r(2,.185),i),sway:-Xi(.03,.012,i)*n*r(1,.3),yaw:-Xi(.13,.16,i)*n*r(1,.02),tilt:-Xi(.05,.06,i)*n*r(1,.3),chest:Xi(.15,.24,i)*n*r(1,.04),pitch:-Xi(.05+.02*n,.23,i)-.018*n*r(2,.1),swing:[-1,1].map(o=>o*Xi(.46*n,.78,i)*r(1,.03)),bend:[-1,1].map(o=>Xi(.3+.26*n*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),i))}}var zi=(s=0,t=0,e=0)=>new G(s,t,e),ho=zi(),Ai=1/120;var km=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],hr=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],Fm=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&zi(...s)),q_=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],X_=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],Y_=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],lc=class{constructor(t,e,i,n,r=1,o=null,a=Math.random){this.w=n,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(d=>d.clone()),this.q=this.p.map(d=>d.clone());let l=zi(e.vx,e.vy,e.vz),h=l.length(),c=zi(-e.vz,0,e.vx);c.lengthSq()<.01&&c.set(1,0,0),c.normalize();let u=c.multiplyScalar(-Math.min(3,.8+i*.1+h*.05)).add(zi((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((d,f)=>{let v=zi().crossVectors(u,ho.copy(d).sub(p)).add(l);f>4&&f<9&&v.add(zi(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[f].addScaledVector(v,-Ai)}),this.off=i>8||h>13,this.skis=[0,1].map(d=>{let f=o[d],v=zi(0,.02,-.8).applyMatrix4(f),m=zi(0,.02,.9).applyMatrix4(f),g=zi(0,1,0).transformDirection(f),y=()=>(a()-.5)*2,_=l.clone().multiplyScalar(.75+a()*.35).add(zi(y()*.4,.3+a()*.5,y()*.4)),b=zi(y()*.7,y()*.7,y()*.7);return{p:[v,m],q:[v,m].map((M,w)=>M.clone().addScaledVector(_.clone().addScaledVector(b,w?1:-1),-Ai)),up:g,len:v.distanceTo(m),at:this.off?.03+d*.16+a()*.12:1e9}}),this.tips=[0,1].map(d=>{let f=this.p[7+d].clone().add(zi(0,-.7,.6));return{p:f,q:f.clone().addScaledVector(l,-Ai)}})}tie(){this.tied=!0,this.off=!1;for(let t of this.skis)t.at=1e9}ground(t,e,i,n){let r=this.w.y(t.x,t.z);if(t.y-i>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+i-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,h=t.y-e.y,c=t.z-e.z,u=l*o[0]+h*o[1]+c*o[2];l-=u*o[0],h-=u*o[1],c-=u*o[2];let p=Math.hypot(l,h,c),d=p?Math.min(1,n*Math.max(a,9.8*Ai*Ai)*1.3/p):0;return e.x+=l*d+o[0]*u*.85,e.y+=h*d+o[1]*u*.85,e.z+=c*d+o[2]*u*.85,!0}stick(t,e,i,n,r=1,o=1){let a=ho.subVectors(e,t),l=a.length()||1e-6,h=(l-i)/l*n,c=r+o;t.addScaledVector(a,h*r/c),e.addScaledVector(a,-h*o/c)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=Ai;)this.acc-=Ai,this.sub()}sub(){let{p:t,q:e,s:i,w:n}=this,r=this.k;this.t+=Ai;let o=9.81*Ai*Ai,a=0,l=zi(),h=zi();t.forEach((f,v)=>{a+=hr[v],l.addScaledVector(f,hr[v]),h.addScaledVector(ho.subVectors(f,e[v]),hr[v])}),l.divideScalar(a),h.divideScalar(a);let c=(i.vx*Ai-h.x)*10*Ai+(i.x-l.x)*30*Ai*Ai,u=(i.vz*Ai-h.z)*10*Ai+(i.z-l.z)*30*Ai*Ai,p=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((f,v)=>{let m=e[v],g=f.x,y=f.y,_=f.z,b=g-m.x,M=y-m.y,w=_-m.z;f.x+=h.x+(b-h.x)*(.997-p)+c,f.y+=h.y+(M-h.y)*(.997-p)-o,f.z+=h.z+(w-h.z)*(.997-p)+u,m.set(g,y,_)});let d=[];n.eachTree(l.x,l.z,2.2,f=>{d.push([n.tx[f],n.tz[f],.16+n.th[f]*.012])});for(let f=0;f<7;f++){if(f<6)for(let[m,g,y]of d){let _=l.x-m,b=l.z-g,M=Math.hypot(_,b)||1;t.forEach((w,x)=>{let S=w.x-m,A=w.z-g,E=Math.hypot(S,A),C=y+km[x];E<C&&(w.x+=_/M*(C-E),w.z+=b/M*(C-E))})}for(let[m,g,y]of q_)this.stick(t[m],t[g],Fm[m].distanceTo(Fm[g])*r,y,1/hr[m],1/hr[g]);for(let[m,g,y]of X_)this.stick(t[m],t[g],y*r,1,1/hr[m],1/hr[g]);this.tied&&this.stick(t[13],t[14],.52*r,1);for(let[m,g,y]of Y_)t[m].distanceTo(t[g])<y*r&&this.stick(t[m],t[g],y*r,.5);let v=this.front(9,10);for(let[m,g,y,_]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let b=ho.copy(t[g]).sub(t[m]).dot(v)-t[y].clone().sub(t[m]).dot(v)*.5;if(b*_<.015){let M=(.015*_-b)*.4;t[g].addScaledVector(v,M),t[m].addScaledVector(v,-M*.3),t[y].addScaledVector(v,-M*.3)}}t.forEach((m,g)=>this.ground(m,e[g],km[g]*r,f?0:g>6&&g<9?.5:.75))}for(let f of this.skis)if(!(this.t<f.at)){f.p.forEach((v,m)=>{let g=f.q[m],y=v.x,_=v.y,b=v.z;v.x+=(y-g.x)*.998,v.y+=(_-g.y)*.998-o,v.z+=(b-g.z)*.998,g.set(y,_,b)});for(let v=0;v<3;v++){this.stick(f.p[0],f.p[1],f.len,1);let m=0;if(f.p.forEach((g,y)=>{m+=this.ground(g,f.q[y],.015,v?0:.7)}),m&&!v){let g=n.normal(f.p[0].x,f.p[0].z,.5);f.up.lerp(ho.set(...g),.05*m).normalize()}}}this.tips.forEach((f,v)=>{let m=f.p.x,g=f.p.y,y=f.p.z;f.p.x+=(m-f.q.x)*.996,f.p.y+=(g-f.q.y)*.996-o,f.p.z+=(y-f.q.z)*.996,f.q.set(m,g,y);for(let _=0;_<2;_++)this.stick(t[7+v],f.p,1*r,1,.1,1),this.ground(f.p,f.q,.01,_?0:.3)})}front(t,e){let i=ho.subVectors(this.p[e],this.p[t]).clone();return zi().subVectors(this.p[1],this.p[0]).cross(i).normalize()}};var Mt=(s=0,t=0,e=0)=>new G(s,t,e),Yi=(s,t,e)=>Math.min(e,Math.max(t,s)),yi=(s,t,e)=>{let i=Yi(.5+.5*(t-s)/e,0,1);return t+(s-t)*i-e*i*(1-i)},fo=Math.hypot,Oi=(s,t,e,i,n,r,o)=>{let a=n[0]-i[0],l=n[1]-i[1],h=n[2]-i[2],c=Yi(((s-i[0])*a+(t-i[1])*l+(e-i[2])*h)/(a*a+l*l+h*h),0,1);return fo(s-i[0]-a*c,t-i[1]-l*c,e-i[2]-h*c)-r-(o-r)*c},sn=(s,t,e,i,n)=>(fo((s-i[0])/n[0],(t-i[1])/n[1],(e-i[2])/n[2])-1)*Math.min(...n),Ta=(s,t,e,i,n,r)=>{let o=Math.abs(s-i[0])-n[0]+r,a=Math.abs(t-i[1])-n[1]+r,l=Math.abs(e-i[2])-n[2]+r;return fo(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function hc(s,t,e,i){let n=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/i)+1),[r,o,a]=n,l=new Float32Array(r*o*a),h=new Int32Array(r*o*a).fill(-1),c=[],u=[],p=[],d=(v,m,g)=>v+r*(m+o*g);for(let v=0;v<a;v++)for(let m=0;m<o;m++)for(let g=0;g<r;g++)l[d(g,m,v)]=s(t[0]+g*i,t[1]+m*i,t[2]+v*i);for(let v=0;v<a-1;v++)for(let m=0;m<o-1;m++)for(let g=0;g<r-1;g++){let y=0,_=0,b=0,M=0,w=0,x=d(g,m,v);for(let R=0;R<8;R++)l[d(g+(R&1),m+(R>>1&1),v+(R>>2))]<0&&(y|=1<<R);if(!y||y===255)continue;for(let R=0;R<8;R++)for(let U=1;U<8;U<<=1){let k=R|U;if(k===R||!((y>>R^y>>k)&1))continue;let O=l[d(g+(R&1),m+(R>>1&1),v+(R>>2))],z=l[d(g+(k&1),m+(k>>1&1),v+(k>>2))],q=O/(O-z);_+=(R&1)+(U===1?q:0),b+=(R>>1&1)+(U===2?q:0),M+=(R>>2)+(U===4?q:0),w++}_=t[0]+(g+_/w)*i,b=t[1]+(m+b/w)*i,M=t[2]+(v+M/w)*i;let S=i*.7,A=s(_+S,b,M)-s(_-S,b,M),E=s(_,b+S,M)-s(_,b-S,M),C=s(_,b,M+S)-s(_,b,M-S),N=fo(A,E,C)||1;h[x]=c.length/3,c.push(_,b,M),u.push(A/N,E/N,C/N)}let f=[1,r,r*o];for(let v=1;v<a-1;v++)for(let m=1;m<o-1;m++)for(let g=1;g<r-1;g++){let y=d(g,m,v);for(let _=0;_<3;_++){let b=l[y]<0,M=l[y+f[_]]<0;if(b===M)continue;let w=f[(_+1)%3],x=f[(_+2)%3],S=[h[y],h[y-w],h[y-w-x],h[y-x]];S.some(A=>A<0)||(b?p.push(S[0],S[1],S[2],S[0],S[2],S[3]):p.push(S[0],S[2],S[1],S[0],S[3],S[2]))}}return{P:c,Q:u,I:p}}var Ms=.095,Um=.41,zm=.4063,cr=.29,uo=.265,$i=[.5,-.866,0],rn=[.185,1.43,0],yn=[rn[0]+cr*$i[0],rn[1]+cr*$i[1],0],Pf=[yn[0]+uo*$i[0],yn[1]+uo*$i[1],0],ur=[0,.115,.03],Yt={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},If=17,Ii=(s,t)=>[s[0]*t,s[1],s[2]],Pi={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11,board:12,binding:13};function $_(s,t,e,i=.012){let n=e/.76,r=Math.abs(s),o=sn(s,t,e,[0,.955,.008],[.172,.135,.135]);o=yi(o,Oi(s,t,n,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=yi(o,Oi(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=yi(o,Oi(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=yi(o,sn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=yi(o,sn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*Yi((t-.845)/.008,0,1));let a=Oi(r,t,e,[Ms,.93,0],[.098,.52,-.006],.103,.074);a=yi(a,Oi(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=yi(a,Oi(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=yi(o,a,.045);let l=Oi(r,t,e,rn,yn,.076,.062);return l=yi(l,Oi(r,t,e,yn,[yn[0]+.235*$i[0],yn[1]+.235*$i[1],0],.062,.05),.025),o=yi(o,l,.035),t<.8?Math.max(o,i*Yi((.8-t)/.06,0,1)-r):o}var Z_=(s,t,e,i)=>{let n=Ta(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)n=yi(n,Oi(s,t,e,[i*-.004,-.036-r*.021,-.036],[i*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return n=yi(n,Oi(s,t,e,[i*-.026,-.02,-.02],[i*-.03,-.052,-.046],.015,.013),.01),yi(n,Oi(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function J_(s,t,e){let i=t-.1,n=Ta(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);n=yi(n,Oi(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),n=yi(n,sn(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])n=Math.min(n,Ta(s,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])n=Math.min(n,Ta(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(n,-(t-.036))}function cc(s=1){let t=[],e=[],i=[],n=[],r=[],o=[],a=(y,_,b,M)=>{let w=t.length/3;for(let x=0;x<y.P.length;x+=3){let S=[y.P[x],y.P[x+1],y.P[x+2]],A=[y.Q[x],y.Q[x+1],y.Q[x+2]];if(M&&(S=M(S,1),A=M(A,0)),t.push(...S),e.push(...A),i.push(_),typeof b=="function"){let E=b(S);n.push(...E[0]),r.push(...E[1])}else n.push(b,0,0,0),r.push(1,0,0,0)}for(let x of y.I)o.push(x+w)},l=[[Yt.pelvis,[0,.9,0],[0,.98,0],.13],[Yt.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((y,_)=>[[Yt.th[_],Ii([Ms,.9,0],y),Ii([.098,.53,0],y),.085],[Yt.sh[_],Ii([.098,.51,0],y),Ii([.1,.2,.03],y),.08],[Yt.ua[_],Ii([rn[0]+.02,rn[1]-.02,0],y),Ii(yn,y),.07],[Yt.fa[_],Ii(yn,y),Ii(Pf,y),.055]])],h=([y,_,b])=>{let M=l.map(([A,E,C,N])=>A!==Yt.pelvis&&A!==Yt.chest&&Math.sign(E[0])!==Math.sign(y)&&Math.abs(y)>.012?[A,9]:[A,Oi(y,_,b,E,C,N,N)]).sort((A,E)=>A[1]-E[1]),w=M[0][1],x=M.slice(0,4).map(A=>Math.max(0,1-(A[1]-w)/.085)**2),S=x.reduce((A,E)=>A+E);return[M.slice(0,4).map(A=>A[0]),x.map(A=>A/S)]};a(hc((y,_,b)=>$_(y,_,b,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),Pi.cloth,h);let c=s>2.5,u=c?3:s>1.5?1.7:1,p=.0095*u,d=(y,_,b,M,w=p)=>a(hc(y,_,b,w),M,Yt.head);d((y,_,b)=>{let M=sn(y,_,b,[0,1.655,-.004],[.076,.108,.094]);return M=yi(M,sn(y,_,b,[0,1.595,-.028],[.052,.045,.06]),.03),M=yi(M,Oi(y,_,b,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),M},[-.1,1.5,-.15],[.1,1.79,.12],Pi.skin),d((y,_,b)=>{let M=Oi(y,_,b*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return M=yi(M,sn(y,_,b,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(M,_-1.634-b*.1)},[-.11,1.4,-.14],[.11,1.66,.12],Pi.gaiter),d((y,_,b)=>{let M=Math.abs(y),w=sn(y,_,b,[0,1.695,.012],[.114,.118,.139]);w=yi(w,sn(M,_,b,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*Yi((b+.1)/.1,0,1)-(b>-.02?.11*Yi((b+.02)/.05,0,1):0);if(w=Math.max(w,x-_),s<1.5)for(let S of[0,.042])w=Math.max(w,-Ta(M,_,b,[S,1.8,.02+S*.3],[.0075,.035,.045],.006));return w},[-.13,1.53,-.14],[.13,1.83,.17],Pi.helmet);let f=(y,_,b,M)=>{let w=fo(y*.92,b+.012);return Math.max(Math.abs(w-.102)-M,Math.abs(_-1.676-.004*Math.cos(y*40))-.037+.1*Math.max(0,.018-Math.abs(y))*(_<1.66?1:0)*8,b+.022+Math.abs(y)*.1)};c||d((y,_,b)=>f(y,_,b,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],Pi.strap,.0085*u),d((y,_,b)=>{let M=fo(y*.92,b+.012);return Math.max(M-.1175-(c?.012:0),(c?.075:.1)-M,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(y))*.7:0),b+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],Pi.lens,.0075*u),c||d((y,_,b)=>Math.max(Math.abs(sn(y,_,b,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-b*.16)-.016,-b-.045),[-.14,1.6,-.1],[.14,1.78,.18],Pi.strap,.01*u),c||d((y,_,b)=>{let M=.035+.012*Math.sin(_*28);return Oi(y,_,b,[0,1.6,.085],[0,1.36,.125],M,.016)},[-.08,1.32,.02],[.08,1.67,.18],Pi.hair,.013*u),d((y,_,b)=>{let M=.0022*Math.sin(Math.atan2(b,y)*26),w=sn(y,_,b,[0,1.7,.01],[.109,.122,.131]),x=Math.max(sn(y,_,b,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+b*.12)-.026),S=1.712-(b>0?.05*Yi(b/.06,0,1):0);return Math.min(Math.max(yi(w-M,x-M,.012),S-_),sn(y,_,b,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(y*260)*Math.sin(_*260)*Math.sin(b*260))},[-.13,1.62,-.14],[.13,1.89,.17],Pi.beanie);let v=Mt(...$i);[-1,1].forEach((y,_)=>{let b=new jt().compose(Mt(...Ii(Pf,y)),new ve().setFromUnitVectors(Mt(0,-1,0),Mt($i[0]*y,$i[1],0)),Mt(1,1,1)),M=(R,U)=>{let k=Mt(...R);return U?k.applyMatrix4(b):k.transformDirection(b),k.toArray()};a(hc(c?(R,U,k)=>sn(R,U,k,[0,-.045,-.01],[.045,.062,.045]):(R,U,k)=>Z_(R,U,k,y),[-.08,-.14,-.08],[.08,.1,.07],.0085*u),Pi.glove,Yt.fa[_],M),a(hc(J_,[-.1,.02,-.22],[.1,.41,.14],.0125*u),Pi.boot,R=>{let U=Yi((R[1]-.1)/.12,0,1),k=U*U*(3-2*U);return[[Yt.foot[_],Yt.sh[_],0,0],[1-k,k,0,0]]},(R,U)=>U?[R[0]+y*.1,R[1],R[2]]:R);let w=1.74,x=c?8:s>1.5?16:30,S={P:[],Q:[],I:[]},A=(R,U,k,O)=>{let z=S.P.length/3,q=Mt(...U).sub(Mt(...R)),T=Mt(...k).sub(Mt(...R)),L=q.cross(T).normalize().toArray();for(let W of[R,U,k,O])S.P.push(...W),S.Q.push(...L);S.I.push(z,z+1,z+2,z,z+2,z+3)},E=null;for(let R=0;R<=x;R++){let U=R/x,k=-(.47-U)*w,O=Math.abs(U-.5)*2,z=U<.1?Math.sqrt(Math.max(.02,1-((.1-U)/.1)**2)):U>.975?.8:1,q=(.044+.019*O*O)*z,T=U<.14?((.14-U)/.14)**2*.105:U>.94?((U-.94)/.06)**2*.022:0,L=.006+.009*(1-O),W=[[-q,T,k],[q,T,k],[q,T+.004,k],[q*.82,T+L,k],[-q*.82,T+L,k],[-q,T+.004,k]];if(E)for(let Y=0;Y<6;Y++)A(E[Y],W[Y],W[(Y+1)%6],E[(Y+1)%6]);E=W}let C=(R,U)=>{let[k,O,z]=R,[q,T,L]=U,W=(Y,nt,B)=>[k+q*Y,O+T*nt,z+L*B];A(W(-1,1,1),W(1,1,1),W(1,1,-1),W(-1,1,-1)),A(W(-1,-1,1),W(1,-1,1),W(1,1,1),W(-1,1,1)),A(W(1,-1,-1),W(-1,-1,-1),W(-1,1,-1),W(1,1,-1)),A(W(1,-1,1),W(1,-1,-1),W(1,1,-1),W(1,1,1)),A(W(-1,-1,-1),W(-1,-1,1),W(-1,1,1),W(-1,1,-1))};a(S,Pi.ski,Yt.ski[_]),S.P=[],S.Q=[],S.I=[],C([0,.027,-.2],[.027,.014,.05]),C([0,.052,-.205],[.026,.016,.026]),C([0,.027,.115],[.027,.014,.06]),C([0,.062,.125],[.024,.026,.022]),C([0,.02,.125],[.066,.004,.012]),a(S,Pi.strap,Yt.ski[_]);let N=(R,U,k,O)=>{let z=c?3:7;for(let q=0;q<z;q++){let T=(L,W,Y)=>[Math.cos(L/z*6.2832)*Y,W,Math.sin(L/z*6.2832)*Y];A(T(q,R,k),T(q,U,O),T(q+1,U,O),T(q+1,R,k))}};S.P=[],S.Q=[],S.I=[],N(-1.08,-.05,.0055,.008),a(S,Pi.pole,Yt.pole[_]),S.P=[],S.Q=[],S.I=[],N(-.07,.06,.014,.015),N(.06,.068,.015,.003),N(-1,-.985,.046,.02),N(-.985,-.98,.02,.005),a(S,Pi.strap,Yt.pole[_])});{let y={P:[],Q:[],I:[]},_=(x,S,A,E)=>{let C=y.P.length/3,N=Mt(...S).sub(Mt(...x)).cross(Mt(...A).sub(Mt(...x))).normalize().toArray();for(let R of[x,S,A,E])y.P.push(...R),y.Q.push(...N);y.I.push(C,C+1,C+2,C,C+2,C+3)},b=1.56,M=c?10:s>1.5?18:36,w=null;for(let x=0;x<=M;x++){let S=.5-.5*Math.cos(Math.PI*x/M),A=(S-.5)*b,E=Math.abs(S-.5)*2,C=b/2-Math.abs(A),N=(.123+.024*E*E)*Math.sqrt(Math.max(.004,C<.17?1-((.17-C)/.17)**2:1)),R=C<.25?((.25-C)/.25)**2*.062:0,U=[[-N,R,A],[N,R,A],[N,R+.011,A],[-N,R+.011,A]];if(w)for(let k=0;k<4;k++)_(w[k],U[k],U[(k+1)%4],w[(k+1)%4]);w=U}a(y,Pi.board,Yt.ski[0]),y.P=[],y.Q=[],y.I=[];for(let[x,S]of[[-.26,.26],[.26,-.1]]){let A=(C,N,R)=>{let U=Math.cos(S),k=Math.sin(S);return[C*U+R*k,N,x-C*k+R*U]},E=(C,N)=>{for(let R=0;R<C.length;R++){let U=(R+1)%C.length;_(A(...C[R]),A(...C[U]),A(...N[U]),A(...N[R]))}_(A(...N[0]),A(...N[1]),A(...N[2]),A(...N[3]))};if(E([[-.13,.012,-.056],[.11,.012,-.05],[.11,.012,.05],[-.13,.012,.056]],[[-.13,.034,-.056],[.11,.034,-.05],[.11,.034,.05],[-.13,.034,.056]]),E([[-.15,.05,-.055],[-.135,.05,-.055],[-.135,.05,.055],[-.15,.05,.055]],[[-.125,.3,-.04],[-.11,.3,-.04],[-.11,.3,.04],[-.125,.3,.04]]),!c)for(let[C,N,R,U]of[[-.012,.172,.068,.022],[.088,.108,.062,.016]]){let k=null;for(let O=0;O<=8;O++){let z=Math.PI*O/8,q=-Math.cos(z)*R,T=.03+Math.sin(z)**.7*(N-.03),L=[A(C-U,T,q),A(C+U,T-.012,q)];k&&_(k[0],k[1],L[1],L[0]),k=L}}}a(y,Pi.binding,Yt.ski[0])}let m=new Ie,g=(y,_)=>new ee(y,_);return m.setAttribute("position",g(t,3)),m.setAttribute("normal",g(e,3)),m.setAttribute("aMat",g(i,1)),m.setAttribute("aSk",g(n,4)),m.setAttribute("aSw",g(r,4)),m.setIndex(o),m}var Vm=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${If}]; uniform vec3 uSet; uniform float uHat, uBoard;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    bool brd = aMat > 11.5, ski = aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2); gone = (uSet.x > 2.5 && !(ski || brd)) || (uSet.x < .5 && (ski || brd)) || (uBoard > .5 ? ski : brd) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat == 10. || aMat == 11. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${se}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,Gm=s=>`${$e}${En} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    else if (m == 12) { c = C(8); float e = b.z+.10*sin(b.x*9.), w = vn(vec2(b.z*5.,b.x*7.)); if (b.y < .0055 && N.y < .5 || abs(b.x) > .5) c = mix(C(1),vec3(.06),.35); else { float k = abs(fract(b.z*1.9+.35)-.5)*2., pk = abs(b.x+.01)*3.2+w*.10; c = mix(c,C(1),smoothstep(.0,.012,k-pk-.30)); c = mix(c,vec3(.92),smoothstep(.0,.012,k-pk-.62)); c = mix(c,vec3(.92),line(abs(b.z)-.64,.012)); } gloss = .7; rough = 130.; }
    else if (m == 13) { c = mix(vec3(.03,.032,.036),C(1)*.7,step(.09,b.y)*step(b.x,-.09)); gloss = .3; rough = 40.; }
    else { c = C(7); h = (vn(vec2(b.x*260.,b.y*14.))-.5)*.004; gloss = .25; rough = 16.; }
    vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy,N), r2 = cross(N,dx); float det = dot(dx,r1); if (abs(det) > 1e-12) N = normalize(abs(det)*N-sign(det)*(clamp(dFdx(h),-.01,.01)*r1+clamp(dFdy(h),-.01,.01)*r2));
    float edge = shadowEdge(vP), vis = mix(dynShadow(vP+N*.018,.0010),1.-uIndoor,edge)*mix(vV,1.,uIndoor), nl = dot(N,uSun), f = pow(1.-max(dot(N,V),0.),5.); float occ = m == 0 ? smoothstep(-.012,.004,h)*.35+.65 : 1.;
    vec3 amb = mix(SKYC*(.52+.36*N.y)+vec3(.60,.66,.75)*max(0.,.55-.45*N.y)*.72, vec3(.62,.49,.36)*(.85+.25*N.y), uIndoor); vec3 lit = SUNC*vis*(m == 3 || m == 10 ? max(0.,(nl+.18)/1.18) : max(nl,0.))*.82+amb*occ; vec3 col = c*lit;
    vec3 R = reflect(-V,N), H = normalize(V+uSun), env = R.y > 0. ? skyBase(R) : mix(skyBase(vec3(R.x,.02,R.z)),vec3(.82,.88,.98),smoothstep(0.,-.12,R.y)); env = mix(env,vec3(.35,.24,.15),uIndoor);
    if (m == 2) { vec3 tint = C(5); tint = mix(tint,vec3(.9,.3,.8),.35*smoothstep(1.66,1.70,b.y)); col = env*tint*.85+c; }
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Lf=s=>{let t=new Ae;return t.setStyle(s),t},Gs=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],Om,Bm,co,Hm=!1,Wm=s=>{Hm=s};function fc(){return Hm?(co||=cc(3.1),[co,co,co]):(Om||=cc(1),Bm||=cc(1.9),co||=cc(3.1),[Om,Bm,co])}var K_=(s,t,e)=>(s=Yi((s-t)/(e-t),0,1),s*s*(3-2*s)),Gn=new ve,Rf=Mt(1,1,1),We=(s,t)=>{let e=s.clone().negate().normalize(),i=t.clone().negate();return i.addScaledVector(e,-i.dot(e)).normalize(),new ve().setFromRotationMatrix(new jt().makeBasis(Mt().crossVectors(e,i),e,i))},j_=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Ms,.93,0],[.098,.52,0],[.1,0,0],rn,yn,[0,0,0],[0,0,0]].flatMap(s=>[Ii(s,-1),s])],Q_=[[Yt.pelvis,[0,.95,0]],[Yt.chest,[0,1.42,0]],[Yt.head,[0,1.7,-.01]],...[[Yt.chest,rn],[Yt.ua,yn],[Yt.fa,Pf],[Yt.pelvis,[Ms,.93,0]],[Yt.th,[.098,.52,0]],[Yt.foot,[.1,ur[1],ur[2]]]].flatMap(([s,t])=>[-1,1].map((e,i)=>[s.length?s[i]:s,Ii(t,e)]))],tM=Array(11).fill("#888"),dc=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],pc=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],mc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],eM=0,iM=s=>{let t=eM++;return{c:[s[0],s[1],s[2],s[3],s[1],mc[t%6],dc[(t*5+1)%6],pc[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var nM=new jt().makeRotationZ(Math.PI/2),Hn=class{constructor(t,e,i={}){this.root=new Je;let n=i.outfit||Gs[0];this.m=Array.from({length:If},()=>new jt),this.set=Mt(1,i.tone??.1,i.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:tM.map(Lf)},uPat:{value:0},uHat:{value:0},uBoard:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new ge({glslVersion:Te,uniforms:r,vertexShader:Vm("skin"),fragmentShader:Gm("skin"),side:_e});let[o,a]=fc();this.mesh=new he(i.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...iM(n),...i.look||{}}),i.scale&&this.root.scale.setScalar(this.scale=i.scale),this.dmat=new ge({glslVersion:Te,uniforms:{uB:r.uB,uBoard:r.uBoard,uSet:{value:Mt(1,0,0)}},side:_e,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${If}]; uniform vec3 uSet; uniform float uBoard; void main(){ bool ski = aMat == 7. || aMat == 8. || (aMat == 9. && position.y < .2), brd = aMat > 11.5; mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && (ski || brd) || (uBoard > .5 ? ski : brd) || aMat == 10. || aMat == 11.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new he(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Mt(),this.on=1}look(t){t.c.forEach((e,i)=>this.u.uPal.value[i].copy(Lf(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}ride(t){t=!!t,this.board!==t&&(this.board!==void 0&&(this.pose.dip=1),this.board=t,this.u.uBoard.value=t?1:0)}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,i,n,r){let o=Mt().subVectors(e,t),a=o.length();a>(i+n)*.999&&(e.copy(t).addScaledVector(o,(i+n)*.999/a),a=(i+n)*.999),o.normalize();let l=(i*i+a*a-n*n)/(2*a),h=Math.sqrt(Math.max(0,i*i-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),h)}update(t,e,i,n){if(this.board&&!t.onFoot&&!n)return this.glide(t,e,i);this.face=0,this.pose.f=void 0;let r=this.pose,o=Math.min(1,i*9),a=(tt,lt)=>(r[tt]=(r[tt]||0)+(lt-(r[tt]||0))*o,r[tt]),l=!!t.onFoot,h=t.walkAmt||0,c=n==="bench",u=[-1,1],p=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),d=a("g",t.air&&e.grab?1:0),f=0,v=a("w",t.air||l||n?0:t.wedge||0),m=a("a",t.air?1:t.rail?.75:0),g=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),y=a("e",t.edge||0),_=a("i",!l&&!n&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+i*(t.skating?5:0),r.time=(r.time||Math.random()*9)+i,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+i;let b=l||n||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),M=-(t.lean||0)*(1-m),w=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-i/.95);let x=n?0:Math.sin(Math.PI*r.dip)**2,S=l?Dm(t.walk||0,t.walkV||0,t.walkTurn||0):null,A=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),E=l?1-h:0,C=t.skating?1:0,N=a("sk1",C),R=Math.sin(r.sk),U=l||_>.9?Math.sin(Math.PI*Yi((r.time%17-13)/2.2,0,1))**.7*(l?E:1):0,k=this.hold||0,O=null,z=u.map(tt=>Mt(tt*(.115+.05*m+.04*Math.abs(y)),0,-tt*y*.13+0)),q=M*.95-g*.42,T=u.map((tt,lt)=>new Ve(d*-.3+m*.06,tt*(.3*v-.34*N),q+d*tt*.12+tt*.1*v));v>.01&&z.forEach((tt,lt)=>{tt.x+=u[lt]*.13*v}),N>.01&&z.forEach((tt,lt)=>{let Ot=u[lt]*R,Rt=Math.max(0,Ot),Ht=Math.max(0,-Ot);tt.x+=u[lt]*(.05+.3*Rt*Rt)*N,tt.z+=(.24*Rt*Rt-.1*Ht)*N,tt.y+=.07*Math.max(0,Math.cos(r.sk)*-u[lt])*(1-Rt)*N});let L=t.soft?.046:.022;l&&z.forEach((tt,lt)=>{let[Ot,Rt,Ht]=Nm((t.walk||0)+lt*.5,t.walkV||0,t.walkTurn||0),ae=h,le=Math.abs(t.walkV||0)>2.6?.065:.095;tt.set(u[lt]*((.115+.01*A*u[lt])*(1-ae)+le*ae),Ot*ae,Rt*ae+u[lt]*.035*(1-ae)),T[lt].set(Ht*ae,-u[lt]*(.16-.09*ae),0),tt.y-=.036*Math.cos(Ht*ae)+L,tt.z-=.036*Math.sin(Ht*ae)});let W=[0,0];if(l&&t.under){let tt=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,lt=Math.cos(tt),Ot=Math.sin(tt);z.forEach((Rt,Ht)=>{let ae=Yi((t.under(this.root.position.x+(Rt.x*lt+Rt.z*Ot)*this.scale,this.root.position.z+(Rt.z*lt-Rt.x*Ot)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+Ht]=(r["g"+Ht]||0)+(ae-(r["g"+Ht]||0))*Math.min(1,i*16),W[Ht]=r["g"+Ht],Rt.y+=W[Ht]})}n&&z.forEach((tt,lt)=>{let Ot=c?0:Math.sin(r.time*1.25+lt*1.9);tt.set(u[lt]*.125,c?0:.06+.008*Ot,c?-.44:-.47+.035*Ot),T[lt].set(c?0:.1+.07*Ot,-u[lt]*.04,0)}),f>.02&&z.forEach((tt,lt)=>{tt.x+=u[lt]*.2*f,tt.y+=.14*f*lt,T[lt].y+=(lt?-.7:.5)*f,T[lt].z+=(lt?.3:-.2)*f});let Y=n?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),nt=Mt(-Math.sin(M)*Y*.96,Y*Math.cos(M),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);n&&nt.set(0,c?.565:.56,c?.02:-.03),f>.01&&nt.lerp(Mt(.05,.26,.1),f),l&&nt.set(S.sway*h+.028*A*E,.906-L-.01*E*Math.abs(A)+(S.bob-S.drop)*h+Math.min(W[0],W[1])*.85,.012-.03*S.run*h),N>.01&&(nt.x-=.13*R*N,nt.y-=.03*N),nt.y-=.27*x,nt.z+=.1*x,_&&!l&&(nt.x+=.02*A*_);let B=n?c?-.1:.04:l?S.pitch*h-.035*E-.75*x+Yi((t.walkUp||0)*-.35,-.22,.16)*h:-.75*x-N*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+d*.5+f*.4-m*.1),j=M*-.42,et=l?S.chest*h:-y*.3+g*.75,Z=new ve().setFromEuler(l?new Ve(B*.5,S.yaw*h,S.tilt*h-.035*A*E,"YXZ"):new Ve(B*.42,et*.3,M*.5,"YXZ")),rt=new ve().setFromEuler(new Ve(B,et,l?S.tilt*-.35*h+.02*A*E:M+j-R*.1*N,"YXZ")),pt=Mt(0,1,0),_t=(...tt)=>this.bone(...tt),ut=Gn;_t(Yt.pelvis,[0,.95,0],ut,nt,Z);let gt=Mt(0,.04,0).applyQuaternion(Z).add(nt);gt.y+=w,_t(Yt.chest,[0,.99,0],ut,gt,rt);let Lt=(tt,lt,Ot)=>Mt(tt,lt-.99,Ot).applyQuaternion(rt).add(gt),at=Lt(0,1.497,.004),xt=new Ve(B*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),et*(l?.08:.45)-y*.22+(l?(t.walkTurn||0)*-.3:0)+(_||n||E>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(n?1:l?E:_):0),M*.18,"YXZ");if(k){let tt=Yi((k-.42)/.3,0,1);xt.x+=(-.5-xt.x)*tt,xt.y*=1-tt}_t(Yt.head,[0,1.52,0],ut,at,new ve().setFromEuler(xt)),this.eye.set(0,.16,-.13).applyEuler(xt).add(at);let mt=[];if(k&&(O=Tf(k,Lt,rt,this.eye,this.on&&!this.board&&!(n&&!c),this.wide)),u.forEach((tt,lt)=>{let Ot=new ve().setFromEuler(T[lt]),Rt=Mt(...ur).applyQuaternion(Ot).add(z[lt]),Ht=Mt(tt*Ms,-.02,0).applyQuaternion(Z).add(nt),ae=Mt(0,0,-1).applyQuaternion(Ot),le=Mt(tt*(n?.04:.1)-M*.35,.15,-1),X=this.joint(Ht,Rt,Um,zm,le),Le=Rt.clone().sub(Mt(...ur).applyQuaternion(Ot));_t(Yt.foot[lt],[tt*.1,0,0],ut,Le,Ot),_t(Yt.ski[lt],[0,0,0],ut,Le,Ot);let xe=Mt().subVectors(X,Ht),Ne=Mt().subVectors(Rt,X),Pt=Mt(tt*.003,-.41,-0),Ue=Mt(tt*.002,-.405,.03),Qt=Mt(0,0,-1);_t(Yt.th[lt],[tt*Ms,.93,0],We(Pt,Qt),Ht,We(xe,le.clone().lerp(Mt(0,1,0).applyQuaternion(Z),xe.y>-.15?.9:0))),_t(Yt.sh[lt],[tt*.098,.52,0],We(Ue,Qt),X,We(Ne,ae));let te=Lt(tt*rn[0],rn[1],0),F=Mt(tt*(.15+.22*m+.05*Math.abs(y)),-.25+.12*m+.03*_,-.36+.1*_),P=F.lerp(Mt(-tt*.07,-.1,-.42),p);{let kt=Math.sin(r.sk*2);P.z+=(.1-.3*kt)*N,P.y+=(.1*kt-.04)*N}P.y+=Math.max(0,y*tt)*.06,P.z+=Math.max(0,-y*tt)*.06;{let kt=b*(r.sg===tt?1:0);P.z-=.12*kt,P.y-=.05*kt}if(P.applyEuler(new Ve(B*.3,et*.6,0)).add(te),l){let kt=S.swing[lt]*h+.06*Math.sin(r.time*.9+lt)*E,H=S.bend[lt]*h+.34*E,ft=tt*(.24-.1*S.run*h);P.set(ft*cr+tt*.02*E-tt*.1*S.run*h,-Math.cos(kt)*cr-Math.cos(kt+H)*uo,-Math.sin(kt)*cr-Math.sin(kt+H)*uo).multiplyScalar(.985).applyEuler(new Ve(B*.55,et*.7,0)).add(te)}if(x>.01&&P.lerp(z[lt].clone().add(Mt(tt*.09,.3,-.02)),x*.9),U>.01&&lt===1&&!n&&P.lerp(Lt(.075,1.6,-.215),Math.min(1,U*1.15)),c?P.set(tt*.14+Math.sin(r.time*.7+lt)*.015,.86+(lt?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):n&&P.set(tt*.17,.66,-.26),d>.01&&lt===1&&P.lerp(z[1].clone().add(Mt(.1,.14,.12)),d),f>.01&&P.lerp(Mt(tt*.6,.34+.22*tt,-.25),f),O)if(!lt)P.lerp(Lt(-.07,1.13,-.36),O.pass);else{let kt=te.clone().add(Lt(.1,1.2,.02).sub(Lt(0,1.45,0))),H=Mt().subVectors(O.glove,kt).normalize().multiplyScalar(.065);O.pass&&P.lerp(mt[0].g.clone().add(Mt(.035,.045,-.01)),Math.min(1,O.pass*1.1)),P.lerp(O.glove.clone().sub(H),O.pocket)}let Q=l?Mt(tt*(.3+.5*(lt?U:0)),-.35,.85):Mt(tt*.75,-.55,.45),wt=this.joint(te,P,cr,uo,Q),vt=Mt(tt*$i[0],$i[1],0),It=wt.clone().sub(te.clone().add(P).multiplyScalar(.5));It.length()<.02&&It.copy(Q),It.normalize().negate(),_t(Yt.ua[lt],Ii(rn,tt),We(vt,Qt),te,We(Mt().subVectors(wt,te),It));let Dt=Mt().subVectors(P,wt).normalize();_t(Yt.fa[lt],Ii(yn,tt),We(vt,Qt),wt,We(Dt,It));let dt=P.clone().addScaledVector(Dt,.065),ht=n?Mt(tt*.06,-.25,-1):Mt(tt*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===tt?.62*b:0)),Ct=new ve().setFromUnitVectors(pt,ht.normalize().negate());if(mt[lt]={g:dt,pq:Ct},O&&lt&&k>.19){let kt=Yi((k-.19)/.04,0,1);dt.lerp(mt[0].g.clone().add(Mt(.022,0,-.012)),kt),Ct.slerp(mt[0].pq.clone().multiply(new ve().setFromAxisAngle(Mt(0,0,1),.05)),kt)}_t(Yt.pole[lt],[0,0,0],ut,dt,Ct)}),n&&this.board){let tt=T[0].y+.86+.45,lt=Mt(-.26*Math.sin(tt),0,-.26*Math.cos(tt));this.m[Yt.ski[0]].compose(z[0].clone().sub(lt).add(Mt(0,0,.03)),new ve().setFromEuler(new Ve(0,tt,0)),Rf)}this.held(O,t)}held(t,e){this.call=t,t&&!this.phone&&(this.phone=new lo(this.u,null),this.root.add(this.phone.root)),this.phone&&(this.phone.root.visible=!!t&&t.shown&&!(e.down>0),t&&(this.phone.root.matrix.copy(t.m),this.wide&&this.phone.root.matrix.multiply(nM)))}glide(t,e,i){let n=this.pose,r=Math.min(1,i*9),o=t.sw?-1:1,a=(ut,gt)=>(n[ut]=(n[ut]||0)+(gt-(n[ut]||0))*r,n[ut]),l=[-1,1],h=t.speed||0;n.f??=o;let c=a("f",o),u=Gn,p=(...ut)=>this.bone(...ut),d=a("t",e.tuck&&!t.air&&!t.skating?1:0),f=a("g",t.air&&e.grab?1:0),v=a("a",t.air?1:t.rail?.75:0),m=a("b",e.brake&&!t.air&&t.brakeSide||0),g=a("e",t.edge||0),y=a("i",h<.4&&!t.air?1:0),_=a("sk1",t.skating?1:0);n.sk=(n.sk||0)+i*(t.skating?6:0),n.time=(n.time||Math.random()*9)+i;let b=Math.sin(n.sk),M=n.time,w=Math.min(1,h/6);n.foot&&(n.dip=1),n.foot=!1,n.dip=Math.max(0,(n.dip||0)-i/.95);let x=Math.sin(Math.PI*n.dip)**2,S=-(t.lean||0)*(1-v),A=S*.95-m*.42,E=S*o,C=m*o,N=.115*Math.abs(Math.sin(A))+.05*f,R=new ve().setFromEuler(new Ve(A*o-f*.25,0,0)),U=Mt(0,N,0);this.m[Yt.ski[0]].compose(U,new ve().setFromEuler(new Ve(0,0,A-f*.25*o)).multiply(new ve().setFromAxisAngle(Mt(0,1,0),o<0?Math.PI:0)),Rf),this.m[Yt.ski[1]].copy(this.m[Yt.ski[0]]);let k=l.map(ut=>Mt(ut*.26,.004,.045).applyQuaternion(R).add(U)),O=l.map(ut=>R.clone().multiply(new ve().setFromAxisAngle(Mt(0,1,0),-ut*(ut===-o?.26:.1)))),z=Math.max(.44,t.leg-.17+.08*y-d*.06),q=Mt(-o*(.02+.03*d)+o*.08*b*_,z*Math.cos(E)+N*.5-.04*_*(1+Math.cos(n.sk*2))-.25*x,Math.sin(E)*z*.96+.05+(.98-Math.min(.98,t.leg))*.3+d*.07+Math.max(0,E)*.06+.1*x),T=-(.3-.2*y+d*.62+t.crouch*.38+f*.55-v*.06+.75*x)+E*.5-Math.max(0,E)*.55-Math.max(0,-C)*.15,L=c*(.52-.26*y+.38*C)-g*.32-o*.15*b*_,W=new ve().setFromEuler(new Ve(T*.42,L*.35,0,"YXZ")),Y=new ve().setFromEuler(new Ve(T,L,c*.05*w,"YXZ"));p(Yt.pelvis,[0,.95,0],u,q,W);let nt=Mt(0,.04,0).applyQuaternion(W).add(q);nt.y+=Math.sin(M*1.7)*.004,p(Yt.chest,[0,.99,0],u,nt,Y);let B=(ut,gt,Lt)=>Mt(ut,gt-.99,Lt).applyQuaternion(Y).add(nt),j=this.hold||0,et=new Ve(T*.12+.03,c*(1.18+.5*C)*(1-.6*y)-g*.18+(Math.sin(M*.43+1)+.5*Math.sin(M*.97))*.25*y,0,"YXZ");if(j){let ut=Yi((j-.42)/.3,0,1);et.x+=(-.5-et.x)*ut,et.y*=1-ut}let Z=B(0,1.497,.004);p(Yt.head,[0,1.52,0],u,Z,new ve().setFromEuler(et)),this.eye.set(0,.16,-.13).applyEuler(et).add(Z);let rt=j?Tf(j,B,Y,this.eye,!1,this.wide):null,pt=[];l.forEach((ut,gt)=>{let Lt=O[gt],at=Mt(...ur).applyQuaternion(Lt).add(k[gt]),xt=Mt(ut*Ms,-.02,0).applyQuaternion(W).add(q),mt=Mt(ut*.3,.15,-1).applyQuaternion(R),tt=this.joint(xt,at,Um,zm,mt),lt=at.clone().sub(Mt(...ur).applyQuaternion(Lt)),Ot=Mt(0,0,-1).applyQuaternion(Lt),Rt=Mt(0,0,-1),Ht=ut===-o;p(Yt.foot[gt],[ut*.1,0,0],u,lt,Lt);let ae=Mt().subVectors(tt,xt);p(Yt.th[gt],[ut*Ms,.93,0],We(Mt(ut*.003,-.41,0),Rt),xt,We(ae,mt.clone().lerp(Mt(0,1,0).applyQuaternion(W),ae.y>-.15?.9:0))),p(Yt.sh[gt],[ut*.098,.52,0],We(Mt(ut*.002,-.405,.03),Rt),tt,We(Mt().subVectors(at,tt),Ot));let le=B(ut*rn[0],rn[1],0),X=Math.sin(M*2.1+gt*2)*.025*w,Le=Mt(ut*(Ht?.33:.3),(Ht?-.24:-.3)+.16*v+X+Math.max(0,E)*.1,(Ht?-.2:-.12)-Math.max(0,E)*.2).lerp(Mt(ut*.11,-.49,-.09),y*.9).lerp(Mt(ut*.06,-.3,-.27),d);if(_&&(Le.z+=(Ht?-1:1)*.16*b*_),Le.applyEuler(new Ve(T*.3,L*.6,0)).add(le),f>.01&&!Ht&&Le.lerp(Mt(o*.04,.03,-.13).applyQuaternion(R).add(U),f),x>.01&&Le.lerp(k[gt].clone().add(Mt(ut*.05,.26,-.05)),x*.9),rt)if(!gt)Le.lerp(B(-.17,1.02,-.24),K_(j,.1,.4));else{let te=le.clone().add(B(.1,1.2,.02).sub(B(0,1.45,0))),F=Mt().subVectors(rt.glove,te).normalize().multiplyScalar(.065);Le.lerp(rt.glove.clone().sub(F),rt.pocket)}let xe=Mt(ut*.75,-.55,.45),Ne=this.joint(le,Le,cr,uo,xe),Pt=Mt(ut*$i[0],$i[1],0),Ue=Ne.clone().sub(le.clone().add(Le).multiplyScalar(.5));Ue.length()<.02&&Ue.copy(xe),Ue.normalize().negate(),p(Yt.ua[gt],Ii(rn,ut),We(Pt,Rt),le,We(Mt().subVectors(Ne,le),Ue));let Qt=Mt().subVectors(Le,Ne).normalize();p(Yt.fa[gt],Ii(yn,ut),We(Pt,Rt),Ne,We(Qt,Ue)),p(Yt.pole[gt],[0,0,0],u,Le,Gn)});let _t=new jt().makeRotationY(-Math.PI/2*o);for(let ut=0;ut<Yt.ski[0];ut++)this.m[ut].premultiply(_t);this.eye.applyMatrix4(_t),rt&&rt.m.premultiply(_t),this.face=Math.PI/2*o,this.held(rt,t)}bone(t,e,i,n,r){let o=r.clone().multiply(i.clone().invert());this.m[t].compose(n,o,Rf).multiply(new jt().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,i,n){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let x=S=>new jt().multiplyMatrices(r.matrixWorld,this.m[S]);this.rag=new lc(Q_.map(([S,A])=>Mt(...A).applyMatrix4(x(S))),t,n??t.hard??6,i,this.scale,(this.board?[Yt.ski[0],Yt.ski[0]]:Yt.ski).map(x)),this.board&&this.rag.tie(),this.rise=0}let d=this.rag,f=[];d.step(e),r.quaternion.identity();let v=1/this.scale,m=d.p.map(x=>x.clone().sub(r.position).multiplyScalar(v)),g=Mt().subVectors(m[1],m[0]).normalize(),y=d.front(9,10),_=d.front(3,4),b=g.clone().negate();this.bone(Yt.pelvis,[0,.95,0],Gn,m[0],We(b,y)),this.bone(Yt.chest,[0,1.42,0],Gn,m[1],We(b,_));let M=Mt().subVectors(m[1],m[2]).normalize().lerp(b,.35),w=Mt(0,.078,0).applyQuaternion(We(b,_)).add(m[1]);if(this.bone(Yt.head,[0,1.52,0],Gn,w,We(M,_)),this.eye.copy(m[2]),[-1,1].forEach((x,S)=>{let A=Mt().subVectors(m[11+S],m[9+S]),E=Mt().subVectors(m[13+S],m[11+S]),C=y.clone().addScaledVector(g,.4),N=E.clone().normalize(),R=y.clone().addScaledVector(N,-y.dot(N));R.lengthSq()<.02&&R.copy(g),R.normalize(),this.bone(Yt.th[S],[x*Ms,.93,0],We(Mt(x*.003,-.41,0),Mt(0,0,-1)),m[9+S],We(A,C)),this.bone(Yt.sh[S],[x*.098,.52,0],We(Mt(x*.002,-.405,.03),Mt(0,0,-1)),m[11+S],We(E,R));let U=We(N.clone().addScaledVector(R,-.16),R),k=m[13+S].clone().sub(Mt(...ur).applyQuaternion(U));this.bone(Yt.foot[S],[x*.1,0,0],Gn,k,U);let O=Mt().subVectors(m[5+S],m[3+S]),z=Mt().subVectors(m[7+S],m[5+S]),q=Mt(x*$i[0],$i[1],0),T=m[3+S].clone().add(m[7+S]).multiplyScalar(.5).sub(m[5+S]);T.lengthSq()<.001&&T.copy(_),this.bone(Yt.ua[S],Ii(rn,x),We(q,Mt(0,0,-1)),m[3+S],We(O,T)),this.bone(Yt.fa[S],Ii(yn,x),We(q,Mt(0,0,-1)),m[5+S],We(z,T));let L=m[7+S].clone().addScaledVector(z.clone().normalize(),.065),W=d.tips[S].p.clone().sub(r.position).multiplyScalar(v).sub(L).normalize();if(this.bone(Yt.pole[S],[0,0,0],Gn,L,new ve().setFromUnitVectors(Mt(0,-1,0),W)),f.push([k,R]),this.board)return;let Y=d.skis[S];if(d.t<Y.at)this.bone(Yt.ski[S],[0,0,0],Gn,k,U);else{let nt=Mt().subVectors(Y.p[0],Y.p[1]).normalize(),B=We(Y.up.clone().negate(),nt),j=Y.p[1].clone().addScaledVector(nt,.9*this.scale).sub(r.position).multiplyScalar(v);j.addScaledVector(Y.up,-.02);let et=Mt().crossVectors(nt,Y.up).normalize(),Z=Mt().crossVectors(et,nt);B.setFromRotationMatrix(new jt().makeBasis(et,Z,nt.clone().negate())),this.bone(Yt.ski[S],[0,0,0],Gn,j,B)}}),this.board){let[[x,S],[A,E]]=f,C=Mt().subVectors(A,x).normalize(),N=S.clone().add(E);N.addScaledVector(C,-N.dot(C)).normalize();let R=Mt().crossVectors(C,N);this.m[Yt.ski[0]].makeBasis(N,R,C).setPosition(x.clone().add(A).multiplyScalar(.5).addScaledVector(N,.045))}r.updateMatrixWorld(!0),this.from=this.m.map(x=>new jt().multiplyMatrices(r.matrixWorld,x)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=Mt(),h=Mt(),c=Mt(),u=new ve,p=new ve;this.m.forEach((d,f)=>{let v=j_[f],m=new jt().multiplyMatrices(o,this.from[f]),g=Mt(...v).applyMatrix4(m),y=Mt(...v).applyMatrix4(d);m.decompose(l,u,c),d.decompose(h,p,c),this.bone(f,v,Gn,y.lerp(g,a),p.slerp(u,a))})}planted(){this.set.x=3,this.rise=0;let t=(e,i,n,r,o,a)=>this.m[e].compose(Mt(i,n,r),new ve().setFromEuler(new Ve(o,0,a)),Mt(1,1,1));t(Yt.ski[0],-.08,.7,.05,1.42,.02),t(Yt.ski[1],.09,.72,.02,1.44,-.03),this.board&&t(Yt.ski[0],.1,.64,.05,1.45,.05),t(Yt.pole[0],.42,.92,0,.05,.02),t(Yt.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let i=new Ie,n=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(n.array.length),h=new Float32Array(l.length),c=Mt(),u=Mt(),p=Mt();for(let d=0;d<n.count;d++){u.set(0,0,0),p.set(0,0,0);for(let f=0;f<4;f++){let v=a[d*4+f];if(!v)continue;let m=this.m[o[d*4+f]];u.addScaledVector(c.fromBufferAttribute(n,d).applyMatrix4(m),v),p.addScaledVector(c.fromBufferAttribute(r,d).transformDirection(m),v)}l.set([u.x,u.y,u.z],d*3),p.normalize(),h.set([p.x,p.y,p.z],d*3)}i.setAttribute("position",new ni(l,3)),i.setAttribute("normal",new ni(h,3)),i.setAttribute("aBind",n),i.setAttribute("aMat",t.attributes.aMat);{let d=[],f=t.index.array,v=t.attributes.aMat.array;for(let m=0;m<f.length;m+=3){let g=v[f[m]],y=g===7||g===8||g===9&&n.getY(f[m])<.2,_=g>11;(!(y||_)||e&&(this.board?_:y))&&d.push(f[m],f[m+1],f[m+2])}i.setIndex(d)}return i}},uc=class{constructor(t,e,i,n){this.max=n;let r=i.clone(),o=a=>new _i(new Float32Array(n*a),a).setUsage(Bn);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new Qi(r,new ge({glslVersion:Te,side:_e,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:Vm("inst"),fragmentShader:Gm("inst")}),n),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=Gs.map(a=>a.map(Lf))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let i=this.n++,n=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(i,t),this.a.setXYZ(i,n[0].r,n[0].g,n[0].b),this.b.setXYZ(i,r[1].r,r[1].g,r[1].b),this.s.setX(i,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var on=(s,t,e)=>Math.min(e,Math.max(t,s)),po=s=>Math.atan2(Math.sin(s),Math.cos(s)),gc=1/60,sM=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],Nf=class{constructor(t,e,i=e%4){this.w=t,this.s=new ro(t),this.seed=e*7919+13,this.level=i,this.k=sM[i],this.s.sure=[0,.2,.7,1][i],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let i=en(e),n=0,r=0,o=1e9,a=0,l=0;for(let h=0;h<i;h+=8,r++){let c=Ge(e,h),u=this.w.base(...c),p=!1;this.w.eachTree(c[0],c[1],5,d=>{Math.hypot(this.w.tx[d]-c[0],this.w.tz[d]-c[1])<4.5&&(p=!0)}),p||n++,o-u<.35?l+=8:l=0,o=Math.min(o,u),a=Math.max(a,u-o,l>(t.d==="easy"?90:40)?9:0)}t.open=n/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let i=t.line;this.w.base(...i[0])<this.w.base(...i.at(-1))&&(i=[...i].reverse()),this.line=i,this.L=en(i),this.run=t,this.at=e;let n=this.r(-4,4),r=Ge(i,e),o=Ge(i,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=n,this.gates=this.w.parks.filter(u=>u.run===t.name).map(u=>u.at),this.park=null;let h=this.level&&this.w.parks.find(u=>u.run===t.name);if(h&&this.r()<.6){let u=h.lines.length;this.park={from:h.at,to:h.to+40,off:h.lines[Math.min(u-1,this.level-1)].off},h.rails?.all.length&&this.level>1&&this.r()<.45&&(this.park={...this.park,off:h.rails.off,rails:h.rails.all})}if(!this.park){let u=this.w.parks.find(p=>p.run===t.name&&p.rails?.all.length);u&&(this.park={from:u.at,to:u.to+10,off:u.rails.off+(n<0?-3.8:3.8)})}this.s.reset(r[0]-(o[1]-r[1])/a*n,r[1]+(o[0]-r[0])/a*n,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let c=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*c,this.s.vz=-Math.cos(l)*c,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,i,n){let r=Math.sin(i),o=-Math.cos(i),a=this.w,l=t,h=e;for(let c=2;c<=n;c+=2){let u=t+r*c,p=e+o*c,d=!1;if(a.eachTree(u,p,1.7,f=>{Math.hypot(a.tx[f]-u,a.tz[f]-p)<1.9&&(d=!0)}),d||a.ropes&&a.ropes.cross(l,h,u,p)||a.liftHit&&a.liftHit(u,p,1.1)||a.slow&&a.slow.near(u,p)||a.postHit(u,p,.8)||!this.line2&&a.railHit(u,p,.8))return c;l=u,h=p}return n+1}step(t){let e=this.s,i=gc,n=1e9,r=this.at;for(let O=this.at-6;O<this.at+24;O+=6){let z=Ge(this.line,on(O,0,this.L)),q=Math.hypot(z[0]-e.x,z[1]-e.z);q<n&&(n=q,r=on(O,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,h=Ge(this.line,Math.min(this.L,r+9+l*1.2)),c=Ge(this.line,Math.min(this.L,r+14+l*1.2)),u=Math.hypot(c[0]-h[0],c[1]-h[1])||1,p=h[0]-(c[1]-h[1])/u*a,d=h[1]+(c[0]-h[0])/u*a,f=this.w.slope(e.x,e.z,6),v=Math.hypot(...f),m=Math.atan2(p-e.x,-(d-e.z));if(this.line2=null,o&&o.rails)for(let O of o.rails){let[z,q]=nr(O,e.x,e.z);if(!(z>O.len)){e.rail||z>-24&&Math.abs(q)<Math.max(.7,-z*.3)?(this.line2=O,m=po(O.yaw-Math.atan2(q,6))):z>-8&&(m=po(O.yaw+Math.atan2((q<0?-3:3)-q,8)));break}}this.ph+=l/this.turn*Math.PI*i*(1+.25*Math.min(1,v));let g=this.max*(v>.5?.8:1),y=on((l-g)/(this.max*.35),-1,1),_=on((o?.16:this.swing)*(1+.55*y)*on(.35+v*2.2,.3,1.15),.12,1.25)*on(l/4,0,1)*(this.gates.some(O=>r>O-26&&r<O+6)?.3:1),b=Math.sin(this.ph),M=this.line2?m:m+(b+.16*Math.sin(this.ph*3))*_,w=on(6+l*1.7,8,32),x=this.clear(e.x,e.z,M,w);if(x<=w){let O=M,z=x-0;for(let q of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let T=this.clear(e.x,e.z,M+q,w),L=T-Math.abs(q)*2.5-Math.abs(po(M+q-m))*2;L>z&&(z=L,O=M+q,x=T)}M=O}let S=Math.sin(e.yaw),A=-Math.cos(e.yaw),E=0;for(let O of t){if(O===e)continue;let z=O.x-e.x,q=O.z-e.z,T=Math.hypot(z,q),L=z*S+q*A,W=-z*A+q*S,Y=5+l*.8;T<Y&&L>0&&(M-=Math.sign(W||1)*(1-T/Y)*.9*on(1.6-Math.abs(W)/3,0,1),Math.abs(W)<1.6&&T<3+l*.4&&(E=1))}this.next-=i,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=i,this.line2&&(this.stop=Math.min(this.stop,0));let C=this.stop>0||!!E&&l>2;if(this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+i:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-i)>0?M=this.out??=e.clearWay():this.out=void 0,this.stuck>1.8+1.4*(this.pushes||0)&&this.free>0&&!e.air){this.pushes=(this.pushes||0)+1;let O=this.out,z=-1;for(let q of[0,.5,-.5,1,-1]){let T=this.clear(e.x,e.z,this.out+q+(this.pushes>1?.25:0),14)-Math.abs(q)*2;T>z&&(z=T,O=this.out+q+(this.pushes>1?.25:0))}e.vx=Math.sin(O)*2.8,e.vz=-Math.cos(O)*2.8}l>3&&(this.pushes=0);let N=po(e.yaw-(this.y0??e.yaw))/i;this.y0=e.yaw;let R=C&&l<1.2||e.air&&e.airT>.3?0:on(po(M-e.yaw)*1.5-N*.16,-1,1);this.steer+=on(R-this.steer,-this.k.hands*i,this.k.hands*i);let U=x<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:C||U||l>g*1.4&&!this.k.wedge,tuck:!C&&l<2.4};let k=this.k.wedge?on(.55+(l-this.max)*.4,.35,1)*on((l-1.6)/1.6,0,1):0;if(e.wedge+=(k-e.wedge)*Math.min(1,i*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let O=Math.exp(-i*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=O,e.vy*=O,e.vz*=O}e.step(this.inp,i),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(O=>O.type==="crash").length}},rM=new jt,qm=new G,Xm=new G,Aa=new G,Ea=new G,xc=class{constructor(t,e,i,n,r){this.w=t,this.group=new Je,this.list=[],this.acc=0;for(let p=0;p<r;p++){let d=new Nf(t,p+1,[1,2,3,0,2,1,3][p%7]),f=new Hn(e,i,{outfit:Gs[(p+1)%Gs.length],low:!0,scale:.9+p*13%9*.018});f.ride(d.level&&p%3===1),f.up=new G(0,1,0),f.root.visible=!1,this.group.add(f.root),n.add(f.shadow),this.list.push({r:d,h:f,p:{}})}let[,o,a]=fc(),l=(p,d,f,v=!0)=>{let m=new Hn(e,i,{});return m.pose.time=2,m.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:d},{},1,p),m.bake(f,v)},h=(p,d)=>{let f=new uc(e,i,p,d);return this.group.add(f.mesh),f},c=l(!0,!1,a),u=l(!1,!1,a);this.sit=[h(l(!0,!1,o),8),h(c,90)],this.stand=[h(l(!1,!1,o),6),h(u,60)],this.dim=[h(c,24),h(u,24)],this.work=h(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,d,f)=>{f<60&&this.dim[0].add(p,d),(f<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,d)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,i){let{r:n}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[n.r(0,r.length)|0],l=a.line[n.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!n.suits(a)||(a.L||=en(a.line))<120)continue;let c=n.r(0,a.L-60),u=a.line;this.w.base(...u[0])<this.w.base(...u.at(-1))&&(u=[...u].reverse());let p=Ge(u,c),d=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(d<22||d>330)&&(Ea.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&d<130&&i.containsPoint(Ea))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(f=>f!==t&&f.r.live&&Math.hypot(f.r.s.x-p[0],f.r.s.z-p[1])<14))){n.start(a,c),t.h.up.set(...n.s.n);return}}}step(t,e,i){this.acc=Math.min(this.acc+t,.1);let n=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),...this.friends||[],e];for(;this.acc>=gc;){this.acc-=gc;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(n);let a=e.x-o.x,l=e.z-o.z,h=Math.hypot(a,l);if(h<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let c=Math.hypot(e.vx-o.vx,e.vz-o.vz),u=h?a/h:1,p=h?l/h:0;e.x+=u*(.76-h),e.z+=p*(.76-h),c>4&&!e.onFoot&&(e.down<=0&&i(c),o.crash("",c),o.vx-=u*2,o.vz-=p*2)}}}}update(t,e,i,n,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,n),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/gc,h=o.p,c=o.h,u=h.x+(a.x-h.x)*l,p=h.y+(a.y-h.y)*l,d=h.z+(a.z-h.z)*l,f=h.yaw+po(a.yaw-h.yaw)*l,v=Math.hypot(u-i.x,p-i.y,d-i.z);Ea.set(u,p+.9,d);let m=n.intersectsSphere(new dn(Ea.clone(),2));if(c.root.visible=m||v<40,!c.root.visible){c.sync();continue}if(Xm.set(...a.air?[0,1,0]:a.n),c.up.lerp(Xm,1-Math.exp(-t*(a.air?2:12))).normalize(),Aa.set(Math.sin(f),0,-Math.cos(f)),Aa.addScaledVector(c.up,-Aa.dot(c.up)).normalize(),qm.crossVectors(Aa,c.up),c.root.quaternion.setFromRotationMatrix(rM.makeBasis(qm,c.up,Ea.copy(Aa).negate())),c.root.position.set(u,p+.02,d),(v<260||a.down>0)&&(c.update(a,o.r.inp,t),c.tumble(a,t,this.w)),r&&v<70&&!a.air){let g=a.speed,y=(a.down>0?g*.35:(a.slip*1.5+a.carve*3*on((g-5)/9,0,1))*on(g/6,0,1))*t*22,_=Math.cos(f),b=Math.sin(f),M=a.slip>.8?Math.sign(a.vx*_+a.vz*b):-Math.sign(a.edge);for(let w=0;w<y+Math.random()-.5;w++){let x=(Math.random()-.7)*1.4;r.add(u+_*M*.2+b*x,p+.05,d+b*M*.2-_*x,a.vx*.45+_*M*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+b*M*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}c.mesh.geometry=fc()[v<9?0:v<55?1:2],c.mesh.visible=m,c.sync(),c.shadow.visible=v<75}this.first=!1}lines(t,e,i){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let n=new jt,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,h],c)=>{if(c%10===3)return;let u=Math.hypot(o-e.x,a-e.z);u>260||(n.makeRotationY(l).setPosition(o,i.y(o,a)+.02,a),u<60&&this.dim[1].add(n,c*5+1),(u<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(n,c*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],h=l[0]-o.dz*4.45,c=l[1]+o.dx*4.45;Math.hypot(h-e.x,c-e.z)<90&&this.work.add(n.copy(new jt().makeRotationY(o.yaw+Math.PI/2)).setPosition(h,i.y(h,c),c),1)}r.forEach(o=>o.end()),this.work.end()}};var bs=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],oM=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],vc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",mc[0],dc[1],pc[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1,board:0},Df=[["Ride","board",[["Skis",0],["Snowboard",1]]],["Jacket",0,bs],["Second colour",1,bs],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,bs],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,bs],["Goggles",5,mc],["Neck warmer",4,bs],["Gloves",10,bs],["Boots",9,bs],["Skis or board",8,bs],["Skin",6,dc],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,pc],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function mo(s){let t={...vc,c:[...vc.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,i)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[i]=e)});for(let[,e,i]of Df)typeof e=="string"&&i.some(n=>n[1]===s[e])&&(t[e]=s[e]);return t}function Ym(s=Math.random){let t={...vc,c:[...vc.c]},e=i=>i[s()*i.length|0];for(let[,i,n]of Df)typeof i=="string"?t[i]=e(n)[1]:t.c[i]=e(n);return t}function $m(s,t,e){s.replaceChildren();let i=[];for(let[r,o,a]of Df){let l=document.createElement("fieldset"),h=document.createElement("legend"),c=document.createElement("div");h.textContent=r,l.append(h,c),a.forEach((u,p)=>{let d=document.createElement("button"),f=Array.isArray(u)?u[1]:u;d.type="button",Array.isArray(u)?d.textContent=u[0]:(d.className="sw",d.style.background=u,d.setAttribute("aria-label",`${r}: ${a===bs?oM[p]:"choice "+(p+1)}`)),d.onclick=()=>{typeof o=="string"?t[o]=f:t.c[o]=f,n(),e(t)},i.push(()=>d.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===f))),c.append(d)}),s.append(l)}let n=()=>i.forEach(r=>r());return n(),n}var Ca=Ti.lodges,Cn=2.4,_n=2.6,kf=.4,Ff=class{constructor(t,e){this.w=t,this.real=e.name,this.name=Ca[e.name];let i=e.p,n=0;for(let d=0;d<i.length;d++){let f=i[(d+1)%i.length];n+=i[d][0]*f[1]-f[0]*i[d][1]}this.pts=n>0?i:[...i].reverse(),this.area=Math.abs(n)/2;let r=this.pts,o=r.length,a=r.map(d=>d[0]),l=r.map(d=>d[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((d,f)=>d+f)/o,l.reduce((d,f)=>d+f)/o];let h=-1e9;for(let d=this.box[0]-1;d<=this.box[2]+1;d++)for(let f=this.box[1]-1;f<=this.box[3]+1;f++)or(d,f,r)&&(h=Math.max(h,t.y(d,f)));for(let d of r)h=Math.max(h,t.y(...d));this.fy=h+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((d,f)=>{let v=r[(f+1)%o],m=Math.hypot(v[0]-d[0],v[1]-d[1]),g=(v[0]-d[0])/m,y=(v[1]-d[1])/m;return{a:d,l:m,dx:g,dz:y,ox:y,oz:-g}});let c=null;for(let d of this.edges)if(!(d.l<4.5))for(let f of[.5,.3,.7]){let v=d.l*f;if(v<2||d.l-v<2)continue;let m=0;for(let g=1;g<9;g+=1){let y=this.fy-t.y(d.a[0]+d.dx*v+d.ox*g,d.a[1]+d.dz*v+d.oz*g);m+=y<0?-y*9:y,(this.w.info.buildings.some(_=>_!==e&&or(d.a[0]+d.dx*v+d.ox*g,d.a[1]+d.dz*v+d.oz*g,_.p))||or(d.a[0]+d.dx*v+d.ox*g,d.a[1]+d.dz*v+d.oz*g,r))&&(m+=50)}(!c||m<c.bad)&&(c={e:d,u:v,bad:m})}let u=c.e,p=c.u;this.door={e:u,u:p,x:u.a[0]+u.dx*p,z:u.a[1]+u.dz*p},this.rampEnd=_n;for(let d=_n;d<26&&(this.rampEnd=d,!(this.fy-(d-_n)*kf<=t.y(this.door.x+u.ox*d,this.door.z+u.oz*d)+.02));d+=.25);this.solid=[],this.segs=[];for(let d of this.edges)d===u?this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*(p-Cn/2),d.a[1]+d.dz*(p-Cn/2)],[d.a[0]+d.dx*(p+Cn/2),d.a[1]+d.dz*(p+Cn/2),d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]):this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]);this.furnish()}in(t,e){return or(t,e,this.pts)}local(t,e){let i=this.door.e,n=t-this.door.x,r=e-this.door.z;return[n*i.dx+r*i.dz,n*i.ox+r*i.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[i,n]=this.local(t,e);return Math.abs(i)>1.9||n<-.4||n>this.rampEnd?-1e9:n<_n?this.fy:this.fy-(n-_n)*kf}furnish(){let t=[...this.edges].sort((v,m)=>m.l-v.l),e=this.door.e,i=(v,m,g)=>[v.a[0]+v.dx*m-v.ox*g,v.a[1]+v.dz*m-v.oz*g],n=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],o=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let a=(v,m,g,y,_,b,M)=>{this.items.push({kind:v,x:m,z:g,ry:y,w:_,d:b,...M}),this.solid.push([m,g,Math.cos(y),-Math.sin(y),_/2,b/2])},l=i(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],n(r)+Math.PI,2.6,1.1);let h=Math.min(6,o.l*(r===o?.38:.6)),c=i(o,o.l*(r===o?.72:.5),1.75);this.bar=[c[0],c[1]],a("bar",c[0],c[1],n(o)+Math.PI,h,.75),this.seats=[];let u=n(t[0]),p=t[0].dx,d=t[0].dz,f=60;for(let v=-f;v<=f;v+=3.5)for(let m=-f;m<=f;m+=3.1){let g=this.c[0]+p*v-d*m,y=this.c[1]+d*v+p*m;if(!this.in(g,y))continue;let _=this.edges.every(w=>{let x=(g-w.a[0])*w.dx+(y-w.a[1])*w.dz,S=Math.abs((g-w.a[0])*w.ox+(y-w.a[1])*w.oz);return x<-1||x>w.l+1||S>1.7}),[b,M]=this.local(g,y);if(Math.abs(b)<2.2&&M>-4&&(_=!1),(Math.hypot(g-l[0],y-l[1])<2.9||Math.abs((g-c[0])*o.dx+(y-c[1])*o.dz)<h/2+1&&Math.abs((g-c[0])*o.ox+(y-c[1])*o.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){a("table",g,y,u,1.9,1.75);for(let w of[-1,1])for(let x of[-.45,.45])this.seats.push([g+p*x-d*w*.72,y+d*x+p*w*.72,Math.atan2(d*w,p*w)])}}}block(t,e,i=.3){for(let n=0;n<2;n++){for(let[r,o,a,l]of this.segs){let h=a-r,c=l-o,u=Math.min(1,Math.max(0,((t-r)*h+(e-o)*c)/(h*h+c*c))),p=t-r-h*u,d=e-o-c*u,f=Math.hypot(p,d),v=i+.16;f<v&&f>1e-6&&(t+=p/f*(v-f),e+=d/f*(v-f))}for(let[r,o,a,l,h,c]of this.solid){let u=t-r,p=e-o,d=u*a+p*l,f=-u*l+p*a,v=h+i-Math.abs(d),m=c+i-Math.abs(f);if(v>0&&m>0)if(v<m){let g=Math.sign(d||1)*v;t+=a*g,e+=l*g}else{let g=Math.sign(f||1)*m;t-=l*g,e+=a*g}}}return[t,e]}},aM=(s,t)=>new Nt(s,t),lM={leg:.5,lean:0,edge:0,crouch:0,down:0},yc=class{constructor(t,e,i){this.group=new Je,this.list=t.info.buildings.filter(y=>Ca[y.name]).map(y=>new Ff(t,y)),this.fireU={value:new G(0,-1e4,0)},this.casters=[];let n=qi(e,i,{side:_e}),r=this.inner(e,i),o=[],a=[],l=[],h="#352a21",c="#7d7a74",u="#b08d66",p="#86694c",d="#f3f6fb",f="#26282b";for(let y of this.list){let _=Vs[y.real]||Qr,b=_.wall,M=_.trim,w=_.deck||"#8a6644",x=y.fy,S=x+y.H,A=(L,W,Y,nt)=>bt(L.a[0]+L.dx*W+L.ox*Y,nt,L.a[1]+L.dz*W+L.oz*Y,0,Math.atan2(-L.dz,L.dx));for(let L of y.edges){let W=[];L===y.door.e&&W.push([y.door.u-Cn/2,y.door.u+Cn/2,0,2.5]);let Y=Math.floor((L.l-1)/3.1);for(let Z=0;Z<Y;Z++){let rt=(Z+.5)*L.l/Y;W.some(pt=>rt+1.3>pt[0]&&rt-1.3<pt[1])||W.push([rt-(_.tall?1.3:1.05),rt+(_.tall?1.3:1.05),_.tall?.35:.95,_.tall?3.7:2.75])}W.sort((Z,rt)=>Z[0]-rt[0]);let nt=(Z,rt,pt,_t)=>{if(rt-Z<.01||_t-pt<.01)return;let ut=(Z+rt)/2,gt=(pt+_t)/2;o.push([st(rt-Z,_t-pt,.14),b,A(L,ut,.08,gt)]),a.push([st(rt-Z,_t-pt,.12),u,A(L,ut,-.06,gt)])},B=0;for(let Z of W){nt(B,Z[0],x,S),nt(Z[0],Z[1],x,x+Z[2]),nt(Z[0],Z[1],x+Z[3],S),B=Z[1];let rt=Z[1]-Z[0],pt=(Z[0]+Z[1])/2;if(Z[2]){l.push([new zn(rt,Z[3]-Z[2]),"#ffffff",A(L,pt,.05,x+(Z[2]+Z[3])/2)]);for(let _t of[-1,0,1])o.push([st(.09,Z[3]-Z[2],.26),M,A(L,pt+_t*rt/2,.03,x+(Z[2]+Z[3])/2)]);for(let _t of[Z[2],Z[3]])o.push([st(rt+.2,.1,.34),M,A(L,pt,.05,x+_t)])}else for(let _t of[-1,1])o.push([st(.18,2.6,.36),M,A(L,pt+_t*(rt/2+.05),.02,x+1.25)]),o.push([st(1.1,2.4,.07),_.doors||"#8b3a22",A(L,pt+_t*(rt/2+.12),.72,x+1.2).multiply(bt(0,0,0,0,_t*1.45))])}nt(B,L.l,x,S);let j=Z=>x-y.w.y(L.a[0]+L.dx*Z+L.ox,L.a[1]+L.dz*Z+L.oz),et=6;for(let Z=0;Z<=L.l;Z+=1.5)et=Math.max(et,j(Z)+1.2);o.push([st(L.l+.3,et,.3),c,A(L,L.l/2,.02,x-et/2)]),Ti.village&&Vs[y.real]&&this.base(_,L,x,j,A,o),o.push([st(L.l+.2,.3,.3),M,A(L,L.l/2,.1,S)]);for(let Z=x+.95+.24;Z<S-.2;Z+=.24){let rt=0;for(let pt of[...W,[L.l,L.l,0,9]])!(Z>x+pt[2]&&Z<x+pt[3])&&pt[0]<L.l||(pt[0]-rt>.05&&o.push([st(pt[0]-rt,.025,.05),M,A(L,(rt+pt[0])/2,.16,Z)]),rt=pt[1])}{let Z=L===y.door.e?[[0,y.door.u-Cn/2-.2],[y.door.u+Cn/2+.2,L.l]]:[[0,L.l]];for(let[rt,pt]of Z)if(_.skirt){o.push([st(pt-rt,.92,.1),_.skirt,A(L,(rt+pt)/2,.17,x+.46)]);for(let _t=rt+.1;_t<pt;_t+=.2)o.push([st(.06,.92,.05),"#7f807c",A(L,_t,.24,x+.46)])}if(_.stone&&L===y.door.e)for(let rt of[-1,1])o.push([st(1.3,2.9,.7),"#a58a68",A(L,y.door.u+rt*(Cn/2+.85),.3,x+1.45)],...[0,1,2,3,4,5,6].map(pt=>[st(.34+pt*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][pt%3],A(L,y.door.u+rt*(Cn/2+.5+pt*5%4*.22),.68,x+.3+pt*.37)]));_.stone&&L===y.door.e&&o.push([st(Cn+3.6,.22,1.9),M,A(L,y.door.u,.8,x+3)],[st(Cn+3.4,.16,1.8),d,A(L,y.door.u,.8,x+3.2)])}if(y.roofY-S>.5&&(o.push([st(L.l+.1,y.roofY-S,.2),b,A(L,L.l/2,.05,(y.roofY+S)/2)]),y.roofY-S>2.4))for(let Z=2;Z<L.l-1;Z+=3.1)o.push([st(1.7,1.3,.1),"#2c3f54",A(L,Z,.13,S+1.6)]);if(!_.tight)for(let Z=.3;Z<L.l;Z+=1.6)o.push([st(.18,.2,1),M,A(L,Z,.5,y.roofY-.12)])}let E=Ji.triangulateShape(y.pts.map(L=>aM(L[0],L[1])),[]),C=(L,W,Y,nt,B)=>{let j=[],et=[];for(let rt of E)for(let pt of rt){let _t=y.pts[pt],ut=Math.hypot(_t[0]-y.c[0],_t[1]-y.c[1]);j.push(_t[0]+(_t[0]-y.c[0])/ut*W,L,_t[1]+(_t[1]-y.c[1])/ut*W),et.push(0,B,0)}let Z=new Ie;Z.setAttribute("position",new ee(j,3)),Z.setAttribute("normal",new ee(et,3)),Y.push([Z,nt])};C(x,0,a,p,1),C(S,0,a,"#94775a",-1);let N=ec(y.real,y.pts,y.roofY);if(o.push(...N.out),N.flat&&(C(y.roofY,_.tight?.1:1,o,h,-1),C(y.roofY+.55,_.tight?.15:1.05,o,d,1)),N.flat)for(let L=0;L<y.pts.length;L++){let W=j=>{let et=Math.hypot(j[0]-y.c[0],j[1]-y.c[1]);return[j[0]+(j[0]-y.c[0])/et*(_.tight?.12:1.02),j[1]+(j[1]-y.c[1])/et*(_.tight?.12:1.02)]},Y=W(y.pts[L]),nt=W(y.pts[(L+1)%y.pts.length]),B=Math.hypot(nt[0]-Y[0],nt[1]-Y[1]);o.push([st(B,.56,.1),_.tight?M:d,bt((Y[0]+nt[0])/2,y.roofY+.28,(Y[1]+nt[1])/2,0,Math.atan2(-(nt[1]-Y[1]),nt[0]-Y[0]))])}let R=[...y.edges].sort((L,W)=>W.l-L.l)[0],U=Math.atan2(-R.dz,R.dx);for(let L of y.items)L.kind==="table"&&a.push([Ee(.02,.02,.9,5),f,bt(L.x,S-.45,L.z)],[Ee(.1,.24,.2,12),"#ffdf9e",bt(L.x,S-.95,L.z)]);let k=y.door,O=k.e,z=y.rampEnd-_n,q=(L,W,Y,nt,B,j=0)=>o.push([nt,B,A(O,k.u+L,W,Y).multiply(bt(0,0,0,j))]);q(0,_n/2,x-.1,st(3.8,.2,_n),w);for(let L of[-1.7,1.7])q(L,_n-.15,x-1.6,st(.2,3.1,.2),h);let T=Math.max(1,Math.round(z/.38));for(let L=0;L<T;L++)q(0,_n+(L+.5)*z/T,x-(L+.5)*z/T*kf-.1,st(3.4,.2,z/T+.03),w);for(let L of[-1.85,1.85]){q(L,_n/2,x+1,st(.09,.09,_n),M);for(let W=.2;W<=_n;W+=1.1)q(L,W,x+.5,st(.09,1,.09),M)}q(3.4,1.1,y.w.y(k.x+O.dx*3.4+O.ox*1.1,k.z+O.dz*3.4+O.oz*1.1)+1,st(2.2,.1,.1),h);for(let L=0;L<7;L++)q(2.5+L*.3,1.2,y.w.y(k.x+O.dx*3.4+O.ox*1.1,k.z+O.dz*3.4+O.oz*1.1)+.85,st(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][L],-.12);for(let L of y.items){let W=bt(L.x,x,L.z,0,L.ry),Y=(nt,B,...j)=>a.push([nt,B,W.clone().multiply(bt(...j))]);if(L.kind==="table"){Y(st(1.9,.07,.82),"#b98550",0,.76,0);for(let nt of[-.75,.75])Y(st(.1,.74,.6),h,nt,.37,0);for(let nt of[-.72,.72]){Y(st(1.8,.06,.32),"#a87342",0,.46,nt);for(let B of[-.7,.7])Y(st(.08,.44,.26),h,B,.22,nt)}Y(Ee(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),Y(Ee(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(L.kind==="fire"){Y(st(2.6,1.6,.35),c,0,.8,-1*-.45);for(let B of[-1.02,1.02])Y(st(.56,1.35,.95),c,B,.67,0);Y(st(2.7,.5,1.05),"#837e76",0,1.55,0),Y(st(2.9,.12,1.2),h,0,1.86,0),Y(st(1.9,y.H-1.9,.8),c,0,1.9+(y.H-1.9)/2,0),Y(st(1.5,.1,.9),"#23201e",0,.05,0);for(let B of[-.2,0,.2])Y(Ee(.075,.075,.95,8),"#2d1c12",B*.4,.18+Math.abs(B)*.3,B,0,0,Math.PI/2+B);Y(st(3,.02,2),"#7c2620",0,.015,-2)}if(L.kind==="bar"){Y(st(L.w,1.02,.6),"#5c3a22",0,.51,0),Y(st(L.w+.2,.07,.8),"#c08c55",0,1.06,0),Y(st(L.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),Y(st(L.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let nt=-L.w*.4;nt<L.w*.4;nt+=.32)Y(Ee(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(nt*7))%4],nt,1.87,1.55),Y(Ee(.06,.05,.11,10),"#f4f1ea",nt,2.25,1.55);Y(st(.5,.42,.4),"#b9bec2",L.w*.28,1.3,.1);for(let nt of[-.3,-.1,.1])Y(Ee(.05,.042,.1,10),"#e9e4d8",nt,1.15,-.12);for(let nt=-L.w*.4;nt<=L.w*.4;nt+=.8)Y(Ee(.17,.17,.06,12),h,nt,.74,-.85),Y(Ee(.03,.03,.72,6),f,nt,.37,-.85)}}this.sign(y,e),this.flame(y,e)}let v=new he(He(o),n),m=new he(He(a),r);v.frustumCulled=m.frustumCulled=!1,this.group.add(v,m),this.casters.push(v,m);let g=new he(He(l),new ge({glslVersion:Te,side:_e,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${$e} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));g.frustumCulled=!1,g.renderOrder=3,this.group.add(g),this.people=[0,1,2,3,4,5].map(y=>{let _=new Hn(e,i,{outfit:Gs[(y*3+2)%Gs.length],tone:(y*.31+.1)%1,hair:y%2,low:!0});return _.gear(!1),_.indoor(1),_.root.visible=!1,this.group.add(_.root),_}),this.at=null}base(t,e,i,n,r,o){let a=Math.max(1,Math.floor((e.l-.6)/3.1)),l=e.l/a;for(let h=0;h<a;h++){let c=(h+.5)*l,u=Math.min(n(c-l/2+.1),n(c),n(c+l/2-.1));if(t.lower&&u>3.1){o.push([st(l+.02,2.75,.12),t.wall,r(e,c,.2,i-1.45)]);for(let f=.4;f<2.7;f+=.3)o.push([st(l,.025,.05),t.trim,r(e,c,.27,i-f)]);o.push([st(1.9,1.35,.08),"#22384a",r(e,c,.27,i-1.45)]);for(let f of[-1,0,1])o.push([st(.1,1.45,.14),t.trim,r(e,c+f*.95,.3,i-1.45)]);for(let f of[-.7,.7])o.push([st(2.05,.11,.16),t.trim,r(e,c,.3,i-1.45+f)]);o.push([st(l+.02,.2,.2),t.trim,r(e,c,.24,i-2.85)])}let p=t.lower&&u>3.1?3:.1,d=Math.max(n(c-l/2),n(c+l/2))+.2;for(let f=p+.2,v=0;f<d;f+=.42,v++)for(let m=v%2*.45;m<l-.3;m+=.95){let g=Math.abs(Math.sin((e.a[0]+c+m)*12.9+v*78.2)*43758.5)%1,y=.5+g*.42;o.push([st(y,.36,.08),["#8d8069","#a3947a","#6f6759","#93897c","#7b6a55"][g*5|0],r(e,Math.min(e.l-y/2,c-l/2+m+.47),.18+g*.04,i-f)])}}}inner(t,e){return new ge({glslVersion:Te,side:_e,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${$e}${En} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let i=document.createElement("canvas");i.width=1024,i.height=160;let n=i.getContext("2d");n.fillStyle="#33210f",n.fillRect(0,0,1024,160),n.strokeStyle="#d9b27c",n.lineWidth=8,n.strokeRect(10,10,1004,140),n.fillStyle="#f4e3c3",n.font="700 88px Georgia,serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t.name,512,84);let r=new ds(i);r.anisotropy=8;let o=t.door.e,a=new he(new zn(4.2,.66),new ge({glslVersion:Te,side:_e,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${$e} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let i=t.items.find(r=>r.kind==="fire"),n=new he(new zn(1.15,.95),new ge({glslVersion:Te,side:_e,transparent:!0,depthWrite:!1,blending:oa,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${$e} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));n.position.set(i.x,t.fy+.6,i.z),n.rotation.y=i.ry,n.renderOrder=4,this.group.add(n)}near(t,e,i=22){return this.list.find(n=>t>n.box[0]-i&&t<n.box[2]+i&&e>n.box[1]-i&&e<n.box[3]+i)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(lM,{},t,"bench")}update(t,e){let i=this.near(t,e,60)||null;i!==this.at&&(this.at=i,this.fireU.value.set(...i?i.fire:[0,-1e4,0]),this.people.forEach((n,r)=>{let o=i&&i.seats[(r*5+1)%i.seats.length];n.root.visible=!!o,o&&(n.root.position.set(o[0],i.fy,o[1]),n.root.rotation.y=o[2],n.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},_c=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,i){let n=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return n;let o=r.floor(t,e);return r.in(t,e)||o>n?o:n}step(t,e,i){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,i*12),this.yaw+=this.tv*2.3*i;let n=(e.walk||0)*(e.grab?Lm:Im);this.v+=Math.max(-i*6,Math.min(i*(Math.abs(n)>2?4.5:6),n-this.v));let r=t.x+Math.sin(this.yaw)*this.v*i,o=t.z-Math.cos(this.yaw)*this.v*i,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,f=>{let v=r-this.w.tx[f],m=o-this.w.tz[f],g=Math.hypot(v,m),y=.65;g<y&&g&&(r+=v/g*(y-g),o+=m/g*(y-g))});for(let f of this.w.info.buildings)!Ca[f.name]&&or(r,o,f.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(se-12,Math.max(12,r)),t.z=Math.min(se-12,Math.max(12,o));let u=this.ground(t.x,t.z);this.y+=(u-this.y)*Math.min(1,i*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(u-l)/(Math.abs(this.v)*i):0)-(t.walkUp||0))*Math.min(1,i*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=Cf(this.v,this.tv)*i*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(f,v)=>this.ground(f,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let d=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(d-(t.walkAmt||0))*Math.min(1,i*10)}};var Mc=class{constructor(t,e=2600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let i=new Ie;i.setAttribute("position",this.pa=new ni(this.p,3)),i.setAttribute("aL",this.la=new ni(this.l,2)),this.mesh=new Vo(i,new ge({glslVersion:Te,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA, vS; out vec3 vP; uniform float uPx; void main(){ vP = position; vS = float(gl_VertexID)*.731; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${$e} in float vA, vS; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float cl = vn(q*2.3+vS*7.)*.65+vn(q*6.1+vS*3.)*.35; /* a torn wisp, not a ball */ float a = smoothstep(0.,1.,(1.-r)*1.25-(1.-cl)*.75)*vA*.50; if (fract(vS*3.7) > .72) a = smoothstep(.10,.0,r)*vA*.9; /* and some of it single flakes that glint */ vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,i,n,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,i],l*3),this.v.set([n,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:i,v:n,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let h=1-t*2.4;n[l]=n[l]*h+t*.8,n[l+1]=(n[l+1]-6*t)*h,n[l+2]*=h,i[l]+=n[l]*t,i[l+1]+=n[l+1]*t,i[l+2]+=n[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},bc=class{constructor(t,e,i=1500){this.n=i,this.c=0;let n=this.P=new Float32Array(i*2*4*3),r=this.A=new Float32Array(i*2*4*3),o=[];for(let l=0;l<i*2;l++){let h=l*4;o.push(h,h+1,h+2,h+2,h+1,h+3)}let a=this.g=new Ie;a.setAttribute("position",this.pa=new ni(n,3).setUsage(Bn)),a.setAttribute("aA",this.aa=new ni(r,3).setUsage(Bn)),a.setIndex(o),this.mesh=new he(a,new ge({glslVersion:Te,transparent:!0,depthWrite:!1,side:_e,blending:rh,blendEquation:gs,blendSrc:ah,blendDst:oh,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec3 aA; out vec3 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${$e}${En} in vec3 vA; in vec3 vP; out vec4 o; uniform sampler2D tLight; void main(){
      vec3 dx = dFdx(vP), dy = dFdy(vP), n = normalize(cross(dx,dy)); if (n.y < 0.) n = -n; float ux = dFdx(vA.x), uy = dFdy(vA.x); vec3 r1 = cross(dy,n), r2 = cross(n,dx); vec3 r = r1*ux+r2*uy; r *= sign(dot(dx,r1)); r = length(r) > 1e-9 ? normalize(r) : vec3(0.);
      float dist = length(vP-uEye), u = vA.x*2.-1.+(vn(vP.xz*7.)-.5)*.18+(vn(vP.xz*23.)-.5)*.09, e = abs(u), s = sign(u), k = vA.y*(1.-smoothstep(70.,190.,dist)), wall = smoothstep(.34,.60,e)*(1.-smoothstep(.62,.80,e)), rim = smoothstep(.68,.82,e)*(1.-smoothstep(.84,1.,e));
      float slope = s*(wall*1.15-rim*.75)+(vn(vec2(vA.x*9.,dot(vP.xz,vec2(.7,.7))*3.))-.5)*.17*(1.-smoothstep(.55,.7,e)); vec3 N = normalize(n-r*slope);
      float vis = smoothstep(.12,.88,texture(tLight,vP.xz/${se}.).r)*mix(dynShadow(vP+n*.02,.0004),1.,shadowEdge(vP))*(1.-uWx.x*.8), a = max(dot(n,uSun),0.)+.10, b = max(dot(N,uSun),0.)+.10, ao = 1.-.11*(1.-smoothstep(.30,.75,e))-.06*wall; vec3 sky = SKYC*.62, sn = SUNC*.60*vis;
      vec3 q = (sn*b+sky*ao*(.5+.5*N.y))/(sn*a+sky); q = clamp(pow(max(q,0.),vec3(.5)),vec3(.70,.77,.88),vec3(1.07)); { float l = dot(q,vec3(.3,.5,.2)); q = l < 1. ? mix(vec3(1.),vec3(.80,.90,1.06),(1.-l)*2.2)*mix(1.,l,.72) : vec3(l); } /* darker means bluer, never pink */ float blue = (1.-smoothstep(.3,.75,e))*.04; q *= vec3(1.-blue,1.-blue*.45,1.); o = vec4(mix(vec3(.5),clamp(q*.5,0.,1.),k*(1.-smoothstep(.80,1.,e))),1.); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,i,n,r,o,a,l){a=a*1.5+.03;let h=[e-r*a,i,n-o*a,e+r*a,i,n+o*a],c=this.last[t];if(!(c&&Math.hypot(c.x-e,c.z-n)<(c.rx*r+c.rz*o<.985?.14:.32))){if(c&&Math.hypot(c.x-e,c.z-n)<3){let u=this.c=(this.c+1)%(this.n*2);this.P.set([...c.cur,...h],u*12),this.A.set([0,c.str,0,1,c.str,0,0,l,0,1,l,0],u*12),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:n,cur:h,str:l,rx:r,rz:o}}}},Sc=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=i.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;this.b=i,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let h=e.createBufferSource();h.buffer=i,h.loop=!0;let c=e.createBiquadFilter();c.type=o,c.frequency.value=a,c.Q.value=l;let u=e.createGain();return u.gain.value=0,h.connect(c).connect(u).connect(this.out),h.start(0,Math.random()*3),{l:c,g:u}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,i){let n=this.c.currentTime;t.g.gain.setTargetAtTime(e,n,.06),i&&t.l.frequency.setTargetAtTime(i,n,.1)}update(t,e,i=0){if(!this.c)return;let n=t.speed,r=e?0:1,o=t.air||t.rail?0:1;this.set(this.wind,Math.min(.6,r*((n/34)**1.7*.55+.015)+i*.3),220+r*n*26+i*260),this.set(this.glide,r*o*Math.min(.13,n*.006)*Math.min(1.6,t.load),700+n*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+n*40),t.rail&&r&&(this.set(this.glide,.16,2300+n*70),this.set(this.edge,.07,4200))}hit(t,e=130){if(!this.c)return;let i=this.c,n=i.createBufferSource(),r=i.createBiquadFilter(),o=i.createGain();n.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,i.currentTime),o.gain.exponentialRampToValueAtTime(.001,i.currentTime+.35),n.connect(r).connect(o).connect(this.out),n.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var an=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],hM={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Zm=[.94,.34],wc=[28,17,28],Ra=class{constructor(t="Sunny"){this.i=Math.max(0,an.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=an[this.i].slice(2),this.clock=0,this.news=null}get name(){return an[this.i][0]}go(t){let e=this.name;this.i=t%an.length,this.t=0,this.name!==e&&(this.news=hM[this.name]||null)}skip(){let t=this.i;do t=(t+1)%an.length;while(!["Sunny","Snow","Blizzard"].includes(an[t][0])||an[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}at(t,e){for(t%=an.length,e=Math.max(0,e)%3e3;e>an[t][1];)e-=an[t][1],t=(t+1)%an.length;t!==this.i&&this.go(t),this.t=e}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>an[this.i][1]&&this.go(this.i+1);let i=an[this.i].slice(2),n=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(i[o]-this.now[o])*n;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Ra.CYCLE=an;var Tc=class{constructor(t,e){let i=new On,n=new Float32Array(e*4),r=7;for(let o=0;o<n.length;o++)n[o]=(r=r*16807%2147483647)/2147483647;i.setAttribute("position",new ee([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aR",new _i(n,4)),i.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new G},uVel:{value:new G},uRes:{value:new Nt(1,1)}},this.last=new G(1e9,0,0),this.cv=new G,this.wind=new G,this.mesh=new he(i,new ge({glslVersion:Te,transparent:!0,depthWrite:!1,side:_e,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${wc.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${$e} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,i,n,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!n,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(Zm[0]*l,-1.5-l*.1,Zm[1]*l);let h=this.u.uOff.value;h.addScaledVector(this.wind,t),h.set(h.x%wc[0],h.y%wc[1],h.z%wc[2]),this.last.distanceTo(i)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(i,this.last).divideScalar(t),.3),this.last.copy(i),this.u.uVel.value.copy(this.wind).sub(this.cv)}},Jm=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var Km=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["breck","How many peaks have you skied today?",["Just one.","Four more to go!"],["All five!","Your legs must be jelly."],["I lost count.","That\u2019s how you know it\u2019s a good day."]],["breck","Have you been up the Imperial?",["Yes! It\u2019s so high.","I could hardly breathe up there."],["Not yet.","Go when it\u2019s sunny. You can see forever."],["Is it scary?","Only if you look down."]],["breck","Peak 8 or Peak 9?",["Peak 8!","Straight to the park, then."],["Peak 9!","Nice long cruisers. Good pick."],["Peak 10!","Ooh, somebody likes it steep."]],["breck","Did you see the jumps in Freeway?",["I hit one!","And you\u2019re still in one piece!"],["They\u2019re huge.","Start small. Everybody does."],["Just watching.","Best show on the mountain."]],["keystone","Gondola or chairlift?",["Gondola! It\u2019s warm.","And you can take your gloves off to eat a snack."],["Chairlift.","You\u2019re tough. My nose would freeze."],["Whichever has no line.","Smart. Very smart."]],["keystone","Have you skied all three mountains yet?",["Only Dercum so far.","North Peak is next, then. Bring your legs."],["All three!","Even the Outback? That\u2019s a long way back there!"],["There are three?!","One behind the other. Keep going!"]],["keystone","I\u2019m skiing Schoolmarm top to bottom.",["The whole thing?","It goes on for miles. I packed a snack."],["I love that one.","Me too. You can see the whole valley."],["Race you!","No way, I\u2019m enjoying the view."]],["keystone","Did you see the jumps in A51?",["I hit one!","And you landed it? Nice!"],["They\u2019re huge.","Try Easy Street first. Those are small."],["Just watching.","Best show on the mountain."]],["vail","Have you been to the Back Bowls?",["Yes! They go on forever.","I know! I ran out of legs before I ran out of snow."],["Not yet.","Go up to the top and ski off the back. You\u2019ll see."],["Is it steep?","Some of it. You pick your own way down."]],["vail","I\u2019m going all the way out to Blue Sky Basin.",["That\u2019s so far!","Three lifts. I packed two snacks."],["Can I come?","Yes! Keep up, though."],["I just came from there.","Lucky! Are your legs okay?"]],["vail","Want to race down Riva Ridge?",["You\u2019re on!","See you at the bottom!"],["It\u2019s so long!","That\u2019s the best part."],["I\u2019ll take it slow.","Good idea. There\u2019s a lot of it."]],["vail","Did you see the jumps at Golden Peak?",["I hit one!","And you landed it? Nice!"],["They\u2019re huge.","Try Bwana first. Those are small."],["Just watching.","Best show on the mountain."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],jm=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,Qm=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]],go=["Follow me!","Wait for me!","Race you to the bottom!","Let\u2019s take the lift","Lodge break?","Nice one!","Are you okay?","Yes!","No, thanks","That was awesome!","Which way?","Let\u2019s hit a jump","Let\u2019s ski moguls","I\u2019m stuck!","Ha ha ha!","Good run!"];var Pa=Km.filter(s=>s[0]===ys||!Object.hasOwn(Jr,s[0])&&(ys==="abasin"||!jm.test(JSON.stringify(s)))).map(s=>s[0]===ys?["any",...s.slice(1)]:s),Uf=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=Pa.map((l,h)=>h).filter(l=>t.includes(Pa[l][0]));if(!e.length)return null;let i=t.find(l=>["crash","air","fast"].includes(l)),n=e.filter(l=>!i||Pa[l][0]===i),r=n.filter(l=>!this.said.includes(l));r.length&&(n=r);let o=n.flatMap(l=>Pa[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),Pa[a]}answer(t){return t[this.rnd()*t.length|0]}},t0=s=>2.6+s.length*.06,Ac=class{constructor(t,e,i,n){this.root=t,this.panel=e,this.button=i,this.touch=n,this.mouth=new Uf,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new G,i.onclick=()=>this.key()}bubble(t,e,i,n){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(i?" me":n?" pal":""),n){let l=document.createElement("b");l.textContent=n,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:t0(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",Qm.map(([e,i])=>[e,this.mouth.answer(i)]),t)}show(t,e,i){this.open={replies:e,who:i,t:14};let n=this.panel;n.replaceChildren();let r=document.createElement("p");r.textContent=t,n.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let h=document.createElement("i");h.textContent=a+1,l.append(h)}l.append(o),l.onclick=()=>this.choose(a),n.append(l)}),n.hidden=!1,i.hold&&i.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[i,n]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,i),!0):(this.bubble(this.me,i,!0),this.next={who:e.who,text:n,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,i){this.event&&(this.event.t-=t)<-4&&(this.event=null);let n=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||n&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=n?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...i,...r.tags,...n?[n]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:t0(o[1])+5},n&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,i,n){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),h=l.distanceTo(e.position);l.project(e);let c=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&h<60;if(o.el.style.opacity=c?Math.min(1,o.t*3):0,!c)return!0;let u=o.w||=o.el.offsetWidth,p=o.h||=o.el.offsetHeight,d=Math.max(.72,Math.min(1,14/h)),f=Math.min(i-u*d/2-8,Math.max(u*d/2+8,(l.x*.5+.5)*i)),v=Math.min(n-60,Math.max(p*d+58,(-l.y*.5+.5)*n));for(let m of r)Math.abs(m[0]-f)<(m[2]+u*d)/2&&Math.abs(m[1]-v)<(m[3]+p*d)/2+6&&(v=m[1]-m[3]/2-p*d/2-12);return r.push([f,v,u*d,p*d]),o.el.style.transform=`translate(${f|0}px,${v|0}px) translate(-50%,-100%) scale(${d.toFixed(2)})`,!0})}};var cM=20;var uM={easy:1,intermediate:1.05,advanced:1.35,expert:1.8,extreme:2.6},e0={advanced:1,expert:1,extreme:1},fM=(s,t)=>(s>>6)*4096+(t>>6),ln=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Ec=class{constructor(t,e){this.w=t,this.lifts=e;let i=this.P=[],n=(o,a,l)=>{let h={i:i.length,x:o,z:a,y:t.base(o,a),go:[],...l};return i.push(h),h};this.grid=new Map;for(let o of t.info.runs){let a=o.line;if(a.length<2)continue;t.base(...a[0])<t.base(...a.at(-1))&&(a=[...a].reverse());let l=en(a),h=Math.max(1,Math.round(l/cM)),c=null;for(let u=0;u<=h;u++){let[p,d]=Ge(a,l*u/h);if(p<14||d<14||p>t.info.size-14||d>t.info.size-14){c=null;continue}let f=n(p,d,{run:o,end:u===h});c&&this.link(c,f),c=f;let v=fM(p,d);this.grid.has(v)||this.grid.set(v,[]),this.grid.get(v).push(f)}}let r=i.length;for(let o=0;o<r;o++){let a=i[o];for(let l of this.around(a.x,a.z,a.end?130:34))l.run!==a.run&&l.y<=a.y+(a.end?6:.8)&&this.link(a,l,!0)}for(let o of e){let[a,l]=o.line[0],[h,c]=o.line.at(-1),u=n(a,l,{lift:o}),p=n(h,c,{off:o});u.go.push([p.i,35+o.len/o.v]);for(let d of this.around(a,l,110)){let f=ln(d,u);d.y>=u.y-(f<30?3:d.end?6:1)&&this.link(d,u,!0),f<70&&d.y<u.y-.5&&this.link(u,d,!0)}for(let d of this.around(h,c,330))d.y<=p.y+10&&this.link(p,d,!0)}for(let o of e)for(let a of e)if(o!==a){let l=i.find(c=>c.off===o),h=i.find(c=>c.lift===a);ln(l,h)<120&&h.y<=l.y+2&&this.link(l,h,!0)}}around(t,e,i){let n=[];for(let r=t-i>>6;r<=t+i>>6;r++)for(let o=e-i>>6;o<=e+i>>6;o++)for(let a of this.grid.get(r*4096+o)||[])Math.hypot(a.x-t,a.z-e)<i&&n.push(a);return n}woods(t,e){let i=ln(t,e),n=Math.max(1,Math.round(i/5)),r=this.w,o=0;for(let a=1;a<=n;a++){let l=t.x+(e.x-t.x)*a/n,h=t.z+(e.z-t.z)*a/n,c=!1;r.eachTree(l,h,2,u=>{Math.hypot(r.tx[u]-l,r.tz[u]-h)<2&&(c=!0)}),c&&o++}return o/n}climb(t,e){let i=Math.max(1,Math.ceil(ln(t,e)/9)),n=t.y,r=0;for(let o=1;o<=i;o++){let a=this.w.base(t.x+(e.x-t.x)*o/i,t.z+(e.z-t.z)*o/i);r=Math.max(r,a-n),n=Math.min(n,a)}return r}time(t,e,i){let n=i?this.climb(t,e):e.y-t.y;if(i&&n>10)return 0;let r=ln(t,e),o=(t.y-e.y)/Math.max(r,1),a=o<0?1.4:o<.04?3:o<.1?6:9,l=r/a*(uM[e.run?.d]||1)+Math.max(0,n-1)*14;if(i){let h=this.woods(t,e);if(h>.75)return 0;l=l*(1+5*h)+4}return l}link(t,e,i){let n=this.time(t,e,i);n&&t.go.push([e.i,n])}find(t,e,{easy:i=!1}={}){let n=this.way(t,e,!1);if(!i||!n)return n;let r=this.way(t,e,!0),o=a=>a.legs.reduce((l,h)=>l+(e0[h.d]?h.m:0),0);return r&&o(r)<o(n)?r:n}way(t,e,i){let n=this.P,r=n.length,o=new Float64Array(r).fill(1/0),a=new Int32Array(r).fill(-1),l=[],h={x:t.x,z:t.z,y:this.w.base(t.x,t.z)},c={x:e.x,z:e.z,y:this.w.base(e.x,e.z)},u=(M,w)=>{let x=l.length;for(l.push([M,w]);x;){let S=x-1>>1;if(l[S][0]<=M)break;l[x]=l[S],x=S}l[x]=[M,w]},p=()=>{let M=l[0],w=l.pop();if(l.length){let x=0;for(;;){let S=2*x+1;if(S>=l.length||(S+1<l.length&&l[S+1][0]<l[S][0]&&S++,l[S][0]>=w[0]))break;l[x]=l[S],x=S}l[x]=w}return M},d=(M,w)=>{w<o[M]&&(o[M]=w,a[M]=-1,u(w,M))};if(t.lift)d(n.findIndex(M=>M.off===t.lift),t.wait||0);else{let M=0;for(let w of[45,130,320,700]){for(let x of this.around(h.x,h.z,w)){let S=ln(h,x);if(x.y>h.y+(S<12?2:.5))continue;let A=this.climb(h,x);A>(S<12?3:w>300?12:4)||(d(x.i,S/6*(1+4*this.woods(h,x))+Math.max(0,A-1)*14),M++)}for(let x of n)x.lift&&ln(h,x)<Math.min(w,130)&&x.y<h.y+3&&(d(x.i,ln(h,x)/3),M++);if(M)break}}let f=new Map,v=ln(h,c),m=!1;for(let M of[30,90,220,500,1200]){for(let w of[...this.around(c.x,c.z,M),...n.filter(x=>(x.lift||x.off)&&ln(x,c)<M)]){let x=ln(w,c),S=this.climb(w,c);S>(x<30?3:2)?f.set(w.i,x*4+S*30):f.set(w.i,x/5*(1+4*this.woods(w,c))),m=!0}if(m&&[...f.keys()].some(w=>c.y-n[w].y<=3))break}let g=1/0,y=-1;for(;l.length;){let[M,w]=p();if(M>o[w])continue;if(M>=g)break;let x=f.get(w);x!==void 0&&M+x<g&&(g=M+x,y=w);for(let[S,A]of n[w].go){let E=M+(i&&n[S].run&&e0[n[S].run.d]?A*40:A);E<o[S]&&(o[S]=E,a[S]=w,u(E,S))}}let _=!t.lift&&v<260&&this.climb(h,c)<1.5&&this.woods(h,c)<.15&&v/5<g;if(y<0&&!_){let M=1/0;for(let w of n)if(o[w.i]<1/0){let x=ln(w,c)+Math.max(0,c.y-w.y)*3+o[w.i]/60;x<M&&(M=x,y=w.i)}if(y<0||ln(n[y],c)>v*.8)return null;g=o[y]}let b=[];if(!_)for(let M=y;M>=0;M=a[M])b.unshift(n[M]);return this.tell(h,b,c,g,t.lift)}tell(t,e,i,n,r){let o=[],a=(p,d,f,v={})=>{let m=o.at(-1);m&&m.kind===p&&m.name===d?m.line.push([f.x,f.z]):o.push({kind:p,name:d,line:[...m?[m.line.at(-1)]:[[t.x,t.z]],[f.x,f.z]],...v})};for(let p=0;p<e.length;p++){let d=e[p],f=p?e[p-1]:t;if(!(d.off&&f.lift===d.off)&&(d.y>f.y+(p?1.5:2.1)||d.run!==f.run&&this.climb(f,d)>(p?2.5:3.1))){a("walk","",d);continue}d.off?(p?e[p-1].lift===d.off:r===d.off)?a("lift",d.off.name,d,{lift:d.off}):a("ski","",d):d.lift?a("to",d.lift.name,d,{lift:d.lift}):a("ski",d.run.name||"",d,{d:d.run.d})}let l=e.at(-1),h=l?ln(l,i):0,c=l?this.climb(l,i):0;(!l||h>3)&&a("end","",i,{climb:c>3});for(let p of o)p.m=en(p.line);for(let p=1;p<o.length;p++){let d=o[p],f=o[p-1];if(d.kind==="ski"&&f.kind==="ski"&&(d.m<55&&o[p+1]?.kind==="ski"||f.m<45||f.name===d.name)){let v=f.m<45&&f.name!==d.name?d:f;f.line.push(...d.line.slice(1)),f.m+=d.m,f.name=v.name,f.d=v.d,o.splice(p--,1)}}for(let p=o.length-2;p>=0;p--)o[p].kind==="to"&&o[p].m<12&&o[p+1].kind==="lift"&&o.splice(p,1);o.forEach((p,d)=>{let f=o[d-1];if(!f||f.kind==="lift"||p.kind==="lift")return;let v=(y,_)=>Math.atan2(_[0]-y[0],-(_[1]-y[1])),m=Ge(p.line,Math.min(p.m,35)),g=v(p.line[0],m)-v(Ge(f.line,Math.max(0,f.m-35)),f.line.at(-1));p.turn=Math.atan2(Math.sin(g),Math.cos(g))});let u=o.flatMap((p,d)=>d?p.line.slice(1):p.line);return{legs:o,line:u,seconds:isFinite(n)?n:0,metres:o.reduce((p,d)=>p+d.m,0),goal:[i.x,i.z],left:o.at(-1)?.climb?h:0}}},Ss=s=>{let t=s*3.28084;return t<1e3?Math.max(50,Math.round(t/50)*50)+" ft":(t/5280).toFixed(1)+" mi"},dM=s=>s===void 0||Math.abs(s)<.45?"":s>0?"right":"left";function fr(s,t){let e=s.name||(s.kind==="ski"?"the trail":""),i=dM(s.turn);return s.kind==="lift"?`Ride ${e}`:s.kind==="walk"?"Skis off: walk up":s.kind==="to"?`Ski to the ${e} lift`.replace(/ lift$/,/lift|gondola|express|chair/i.test(e)?"":" lift").replace("the ",""):s.kind==="end"?s.climb?"Walk up the last bit":t?"Go straight there":"Leave the run and go straight there":t||!i?`Ski down ${e}`:`Turn ${i} onto ${e}`}var Ia=class{constructor(t,e){this.r=t,this.w=e,this.leg=0,this.at=0,this.lost=0,this.done=!1}step(t,e,i,n){this.y=this.w.base(t,e);let r=this.r,o=r.legs;if(Math.hypot(t-r.goal[0],e-r.goal[1])<24&&!n||!o.length){this.done=!0;return}let a=o[this.leg];if(n){let h=o.findIndex((c,u)=>u>=this.leg&&c.kind==="lift"&&c.lift===n);h>=0?(this.leg=h,this.at=0,this.lost=0):this.lost+=i,this.off=0;return}if(a.kind==="lift"){if(Math.hypot(t-a.line[0][0],e-a.line[0][1])<60){this.lost=0,this.off=0;return}this.leg<o.length-1&&(this.leg++,this.at=0,a=o[this.leg])}let l=null;for(let h=this.leg;h<o.length&&o[h].kind!=="lift"&&(h===this.leg||o[h].kind!=="walk");h++)for(let c=1,u=0;c<o[h].line.length;c++){let p=o[h].line[c-1],d=o[h].line[c],f=d[0]-p[0],v=d[1]-p[1],m=Math.hypot(f,v),g=m?Math.min(1,Math.max(0,((t-p[0])*f+(e-p[1])*v)/m/m)):0,y=Math.hypot(p[0]+f*g-t,p[1]+v*g-e)+(h-this.leg)*6;(!l||y<l.e)&&(l={e:y,i:h,at:u+m*g}),u+=m}l&&(this.off=l.e,l.e<70&&(this.leg=l.i,this.at=l.at)),this.lost=this.off>70?this.lost+i:0;for(let h of[1,2]){let c=o[this.leg+h];if(c&&(c.kind==="lift"||c.kind==="walk")&&Math.hypot(t-c.line[0][0],e-c.line[0][1])<(c.kind==="lift"?30:12)){this.leg+=h,this.at=0;break}}}ahead(t){let e=this.spot(t);for(let i=t+8;i<t+90&&this.w.base(...e)>this.y+1.5;i+=8){let n=this.spot(i);if(n[0]===e[0]&&n[1]===e[1])break;e=n}return e}spot(t){let e=this.r.legs,i=this.at+t;for(let n=this.leg;n<e.length;n++){let r=e[n];if(r.kind==="lift"||r.kind==="walk"&&n>this.leg)return r.line[0];if(i<=r.m)return Ge(r.line,i);i-=r.m}return this.r.goal}get left(){let t=this.r.legs[this.leg];return t?Math.max(0,t.m-this.at):0}};var xo=(s,t,e)=>Math.min(e,Math.max(t,s)),Of=s=>Math.atan2(Math.sin(s),Math.cos(s)),pM=.2,Li={air:1,down:2,onFoot:4,skating:8,tuck:16,brake:32,grab:64,ride:128,away:256,phone:512,board:1024,sw:2048},Bf=["x","y","z","yaw","vx","vy","vz","leg","lean","edge","crouch","slip","carve","flip","walk","walkV","walkAmt","hard"],zf=s=>Math.round((s||0)*1e3)/1e3;function mM(s,t,e,i,n){let r=0;for(let o of["air","onFoot","skating","phone","board","sw"])s[o]&&(r|=Li[o]);for(let o of["tuck","brake","grab"])t[o]&&(r|=Li[o]);return s.down>0&&(r|=Li.down),i&&(r|=Li.ride),n&&(r|=Li.away),[r,zf(e%9e4),i?i.lift*8+i.k:0,i?zf(i.s):0,...Bf.map(o=>zf(o==="walk"?(s.walk||0)%1:o==="yaw"?Of(s.yaw):o==="flip"?Of(s.flip||0):s[o]))]}var Vf=class{constructor(){this.q=[],this.off=null,this.s={n:[0,1,0],wedge:0},this.inp={}}add(t,e){if(!Array.isArray(t)||t.length!==4+Bf.length||!t.every(Number.isFinite))return!1;let i=e-t[1];(this.off===null||Math.abs(i-this.off)>5)&&(this.off=this.use=i,this.q=[]),this.off=i<this.off?i:this.off+(i-this.off)*.02;let n=this.q.at(-1);return n&&t[1]<=n[1]?!1:(this.q.push(t),this.q.length>40&&this.q.shift(),this.heard=e,!0)}at(t){let e=this.q;if(!e.length)return null;let i=xo(t-(this.saw??t),0,.1)*.08;this.saw=t,this.use+=xo(this.off-this.use,-i,i);let n=t-this.use-pM;for(;e.length>2&&e[1][1]<=n;)e.shift();let r=e[0],o=e.length>1?e[1]:r,a=this.s,l=o[1]-r[1],h=Math.hypot(o[4]-r[4],o[6]-r[6])>6+45*l,c=o===r?0:h?n>=o[1]?1:0:xo((n-r[1])/l,0,1),u=c<1?r:o,p=u[0];Bf.forEach((f,v)=>{let m=r[4+v],g=o[4+v];a[f]=f==="yaw"||f==="flip"?m+Of(g-m)*c:f==="walk"?m+(((g-m)%1+1.5)%1-.5)*c:m+(g-m)*c});let d=xo(n-o[1],0,.35);d&&c===(o===r?0:1)&&!(p&Li.ride)&&(a.x+=a.vx*d,a.y+=a.vy*d,a.z+=a.vz*d),a.air=!!(p&Li.air),a.onFoot=!!(p&Li.onFoot),a.skating=!!(p&Li.skating),a.phone=!!(p&Li.phone),a.board=!!(p&Li.board),a.sw=!!(p&Li.sw),a.down=p&Li.down?1:0;for(let f of["tuck","brake","grab"])this.inp[f]=!!(p&Li[f]);return a.speed=t-this.heard>1.5?0:Math.hypot(a.vx,a.vy,a.vz),a.brakeSide=Math.sign(a.edge)||1,this.ride=p&Li.ride?{lift:u[2]>>3,k:u[2]&7,s:r[2]===o[2]&&r[0]&o[0]&Li.ride?r[3]+(o[3]-r[3])*c:u[3]}:null,this.away=!!(p&Li.away)||t-this.heard>4,a}},Gf=class{constructor(t,e,i){Object.assign(this,{url:t,getPass:e,on:i,ws:null,code:null,tries:0})}async open(t){let e=this.turn={};clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null);let i=null;try{i=await this.getPass()}catch{}if(this.turn!==e)return;if(i&&i.noTime)return this.code=null,this.on.stop("No play time left today");let n;try{n=this.ws=new WebSocket(this.url+"/"+(i&&i.pass?"?pass="+encodeURIComponent(i.pass):""))}catch{return this.lost()}let r=setTimeout(()=>n.close(),15e3);n.onopen=()=>{clearTimeout(r),this.say(t())},n.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a.type==="party"&&(this.code=a.code,this.tries=0),a.type==="no"&&(this.code=null,this.close()),a.type==="timeup"&&(this.up=!0),this.on.message(a)},n.onclose=o=>{if(clearTimeout(r),clearInterval(this.fresh),this.ws===n){if(this.ws=null,o.code===4003||this.up)return this.code=null,this.up=!1,this.on.stop("Play time is up for now");this.lost(t)}},i&&i.pass&&(this.fresh=setInterval(async()=>{let o=await this.getPass();o&&o.pass&&this.say({type:"renew",pass:o.pass})},6e5))}lost(t){if(this.code&&this.tries<6){this.on.wait();let e=this.turn;setTimeout(()=>{this.turn===e&&this.code&&this.open(this.again)},800*2**this.tries++)}else this.code=null,this.on.stop(this.tries?"The connection was lost":"Could not connect. Try again in a moment")}say(t){this.ws&&this.ws.readyState===1&&this.ws.bufferedAmount<65536&&this.ws.send(JSON.stringify(t))}close(){this.turn={},this.code=null,clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null)}},di=(s,t,e)=>{let i=document.createElement(s);return t!==void 0&&(i.textContent=t),e&&(i.className=e),i},Cc=class{constructor(t){this.g=t,this.pals=new Map,this.busy="",this.sent=0,this.said=0,this.now=()=>performance.now()/1e3;let e=this.link=new Gf(t.url,t.getPass,{message:i=>this.hear(i),stop:i=>{this.end(),this.busy=i,t.toast(i),this.show()},wait:()=>{this.busy="Lost the connection. Trying again\u2026",this.show()}});e.again=()=>({type:"join",code:e.code,look:t.look()}),this.up=new G,this.fw=new G,this.rt=new G,this.m=new jt,this.v=new G,this.q=new ve,this.show()}get on(){return!!this.link.code}start(){this.link.code=null,this.link.tries=0,this.busy="Starting a party\u2026",this.show(),this.link.open(()=>({type:"make",m:this.g.mountain,look:this.g.look(),wx:this.g.sky.i}))}join(t){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)return this.busy="A code has five letters",this.show();this.link.code=null,this.link.tries=0,this.busy="Joining\u2026",this.show(),this.link.open(()=>({type:"join",code:t,look:this.g.look()}))}leave(){this.link.say({type:"leave"}),this.link.close(),this.end(),this.busy="",this.show()}end(){for(let t of[...this.pals.keys()])this.drop(t);this.wx=null,this.g.lifts.held=null,this.follow=!1}hear(t){let e=this.g;if(t.type==="party"){if(t.m!==e.mountain){let i=t.code;return this.link.close(),e.change(t.m,i)}for(let i of[...this.pals.keys()])this.drop(i);t.who.forEach(i=>this.add(i)),this.wx={i:t.wx.i,at:this.now()-t.wx.t},this.busy="",this.sent=0,this.was||(this.follow=t.who.length>0),this.was=t.code,e.begin(),this.show()}else if(t.type==="no")this.busy=t.why==="full"?"That party is full (8 skiers)":"No party has that code. Check the letters",this.was=null,this.show();else if(t.type==="in")this.drop(t.id),this.add(t),e.toast(t.name+" is here","They joined your party"),this.show();else if(t.type==="wx")this.wx={i:t.i,at:this.now()-t.t};else{let i=this.pals.get(t.id);if(!i)return;t.type==="s"?i.track.add(t.d,this.now()):t.type==="say"&&go[t.i]?e.talk.bubble(i.who,go[t.i],!1,i.name):t.type==="look"?i.h.look(mo(t.look)):t.type==="out"&&(this.drop(t.id),e.toast(i.name+" left",""),this.show())}}add(t){let e=this.g,i=e.make(mo(t.look)),n={id:t.id,name:String(t.name).slice(0,20),h:i,track:new Vf,tag:di("div","","tag"),up:new G(0,1,0)};i.root.visible=!1,e.scene.add(i.root),e.casters.add(i.shadow),e.tags.append(n.tag),n.who={id:"p"+t.id,at:()=>n.here&&this.pals.has(n.id)?[i.root.position.x,i.root.position.y+(n.track.ride?1.7:2.05),i.root.position.z]:null},this.pals.set(t.id,n)}drop(t){let e=this.pals.get(t);e&&(this.g.scene.remove(e.h.root),this.g.casters.remove(e.h.shadow),e.h.mat.dispose(),e.h.dmat.dispose(),e.tag.remove(),this.pals.delete(t))}say(t){!this.on||!go[t]||this.now()-this.said<.7||(this.said=this.now(),this.link.say({type:"say",i:t}),this.g.talk.bubble(this.g.talk.me,go[t],!0))}sky(t){this.on&&(this.wx={i:t,at:this.now()},this.link.say({type:"wx",i:t}))}send(t,e,i,n){if(!this.on)return;let r=this.now(),o=n||!i&&t.speed<.05&&!(t.walkAmt>.02)&&!(t.down>0);r-this.sent<(o?.5:i?.2:1/13)||(this.sent=r,this.link.say({type:"s",d:mM(t,e,r,i,n)}))}step(t,e,i,n,r){let o=this.g,a=this.now(),l=new Set,h=[];this.wx&&o.sky.at(this.wx.i,a-this.wx.at);for(let c of this.pals.values()){let u=c.track.at(a),p=c.h,d=p.root;if(c.here=!!u,d.visible=!!u,!u){p.sync(),c.tag.style.opacity=0;continue}let f=c.track.ride,v=f&&o.lifts.lifts[f.lift];if(f&&!v)continue;if(v){let A=v.total/v.n;if(c.L!==v||Math.abs(o.lifts.chairU(v,c.i)-f.s)>A*.8){let R=1e9;for(let U=0;U<v.n;U++){let k=Math.abs(o.lifts.chairU(v,U)-f.s);k<R&&(R=k,c.i=U)}c.L=v}c.k=Math.min(f.k,v.seats-1),l.add(o.lifts.lifts.indexOf(v)+":"+c.i+":"+c.k);let E=o.lifts.chairU(v,c.i),C=o.lifts.at(v,E,1),N=o.lifts.seat(v,c.i,c.k);u.x=C[0]-v.dz*N,u.z=C[2]+v.dx*N,u.y=C[1]-so-.02+(1-p.scale)*.43,u.yaw=Math.atan2(v.dx,-v.dz),u.n=[0,1,0],u.lean=u.edge=u.flip=0,u.leg=.9}else c.L=null,!u.air&&!u.onFoot?o.world.normal(u.x,u.z,.5,u.n):u.n=[0,1,0];this.up.set(...u.n),c.up.lerp(this.up,1-Math.exp(-t*(u.air?2:12))).normalize();let m=this.fw.set(Math.sin(u.yaw),0,-Math.cos(u.yaw));m.addScaledVector(c.up,-m.dot(c.up)).normalize(),this.rt.crossVectors(m,c.up),d.quaternion.setFromRotationMatrix(this.m.makeBasis(this.rt,c.up,this.v.copy(m).negate())),d.position.set(u.x,u.y+(u.onFoot?0:.02),u.z),u.flip&&!v&&(this.q.setFromAxisAngle(this.v.set(1,0,0),-u.flip),d.quaternion.multiply(this.q),d.position.addScaledVector(c.up,.85).sub(this.v.set(0,.85,0).applyQuaternion(d.quaternion))),p.ride(u.board),p.gear(!u.onFoot&&!(v&&v.kind==="gondola")),p.hold=u.down?0:xo((p.hold||0)+(u.phone?t/oc:-t/ac),0,1),p.update(u,c.track.inp,t,!!v),p.tumble(u,t,o.world,Math.max(4,u.hard||6)),p.sync();let g=Math.hypot(u.x-r.x,u.z-r.z);c.d=g,p.shadow.visible=g<75,!v&&!c.track.away&&h.push(u);let y=this.v.set(u.x,u.y+2.25,u.z).project(e),_=y.z>1,b=_||Math.abs(y.x)>.94,M=b?(_?-y.x:y.x)>0?i-14:14:(y.x*.5+.5)*i,w=b?n*.42+[...this.pals.keys()].indexOf(c.id)*26:xo((-y.y*.5+.5)*n,92,n-130),x=o.talk.b.some(A=>A.who===c.who),S=(b&&M<i/2?"\u2039 ":"")+c.name+(c.track.away?" (away)":g>25?" "+(g<1e3?Math.round(g/5)*5+" m":(g/1e3).toFixed(1)+" km"):"")+(b&&M>i/2?" \u203A":"");c.text!==S&&(c.tag.textContent=c.text=S),c.tag.style.opacity=x&&!b?0:1,c.tag.style.transform=`translate(${M|0}px,${w|0}px) translate(${b?M>i/2?"-100%":"0":"-50%"},-100%)`}if(o.lifts.held=l.size?l:null,this.spots=h,this.follow){let c=[...this.pals.values()].find(u=>u.here&&!u.track.away);c&&(this.follow=!1,o.goTo(c))}(this.tick=(this.tick||0)-t)<0&&(this.tick=.7,this.far())}seatBy(t){for(let e of this.pals.values())if(e.here&&e.L===t&&this.g.lifts.chairU(t,e.i)<70){let i=this.free(e);if(i>=0)return{i:e.i,k:i,s:e.track.ride.s}}return null}free(t){let e=this.g.lifts.lifts.indexOf(t.L),i=t.L.seats,n=this.g.lifts.held;for(let r of[t.k+1,t.k-1,t.k+2,t.k-2,t.k+3,t.k-3])if(r>=0&&r<i&&!(n&&n.has(e+":"+t.i+":"+r)))return r;return-1}far(){for(let t of this.pals.values())t.row&&(t.row.textContent=t.here?t.track.away?"Away":t.track.ride?"On the lift":t.track.s.onFoot?"On foot":t.d<25?"Right here":Ss(t.d)+" away":"Getting ready")}toggle(t=this.g.panel.hidden){this.g.panel.hidden=!t,t&&this.show()}show(){let t=this.g.panel,e=t.querySelector("input"),i=e?e.value:"",n=[],r=di("button","\u2715","shut");if(r.setAttribute("aria-label","Close"),r.onclick=()=>this.toggle(!1),this.on){let o=di("div",void 0,"pals"),a=di("div",void 0,"says"),l=di("button","Leave the party","bye");for(let h of this.pals.values()){let c=di("div"),u=di("div"),p=di("button","Go there");u.append(di("b",h.name),h.row=di("small")),p.onclick=()=>{h.here&&this.g.goTo(h)},c.append(u,p),o.append(c)}go.forEach((h,c)=>{let u=di("button");!this.g.touch&&c<9&&u.append(di("i",c+1)),u.append(h),u.onclick=()=>{this.say(c),this.g.touch&&!this.inPhone?this.toggle(!1):(u.classList.add("sent"),setTimeout(()=>u.classList.remove("sent"),700))},a.append(u)}),l.onclick=()=>{this.was=null,this.leave()},n.push(di("h2","Your party"),di("div",this.link.code,"code"),di("p",this.pals.size?"Friends join with this code.":"Tell your friends this code. They press Ski with friends, or open Party on their phone, and type it."),o,a,l)}else{let o=di("button","Start a party","big"),a=di("div",void 0,"type"),l=di("input"),h=di("button","Join");l.maxLength=7,l.placeholder="Code",l.autocomplete="off",l.spellcheck=!1,l.setAttribute("aria-label","Party code"),l.value=i,l.oninput=()=>{l.value=l.value.toUpperCase()},a.append(l,h);let c=()=>{l.blur(),this.was=null,this.join(l.value)};h.onclick=c,l.onkeydown=u=>{u.key==="Enter"&&c()},o.onclick=()=>{this.was=null,this.start()},n.push(di("h2","Ski together"),di("p","Start a party and tell your friends the code. Or type the code a friend gave you."),o,a)}this.busy&&n.splice(1,0,di("p",this.busy,"note")),t.replaceChildren(r,...n),this.far()}};var ai=256,ei=(s,t,e)=>Math.min(e,Math.max(t,s)),Hf=(s,t,e)=>(e=ei((e-s)/(t-s),0,1),e*e*(3-2*e));function gM(s,t,e,i){let n=new Uint8ClampedArray(ai*ai*4),r=s.height,o=s.mask,a=s.light,l=s.photo,h=s.paved,[c,u,p]=s.info.sun,d=se-e*ai*t,f=se-i*ai*t,v=Math.max(1,t>>2),m=t<=2,g=(A,E)=>{A=ei(A,v,Re-1-v),E=ei(E,v,Re-1-v);let C=E*Re+A;return[(r[C+v]-r[C-v])/(4*v),(r[C+v*Re]-r[C-v*Re])/(4*v)]};for(let A=0;A<ai;A++)for(let E=0;E<ai;E++){let C=d-(E+.5)*t,N=f-(A+.5)*t,R=(A*ai+E)*4;if(n[R+3]=255,C<0||N<0||C>=se||N>=se){n[R]=196,n[R+1]=209,n[R+2]=224;continue}let U=C/2-.5,k=N/2-.5,O=Math.floor(U),z=Math.floor(k),q=(ei(z,0,Re-1)*Re+ei(O,0,Re-1))*4,T,L;if(m){let gt=U-O,Lt=k-z,at=g(O,z),xt=g(O+1,z),mt=g(O,z+1),tt=g(O+1,z+1),lt=Ot=>(at[Ot]*(1-gt)+xt[Ot]*gt)*(1-Lt)+(mt[Ot]*(1-gt)+tt[Ot]*gt)*Lt;T=lt(0),L=lt(1)}else[T,L]=g(O,z);let W=o[q+1]/255,Y=o[q+2]/255,nt=0;m&&W>.1?nt=(s.mogul(C,N)-.1)*46*W:m&&(nt=(s.rnd(C*1.3|0,N*1.3|0,2)-.5)*11*(1-Y)+(Y>.6&&t===1?(C*.8+N*.6&1)*3:0));let B=ei((-T*c+u-L*p)/Math.sqrt(T*T+L*L+1),0,1),j=B*Hf(.12,.88,a[q]/255),et=ei(j*1.18,0,1)**.85,Z=.72+.28*a[q+2]/255,rt=(126+124*et)*Z+nt,pt=(149+100*et)*Z+nt,_t=(190+62*et)*Z+nt,ut=Hf(.32,.56,o[q]/255);if(ut>0){let gt=(ei(N/se*l.w|0,0,l.w-1)*l.w+ei(C/se*l.w|0,0,l.w-1))*4,Lt=.42+.75*j;rt+=(l.data[gt]*Lt-rt)*ut*.9,pt+=(l.data[gt+1]*Lt-pt)*ut*.9,_t+=(l.data[gt+2]*Lt+8-_t)*ut*.9}if(h){let gt=C/se*h.w-.5,Lt=N/se*h.w-.5,at=Math.floor(gt),xt=Math.floor(Lt),mt=(Rt,Ht)=>h.data[(ei(Ht,0,h.w-1)*h.w+ei(Rt,0,h.w-1))*4],tt=gt-at,lt=Lt-xt,Ot=((mt(at,xt)*(1-tt)+mt(at+1,xt)*tt)*(1-lt)+(mt(at,xt+1)*(1-tt)+mt(at+1,xt+1)*tt)*lt)/255;if(Ot>.2){let Rt=Hf(.25,.7,Ot)*.8,Ht=92+60*j;rt+=(Ht-rt)*Rt,pt+=(Ht+3-pt)*Rt,_t+=(Ht+9-_t)*Rt}}n[R]=rt,n[R+1]=pt,n[R+2]=_t}let y=se/256,_=d-ai*t,b=f-ai*t,M=22,w=[];for(let A=Math.max(0,(b-M)/y|0);A<=Math.min(255,(f+M)/y|0);A++)for(let E=Math.max(0,(_-M)/y|0);E<=Math.min(255,(d+M)/y|0);E++)for(let C=s.tstart[A*256+E];C<s.tstart[A*256+E+1];C++)w.push(s.tlist[C]);let x=(A,E,C,N)=>{let R=Math.max(0,Math.floor(A-C)),U=Math.min(ai-1,Math.ceil(A+C)),k=Math.max(0,Math.floor(E-C)),O=Math.min(ai-1,Math.ceil(E+C));for(let z=k;z<=O;z++)for(let q=R;q<=U;q++){let T=(q+.5-A)/C,L=(z+.5-E)/C,W=T*T+L*L;W<1&&N((z*ai+q)*4,T,L,W)}},S=(A,E)=>{n[A]*=E*.94,n[A+1]*=E,n[A+2]*=E+(1-E)*.3};if(t<=4)for(let A of w){let E=(d-s.tx[A])/t,C=(f-s.tz[A])/t,N=s.th[A],R=(.7+N*.13)/t,U=c/u*N*.8/t,k=p/u*N*.8/t,O=t>2?2:4;for(let z=1;z<=O;z++)x(E+U*z/O,C+k*z/O,Math.max(.6,R*(1.1-.75*z/O)),q=>S(q,t>2?.84:.87))}for(let A of w){let E=(d-s.tx[A])/t,C=(f-s.tz[A])/t,N=s.th[A],R=.7+N*.13,U=s.tdead[A],k=s.rnd(A&255,A>>8&255,3);if(t>4){let T=Math.floor(E),L=Math.floor(C);if(T<0||L<0||T>=ai||L>=ai)continue;let W=(L*ai+T)*4,Y=Math.min(.82,Math.PI*R*R*1.7/t/t)*(U?.5:1),nt=n[W+1]/250;n[W]+=(38*nt+8-n[W])*Y,n[W+1]+=(58*nt+10-n[W+1])*Y,n[W+2]+=(50*nt+12-n[W+2])*Y;continue}let O=Math.max(.75,R/t),z=p,q=c;x(E,C,O,(T,L,W,Y)=>{let nt=ei(.5-(L*q+W*z)*.75,0,1),B=m&&Y<.5&&k>.35?.35:.1,j=.45+.75*nt,et=1-Y*Y*.5,Z=(U?104:34+k*14)*j+210*B*nt,rt=(U?92:56+k*16)*j+215*B*nt,pt=(U?80:42+k*8)*j+222*B*nt;n[T]+=(Z-n[T])*et,n[T+1]+=(rt-n[T+1])*et,n[T+2]+=(pt-n[T+2])*et})}return n}var i0={easy:"#1f9d55",intermediate:"#1f6fe0",advanced:"#15181c",expert:"#15181c",extreme:"#c02626"},La=class{constructor(t,e,i){Object.assign(this,{c:t,w:e,o:i,cx:se/2,cz:se/2,s:4,bits:new Map,todo:[],hands:new Map}),this.g=t.getContext("2d"),this.hook()}size(t,e,i){t===this.W&&e===this.Hh&&i===this.dpr||(Object.assign(this,{W:t,Hh:e,dpr:i}),this.c.width=t*i,this.c.height=e*i,this.c.style.width=t+"px",this.c.style.height=e+"px")}px(t,e){return[this.W/2+(this.cx-t)/this.s,this.Hh/2+(this.cz-e)/this.s]}at(t,e){return[this.cx-(t-this.W/2)*this.s,this.cz-(e-this.Hh/2)*this.s]}look(t,e,i=this.s){this.to={x:t,z:e,s:i}}jump(t,e,i){this.to=null,this.cx=t,this.cz=e,i&&(this.s=i)}fit(t,e=1.25,i=0){let n=t.map(u=>u[0]),r=t.map(u=>u[1]),o=Math.min(...n),a=Math.max(...n),l=Math.min(...r),h=Math.max(...r),c=ei(Math.max((a-o)/this.W,(h-l)/Math.max(80,this.Hh-i))*e,.6,40);this.look((o+a)/2,(l+h)/2+i/2*c,c)}zoom(t,e=this.W/2,i=this.Hh/2){let[n,r]=this.at(e,i);this.s=ei(this.s*t,.35,Math.max(8,se/Math.min(this.W,this.Hh))),this.cx=n+(e-this.W/2)*this.s,this.cz=r+(i-this.Hh/2)*this.s,this.hold(),this.to=null}hold(){this.cx=ei(this.cx,0,se),this.cz=ei(this.cz,0,se)}hook(){let t=this.c,e=this.hands,i=r=>{let o=t.getBoundingClientRect();return[(r.clientX-o.left)*this.W/o.width,(r.clientY-o.top)*this.Hh/o.height]},n=0;t.addEventListener("pointerdown",r=>{t.setPointerCapture(r.pointerId),e.set(r.pointerId,i(r)),n=e.size>1?99:0,this.to=null}),t.addEventListener("pointermove",r=>{let o=e.get(r.pointerId);if(!o)return;let a=i(r);if(e.size===2){let l=[...e].find(([u])=>u!==r.pointerId)[1],h=Math.hypot(o[0]-l[0],o[1]-l[1]),c=Math.hypot(a[0]-l[0],a[1]-l[1]);c>8&&this.zoom(h/c,(a[0]+l[0])/2,(a[1]+l[1])/2)}if(n+=Math.hypot(a[0]-o[0],a[1]-o[1]),n>5){let l=this.s/e.size;this.cx+=(a[0]-o[0])*l,this.cz+=(a[1]-o[1])*l,this.hold(),this.free=!0}e.set(r.pointerId,a)});for(let r of["pointerup","pointercancel"])t.addEventListener(r,o=>{let a=e.get(o.pointerId);e.delete(o.pointerId),a&&r==="pointerup"&&n<6&&!e.size&&this.o.tap?.(...this.at(...a),...a)});t.addEventListener("wheel",r=>{r.preventDefault(),this.zoom(Math.exp(ei(r.deltaY,-80,80)*.004),...i(r))},{passive:!1})}piece(t,e,i,n){let r=t+":"+e+":"+i,o=this.bits.get(r);if(o)return this.bits.delete(r),this.bits.set(r,o),o;if(!n)return null;let a=document.createElement("canvas");a.width=a.height=ai;let l=a.getContext("2d");return l.putImageData(new ImageData(gM(this.w,t,e,i),ai,ai),0,0),this.roofs(l,t,e,i),this.bits.set(r,a),this.bits.size>90&&this.bits.delete(this.bits.keys().next().value),a}roofs(t,e,i,n){if(e>8)return;let r=se-i*ai*e,o=se-n*ai*e,a=(u,p=0,d=0)=>{t.beginPath(),u.forEach(([f,v],m)=>t[m?"lineTo":"moveTo"]((r-f)/e+p,(o-v)/e+d)),t.closePath(),t.fill()},[l,h,c]=this.w.info.sun;for(let u of this.w.info.buildings){let[p,d]=u.p[0];if(p>r+90||p<r-ai*e-90||d>o+90||d<o-ai*e-90)continue;let f=Math.min(18,u.h||8)*.8/e;t.fillStyle="rgba(40,60,95,.42)",a(u.p,l/h*f,c/h*f),t.fillStyle="#e9edf2",a(u.p),t.strokeStyle="#7b6450",t.lineWidth=Math.max(.6,1.4/e),t.stroke()}}draw(t,e){if(!this.W)return;let{g:i,W:n,Hh:r,dpr:o}=this;if(this.to){let g=1-Math.exp(-t*6),y=this.to;this.cx+=(y.x-this.cx)*g,this.cz+=(y.z-this.cz)*g,this.s*=(y.s/this.s)**g,Math.hypot(y.x-this.cx,y.z-this.cz)<this.s*.4&&Math.abs(y.s/this.s-1)<.01&&(this.to=null)}i.setTransform(o,0,0,o,0,0),i.fillStyle="#c4d1e0",i.fillRect(0,0,n,r),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high";let a=2**ei(Math.ceil(Math.log2(this.s/o)-.3),0,5),l=performance.now(),h=0;for(let g of[32,a*4,a].filter((y,_,b)=>y<=32&&b.indexOf(y)===_)){let y=ai*g,[_,b]=this.at(0,0),[M,w]=this.at(n,r),x=Math.ceil(se/y)-1;for(let S=ei(Math.floor((se-b)/y),0,x);S<=ei(Math.floor((se-w)/y),0,x);S++)for(let A=ei(Math.floor((se-_)/y),0,x);A<=ei(Math.floor((se-M)/y),0,x);A++){let E=this.piece(g,A,S,performance.now()-l<14||g===32);if(!E){h++;continue}let[C,N]=this.px(se-A*y,se-S*y),R=y/this.s;i.drawImage(E,C,N,R+.6,R+.6)}}this.missing=h,i.lineJoin=i.lineCap="round";let c=(g,y,_,b)=>{i.strokeStyle=y,i.lineWidth=_,i.setLineDash(b||[]),i.beginPath(),g.forEach((M,w)=>{let x=this.px(M[0],M[1]);i[w?"lineTo":"moveTo"](x[0],x[1])}),i.stroke(),i.setLineDash([])},u=ei(5/this.s,1.4,5),p=g=>{let y=g.bx||(g.bx=g.line.reduce((x,S)=>[Math.min(x[0],S[0]),Math.min(x[1],S[1]),Math.max(x[2],S[0]),Math.max(x[3],S[1])],[1e9,1e9,-1e9,-1e9])),[_,b]=this.at(0,0),[M,w]=this.at(n,r);return y[0]<_&&y[2]>M&&y[1]<b&&y[3]>w},d=this.w.info.runs.filter(p);i.globalAlpha=.5;for(let g of d)c(g.line,i0[g.d]||"#1f6fe0",u);i.globalAlpha=1;let f=this.o.lifts.filter(p);for(let g of f)c(g.line,"rgba(255,255,255,.9)",4),c(g.line,"#c9391a",2);this.boxes=[];let v=(g,y,_,b={})=>{i.font=`${b.w||650} ${b.px||12}px "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif`;let M=i.measureText(g).width+10,w=(b.px||12)+7,x=b.left?y:y-M/2,S=_-w/2;return!b.must&&(x<-M/2||S<-5||x>n||S>r||this.boxes.some(A=>x<A[0]+A[2]&&x+M>A[0]&&S<A[1]+A[3]&&S+w>A[1]))?!1:(this.boxes.push([x,S,M,w]),b.bg?(i.fillStyle=b.bg,i.beginPath(),i.roundRect(x,S,M,w,5),i.fill()):(i.strokeStyle="rgba(255,255,255,.95)",i.lineWidth=3.5,i.strokeText(g,x+5,S+w-6)),i.fillStyle=b.col||"#14181d",i.fillText(g,x+5,S+w-6),!0)},m=this.o.route?.();if(m){c(m.line,"#fff",9),c(m.line,"#1a73ff",5.5);for(let g of m.legs)g.kind==="lift"&&c(g.line,"#ffcf33",3,[7,7])}for(let g of this.o.marks(e)){let[y,_]=this.px(g.x,g.z);(y<-60||_<-60||y>n+60||_>r+60)&&g.kind!=="friend"||this.mark(g,y,_,v,e)}for(let g of f)if(this.s<14){let y=g.line.at(-1),[_,b]=this.px(y[0],y[1]);v(g.name,_,b-13,{bg:"#c9391a",col:"#fff",px:11})}if(this.s<5){for(let g of d)if(g.name){let y=g.line,_=y.length>>1,[b,M]=this.px((y[_][0]+y[_-1<0?0:_-1][0])/2,(y[_][1]+y[_-1<0?0:_-1][1])/2);v(g.name,b,M,{px:11.5,col:i0[g.d]})}}this.scale()}mark(t,e,i,n,r){let{g:o,W:a,Hh:l}=this;if(t.kind==="me"){let h=r%2/2;o.fillStyle=`rgba(26,115,255,${.32*(1-h)})`,o.beginPath(),o.arc(e,i,9+17*h,0,7),o.fill();let c=t.yaw+Math.PI,u=34,p=o.createRadialGradient(e,i,6,e,i,u);p.addColorStop(0,"rgba(26,115,255,.65)"),p.addColorStop(1,"rgba(26,115,255,0)"),o.fillStyle=p,o.beginPath(),o.moveTo(e,i),o.arc(e,i,u,c-Math.PI/2-.5,c-Math.PI/2+.5),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(e,i,9.5,0,7),o.fill(),o.fillStyle="#1a73ff",o.beginPath(),o.arc(e,i,6.5,0,7),o.fill(),this.boxes.push([e-10,i-10,20,20])}else if(t.kind==="friend"){let h=ei(e,20,a-20),c=ei(i,20,l-20),u=h!==e||c!==i;o.fillStyle="rgba(10,25,50,.35)",o.beginPath(),o.arc(h,c+2,17,0,7),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(h,c,17,0,7),o.fill(),o.fillStyle=t.col,o.beginPath(),o.arc(h,c,14,0,7),o.fill(),o.fillStyle="#fff",o.font="750 13px system-ui",o.textAlign="center",o.fillText(t.name.replace(/[^A-Za-z0-9]/g," ").trim().split(/\s+/).map(p=>p[0]).join("").slice(0,2).toUpperCase(),h,c+4.7),o.textAlign="left",this.boxes.push([h-17,c-17,34,34]),u||n(t.name,h,c+28,{must:!0,bg:"rgba(12,26,50,.88)",col:"#fff",px:12.5}),t.at=[h,c]}else if(t.kind==="pin"){let h=Math.max(0,1-(r-t.t)*4),c=i-26*h*h;o.fillStyle="rgba(10,25,50,.35)",o.beginPath(),o.ellipse(e,i,6,3,0,0,7),o.fill(),o.fillStyle="#e0271c",o.strokeStyle="#fff",o.lineWidth=2,o.beginPath(),o.moveTo(e,c),o.bezierCurveTo(e-4,c-11,e-13,c-15,e-13,c-25),o.arc(e,c-25,13,Math.PI,0),o.bezierCurveTo(e+13,c-15,e+4,c-11,e,c),o.fill(),o.stroke(),o.fillStyle="#fff",o.beginPath(),o.arc(e,c-25,4.6,0,7),o.fill(),this.boxes.push([e-14,i-40,28,42])}else{if(this.s>9)return;o.fillStyle=t.kind==="park"?"#f08a00":"#5b3418",o.strokeStyle="#fff",o.lineWidth=2,o.beginPath(),o.roundRect(e-9,i-9,18,18,5),o.fill(),o.stroke(),o.fillStyle="#fff",o.beginPath(),t.kind==="park"?(o.moveTo(e-5,i+4),o.lineTo(e,i-5),o.lineTo(e+5,i+4)):(o.moveTo(e-6,i),o.lineTo(e,i-5.5),o.lineTo(e+6,i),o.lineTo(e+4,i),o.lineTo(e+4,i+5),o.lineTo(e-4,i+5),o.lineTo(e-4,i)),o.fill(),this.boxes.push([e-10,i-10,20,20]),this.s<6&&n(t.name,e,i+18,{bg:"rgba(255,255,255,.92)",px:11.5})}}scale(){let{g:t,Hh:e}=this,i=[50,100,200,500,1e3,2e3,5280,10560].find(a=>a*.3048/this.s>46)||10560,n=i*.3048/this.s,r=e-10;t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.moveTo(10,r),t.lineTo(10+n,r),t.stroke(),t.strokeStyle="#14181d",t.lineWidth=2,t.stroke(),t.font="650 11px system-ui",t.lineWidth=3,t.strokeStyle="#fff";let o=i<5280?i+" ft":i/5280+" mi";t.strokeText(o,11,r-6),t.fillStyle="#14181d",t.fillText(o,11,r-6)}};var xM=(s,t,e)=>Math.min(e,Math.max(t,s));var Rc=class{constructor(t=0){this.best=t,this.reset(),this.state="ready"}reset(){this.T=[{x:150,w:130}],this.bits=[],this.n=0,this.row=0,this.t=0,this.cam=0,this.drop=null,this.state="play",this.flash=0,this.record=!1,this.side=1}get w(){return this.T.at(-1).w}get x(){let t=150-this.w/2+14,e=Math.min(3.5,1.35+this.n*.045);return 150+Math.sin(this.t*e+(this.side>0?-1.4:1.4))*Math.min(t,118)}tap(){return this.state!=="play"?(this.reset(),"start"):this.drop?null:(this.drop={x:this.x,y:150,v:60},"drop")}step(t){this.t+=t,this.flash=Math.max(0,this.flash-t*2.4),this.cam+=(Math.max(0,this.n-4)*30-this.cam)*Math.min(1,t*5);for(let i of this.bits)i.v+=900*t,i.y-=i.v*t,i.x+=i.vx*t,i.r+=i.vr*t;if(this.bits=this.bits.filter(i=>i.y>-900),!this.drop)return null;let e=this.drop;return e.v+=1500*t,e.y-=e.v*t,e.y<=0?this.land(e.x):null}land(t){let e=this.T.at(-1),i=t-e.x,n=Math.abs(i);this.drop=null,this.side=-this.side,this.t=0;let r=(this.n+1)*30,o=(h,c,u)=>this.bits.push({x:h,w:c,y:r,v:0,vx:u*40,vr:u*1.6,r:0,n:this.n+1});if(n>=e.w-3)return o(t,e.w,Math.sign(i)),this.state="over",this.record=this.n>this.best,this.best=Math.max(this.best,this.n),"over";if(this.n++,n<Math.max(3.2,e.w*.035))return this.row++,this.flash=1,this.T.push({x:e.x,w:Math.min(130,e.w+(this.row>2?7:0))}),"perfect";this.row=0;let a=e.w-n,l=e.x+i/2;return this.T.push({x:l,w:a}),o(l+Math.sign(i)*e.w/2,n,Math.sign(i)),"floor"}},Wf=s=>`hsl(${(205+s*9)%360} `;function n0(s,t,e,i){let n=Math.min(t/300,e/480),r=t;s.save();let o=e-46*n+i.cam*n,a=xM(i.cam/900,0,1),l=s.createLinearGradient(0,0,0,e),h=(d,f)=>d.map((v,m)=>Math.round(v+(f[m]-v)*a));if(l.addColorStop(0,`rgb(${h([74,144,226],[16,20,58])})`),l.addColorStop(1,`rgb(${h([205,229,250],[214,112,120])})`),s.fillStyle=l,s.fillRect(0,0,t,e),s.translate((r-300*n)/2,0),a>.3){s.fillStyle=`rgba(255,255,255,${a-.3})`;for(let d=0;d<40;d++)s.fillRect(d*97%300*n,d*61%400*n*.8,1.6*n,1.6*n)}let c=(d,f,v)=>{s.fillStyle=v,s.beginPath(),s.moveTo(-400*n,e);for(let m=-400;m<=700;m+=10)s.lineTo(m*n,o-d*n-(Math.abs((m*f+640)%120-60)*.9+Math.sin(m*.09)*5)*n+i.cam*n*-.55);s.lineTo(700*n,e),s.fill()};c(56,1,`rgba(236,243,252,${1-a*.5})`),c(20,1.35,`rgba(178,204,232,${1-a*.5})`),s.fillStyle="#eef4fb",s.fillRect(-400*n,o,1100*n,e);let u=(d,f,v,m)=>{let g=(d-v/2)*n,y=o-(f+30)*n,_=v*n,b=30*n,M=7*n;s.fillStyle=Wf(m)+"58% 40%)",s.beginPath(),s.moveTo(g+_,y),s.lineTo(g+_+M,y-M*.7),s.lineTo(g+_+M,y+b-M*.7),s.lineTo(g+_,y+b),s.fill(),s.fillStyle=Wf(m)+"72% 76%)",s.beginPath(),s.moveTo(g,y),s.lineTo(g+M,y-M*.7),s.lineTo(g+_+M,y-M*.7),s.lineTo(g+_,y),s.fill(),s.fillStyle=Wf(m)+"64% 57%)",s.fillRect(g,y,_,b),s.fillStyle="rgba(0,0,0,.12)",s.fillRect(g,y+b-3*n,_,3*n);let w=Math.floor((v-6)/16);for(let x=0;x<w;x++)s.fillStyle=(m*7+x*5)%4?"#fff3c4":"rgba(20,40,70,.55)",s.fillRect(g+(_-w*16*n)/2+(x*16+4)*n,y+8*n,8*n,12*n)};i.T.forEach((d,f)=>{f*30>i.cam-90&&u(d.x,f*30,d.w,f)});for(let d of i.bits)s.save(),s.translate(d.x*n,o-(d.y+30/2)*n),s.rotate(d.r*.6),s.translate(-d.x*n,-(o-(d.y+30/2)*n)),u(d.x,d.y,d.w,d.n),s.restore();if(i.flash>0){let d=i.T.at(-1);s.strokeStyle=`rgba(255,255,255,${i.flash})`,s.lineWidth=3*n;let f=(1-i.flash)*16;s.strokeRect((d.x-d.w/2-f)*n,o-((i.n+1)*30+f)*n,(d.w+f*2)*n,(30+f*2)*n)}if(i.state==="play"){let d=i.drop,f=d?d.x:i.x,v=(i.n+1)*30+(d?d.y:150),m=o-(v+30)*n;s.strokeStyle="rgba(20,30,50,.75)",s.lineWidth=2*n;let g=i.x;s.beginPath(),s.moveTo(150*n,-20),s.lineTo(g*n,o-((i.n+1)*30+150+30+16)*n),d||(s.lineTo((f-i.w*.35)*n,m),s.moveTo(g*n,o-((i.n+1)*30+150+30+16)*n),s.lineTo((f+i.w*.35)*n,m)),s.stroke(),u(f,v,i.w,i.n+1)}s.textAlign="center";let p=(d,f,v,m="#fff")=>{s.font=`800 ${v*n}px "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif`,s.lineWidth=v*n*.16,s.strokeStyle="rgba(16,28,56,.55)",s.strokeText(d,150*n,f),s.fillStyle=m,s.fillText(d,150*n,f)};i.state==="ready"?(p("One More Floor",e*.2,34),p("Tap to drop each floor",e*.2+30*n,17)):p(i.n,e*.13+30*n,52),i.state==="play"&&i.row>1&&p(`Perfect x${i.row}`,e*.13+54*n,18,"#ffe27a"),i.state==="over"&&(p(i.record?"New best!":"It fell!",e*.13+66*n,30,"#ffe27a"),p(`Best ${i.best}`,e*.13+92*n,18),p("Tap to build again",e*.13+116*n,16)),s.textAlign="left",s.restore()}var ss=(s,t,e)=>Math.min(e,Math.max(t,s)),s0='"Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif',Pc={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]},vo=class{constructor(t=0,e=Math.random){this.best=t,this.rnd=e,this.n=0,this.record=!1,this.t=0,this.reset(),this.state="ready"}tap(){return this.state==="play"?null:(this.n=0,this.record=!1,this.t=0,this.reset(),this.state="play","start")}end(){return this.state="over",this.record=this.n>this.best,this.best=Math.max(this.best,this.n),"over"}},qf=class extends vo{get mode(){return"drag"}reset(){this.x=150,this.v=0,this.y=0,this.next=330,this.way=150,this.want=150,this.L=[],this.row=0,this.gates=0,this.trail=[],this.aim=null,this.flash=0}get speed(){return Math.min(330,135+this.y*.012)}drag(t){this.aim=t}up(){this.aim=null}key(){}spawn(){let t=this.rnd;this.row++,Math.abs(this.want-this.way)<6&&(this.want=45+t()*210),this.way+=ss(this.want-this.way,-30,30);let e=this.next,i=Math.max(27,46-this.row*.12);if(this.row%9===0)this.L.push({k:"gate",x:ss(this.way,40,260),y:e,w:27});else for(let n=0;n<3;n++){let r=8+t()*284;Math.abs(r-this.way)>i&&this.L.push({k:t()<.13?"rock":"tree",x:r,y:e+t()*16,s:.8+t()*.5})}this.next+=54}step(t,e={}){if(this.t+=t,this.flash=Math.max(0,this.flash-t*2),this.state!=="play")return null;let i=(e.right?1:0)-(e.left?1:0);for(this.aim!==null&&(i=ss((this.aim-this.x)/22,-1,1)),this.v+=(i*(150+this.speed*.42)-this.v)*Math.min(1,t*9),this.x=ss(this.x+this.v*t,9,291),this.y+=this.speed*t;this.next<this.y+560;)this.spawn();this.trail.push([this.x,this.y]),this.trail.length>46&&this.trail.shift(),this.L=this.L.filter(r=>r.y>this.y-170),this.n=Math.floor(this.y/60)+this.gates*10;let n=null;for(let r of this.L){let o=r.y-this.y;if(r.k==="gate")o<=0&&!r.past&&(r.past=!0,Math.abs(r.x-this.x)<r.w&&(r.got=!0,this.gates++,this.n+=10,this.flash=1,n="gate"));else if(Math.abs(o)<8&&Math.abs(r.x-this.x)<(r.k==="tree"?8.5*r.s:11)+3)return this.end()}return n}draw(t){let e=120-this.y;t.fillStyle="#f3f8fd",t.fillRect(-400,-200,1100,1e3),t.fillStyle="rgba(150,185,225,.22)";for(let r=0;r<26;r++){let o=((r*83-this.y)%700+700)%700-100;t.beginPath(),t.ellipse(r*137%340-20,o,34,5,.2,0,7),t.fill()}for(let r of[-3.2,3.2])t.strokeStyle="rgba(120,160,210,.75)",t.lineWidth=2,t.beginPath(),this.trail.forEach((o,a)=>t[a?"lineTo":"moveTo"](o[0]+r,o[1]+e)),t.stroke();let i=()=>{t.save(),t.translate(this.x,120),t.rotate(-this.v/420),t.strokeStyle="#1f4f9a",t.lineWidth=2.6,t.lineCap="round";for(let r of[-3.4,3.4])t.beginPath(),t.moveTo(r,-11),t.lineTo(r,13),t.stroke();t.fillStyle="#c93a14",t.beginPath(),t.ellipse(0,-2,7.5,6,0,0,7),t.fill(),t.fillStyle="#14213a",t.beginPath(),t.arc(0,-4,4.4,0,7),t.fill(),t.restore()},n=!1;for(let r of[...this.L].sort((o,a)=>o.y-a.y)){let o=r.y+e;if(!n&&o>120&&(i(),n=!0),o>560)continue;if(r.k==="gate"){let l=r.got?"#1fa35a":"#1f63d8";for(let h of[-r.w,r.w])t.fillStyle="#4a5562",t.fillRect(r.x+h-1.2,o-24,2.4,26),t.fillStyle=l,t.fillRect(r.x+h+(h<0?0:-13),o-24,13,9);continue}if(r.k==="rock"){t.fillStyle="#6d7785",t.beginPath(),t.moveTo(r.x-12,o+3),t.lineTo(r.x-7,o-8),t.lineTo(r.x+3,o-11),t.lineTo(r.x+12,o+3),t.fill(),t.fillStyle="#fff",t.beginPath(),t.moveTo(r.x-7,o-8),t.lineTo(r.x+3,o-11),t.lineTo(r.x+6,o-6),t.lineTo(r.x-1,o-5),t.fill();continue}let a=r.s;t.fillStyle="rgba(110,150,200,.35)",t.beginPath(),t.ellipse(r.x+7*a,o+2,13*a,4*a,0,0,7),t.fill(),t.fillStyle="#5b3d25",t.fillRect(r.x-2*a,o-5*a,4*a,8*a);for(let l=0;l<3;l++){let h=(15-l*3.6)*a,c=o-(4+l*10)*a;t.fillStyle=["#1c5a40","#22694a","#2a7a56"][l],t.beginPath(),t.moveTo(r.x-h,c),t.lineTo(r.x,c-18*a),t.lineTo(r.x+h,c),t.fill(),t.fillStyle="rgba(255,255,255,.85)",t.beginPath(),t.moveTo(r.x-h*.45,c-9.8*a),t.lineTo(r.x,c-18*a),t.lineTo(r.x+h*.28,c-13*a),t.lineTo(r.x-h*.05,c-11*a),t.fill()}}n||i(),this.flash>0&&Hs(t,"+10",90,22,`rgba(31,163,90,${this.flash})`,0,this.x)}},Xf=class extends vo{get mode(){return"swipe"}reset(){this.W=15,this.H=20,this.B=[[7,10],[6,10],[5,10]],this.d=[1,0],this.q=[],this.acc=0,this.food()}food(){let t,e=0;do t=[this.rnd()*this.W|0,this.rnd()*this.H|0];while(this.B.some(i=>i[0]===t[0]&&i[1]===t[1])&&e++<2e3);this.f=t}key(t){let e=Pc[t],i=this.q.at(-1)||this.d;!e||this.state!=="play"||this.q.length>1||e[0]===-i[0]&&e[1]===-i[1]||e[0]===i[0]&&e[1]===i[1]||this.q.push(e)}get rate(){return Math.min(12,5.5+this.n*.13)}step(t){if(this.t+=t,this.state!=="play")return null;this.acc+=t*this.rate;let e=null;for(;this.acc>=1&&this.state==="play";)this.acc-=1,e=this.go()||e;return e}go(){this.d=this.q.shift()||this.d;let t=[this.B[0][0]+this.d[0],this.B[0][1]+this.d[1]],e=t[0]===this.f[0]&&t[1]===this.f[1],i=e?this.B:this.B.slice(0,-1);return t[0]<0||t[1]<0||t[0]>=this.W||t[1]>=this.H||i.some(n=>n[0]===t[0]&&n[1]===t[1])?this.end():(this.B.unshift(t),e?(this.n++,this.food(),"eat"):(this.B.pop(),null))}draw(t){t.fillStyle="#b9d2ee",t.fillRect(-400,-200,1100,1e3);let e=20,i=62;t.fillStyle="#f4f9fe",t.beginPath(),t.roundRect(-3,i-3,306,406,8),t.fill(),t.fillStyle="rgba(160,192,228,.20)";for(let r=0;r<this.W;r++)for(let o=0;o<this.H;o++)(r+o)%2&&t.fillRect(r*e,i+o*e,e,e);{let[r,o]=[this.f[0]*e+10,i+this.f[1]*e+10],a=Math.sin(this.t*5)*.8;t.fillStyle="#d8421c",t.beginPath(),t.roundRect(r-6.5,o-4+a,12,11,2.5),t.fill(),t.strokeStyle="#d8421c",t.lineWidth=2,t.beginPath(),t.arc(r+6.5,o+1+a,3,-1.5,1.5),t.stroke(),t.fillStyle="#5b3418",t.beginPath(),t.ellipse(r-.5,o-4+a,6,2,0,0,7),t.fill(),t.strokeStyle="rgba(90,110,140,.55)",t.lineWidth=1.2;for(let l of[-3,1.5])t.beginPath(),t.moveTo(r+l,o-7+a),t.quadraticCurveTo(r+l+2.5,o-9.5+a,r+l,o-12+a),t.stroke()}let n=["#c93a14","#1f63b5","#e8b21c","#1f8a5a","#7a2f8f","#1b8a9a","#d6548a","#e8751a"];for(let r=this.B.length-1;r>=0;r--){let[o,a]=[this.B[r][0]*e+10,i+this.B[r][1]*e+10];if(r){let h=this.B[r-1];t.strokeStyle="rgba(60,90,130,.35)",t.lineWidth=3,t.beginPath(),t.moveTo(o,a),t.lineTo(h[0]*e+10,i+h[1]*e+10),t.stroke()}t.fillStyle=n[r%8],t.beginPath(),t.roundRect(o-8,a-7,16,15,6),t.fill(),t.fillStyle=r?"#eef2f6":"#14213a",t.beginPath(),t.arc(o,a-2,5.4,0,7),t.fill(),t.fillStyle="#ff9d3a";let l=r?[this.B[r-1][0]-this.B[r][0],this.B[r-1][1]-this.B[r][1]]:this.d;t.beginPath(),t.ellipse(o+l[0]*3,a-2+l[1]*3,l[0]?1.8:3.8,l[0]?3.8:1.8,0,0,7),t.fill()}}},Yf=class extends vo{get mode(){return"swipe"}reset(){this.C=Array(16).fill(null),this.anim=1,this.top=2,this.add(),this.add();for(let t of this.C)t&&(t.from=null)}add(){let t=this.C.map((e,i)=>e?-1:i).filter(e=>e>=0);t.length&&(this.C[t[this.rnd()*t.length|0]]={v:this.rnd()<.9?2:4,from:null,born:!0})}slide(t){let[e,i]=Pc[t],n=Array(16).fill(null),r=!1,o=0;for(let a=0;a<4;a++){let l=u=>e?a*4+(e<0?u:3-u):(i<0?u:3-u)*4+a,h=0,c=null;for(let u=0;u<4;u++){let p=l(u),d=this.C[p];d&&(c&&c.v===d.v&&!c.two?(c.v*=2,c.two=p,c.old=c.v/2,o+=c.v,r=!0):(c={v:d.v,from:p},n[l(h)]=c,l(h)!==p&&(r=!0),h++))}}return{out:n,moved:r,won:o}}key(t){if(this.state!=="play"||!Pc[t])return null;let{out:e,moved:i,won:n}=this.slide(t);return i?(this.C=e,this.n+=n,this.anim=0,this.add(),this.top=Math.max(...this.C.map(r=>r?r.v:0)),this.say=n?"merge":"slide",Object.keys(Pc).some(r=>this.slide(r).moved)||(this.stuck=!0),this.say):null}step(t){this.t+=t,this.anim=Math.min(1,this.anim+t*8);let e=this.say||null;return this.say=null,this.stuck&&this.anim===1?(this.stuck=!1,this.end()):e}draw(t){let e=t.createLinearGradient(0,-100,0,560);e.addColorStop(0,"#24477e"),e.addColorStop(1,"#8fb7e4"),t.fillStyle=e,t.fillRect(-400,-200,1100,1e3),t.fillStyle="rgba(255,255,255,.16)",t.beginPath(),t.moveTo(-400,700);for(let l=-400;l<=700;l+=50)t.lineTo(l,430-Math.abs(Math.sin(l*.021))*90);t.lineTo(700,700),t.fill();let i=104,n=72,r=l=>[6+l%4*n,i+(l>>2)*n];t.fillStyle="rgba(10,28,60,.42)",t.beginPath(),t.roundRect(0,i-6,300,300,12),t.fill();for(let l=0;l<16;l++){let[h,c]=r(l);t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.roundRect(h+2,c+2,68,68,9),t.fill()}let o=1-(1-this.anim)**3,a=(l,h,c,u)=>{let p=Math.log2(l),d=[205,200,192,170,140,48,34,18,352,325,290,262][(p-1)%12],f=p<3?90-p*6:52;t.save(),t.translate(h+36,c+36),t.scale(u,u),t.fillStyle=`hsl(${d} ${p<3?55:78}% ${f}%)`,t.beginPath(),t.roundRect(-34,-34,68,68,9),t.fill(),t.save(),t.clip(),t.fillStyle=`hsl(${d} 60% ${f-11}%)`;let v=Math.min(27,10+p*2.4);t.beginPath(),t.moveTo(-40,40),t.lineTo(-10,34-v),t.lineTo(6,38-v*.45),t.lineTo(18,34-v*.75),t.lineTo(44,40),t.fill(),t.fillStyle="rgba(255,255,255,.85)",t.beginPath(),t.moveTo(-10,34-v),t.lineTo(-16,41-v),t.lineTo(-9,39-v),t.lineTo(-5,42-v),t.fill(),t.restore(),t.fillStyle=p<3?"#1d3557":"#fff",t.textAlign="center",t.textBaseline="middle",t.font=`800 ${l<100?30:l<1e3?25:20}px ${s0}`,t.fillText(l,0,-4),t.restore()};this.C.forEach((l,h)=>{if(!l)return;let[c,u]=r(h);if(l.from===null||l.from===void 0)return a(l.v,c,u,l.born?Math.max(.05,o):1);let[p,d]=r(l.from),f=(v,m)=>v+(m-v)*o;if(l.two!==void 0&&this.anim<1){let[v,m]=r(l.two);a(l.old,f(v,c),f(m,u),1),a(l.old,f(p,c),f(d,u),1)}else a(l.v,f(p,c),f(d,u),1)}),t.textBaseline="alphabetic"}},$f=class extends vo{get mode(){return"drag"}reset(){this.level=0,this.lives=3,this.bits=[],this.wall()}wall(){this.level++,this.I=[];let t=Math.min(8,4+this.level);for(let e=0;e<t;e++)for(let i=0;i<7;i++){let n=this.level%3;n===2&&(i+e)%4===3||n===0&&Math.abs(i-3)>e%5+1||this.I.push({x:9+i*41,y:74+e*19,h:e<this.level-1?2:1,c:e})}this.serve()}serve(){this.px=this.px??150,this.aim=null,this.ball={x:this.px,y:420,vx:0,vy:0},this.held=.7}get speed(){return Math.min(430,235+this.level*18+(this.hits||0)*.6)}drag(t){this.aim=t}up(){this.aim=null}key(){}step(t,e={}){this.t+=t;for(let a of this.bits)a.vy+=500*t,a.x+=a.vx*t,a.y+=a.vy*t,a.l-=t;if(this.bits=this.bits.filter(a=>a.l>0),this.state!=="play")return null;let i=(e.right?1:0)-(e.left?1:0);this.aim!==null&&(this.px+=ss(this.aim-this.px,-900*t,900*t)),this.px=ss(this.px+i*330*t,32,268);let n=this.ball;if(this.held>0){if(n.x=this.px,this.held-=t,this.held<=0){let a=(this.rnd()-.5)*.9;n.vx=Math.sin(a)*this.speed,n.vy=-Math.cos(a)*this.speed}return null}let r=null,o=Math.ceil(this.speed*t/4);for(let a=0;a<o&&(r=this.move(t/o)||r,!(this.state!=="play"||this.held>0));a++);return r}move(t){let e=this.ball,i=6;e.x+=e.vx*t,e.y+=e.vy*t;let n=null;if(e.x<i&&(e.x=i,e.vx=Math.abs(e.vx)),e.x>300-i&&(e.x=300-i,e.vx=-Math.abs(e.vx)),e.y<58+i&&(e.y=58+i,e.vy=Math.abs(e.vy)),e.vy>0&&e.y>426&&e.y<440&&Math.abs(e.x-this.px)<38){let r=ss((e.x-this.px)/34,-1,1)*1.05;e.vx=Math.sin(r)*this.speed,e.vy=-Math.cos(r)*this.speed,e.y=426,n="pad"}for(let r=0;r<this.I.length;r++){let o=this.I[r],a=ss(e.x,o.x,o.x+38),l=ss(e.y,o.y,o.y+16),h=e.x-a,c=e.y-l;if(h*h+c*c>i*i)continue;let u=Math.min(e.x+i-o.x,o.x+38+i-e.x),p=Math.min(e.y+i-o.y,o.y+16+i-e.y);if(u<p?e.vx=Math.abs(e.vx)*(e.x<o.x+19?-1:1):e.vy=Math.abs(e.vy)*(e.y<o.y+8?-1:1),Math.abs(e.vy)<this.speed*.2&&(e.vy=this.speed*.2*(Math.sign(e.vy)||1)),o.h--,this.hits=(this.hits||0)+1,this.n+=1,n="crack",o.h<=0){this.I.splice(r,1),this.n+=4;for(let d=0;d<7;d++)this.bits.push({x:o.x+this.rnd()*38,y:o.y+this.rnd()*16,vx:(this.rnd()-.5)*170,vy:-this.rnd()*120,l:.7,s:2+this.rnd()*4});n="smash"}break}return this.I.length?e.y>500?--this.lives<=0?this.end():(this.serve(),"drop"):n:(this.n+=25,this.wall(),"clear")}draw(t){let e=t.createLinearGradient(0,-100,0,560);e.addColorStop(0,"#0d2447"),e.addColorStop(1,"#2f6fae"),t.fillStyle=e,t.fillRect(-400,-200,1100,1e3),t.fillStyle="rgba(255,255,255,.08)",t.fillRect(0,58,300,400),t.fillStyle="rgba(255,255,255,.35)",t.fillRect(0,56,300,2);for(let r of this.I){let o=196+r.c*5;t.fillStyle=r.h>1?`hsl(${o} 45% 62%)`:`hsl(${o} 85% 80%)`,t.beginPath(),t.roundRect(r.x,r.y,38,16,3),t.fill(),t.fillStyle="rgba(255,255,255,.65)",t.beginPath(),t.moveTo(r.x+3,r.y+3),t.lineTo(r.x+22,r.y+3),t.lineTo(r.x+8,r.y+8),t.lineTo(r.x+3,r.y+8),t.fill(),r.h>1&&(t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=1.5,t.strokeRect(r.x+1.5,r.y+1.5,35,13))}t.fillStyle="#d9efff";for(let r of this.bits)t.globalAlpha=ss(r.l*1.6,0,1),t.fillRect(r.x,r.y,r.s,r.s);t.globalAlpha=1;let i=this.px;t.fillStyle="#e0471c",t.beginPath(),t.moveTo(i-36,428),t.quadraticCurveTo(i-30,434,i-22,434),t.lineTo(i+22,434),t.quadraticCurveTo(i+30,434,i+36,428),t.quadraticCurveTo(i+32,441,i+22,441),t.lineTo(i-22,441),t.quadraticCurveTo(i-32,441,i-36,428),t.fill(),t.fillStyle="#ffcf33",t.fillRect(i-13,435.5,8,4),t.fillRect(i+5,435.5,8,4);let n=this.ball;if(t.fillStyle="#fff",t.beginPath(),t.arc(n.x,n.y,6,0,7),t.fill(),t.fillStyle="rgba(120,165,215,.5)",t.beginPath(),t.arc(n.x+1.5,n.y+1.8,3.8,0,7),t.fill(),this.state==="play")for(let r=0;r<this.lives;r++)t.fillStyle="#fff",t.beginPath(),t.arc(12+r*15,44,5,0,7),t.fill()}},Hs=(s,t,e,i,n="#fff",r=1,o=150)=>{s.textAlign="center",s.textBaseline="alphabetic",s.font=`800 ${i}px ${s0}`,r&&(s.lineJoin="round",s.lineWidth=i*.18,s.strokeStyle="rgba(16,28,56,.6)",s.strokeText(t,o,e)),s.fillStyle=n,s.fillText(t,o,e)},Na={trees:[qf,"Tree Dodge",["Left and right to steer","Blue gates: 10 points"],"You hit something!"],line:[Xf,"Lift Line",["Steer the line to the hot chocolate","Don't bump into anyone"],"Bump!"],peaks:[Yf,"Peaks",["Slide the tiles any way","Two the same make a bigger one"],"No moves left"],ice:[$f,"Ice Breaker",["Left and right to move the board","Smash all the ice"],"All out of snowballs"]},Zf=(s,t)=>{let e=Math.min(s/312,t/488);return{k:e,x:(s-300*e)/2,y:Math.max(0,(t-480*e)*.5)}};function r0(s,t,e,i,n,r){let[,o,a,l]=Na[n],{k:h,x:c,y:u}=Zf(t,e);if(s.setTransform(h,0,0,h,c,u),i.draw(s),i.state==="play")Hs(s,i.n.toLocaleString(),n==="peaks"?74:46,34);else{s.fillStyle="rgba(10,26,54,.55)",s.fillRect(-400,-300,1100,1300);let p=i.state==="over";Hs(s,p?i.record?"New best!":l:o,170,p?29:40,p?"#ffe27a":"#fff"),p?(Hs(s,i.n.toLocaleString(),232,52),Hs(s,"Best "+i.best.toLocaleString(),262,18)):(a.forEach((d,f)=>Hs(s,d,206+f*24,16)),i.best&&Hs(s,"Best "+i.best.toLocaleString(),266,16,"#ffe27a")),Hs(s,r?p?"Tap to play again":"Tap to start":p?"Space to play again":"Space to start",312,18)}s.setTransform(1,0,0,1,0,0)}var dr=(s,t,e)=>Math.min(e,Math.max(t,s)),Ws=(s,t,e)=>(e=dr((e-s)/(t-s),0,1),e*e*(3-2*e)),ws=(s=0,t=0,e=0)=>new G(s,t,e),ie=(s,t,e,i)=>{let n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),i&&(n.onclick=i),n},Ic=["#8a3ffc","#d02670","#0f8a5f","#c4561a","#1a6fc4","#a8322d","#5b6b2f"],yo={maps:["Maps","#1f9d55","#1673c9","M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z"],find:["Find Friends","#ff9d2e","#f0602a","M8.5 11a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zm7.6.6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 13C5 13 2 15 2 18v2h13v-2c0-3-3-5-6.5-5zm7.6.6c-.6 0-1.1.1-1.6.2 1.4 1.1 2.2 2.6 2.2 4.2v2H22v-1.7c0-2.7-2.7-4.7-5.9-4.7z"],party:["Party","#35c46a","#12954a","M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4.5V17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"],floors:["Floors","#5a78f0","#8a3fd6","M7 21h10v-5H7zM8.5 15h9v-5h-9zM6.5 9h9V4h-9z"],trees:["Tree Dodge","#3fbf86","#137a56","M12 1.5L6.5 9H9l-4 5.5h3L4 20h6.5v2.5h3V20H20l-4-5.5h3L15 9h2.5z"],line:["Lift Line","#ffc43a","#ef8412","M3 4h13a4.5 4.5 0 0 1 0 9H8a1.5 1.5 0 0 0 0 3h13v4H8a5.5 5.5 0 0 1 0-11h8a.5.5 0 0 0 0-1H3z"],peaks:["Peaks","#4aa3f0","#2151b8","M1.5 20L9 6l3.6 6.6L15 9l7.5 11z"],ice:["Ice Breaker","#59d3ea","#1a86c4","M2 3h6v4H2zM9 3h6v4H9zM16 3h6v4h-6zM2 8.5h6v4H2zM16 8.5h6v4h-6zM12 11.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM5 18.5h14v3H5z"]},Jf=["floors",...Object.keys(Na)],Da={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down"},ka=(s,t=24)=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),i=document.createElementNS("http://www.w3.org/2000/svg","path");return e.setAttribute("viewBox",`0 0 ${t} ${t}`),e.setAttribute("aria-hidden","true"),i.setAttribute("d",s),e.append(i),e},vM="M12 2l7 8h-4.5v12h-5V10H5z",yM=s=>s<90?"1 min":Math.round(s/60)+" min",_M=s=>Math.atan2(Math.sin(s),Math.cos(s)),Lc=class{constructor(t){this.g=t,this.t=0,this.want=!1,this.app=null,this.fov=60,this.wait=0,this.easy=!1,this.routes=null,this.guide=null,this.game=new Rc(t.best("floors")),this.games=Object.fromEntries(Object.entries(Na).map(([l,[h]])=>[l,new h(t.best(l))])),this.held={},this.cv={};let e=this.root=ie("div");e.id="phone",e.hidden=!0,e.setAttribute("role","dialog"),e.setAttribute("aria-label","Your phone"),this.scr=ie("div","scr"),this.paper=document.createElement("canvas"),this.paper.width=540,this.paper.height=1100,this.paint(),this.paper.className="paper";let i=ie("div","stat");i.append(this.clock=ie("b","",""),ie("span","isle"),this.sig=ie("span","sig")),this.sig.append(ka("M1 17h3v4H1zM6 13h3v8H6zM11 8h3v13h-3zM16 3h3v18h-3z"),ka("M2 7h17v10H2zM20 10h2v4h-2z"));let n=this.home=ie("div","home"),r=ie("div","wid");r.append(this.big=ie("div","big"),this.sub=ie("div","sub"));let o=ie("div","grid");this.icons={};for(let[l,[h,c,u,p]]of Object.entries(yo)){let d=ie("button","app"),f=ie("span","ic");f.style.background=`linear-gradient(${c},${u})`,f.append(ka(p)),d.append(f,ie("span","nm",h)),d.onclick=()=>this.open(l),o.append(d),this.icons[l]=d}n.append(r,o),this.views={maps:this.mapsApp(),find:this.findApp(),party:ie("div","pg partyapp"),floors:this.floorsApp(),...Object.fromEntries(Object.keys(Na).map(l=>[l,this.gameApp(l)]))};let a=this.bye=ie("button","bar",void 0,()=>this.back());a.append(ie("i")),a.setAttribute("aria-label","Home, or put the phone away"),this.scr.append(this.paper,n,...Object.values(this.views),i,a);for(let l of Object.values(this.views))l.hidden=!0;e.append(this.scr),document.body.append(e),this.tex=document.createElement("canvas"),this.map=new ds(this.tex),this.map.generateMipmaps=!1,this.map.minFilter=si,t.body.phone=new lo({...t.shared},null,this.map),t.body.root.add(t.body.phone.root),t.body.phone.root.visible=!1;for(let l of t.body.phone.root.children)l.layers.enable(0);this.arrows(),t.nav.append(this.nA=ie("div","arr"),this.nT=ie("div","txt"),this.nX=ie("button","","End",()=>this.end())),this.nA.append(ka(vM)),this.nX.setAttribute("aria-label","End directions"),this.nT.append(this.n1=ie("b"),this.n2=ie("span")),addEventListener("pointerdown",l=>{this.t===1&&this.want&&l.target===t.view&&this.shut()}),addEventListener("resize",()=>{this.t>0&&this.fit()}),addEventListener("keyup",l=>{Da[l.code]&&(this.held[Da[l.code]]=0)}),addEventListener("blur",()=>{this.held={}})}get on(){return this.want||this.t>0}get playing(){return Jf.includes(this.app)}toggle(){this.want?this.shut():(this.want=!0,this.wait=0,this.told2=!1,this.fit(),this.picture())}shut(){this.want=!1,document.activeElement&&this.root.contains(document.activeElement)&&document.activeElement.blur()}drop(){this.want=!1,this.t=0,this.done()}back(){this.app?this.close():this.shut()}done(){this.root.hidden=!0,this.g.view.style.filter="",document.body.classList.remove("phone","phoneup"),this.app&&this.close(!0)}fit(){let t=innerWidth,e=innerHeight,i=this.wide=t>e&&e<640,n,r;i?(r=e-14,n=Math.min(t-24,r*2.05)):(r=Math.min(e-(t<560?12:40),860),n=Math.min(t-12,r*(t<560?.62:.5))),this.w=Math.round(n),this.h=Math.round(r),this.root.style.width=this.w+"px",this.root.style.height=this.h+"px",this.root.classList.toggle("wide",i),this.root.style.setProperty("--u",Math.min(this.w,this.h)/380),this.g.body.wide=i;let o=i?this.h/this.w:this.w/this.h;this.g.body.phone.shape(o),this.app&&this.sized()}wall(t){let e=this.paper,i=e.getContext("2d"),n=Math.max(e.width/t.width,e.height/t.height),r=e.width/n,o=e.height/n;i.drawImage(t,(t.width-r)*.5,(t.height-o)/2,r,o,0,0,e.width,e.height);let a=i.createLinearGradient(0,0,0,e.height);a.addColorStop(0,"rgba(8,24,52,.42)"),a.addColorStop(.45,"rgba(8,24,52,.08)"),a.addColorStop(1,"rgba(8,24,52,.38)"),i.fillStyle=a,i.fillRect(0,0,e.width,e.height)}paint(){let t=this.paper,e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,t.height);i.addColorStop(0,"#1b4f9e"),i.addColorStop(.6,"#8db9ea"),i.addColorStop(1,"#e8f2fc"),e.fillStyle=i,e.fillRect(0,0,t.width,t.height),[["#b9d2ee",620,210],["#dfeaf7",760,260],["#f6fafe",930,180]].forEach(([n,r,o],a)=>{e.fillStyle=n,e.beginPath(),e.moveTo(0,1100);for(let l=0;l<=540;l+=6)e.lineTo(l,r-o*Math.abs(Math.sin(l*.006*(a+1)+a*2))-14*Math.sin(l*.07+a));e.lineTo(540,1100),e.fill()})}picture(){let t=this.root.hidden;this.root.hidden=!1,this.root.style.visibility="hidden",this.root.style.transform="none",this.tell();let e=2,i=this.scr.clientWidth,n=this.scr.clientHeight,r=this.tex,o=r.getContext("2d");r.width=(this.wide?n:i)*e,r.height=(this.wide?i:n)*e,this.wide?o.setTransform(0,e,-e,0,n*e,0):o.setTransform(e,0,0,e,0,0);let a=this.paper,l=Math.max(i/a.width,n/a.height);o.drawImage(a,(i-a.width*l)/2,(n-a.height*l)/2,a.width*l,a.height*l);let h=this.scr.getBoundingClientRect(),c=p=>{let d=p.getBoundingClientRect();return[d.left-h.left,d.top-h.top,d.width,d.height]},u=p=>{let[d,f,v,m]=c(p),g=getComputedStyle(p);o.font=`${g.fontWeight} ${g.fontSize} ${g.fontFamily}`,o.fillStyle="#fff",o.textBaseline="middle";let y=g.textAlign==="center";o.textAlign=y?"center":"left",o.fillText(p.textContent,y?d+v/2:d,f+m/2+1)};for(let[p,d]of Object.entries(this.icons)){let[f,v,m,g]=c(d.querySelector(".ic")),y=o.createLinearGradient(0,v,0,v+g);y.addColorStop(0,yo[p][1]),y.addColorStop(1,yo[p][2]),o.fillStyle=y,o.beginPath(),o.roundRect(f,v,m,g,m*.24),o.fill(),o.save(),o.translate(f+m*.2,v+g*.2),o.scale(m*.6/24,m*.6/24),o.fillStyle="#fff",o.fill(new Path2D(yo[p][3])),o.restore(),u(d.querySelector(".nm"))}u(this.big),u(this.sub),u(this.clock);{let[p,d,f,v]=c(this.scr.querySelector(".isle"));o.fillStyle="#05070a",o.beginPath(),o.roundRect(p,d,f,v,v/2),o.fill()}this.map.dispose(),this.map.needsUpdate=!0,this.root.style.visibility="",this.root.hidden=t}tell(){let t=new Date,e=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}).replace(/\s?[AP]M/i,"");this.told!==e&&(this.clock.textContent=this.big.textContent=this.told=e);let i=`${this.g.sky.name} \xB7 ${Math.round(this.g.s.y*3.28084).toLocaleString()} ft`;this.sub.textContent!==i&&(this.sub.textContent=i)}step(t){let e=this.g,i=e.s;if(this.on&&i.down>0&&this.drop(),this.want&&this.t===0)if(e.can())this.wait||(this.wait=0);else return this.wait+=t,this.wait>1.3&&!this.told2&&(this.told2=!0,e.toast("Stopping first","Then your phone comes out")),this.wait>9&&(this.want=!1,e.toast("Still sliding","Find a flatter spot for your phone")),i.phone=!1,e.body.hold=0,this.guiding(t);this.told2=!1,this.dt=t;let n=this.t;n===0&&(this.from=null,this.want&&this.wait&&e.toast(" ","")),this.t=dr(this.t+(this.want?t/oc:-t/ac),0,1),i.phone=this.t>0&&this.want,e.body.hold=this.t,n<.46&&this.t>=.46&&e.sound.hit(.05,900),n<.2&&this.t>=.2&&!i.onFoot&&e.sound.hit(.04,1800),this.t>0?document.body.classList.add("phone"):n>0&&this.done(),this.guiding(t)}camera(t){let e=this.g,i=e.cam,n=e.body.call;if(!this.t||!n)return;let r=e.body.root;r.visible=!0,r.updateMatrixWorld(!0);let o=new jt().multiplyMatrices(r.matrixWorld,n.m),a=ws().setFromMatrixPosition(o),l=Ws(.42,.97,this.t),h=Ws(.04,.66,this.t),c=new ve().setFromRotationMatrix(new jt().extractRotation(o)),u=ws(1,0,0).applyQuaternion(c),p=ws(0,1,0).applyQuaternion(c),d=ws(0,0,1).applyQuaternion(c),f=e.body.scale,v=wf*f,m=innerHeight,g=40,y=this.wide?this.w:this.h,_=v/y*m/2/Math.tan(g*Math.PI/360),b=i.position.clone(),M=i.quaternion.clone();this.t<.5&&this.want&&!this.from&&(this.from={p:b.clone().sub(r.position),q:M.clone(),f:i.fov,w:1});let w=this.from;if(w){this.want||(w.w=Math.max(0,w.w-(this.dt||0)*2.2));let T=Ws(0,1,w.w);b.lerp(w.p.clone().add(r.position),T),M.slerp(w.q,T),i.fov+=(w.f-i.fov)*T,this.t===1&&(this.from=null)}let x=t==="eyes",S=(T,L,W)=>ws(T,L,W).applyMatrix4(r.matrixWorld),A=a.clone().addScaledVector(d,_+8e-4*f),E;if(x)E=b.clone().lerp(A,l);else{let T=r.matrixWorld.clone().invert(),L=b.clone().applyMatrix4(T),W=Math.atan2(L.x,-L.z),Y=Math.hypot(L.x,L.z),nt=.8+(e.body.face||0),B=e.body.face?nt+2*Math.PI*Math.round((W-nt)/2/Math.PI):.8+(W<-2.6?-2*Math.PI:0),j=W+(B-W)*h,et=Y+(.95-Y)*h**.8;E=S(Math.sin(j)*et,L.y+(1.62-L.y)*h,-Math.cos(j)*et).lerp(A,l)}let C=a.clone().addScaledVector(p,.16*(1-h)+.06*(1-l)),N=ws(0,1,0).lerp(p,Ws(.2,.95,l)).normalize(),R=new jt().lookAt(E,l>.999?E.clone().sub(d):C,N),U=new ve().setFromRotationMatrix(R),k=new ve().setFromRotationMatrix(new jt().makeBasis(u,p,d));U.slerp(k,Ws(.8,1,l)),i.position.copy(E),i.quaternion.copy(M).slerp(U,Ws(0,.6,h)),i.fov+=(g-i.fov)*h,e.body.firstPerson(x||E.distanceTo(S(e.body.eye.x,e.body.eye.y,e.body.eye.z+.1))<.34*f),i.updateProjectionMatrix(),i.updateMatrixWorld();let O=Ws(.86,.95,this.t),z=(this.wide?this.w/this.h:this.w/this.h)*(this.wide?v*this.h/this.w:v)/2,q=(this.wide?v*this.h/this.w:v)/2;if(this.root.hidden=O<=0,O>0)if(this.root.style.opacity=O,this.t===1)this.root.style.transform=`translate(${Math.round((innerWidth-this.w)/2)}px,${Math.round((innerHeight-this.h)/2)}px)`;else{let T=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([L,W])=>{let Y=a.clone().addScaledVector(u,L*z).addScaledVector(p,W*q).addScaledVector(d,8e-4*f).project(i);return[(Y.x*.5+.5)*innerWidth,(-Y.y*.5+.5)*innerHeight]});this.quad=T,this.root.style.transform=MM(T,this.w,this.h)}if(this.root.style.pointerEvents=this.t>.97&&this.want?"auto":"none",document.body.classList.toggle("phoneup",this.t>.6),!e.soft){let T=Ws(.7,1,this.t)*7;e.view.style.filter=T>.1?`blur(${T.toFixed(1)}px)`:""}}open(t){let e=this.views[t],i=this.icons[t].querySelector(".ic").getBoundingClientRect(),n=this.scr.getBoundingClientRect();if(document.activeElement?.blur?.(),this.app=t,e.hidden=!1,e.style.transformOrigin=`${i.left+i.width/2-n.left}px ${i.top+i.height/2-n.top}px`,this.home.inert=!0,this.root.classList.toggle("light",!Jf.includes(t)||t==="trees"),this.held={},Jf.includes(t)){let r=this.games[t]||this.game;r.best=Math.max(r.best,this.g.best(t))}if(this.root.classList.add("inapp"),e.classList.remove("out","in"),e.offsetWidth,e.classList.add("in"),this.g.sound.hit(.03,1500),t==="party"){let r=this.g.party;e.append(r.g.panel),r.inPhone=!0,r.toggle(!0)}if(t==="find"&&(this.rows=null,this.friends()),t==="maps"&&this.sheet(),this.sized(),t==="maps"||t==="find"){let r=t==="maps"?this.m1:this.m2,o=this.g.s;r.seen||(r.seen=!0,r.jump(o.x,o.z,6),r.look(o.x,o.z,3)),t==="find"?this.around():this.dest||r.look(o.x,o.z)}}close(t){let e=this.app,i=this.views[e];if(!i)return;this.app=null,this.held={},this.games[e]?.up?.(),this.home.inert=!1,this.root.classList.remove("light","inapp");let n=()=>{this.app!==e&&(i.hidden=!0)};if(i.classList.remove("in"),t?n():(i.classList.add("out"),setTimeout(n,240)),e==="party"){let r=this.g.party;r.inPhone=!1,r.toggle(!1);let o=()=>{this.app!=="party"&&document.body.append(r.g.panel)};t?o():setTimeout(o,250)}}sized(){let t=this.scr.clientWidth,e=this.scr.clientHeight,i=Math.min(devicePixelRatio,2);this.m1.size(t,e,i),this.m2.size(t,e,i);let n=this.app==="floors"?this.fc:this.cv[this.app];n&&(n.width=t*i,n.height=e*i)}key(t){if(!this.on)return!1;if(t==="KeyP")this.toggle();else if(t==="Escape"||t==="Backspace")this.t<1?this.shut():this.back();else{if(this.t<1||!this.want)return!0;if(this.games[this.app]){let e=this.games[this.app];Da[t]?(this.held[Da[t]]=1,e.key(Da[t])):(t==="Space"||t==="Enter")&&this.tapGame()}else if(this.app==="floors"&&(t==="Space"||t==="Enter"||t==="ArrowDown"))this.tapFloor();else if(/^(Digit|Numpad)[1-9]$/.test(t)){let e=+t.slice(-1)-1;this.app==="party"?this.g.party.say(e):!this.app&&Object.keys(yo)[e]&&this.open(Object.keys(yo)[e])}else if(this.app==="maps"||this.app==="find"){let e=this.app==="maps"?this.m1:this.m2,i=60*e.s,n={ArrowLeft:[i,0],ArrowRight:[-i,0],ArrowUp:[0,i],ArrowDown:[0,-i]}[t];n?e.look(dr((e.to?.x??e.cx)+n[0],0,se),dr((e.to?.z??e.cz)+n[1],0,se)):t==="Equal"||t==="NumpadAdd"?e.look(e.cx,e.cz,Math.max(.35,e.s/1.6)):(t==="Minus"||t==="NumpadSubtract")&&e.look(e.cx,e.cz,Math.min(16,e.s*1.6))}}return!0}marks(t,e){let i=this.g,n=i.s,r=[];for(let a of i.lodges.list)r.push({kind:"lodge",x:a.c[0],z:a.c[1],name:a.name});for(let a of i.world.parks){let l=a.line[0];r.push({kind:"park",x:l[0],z:l[1],name:a.name})}e&&this.dest&&r.push({kind:"pin",x:this.dest.x,z:this.dest.z,t:this.dest.t}),r.push({kind:"me",x:n.x,z:n.z,yaw:n.yaw});let o=0;for(let a of i.party.pals.values()){let l=Ic[o++%Ic.length];a.here&&r.push({kind:"friend",x:a.track.s.x,z:a.track.s.z,name:a.name,col:l,p:a})}return r}tools(t){let e=ie("div","tools"),i=(n,r,o)=>{let a=ie("button","",n,o);return a.setAttribute("aria-label",r),e.append(a),a};return i("+","Closer",()=>t().look(t().cx,t().cz,Math.max(.35,t().s/1.8))),i("\u2212","Further away",()=>t().look(t().cx,t().cz,Math.min(16,t().s*1.8))),i("","Where I am",()=>{let n=this.g.s;t().look(n.x,n.z,Math.min(t().s,2.5))}).append(ka("M12 2l8 19-8-4-8 4z")),e}mapsApp(){let t=ie("div","pg"),e=document.createElement("canvas"),i=this.g;return this.m1=new La(e,i.world,{lifts:i.lifts.lifts,route:()=>this.route,marks:n=>this.marks(n,!0),tap:(n,r,o,a)=>this.tap(n,r,o,a)}),this.sh=ie("div","sheet"),t.append(e,this.tools(()=>this.m1),this.sh),t}places(){let t=this.g;return[...t.lodges.list.map(e=>({name:e.name,x:e.door.x+e.door.e.ox*(e.rampEnd+3.5),z:e.door.z+e.door.e.oz*(e.rampEnd+3.5)})),...t.world.parks.map(e=>({name:e.name,x:e.start[0],z:e.start[1]})),...t.lifts.lifts.map(e=>({name:"Top of "+e.name,x:e.line.at(-1)[0],z:e.line.at(-1)[1]}))]}tap(t,e,i,n){let r=this.g;if(t<0||e<0||t>=se||e>=se)return;for(let l of this.marks(0))if(l.kind==="friend"&&l.at===void 0){let[h,c]=this.m1.px(l.x,l.z);if(Math.hypot(h-i,c-n)<20)return this.toFriend(l.p)}let o=null;for(let l of this.places()){let[h,c]=this.m1.px(l.x,l.z),u=Math.hypot(h-i,c-n);u<20&&(!o||u<o.d)&&(o={d:u,p:l})}if(o)return this.go(o.p);let a=r.world.nearestRun(t,e,30);this.go({x:t,z:e,name:a?a.name||"On a trail":"Dropped pin"})}toFriend(t){this.go({x:t.track.s.x,z:t.track.s.z,name:t.name,pal:t.id})}go(t){this.dest={...t,t:performance.now()/1e3},this.route=null,this.busy=!0,this.steps=!1,this.sheet(),this.g.sound.hit(.03,1200),clearTimeout(this.job),this.job=setTimeout(()=>{this.route=this.find(this.dest),this.busy=!1,this.sheet(),this.route&&this.frame()},60)}frame(){this.fitTo(this.m1,this.sh,[...this.route.line,this.route.goal],.8)}fitTo(t,e,i,n){let r=this.g.s,o=this.wide?24:e.offsetHeight+30,a=this.wide?e.offsetWidth+8:0,l=74,h=[[r.x,r.z],...i],c=h.map(g=>g[0]),u=h.map(g=>g[1]),p=Math.min(...c),d=Math.max(...c),f=Math.min(...u),v=Math.max(...u),m=dr(Math.max((d-p)/Math.max(90,t.W-a-130),(v-f)/Math.max(90,t.Hh-o-l-34)),n,16);t.look((p+d)/2+(a-24)/2*m,(f+v)/2+(l-o)/2*m,m)}find(t){let e=this.g,i=e.s,n=e.riding();return this.routes||=new Ec(e.world,e.lifts.lifts),this.routes.find(n?{x:i.x,z:i.z,lift:n.L,wait:Math.max(0,(n.L.len-n.s)/n.L.v)}:{x:i.x,z:i.z},t,{easy:this.easy})}sheet(){let t=this.sh,e=this.dest,i=this.route,n=[];if(e){let r=ie("h3","",e.name),o=ie("button","x","\u2715",()=>{this.dest=this.route=null,this.sheet()});if(o.setAttribute("aria-label","Clear this place"),n.push(o,r),this.busy)n.push(ie("p","","Finding the way\u2026"));else if(!i)n.push(ie("p","","There is no way to ski there from here. Try another spot."));else{n.push(ie("p","eta",`${yM(i.seconds)} \xB7 ${Ss(i.metres)}`)),i.left>30&&n.push(ie("p","warn",`The last ${Ss(i.left)} are uphill: you will have to walk.`));let a=ie("div","row"),l=ie("button","gogo","Start",()=>this.begin()),h=ie("button","tog","Easier runs",()=>{this.easy=!this.easy,this.go(e)});if(h.setAttribute("aria-pressed",this.easy),a.append(l,h),n.push(a),i.legs.length){let c=ie("button","more",this.steps?"Hide the steps":`Show all ${i.legs.length} step${i.legs.length>1?"s":""}`,()=>{this.steps=!this.steps,this.sheet()});if(i.legs.length===1&&!this.steps&&(c.textContent="Show the step"),n.push(c),this.steps){let u=ie("ol");i.legs.forEach((p,d)=>{let f=ie("li",p.kind+" "+(p.kind==="ski"&&p.d||""));f.append(ie("b","",fr(p,d===0)),ie("span","",Ss(p.m))),u.append(f)}),n.push(u)}}}}else{let r=ie("div","chips");for(let o of this.places().slice(0,this.g.lodges.list.length+this.g.world.parks.length))r.append(ie("button","",o.name,()=>this.go(o)));n.push(ie("h3","","Where to?"),ie("p","","Tap any spot on the map, or pick a place."),r)}t.replaceChildren(...n)}begin(){this.guide=new Ia(this.route,this.g.world),this.gd=this.dest,this.again=0,this.nT0=0,this.shut(),this.g.nav.hidden=!1,document.body.classList.add("nav")}end(t){this.guide=null,this.g.nav.hidden=!0,document.body.classList.remove("nav"),this.arr.visible=!1,t||(this.dest=this.route=null,this.app==="maps"&&this.sheet())}guiding(t){let e=this.guide,i=this.g,n=i.s;if(!e)return;let r=i.riding();e.step(n.x,n.z,t,r&&r.L),this.again+=t;let o=this.gd.pal!==void 0&&i.party.pals.get(this.gd.pal);if(this.gd.pal!==void 0&&!o)return i.toast("Directions ended","Your friend left the party"),this.end();if(o&&o.here&&(this.gd.x=o.track.s.x,this.gd.z=o.track.s.z,Math.hypot(n.x-this.gd.x,n.z-this.gd.z)<25&&!r&&(e.done=!0)),e.done)return i.toast("You made it",this.gd.name),i.sound.hit(.12,1200),this.end();let a=o&&Math.hypot(e.r.goal[0]-this.gd.x,e.r.goal[1]-this.gd.z)>50;if(!n.air&&(e.lost>4&&this.again>4||a&&this.again>8)){this.again=0;let f=this.find(this.gd);f?(this.guide=new Ia(f,i.world),this.route=f,e.lost>4&&i.toast("New way","You left the route")):e.lost=0;return}let l=!!r,h=e.ahead(26+n.speed*1.2),c=e.r.legs,u=c[e.leg],p=c[e.leg+1];if(!u)return;let d=_M(Math.atan2(h[0]-n.x,-(h[1]-n.z))-n.yaw);if(this.nA.firstChild.style.transform=`rotate(${l?0:d}rad)`,(this.nT0-=t)<0){this.nT0=.12;let f,v;l?(f=p?"Next: "+fr(p,!1):"Almost there",v="when you get off"):u.kind==="lift"?(f=fr(u),v=i.touch?"Tap the ride button":"Press E at the lift"):p&&e.left<170?(f=fr(p,!1),v="in "+Ss(e.left)):(f=fr(u,!0),v=`for ${Ss(e.left)}${p?", then "+fr(p,!1).replace(/^./,m=>m.toLowerCase()).replace(/^turn (left|right) onto .*/,"turn $1"):""}`),this.n1.textContent!==f&&(this.n1.textContent=f),this.n2.textContent!==v&&(this.n2.textContent=v)}this.chevrons(e,l||u.kind==="lift"||i.inside()||this.t>.5)}arrows(){let t=this.g,e=new Hi;[[0,1],[.95,0],[.95,-.62],[0,.38],[-.95,-.62],[-.95,0]].forEach((n,r)=>e[r?"lineTo":"moveTo"](...n));let i=new An(e);i.rotateX(-Math.PI/2),this.arr=new Qi(i,new ge({glslVersion:Te,transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uTime:t.shared.uTime},vertexShader:"out float vI; void main(){ vI = float(gl_InstanceID); gl_Position = projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; uniform float uTime; in float vI; out vec4 o; void main(){ float p = fract(uTime*.9 - vI/7.); o = vec4(mix(vec3(.06,.40,1.),vec3(.45,.72,1.),smoothstep(.75,1.,p)), .82*(1.-vI/9.)); }"}),8),this.arr.frustumCulled=!1,this.arr.visible=!1,this.arr.layers.set(0),t.scene.add(this.arr)}chevrons(t,e){if(this.arr.visible=!e,e)return;let i=this.g.world,n=new jt,r=ws(),o=ws(),a=ws(),l=0,h=7;for(let c=0;c<8;c++){let u=t.ahead(9+c*h),p=t.ahead(11+c*h),d=p[0]-u[0],f=p[1]-u[1],v=Math.hypot(d,f);if(v<.3)break;o.set(...i.normal(u[0],u[1],1.2,[0,1,0])),a.set(-d/v,0,-f/v),a.addScaledVector(o,-a.dot(o)).normalize(),r.crossVectors(o,a),n.makeBasis(r,o,a),n.setPosition(u[0]+o.x*.12,i.y(u[0],u[1])+.14,u[1]+o.z*.12),this.arr.setMatrixAt(l++,n)}this.arr.count=l,this.arr.instanceMatrix.needsUpdate=!0}findApp(){let t=ie("div","pg"),e=document.createElement("canvas"),i=this.g;return this.m2=new La(e,i.world,{lifts:i.lifts.lifts,marks:n=>this.marks(n),tap:(n,r,o,a)=>{for(let l of this.marks(0))if(l.kind==="friend"){let[h,c]=this.m2.px(l.x,l.z);Math.hypot(dr(h,20,this.m2.W-20)-o,dr(c,20,this.m2.Hh-20)-a)<22&&this.m2.look(l.x,l.z,1.6)}}}),this.fl=ie("div","sheet"),t.append(e,this.tools(()=>this.m2),this.fl),t}around(){let t=this.g.s,e=[...this.g.party.pals.values()].filter(i=>i.here).map(i=>[i.track.s.x,i.track.s.z]);e.length?this.fitTo(this.m2,this.fl,e,1.2):this.m2.look(t.x,t.z)}friends(){let t=this.g,e=[...t.party.pals.values()],i=t.party.on+e.map(n=>n.id).join();if(this.rows!==i){this.rows=i;let n=[];e.length?(n.push(ie("h3","",e.length===1?"1 friend on the mountain":e.length+" friends on the mountain")),e.forEach((r,o)=>{let a=ie("div","pal"),l=ie("button","who"),h=ie("i");h.style.background=Ic[o%Ic.length];let c=ie("span");c.append(ie("b","",r.name),r.sub=ie("small")),l.append(h,c),l.onclick=()=>{r.here&&this.m2.look(r.track.s.x,r.track.s.z,1.6)},a.append(l,ie("button","dir","Directions",()=>{r.here&&(this.close(!0),this.open("maps"),this.toFriend(r))}),ie("button","dir","Go there",()=>{r.here&&(this.drop(),t.goTo(r))})),n.push(a)})):n.push(ie("h3","","No friends here yet"),ie("p","",t.party.on?"Tell them your party code. They show up on this map when they join.":"Start a party, or join one, and your friends show up on this map."),ie("button","gogo",t.party.on?"Show the code":"Open Party",()=>{this.close(!0),this.open("party")})),this.fl.replaceChildren(...n)}for(let n of e)if(n.sub){let r=n.here?n.track.away?"Away":`${n.track.ride?"On "+(n.L?n.L.name:"a lift"):n.track.s.onFoot?"On foot":(t.world.nearestRun(n.track.s.x,n.track.s.z)||{}).name||"Off the trails"} \xB7 ${Ss(n.d||0)}`:"Getting ready";n.sub.textContent!==r&&(n.sub.textContent=r)}}floorsApp(){let t=ie("div","pg"),e=this.fc=document.createElement("canvas");return e.style.width=e.style.height="100%",t.append(e),t.addEventListener("pointerdown",i=>{i.preventDefault(),this.tapFloor()}),t}tapFloor(){this.game.state==="over"&&performance.now()-this.fell<450||(this.g.sound.start?.(),this.game.tap())}gameApp(t){let e=ie("div","pg"),i=this.cv[t]=document.createElement("canvas"),n=this.games[t];i.style.width=i.style.height="100%",e.append(i);let r=null,o=!1,a=l=>{let h=i.getBoundingClientRect(),c=Zf(h.width,h.height);return[(l.clientX-h.left-c.x)/c.k,(l.clientY-h.top-c.y)/c.k]};e.addEventListener("pointerdown",l=>{l.preventDefault();try{e.setPointerCapture(l.pointerId)}catch{}if(r=a(l),o=n.state!=="play",n.state!=="play")return this.tapGame();n.mode==="drag"&&n.drag(r[0])}),e.addEventListener("pointermove",l=>{if(!r||n.state!=="play")return;let h=a(l);if(n.mode==="drag")return n.drag(h[0]);let c=h[0]-r[0],u=h[1]-r[1];Math.max(Math.abs(c),Math.abs(u))<22||n===this.games.peaks&&o||(n.key(Math.abs(c)>Math.abs(u)?c<0?"left":"right":u<0?"up":"down"),r=h,o=!0)});for(let l of["pointerup","pointercancel"])e.addEventListener(l,()=>{r=null,o=!1,n.up?.()});return e}tapGame(){let t=this.games[this.app];t.state==="over"&&performance.now()-this.fell<450||(this.g.sound.start?.(),t.tap())}live(t){if(this.root.hidden)return;this.tell();let e=performance.now()/1e3,i=this.app;if(i==="maps"||i==="find"){let r=i==="maps"?this.m1:this.m2;(!this.g.soft||(this.skip=!this.skip))&&r.draw(this.g.soft?t*2:t,e),i==="find"&&(this.fT=(this.fT||0)-t)<0&&(this.fT=.4,this.friends())}if(i==="floors"){let r=this.game,o=this.g.sound;if(this.t===1){let a=r.step(Math.min(t,.04));a==="perfect"?o.hit(.12,700+Math.min(r.row,12)*130):a==="floor"?o.hit(.14,260):a==="over"&&(o.hit(.3,110),this.fell=performance.now(),r.record&&this.g.record("floors",r.best))}n0(this.fc.getContext("2d"),this.fc.width,this.fc.height,r)}let n=this.games[i];if(n){if(this.t===1){let o=n.step(Math.min(t,.04),this.held),a={gate:[.1,1500],eat:[.12,900],merge:[.12,700],slide:[.05,300],pad:[.08,260],crack:[.07,1300],smash:[.13,1700],clear:[.22,1900],drop:[.2,140],over:[.3,110]}[o];a&&this.g.sound.hit(...a),o==="over"&&(this.fell=performance.now(),n.record&&this.g.record(i,n.best))}let r=this.cv[i];r0(r.getContext("2d"),r.width,r.height,n,i,this.g.touch)}}};function MM([[s,t],[e,i],[n,r],[o,a]],l,h){let c=e-n,u=o-n,p=s-e+n-o,d=i-r,f=a-r,v=t-i+r-a,m=c*f-u*d,g=(p*f-u*v)/m,y=(c*v-p*d)/m,_=b=>+b.toPrecision(9);return`matrix3d(${[(e-s+g*e)/l,(i-t+g*i)/l,0,g/l,(o-s+y*o)/h,(a-t+y*a)/h,0,y/h,0,0,1,0,s,t,0,1].map(_).join()})`}var bM={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function o0(s){let t={zones:[],signs:[]};for(let e of s.info.runs){let i=bM[e.name];if(!i)continue;let n=e.line;if(n.length<2)continue;s.base(...n[0])<s.base(...n.at(-1))&&(n=[...n].reverse());let r=en(n),o=i[0]*r,a=i[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:n,a:o,b:a});let l=(u,p,d)=>{let f=Ge(n,u),v=Ge(n,Math.min(r,u+8)),m=Math.hypot(v[0]-f[0],v[1]-f[1])||1,g=(v[0]-f[0])/m,y=(v[1]-f[1])/m;for(let _ of[d,d+2.5,d-2.5,d+5]){let b=f[0]-y*_*p,M=f[1]+g*_*p,w=!1;if(s.eachTree(b,M,3,x=>{Math.hypot(s.tx[x]-b,s.tz[x]-M)<2.4&&(w=!0)}),(s.info.lifts.some(x=>[x.line[0],x.line.at(-1)].some(S=>Math.hypot(S[0]-b,S[1]-M)<14))||Math.hypot(...s.slope(b,M,3))>.7||t.signs.some(x=>Math.hypot(x.x-b,x.z-M)<14)||s.nearestLodge&&s.nearestLodge(b,M))&&(w=!0),!w){t.signs.push({x:b,z:M,dx:g,dz:y});return}}},h=Math.min(o+14,a-10);l(h,-1,4.6),l(h+9,1,4.6);let c=-1;for(let u=h+150;u<a-40;u+=150)l(u,c=-c,6.5)}return t.in=(e,i)=>{for(let n of t.zones)for(let r=n.a;r<=n.b;r+=10){let o=Ge(n.l,r);if(Math.hypot(o[0]-e,o[1]-i)<16)return n}return null},t.near=(e,i)=>{for(let n of t.signs)if((n.x-e)**2+(n.z-i)**2<4.4)return!0;return!1},t.hit=(e,i,n,r)=>t.signs.find(o=>{let a=(c,u)=>(c-o.x)*o.dx+(u-o.z)*o.dz,l=a(e,i),h=a(n,r);return l*h<=0&&l!==h&&Math.abs(-(n-o.x)*o.dz+(r-o.z)*o.dx)<Nc/2})||null,t}var Nc=2.7;function a0(s,t,e){let i=new Je,n=[],r=[];for(let a of s.slow.signs){let l=s.y(a.x,a.z),h=Math.atan2(-a.dx,-a.dz);for(let c of[-1,1]){let u=a.x-a.dz*c*Nc/2,p=a.z+a.dx*c*Nc/2,d=s.y(u,p);n.push([Ee(.022,.028,2.7,7),"#c9a767",bt(u,d+.85,p)],[Ee(.045,.045,.3,8),"#e4561b",bt(u,l+2.18,p)])}for(let c of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(h+c)*.03,l+1.42,a.z+Math.cos(h+c)*.03,h+c,Nc])}if(!n.length)return i;let o=new he(He(n),qi(t,e));return o.frustumCulled=!1,i.add(o,rr(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),i.solid=[o],i}var Et=s=>document.getElementById(s),Fa=3.28084,l0=2.23694,_o=(s,t,e)=>Math.min(e,Math.max(t,s)),qs=new URLSearchParams(location.search),Rn=matchMedia("(pointer: coarse)").matches,SM=qs.get("q")==="low",Ts=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,Mn={points:0,speed:0,air:0,runs:0},li=mo(null),pr=()=>{},Dc=()=>{Ts&&Promise.resolve(Ts.save({best:Mn,look:li})).catch(()=>{})};Ts&&Ts.load().then(s=>{s&&s.best&&(Mn={...Mn,...s.best}),s&&s.look&&(Object.assign(li,mo(s.look)),pr())}).catch(()=>{});Et("blurb").textContent=Ti.blurb;Et("area").textContent=Ti.name;Et("mtns").replaceChildren(...Object.entries(Jr).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===ys),e.onclick=()=>{if(s===ys)return;let i=new URL(location.href);i.searchParams.set("m",s),location.replace(i)},e}));async function wM(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=qs.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),i=!Rn&&!SM&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Wm(e);let n=new Kh({canvas:Et("view"),antialias:!e,powerPreference:"high-performance"});if(n.autoClear=!1,n.outputColorSpace=Ks,!n.extensions.get("EXT_color_buffer_float")&&!n.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await om(D=>{Et("bar").style.width=D*85+"%"});await new Promise(D=>setTimeout(D,30));let o=new Vi(62,1,.12,26e3),a=new Ls,l=new Ls,h=i?2048:1024,c=42,u=new Ci(h,h,{depthTexture:new Un(h,h,gn),colorBuffer:!0}),p=new zs(-c,c,c,-c,1,260),d=new jt;p.layers.set(1),u.depthTexture.minFilter=u.depthTexture.magFilter=Ze;let f=new G(...r.info.sun).normalize(),v={uSun:{value:f},uEye:{value:new G},uTime:{value:0},tShadow:{value:u.depthTexture},uShadowM:{value:d},uShadowOn:{value:1},uWx:{value:new Ke}},m=new sc(n,r,v,i,e),g=m.uniforms.tLight;Et("bar").style.width="92%",await new Promise(D=>setTimeout(D,30));let y=new rc(r,v,g,i),_=new ic(r,v,g),b=new Hn(v,g,{look:li,low:e}),M=gm(r,v,g),w=new yc(r,v,g),x=new _c(r,w),S=new Hn(v,g,{look:li,low:!0}),A=new xc(r,v,g,l,e?3:i?28:13),E=new Mc(v),C=new bc(v,g),N=new Sc,R=new Ra(qs.get("weather")||"Sunny"),U=new Tc(v,e?700:i?9e3:3500),k=!1;r.ropes=Am(r),r.slow=o0(r),r.liftHit=(D,V)=>_.hit(D,V),_.riders=A.riders,A.first=!0;let O=Em(r,v,g),z=a0(r,v,g);pr=()=>{b.look(li),S.look(li),b.ride(li.board),S.ride(li.board),S.planted(),window.__ski&&(window.__ski.s.board=!!li.board)},pr(),e&&(v.uShadowOn.value=0,y.near=y.u.uNear.value=14,y.reach=520),a.add(O,z,A.group,Sm(v),m.far,m.mesh,C.mesh,um(r,v,g,Ca),M,w.group,S.root,_.group,y.group,b.root,E.mesh,U.mesh),l.add(y.caster,b.shadow),y.caster.layers.set(1),w.casters.forEach(D=>D.layers.enable(1)),S.root.visible=!1;for(let D of[..._.solid,...O.solid,...A.solid,...z.solid||[],...M.solid||[]])D.layers.enable(1);a.traverse(D=>D.layers.enable(0)),A.shades.forEach(D=>D.layers.set(1));let q=new ge({glslVersion:Te,side:_e,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new ro(r),L={},W=new Set,Y={x:0,on:!1},nt={},B="menu",j=0,et=null,Z=null,rt=!1,pt=0,_t=new G,ut=new G(0,0,-1),gt=!0,Lt=0,at=null,xt=!1;T.board=!!li.board,T.easy=!0;let mt=()=>{L.x=T.x,L.y=T.y,L.z=T.z,L.yaw=T.yaw};function tt(D,V,J,K){T.reset(D,V,J),mt(),gt=!0,et=null,b.gear(!0),T.onFoot&&X(),C.lift(),Z={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:K},B="ski",ne(!1),Et("card").hidden=!0}function lt(D){let V=D.line;r.base(...V[0])<r.base(...V.at(-1))&&(V=[...V].reverse());let J=V[0],K=V[1];for(let St of V)if(Math.hypot(St[0]-J[0],St[1]-J[1])>14){K=St;break}tt(J[0],J[1],Math.atan2(K[0]-J[0],-(K[1]-J[1])),D.name)}function Ot(D){tt(D.start[0],D.start[1],Math.atan2(D.dir[0],-D.dir[1]),D.name)}function Rt(D){let V=D.door.e,J=D.rampEnd+3.5;tt(D.door.x+V.ox*J,D.door.z+V.oz*J,Math.atan2(-V.ox,V.oz),null),Z=null,le()}function Ht(D){let V=D.line.at(-1),J=null;for(let K of r.info.runs)if(K.d==="easy"||K.d==="intermediate"){let St=en(K.line);for(let Wt=0;Wt<St;Wt+=5){let Gt=Ge(K.line,Wt),oe=Math.hypot(Gt[0]-V[0],Gt[1]-V[1]);if(oe>260||J&&oe>J.d||oe<14)continue;let we=r.slope(Gt[0],Gt[1],9),Me=Math.hypot(...we);Me>.17&&Me<.5&&(J={d:oe,c:Gt,g:we})}}J||(J={c:[V[0]+D.dx*9-D.dz*6,V[1]+D.dz*9+D.dx*6]},J.g=r.slope(J.c[0],J.c[1],14)),tt(J.c[0],J.c[1],Math.atan2(-J.g[0],J.g[1]),null)}let ae=0;function le(){if(T.air||T.rail||T.down>0||T.speed>2.5)return;T.onFoot=!0,x.start(T),b.gear(!1);let D=Math.cos(T.yaw),V=Math.sin(T.yaw);S.root.visible=!0,S.root.position.set(T.x+D*.9,T.y,T.z+V*.9),S.root.rotation.y=-T.yaw,C.lift(),gt=!0}function X(){T.onFoot=!1,T.walkAmt=0,b.gear(!0),S.root.visible=!1,gt=!0}function Le(){if(B!=="ski"||et)return;if(!T.onFoot)return le();let D=w.near(T.x,T.z,1);if(D&&(D.in(T.x,T.z)||D.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return F(li.board?"Your board goes on outside":"Skis go on outside","Walk back out to the snow");let V=T.yaw,J=T.x,K=T.z;X(),T.reset(J,K,V),mt()}function xe(){if(!(B!=="ski"||rt||qe.on)){if(T.air||T.rail||T.down>0||T.rise>0)return F("Land first","Then swap");li.board=li.board?0:1,T.sw=!1,pr(),Pn(),C.lift(),Dc(),N.hit(.12,900),F(li.board?"Snowboard":"Skis",li.board?"Land a 180 to ride switch":"")}}let Ne=()=>{if(!T.onFoot)return null;let D=w.near(T.x,T.z,1);return D&&D.in(T.x,T.z)&&Math.hypot(D.bar[0]-T.x,D.bar[1]-T.z)<3.8?D:null},Pt=()=>{if(qe.on)return{steer:0,tuck:!1,brake:!T.air&&!T.onFoot,jump:!1,grab:!1,walk:0,flip:0};let D=(...Wt)=>Wt.some(Gt=>W.has(Gt))?1:0,V=D("ArrowLeft","KeyA"),J=D("ArrowRight","KeyD"),K=D("ArrowUp","KeyW")||nt.tuck,St=D("ArrowDown","KeyS")||nt.brake;return{steer:_o(J-V+Y.x,-1,1),tuck:!!K,brake:!!St&&!T.air,jump:!!(D("Space")||nt.jump),grab:!!(D("ShiftLeft","ShiftRight","KeyG")||nt.grab),walk:(K?1:0)-(St?.7:0),flip:T.air?(K?1:0)-(St?1:0):0}},Ue={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},Qt=0,te=!1,F=(D,V="",J)=>{Et("toast").innerHTML="";let K=document.createElement("b"),St=document.createElement("span");K.textContent=D,St.textContent=V,Et("toast").append(K,St),Et("toast").className=J?"on bad":"on",Qt=D.trim()?2.4:.01};function P(){for(let D of T.events){if(D.type==="crash"){F(D.why,"",!0),N.hit(.6,90),Lt=.18,Z&&Z.crashes++,hi.note("crash");for(let V=0;V<40;V++)Q(2,.11)}if(D.type==="duck"){let V=r.ropes.inside(T.x,T.z);F(V?"Under the rope":"Outside the ski area",V?"":"No ski patrol out here. In real life, use a gate")}if(D.type==="pop"&&N.hit(.15,300),D.type==="rail"&&N.hit(.3,1500),D.type==="grind"&&D.dist>1.5){let V=Math.round((40+D.dist*14+(D.across&&D.kind==="box"?60:0)+(D.whole?60:0)+{box:0,rail:40,rainbow:80,kink:110}[D.kind])/10)*10,J=ff[D.kind].name+(D.across?" slide":"");Z&&!Z.done&&(Z.points+=V,V>Z.trick&&(Z.trick=V,Z.bestTrick=J)),F(J,`${D.dist*Fa|0} ft${D.whole?" \xB7 the whole thing":""} \xB7 +${V}`)}if(D.type==="land"){N.hit(Math.min(.8,.1+D.hit*.07)),Lt=Math.min(.3,D.hit*.03);for(let St=0;St<Math.min(60,D.hit*8);St++)Q(1.4+D.hit*.2,.1);let V=[];D.switch&&V.push("switch"),D.spin>=180&&V.push(D.spin),D.flips&&V.push((D.flips>1?"double ":"")+(D.back?"backflip":"front flip")),D.grab>.25&&V.push("grab");let J=Math.round((D.air*100+D.spin*.9+D.flips*450+(D.grab>.25?80+D.grab*90:0))*(D.clean?1.25:1)*(D.switch?1.1:1)*(te?1.1:1)/10)*10,K=V.join(" ").replace(/^./,St=>St.toUpperCase());Z&&!Z.done&&(Z.points+=J,Z.air=Math.max(Z.air,D.air),J>Z.trick&&(Z.trick=J,Z.bestTrick=K||"Straight air")),J>=220&&hi.note("air"),(D.air>.55||V.length)&&F(K||(D.dist*Fa|0)+" ft air",`${D.air.toFixed(1)} s \xB7 ${D.dist*Fa|0} ft \xB7 +${J}`)}}T.events.length=0}let Q=(D,V)=>E.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*D*2,T.vy*.3+Math.random()*D*1.3,T.vz*.35+(Math.random()-.5)*D*2,V);function wt(){Z.done=!0,te=!1;let D=Z.y0-T.y,V=Z.top*l0;Mn={...Mn,points:Math.max(Mn.points,Z.points),speed:Math.max(Mn.speed,V),air:Math.max(Mn.air,Z.air),runs:Mn.runs+1},Dc(),Ts&&Z.points>0&&Promise.resolve(Ts.submitScore(Z.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let J=[["Vertical",(D*Fa|0).toLocaleString()+" ft"],["Top speed",V.toFixed(0)+" mph"],["Longest air",Z.air.toFixed(1)+" s"],["Best trick",Z.bestTrick||"None yet"],["Falls",Z.crashes],["Points",Z.points.toLocaleString()],["Your best",Mn.points.toLocaleString()]];Et("rows").replaceChildren(...J.map(([K,St])=>{let Wt=document.createElement("div"),Gt=document.createElement("span"),oe=document.createElement("b");return Gt.textContent=K,oe.textContent=St,Wt.append(Gt,oe),Wt})),Et("card").hidden=!1,setTimeout(()=>{Et("card").hidden=!0},9e3)}let vt=0;function It(D){if(Qt>0&&(Qt-=D)<=0&&(Et("toast").className=""),(vt-=D)>0)return;vt=.1,Et("mph").textContent=Math.round(T.speed*l0),Et("alt").textContent=Math.round(T.y*Fa).toLocaleString()+" ft",Et("pts").textContent=Z?Z.points.toLocaleString():0;let V=r.nearestRun(T.x,T.z),J=V?Ue[V.d]||Ue.intermediate:null;Et("run").hidden=!V,V&&(Et("rn").textContent=V.name||"Unnamed run",Et("ri").textContent=J[0],Et("ri").style.color=J[1]);let K=Et("feet");K.hidden=!!et||!T.onFoot&&T.speed>2.5||T.air||!!T.rail,Et("mine2").hidden=K.hidden,Et("pb").textContent=(Rn?"":"P  ")+"Phone"+(ci.on?" \xB7 "+(ci.pals.size+1):""),Et("pb").classList.toggle("on",ci.on),K.textContent=(Rn?"":"F  ")+(li.board?"Board ":"Skis ")+(T.onFoot?"on":"off"),Et("sw").textContent=(Rn?"":"V  ")+(li.board?"Swap to skis":"Swap to snowboard"),Et("b-tuck").textContent=T.onFoot?"Walk":"Tuck",Et("b-brake").textContent=T.onFoot?"Back":"Stop",Et("b-jump").hidden=!!T.onFoot,Et("b-grab").textContent=T.onFoot?"Run":"Grab";let St=w.near(T.x,T.z,14);St&&(Et("run").hidden=!1,Et("rn").textContent=St.name,Et("ri").textContent="");let Wt=!et&&!T.onFoot&&B==="ski"&&T.speed<9&&_.near(T.x,T.z,32);Et("lift").hidden=!Wt&&!et,Wt?Et("lift").textContent=(Rn?"Tap to ride ":"E  Ride ")+Wt.name:et&&(Et("lift").textContent=(Rn?"Tap: skip to the top":"E  Skip to the top")+" of "+et.L.name),Ne()&&!te&&(Et("lift").hidden=!1,Et("lift").textContent=(Rn?"Tap for":"E  Order")+" hot chocolate")}function Dt(D,V,J=ci.seatBy(D)){let K=J?J.i:_.pickChair(D,V);D.rate=1,b.gear(D.kind!=="gondola");let St=J?J.k:D.seats/2|0;return J&&J.s!==void 0&&_.bring(D,J.i,J.s),{L:D,i:K,k:St,s:_.chairU(D,K)}}function dt(){if(Ne()){te||(te=!0,F("Hot chocolate","Warm hands: 10% more points until you finish a run"),N.hit(.06,500));return}if(T.onFoot)return;if(et)return et.L.rate=1,Ht(et.L);if(B!=="ski")return;let D=_.near(T.x,T.z,32);D&&T.speed<9&&(et=Dt(D,3),T.vx=T.vy=T.vz=0,T.air=!1,T.rail=null,T.down=0,C.lift())}let ht=Ti.box,Ct=900,kt=Ct*(ht[3]-ht[1])/(ht[2]-ht[0])|0,H=D=>(ht[2]-D)/(ht[2]-ht[0])*Ct,ft=D=>(ht[3]-D)/(ht[3]-ht[1])*kt;function Tt(){let D=Et("mapc"),V=D.getContext("2d");if(!at){D.width=Ct,D.height=kt;let J=V.createImageData(Ct,kt),K=J.data;for(let de=0;de<kt;de++)for(let ke=0;ke<Ct;ke++){let Ye=ht[2]-ke/Ct*(ht[2]-ht[0]),mi=ht[3]-de/kt*(ht[3]-ht[1]),Ni=((mi>>1)*Re+(Ye>>1))*4,gi=r.light,[Bi,Kf]=r.slope(Ye,mi,4),h0=_o((-Bi*f.x+f.y-Kf*f.z)/Math.hypot(Bi,1,Kf),0,1),jf=gi[Ni+1]/255,Fc=118+92*h0+45*(gi[Ni+2]/255-.5),Ha=(de*Ct+ke)*4,Uc=gi[Ni+2]<165?.62:1,zc=r.mask[Ni]/255;K[Ha]=Fc*(.8+.14*jf)*Uc*(1-.4*zc),K[Ha+1]=Fc*(.88+.1*jf)*(Uc<1?.76:1)*(1-.42*zc),K[Ha+2]=Fc*1.05*(Uc<1?.7:1)*(1-.45*zc),K[Ha+3]=255}V.putImageData(J,0,0);let St=de=>{V.beginPath(),de.forEach((ke,Ye)=>V[Ye?"lineTo":"moveTo"](H(ke[0]),ft(ke[1]))),V.stroke()};V.lineJoin=V.lineCap="round";let Wt={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};V.strokeStyle="rgba(255,214,40,.75)",V.lineWidth=17;for(let de of r.slow.zones)St(Array.from({length:24},(ke,Ye)=>Ge(de.l,de.a+(de.b-de.a)*Ye/23)));for(let de of r.info.runs)V.strokeStyle="rgba(255,255,255,.75)",V.lineWidth=4.5,St(de.line),V.strokeStyle=Wt[de.d],V.lineWidth=2.4,St(de.line);for(let de of _.lifts)V.strokeStyle="#fff",V.lineWidth=7,St(de.line),V.strokeStyle="#e0471c",V.lineWidth=3.5,St(de.line);let Gt=Math.max(1,kt/1080),oe=[],we=(de,ke,Ye,mi,Ni)=>{for(de=_o(de,3,Ct-Ye-3);oe.some(gi=>de<gi[0]+gi[2]+5&&de+Ye+5>gi[0]&&ke<gi[1]+gi[3]+1&&ke+mi+1>gi[1]);)ke+=Ni;return oe.push([de,ke,Ye,mi]),[de,ke]},Me=(de,ke)=>{V.font=`${de} ${Math.round(ke*Gt)}px system-ui`};Me(600,14);let In=w.list.map(de=>{let ke=H(de.c[0]),Ye=ft(de.c[1]),mi=V.measureText(de.name).width+10*Gt;return oe.push([ke-11*Gt,Ye-11*Gt,22*Gt,20*Gt]),[de,ke,Ye,mi,...we(ke+14*Gt+mi>Ct?ke-14*Gt-mi:ke+14*Gt,Ye-10*Gt,mi,20*Gt,4)]});for(let de of _.lifts){Me(600,15);let ke=de.line.at(-1),Ye=V.measureText(de.name).width+12*Gt,mi=ft(ke[1])-34*Gt,[Ni,gi]=we(H(ke[0])-Ye/2,mi<3?mi+44*Gt:mi,Ye,21*Gt,mi<3?4:-4);V.fillStyle="#e0471c",V.fillRect(Ni,gi,Ye,21*Gt),V.fillStyle="#fff",V.fillText(de.name,Ni+6*Gt,gi+16*Gt)}for(let[de,ke,Ye,mi,Ni,gi]of In){Me(600,14);let Bi=Gt;V.fillStyle="#5b3418",V.beginPath(),V.moveTo(ke-11*Bi,Ye),V.lineTo(ke,Ye-11*Bi),V.lineTo(ke+11*Bi,Ye),V.lineTo(ke+8*Bi,Ye),V.lineTo(ke+8*Bi,Ye+9*Bi),V.lineTo(ke-8*Bi,Ye+9*Bi),V.lineTo(ke-8*Bi,Ye),V.fill(),V.fillRect(Ni,gi,mi,20*Bi),V.fillStyle="#fff",V.fillText(de.name,Ni+5*Bi,gi+15*Bi)}for(let de of r.parks)V.strokeStyle="#fff",V.lineWidth=15,St(de.line),V.strokeStyle="#f08a00",V.lineWidth=11,St(de.line);for(let de of r.parks){Me(700,15);let ke=de.line[de.line.length>>1],Ye="\u25B2 "+de.name,mi=V.measureText(Ye).width+14*Gt,[Ni,gi]=we(H(ke[0])+14,ft(ke[1])-12*Gt,mi,24*Gt,4);de.tag=[Ni,gi,mi,24*Gt],V.fillStyle="#f08a00",V.fillRect(Ni,gi,mi,24*Gt),V.fillStyle="#14181d",V.fillText(Ye,Ni+7*Gt,gi+17*Gt)}at=V.getImageData(0,0,Ct,kt)}V.putImageData(at,0,0),yt&&!yt.lodge&&(V.strokeStyle="#ffcf33",V.lineWidth=7,V.beginPath(),(yt.run||yt.lift||yt.park).line.forEach((J,K)=>V[K?"lineTo":"moveTo"](H(J[0]),ft(J[1]))),V.stroke());for(let J of ci.pals.values())if(J.here){let K=H(J.track.s.x),St=ft(J.track.s.z);V.font="700 16px system-ui",V.fillStyle="#2fd07a",V.strokeStyle="#111",V.lineWidth=3,V.beginPath(),V.arc(K,St,8,0,7),V.fill(),V.stroke(),V.strokeStyle="rgba(9,24,48,.85)",V.lineWidth=5,V.strokeText(J.name,K+13,St+5),V.fillStyle="#fff",V.fillText(J.name,K+13,St+5)}B==="ski"&&(V.fillStyle="#ffcf33",V.strokeStyle="#111",V.lineWidth=3,V.beginPath(),V.arc(H(T.x),ft(T.z),8,0,7),V.fill(),V.stroke())}let yt=null,zt=D=>{let V=Et("mapc").getBoundingClientRect(),J=ht[2]-(D.clientX-V.left)/V.width*(ht[2]-ht[0]),K=ht[3]-(D.clientY-V.top)/V.height*(ht[3]-ht[1]);{let Wt=H(J),Gt=ft(K),oe=r.parks.find(({tag:[we,Me,In,de]})=>Wt>we-2&&Wt<we+In+2&&Gt>Me-2&&Gt<Me+de+2)||r.parks.find(we=>we.line.some(Me=>Math.hypot(Me[0]-J,Me[1]-K)<14));if(oe)return{park:oe}}for(let Wt of w.list)if(Math.hypot(Wt.c[0]-J,Wt.c[1]-K)<42)return{lodge:Wt};for(let Wt of _.lifts)if(Math.hypot(Wt.line.at(-1)[0]-J,Wt.line.at(-1)[1]+45-K)<80)return{lift:Wt};let St=r.nearestRun(J,K,45);return St?{run:St}:null},Bt=()=>{Et("pick").textContent=yt?yt.lodge?yt.lodge.name+": start at the front door":yt.park?`\u25B2  ${yt.park.name} terrain park: ${yt.park.lines.map(D=>D.size).join(", ")} jumps${yt.park.rails?.all.length?", rails and boxes":""}`:yt.lift?"Top of "+yt.lift.name:`${(Ue[yt.run.d]||[""])[0]}  ${yt.run.name||"Unnamed run"}${yt.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};Et("mapc").addEventListener("pointermove",D=>{yt=zt(D),Bt(),Tt()}),Et("mapc").addEventListener("click",D=>{yt=zt(D),yt&&(N.start(),yt.park?Ot(yt.park):yt.lodge?Rt(yt.lodge):yt.lift?Ht(yt.lift):lt(yt.run))});function ne(D){D&&qe.on||(Et("map").hidden=!D,rt=D&&B==="ski",D&&(yt=null,Bt(),Tt()))}let At=D=>{if(D==="KeyP"&&B==="ski")yr();else if(D==="KeyM")ne(Et("map").hidden);else if(D==="Escape")hi.close(),ci.toggle(!1),ne(!1);else if(D==="KeyC")j=(j+1)%3,gt=!0;else if(D==="KeyE")dt();else if(D==="KeyF")Le();else if(D==="KeyV")xe();else if(D==="KeyB")it();else if(D==="KeyT"&&B==="ski"&&!rt)hi.key();else if(/^(Digit|Numpad)[1-9]$/.test(D))hi.open||Et("party").hidden?hi.choose(+D.slice(-1)-1):ci.say(+D.slice(-1)-1);else if(D==="KeyN")xt=!xt,N.mute(xt);else if(D==="KeyR"&&B==="ski"&&!et&&!T.onFoot){let V=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-V[0],V[1])),mt(),C.lift()}};addEventListener("keydown",D=>{if(D.target instanceof HTMLInputElement){D.code==="Escape"&&(D.target.blur(),qe.on||ci.toggle(!1));return}if(qe.on&&B==="ski"){!["Tab","Enter"].includes(D.code)&&!(D.code==="Space"&&!qe.playing)&&!D.ctrlKey&&!D.metaKey&&D.preventDefault(),N.start(),(!D.repeat||/Arrow/.test(D.code)&&!qe.playing)&&qe.key(D.code);return}if(B==="menu"&&!Et("party").hidden){D.code==="Escape"&&ci.toggle(!1);return}if(B!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(D.code)&&D.preventDefault(),D.repeat||B==="dress"){D.code==="Escape"&&De(!1);return}if(N.start(),W.add(D.code),B==="menu"&&(D.code==="Enter"||D.code==="Space"))return Kt();At(D.code)}),addEventListener("keyup",D=>W.delete(D.code));let ce=null;Et("view").addEventListener("pointerdown",D=>{ce=[D.clientX,D.clientY],Et("view").setPointerCapture(D.pointerId)}),Et("view").addEventListener("pointermove",D=>{if(ce&&B==="dress"){$t+=(D.clientX-ce[0])*.009,ce=[D.clientX,D.clientY];return}!ce||!T.onFoot||(x.yaw-=(D.clientX-ce[0])*.005,x.pitch=_o(x.pitch+(D.clientY-ce[1])*.004,-1.1,1.1),ce=[D.clientX,D.clientY])}),addEventListener("pointerup",()=>{ce=null}),addEventListener("blur",()=>{W.clear();for(let D in nt)nt[D]=0;Y.x=0});let Kt=()=>{N.start(),Et("menu").hidden=!0,Ht(_.lifts.find(D=>D.name.startsWith(Ti.start))),Et("hud").hidden=!1};Et("park").onclick=()=>{N.start(),Et("menu").hidden=!0,Et("hud").hidden=!1,Ot(r.parks[0])},Et("go").onclick=Kt,Et("pickrun").onclick=()=>{N.start(),Et("menu").hidden=!0,Et("hud").hidden=!1,ne(!0)},Et("lift").onclick=dt,Et("feet").onclick=Le,Et("mb").onclick=()=>ne(Et("map").hidden),Et("vb").onclick=()=>At("KeyC"),Et("wx").onclick=()=>it(),Et("sw").onclick=()=>{Et("sw").blur(),xe()},Et("mapx").onclick=()=>{B==="menu"?Kt():ne(!1)},document.body.classList.toggle("touch",Rn),Et("pad").addEventListener("pointerdown",D=>{Et("pad").setPointerCapture(D.pointerId),Y.on=!0,Vt(D)});let Vt=D=>{if(!Y.on)return;let V=Et("pad").getBoundingClientRect(),J=(D.clientX-V.left-V.width/2)/(V.width*.4);Y.x=Math.abs(J)<.12?0:_o(J,-1,1),Et("nub").style.transform=`translate(${Y.x*V.width*.32}px,0)`};Et("pad").addEventListener("pointermove",Vt);for(let D of["pointerup","pointercancel"])Et("pad").addEventListener(D,()=>{Y.on=!1,Y.x=0,Et("nub").style.transform=""});for(let D of["tuck","brake","jump","grab"]){let V=Et("b-"+D);V.addEventListener("pointerdown",J=>{J.preventDefault(),V.setPointerCapture(J.pointerId),nt[D]=1,N.start()});for(let J of["pointerup","pointercancel"])V.addEventListener(J,()=>{nt[D]=0})}let ue=e?.34:Math.min(devicePixelRatio,i?2:1.5),Qe=()=>{n.setPixelRatio(ue),n.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,E.mesh.material.uniforms.uPx.value=innerHeight*ue*.8};addEventListener("resize",Qe),Qe();let pi=new G,Zi=new G,As=new G,Ua=new jt,mr=new ve,ze=new G,Wn=new G(0,1,0),hn=new G,gr=new fs,za=new jt;function xr(D,V,J){let K=L.x+(T.x-L.x)*D,St=L.y+(T.y-L.y)*D,Wt=L.z+(T.z-L.z)*D,Gt=T.yaw-L.yaw;Gt=Math.atan2(Math.sin(Gt),Math.cos(Gt));let oe=L.yaw+Gt*D,we=1-Math.exp(-V*(T.air?2:14));if(ze.set(...T.air?[0,1,0]:T.n),Wn.lerp(ze,gt?1:we).normalize(),pi.copy(Wn),Zi.set(Math.sin(oe),0,-Math.cos(oe)),T.air&&!T.down){let Me=Math.hypot(T.vx,T.vz);Zi.y=_o(T.vy/Math.max(Me,4),-.7,.4)*.55}if(Zi.addScaledVector(pi,-Zi.dot(pi)).normalize(),As.crossVectors(Zi,pi),Ua.makeBasis(As,pi,ze.copy(Zi).negate()),b.root.quaternion.setFromRotationMatrix(Ua),b.root.position.set(K,St+.02,Wt),T.flip){mr.setFromAxisAngle(ze.set(1,0,0),-T.flip),b.root.quaternion.multiply(mr);let Me=.85;b.root.position.addScaledVector(pi,Me).sub(ze.set(0,Me,0).applyQuaternion(b.root.quaternion))}b.update(T,J,V,!!et),b.tumble(T,V,r),b.sync()}function Oa(D){let V=Math.hypot(T.vx,T.vz),J=b.root.position,K=j===2&&!(T.down>0)&&!(T.rise>0);if(gt?ut.copy(Zi):(ze.set(T.vx,0,T.vz),V>1.5?ze.normalize():ze.set(Zi.x,0,Zi.z).normalize(),ut.lerp(ze,1-Math.exp(-D*(1.6+V*.12)))),ut.y=0,ut.normalize(),T.onFoot){let oe=w.near(J.x,J.z,1),we=oe&&(oe.in(J.x,J.z)||Math.abs(oe.local(J.x,J.z)[0])<2&&oe.local(J.x,J.z)[1]<1.2&&oe.local(J.x,J.z)[1]>-1),Me=Math.cos(x.pitch);hn.set(Math.sin(T.yaw)*Me,Math.sin(x.pitch),-Math.cos(T.yaw)*Me),b.root.visible=!we,we?(o.position.set(J.x,J.y+1.68+(Math.cos(x.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),J.z),hn.multiplyScalar(5).add(o.position)):(ze.set(J.x-Math.sin(T.yaw)*3.4,J.y+2.1,J.z+Math.cos(T.yaw)*3.4),ze.y=Math.max(ze.y,r.y(ze.x,ze.z)+.8),gt?_t.copy(ze):_t.lerp(ze,1-Math.exp(-D*9)),o.position.copy(_t),hn.multiplyScalar(4).add(ze.set(J.x,J.y+1.35,J.z))),o.up.set(0,1,0),o.lookAt(hn),o.fov+=((we?72:60)-o.fov)*(gt?1:Math.min(1,D*6)),b.firstPerson(!1),ut.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),gt=!1;return}let St=r.slope(J.x,J.z,8),Wt=St[0]*ut.x+St[1]*ut.z;if(b.firstPerson(K),K){if(o.position.copy(b.eye).applyMatrix4(b.root.matrixWorld.compose(b.root.position,b.root.quaternion,ze.set(1,1,1))).addScaledVector(Zi,.02),hn.copy(o.position).addScaledVector(T.flip?Zi:ut,10),hn.y+=Wt*8-1.2,o.up.copy(pi).lerp(ze.set(0,1,0),.6).addScaledVector(As,T.lean*.25),T.flip){o.quaternion.copy(b.root.quaternion);return}}else{let oe=(j?3.6:6.2)+V*.055,we=(j?1.75:2.5)+V*.012;ze.copy(J).addScaledVector(ut,-oe),ze.y=J.y-Wt*oe*.75+we;let Me=gt?1:1-Math.exp(-D*11);gt?_t.copy(ze):(_t.x+=(ze.x-_t.x)*Math.max(Me,.35),_t.z+=(ze.z-_t.z)*Math.max(Me,.35),_t.y+=(ze.y-_t.y)*Me),_t.y=Math.max(_t.y,r.y(_t.x,_t.z)+1),o.position.copy(_t),hn.copy(J).addScaledVector(ut,5+V*.2),hn.y+=1+Wt*(5+V*.2)*.8,o.up.set(0,1,0).addScaledVector(As,T.lean*.07)}Lt>0&&(Lt-=D,o.position.y+=Math.sin(Lt*70)*Lt*.25),o.lookAt(hn);let Gt=(o.aspect<1?74:60)+Math.min(22,V*.55)+(K?12:0);o.fov+=(Gt-o.fov)*(gt?1:Math.min(1,D*3)),gt=!1}function Ba(D){if(T.air||T.rail||et||T.onFoot){C.lift();return}let V=[Math.cos(T.yaw),Math.sin(T.yaw)],J=Math.abs(T.edge),K=T.speed;if(T.down>0){if(C.lift(),K>2&&!T.air)for(let oe=0;oe<Math.min(9,K*.7);oe++)Q(K*.17,.16);return}if(K>.5&&T.board){let oe=T.edge*.1,we=T.x+V[0]*oe,Me=T.z+V[1]*oe;C.add(0,we,r.y(we,Me)+.035,Me,V[0],V[1],.125-.06*J+Math.min(.62,T.slip*.13),.6+.4*Math.min(1,J+T.slip*.3))}else if(K>.5)for(let oe of[0,1]){let we=oe?.15:-.15,Me=T.x+V[0]*we,In=T.z+V[1]*we;C.add(oe,Me,r.y(Me,In)+.035,In,V[0],V[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,J+T.slip*.3))}let St=(T.slip*1.7+T.carve*5*Ft(K))*Math.min(1,K/6)+Math.max(1-r.surface(T.x,T.z,2),R.fresh*.8)*K*.05,Wt=St*D*26,Gt=T.slip>.8?Math.sign(T.vx*V[0]+T.vz*V[1]):-Math.sign(T.edge);for(let oe=0;oe<Wt+Math.random()-.5;oe++){let we=(Math.random()-.7)*1.5,Me=Gt*.2;E.add(T.x+V[0]*Me+V[1]*we,T.y+.05,T.z+V[1]*Me-V[0]*we,T.vx*.45+V[0]*Gt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+St*.18),T.vz*.45+V[1]*Gt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let hi=new Ac(Et("bubs"),Et("say"),Et("talk"),Rn),kc=new G;hi.me={id:"me",at:()=>b.root.visible&&j!==2?[b.root.position.x,b.root.position.y+2.05,b.root.position.z]:kc.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},hi.none=()=>F("Nobody close enough","Ski up to someone and try again"),hi.near=()=>vr().find(D=>D.d<26);function vr(){let D=[],V=b.root.position,J=(K,St,Wt,Gt,oe,we,Me,In)=>{let de=Math.hypot(St-V.x,Wt-V.y-1.9,Gt-V.z);de<oe&&D.push({id:K,d:de,tags:we,at:Me,hold:In})};if(et){let{L:K,i:St,k:Wt}=et;for(let Gt=0;Gt<K.seats;Gt++)if(Gt!==Wt&&_.taken(K,St,Gt)){let oe=()=>{if(!et||et.L!==K||et.i!==St)return null;let Me=_.at(K,et.s,1),In=_.seat(K,St,Gt);return[Me[0]-K.dz*In,Me[1]-so+1.62,Me[2]+K.dx*In]},we=oe();J("c"+St+Gt,...we,9,["lift","any"],oe)}return D}return k?(w.people.forEach((K,St)=>{if(K.root.visible){let Wt=K.root.position;J("i"+St,Wt.x,Wt.y+1.5,Wt.z,16,["lodge","any"],()=>K.root.visible&&k?[Wt.x,Wt.y+1.55,Wt.z]:null)}}),D.sort((K,St)=>K.d-St.d)):(A.list.forEach((K,St)=>{let Wt=K.r;if(!Wt.live||Wt.s.down>0)return;let Gt=Wt.falls,oe=()=>Wt.live?[K.h.root.position.x,K.h.root.position.y+2.05*(K.h.scale||1),K.h.root.position.z]:null,we=oe();J("s"+St,...we,28,["any","run",...Wt.level===0?["learner"]:Wt.level===3?["expert"]:[]],oe,()=>{T.speed<6&&(Wt.stop=Math.max(Wt.stop,9))})}),_.lines.forEach(([K,St],Wt)=>{if(Wt%10===3||Math.hypot(K-V.x,St-V.z)>16)return;let Gt=r.y(K,St)+2.05;J("q"+Wt,K,Gt,St,16,["lift","any"],()=>[K,Gt,St])}),D.sort((K,St)=>K.d-St.d))}let Va=/^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(qs.get("server")||"");function Ga(D){let V=D.track.s;if(qe.on&&qe.drop(),ne(!1),B!=="ski")return;if(D.L){let St=ci.free(D);if(St<0)return F("Their chair is full","Meet them at the top");T.onFoot&&X(),T.down=0,T.air=!1,T.rail=null,T.vx=T.vy=T.vz=0,et=Dt(D.L,0,{i:D.i,k:St,s:D.track.ride.s}),C.lift(),gt=!0;return}let J=w.near(V.x,V.z,1);if(J&&(J.in(V.x,V.z)||J.floor(V.x,V.z)>r.y(V.x,V.z)+.1))return Rt(J);let K=null;for(let St of[2.4,3.6,5])for(let Wt of[Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI]){if(K)break;let Gt=V.x+Math.sin(V.yaw+Wt)*St,oe=V.z-Math.cos(V.yaw+Wt)*St,we=!(r.ropes&&r.ropes.cross(V.x,V.z,Gt,oe))&&!_.hit(Gt,oe,.6)&&!w.near(Gt,oe,1);r.eachTree(Gt,oe,1.8,Me=>{Math.hypot(r.tx[Me]-Gt,r.tz[Me]-oe)<1.7&&(we=!1)}),we&&(K=[Gt,oe])}if(!K)return F("No room there","Too many trees. Try again in a moment");tt(K[0],K[1],V.yaw,null),F("Here you are","Next to "+D.name)}let ci=new Cc({url:Va?qs.get("server"):"wss://above-treeline-server.fly.dev",getPass:async()=>Ts&&Ts.getPass?Ts.getPass("above-treeline"):null,mountain:ys,look:()=>li,sky:R,talk:hi,world:r,lifts:_,scene:a,casters:l,make:D=>new Hn(v,g,{look:D,low:!0}),panel:Et("party"),tags:Et("bubs"),toast:F,touch:Rn,goTo:Ga,begin:()=>{B==="menu"&&Kt()},change:(D,V)=>{let J=new URL(location.href);J.searchParams.set("m",D),J.searchParams.set("party",V),location.replace(J)}}),qe=new Lc({world:r,lifts:_,lodges:w,party:ci,s:T,body:b,sky:R,shared:v,sound:N,cam:o,scene:a,view:Et("view"),nav:Et("nav"),toast:F,touch:Rn,soft:e,riding:()=>et,goTo:Ga,inside:()=>k,best:D=>Mn[D]||0,record:(D,V)=>{Mn={...Mn,[D]:V},Dc()},can:()=>!!et||!!T.onFoot||T.speed<.7&&!T.air&&!T.rail&&!(T.down>0)&&!(T.rise>0)});function yr(){if(!(B!=="ski"||rt)){hi.close(),qe.on||ci.toggle(!1),qe.toggle(),W.clear();for(let D in nt)nt[D]=0;Y.x=0}}Et("pb").onclick=()=>{Et("pb").blur(),yr()},Et("friends").onclick=()=>{N.start(),ci.toggle(!0)};let I=0,$=0;function ct(D){if(B!=="ski")return hi.clear();let V=R.now,J=[R.name==="Blizzard"?"blizzard":V[2]>.1?"snow":V[0]<.3?"sun":"any"];R.fresh>.55&&J[0]!=="blizzard"&&J.push("fresh"),hi.step(D,vr(),J);let K=!et&&!T.onFoot&&r.slow.in(T.x,T.z);Et("slow").hidden=!K,$-=D,I=K&&T.speed>13.4?I+D:0,I>.8&&$<0&&($=25,F("Slow zone","Keep it under 30 mph here"),hi.note("fast"))}let it=()=>{B==="ski"&&!rt&&(R.skip(),ci.sky(R.i))};function ot(D){R.step(D,B==="ski");{let V=w.near(o.position.x,o.position.z,1);k=!!(V&&T.onFoot&&B==="ski"&&V.in(o.position.x,o.position.z))}Jm(R,v.uWx.value,k),T.fresh=R.fresh,B==="menu"&&v.uWx.value.set(0,0,0,0),R.news&&B==="ski"&&Qt<=0&&(F(...R.news),R.news=null),Et("wx").textContent=(Rn?"":"B  ")+R.name}let Ft=D=>Math.min(1,Math.max(0,(D-5)/12));function Zt(D){if(e)return;let V=ze.set(D.x+ut.x*22,D.y,D.z+ut.z*22),J=2*c/h;p.position.copy(V).addScaledVector(f,130),p.up.set(0,1,0),p.lookAt(V),p.updateMatrixWorld();let K=V.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new G(1,0,0).applyQuaternion(p.quaternion),Math.round(K.x/J)*J-K.x).addScaledVector(new G(0,1,0).applyQuaternion(p.quaternion),Math.round(K.y/J)*J-K.y),p.updateMatrixWorld(),d.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let St=m.mesh;n.setRenderTarget(u),n.clear(),n.render(l,p),a.overrideMaterial=q,n.render(a,p),a.overrideMaterial=null,n.setRenderTarget(null)}function Ut(D){o.updateProjectionMatrix(),o.updateMatrixWorld(),v.uEye.value.copy(o.position),v.uTime.value+=D,U.update(D,R,o.position,k||B==="menu",innerWidth*ue,innerHeight*ue),gr.setFromProjectionMatrix(za.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),m.update(o.position,B==="menu"?o.position:b.root.position,gr),y.update(o.position);{let V=B==="menu"?o.position:T;B==="menu"&&(A.first=!0),A.update(D,V,o.position,gr,E),A.lines(_,o.position,r),w.live(D)}_.update(o.position,et),Zt(B==="menu"?o.position:b.root.position),n.clear(),n.render(a,o)}function qt(D,V){if(T.riding=!!et,_.step(D),A.step(D,T,J=>{T.crash("Ran into someone",J)}),et){let J=et,K=J.L;if(K.rate=V.tuck?4:1,J.s=_.chairU(K,J.i),J.s>K.len-3||J.s<0)return K.rate=1,Ht(K);let St=_.at(K,J.s,1),Wt=_.seat(K,J.i,J.k);T.x=St[0]-K.dz*Wt,T.z=St[2]+K.dx*Wt,T.y=St[1]-so-.02+(1-b.scale)*.43,T.yaw=Math.atan2(K.dx,-K.dz),T.vx=K.dx*K.v,T.vz=K.dz*K.v,T.vy=0,T.speed=K.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],mt();return}if(T.onFoot){if(x.step(T,V,D),x.stepped){let J=w.near(T.x,T.z,1),K=Math.abs(x.v);if(J&&J.floor(T.x,T.z)>-1e8)N.hit(.05+K*.01,110);else if(N.hit(.05+K*.012,700),K>2.4)for(let St=0;St<5;St++)Q(.5,.05)}mt();return}if(qe.t>0&&!(T.down>0)&&!T.air){T.vx=T.vy=T.vz=T.speed=T.slip=0,pt=0,mt();return}for(pt=Math.min(pt+D,.1);pt>=oo;)mt(),T.step(V),pt-=oo,T.down<=0&&!T.air&&r.slow.hit(L.x,L.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=L.x,T.z=L.z,T.y=L.y,T.vx*=-.3,T.vz*=-.3)),P(),Z&&!Z.done&&(Z.t+=oo,T.air||(Z.top=Math.max(Z.top,T.speed)));Z&&!Z.done&&Z.y0-T.y>60&&_.near(T.x,T.z,42)&&wt()}let re=0,fe=performance.now(),Se=0,Jt=0,be=0,ii=D=>{let V=D*.015-.5,J=Ti.fly;o.position.set(J.x-Math.sin(V)*J.dx,J.y,J.z-Math.cos(V)*J.dz),o.up.set(0,1,0),o.lookAt(...J.at),o.fov=52};function Oe(D){re>90?setTimeout(()=>requestAnimationFrame(Oe),Math.min(400,re)):requestAnimationFrame(Oe);let V=(D-fe)/1e3;fe=D;let J=Math.min(.05,V);if(document.hidden||(V<.5&&!e&&B==="ski"&&!rt&&(V>1/42?(Se++,Jt=0):(Se=Math.max(0,Se-1),Jt++),Se>45&&ue>.6&&(ue=Math.max(.6,ue*.85),Se=0,Qe(),ue<.75&&y.near>60&&(y.near=60,y.cx=1e9)),Jt>900&&ue<Math.min(devicePixelRatio,i?2:1.5)*.99&&(ue*=1.1,Jt=0,Qe())),ci.send(T,Pt(),et&&{lift:_.lifts.indexOf(et.L),k:et.k,s:et.s},rt||B!=="ski"),B==="menu"&&(be=V>.3&&!document.hidden?be+1:be>2?be:0),rt))return;let K=performance.now();if(Sn(J),e){let St=new Uint8Array(4);n.getContext().readPixels(0,0,1,1,6408,5121,St)}re=performance.now()-K}let Xe=0,ui="menu",$t=.35,Ei={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function De(D){if(D){if(B==="dress"||qe.on||et||T.air||T.rail||T.down>0||B==="ski"&&T.speed>2.5)return;ne(!1),ui=B,B==="menu"&&(Et("menu").hidden=!0,Ht(_.lifts.find(V=>V.name.startsWith(Ti.start)))),B="dress",Et("hud").hidden=!0,$t=.35,b.gear(!0),Pn()}else Dc(),ci.link.say({type:"look",look:li}),B=ui,Et("menu").hidden=ui!=="menu",Et("hud").hidden=ui==="menu",ui==="menu"&&(Z=null),b.gear(!T.onFoot),gt=!0,W.clear();Et("dress").hidden=!D}let Pn=$m(Et("rowsd"),li,()=>pr());Et("mine").onclick=Et("mine2").onclick=()=>De(!0),Et("dok").onclick=()=>De(!1),Et("drand").onclick=()=>{Object.assign(li,Ym(),{board:li.board}),pr(),Pn()};function wi(D){let V=r.slope(T.x,T.z,8),J=Math.atan2(-V[0],V[1]),K=innerWidth<=innerHeight,St=K?5.4:4.1,Wt=K?0:.95,Gt=r.y(T.x,T.z);b.firstPerson(!1),b.root.visible=!0,b.root.position.set(T.x,Gt+.03,T.z),pi.set(...r.normal(T.x,T.z,.5,[0,1,0])),b.root.quaternion.setFromUnitVectors(ze.set(0,1,0),pi).multiply(mr.setFromAxisAngle(ze,-(J+$t))),b.update(Ei,{},D),b.sync();let oe=Math.sin(J),we=-Math.cos(J),Me=K?.15:.88;o.position.set(T.x+oe*St,Math.max(Gt+1.35+V[0]*oe*St+V[1]*we*St*1,r.y(T.x+oe*St,T.z+we*St)+.7),T.z+we*St),o.up.set(0,1,0),o.lookAt(T.x+we*Wt,Gt+Me,T.z-oe*Wt),o.fov=36}let Es="",bn=0;function Sn(D,V=Pt(),J){if((e||be>2)&&B==="menu"){let K=innerWidth+"x"+innerHeight;if(Es===K)return;Es=K}else Es="";if(B==="dress")wi(D);else if(B==="menu")b.root.visible=!1,ii(v.uTime.value);else{b.root.visible=!0,w.update(T.x,T.z),qt(D,V),qe.step(D),xr(et?1:pt/oo,D,qe.t>0&&V.brake?{...V,brake:T.speed>.5}:V),qe.fov0&&(o.fov=qe.fov0),Oa(D),qe.fov0=o.fov,qe.t>0&&qe.camera(k||j===2&&!T.onFoot?"eyes":"");{let K=window.__ski.fixed;K&&(o.position.set(K[0],K[1],K[2]),o.up.set(0,1,0),o.lookAt(K[3],K[4],K[5]),o.fov=50)}Ba(D),It(D)}ci.step(D,o,innerWidth,innerHeight,T),A.friends=ci.spots,ct(D),E.update(D),ot(D),N.update(T,B==="menu"||!!et,B==="menu"?0:Math.min(1,R.now[3]/17)**2*(.6+.4*R.gust)*(k?.25:1)),J||((qe.t<1||++Xe%(e?20:4)===0)&&Ut(qe.t<1?D:D*4),B==="menu"&&(bn===0||bn===25)&&qe.wall(n.domElement),B==="menu"&&bn++,qe.t>0&&qe.live(D),B==="ski"&&hi.draw(D,o,innerWidth,innerHeight))}window.__ski={swap:xe,phone:qe,takeOut:yr,riding:()=>et&&{lift:_.lifts.indexOf(et.L),k:et.k,s:et.s},party:ci,talk:hi,folk:vr,sky:R,snowfall:U,spray:E,s:T,world:r,crowd:A,view:()=>j,tick:Sn,run:D=>{for(let V=0;V<D*60;V++)Sn(1/60,Pt(),!0)},dropIn:tt,startRun:lt,toPark:Ot,topOf:Ht,lifts:_,renderer:n,body:b,rideLift:(D,V)=>{let J=_.lifts.find(K=>K.name===D);et=Dt(J,V),B="ski",gt=!0},toLodge:Rt,lodges:w,walker:x,skisOff:le,skisOn:X,dress:De,mine:li,wear:()=>pr(),soft:e,setView:D=>{j=D,gt=!0},cam:o,terrain:m,trees:y,toggleMap:ne,hide:()=>{Et("menu").hidden=!0,Et("hud").hidden=!1}},Et("bar").style.width="100%",Et("load").hidden=!0,Et("menu").hidden=!1,qs.has("still")?Sn(.016):requestAnimationFrame(Oe),window.__ready=!0,/^[A-Z]{5}$/.test(qs.get("party")||"")&&ci.join(qs.get("party"))}wM().catch(s=>{console.error(s),Et("load").hidden=!1,Et("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
