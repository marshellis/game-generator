(()=>{var Ff=0,Uh=1,Of=2;var Do=1,zf=2,yr=3,Di=0,Tn=1,me=2,Ds=0,_r=1,Uo=2,Fh=3,Oh=4,kf=5;var Us=100,Bf=101,Vf=102,Gf=103,Hf=104,Wf=200,Xf=201,qf=202,Yf=203,zh=204,kh=205,Zf=206,Jf=207,$f=208,Kf=209,jf=210,Qf=211,td=212,ed=213,nd=214,Ja=0,$a=1,Ka=2,cr=3,ja=4,Qa=5,tl=6,el=7,Bh=0,id=1,sd=2,Ui=0,Vh=1,Gh=2,Hh=3,Wh=4,Xh=5,qh=6,Yh=7;var Zh=300,ji=301,gs=302,Fo=303,Oo=304,nl=1e3,jn=1001,il=1002,Ge=1003,Pl=1004;var Jh=1005;var rn=1006,rd=1007;var Wn=1008;var on=1009,$h=1010,Kh=1011,Mr=1012,Ll=1013,ni=1014,zn=1015,ii=1016,Nl=1017,Dl=1018,Fs=1020,jh=35902,Qh=35899,tu=1021,eu=1022,un=1023,Pi=1026,Fi=1027,Os=1028,Ul=1029,Oi=1030,Fl=1031;var Ol=1033,zo=33776,ko=33777,Bo=33778,Vo=33779,zl=35840,kl=35841,Bl=35842,Vl=35843,Gl=36196,Hl=37492,Wl=37496,Xl=37488,ql=37489,Go=37490,Yl=37491,Zl=37808,Jl=37809,$l=37810,Kl=37811,jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,Ho=36285,dc=36286;var ro=2300,sl=2301,Ya=2302,Th=2303,Ah=2400,Eh=2401,Ch=2402;var od=3200;var nu=0,ad=1,Qi="",In="srgb",Is="srgb-linear",oo="linear",Fe="srgb";var Za=7680;var ld=519,cd=512,hd=513,ud=514,iu=515,fd=516,dd=517,su=518,ru=519,pd=35044,Mi=35048;var Ee="300 es",li=2e3,ao=2001;function om(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(am.Float16Array=Float16Array);function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=lo("canvas");return i.style.display="block",i}var ef={},hr=null;function ou(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=gd(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=gd(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ii(...i){let t=i.join(" ");t in ef||(ef[t]=!0,ue(...i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[Ja]:Ja,[Ka]:tl,[ja]:ja,[cr]:Qa,[$a]:$a,[tl]:Ka,[el]:el,[Qa]:cr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qc=Math.PI/180,rl=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function cm(i,t){return(i%t+t)%t}function th(i,t,e){return(1-e)*i+e*t}function pc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function um(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],d=r[o+1],f=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==d||h!==f){let m=l*p+c*d+h*f+u*v;m<0&&(p=-p,d=-d,f=-f,v=-v,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);g=Math.sin(g*x)/_,a=Math.sin(a*x)/_,l=l*g+p*a,c=c*g+d*a,h=h*g+f*a,u=u*g+v*a}else{l=l*g+p*a,c=c*g+d*a,h=h*g+f*a,u=u*g+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*d-c*p,t[e+1]=l*f+h*p+c*u-a*d,t[e+2]=c*f+h*d+a*p-l*u,t[e+3]=h*f-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),d=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"YZX":this._x=p*h*u+c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u-p*d*f;break;case"XZY":this._x=p*h*u-c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u+p*d*f;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new H,nf=new De,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],f=n[8],v=s[0],m=s[3],g=s[6],x=s[1],_=s[4],M=s[7],b=s[2],S=s[5],y=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*m+a*_+l*S,r[6]=o*g+a*M+l*y,r[1]=c*v+h*x+u*b,r[4]=c*m+h*_+u*S,r[7]=c*g+h*M+u*y,r[2]=p*v+d*x+f*b,r[5]=p*m+d*_+f*S,r[8]=p*g+d*M+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,f=e*u+n*p+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nh=new de,sf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var Pe=fm();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=lo("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var pm=0,sh=new H,On=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=rn,o=Wn,a=un,l=on,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=br(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nl:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nl:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Zh;On.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,b=(g+1)/2,S=(h+p)/4,y=(u+v)/4,w=(f+m)/4;return _>M&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=y/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=y/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(p-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},co=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,p,d,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,d,f,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,p,d,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,f=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+f*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=f+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,f=c*h,v=c*u;e[0]=p+v*a,e[4]=f*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-f,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,f=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=f+d*a,e[1]=d+f*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,f=a*h,v=a*u;e[0]=l*h,e[4]=f*c-d,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=d*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,f=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=f*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+f,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,d=o*c,f=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=d*u-f,e[2]=f*u-d,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),rs.crossVectors(n,$n),rs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),rs.crossVectors(n,$n)),rs.normalize(),xa.crossVectors($n,rs),s[0]=rs.x,s[4]=xa.x,s[8]=$n.x,s[1]=rs.y,s[5]=xa.y,s[9]=$n.y,s[2]=rs.z,s[6]=xa.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],f=n[2],v=n[6],m=n[10],g=n[14],x=n[3],_=n[7],M=n[11],b=n[15],S=s[0],y=s[4],w=s[8],E=s[12],A=s[1],P=s[5],N=s[9],I=s[13],F=s[2],O=s[6],k=s[10],z=s[14],q=s[3],T=s[7],L=s[11],X=s[15];return r[0]=o*S+a*A+l*F+c*q,r[4]=o*y+a*P+l*O+c*T,r[8]=o*w+a*N+l*k+c*L,r[12]=o*E+a*I+l*z+c*X,r[1]=h*S+u*A+p*F+d*q,r[5]=h*y+u*P+p*O+d*T,r[9]=h*w+u*N+p*k+d*L,r[13]=h*E+u*I+p*z+d*X,r[2]=f*S+v*A+m*F+g*q,r[6]=f*y+v*P+m*O+g*T,r[10]=f*w+v*N+m*k+g*L,r[14]=f*E+v*I+m*z+g*X,r[3]=x*S+_*A+M*F+b*q,r[7]=x*y+_*P+M*O+b*T,r[11]=x*w+_*N+M*k+b*L,r[15]=x*E+_*I+M*z+b*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],f=t[3],v=t[7],m=t[11],g=t[15],x=l*d-c*p,_=a*d-c*u,M=a*p-l*u,b=o*d-c*h,S=o*p-l*h,y=o*u-a*h;return e*(v*x-m*_+g*M)-n*(f*x-m*b+g*S)+s*(f*_-v*b+g*y)-r*(f*M-v*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],f=t[12],v=t[13],m=t[14],g=t[15],x=e*a-n*o,_=e*l-s*o,M=e*c-r*o,b=n*l-s*a,S=n*c-r*a,y=s*c-r*l,w=h*v-u*f,E=h*m-p*f,A=h*g-d*f,P=u*m-p*v,N=u*g-d*v,I=p*g-d*m,F=x*I-_*N+M*P+b*A-S*E+y*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(a*I-l*N+c*P)*O,t[1]=(s*N-n*I-r*P)*O,t[2]=(v*y-m*S+g*b)*O,t[3]=(p*S-u*y-d*b)*O,t[4]=(l*A-o*I-c*E)*O,t[5]=(e*I-s*A+r*E)*O,t[6]=(m*M-f*y-g*_)*O,t[7]=(h*y-p*M+d*_)*O,t[8]=(o*N-a*A+c*w)*O,t[9]=(n*A-e*N-r*w)*O,t[10]=(f*S-v*M+g*x)*O,t[11]=(u*M-h*S-d*x)*O,t[12]=(a*E-o*P-l*w)*O,t[13]=(e*P-n*E+s*w)*O,t[14]=(v*_-f*b-m*x)*O,t[15]=(h*b-u*_+p*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,f=r*u,v=o*h,m=o*u,g=a*u,x=l*c,_=l*h,M=l*u,b=n.x,S=n.y,y=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+M)*b,s[2]=(f-_)*b,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(p+g))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(f+_)*y,s[9]=(m-x)*y,s[10]=(1-(p+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),f,v;if(l)f=r/(o-r),v=o*r/(o-r);else if(a===li)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ao)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=li,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),f,v;if(l)f=1/(o-r),v=o/(o-r);else if(a===li)f=-2/(o-r),v=-(o+r)/(o-r);else if(a===ao)f=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new H,ui=new re,mm=new H(0,0,0),gm=new H(1,1,1),rs=new H,xa=new H,$n=new H,of=new re,af=new De,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,lf=new H,$s=new De,Wi=new re,va=new H,$r=new H,vm=new H,ym=new De,cf=new H(1,0,0),hf=new H(0,1,0),uf=new H(0,0,1),ff={type:"added"},_m={type:"removed"},Ks={type:"childadded",child:null},rh={type:"childremoved",child:null},oh=!0,ah=!0,gi=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new cn,n=new De,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new de}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(uf,t)}translateOnAxis(t,e){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt($r,va,this.up):Wi.lookAt(va,$r,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Wi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};gi.DEFAULT_UP=new H(0,1,0);var $e=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;c.inputState.pinching&&p>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=cm(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lh(o,r,t+1/3),this.g=lh(o,r,t),this.b=lh(o,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Pe.workingToColorSpace(Rn.copy(this),t),Math.round(Te(Rn.r*255,0,255))*65536+Math.round(Te(Rn.g*255,0,255))*256+Math.round(Te(Rn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=In){Pe.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ts),fi.s===0&&(fi.h=Ts.h),Ts.s===0&&(Ts.h=fi.h);let n=th(fi.h,Ts.h,e),s=th(fi.s,Ts.s,e),r=th(fi.l,Ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Me;Me.NAMES=yd;var cs=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new H,Xi=new H,ch=new H,qi=new H,js=new H,Qs=new H,df=new H,hh=new H,uh=new H,fh=new H,dh=new We,ph=new We,mh=new We,uo=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Xi.subVectors(n,e),ch.subVectors(t,e);let o=di.dot(di),a=di.dot(Xi),l=di.dot(ch),c=Xi.dot(Xi),h=Xi.dot(ch),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Xi.subVectors(t,e),di.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),di.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),hh.subVectors(t,n);let l=js.dot(hh),c=Qs.dot(hh);if(l<=0&&c<=0)return e.copy(n);uh.subVectors(t,s);let h=js.dot(uh),u=Qs.dot(uh);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(js,o);fh.subVectors(t,r);let d=js.dot(fh),f=Qs.dot(fh);if(f>=0&&d<=f)return e.copy(r);let v=d*c-l*f;if(v<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Qs,a);let m=h*f-d*u;if(m<=0&&u-h>=0&&d-f>=0)return df.subVectors(r,s),a=(u-h)/(u-h+(d-f)),e.copy(s).addScaledVector(df,a);let g=1/(m+v+p);return o=v*g,a=p*g,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),_a.subVectors(this.max,Kr),tr.subVectors(t.a,Kr),er.subVectors(t.b,Kr),nr.subVectors(t.c,Kr),!gh(bm,tr,er,nr,_a)))return!1;os.subVectors(er,tr),as.subVectors(nr,er),As.subVectors(tr,nr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-As.z,As.y,os.z,0,-os.x,as.z,0,-as.x,As.z,0,-As.x,-os.y,os.x,0,-as.y,as.x,0,-As.y,As.x,0];return gh(e,tr,er,nr,_a)?(Ma.crossVectors(os,as),e=[Ma.x,Ma.y,Ma.z],gh(e,tr,er,nr,_a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new H,new H,new H,new H,new H,new H,new H,new H],pi=new H,ya=new Hn,tr=new H,er=new H,nr=new H,os=new H,as=new H,As=new H,Kr=new H,_a=new H,Ma=new H,Es=new H,bm=[1,0,0,0,1,0,0,0,1];function gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new H,ba=new Lt,Sm=0,je=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.array)}};var fo=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},wm=new Hn,jr=new H,xh=new H,Qn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(xh)),this.expandByPoint(jr.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tm=0,ai=new re,vh=new gi,ir=new H,Kn=new Hn,Qr=new Hn,Ci=new H,Sa=new H,wa=new H,Ae=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(om(t)?po:fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,Kn.min),wa.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(wa)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Sa.addVectors(Kn.min,Qr.min),wa.addVectors(Kn.max,Qr.max),Kn.expandByPoint(Sa),Kn.expandByPoint(wa)):(Kn.expandByPoint(Qr.min),Kn.expandByPoint(Qr.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ci.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),Ci.add(ir)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new H,l[E]=new H;let h=new H,u=new H,p=new H,d=new Lt,f=new Lt,v=new Lt,m=new H,g=new H;function x(E,A,P){c[E]=c[A]=c[P]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,P),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(h),p.sub(h),f.sub(d),v.sub(d);let N=1/(f.x*v.y-v.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-f.y).multiplyScalar(N),g.copy(p).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(N),a[E].add(m),a[A].add(m),a[P].add(m),l[E].add(g),l[A].add(g),l[P].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,A=_.length;E<A;++E){let P=_[E],N=P.start,I=P.count;for(let F=N,O=Math.min(t.count,N+I);F<O;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new H,b=new H,S=new H,y=new H;function w(E){S.fromBufferAttribute(s,E),y.copy(S);let A=a[E];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),b.crossVectors(y,A);let N=b.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,N)}for(let E=0,A=n.count;E<A;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let p=0,d=t.count;p<d;p+=3){let f=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,f=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)p[f++]=c[d++]}return new je(p,h,u)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yh=new H,Am=new H,Em=new de,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cm=0,hs=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=_r,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=kh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new H,_h=new H,Ta=new H,Aa=new H,mo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_h.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),Aa.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ta),a=Aa.dot(this.direction),l=-Aa.dot(Ta),c=Aa.lengthSq(),h=Math.abs(1-o*o),u,p,d,f;if(h>0)if(u=o*l-a,p=o*a-l,f=r*h,u>=0)if(p>=-f)if(p<=f){let v=1/h;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=f?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_h).addScaledVector(Ta,p),d}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,d=t.z-o.z,f=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,_=n.z-o.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(h),y,w,E,A,P,N,I,F,O,k,z,q;if(M>=b&&M>=S?(E=l,N=u,O=f,q=g,l>=0?(y=c,w=h,A=p,P=d,I=v,F=m,k=x,z=_):(y=h,w=c,A=d,P=p,I=m,F=v,k=_,z=x)):b>=S?(E=c,N=p,O=v,q=x,c>=0?(y=h,w=l,A=d,P=u,I=m,F=f,k=_,z=g):(y=l,w=h,A=u,P=d,I=f,F=m,k=g,z=_)):(E=h,N=d,O=m,q=_,h>=0?(y=l,w=c,A=u,P=p,I=f,F=v,k=g,z=x):(y=c,w=l,A=p,P=u,I=v,F=f,k=x,z=g)),E===0)return null;let T=y/E,L=w/E,X=1/E,J=A-T*N,ut=P-L*N,B=I-T*O,tt=F-L*O,at=k-T*q,K=z-L*q,ct=at*tt-K*B,mt=J*K-ut*at,zt=B*ut-tt*J;if(s){if(ct<0||mt<0||zt<0)return null}else if((ct<0||mt<0||zt<0)&&(ct>0||mt>0||zt>0))return null;let Et=ct+mt+zt;if(Et===0)return null;let wt=X*(ct*N+mt*O+zt*q);return(Et>0?wt<0:wt>0)?null:this.at(wt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cl=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pf=new re,Cs=new mo,Ea=new Qn,mf=new H,Ca=new H,Ra=new H,Ia=new H,gf=new H,xf=new H,vf=new H,Pa=new Lt,La=new Lt,Na=new Lt,Mh=new We,Da=new We,yf=new H,Ua=new H,he=class extends gi{constructor(t=new Ae,e=new cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Da.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Mh.fromBufferAttribute(o[c],e),a?Da.addScaledVector(Mh,u):Da.addScaledVector(Mh.sub(n),u))}n.add(Da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Ea.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ea,mf)===null||Cs.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,b=_;M<b;M+=3){let S=a.getX(M),y=a.getX(M+1),w=a.getX(M+2);s=Fa(this,g,t,n,c,h,u,S,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=f,g=v;m<g;m+=3){let x=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=Fa(this,o,t,n,c,h,u,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,b=_;M<b;M+=3){let S=M,y=M+1,w=M+2;s=Fa(this,g,t,n,c,h,u,S,y,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=f,g=v;m<g;m+=3){let x=m,_=m+1,M=m+2;s=Fa(this,o,t,n,c,h,u,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rm(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ca),i.getVertexAttribute("position",l,Ra),i.getVertexAttribute("position",c,Ia);let h=Rm(i,t,e,n,Ca,Ra,Ia,yf);if(h){let u=new H;uo.getBarycoord(yf,Ca,Ra,Ia,u),s&&(i.getVertexAttribute("uv",a,Pa),i.getVertexAttribute("uv",l,La),i.getVertexAttribute("uv",c,Na),h.uv=new Lt().addScaledVector(Pa,u.x).addScaledVector(La,u.y).addScaledVector(Na,u.z)),r&&(i.getVertexAttribute("uv1",a,Pa),i.getVertexAttribute("uv1",l,La),i.getVertexAttribute("uv1",c,Na),h.uv1=new Lt().addScaledVector(Pa,u.x).addScaledVector(La,u.y).addScaledVector(Na,u.z)),o&&(i.getVertexAttribute("normal",a,gf),i.getVertexAttribute("normal",l,xf),i.getVertexAttribute("normal",c,vf),h.normal=new H().addScaledVector(gf,u.x).addScaledVector(xf,u.y).addScaledVector(vf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new H,materialIndex:0};uo.getNormal(Ca,Ra,Ia,p.normal),h.face=p,h.barycoord=u}return h}var $i=class extends On{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ge,h=Ge,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new re,_f=new re,Oa=[],Mf=new Hn,Im=new re,to=new he,eo=new Qn,Ni=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Mf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),eo.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),_f.multiplyMatrices(n,sr),to.matrixWorld=_f,to.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,Os,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new Qn,Pm=new Lt(.5,.5),za=new H,Ki=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],f=r[8],v=r[9],m=r[10],g=r[11],x=r[12],_=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-f,b-x).normalize(),s[1].setComponents(c+o,d+h,g+f,b+x).normalize(),s[2].setComponents(c+a,d+u,g+v,b+_).normalize(),s[3].setComponents(c-a,d-u,g-v,b-_).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,d-p,g-m,b-M).normalize();else if(s[4].setComponents(c-l,d-p,g-m,b-M).normalize(),e===li)s[5].setComponents(c+l,d+p,g+m,b+M).normalize();else if(e===ao)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=Pm.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bf=new re,hl=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(bf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ul=class extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sf=new re,Rh=new mo,ka=new Qn,Ba=new H,go=class extends gi{constructor(t=new Ae,e=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;Sf.copy(s).invert(),Rh.copy(t.ray).applyMatrix4(Sf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let f=p,v=d;f<v;f++){let m=c.getX(f);Ba.fromBufferAttribute(u,m),wf(Ba,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let f=p,v=d;f<v;f++)Ba.fromBufferAttribute(u,f),wf(Ba,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wf(i,t,e,n,s,r,o){let a=Rh.distanceSqToPoint(i);if(a<e){let l=new H;Rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends On{constructor(t=[],e=ji,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ps=class extends On{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends On{constructor(t,e,n=ni,s,r,o,a=Ge,l=Ge,c,h=Pi,u=1){if(h!==Pi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vo=class extends xi{constructor(t,e=ni,n=ji,s,r,o=Ge,a=Ge,l,c=Pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yo=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},us=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function f(v,m,g,x,_,M,b,S,y,w,E){let A=M/y,P=b/w,N=M/2,I=b/2,F=S/2,O=y+1,k=w+1,z=0,q=0,T=new H;for(let L=0;L<k;L++){let X=L*P-I;for(let J=0;J<O;J++){let ut=J*A-N;T[v]=ut*x,T[m]=X*_,T[g]=F,c.push(T.x,T.y,T.z),T[v]=0,T[m]=0,T[g]=S>0?1:-1,h.push(T.x,T.y,T.z),u.push(J/y),u.push(1-L/w),z+=1}}for(let L=0;L<w;L++)for(let X=0;X<y;X++){let J=p+X+O*L,ut=p+X+O*(L+1),B=p+(X+1)+O*(L+1),tt=p+(X+1)+O*L;l.push(J,ut,tt),l.push(ut,B,tt),q+=6}a.addGroup(d,q,E),d+=q,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],f=0,v=[],m=n/2,g=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(d,2));function x(){let M=new H,b=new H,S=0,y=(e-t)/n;for(let w=0;w<=r;w++){let E=[],A=w/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,F=I*l+a,O=Math.sin(F),k=Math.cos(F);b.x=P*O,b.y=-A*n+m,b.z=P*k,u.push(b.x,b.y,b.z),M.set(O,y,k).normalize(),p.push(M.x,M.y,M.z),d.push(I,1-A),E.push(f++)}v.push(E)}for(let w=0;w<s;w++)for(let E=0;E<r;E++){let A=v[E][w],P=v[E+1][w],N=v[E+1][w+1],I=v[E][w+1];(t>0||E!==0)&&(h.push(A,P,I),S+=3),(e>0||E!==r-1)&&(h.push(P,N,I),S+=3)}c.addGroup(g,S,0),g+=S}function _(M){let b=f,S=new Lt,y=new H,w=0,E=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),p.push(0,A,0),d.push(.5,.5),f++;let P=f;for(let N=0;N<=s;N++){let F=N/s*l+a,O=Math.cos(F),k=Math.sin(F);y.x=E*k,y.y=m*A,y.z=E*O,u.push(y.x,y.y,y.z),p.push(0,A,0),S.x=O*.5+.5,S.y=k*.5*A+.5,d.push(S.x,S.y),f++}for(let N=0;N<s;N++){let I=b+N,F=P+N;M===!0?h.push(F,F+1,I):h.push(F+1,F,I),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new re;for(let d=0;d<=t;d++){let f=d/t;s[d]=this.getTangentAt(f,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,f))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],d*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Tf=new H,Af=new H,bh=new lu,Sh=new lu,wh=new lu,pr=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Af.subVectors(s[0],s[1]).add(s[0]),c=Af);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),bh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,f,v,m),Sh.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,f,v,m),wh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,f,v,m)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(bh.calc(l),Sh.calc(l),wh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ef(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Lm(i,t){let e=1-i;return e*e*t}function Nm(i,t){return 2*(1-i)*i*t}function Dm(i,t){return i*i*t}function io(i,t,e,n){return Lm(i,t)+Nm(i,e)+Dm(i,n)}function Um(i,t){let e=1-i;return e*e*e*t}function Fm(i,t){let e=1-i;return 3*e*e*i*t}function Om(i,t){return 3*(1-i)*i*i*t}function zm(i,t){return i*i*i*t}function so(i,t,e,n,s){return Um(i,t)+Fm(i,e)+Om(i,n)+zm(i,s)}var _o=class extends ti{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends ti{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(t,s.x,r.x,o.x,a.x),so(t,s.y,r.y,o.y,a.y),so(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends ti{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends ti{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends ti{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends ti{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(io(t,s.x,r.x,o.x),io(t,s.y,r.y,o.y),io(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ef(a,l.x,c.x,h.x,u.x),Ef(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:pr,CubicBezierCurve:_o,CubicBezierCurve3:dl,EllipseCurve:dr,LineCurve:Mo,LineCurve3:pl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:So,SplineCurve:wo}),gl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},To=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Mo(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new bo(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _o(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new dr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vi=class extends To{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new To().fromJSON(s))}return this}};function km(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_d(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let p=e;p<s;p+=e){let d=i[p],f=i[p+1];d<a&&(a=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ao(r,o,e,a,l,c,0),o}function _d(i,t,e,n,s){let r;if(s===e0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cf(o/n|0,i[o],i[o+1],r);return r&&mr(r,r.next)&&(Co(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||en(e.prev,e,e.next)===0)){if(Co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vm(i,n,s,r):Bm(i)){t.push(l.i,i.i,c.i),Co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Gm(Ns(i),t),Ao(i,t,e,n,s,r,2)):o===2&&Hm(i,t,e,n,s,r):Ao(Ns(i),t,e,n,s,r,1);break}}}function Bm(i){let t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&no(s,a,r,l,o,c,f.x,f.y)&&en(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Vm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,d=Math.min(a,l,c),f=Math.min(h,u,p),v=Math.max(a,l,c),m=Math.max(h,u,p),g=Ih(d,f,t,e,n),x=Ih(v,m,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=g&&M&&M.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==s&&_!==o&&no(a,h,l,u,c,p,_.x,_.y)&&en(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=v&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&no(a,h,l,u,c,p,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=f&&_.y<=m&&_!==s&&_!==o&&no(a,h,l,u,c,p,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&no(a,h,l,u,c,p,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Gm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&bd(n,e,e.next,s)&&Eo(n,s)&&Eo(s,n)&&(t.push(n.i,e.i,s.i),Co(e),Co(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function Hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=Sd(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Ao(o,t,e,n,s,r,0),Ao(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=_d(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Km(c))}s.sort(Xm);for(let r=0;r<s.length;r++)e=qm(s[r],e);return e}function Xm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qm(i,t){let e=Ym(i,t);if(!e)return t;let n=Sd(e,i);return Ns(n,n.next),Ns(e,e.next)}function Ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Md(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Eo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Zm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Zm(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function Jm(i,t,e,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$m(s)}function $m(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ih(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Km(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Md(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function no(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Md(i,t,e,n,s,r,o,a)}function jm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qm(i,t)&&(Eo(i,t)&&Eo(t,i)&&t0(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||mr(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function bd(i,t,e,n){let s=Ga(en(i,t,e)),r=Ga(en(i,t,n)),o=Ga(en(e,n,i)),a=Ga(en(e,n,t));return!!(s!==r&&o!==a||s===0&&Va(i,e,t)||r===0&&Va(i,n,t)||o===0&&Va(e,i,n)||a===0&&Va(e,t,n))}function Va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function Qm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Eo(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function t0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sd(i,t){let e=Ph(i.i,i.x,i.y),n=Ph(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cf(i,t,e,n){let s=Ph(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lh=class{static triangulate(t,e,n=2){return km(t,e,n)}},Gn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Rf(t),If(n,t);let o=t.length;e.forEach(Rf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,If(n,e[l]);let a=Lh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function If(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gr=class i extends Ae{constructor(t=new vi([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:n0,_,M=!1,b,S,y,w;if(g){_=g.getSpacedPoints(h),M=!0,p=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Z),S=new H,y=new H,w=new H}p||(m=0,d=0,f=0,v=0);let E=a.extractPoints(c),A=E.shape,P=E.holes;!Gn.isClockWise(A)&&(A=A.reverse());for(let Z=0,it=P.length;Z<it;Z++){let dt=P[Z];Gn.isClockWise(dt)&&(P[Z]=dt.reverse())}function I(Z){let dt=10000000000000001e-36,yt=Z[0];for(let _t=1;_t<=Z.length;_t++){let Yt=_t%Z.length,Wt=Z[Yt],ae=Wt.x-yt.x,_e=Wt.y-yt.y,ve=ae*ae+_e*_e,W=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(yt.x),Math.abs(yt.y)),Ze=dt*W*W;if(ve<=Ze){Z.splice(Yt,1),_t--;continue}yt=Wt}}I(A),P.forEach(I);let F=P.length,O=A;for(let Z=0;Z<F;Z++){let it=P[Z];A=A.concat(it)}function k(Z,it,dt){return it||ce("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(it,dt)}let z=A.length;function q(Z,it,dt){let yt,_t,Yt,Wt=Z.x-it.x,ae=Z.y-it.y,_e=dt.x-Z.x,ve=dt.y-Z.y,W=Wt*Wt+ae*ae,Ze=Wt*ve-ae*_e;if(Math.abs(Ze)>Number.EPSILON){let ye=Math.sqrt(W),Ce=Math.sqrt(_e*_e+ve*ve),Tt=it.x-ae/ye,ke=it.y+Wt/ye,Bt=dt.x-ve/Ce,$t=dt.y+_e/Ce,D=((Bt-Tt)*ve-($t-ke)*_e)/(Wt*ve-ae*_e);yt=Tt+Wt*D-Z.x,_t=ke+ae*D-Z.y;let C=yt*yt+_t*_t;if(C<=2)return new Lt(yt,_t);Yt=Math.sqrt(C/2)}else{let ye=!1;Wt>Number.EPSILON?_e>Number.EPSILON&&(ye=!0):Wt<-Number.EPSILON?_e<-Number.EPSILON&&(ye=!0):Math.sign(ae)===Math.sign(ve)&&(ye=!0),ye?(yt=-ae,_t=Wt,Yt=Math.sqrt(W)):(yt=Wt,_t=ae,Yt=Math.sqrt(W/2))}return new Lt(yt/Yt,_t/Yt)}let T=[];for(let Z=0,it=O.length,dt=it-1,yt=Z+1;Z<it;Z++,dt++,yt++)dt===it&&(dt=0),yt===it&&(yt=0),T[Z]=q(O[Z],O[dt],O[yt]);let L=[],X,J=T.concat();for(let Z=0,it=F;Z<it;Z++){let dt=P[Z];X=[];for(let yt=0,_t=dt.length,Yt=_t-1,Wt=yt+1;yt<_t;yt++,Yt++,Wt++)Yt===_t&&(Yt=0),Wt===_t&&(Wt=0),X[yt]=q(dt[yt],dt[Yt],dt[Wt]);L.push(X),J=J.concat(X)}let ut;if(m===0)ut=Gn.triangulateShape(O,P);else{let Z=[],it=[];for(let dt=0;dt<m;dt++){let yt=dt/m,_t=d*Math.cos(yt*Math.PI/2),Yt=f*Math.sin(yt*Math.PI/2)+v;for(let Wt=0,ae=O.length;Wt<ae;Wt++){let _e=k(O[Wt],T[Wt],Yt);mt(_e.x,_e.y,-_t),yt===0&&Z.push(_e)}for(let Wt=0,ae=F;Wt<ae;Wt++){let _e=P[Wt];X=L[Wt];let ve=[];for(let W=0,Ze=_e.length;W<Ze;W++){let ye=k(_e[W],X[W],Yt);mt(ye.x,ye.y,-_t),yt===0&&ve.push(ye)}yt===0&&it.push(ve)}}ut=Gn.triangulateShape(Z,it)}let B=ut.length,tt=f+v;for(let Z=0;Z<z;Z++){let it=p?k(A[Z],J[Z],tt):A[Z];M?(y.copy(b.normals[0]).multiplyScalar(it.x),S.copy(b.binormals[0]).multiplyScalar(it.y),w.copy(_[0]).add(y).add(S),mt(w.x,w.y,w.z)):mt(it.x,it.y,0)}for(let Z=1;Z<=h;Z++)for(let it=0;it<z;it++){let dt=p?k(A[it],J[it],tt):A[it];M?(y.copy(b.normals[Z]).multiplyScalar(dt.x),S.copy(b.binormals[Z]).multiplyScalar(dt.y),w.copy(_[Z]).add(y).add(S),mt(w.x,w.y,w.z)):mt(dt.x,dt.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let it=Z/m,dt=d*Math.cos(it*Math.PI/2),yt=f*Math.sin(it*Math.PI/2)+v;for(let _t=0,Yt=O.length;_t<Yt;_t++){let Wt=k(O[_t],T[_t],yt);mt(Wt.x,Wt.y,u+dt)}for(let _t=0,Yt=P.length;_t<Yt;_t++){let Wt=P[_t];X=L[_t];for(let ae=0,_e=Wt.length;ae<_e;ae++){let ve=k(Wt[ae],X[ae],yt);M?mt(ve.x,ve.y+_[h-1].y,_[h-1].x+dt):mt(ve.x,ve.y,u+dt)}}}at(),K();function at(){let Z=s.length/3;if(p){let it=0,dt=z*it;for(let yt=0;yt<B;yt++){let _t=ut[yt];zt(_t[2]+dt,_t[1]+dt,_t[0]+dt)}it=h+m*2,dt=z*it;for(let yt=0;yt<B;yt++){let _t=ut[yt];zt(_t[0]+dt,_t[1]+dt,_t[2]+dt)}}else{for(let it=0;it<B;it++){let dt=ut[it];zt(dt[2],dt[1],dt[0])}for(let it=0;it<B;it++){let dt=ut[it];zt(dt[0]+z*h,dt[1]+z*h,dt[2]+z*h)}}n.addGroup(Z,s.length/3-Z,0)}function K(){let Z=s.length/3,it=0;ct(O,it),it+=O.length;for(let dt=0,yt=P.length;dt<yt;dt++){let _t=P[dt];ct(_t,it),it+=_t.length}n.addGroup(Z,s.length/3-Z,1)}function ct(Z,it){let dt=Z.length;for(;--dt>=0;){let yt=dt,_t=dt-1;_t<0&&(_t=Z.length-1);for(let Yt=0,Wt=h+m*2;Yt<Wt;Yt++){let ae=z*Yt,_e=z*(Yt+1),ve=it+yt+ae,W=it+_t+ae,Ze=it+_t+_e,ye=it+yt+_e;Et(ve,W,Ze,ye)}}}function mt(Z,it,dt){l.push(Z),l.push(it),l.push(dt)}function zt(Z,it,dt){wt(Z),wt(it),wt(dt);let yt=s.length/3,_t=x.generateTopUV(n,s,yt-3,yt-2,yt-1);jt(_t[0]),jt(_t[1]),jt(_t[2])}function Et(Z,it,dt,yt){wt(Z),wt(it),wt(yt),wt(it),wt(dt),wt(yt);let _t=s.length/3,Yt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);jt(Yt[0]),jt(Yt[1]),jt(Yt[3]),jt(Yt[1]),jt(Yt[2]),jt(Yt[3])}function wt(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function jt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ml[s.type]().fromJSON(s)),new i(n,t.options)}},n0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,o),new Lt(a,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],d=t[s*3+1],f=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-u),new Lt(p,1-f),new Lt(v,1-g)]:[new Lt(a,1-l),new Lt(h,1-u),new Lt(d,1-f),new Lt(m,1-g)]}};function i0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yi=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,d=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*p-o;for(let _=0;_<c;_++){let M=_*u-r;f.push(M,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let _=x+c*g,M=x+c*(g+1),b=x+1+c*(g+1),S=x+1+c*g;d.push(_,M,S),d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class i extends Ae{constructor(t=new vi([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(h){let u=s.length/3,p=h.extractPoints(e),d=p.shape,f=p.holes;Gn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];Gn.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=Gn.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+u,M=x[1]+u,b=x[2]+u;n.push(_,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return s0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function s0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ro=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,p=new H,d=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],_=g/n,M=o+_*a,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let E=w/e,A=s+E*r;u.x=-S*Math.cos(A),u.y=b,u.z=S*Math.sin(A),f.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(E+y,1-_),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let _=h[g][x+1],M=h[g][x],b=h[g+1][x],S=h[g+1][x+1];(g!==0||o>0)&&d.push(_,M,S),(g!==n-1||l<Math.PI)&&d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Io=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new H,d=new H,f=new H;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),f.subVectors(d,p).normalize(),h.push(f.x,f.y,f.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,_=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Po=class i extends Ae{constructor(t=new So(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Lt,h=new H,u=[],p=[],d=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),g()}function m(_){h=t.getPointAt(_/e,h);let M=o.normals[_],b=o.binormals[_];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,w=Math.sin(y),E=-Math.cos(y);l.x=E*M.x+w*b.x,l.y=E*M.y+w*b.y,l.z=E*M.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let b=(s+1)*(_-1)+(M-1),S=(s+1)*_+(M-1),y=(s+1)*_+M,w=(s+1)*(_-1)+M;f.push(b,S,w),f.push(S,y,w)}}function x(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pf(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Pf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var wd={clone:zs,merge:Pn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=r0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vl=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,a=2*e-n;break;case Ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=t,l=2*n-e;break;case Ch:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(n-e)/(s-e),v=f*f,m=v*f,g=-p*m+2*p*v-p*f,x=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*f+1,_=(-1-d)*m+(1.5+d)*v+.5*f,M=d*m-d*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+_*o[l+b]+M*o[u+b];return r}},Ml=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},bl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(s-e),v=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*f;return r}let p=a*2,d=t-1;for(let f=0;f!==a;++f){let v=o[c+f],m=o[l+f],g=d*p+f*2,x=u[g],_=u[g+1],M=t*p+f*2,b=h[M],S=h[M+1],y=c0(n,e,x,b,s);r[f]=Td(y,v,_,S,m)}return r}};function Td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function l0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function c0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Td(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=l0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ha(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ha(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ha(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&lm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let f=0;f!==n;++f){let v=e[u+f];if(v!==e[p+f]||v!==e[d+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=sl;var ds=class extends ei{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ro;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="color";var Tl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ei{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ro;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],f=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new Cl,Rl=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=new H,Xa=new De,Ri=new H,No=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,Xa,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wa,Xa,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new H,Df=new Lt,Uf=new Lt,Fn=class extends No{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Df,Uf),e.subVectors(Uf,Df)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ms=class extends No{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _i=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var or=-90,ar=1,vr=class extends gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(or,ar,t,e);s.layers=this.layers,this.add(s);let r=new Fn(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new Fn(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new Fn(or,ar,t,e);a.layers=this.layers,this.add(a);let l=new Fn(or,ar,t,e);l.layers=this.layers,this.add(l);let c=new Fn(or,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Il=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",h0=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",u0="[^"+hu.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",uu),d0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),g0=new RegExp("^"+f0+d0+p0+m0+"$"),x0=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],Nh=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let e=g0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(e.objectIndex)||qa.includes(s)||qa.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Nh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);var Dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function fu(i,t,e,n){let s=v0(n);switch(e){case tu:return i*t;case Os:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case eu:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Vl:return Math.max(i,16)*Math.max(t,8)/4;case zl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Hl:case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wl:case Go:case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ho:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case on:case $h:return{byteLength:1,components:1};case Mr:case Kh:case ii:return{byteLength:2,components:1};case Nl:case Dl:return{byteLength:2,components:4};case ni:case Ll:case zn:return{byteLength:4,components:1};case jh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let d=0;for(let f=1;f<p.length;f++){let v=p[d],m=p[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,p[d]=m)}p.length=d+1;for(let f=0,v=p.length;f<v;f++){let m=p[f];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ANISOTROPY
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:M0,alphahash_pars_fragment:b0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:E0,aomap_pars_fragment:C0,batching_pars_vertex:R0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:L0,bsdfs:N0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:k0,color_fragment:B0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:H0,common:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:$0,colorspace_pars_fragment:K0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:vg,lights_fragment_begin:yg,lights_fragment_maps:_g,lights_fragment_end:Mg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Eg,map_pars_fragment:Cg,map_particle_fragment:Rg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Ng,morphcolor_vertex:Dg,morphnormal_vertex:Ug,morphtarget_pars_vertex:Fg,morphtarget_vertex:Og,normal_fragment_begin:zg,normal_fragment_maps:kg,normal_pars_fragment:Bg,normal_pars_vertex:Vg,normal_vertex:Gg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Zg,packing:Jg,premultiplied_alpha_fragment:$g,project_vertex:Kg,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:vx,worldpos_vertex:yx,background_vert:_x,background_frag:Mx,backgroundCube_vert:bx,backgroundCube_frag:Sx,cube_vert:wx,cube_frag:Tx,depth_vert:Ax,depth_frag:Ex,distance_vert:Cx,distance_frag:Rx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Lx,linedashed_frag:Nx,meshbasic_vert:Dx,meshbasic_frag:Ux,meshlambert_vert:Fx,meshlambert_frag:Ox,meshmatcap_vert:zx,meshmatcap_frag:kx,meshnormal_vert:Bx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Jx,shadow_vert:$x,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},qo=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Ds});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=rn),new vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new he(new us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ji||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vc(i,t,e){return new qo(i,{minFilter:Wn,generateMipmaps:t,type:ii,colorSpace:Is,depthBuffer:e})}function wr(i,t,e){return new xe({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:Tn,blending:Ds,depthTest:!1,depthWrite:!1})}function Ed(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t1=256,Rd=256,e1=512,mu=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(pc(6/r),16),t1),a=Math.min(2*o,Rd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vc(o,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=n1());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pc(s),Rd),e1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function n1(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ki={basic:{uniforms:Pn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Pn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Pn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Pn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Pn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Me(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Pn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Pn([Vt.points,Vt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Pn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Pn([Vt.common,Vt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Pn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Pn([Vt.sprite,Vt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Pn([Vt.common,Vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Pn([Vt.lights,Vt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ki.physical={uniforms:Pn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var mc={r:0,b:0,g:0},i1=new re,Jd=new de;Jd.set(-1,0,0,0,1,0,0,0,1);function s1(i,t,e,n,s,r){let o=new Me(0),a=s===!0?0:1,l,c,h=null,u=0,p=null,d=new WeakMap,f=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let y=S.mapping;(y===ji||y===gs||y===Fo||y===Oo)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,y=d.get(b);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(b,y));let w=b.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==w){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;f===null&&(f=new mu(i)),y.renderTarget=f.fromTexture(S,w,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function g(b){let S=!1,y=v(b);y===null?_(o,a):y&&y.isColor&&(_(y,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,S){let y=v(S);y&&y.isCubeTexture?(c===void 0&&(c=new he(new us(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:zs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Fe,(h!==y||u!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new he(new yi(2,2),new xe({name:"BackgroundMaterial",uniforms:zs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function _(b,S){b.getRGB(mc,cu(i)),e.buffers.color.setClear(mc.r,mc.g,mc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,_(o,a)},render:g,addToRenderList:x,dispose:M}}function r1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(P,N,I,F,O){let k=!1,z=u(P,F,I,N);r!==z&&(r=z,c(r.object)),k=d(P,F,I,O),k&&f(P,F,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(P,N,I,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,I,F){let O=F.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let z=P.isInstancedMesh===!0?P.id:0,q=k[z];q===void 0&&(q={},k[z]=q);let T=q[I.id];T===void 0&&(T={},q[I.id]=T);let L=T[O];return L===void 0&&(L=p(l()),T[O]=L),L}function p(P){let N=[],I=[],F=[];for(let O=0;O<e;O++)N[O]=0,I[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:F,object:P,attributes:{},index:null}}function d(P,N,I,F){let O=r.attributes,k=N.attributes,z=0,q=I.getAttributes();for(let T in q)if(q[T].location>=0){let X=O[T],J=k[T];if(J===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function f(P,N,I,F){let O={},k=N.attributes,z=0,q=I.getAttributes();for(let T in q)if(q[T].location>=0){let X=k[T];X===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let J={};J.attribute=X,X&&X.data&&(J.data=X.data),O[T]=J,z++}r.attributes=O,r.attributesNum=z,r.index=F}function v(){let P=r.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function m(P){g(P,0)}function g(P,N){let I=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;I[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),O[P]!==N&&(i.vertexAttribDivisor(P,N),O[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let I=0,F=N.length;I<F;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function _(P,N,I,F,O,k,z){z===!0?i.vertexAttribIPointer(P,N,I,O,k):i.vertexAttribPointer(P,N,I,F,O,k)}function M(P,N,I,F){v();let O=F.attributes,k=I.getAttributes(),z=N.defaultAttributeValues;for(let q in k){let T=k[q];if(T.location>=0){let L=O[q];if(L===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(L=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(L=P.instanceColor)),L!==void 0){let X=L.normalized,J=L.itemSize,ut=t.get(L);if(ut===void 0)continue;let B=ut.buffer,tt=ut.type,at=ut.bytesPerElement,K=tt===i.INT||tt===i.UNSIGNED_INT||L.gpuType===Ll;if(L.isInterleavedBufferAttribute){let ct=L.data,mt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,zt=L.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Et=0;Et<T.locationSize;Et++)g(T.location+Et,ct.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Et=0;Et<T.locationSize;Et++)m(T.location+Et);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Et=0;Et<T.locationSize;Et++)_(T.location+Et,J/T.locationSize,tt,X,mt*at,(zt+J/T.locationSize*Et)*at,K)}else{if(L.isInstancedBufferAttribute){for(let ct=0;ct<T.locationSize;ct++)g(T.location+ct,L.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ct=0;ct<T.locationSize;ct++)m(T.location+ct);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ct=0;ct<T.locationSize;ct++)_(T.location+ct,J/T.locationSize,tt,X,J*at,J/T.locationSize*ct*at,K)}}else if(z!==void 0){let X=z[q];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(T.location,X);break;case 3:i.vertexAttrib3fv(T.location,X);break;case 4:i.vertexAttrib4fv(T.location,X);break;default:i.vertexAttrib1fv(T.location,X)}}}}x()}function b(){E();for(let P in n){let N=n[P];for(let I in N){let F=N[I];for(let O in F){let k=F[O];for(let z in k)h(k[z].object),delete k[z];delete F[O]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let I in N){let F=N[I];for(let O in F){let k=F[O];for(let z in k)h(k[z].object),delete k[z];delete F[O]}}delete n[P.id]}function y(P){for(let N in n){let I=n[N];for(let F in I){let O=I[F];if(O[P.id]===void 0)continue;let k=O[P.id];for(let z in k)h(k[z].object),delete k[z];delete O[P.id]}}}function w(P){for(let N in n){let I=n[N],F=P.isInstancedMesh===!0?P.id:0,O=I[F];if(O!==void 0){for(let k in O){let z=O[k];for(let q in z)h(z[q].object),delete z[q];delete O[k]}delete I[F],Object.keys(I).length===0&&delete n[N]}}}function E(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function o1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function a1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==un&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==on&&y!==zn&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:b,samples:S}}function l1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,M=g.clippingState||null;l.value=M,M=h(f,p,_,d);for(let b=0;b!==_;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=d+v*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=d;_!==v;++_,M+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Id=256,c1=3,h1=20,$d=256,Kd=16,u1=3,f1=new H,d1=new Me,yc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=f1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(d1));let m=new vr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,pc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===gs?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vc(t,!1,!1),n=Math.log2(t)-c1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p1(),this._integrationMaterial=m1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-u1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($d*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=g1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function p1(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function m1(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function g1(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h1}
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
	`)}function x1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===Fo||d===Oo)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let v=new qo(f.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,f=d===Fo||d===Oo,v=d===ji||d===gs;if(f||v){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new yc(i)),m=f?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let x=p.image;return f&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new yc(i)),m=f?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,d){return d===Fo?p.mapping=ji:d===Oo&&(p.mapping=gs),p}function l(p){let d=0,f=6;for(let v=0;v<f;v++)p[v]!==void 0&&d++;return d===f}function c(p){let d=p.target;d.removeEventListener("dispose",c);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function v1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ii("WebGLRenderer: "+n+" extension not supported."),s}}}function y1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,_=m.count>=65535?po:fo,M=new _(Math.ceil(x/3)*6,1),b=M.array;if(v!==null){let y=v.array;g=v.version;for(let w=0,E=0;w<x;w+=3){let A=y[w+0],P=y[w+1],N=y[w+2];b[E++]=A,b[E++]=P,b[E++]=P,b[E++]=N,b[E++]=N,b[E++]=A}}else{g=m.version;for(let y=0,w=0;y<x;y+=3){let E=y+0,A=y+1,P=y+2;b[w++]=E,b[w++]=A,b[w++]=A,b[w++]=P,b[w++]=P,b[w++]=E}}M.version=g;let S=r.get(f);S&&t.remove(S),r.set(f,M)}function p(f){let v=r.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return r.get(f)}function d(){for(let f in s){let v=s[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function _1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,u*o,d),e.update(p,n,d))}function h(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=p[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function M1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b1(i,t,e){let n=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let E=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*u),y=new co(S,M,b,u);y.type=zn,y.needsUpdate=!0;let w=_*4;for(let A=0;A<u;A++){let P=m[A],N=g[A],I=x[A],F=M*b*4*A;for(let O=0;O<P.count;O++){let k=O*w;d===!0&&(s.fromBufferAttribute(P,O),S[F+k+0]=s.x,S[F+k+1]=s.y,S[F+k+2]=s.z,S[F+k+3]=0),f===!0&&(s.fromBufferAttribute(N,O),S[F+k+4]=s.x,S[F+k+5]=s.y,S[F+k+6]=s.z,S[F+k+7]=0),v===!0&&(s.fromBufferAttribute(I,O),S[F+k+8]=s.x,S[F+k+9]=s.y,S[F+k+10]=s.z,S[F+k+11]=I.itemSize===4?s.w:1)}}p={count:u,texture:y,size:new Lt(M,b)},n.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let f=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function S1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var w1={[Vh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function T1(i,t,e,n,s,r){let o=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new he(h,u),d=new ms(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,x=null,_=[],M=!1,b=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let w=0;w<_.length;w++){let E=_[w];E.setSize&&E.setSize(S,y)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let y=o.width,w=o.height;_.length>0&&a===null&&(a=new Sn(y,w,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(y,w,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(A=>A.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new xi(y,w),r===!0&&(c.format=Fi,c.type=Fs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let A=0;A<_.length;A++){let P=_[A];P.setSize&&P.setSize(y,w),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===Ui&&_.length===0)return!1;if(x=y,y!==null){let w=y.width,E=y.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ui,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),w=(y-b)/1e3;b=y;let E=o,A=a;for(let P=0;P<_.length;P++){let N=_[P];N.enabled!==!1&&(N.render(S,A,E,w),N.needsSwap!==!1&&(E=A,A=A===a?l:a))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,u.defines={},Pe.getTransfer(f)===Fe&&(u.defines.SRGB_TRANSFER="");let P=w1[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(x),S.render(p,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jd=new On,Qd=new xi(1,1),tp=new vo(1),ep=new co,np=new ll,ip=new xo,Pd=[],Ld=[],Nd=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mc(i,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),xn(e,n)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),xn(e,n)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),xn(e,n)}}function N1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function O1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function bc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bc(Qd):r=jd,e.setTexture2D(t||r,s)}function G1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||np,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bc(tp):r=ip,e.setTextureCube(t||r,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ep,s)}function X1(i){switch(i){case 5126:return A1;case 35664:return E1;case 35665:return C1;case 35666:return R1;case 35674:return I1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return N1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return O1;case 36294:return z1;case 36295:return k1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(i,t){i.uniform1fv(this.addr,t)}function Y1(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Z1(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function J1(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function $1(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K1(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j1(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q1(i,t){i.uniform1iv(this.addr,t)}function tv(i,t){i.uniform2iv(this.addr,t)}function ev(i,t){i.uniform3iv(this.addr,t)}function nv(i,t){i.uniform4iv(this.addr,t)}function iv(i,t){i.uniform1uiv(this.addr,t)}function sv(i,t){i.uniform2uiv(this.addr,t)}function rv(i,t){i.uniform3uiv(this.addr,t)}function ov(i,t){i.uniform4uiv(this.addr,t)}function av(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bc(Qd):o=jd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||np,r[o])}function cv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bc(tp):o=ip;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function hv(i,t,e){let n=this.cache,s=t.length,r=Mc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ep,r[o])}function uv(i){switch(i){case 5126:return q1;case 35664:return Y1;case 35665:return Z1;case 35666:return J1;case 35674:return $1;case 35675:return K1;case 35676:return j1;case 5124:case 35670:return Q1;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X1(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Fd(i,t){i.seq.push(t),i.map[t.id]=t}function fv(i,t,e){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fd(e,c===void 0?new gu(a,i,t):new xu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vu(a),Fd(e,u)),e=u}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dv=37297,pv=0;function mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zd=new de;function gv(i){Pe._getMatrix(zd,Pe.workingColorSpace,i);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mv(i.getShaderSource(t),a)}else return r}function xv(i,t){let e=gv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vv={[Vh]:"Linear",[Gh]:"Reinhard",[Hh]:"Cineon",[Wh]:"ACESFilmic",[qh]:"AgX",[Yh]:"Neutral",[Xh]:"Custom"};function yv(i,t){let e=vv[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new H;function _v(){Pe.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xo(i){return i!==""}function Bd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(wv,Tv)}function Tv(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(Av,Ev)}function Ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Cv={[Do]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function Rv(i){return Cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[gs]:"ENVMAP_MODE_REFRACTION"};function Pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[i.combine]||"ENVMAP_BLENDING_NONE"}function Dv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pv(e),u=Nv(e),p=Mv(e),d=bv(r),f=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(v=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ui?yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,xv("linearToOutputTexel",e.outputColorSpace),_v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=yu(o),o=Bd(o,e),o=Vd(o,e),a=yu(a),a=Bd(a,e),a=Vd(a,e),o=Gd(o),a=Gd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ee?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ee?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,_=g+m+a,M=Od(s,s.VERTEX_SHADER,x),b=Od(s,s.FRAGMENT_SHADER,_);s.attachShader(f,M),s.attachShader(f,b),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function S(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(b)||"",F=P.trim(),O=N.trim(),k=I.trim(),z=!0,q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,b);else{let T=kd(s,M,"vertex"),L=kd(s,b,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+T+`
`+L)}else F!==""?ue("WebGLProgram: Program Info Log:",F):(O===""||k==="")&&(q=!1);q&&(A.diagnostics={runnable:z,programLog:F,vertexShader:{log:O,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(b),y=new Sr(s,f),w=Sv(s,f)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(f,dv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=b,this}var Uv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function Fv(i){return i===Oi||i===Go||i===Ho}function Ov(i,t,e,n,s,r){let o=new ho,a=new _u,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,w,E,A,P,N){let I=A.fog,F=P.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||O,k),q=p[y.type],T=n.precision;y.precision!==null&&(T=n.getMaxPrecision(y.precision),T!==y.precision&&ue("WebGLProgram.getParameters:",y.precision,"not supported, using",T,"instead."));let L=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=L!==void 0?L.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let ut,B,tt,at;if(q){let Nt=ki[q];ut=Nt.vertexShader,B=Nt.fragmentShader}else{ut=y.vertexShader,B=y.fragmentShader;let Nt=a.getVertexShaderStage(y),pe=a.getFragmentShaderStage(y);a.update(y,Nt,pe),tt=Nt.id,at=pe.id}let K=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),mt=P.isInstancedMesh===!0,zt=P.isBatchedMesh===!0,Et=!!y.map,wt=!!y.matcap,jt=!!z,Z=jt&&z.isPMREMTexture===!0,it=!!y.aoMap,dt=!!y.lightMap,yt=!!y.bumpMap&&y.wireframe===!1,_t=!!y.normalMap,Yt=!!y.displacementMap,Wt=!!y.emissiveMap,ae=!!y.metalnessMap,_e=!!y.roughnessMap,ve=y.anisotropy>0,W=y.clearcoat>0,Ze=y.diffuseRoughness>0,ye=y.dispersion>0,Ce=y.retroreflectivity>0,Tt=y.iridescence>0,ke=y.sheen>0,Bt=y.transmission>0,$t=ve&&!!y.anisotropyMap,D=W&&!!y.clearcoatMap,C=W&&!!y.clearcoatNormalMap,$=W&&!!y.clearcoatRoughnessMap,vt=Ze&&!!y.diffuseRoughnessMap,pt=Tt&&!!y.iridescenceMap,Pt=Tt&&!!y.iridescenceThicknessMap,At=ke&&!!y.sheenColorMap,rt=ke&&!!y.sheenRoughnessMap,lt=!!y.specularMap,It=!!y.specularColorMap,Ht=!!y.specularIntensityMap,G=Bt&&!!y.transmissionMap,ht=Bt&&!!y.thicknessMap,ft=!!y.gradientMap,Rt=!!y.alphaMap,Ot=y.alphaTest>0,Dt=!!y.alphaHash,oe=!!y.extensions,gt=Ui;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(gt=i.toneMapping);let fe=Z?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Qt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:ut,fragmentShader:B,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:T,batching:zt,batchingColor:zt&&P._colorsTexture!==null,instancing:mt,instancingColor:mt&&P.instanceColor!==null,instancingMorph:mt&&P.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:wt,envMap:jt,envMapMode:jt&&z.mapping,envMapPMREM:Z,envMapMaxLod:Z?fe.length-1:null,envMapSize:Z?fe[0].width:null,aoMap:it,lightMap:dt,bumpMap:yt,normalMap:_t,displacementMap:Yt,emissiveMap:Wt,normalMapObjectSpace:_t&&y.normalMapType===ad,normalMapTangentSpace:_t&&y.normalMapType===nu,packedNormalMap:_t&&y.normalMapType===nu&&Fv(y.normalMap.format),metalnessMap:ae,roughnessMap:_e,anisotropy:ve,anisotropyMap:$t,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:$,diffuseRoughness:Ze,diffuseRoughnessMap:vt,dispersion:ye,retroreflection:Ce,iridescence:Tt,iridescenceMap:pt,iridescenceThicknessMap:Pt,sheen:ke,sheenColorMap:At,sheenRoughnessMap:rt,specularMap:lt,specularColorMap:It,specularIntensityMap:Ht,transmission:Bt,transmissionMap:G,thicknessMap:ht,gradientMap:ft,opaque:y.transparent===!1&&y.blending===_r&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ot,alphaHash:Dt,combine:y.combine,mapUv:Et&&d(y.map.channel),aoMapUv:it&&d(y.aoMap.channel),lightMapUv:dt&&d(y.lightMap.channel),bumpMapUv:yt&&d(y.bumpMap.channel),normalMapUv:_t&&d(y.normalMap.channel),displacementMapUv:Yt&&d(y.displacementMap.channel),emissiveMapUv:Wt&&d(y.emissiveMap.channel),metalnessMapUv:ae&&d(y.metalnessMap.channel),roughnessMapUv:_e&&d(y.roughnessMap.channel),anisotropyMapUv:$t&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(y.sheenRoughnessMap.channel),specularMapUv:lt&&d(y.specularMap.channel),specularColorMapUv:It&&d(y.specularColorMap.channel),specularIntensityMapUv:Ht&&d(y.specularIntensityMap.channel),transmissionMapUv:G&&d(y.transmissionMap.channel),thicknessMapUv:ht&&d(y.thicknessMap.channel),alphaMapUv:Rt&&d(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||ve),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Et||Rt),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&Pe.getTransfer(y.map.colorSpace)===Fe,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(y.emissiveMap.colorSpace)===Fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===me,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:oe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&y.extensions.multiDraw===!0||zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let w=p[y.type],E;if(w){let A=ki[w];E=wd.clone(A.uniforms)}else E=y.uniforms;return E}function _(y,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new Dv(i,w,y,s),c.push(E),h.set(w,E)),E}function M(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:S}}function zv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,f,v,m,g){let x=i[t];return x===void 0?(x={id:p.id,object:p,geometry:d,material:f,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:g},i[t]=x):(x.id=p.id,x.object=p,x.geometry=d,x.material=f,x.materialVariant=o(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=m,x.group=g),t++,x}function l(p,d,f,v,m,g,x){x.reversedDepth===!0&&(m=-m);let _=a(p,d,f,v,m,g);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function c(p,d,f,v,m,g){let x=a(p,d,f,v,m,g);f.transmission>0?n.unshift(x):f.transparent===!0?s.unshift(x):e.unshift(x)}function h(p,d){e.length>1&&e.sort(p||kv),n.length>1&&n.sort(d||Wd),s.length>1&&s.sort(d||Wd)}function u(){for(let p=t,d=i.length;p<d;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Bv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xd,i.set(n,[o])):s>=r.length?(o=new Xd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Me};break;case"SpotLight":e={position:new H,direction:new H,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hv=0;function Wv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xv(i){let t=new Vv,e=Gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new re,o=new re;function a(c){let h=0,u=0,p=0,d=0,f=0,v=0,m=0,g=0,x=0,_=0,M=0,b=0,S=0,y=0,w=0,E=0;c.sort(Wv);for(let P=0,N=c.length;P<N;P++){let I=c[P],F=I.color,O=I.intensity,k=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Oi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*O,u+=F.g*O,p+=F.b*O;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let T=I.shadow,L=e.get(I);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),n.sunShadow[f]=L,n.sunShadowMap[f]=z;let X=T.getViewportCount();for(let J=0;J<X;J++)n.sunShadowMatrix[v+J]=T.getMatrix(J),n.sunShadowCascade[v+J]=T._cascadeData[J];v+=X,f++}n.sun[d]=q,d++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let T=I.shadow,L=e.get(I);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=q,m++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(F).multiplyScalar(O),q.distance=k,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[x]=q;let T=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,T.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=T.matrix,I.castShadow){let L=e.get(I);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=z,y++}x++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(F).multiplyScalar(O),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=q,_++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let T=I.shadow,L=e.get(I);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,L.shadowCameraNear=T.camera.near,L.shadowCameraFar=T.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=q,g++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(O),q.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[M]=q,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==_||A.hemiLength!==M||A.numSunShadows!==f||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==y||A.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=_,A.hemiLength=M,A.numSunShadows=f,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=y,A.numSpotMaps=w,n.version=Hv++)}function l(c,h){let u=0,p=0,d=0,f=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function qd(i){let t=new Xv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qd(i),t.set(s,[a])):r>=o.length?(a=new qd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`,Jv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],$v=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Yd=new re,Wo=new H,pu=new H;function Kv(i,t,e){let n=new Ki,s=new Lt,r=new Lt,o=new We,a=new vl,l=new yl,c={},h=e.maxTextureSize,u={[Di]:Tn,[Tn]:Di,[me]:me},p=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Yv,fragmentShader:Zv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ae;f.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let g=this.type;this.render=function(S,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===zf&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=S.length;F<O;F++){let k=S[F],z=k.shadow;if(z===void 0){ue("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();s.multiply(q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,z.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=T,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===yr){if(k.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Sn(s.x,s.y,{format:Oi,type:ii,minFilter:rn,magFilter:rn,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new xi(s.x,s.y,zn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Pi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge}else k.isPointLight?(z.map=new qo(s.x),z.map.depthTexture=new vo(s.x,ni)):(z.map=new Sn(s.x,s.y),z.map.depthTexture=new xi(s.x,s.y,ni)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Pi,this.type===Do?(z.map.depthTexture.compareFunction=T?su:iu,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let L=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,w);let X=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let J=0;J<L;J++){let ut=z.getCamera(J);if(k.isPointLight){let B=z.camera,tt=z.matrix,at=k.distance||B.far;at!==B.far&&(B.far=at,B.updateProjectionMatrix()),Wo.setFromMatrixPosition(k.matrixWorld),B.position.copy(Wo),pu.copy(B.position),pu.add(Jv[J]),B.up.copy($v[J]),B.lookAt(pu),B.updateMatrixWorld(),tt.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Yd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Yd,B.coordinateSystem,B.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,J),i.clear();else{J===0&&(i.setRenderTarget(z.map),i.clear());let B=z.getViewport(J);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),N.viewport(o)}n=z.getFrustum(J),M(y,w,ut,k,X,this.type)}z.isPointLightShadow!==!0&&this.type===yr&&x(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,A,P)};function x(S,y){let w=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Sn(s.x,s.y,{format:Oi,type:ii}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,w,p,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,w,d,v,null)}function _(S,y,w,E){let A=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=A.uuid,I=y.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let O=F[I];O===void 0&&(O=A.clone(),F[I]=O,y.addEventListener("dispose",b)),A=O}if(A.visible=y.visible,A.wireframe=y.wireframe,E===yr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=w}return A}function M(S,y,w,E,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let F=t.update(S),O=S.material;if(Array.isArray(O)){let k=F.groups;for(let z=0,q=k.length;z<q;z++){let T=k[z],L=O[T.materialIndex];if(L&&L.visible){let X=_(S,L,E,P);S.onBeforeShadow(i,S,y,w,F,X,T),i.renderBufferDirect(w,null,F,X,S,T),S.onAfterShadow(i,S,y,w,F,X,T)}}}else if(O.visible){let k=_(S,O,E,P);S.onBeforeShadow(i,S,y,w,F,k,null),i.renderBufferDirect(w,null,F,k,S,null),S.onAfterShadow(i,S,y,w,F,k,null)}}let I=S.children;for(let F=0,O=I.length;F<O;F++)M(I[F],y,w,E,A,P)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let E=c[w],A=S.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function jv(i,t){function e(){let G=!1,ht=new We,ft=null,Rt=new We(0,0,0,0);return{setMask:function(Ot){ft!==Ot&&!G&&(i.colorMask(Ot,Ot,Ot,Ot),ft=Ot)},setLocked:function(Ot){G=Ot},setClear:function(Ot,Dt,oe,gt,fe){fe===!0&&(Ot*=gt,Dt*=gt,oe*=gt),ht.set(Ot,Dt,oe,gt),Rt.equals(ht)===!1&&(i.clearColor(Ot,Dt,oe,gt),Rt.copy(ht))},reset:function(){G=!1,ft=null,Rt.set(-1,0,0,0)}}}function n(){let G=!1,ht=!1,ft=null,Rt=null,Ot=null;return{setReversed:function(Dt){if(ht!==Dt){let oe=t.get("EXT_clip_control");Dt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ht=Dt;let gt=Ot;Ot=null,this.setClear(gt)}},getReversed:function(){return ht},setTest:function(Dt){Dt?ct(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Dt){ft!==Dt&&!G&&(i.depthMask(Dt),ft=Dt)},setFunc:function(Dt){if(ht&&(Dt=vd[Dt]),Rt!==Dt){switch(Dt){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Dt}},setLocked:function(Dt){G=Dt},setClear:function(Dt){Ot!==Dt&&(Ot=Dt,ht&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){G=!1,ft=null,Rt=null,Ot=null,ht=!1}}}function s(){let G=!1,ht=null,ft=null,Rt=null,Ot=null,Dt=null,oe=null,gt=null,fe=null;return{setTest:function(Qt){G||(Qt?ct(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Qt){ht!==Qt&&!G&&(i.stencilMask(Qt),ht=Qt)},setFunc:function(Qt,Nt,pe){(ft!==Qt||Rt!==Nt||Ot!==pe)&&(i.stencilFunc(Qt,Nt,pe),ft=Qt,Rt=Nt,Ot=pe)},setOp:function(Qt,Nt,pe){(Dt!==Qt||oe!==Nt||gt!==pe)&&(i.stencilOp(Qt,Nt,pe),Dt=Qt,oe=Nt,gt=pe)},setLocked:function(Qt){G=Qt},setClear:function(Qt){fe!==Qt&&(i.clearStencil(Qt),fe=Qt)},reset:function(){G=!1,ht=null,ft=null,Rt=null,Ot=null,Dt=null,oe=null,gt=null,fe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},p={},d=new WeakMap,f=[],v=null,m=!1,g=null,x=null,_=null,M=null,b=null,S=null,y=null,w=new Me(0,0,0),E=0,A=!1,P=null,N=null,I=null,F=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(T)[1]),z=q>=1):T.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),z=q>=2);let L=null,X={},J=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),B=new We().fromArray(J),tt=new We().fromArray(ut);function at(G,ht,ft,Rt){let Ot=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(G,Dt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<ft;oe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(ht+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Dt}let K={};K[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(cr),_t(!1),Yt(Uh),ct(i.CULL_FACE),dt(Ds);function ct(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function mt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function zt(G,ht){return G===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ht&&p[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),p[i.DRAW_FRAMEBUFFER]=ht,p[i.READ_FRAMEBUFFER]=ht,!0):p[G]===ht?!1:(i.bindFramebuffer(G,ht),p[G]=ht,!0)}function Et(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),p[G]||null}function wt(G,ht){let ft=f,Rt=!1;if(G){ft=d.get(ht),ft===void 0&&(ft=[],d.set(ht,ft));let Ot=G.textures;if(ft.length!==Ot.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,oe=Ot.length;Dt<oe;Dt++)ft[Dt]=i.COLOR_ATTACHMENT0+Dt;ft.length=Ot.length,Rt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ft)}function jt(G){return v!==G?(i.useProgram(G),v=G,!0):!1}let Z={[Us]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};Z[Gf]=i.MIN,Z[Hf]=i.MAX;let it={[Wf]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(G,ht,ft,Rt,Ot,Dt,oe,gt,fe,Qt){if(G===Ds){m===!0&&(mt(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),G!==kf){if(G!==g||Qt!==A){if((x!==Us||b!==Us)&&(i.blendEquation(i.FUNC_ADD),x=Us,b=Us),Qt)switch(G){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",G);break}else switch(G){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",G);break}_=null,M=null,S=null,y=null,w.set(0,0,0),E=0,g=G,A=Qt}return}Ot=Ot||ht,Dt=Dt||ft,oe=oe||Rt,(ht!==x||Ot!==b)&&(i.blendEquationSeparate(Z[ht],Z[Ot]),x=ht,b=Ot),(ft!==_||Rt!==M||Dt!==S||oe!==y)&&(i.blendFuncSeparate(it[ft],it[Rt],it[Dt],it[oe]),_=ft,M=Rt,S=Dt,y=oe),(gt.equals(w)===!1||fe!==E)&&(i.blendColor(gt.r,gt.g,gt.b,fe),w.copy(gt),E=fe),g=G,A=!1}function yt(G,ht){G.side===me?mt(i.CULL_FACE):ct(i.CULL_FACE);let ft=G.side===Tn;ht&&(ft=!ft),_t(ft),G.blending===_r&&G.transparent===!1?dt(Ds):dt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Rt=G.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(G){P!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),P=G)}function Yt(G){G!==Ff?(ct(i.CULL_FACE),G!==N&&(G===Uh?i.cullFace(i.BACK):G===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),N=G}function Wt(G){G!==I&&(z&&i.lineWidth(G),I=G)}function ae(G,ht,ft){G?(ct(i.POLYGON_OFFSET_FILL),(F!==ht||O!==ft)&&(F=ht,O=ft,o.getReversed()&&(ht=-ht,ft=-ft),i.polygonOffset(ht,ft))):mt(i.POLYGON_OFFSET_FILL)}function _e(G){G?ct(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function ve(G){G===void 0&&(G=i.TEXTURE0+k-1),L!==G&&(i.activeTexture(G),L=G)}function W(G,ht,ft){ft===void 0&&(L===null?ft=i.TEXTURE0+k-1:ft=L);let Rt=X[ft];Rt===void 0&&(Rt={type:void 0,texture:void 0},X[ft]=Rt),(Rt.type!==G||Rt.texture!==ht)&&(L!==ft&&(i.activeTexture(ft),L=ft),i.bindTexture(G,ht||K[G]),Rt.type=G,Rt.texture=ht)}function Ze(){let G=X[L];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(G){ce("WebGLState:",G)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(G){ce("WebGLState:",G)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(G){ce("WebGLState:",G)}}function ke(){try{i.texSubImage3D(...arguments)}catch(G){ce("WebGLState:",G)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ce("WebGLState:",G)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ce("WebGLState:",G)}}function D(){try{i.texStorage2D(...arguments)}catch(G){ce("WebGLState:",G)}}function C(){try{i.texStorage3D(...arguments)}catch(G){ce("WebGLState:",G)}}function $(){try{i.texImage2D(...arguments)}catch(G){ce("WebGLState:",G)}}function vt(){try{i.texImage3D(...arguments)}catch(G){ce("WebGLState:",G)}}function pt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function Pt(G,ht){u[G]!==ht&&(i.pixelStorei(G,ht),u[G]=ht)}function At(G){B.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),B.copy(G))}function rt(G){tt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),tt.copy(G))}function lt(G,ht){let ft=c.get(ht);ft===void 0&&(ft=new WeakMap,c.set(ht,ft));let Rt=ft.get(G);Rt===void 0&&(Rt=i.getUniformBlockIndex(ht,G.name),i.uniformBlockBinding(ht,Rt,Rt),ft.set(G,Rt))}function It(G,ht,ft){let Ot=c.get(ht).get(G);l[Ot]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,ft),l[Ot]=ft)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},L=null,X={},p={},l={},d=new WeakMap,f=[],v=null,m=!1,g=null,x=null,_=null,M=null,b=null,S=null,y=null,w=new Me(0,0,0),E=0,A=!1,P=null,N=null,I=null,F=null,O=null,B.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:mt,bindFramebuffer:zt,getBoundFramebuffer:Et,drawBuffers:wt,useProgram:jt,setBlending:dt,setMaterial:yt,setFlipSided:_t,setCullFace:Yt,setLineWidth:Wt,setPolygonOffset:ae,setScissorTest:_e,activeTexture:ve,bindTexture:W,unbindTexture:Ze,compressedTexImage2D:ye,compressedTexImage3D:Ce,texImage2D:$,texImage3D:vt,pixelStorei:Pt,getParameter:pt,updateUBOMapping:lt,uniformBlockBinding:It,texStorage2D:D,texStorage3D:C,texSubImage2D:Tt,texSubImage3D:ke,compressedTexSubImage2D:Bt,compressedTexSubImage3D:$t,scissor:At,viewport:rt,reset:Ht}}function Qv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,u=new Set,p,d=new WeakMap,f=new Set,v=new FinalizationRegistry(D=>f.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return m?new OffscreenCanvas(D,C):lo("canvas")}function x(D,C,$){let vt=1,pt=$t(D);if((pt.width>$||pt.height>$)&&(vt=$/Math.max(pt.width,pt.height)),vt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Pt=Math.floor(vt*pt.width),At=Math.floor(vt*pt.height);p===void 0&&(p=g(Pt,At));let rt=C?g(Pt,At):p;return rt.width=Pt,rt.height=At,rt.getContext("2d").drawImage(D,0,0,Pt,At),ue("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Pt+"x"+At+")."),rt}else return"data"in D&&ue("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),D;return D}function _(D){return D.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,C,$,vt,pt,Pt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let At;vt&&(At=t.get("EXT_texture_norm16"),At||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=C;if(C===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8),$===i.UNSIGNED_SHORT&&At&&(rt=At.R16_EXT),$===i.SHORT&&At&&(rt=At.R16_SNORM_EXT)),C===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),C===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8),$===i.UNSIGNED_SHORT&&At&&(rt=At.RG16_EXT),$===i.SHORT&&At&&(rt=At.RG16_SNORM_EXT)),C===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),C===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),$===i.UNSIGNED_INT&&(rt=i.RGB32UI),$===i.BYTE&&(rt=i.RGB8I),$===i.SHORT&&(rt=i.RGB16I),$===i.INT&&(rt=i.RGB32I)),C===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),$===i.UNSIGNED_INT&&(rt=i.RGBA32UI),$===i.BYTE&&(rt=i.RGBA8I),$===i.SHORT&&(rt=i.RGBA16I),$===i.INT&&(rt=i.RGBA32I)),C===i.RGB&&($===i.UNSIGNED_SHORT&&At&&(rt=At.RGB16_EXT),$===i.SHORT&&At&&(rt=At.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),C===i.RGBA){let lt=Pt?oo:Pe.getTransfer(pt);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=lt===Fe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&At&&(rt=At.RGBA16_EXT),$===i.SHORT&&At&&(rt=At.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(D,C){let $;return D?C===null||C===ni||C===Fs?$=i.DEPTH24_STENCIL8:C===zn?$=i.DEPTH32F_STENCIL8:C===Mr&&($=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ni||C===Fs?$=i.DEPTH_COMPONENT24:C===zn?$=i.DEPTH_COMPONENT32F:C===Mr&&($=i.DEPTH_COMPONENT16),$}function w(D,C){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ge&&D.minFilter!==rn?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function E(D){let C=new WeakRef(D);n.get(D).__ref=C,f.add(C),v.register(D,C,C)}function A(D){let C=n.get(D).__ref;C!==void 0&&(f.delete(C),v.unregister(C))}function P(D){I(D.target)}function N(D){F(D.target)}function I(D){D.removeEventListener("dispose",P),A(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function F(D){D.removeEventListener("dispose",N),A(D),q(D)}function O(){for(let D of f){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):I(C))}f.clear(),u.clear()}function k(D){let C=n.get(D);if(C.__webglInit===void 0)return;let $=D.source,vt=d.get($);if(vt){let pt=vt[C.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&z(D),Object.keys(vt).length===0&&d.delete($)}n.remove(D)}function z(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let $=D.source,vt=d.get($);delete vt[C.__cacheKey],o.memory.textures--}function q(D){let C=n.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&I($),D.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(C.__webglFramebuffer[pt]))for(let Pt=0;Pt<C.__webglFramebuffer[pt].length;Pt++)i.deleteFramebuffer(C.__webglFramebuffer[pt][Pt]);else i.deleteFramebuffer(C.__webglFramebuffer[pt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[pt])}else{if(Array.isArray(C.__webglFramebuffer))for(let pt=0;pt<C.__webglFramebuffer.length;pt++)i.deleteFramebuffer(C.__webglFramebuffer[pt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pt=0;pt<C.__webglColorRenderbuffer.length;pt++)C.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[pt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let vt=D.textures;for(let pt=0,Pt=vt.length;pt<Pt;pt++){let At=n.get(vt[pt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(vt[pt])}n.remove(D)}let T=0;function L(){T=0}function X(){return T}function J(D){T=D}function ut(){let D=T;return D>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function B(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function tt(D,C){let $=n.get(D);if(D.isVideoTexture&&ke(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let vt=D.image;if(vt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{dt($,D,C);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+C)}function at(D,C){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){dt($,D,C);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+C)}function K(D,C){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){dt($,D,C);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+C)}function ct(D,C){let $=n.get(D);if(D.version>0&&$.__version!==D.version){yt($,D,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+C)}let mt={[nl]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},zt={[Ge]:i.NEAREST,[Pl]:i.NEAREST_MIPMAP_NEAREST,[Jh]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[rd]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},Et={[cd]:i.NEVER,[ru]:i.ALWAYS,[hd]:i.LESS,[iu]:i.LEQUAL,[ud]:i.EQUAL,[su]:i.GEQUAL,[fd]:i.GREATER,[dd]:i.NOTEQUAL};function wt(D,C){let $=C.magFilter,vt=C.minFilter;if(C.type===zn&&C.format!==Pi&&C.format!==Fi&&t.has("OES_texture_float_linear")===!1&&(($!==Ge||vt!==Ge&&vt!==Pl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ge,vt=vt!==Ge&&vt!==rn&&C.mipmaps.length>0?Pl:Ge),i.texParameteri(D,i.TEXTURE_WRAP_S,mt[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,mt[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,mt[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,zt[$]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,zt[vt]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Et[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ge||C.minFilter!==Jh&&C.minFilter!==Wn||C.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function jt(D,C){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",P),E(C));let vt=C.source,pt=d.get(vt);pt===void 0&&(pt={},d.set(vt,pt));let Pt=B(C);if(Pt!==D.__cacheKey){pt[Pt]===void 0&&(pt[Pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pt[Pt].usedTimes++;let At=pt[D.__cacheKey];At!==void 0&&(pt[D.__cacheKey].usedTimes--,At.usedTimes===0&&z(C)),D.__cacheKey=Pt,D.__webglTexture=pt[Pt].texture}return $}function Z(D,C,$){return Math.floor(Math.floor(D/$)/C)}function it(D,C,$,vt){let Pt=D.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,$,vt,C.data);else{Pt.sort((Ht,G)=>Ht.start-G.start);let At=0;for(let Ht=1;Ht<Pt.length;Ht++){let G=Pt[At],ht=Pt[Ht],ft=G.start+G.count,Rt=Z(ht.start,C.width,4),Ot=Z(G.start,C.width,4);ht.start<=ft+1&&Rt===Ot&&Z(ht.start+ht.count-1,C.width,4)===Rt?G.count=Math.max(G.count,ht.start+ht.count-G.start):(++At,Pt[At]=ht)}Pt.length=At+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ht=0,G=Pt.length;Ht<G;Ht++){let ht=Pt[Ht],ft=Math.floor(ht.start/4),Rt=Math.ceil(ht.count/4),Ot=ft%C.width,Dt=Math.floor(ft/C.width),oe=Rt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Ot,Dt,oe,gt,$,vt,C.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function dt(D,C,$){let vt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=i.TEXTURE_3D);let pt=jt(D,C),Pt=C.source;e.bindTexture(vt,D.__webglTexture,i.TEXTURE0+$);let At=n.get(Pt);if(Pt.version!==At.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let gt=Pe.getPrimaries(Pe.workingColorSpace),fe=C.colorSpace===Qi?null:Pe.getPrimaries(C.colorSpace),Qt=C.colorSpace===Qi||gt===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let lt=x(C.image,!1,s.maxTextureSize);lt=Bt(C,lt);let It=r.convert(C.format,C.colorSpace),Ht=r.convert(C.type),G=S(C.internalFormat,It,Ht,C.normalized,C.colorSpace,C.isVideoTexture);wt(vt,C);let ht,ft=C.mipmaps,Rt=C.isVideoTexture!==!0,Ot=At.__version===void 0||pt===!0,Dt=Pt.dataReady,oe=w(C,lt);if(C.isDepthTexture)G=y(C.format===Fi,C.type),Ot&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,G,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,G,lt.width,lt.height,0,It,Ht,null));else if(C.isDataTexture)if(ft.length>0){Rt&&Ot&&e.texStorage2D(i.TEXTURE_2D,oe,G,ft[0].width,ft[0].height);for(let gt=0,fe=ft.length;gt<fe;gt++)ht=ft[gt],Rt?Dt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ht.width,ht.height,It,Ht,ht.data):e.texImage2D(i.TEXTURE_2D,gt,G,ht.width,ht.height,0,It,Ht,ht.data);C.generateMipmaps=!1}else Rt?(Ot&&e.texStorage2D(i.TEXTURE_2D,oe,G,lt.width,lt.height),Dt&&it(C,lt,It,Ht)):e.texImage2D(i.TEXTURE_2D,0,G,lt.width,lt.height,0,It,Ht,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Rt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,G,ft[0].width,ft[0].height,lt.depth);for(let gt=0,fe=ft.length;gt<fe;gt++)if(ht=ft[gt],C.format!==un)if(It!==null)if(Rt){if(Dt)if(C.layerUpdates.size>0){let Qt=fu(ht.width,ht.height,C.format,C.type);for(let Nt of C.layerUpdates){let pe=ht.data.subarray(Nt*Qt/ht.data.BYTES_PER_ELEMENT,(Nt+1)*Qt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Nt,ht.width,ht.height,1,It,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ht.width,ht.height,lt.depth,It,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,G,ht.width,ht.height,lt.depth,0,ht.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ht.width,ht.height,lt.depth,It,Ht,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,G,ht.width,ht.height,lt.depth,0,It,Ht,ht.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Rt&&Ot&&e.texStorage2D(i.TEXTURE_2D,oe,G,ft[0].width,ft[0].height);for(let gt=0,fe=ft.length;gt<fe;gt++)ht=ft[gt],C.format!==un?It!==null?Rt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,ht.width,ht.height,It,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,G,ht.width,ht.height,0,ht.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Dt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ht.width,ht.height,It,Ht,ht.data):e.texImage2D(i.TEXTURE_2D,gt,G,ht.width,ht.height,0,It,Ht,ht.data)}else if(C.isDataArrayTexture)if(Rt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,G,lt.width,lt.height,lt.depth),Dt)if(C.layerUpdates.size>0){let gt=fu(lt.width,lt.height,C.format,C.type);for(let fe of C.layerUpdates){let Qt=lt.data.subarray(fe*gt/lt.data.BYTES_PER_ELEMENT,(fe+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,lt.width,lt.height,1,It,Ht,Qt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,It,Ht,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,lt.width,lt.height,lt.depth,0,It,Ht,lt.data);else if(C.isData3DTexture)Rt?(Ot&&e.texStorage3D(i.TEXTURE_3D,oe,G,lt.width,lt.height,lt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,It,Ht,lt.data)):e.texImage3D(i.TEXTURE_3D,0,G,lt.width,lt.height,lt.depth,0,It,Ht,lt.data);else if(C.isFramebufferTexture){if(Ot)if(Rt)e.texStorage2D(i.TEXTURE_2D,oe,G,lt.width,lt.height);else{let gt=lt.width,fe=lt.height;for(let Qt=0;Qt<oe;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,G,gt,fe,0,It,Ht,null),gt>>=1,fe>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==gt){gt.appendChild(lt),u.add(C),gt.onpaint=pe=>{let Ue=pe.changedElements;for(let tn of u)Ue.includes(tn.image)&&(tn.needsUpdate=!0)},gt.requestPaint();return}let fe;try{fe=gt.getElementImageDefaultSize(lt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;gt.requestPaint();return}let Qt=Math.ceil(fe.width),Nt=Math.ceil(fe.height);if(Qt===0||Nt===0)return;(Ot||D.__width!==Qt||D.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Qt,D.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Qt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(Rt&&Ot){let gt=$t(ft[0]);e.texStorage2D(i.TEXTURE_2D,oe,G,gt.width,gt.height)}for(let gt=0,fe=ft.length;gt<fe;gt++)ht=ft[gt],Rt?Dt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,It,Ht,ht):e.texImage2D(i.TEXTURE_2D,gt,G,It,Ht,ht);C.generateMipmaps=!1}else if(Rt){if(Ot){let gt=$t(lt);e.texStorage2D(i.TEXTURE_2D,oe,G,gt.width,gt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Ht,lt)}else e.texImage2D(i.TEXTURE_2D,0,G,It,Ht,lt);_(C)&&C.mipmapsAutoUpdate===!0&&M(vt),At.__version=Pt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function yt(D,C,$){if(C.image.length!==6)return;let vt=jt(D,C),pt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let Pt=n.get(pt);if(pt.version!==Pt.__version||vt===!0){e.activeTexture(i.TEXTURE0+$);let At=Pe.getPrimaries(Pe.workingColorSpace),rt=C.colorSpace===Qi?null:Pe.getPrimaries(C.colorSpace),lt=C.colorSpace===Qi||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let It=C.isCompressedTexture||C.image[0].isCompressedTexture,Ht=C.image[0]&&C.image[0].isDataTexture,G=[];for(let Nt=0;Nt<6;Nt++)!It&&!Ht?G[Nt]=x(C.image[Nt],!0,s.maxCubemapSize):G[Nt]=Ht?C.image[Nt].image:C.image[Nt],G[Nt]=Bt(C,G[Nt]);let ht=G[0],ft=r.convert(C.format,C.colorSpace),Rt=r.convert(C.type),Ot=S(C.internalFormat,ft,Rt,C.normalized,C.colorSpace),Dt=C.isVideoTexture!==!0,oe=Pt.__version===void 0||vt===!0,gt=pt.dataReady,fe=w(C,ht);wt(i.TEXTURE_CUBE_MAP,C);let Qt;if(C.isDepthTexture){if(Ot=y(C.format===Fi,C.type),oe)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,ht.width,ht.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ot,ht.width,ht.height,0,ft,Rt,null)}else if(It){Dt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ot,ht.width,ht.height);for(let Nt=0;Nt<6;Nt++){Qt=G[Nt].mipmaps;for(let pe=0;pe<Qt.length;pe++){let Ue=Qt[pe];C.format!==un?ft!==null?Dt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Ue.width,Ue.height,ft,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,Ot,Ue.width,Ue.height,0,Ue.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Ue.width,Ue.height,ft,Rt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,Ot,Ue.width,Ue.height,0,ft,Rt,Ue.data)}}}else{if(Qt=C.mipmaps,Dt&&oe){Qt.length>0&&fe++;let Nt=$t(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ot,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ht){Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,G[Nt].width,G[Nt].height,ft,Rt,G[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ot,G[Nt].width,G[Nt].height,0,ft,Rt,G[Nt].data);for(let pe=0;pe<Qt.length;pe++){let tn=Qt[pe].image[Nt].image;Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,tn.width,tn.height,ft,Rt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,Ot,tn.width,tn.height,0,ft,Rt,tn.data)}}else{Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ft,Rt,G[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ot,ft,Rt,G[Nt]);for(let pe=0;pe<Qt.length;pe++){let Ue=Qt[pe];Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,ft,Rt,Ue.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,Ot,ft,Rt,Ue.image[Nt])}}}_(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Pt.__version=pt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function _t(D,C,$,vt,pt,Pt){let At=r.convert($.format,$.colorSpace),rt=r.convert($.type),lt=S($.internalFormat,At,rt,$.normalized,$.colorSpace),It=n.get(C),Ht=n.get($);if(Ht.__renderTarget=C,!It.__hasExternalTextures){let G=Math.max(1,C.width>>Pt),ht=Math.max(1,C.height>>Pt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Pt,lt,G,ht,C.depth,0,At,rt,null):e.texImage2D(pt,Pt,lt,G,ht,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,pt,Ht.__webglTexture,0,Ce(C)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,pt,Ht.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(D,C,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let vt=C.depthTexture,pt=vt&&vt.isDepthTexture?vt.type:null,Pt=y(C.stencilBuffer,pt),At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(C),Pt,C.width,C.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(C),Pt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,D)}else{let vt=C.textures;for(let pt=0;pt<vt.length;pt++){let Pt=vt[pt],At=r.convert(Pt.format,Pt.colorSpace),rt=r.convert(Pt.type),lt=S(Pt.internalFormat,At,rt,Pt.normalized,Pt.colorSpace);Tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(C),lt,C.width,C.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(C),lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,lt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(D,C,$){let vt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(C.depthTexture);pt.__renderTarget=C;let Pt=vt?C.depthTexture.image[0]:C.depthTexture.image;(!pt.__webglTexture||Pt.width!==C.width||Pt.height!==C.height)&&(Pt.width=C.width,Pt.height=C.height,C.depthTexture.needsUpdate=!0),vt?ct(C.depthTexture,0):tt(C.depthTexture,0);let At=pt.__webglTexture,rt=Ce(C),lt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,It=C.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Pi)Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,lt,At,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,It,lt,At,0);else if(C.depthTexture.format===Fi)Tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,lt,At,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,It,lt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(D){let C=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let vt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){let pt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",pt)};vt.addEventListener("dispose",pt),C.__depthDisposeCallback=pt}C.__boundDepthTexture=vt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if($)for(let vt=0;vt<6;vt++)Wt(C.__webglFramebuffer[vt],D,vt);else D.texture.mipmaps.length>0?Wt(C.__webglFramebuffer[0],D,0):Wt(C.__webglFramebuffer,D,0);else if($){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=i.createRenderbuffer(),Yt(C.__webglDepthbuffer[vt],D,!1);else{let pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=C.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Pt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Yt(C.__webglDepthbuffer,D,!1);else{let pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(D,C,$){let vt=n.get(D);C!==void 0&&_t(vt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ae(D)}function ve(D){let C=D.texture,$=n.get(D),vt=n.get(C);D.addEventListener("dispose",N),E(D);let pt=D.textures,Pt=D.isWebGLCubeRenderTarget===!0,At=pt.length>1;if(At||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=C.version,o.memory.textures++),Pt){$.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0){$.__webglFramebuffer[rt]=[];for(let lt=0;lt<C.mipmaps.length;lt++)$.__webglFramebuffer[rt][lt]=i.createFramebuffer()}else $.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){$.__webglFramebuffer=[];for(let rt=0;rt<C.mipmaps.length;rt++)$.__webglFramebuffer[rt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,lt=pt.length;rt<lt;rt++){let It=n.get(pt[rt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Tt(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let rt=0;rt<pt.length;rt++){let lt=pt[rt];$.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[rt]);let It=r.convert(lt.format,lt.colorSpace),Ht=r.convert(lt.type),G=S(lt.internalFormat,It,Ht,lt.normalized,lt.colorSpace,D.isXRRenderTarget===!0),ht=Ce(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,G,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,$.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),wt(i.TEXTURE_CUBE_MAP,C);for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)_t($.__webglFramebuffer[rt][lt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else _t($.__webglFramebuffer[rt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);_(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(At){for(let rt=0,lt=pt.length;rt<lt;rt++){let It=pt[rt],Ht=n.get(It),G=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Ht.__webglTexture),wt(G,It),_t($.__webglFramebuffer,D,It,i.COLOR_ATTACHMENT0+rt,G,0),_(It)&&M(G)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,vt.__webglTexture),wt(rt,C),C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)_t($.__webglFramebuffer[lt],D,C,i.COLOR_ATTACHMENT0,rt,lt);else _t($.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,rt,0);_(C)?M(rt):C.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ae(D)}function W(D){let C=D.textures;for(let $=0,vt=C.length;$<vt;$++){let pt=C[$];if(_(pt)&&pt.mipmapsAutoUpdate===!0){let Pt=b(D),At=n.get(pt).__webglTexture;e.bindTexture(Pt,At),M(Pt),e.unbindTexture()}}}let Ze=[];function ye(D){if(D.samples>0){if(Tt(D)===!1){let C=D.textures,$=D.width,vt=D.height,pt=i.COLOR_BUFFER_BIT,Pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(D),rt=C.length>1;if(rt)for(let It=0;It<C.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<C.length;It++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let Ht=n.get(C[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,$,vt,0,0,$,vt,pt,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+It),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ze.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let It=0;It<C.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let Ht=n.get(C[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ce(D){return Math.min(s.maxSamples,D.samples)}function Tt(D){let C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ke(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Bt(D,C){let $=D.colorSpace,vt=D.format,pt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Is&&$!==Qi&&(Pe.getTransfer($)===Fe?(vt!==un||pt!==on)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",$)),C}function $t(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=L,this.getTextureUnits=X,this.setTextureUnits=J,this.setTexture2D=tt,this.setTexture2DArray=at,this.setTexture3D=K,this.setTextureCube=ct,this.rebindTextures=_e,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Tt,this.dispose=O}function ty(i,t){function e(n,s=Qi){let r,o=Pe.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Kh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===eu)return i.RGB;if(n===un)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Os)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===zo||n===ko||n===Bo||n===Vo)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===kl||n===Bl||n===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Go||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Hl)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===fc||n===Ho||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,f=null,v=typeof XRWebGLBinding<"u",m=new bu,g={},x=e.getContextAttributes(),_=null,M=null,b=[],S=[],y=new Lt,w=null,E=null,A=new Fn;A.viewport=new We;let P=new Fn;P.viewport=new We;let N=[A,P],I=new Il,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let tt=b[B];return tt===void 0&&(tt=new fr,b[B]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(B){let tt=b[B];return tt===void 0&&(tt=new fr,b[B]=tt),tt.getGripSpace()},this.getHand=function(B){let tt=b[B];return tt===void 0&&(tt=new fr,b[B]=tt),tt.getHandSpace()};function k(B){let tt=S.indexOf(B.inputSource);if(tt===-1)return;let at=b[tt];at!==void 0&&(at.update(B.inputSource,B.frame,c||o),at.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let B=0;B<b.length;B++){let tt=S[B];tt!==null&&(S[B]=null,b[B].disconnect(tt))}F=null,O=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(_),d=null,p=null,u=null,s=null,M=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),E!==null){let B=E.camera;B.fov=E.fov,B.zoom=E.zoom,B.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,K=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?Fi:Pi,K=x.stencil?Fs:ni);let mt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Sn(p.textureWidth,p.textureHeight,{format:un,type:on,depthTexture:new xi(p.textureWidth,p.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Sn(d.framebufferWidth,d.framebufferHeight,{format:un,type:on,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(B){for(let tt=0;tt<B.removed.length;tt++){let at=B.removed[tt],K=S.indexOf(at);K>=0&&(S[K]=null,b[K].disconnect(at))}for(let tt=0;tt<B.added.length;tt++){let at=B.added[tt],K=S.indexOf(at);if(K===-1){for(let mt=0;mt<b.length;mt++)if(mt>=S.length){S.push(at),K=mt;break}else if(S[mt]===null){S[mt]=at,K=mt;break}if(K===-1)break}let ct=b[K];ct&&ct.connect(at)}}function T(B,tt){tt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(tt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let tt=B.near,at=B.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(at=m.depthFar)),I.near=P.near=A.near=tt,I.far=P.far=A.far=at,(F!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,O=I.far),I.layers.mask=B.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let K=B.parent,ct=I.cameras;T(I,K);for(let mt=0;mt<ct.length;mt++)T(ct[mt],K);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&B.isPerspectiveCamera&&(E={camera:B,fov:B.fov,zoom:B.zoom}),L(B,I,K)};function L(B,tt,at){at===null?B.matrix.copy(tt.matrixWorld):(B.matrix.copy(at.matrixWorld),B.matrix.invert(),B.matrix.multiply(tt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(tt.projectionMatrix),B.projectionMatrixInverse.copy(tt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=rl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(B){return g[B]};let X=null;function J(B,tt){if(h=tt.getViewerPose(c||o),f=tt,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let K=!1;at.length!==I.cameras.length&&(I.cameras.length=0,K=!0);for(let Et=0;Et<at.length;Et++){let wt=at[Et],jt=null;if(d!==null)jt=d.getViewport(wt);else{let it=u.getViewSubImage(p,wt);jt=it.viewport,Et===0&&(t.setRenderTargetTextures(M,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(M))}let Z=N[Et];Z===void 0&&(Z=new Fn,Z.layers.enable(Et),Z.viewport=new We,N[Et]=Z),Z.matrix.fromArray(wt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(wt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(jt.x,jt.y,jt.width,jt.height),Et===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),K===!0&&I.cameras.push(Z)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Et=u.getDepthInformation(at[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,s.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Et=0;Et<at.length;Et++){let wt=at[Et].camera;if(wt){let jt=g[wt];jt||(jt=new yo,g[wt]=jt);let Z=u.getCameraImage(wt);jt.sourceTexture=Z}}}}for(let at=0;at<b.length;at++){let K=S[at],ct=b[at];K!==null&&ct!==void 0&&ct.update(K,tt,c||o)}X&&X(B,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),f=null}let ut=new Zd;ut.setAnimationLoop(J),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},iy=new re,sp=new de;sp.set(-1,0,0,0,1,0,0,0,1);function sy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,t,e,n){let s={},r={};function o(x,_){let M=_.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,_){let M=s[x.id];M===void 0&&(f(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(x,b);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let _=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,y=M.length;S<y;S++){let w=M[S];if(Array.isArray(w))for(let E=0,A=w.length;E<A;E++)h(w[E],S,E,b);else h(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,M,b){if(p(x,_,M,b)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let w=0;for(let E=0;E<y.length;E++){let A=y[E],P=v(A,!0);u(A,x.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function u(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function p(x,_,M,b){let S=x.value,y=_+"_"+M;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let w=b[y],E=!1;for(let A=0;A<S.length;A++)d(S[A],w,A)===!0&&(E=!0);return E}return d(S,b,y)}function d(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let b=_[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function f(x){let _=x.uniforms,M=0,b=16;for(let y=0,w=_.length;y<w;y++){let E=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,P=E.length;A<P;A++){let N=E[A],I=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(_[y])||Array.isArray(N.value),O=M;for(let z=0,q=I.length;z<q;z++){let T=I[z],L=v(T,F),X=M%b,J=X%L.boundary,ut=X+J;M+=J,ut!==0&&b-ut<L.storage&&(M+=b-ut),z===0&&(O=M),M+=L.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let S=M%b;return S>0&&(M+=b-S),x.__size=M,x.__cache={},this}function v(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let _=x.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function ay(){return zi===null&&(zi=new $i(oy,16,16,Oi,ii),zi.name="DFG_LUT",zi.minFilter=rn,zi.magFilter=rn,zi.wrapS=jn,zi.wrapT=jn,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var _c=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=on}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let v=d,m=new Set([Ol,Fl,Ul]),g=new Set([on,ni,Mr,Fs,Nl,Dl]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,y=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,I=null,F=null,O=null;this._outputColorSpace=In;let k=0,z=0,q=null,T=-1,L=null,X=new We,J=new We,ut=null,B=new Me(0),tt=0,at=e.width,K=e.height,ct=1,mt=null,zt=null,Et=new We(0,0,at,K),wt=new We(0,0,at,K),jt=!1,Z=new Ki,it=new hl,dt=!1,yt=!1,_t=new re,Yt=new H,Wt=new We,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return q===null?ct:1}let W=n;function Ze(R,Y){return e.getContext(R,Y)}let ye,Ce,Tt,ke,Bt,$t,D,C,$,vt,pt,Pt,At,rt,lt,It,Ht,G,ht,ft,Rt,Ot,Dt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),W===null){let Y="webgl2";if(W=Ze(Y,R),W===null)throw Ze(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(R){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ce("WebGLRenderer: "+R.message),R}function oe(){ye=new v1(W),ye.init(),Rt=new ty(W,ye),Ce=new a1(W,ye,t,Rt),Tt=new jv(W,ye),Ce.reversedDepthBuffer&&p&&Tt.buffers.depth.setReversed(!0),I=W.createFramebuffer(),F=W.createFramebuffer(),O=W.createFramebuffer(),ke=new M1(W),Bt=new zv,$t=new Qv(W,ye,Tt,Bt,Ce,Rt,ke),D=new x1(A),C=new _0(W),Ot=new r1(W,C),$=new y1(W,C,ke,Ot),vt=new S1(W,$,C,Ot,ke),G=new b1(W,Ce,$t),lt=new l1(Bt),pt=new Ov(A,D,ye,Ce,Ot,lt),Pt=new sy(A,Bt),At=new Bv,rt=new qv(ye),Ht=new s1(A,D,Tt,vt,f,l),It=new Kv(A,vt,Ce),Dt=new ry(W,ke,Ce,Tt),ht=new o1(W,ye,ke),ft=new _1(W,ye,ke),ke.programs=pt.programs,A.capabilities=Ce,A.extensions=ye,A.properties=Bt,A.renderLists=At,A.shadowMap=It,A.state=Tt,A.info=ke}v!==on&&(E=new T1(v,e.width,e.height,a,s,r));let gt=new Su(A,W);this.xr=gt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(R){R===void 0||R===ct||(ct=R,this.setSize(at,K,!1))},this.getSize=function(R){return R.set(at,K)},this.setSize=function(R,Y,ot=!0){if(gt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}at=R,K=Y,e.width=Math.floor(R*ct),e.height=Math.floor(Y*ct),ot===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(at*ct,K*ct).floor()},this.setDrawingBufferSize=function(R,Y,ot){at=R,K=Y,ct=ot,e.width=Math.floor(R*ot),e.height=Math.floor(Y*ot),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(v===on){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(Et)},this.setViewport=function(R,Y,ot,et){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,Y,ot,et),Tt.viewport(X.copy(Et).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(wt)},this.setScissor=function(R,Y,ot,et){R.isVector4?wt.set(R.x,R.y,R.z,R.w):wt.set(R,Y,ot,et),Tt.scissor(J.copy(wt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(R){Tt.setScissorTest(jt=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){zt=R},this.getClearColor=function(R){return R.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ot=!0){let et=0;if(R){let nt=!1;if(q!==null){let Ft=q.texture.format;nt=m.has(Ft)}if(nt){let Ft=q.texture.type,Xt=g.has(Ft),Ut=Ht.getClearColor(),kt=Ht.getClearAlpha(),ne=Ut.r,ie=Ut.g,we=Ut.b;Xt?(x[0]=ne,x[1]=ie,x[2]=we,x[3]=kt,W.clearBufferuiv(W.COLOR,0,x)):(_[0]=ne,_[1]=ie,_[2]=we,_[3]=kt,W.clearBufferiv(W.COLOR,0,_))}else et|=W.COLOR_BUFFER_BIT}Y&&(et|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),E!==null&&E.dispose(),Ht.dispose(),At.dispose(),rt.dispose(),$t.dispose(),Bt.dispose(),D.dispose(),vt.dispose(),$.dispose(),Ot.dispose(),Dt.dispose(),pt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Ne),gt.removeEventListener("sessionend",qr),Mn.stop()};function fe(R){R.preventDefault(),ou("WebGLRenderer: Context Lost."),P=!0}function Qt(){ou("WebGLRenderer: Context Restored."),P=!1;let R=ke.autoReset,Y=It.enabled,ot=It.autoUpdate,et=It.needsUpdate,nt=It.type;oe(),ke.autoReset=R,It.enabled=Y,It.autoUpdate=ot,It.needsUpdate=et,It.type=nt}function Nt(R){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let Y=R.target;Y.removeEventListener("dispose",pe),Ue(Y)}function Ue(R){tn(R),Bt.remove(R)}function tn(R){let Y=Bt.get(R).programs;Y!==void 0&&(Y.forEach(function(ot){pt.releaseProgram(ot)}),(R.isShaderMaterial||R.isNodeMaterial)&&pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ot,et,nt,Ft){Y===null&&(Y=ae);let Xt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ut=nn(R,Y,ot,et,nt);Tt.setMaterial(et,Xt);let kt=ot.index,ne=1;if(et.wireframe===!0){if(kt=$.getWireframeAttribute(ot),kt===void 0)return;ne=2}let ie=ot.drawRange,we=ot.attributes.position,Kt=ie.start*ne,ge=(ie.start+ie.count)*ne;Ft!==null&&(Kt=Math.max(Kt,Ft.start*ne),ge=Math.min(ge,(Ft.start+Ft.count)*ne)),kt!==null?(Kt=Math.max(Kt,0),ge=Math.min(ge,kt.count)):we!=null&&(Kt=Math.max(Kt,0),ge=Math.min(ge,we.count));let qe=ge-Kt;if(qe<0||qe===1/0)return;Ot.setup(nt,et,Ut,ot,kt);let Ve,Le=ht;if(kt!==null&&(Ve=C.get(kt),Le=ft,Le.setIndex(Ve)),nt.isMesh)et.wireframe===!0?(Tt.setLineWidth(et.wireframeLinewidth*ve()),Le.setMode(W.LINES)):Le.setMode(W.TRIANGLES);else if(nt.isLine){let dn=et.linewidth;dn===void 0&&(dn=1),Tt.setLineWidth(dn*ve()),nt.isLineSegments?Le.setMode(W.LINES):nt.isLineLoop?Le.setMode(W.LINE_LOOP):Le.setMode(W.LINE_STRIP)}else nt.isPoints?Le.setMode(W.POINTS):nt.isSprite&&Le.setMode(W.TRIANGLES);if(nt.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Le.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let dn=nt._multiDrawStarts,Zt=nt._multiDrawCounts,pn=nt._multiDrawCount,Re=kt?C.get(kt).bytesPerElement:1,U=Bt.get(et).currentProgram.getUniforms();for(let V=0;V<pn;V++)U.setValue(W,"_gl_DrawID",V),Le.render(dn[V]/Re,Zt[V])}else if(nt.isInstancedMesh)Le.renderInstances(Kt,qe,nt.count);else if(ot.isInstancedBufferGeometry){let dn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Zt=Math.min(ot.instanceCount,dn);Le.renderInstances(Kt,qe,Zt)}else Le.render(Kt,qe)};function bs(R,Y,ot,et){N!==null&&R.isNodeMaterial&&N.setObject(et,R),dt===!0&&lt.setState(R,ot,!1),R.transparent===!0&&R.side===me&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,ws(R,Y,et),R.side=Di,R.needsUpdate=!0,ws(R,Y,et),R.side=me):ws(R,Y,et)}this.compile=function(R,Y,ot=null){ot===null&&(ot=R),N!==null&&N.renderStart(R,Y,ot),S=rt.get(ot),S.init(Y),w.push(S),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),R!==ot&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),yt=this.localClippingEnabled,dt=lt.init(this.clippingPlanes,yt),dt===!0&&lt.setGlobalState(this.clippingPlanes,Y),N!==null&&It.render(S.state.shadowsArray,ot,Y);let et=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ft=nt.material;if(Ft)if(Array.isArray(Ft))for(let Xt=0;Xt<Ft.length;Xt++){let Ut=Ft[Xt];bs(Ut,ot,Y,nt),et.add(Ut)}else bs(Ft,ot,Y,nt),et.add(Ft)}),S=w.pop(),N!==null&&N.renderEnd(),et},this.compileAsync=function(R,Y,ot=null){let et=this.compile(R,Y,ot);return new Promise(nt=>{function Ft(){if(et.forEach(function(Xt){let kt=Bt.get(Xt).currentProgram;(kt===void 0||kt.isReady())&&et.delete(Xt)}),et.size===0){nt(R);return}setTimeout(Ft,10)}ye.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let qs=null;function Xr(R){qs&&qs(R)}function Ne(){Mn.stop()}function qr(){Mn.start()}let Mn=new Zd;Mn.setAnimationLoop(Xr),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(R){qs=R,gt.setAnimationLoop(R),R===null?Mn.stop():Mn.start()},gt.addEventListener("sessionstart",Ne),gt.addEventListener("sessionend",qr),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(R,Y);let ot=gt.enabled===!0&&gt.isPresenting===!0,et=E!==null&&(q===null||ot)&&E.begin(A,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(Y),Y=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,Y,q),S=rt.get(R,w.length),S.init(Y),S.state.textureUnits=$t.getTextureUnits(),w.push(S),_t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?it.setFromArrayCamera(Y):Z.setFromProjectionMatrix(_t,li,Y.reversedDepth),yt=this.localClippingEnabled,dt=lt.init(this.clippingPlanes,yt),b=At.get(R,y.length),b.init(),y.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Xt=A.xr.getDepthSensingMesh();Xt!==null&&Ss(Xt,Y,-1/0,A.sortObjects)}Ss(R,Y,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(mt,zt),_e=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,_e&&Ht.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),dt===!0&&lt.beginShadows();let nt=S.state.shadowsArray;if(It.render(nt,R,Y),dt===!0&&lt.endShadows(),(et&&E.hasRenderPass())===!1){let Xt=b.opaque,Ut=b.transmissive;if(S.setupLights(),Y.isArrayCamera){let kt=Y.cameras;if(Ut.length>0)for(let ne=0,ie=kt.length;ne<ie;ne++){let we=kt[ne];ua(Xt,Ut,R,we)}_e&&Ht.render(R);for(let ne=0,ie=kt.length;ne<ie;ne++){let we=kt[ne];ha(b,R,we,we.viewport)}}else Ut.length>0&&ua(Xt,Ut,R,Y),_e&&Ht.render(R),ha(b,R,Y)}q!==null&&z===0&&($t.updateMultisampleRenderTarget(q),$t.updateRenderTargetMipmap(q)),et&&E.end(A),R.isScene===!0&&R.onAfterRender(A,R,Y),Ot.resetDefaultState(),T=-1,L=null,w.pop(),w.length>0?(S=w[w.length-1],$t.setTextureUnits(S.state.textureUnits),dt===!0&&lt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,N!==null&&N.renderEnd()};function Ss(R,Y,ot,et){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Xt=Y.isArrayCamera?it:Z;if(!R.frustumCulled||R.intersectsFrustum(Xt)){et&&Wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let Ut=vt.update(R),kt=R.material;kt.visible&&b.push(R,Ut,kt,ot,Wt.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Xt=Y.isArrayCamera?it:Z;if(!R.frustumCulled||R.intersectsFrustum(Xt)){let Ut=vt.update(R),kt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Wt.copy(R.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Wt.copy(Ut.boundingSphere.center)),Wt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(kt)){let ne=Ut.groups;for(let ie=0,we=ne.length;ie<we;ie++){let Kt=ne[ie],ge=kt[Kt.materialIndex];ge&&ge.visible&&b.push(R,Ut,ge,ot,Wt.z,Kt,Y)}}else kt.visible&&b.push(R,Ut,kt,ot,Wt.z,null,Y)}}}let Ft=R.children;for(let Xt=0,Ut=Ft.length;Xt<Ut;Xt++)Ss(Ft[Xt],Y,ot,et)}function ha(R,Y,ot,et){let{opaque:nt,transmissive:Ft,transparent:Xt}=R;S.setupLightsView(ot),dt===!0&&lt.setGlobalState(A.clippingPlanes,ot),et&&Tt.viewport(X.copy(et)),nt.length>0&&Ys(nt,Y,ot),Ft.length>0&&Ys(Ft,Y,ot),Xt.length>0&&Ys(Xt,Y,ot),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ua(R,Y,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){let Kt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new Sn(1,1,{generateMipmaps:!0,type:Kt?ii:on,minFilter:Wn,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Ft=S.state.transmissionRenderTarget[et.id],Xt=et.viewport||X;Ft.setSize(Xt.z*A.transmissionResolutionScale,Xt.w*A.transmissionResolutionScale);let Ut=A.getRenderTarget(),kt=A.getActiveCubeFace(),ne=A.getActiveMipmapLevel();A.setRenderTarget(Ft),A.getClearColor(B),tt=A.getClearAlpha(),tt<1&&A.setClearColor(16777215,.5),A.clear(),_e&&Ht.render(ot);let ie=A.toneMapping;A.toneMapping=Ui;let we=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),dt===!0&&lt.setGlobalState(A.clippingPlanes,et),Ys(R,ot,et),$t.updateMultisampleRenderTarget(Ft),$t.updateRenderTargetMipmap(Ft),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ge=0,qe=Y.length;ge<qe;ge++){let Ve=Y[ge],{object:Le,geometry:dn,material:Zt,group:pn}=Ve;if(Zt.side===me&&Le.layers.test(et.layers)){let Re=Zt.side;Zt.side=Tn,Zt.needsUpdate=!0,fa(Le,ot,et,dn,Zt,pn),Zt.side=Re,Zt.needsUpdate=!0,Kt=!0}}Kt===!0&&($t.updateMultisampleRenderTarget(Ft),$t.updateRenderTargetMipmap(Ft))}A.setRenderTarget(Ut,kt,ne),A.setClearColor(B,tt),we!==void 0&&(et.viewport=we),A.toneMapping=ie}function Ys(R,Y,ot){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let nt=0,Ft=R.length;nt<Ft;nt++){let Xt=R[nt],{object:Ut,geometry:kt,group:ne}=Xt,ie=Xt.material;ie.allowOverride===!0&&et!==null&&(ie=et),Ut.layers.test(ot.layers)&&fa(Ut,Y,ot,kt,ie,ne)}}function fa(R,Y,ot,et,nt,Ft){N!==null&&nt.isNodeMaterial&&N.setObject(R,nt),R.onBeforeRender(A,Y,ot,et,nt,Ft),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(A,Y,ot,et,R,Ft),nt.transparent===!0&&nt.side===me&&nt.forceSinglePass===!1?(nt.side=Tn,nt.needsUpdate=!0,A.renderBufferDirect(ot,Y,et,nt,R,Ft),nt.side=Di,nt.needsUpdate=!0,A.renderBufferDirect(ot,Y,et,nt,R,Ft),nt.side=me):A.renderBufferDirect(ot,Y,et,nt,R,Ft),R.onAfterRender(A,Y,ot,et,nt,Ft)}function vn(R){let Y=0;for(let ot of R)ot.texture!==null&&Y++;return Y}function ws(R,Y,ot){Y.isScene!==!0&&(Y=ae);let et=Bt.get(R),nt=S.state.lights,Ft=S.state.shadowsArray,Xt=nt.state.version,Ut=pt.getParameters(R,nt.state,Ft,Y,ot,S.state.lightProbeGridArray),kt=pt.getProgramCacheKey(Ut),ne=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,et.fog=Y.fog;let ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=D.get(R.envMap||et.environment,ie),et.envMapRotation=et.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ne===void 0&&(R.addEventListener("dispose",pe),ne=new Map,et.programs=ne,et.programVariants=new Map);let we=ne.get(kt);if(we!==void 0){if(et.currentProgram===we&&et.lightsStateVersion===Xt)return pa(R,Ut),we}else Ut.uniforms=pt.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,ot,Ut),R.onBeforeCompile(Ut,A),we=pt.acquireProgram(Ut,kt),ne.set(kt,we),et.uniforms=Ut.uniforms;let Kt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=lt.uniform),pa(R,Ut),et.needsLights=Jr(R),et.lightsStateVersion=Xt,et.needsLights&&(Kt.ambientLightColor.value=nt.state.ambient,Kt.sunLights.value=nt.state.sun,Kt.sunLightShadows.value=nt.state.sunShadow,Kt.directionalLights.value=nt.state.directional,Kt.directionalLightShadows.value=nt.state.directionalShadow,Kt.spotLights.value=nt.state.spot,Kt.spotLightShadows.value=nt.state.spotShadow,Kt.rectAreaLights.value=nt.state.rectArea,Kt.ltc_1.value=nt.state.rectAreaLTC1,Kt.ltc_2.value=nt.state.rectAreaLTC2,Kt.pointLights.value=nt.state.point,Kt.pointLightShadows.value=nt.state.pointShadow,Kt.hemisphereLights.value=nt.state.hemi,Kt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Kt.sunShadowCascade.value=nt.state.sunShadowCascade,Kt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Kt.spotLightMatrix.value=nt.state.spotLightMatrix,Kt.spotLightMap.value=nt.state.spotLightMap,Kt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=vn(S.state.lightProbeGridArray),et.currentProgram=we,et.uniformsList=null,we}function Yr(R,Y,ot,et,nt){let Ft=Bt.get(R),Xt=Ft.currentProgram.id+","+et+","+nt,Ut=Ft.programVariants.get(Xt);return Ut===void 0?(Ut=ws(R,Y,ot),Ft.programVariants.set(Xt,Ut)):(Ft.currentProgram=Ut,Ft.uniformsList=null,Ft.outputColorSpace=et,Ft.toneMapping=nt),Ut}function da(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Sr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function pa(R,Y){let ot=Bt.get(R);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function nn(R,Y,ot,et,nt){Y.isScene!==!0&&(Y=ae),$t.resetTextureUnits();let Ft=Y.fog,Xt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Y.environment:null,Ut=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Pe.workingColorSpace,kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,ne=D.get(et.envMap||Xt,kt),ie=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,we=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Kt=!!ot.morphAttributes.position,ge=!!ot.morphAttributes.normal,qe=!!ot.morphAttributes.color,Ve=Ui;et.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ve=A.toneMapping);let Le=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,dn=Le!==void 0?Le.length:0,Zt=Bt.get(et),pn=S.state.lights;if(dt===!0&&(yt===!0||R!==L)){let Jt=R===L&&et.id===T;lt.setState(et,R,Jt)}let Re=!1,U=!1;et.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==pn.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==ne||et.fog===!0&&Zt.fog!==Ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==lt.numPlanes||Zt.numIntersection!==lt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==we||Zt.morphTargets!==Kt||Zt.morphNormals!==ge||Zt.morphColors!==qe||Zt.morphTargetsCount!==dn||Zt.numLightProbeGrids!==vn(S.state.lightProbeGridArray)?Re=!0:(Zt.outputColorSpace!==Ut||Zt.toneMapping!==Ve)&&(U=!0):(Re=!0,Zt.__version=et.version);let V=Zt.currentProgram;(Re===!0||U===!0)&&(V=U===!0?Yr(et,Y,nt,Ut,Ve):ws(et,Y,nt),N&&et.isNodeMaterial&&N.onUpdateProgram(et,V,Zt));let j=!1,st=!1,St=!1,Mt=V.getUniforms(),Ct=Zt.uniforms;if(Tt.useProgram(V.program)&&(j=!0,st=!0,St=!0),et.id!==T&&(T=et.id,st=!0),j||L!==R){Tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(W,"projectionMatrix",R.projectionMatrix),Mt.setValue(W,"viewMatrix",R.matrixWorldInverse);let te=Mt.map.cameraPosition;te!==void 0&&te.setValue(W,Yt.setFromMatrixPosition(R.matrixWorld)),Ce.logarithmicDepthBuffer&&Mt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Mt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),L!==R&&(L=R,st=!0,St=!0)}if(Zt.needsLights&&(pn.state.sunShadowMap.length>0&&Mt.setValue(W,"sunShadowMap",pn.state.sunShadowMap,$t),pn.state.directionalShadowMap.length>0&&Mt.setValue(W,"directionalShadowMap",pn.state.directionalShadowMap,$t),pn.state.spotShadowMap.length>0&&Mt.setValue(W,"spotShadowMap",pn.state.spotShadowMap,$t),pn.state.pointShadowMap.length>0&&Mt.setValue(W,"pointShadowMap",pn.state.pointShadowMap,$t)),nt.isSkinnedMesh){Mt.setOptional(W,nt,"bindMatrix"),Mt.setOptional(W,nt,"bindMatrixInverse");let Jt=nt.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Mt.setValue(W,"boneTexture",Jt.boneTexture,$t))}nt.isBatchedMesh&&(Mt.setOptional(W,nt,"batchingTexture"),Mt.setValue(W,"batchingTexture",nt._matricesTexture,$t),Mt.setOptional(W,nt,"batchingIdTexture"),Mt.setValue(W,"batchingIdTexture",nt._indirectTexture,$t),Mt.setOptional(W,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Mt.setValue(W,"batchingColorTexture",nt._colorsTexture,$t));let qt=ot.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&G.update(nt,ot,V),(st||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,Mt.setValue(W,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Y.environment!==null&&(Ct.envMapIntensity.value=Y.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=ay()),st){if(Mt.setValue(W,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&Zr(Ct,St),Ft&&et.fog===!0&&Pt.refreshFogUniforms(Ct,Ft),Pt.refreshMaterialUniforms(Ct,et,ct,K,S.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Jt=M,te=0;for(let sn of S.state.lightProbeGridArray)sn.texture!==null&&(Jt.textures[te]=sn.texture,Jt.min[te]=sn.boundingBox.min,Jt.max[te]=sn.boundingBox.max,Jt.resolution[te]=sn.resolution,Jt.intensity[te]=sn.intensity,te++);for(let sn in Jt)Jt[sn].length=te;Ct.probesSH.value=Jt.textures,Ct.probesMin.value=Jt.min,Ct.probesMax.value=Jt.max,Ct.probesResolution.value=Jt.resolution,Ct.probesIntensity.value=Jt.intensity}Sr.upload(W,da(Zt),Ct,$t)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Sr.upload(W,da(Zt),Ct,$t),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Mt.setValue(W,"center",nt.center),Mt.setValue(W,"modelViewMatrix",nt.modelViewMatrix),Mt.setValue(W,"normalMatrix",nt.normalMatrix),Mt.setValue(W,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Jt=et.uniformsGroups;for(let te=0,sn=Jt.length;te<sn;te++){let se=Jt[te];Dt.update(se,V),Dt.bind(se,V)}}return V}function Zr(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Jr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,Y,ot){let et=Bt.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=Y,Bt.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let ot=Bt.get(R);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ot=0){q=R,k=Y,z=ot;let et=null,nt=!1,Ft=!1;if(R){let Ut=Bt.get(R);if(Ut.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(W.FRAMEBUFFER,Ut.__webglFramebuffer),X.copy(R.viewport),J.copy(R.scissor),ut=R.scissorTest,Tt.viewport(X),Tt.scissor(J),Tt.setScissorTest(ut),T=-1;return}else if(Ut.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(Ut.__hasExternalTextures)$t.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ie=R.depthTexture;if(Ut.__boundDepthTexture!==ie){if(ie!==null&&Bt.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ft=!0);let ne=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[Y])?et=ne[Y][ot]:et=ne[Y],nt=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?et=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?et=ne[ot]:et=ne,X.copy(R.viewport),J.copy(R.scissor),ut=R.scissorTest}else X.copy(Et).multiplyScalar(ct).round(),J.copy(wt).multiplyScalar(ct).round(),ut=jt;if(ot!==0&&(et=I),Tt.bindFramebuffer(W.FRAMEBUFFER,et)&&Tt.drawBuffers(R,et),Tt.viewport(X),Tt.scissor(J),Tt.setScissorTest(ut),nt){let Ut=Bt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,ot)}else if(Ft){let Ut=Y;for(let kt=0;kt<R.textures.length;kt++){let ne=Bt.get(R.textures[kt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+kt,ne.__webglTexture,ot,Ut)}}else if(R!==null&&ot!==0){let Ut=Bt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ut.__webglTexture,ot)}T=-1};function ma(R){let Y=Bt.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=Ce.textureFormatReadable(R.format),Y.__typeReadable=Ce.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,ot,et,nt,Ft,Xt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt]),Array.isArray(kt)&&(kt=kt[0]),kt){let ne=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,kt);try{let ie=R.textures[Ut],we=ie.format,Kt=ie.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ut);let ge=ma(ie);if(ge.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-et&&ot>=0&&ot<=R.height-nt&&W.readPixels(Y,ot,et,nt,Rt.convert(we),Rt.convert(Kt),Ft)}finally{Tt.bindFramebuffer(W.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ot,et,nt,Ft,Xt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(kt=kt[Xt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(Y>=0&&Y<=R.width-et&&ot>=0&&ot<=R.height-nt){let ne=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,kt);let ie=R.textures[Ut],we=ie.format,Kt=ie.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ut);let ge=ma(ie);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,qe),W.bufferData(W.PIXEL_PACK_BUFFER,Ft.byteLength,W.STREAM_READ),W.readPixels(Y,ot,et,nt,Rt.convert(we),Rt.convert(Kt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(W.READ_FRAMEBUFFER,ne);let Ve=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await xd(W,Ve,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,qe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ft),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(qe),W.deleteSync(Ve),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,ot=0){let et=Math.pow(2,-ot),nt=Math.floor(R.image.width*et),Ft=Math.floor(R.image.height*et),Xt=Y!==null?Y.x:0,Ut=Y!==null?Y.y:0;$t.setTexture2D(R,0),Tt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ot,0,0,Xt,Ut,nt,Ft),Tt.unbindTexture()},this.copyTextureToTexture=function(R,Y,ot=null,et=null,nt=0,Ft=0){let Xt,Ut,kt,ne,ie,we,Kt,ge,qe,Ve=R.isCompressedTexture?R.mipmaps[Ft]:R.image;if(ot!==null)Xt=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,kt=ot.isBox3?ot.max.z-ot.min.z:1,ne=ot.min.x,ie=ot.min.y,we=ot.isBox3?ot.min.z:0;else{let Mt=Math.pow(2,-nt);Xt=Math.floor(R.width*Mt),Ut=Math.floor(R.height*Mt),R.isDataArrayTexture?kt=Ve.depth:R.isData3DTexture?kt=Math.floor(Ve.depth*Mt):kt=1,ne=0,ie=0,we=0}et!==null?(Kt=et.x,ge=et.y,qe=et.z):(Kt=0,ge=0,qe=0);let Le=Rt.convert(Y.format),dn=Rt.convert(Y.type),Zt;Y.isData3DTexture?($t.setTexture3D(Y,0),Zt=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?($t.setTexture2DArray(Y,0),Zt=W.TEXTURE_2D_ARRAY):($t.setTexture2D(Y,0),Zt=W.TEXTURE_2D),Tt.activeTexture(W.TEXTURE0),Tt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),Tt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Tt.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let pn=Tt.getParameter(W.UNPACK_ROW_LENGTH),Re=Tt.getParameter(W.UNPACK_IMAGE_HEIGHT),U=Tt.getParameter(W.UNPACK_SKIP_PIXELS),V=Tt.getParameter(W.UNPACK_SKIP_ROWS),j=Tt.getParameter(W.UNPACK_SKIP_IMAGES);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,Ve.width),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ve.height),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,ne),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,ie),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,we);let st=R.isDataArrayTexture||R.isData3DTexture,St=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Mt=Bt.get(R),Ct=Bt.get(Y),qt=Bt.get(Mt.__renderTarget),Jt=Bt.get(Ct.__renderTarget);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,qt.__webglFramebuffer),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let te=0;te<kt;te++)st&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,nt,we+te),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(Y).__webglTexture,Ft,qe+te)),W.blitFramebuffer(ne,ie,ne+Xt,ie+Ut,Kt,ge,Kt+Xt,ge+Ut,W.DEPTH_BUFFER_BIT,W.NEAREST);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||Bt.has(R)){let Mt=Bt.get(R),Ct=Bt.get(Y);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,F),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let qt=0;qt<kt;qt++)st?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mt.__webglTexture,nt,we+qt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,nt),St?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.__webglTexture,Ft,qe+qt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ct.__webglTexture,Ft),nt!==0?W.blitFramebuffer(ne,ie,ne+Xt,ie+Ut,Kt,ge,Kt+Xt,ge+Ut,W.COLOR_BUFFER_BIT,W.NEAREST):St?W.copyTexSubImage3D(Zt,Ft,Kt,ge,qe+qt,ne,ie,Xt,Ut):W.copyTexSubImage2D(Zt,Ft,Kt,ge,ne,ie,Xt,Ut);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else St?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Zt,Ft,Kt,ge,qe,Xt,Ut,kt,Le,dn,Ve.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(Zt,Ft,Kt,ge,qe,Ve.width,Ve.height,kt,Le,Ve.data):W.texSubImage3D(Zt,Ft,Kt,ge,qe,Xt,Ut,kt,Le,dn,Ve):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ft,Kt,ge,Xt,Ut,Le,dn,Ve.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ft,Kt,ge,Ve.width,Ve.height,Le,Ve.data):W.texSubImage2D(W.TEXTURE_2D,Ft,Kt,ge,Xt,Ut,Le,dn,Ve);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,pn),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Re),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,U),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,V),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,j),Ft===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&W.generateMipmap(Zt),Tt.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),Tt.unbindTexture()},this.resetState=function(){k=0,z=0,q=null,Tt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Ar={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]],rails:{off:0,kinds:["box","rail","box","rainbow"]}},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},village:1,lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]],rails:{off:-8,kinds:["box","rail","rainbow","kink"]}}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]},breck:{name:"Breckenridge",short:"Breck",size:6144,data:"breck",start:"Colorado SuperChair",blurb:"Ski the real Breckenridge, built from a laser survey of the mountain. Peaks 6 to 10, with the runs, chairlifts and trees where they stand in Colorado, up to the top of the Imperial.",box:[150,300,6e3,6e3],fly:{x:3300,y:3950,z:700,dx:1100,dz:300,at:[2600,3450,3300]},village:1,lodges:{"Vista House":"Vista Haus","The Overlook":"The Overlook","TenMile Station":"TenMile Station","Pioneer Crossing":"Pioneer Crossing"},parks:[{name:"Freeway",run:"Freeway",d:"intermediate",line:[[3820,3305],[3836,3286],[3928,3169],[3989,3094],[4031,3043],[4040,3031],[4097,2957],[4147,2788],[4167,2698]],from:60,to:640,wide:28,lines:[["medium",-13],["large",13]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}},{name:"Eldorado",run:"Eldorado Park",d:"easy",line:[[5012,3979],[5030,3947],[5144,3836],[5187,3808]],from:34,to:210,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","box","rail"]}}],jumps:[["Cashier",[.3,.6]],["Bonanza",[.35,.65]],["Springmeier",[.3,.6]],["Duke's Run",[.4,.7]],["Crystal",[.3,.6]],["Columbia",[.4,.7]],["Monte Cristo",[.35,.65]],["Pioneer",[.4,.7]],["Wirepatch",[.4]],["Angels Rest",[.4]],["Cimarron",[.4,.7]],["Centennial",[.35,.65]]]},keystone:{name:"Keystone",short:"Keystone",size:8192,data:"keystone",start:"River Run Gondola",blurb:"Ski the real Keystone, built from a laser survey of the mountain. Dercum Mountain, North Peak, the Outback and Bergman Bowl, with two gondolas to ride and the runs, lifts and trees where they stand in Colorado.",box:[1650,150,6650,8050],fly:{x:3500,y:3900,z:700,dx:1100,dz:300,at:[3300,3420,3300]},village:1,lodges:{"Summit House":"Summit House","Timber Ridge Lodge":"The Outpost","Labonte's Smokehouse BBQ":"LaBonte's Smokehouse","Mountain House Lodge":"Mountain House"},parks:[{name:"A51",run:"Park Lane",from:70,to:600,wide:24,lines:[["medium",-12],["large",12]],rails:{off:0,kinds:["rail","kink","box","rainbow"]}},{name:"Easy Street",run:"Easy Street",from:60,to:480,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","rail","box","rainbow"]}}],jumps:[["Paymaster",[.3,.6]],["Frenchman",[.35,.65]],["Wild Irishman",[.3,.6]],["Flying Dutchman",[.35,.65]],["Spring Dipper",[.3,.6]],["Jackwhacker",[.4,.7]],["Mozart",[.35,.65]],["Anticipation",[.4,.7]],["Elk Run",[.3,.6]],["Porcupine",[.45]],["Foxtrot",[.4]],["Wichita",[.4,.7]],["Schoolmarm",[.3]],["Last Alamo",[.5]]]}},rp=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,ts=Object.hasOwn(Ar,rp||"")?rp:"abasin",yn=Ar[ts];var wu=(i,t,e)=>Math.min(e,Math.max(t,i)),Er=i=>Math.atan2(Math.sin(i),Math.cos(i));var Tu={box:{name:"Box",len:7,wide:.26,bend:[[0,0],[1,0]]},rail:{name:"Rail",len:10,wide:.06,bend:[[0,0],[1,0]]},rainbow:{name:"Rainbow rail",len:9,wide:.06,bend:Array.from({length:13},(i,t)=>[t/12,.75*Math.sin(Math.PI*t/12)])},kink:{name:"Kinked rail",len:12,wide:.06,bend:[[0,0],[.36,-.12],[.64,.3],[1,0]]}};function xs(i,t){let e=i.k.bend,n=wu(t/i.len,0,1),s=1;for(;s<e.length-1&&e[s][0]<n;)s++;let[r,o]=e[s-1],[a,l]=e[s],c=(l-o)/(a-r);return[i.y+i.fall*n*i.len+o+c*(n-r),i.fall+c/i.len]}function op(i,t,e){let n=[],{off:s,kinds:r}=t.rails;for(let o=t.from+12;o<t.to-22;){let a=r[n.length%r.length],l=Tu[a],c=e(o,s),h=e(o+l.len,s),u=Math.hypot(h[0]-c[0],h[1]-c[1]),p=(h[0]-c[0])/u,d=(h[1]-c[1])/u,f=(x,_)=>[c[0]+p*x-d*_,c[1]+d*x+p*_],v={x:c[0],z:c[1],dx:p,dz:d,yaw:Math.atan2(p,-d),len:l.len,kind:a,k:l,park:t.name};v.y=i.y(...c)+.55-.02,v.fall=(i.y(...f(l.len,0))+.55-.05-v.y)/l.len;let m=v.fall<-.05&&v.fall>-.45;for(let x=-20;x<=l.len+14&&m;x+=1){for(let b of[-2.7,0,2.7]){let S=f(x,b);x>-4.2-1&&x<l.len+4&&i.jumps.some(y=>{let w=S[0]-y.x,E=S[1]-y.z,A=w*y.dx+E*y.dz,P=Math.abs(E*y.dx-w*y.dz);return A>-y.up-1&&A<y.flat+y.down+1&&P<y.w+1.7})&&(m=!1)}let _=f(x,0),M=i.slope(_[0],_[1],5);(Math.abs(M[0]*d-M[1]*p)>.18||i.surface(_[0],_[1],2)<.7)&&(m=!1),i.eachTree(_[0],_[1],4,b=>{Math.hypot(i.tx[b]-_[0],i.tz[b]-_[1])<4&&(m=!1)})}for(let x=1;x<l.len&&m;x+=.5){let _=xs(v,x)[0]-i.y(...f(x,0));(_<.25||_>1.6)&&(m=!1)}if(!m){o+=3;continue}let g={x:c[0],z:c[1],dx:p,dz:d,run:t.run,park:t.name,rail:v};i.addJump(g,.55,{up:4.2,flat:.6,w:.9}),v.ramp=g,n.push(v),i.rails.push(v);for(let[x,_]of new Set(Array.from({length:24},(M,b)=>f(-20+b*(l.len+24)/23,0)).flatMap(([M,b])=>[-3,3].flatMap(S=>[-3,3].map(y=>(M+S>>5)*1024+(b+y>>5))))).entries())i.railsAt.has(_)||i.railsAt.set(_,[]),i.railsAt.get(_).push(v);o+=l.len+24}return n}var ks=(i,t,e)=>{let n=t-i.x,s=e-i.z;return[n*i.dx+s*i.dz,s*i.dx-n*i.dz]};function ap(i){for(let t of i.w.railsNear(i.x,i.z)){let[e,n]=ks(t,i.x,i.z);if(!(e>-.3||e<-17||Math.abs(n)>2.4||Math.abs(Er(i.yaw-t.yaw))>.45))return wu(Er(t.yaw-Math.atan2(n,5)-i.yaw)*2.2,-.7,.7)}return 0}function lp(i,t,e){for(let n of i.w.railsNear(i.x,i.z)){let[s,r]=ks(n,i.x,i.z);if(s<0||s>n.len||Math.abs(r)>1.3)continue;let[o,a]=xs(n,s),l=i.y-o,c=i.vx*n.dx+i.vz*n.dz,h=Math.hypot(i.vx,i.vz),u=s<1.2,p=u?i.easy?1.15:.7:i.easy?.75:.45,d=i.vy<=c*a+.3,f=i.air?l<.12&&l>-.45&&(d||u&&!i.jumped):l>-.25&&l<.35;if(!i.down&&!i.rise&&f&&c>2&&c>h*.75&&Math.abs(r)<p&&s<n.len-.8){ly(i,n,s,r,c);return}let v=n.k.wide+.2;if(Math.abs(r)>v||l>-.12||u)continue;let m=Math.sign(ks(n,t,e)[1])||1,g=-n.dz*m,x=n.dx*m,_=-(i.vx*g+i.vz*x);i.x+=g*(v+.02-r*m),i.z+=x*(v+.02-r*m),_>0&&(i.vx+=g*_*1.1,i.vz+=x*_*1.1,_>(i.easy?5:4.5)&&!i.down&&i.crash("Caught a rail",_))}}function ly(i,t,e,n,s){if(i.air&&Math.abs(Er(i.flip))>(i.easy?1.5:.85))return i.crash("Flip not finished",5);i.air&&i.airT>.3&&i.emit("land",{air:i.airT,dist:Math.hypot(i.x-i.tx,i.z-i.tz),hit:2,spin:Math.round(Math.abs(i.spin)/Math.PI)*180,flips:Math.round(Math.abs(i.flip)/(2*Math.PI)),back:i.flip<0,grab:i.grabT,clean:!0,switch:!1});let r=Er(i.yaw-t.yaw);Math.abs(r)>Math.PI/2&&(r=Er(r+Math.PI)),i.rail={r:t,u:e,u0:e,t:n,up:i.y-xs(t,e)[0],v:s*Math.hypot(1,xs(t,e)[1]),a:r,side:Math.sign(r)||1,far:0,time:0},i.air=!1,i.airT=i.spin=i.flip=i.spinV=i.flipV=0,i.emit("rail",{kind:t.kind})}function cp(i,t,e,n){let s=i.rail,r=s.r,o=r.kind==="box",[,a]=xs(r,s.u),l=1/Math.hypot(1,a);s.time+=n,s.v+=(-9.81*a*l-(t.brake?.3:.05)*9.81-(i.easy?Math.max(0,s.v-11)*.045:0)-.004*s.v*s.v)*n,s.u+=s.v*l*n,s.t*=Math.exp(-9*n),s.up*=Math.exp(-14*n),e&&(s.side=Math.sign(e));let c=!e&&s.u>r.len-1.2?0:(o?e:s.side)*1.4;s.a+=(c-s.a)*Math.min(1,n*7),s.far=Math.max(s.far,Math.abs(s.a));let[h,u]=xs(r,s.u),p=1/Math.hypot(1,u);i.x=r.x+r.dx*s.u-r.dz*s.t,i.z=r.z+r.dz*s.u+r.dx*s.t,i.y=h+s.up,i.vx=r.dx*s.v*p,i.vz=r.dz*s.v*p,i.vy=s.v*p*u,i.n[0]=-u*r.dx*p,i.n[1]=p,i.n[2]=-u*r.dz*p,i.yaw=Er(r.yaw+s.a),i.edge=i.slip=i.carve=0,i.skating=!1,i.load=1,i.lean*=1-n*6,i.legV=0,i.crouch=wu(i.crouch+(t.jump?n*3.2:-n*7),0,1),i.leg+=(.86-.28*i.crouch-i.leg)*Math.min(1,n*10);let d=0;i.wasJump&&!t.jump&&(d=1.7+2.5*i.jumpLoad),t.jump&&(i.jumpLoad=i.crouch),i.wasJump=!!t.jump,(d||s.u>=r.len||s.v<.7)&&Au(i,d,e)}function Au(i,t=0,e=0){let n=i.rail,s=n.r;if(i.rail=null,i.air=!0,i.airT=0,i.y+=.02,i.vy+=t,i.tx=i.x,i.tz=i.z,i.grabT=0,i.jumped=!!t,i.airYaw=s.yaw,i.spin=n.a,i.square=!0,i.spinV=t?e*2.6:0,i.flip=i.flipV=0,i.wasJump=!1,i.lastG=i.vy,!t&&n.v<.7){let r=n.side;i.x-=s.dz*r*.6,i.z+=s.dx*r*.6,i.vx-=s.dz*r,i.vz+=s.dx*r}t&&i.emit("pop"),i.emit("grind",{kind:s.kind,dist:n.u-n.u0,whole:n.u0<1.2&&n.u>=s.len-1,across:n.far>1,time:n.time})}var He=yn.size,Oe=He/2;function Ru(i){return new Promise((t,e)=>{let n=document.createElement("script"),s=i.replace(".","-");n.src=`./${yn.data}/${s}.js`,n.onerror=()=>e(new Error(i+" did not arrive")),n.onload=()=>{let r=window.SKI[s];delete window.SKI[s];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);n.remove(),t(a)},document.head.append(n)})}async function Eu(i){let t=new Blob([await Ru(i)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function hp(i,t,e,n,s){let r=t*t,o=new Float32Array(r),a=new Int32Array(t),l=0;for(let c=0;c<t;c++){let h=0;for(let u=0;u<t;u++){let p=c*t+u,d=i[p]|i[p+r]<<8,f=d>>>1^-(d&1);u===0?(l+=f,h=l):h+=s?a[u]+=f:f,o[p]=e+h*n}}return o}async function Yo(i){let t=await createImageBitmap(new Blob([await Ru(i)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var Iu={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function up(i=()=>{}){let t=0,e=d=>d.then(f=>(i(++t/9),f)),n=await e(Ru("world.json").then(d=>JSON.parse(new TextDecoder().decode(d)))),[s,r,o,a,l,c,h,u]=await Promise.all([e(Eu("height.bin")),e(Eu("far.bin")),e(Eu("trees.bin")),e(Yo("mask.png")),e(Yo("light.webp")),e(Yo("photo.webp")),e(Yo("paved.png")),e(Yo("lane.png"))]),p=new Cu(n,hp(s,Oe,n.base,n.q,n.rows),a.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=u,p.far=hp(r,n.far.n,n.far.base,n.far.q),p.readTrees(o),p.placeJumps(),p}var fp=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function cy(i){let t=[],e=i.lifts.flatMap(({line:n})=>[[n[0],n[1]],[n.at(-1),n.at(-2)]].flatMap(([s,r])=>{let o=Math.hypot(r[0]-s[0],r[1]-s[1])||1,a=(r[0]-s[0])/o,l=(r[1]-s[1])/o,c=[];for(let h=-3;h<=13;h+=2)for(let u of[-4,-2,0,2,4])c.push([s[0]+a*h-l*u,s[1]+l*h+a*u]);return c}));return i.buildings=i.buildings.filter(n=>{if(yn.lodges[n.name])return!0;let s=n.p,r=0;s.forEach((h,u)=>{let p=s[(u+1)%s.length];r+=h[0]*p[1]-p[0]*h[1]});let o=s.map(h=>h[0]),a=s.map(h=>h[1]),l=[Math.min(...o),Math.max(...o),Math.min(...a),Math.max(...a)],c=e.some(([h,u])=>{if(h<l[0]||h>l[1]||u<l[2]||u>l[3])return!1;let p=!1;for(let d=0,f=s.length-1;d<s.length;f=d++)s[d][1]>u!=s[f][1]>u&&h<(s[f][0]-s[d][0])*(u-s[d][1])/(s[f][1]-s[d][1])+s[d][0]&&(p=!p);return p});return c&&t.push([n.name,Math.round(Math.abs(r)/2)]),!c}),t}var hy=[],Cu=class{constructor(t,e,n){this.info=t,cy(t),this.height=e,this.mask=n,this.jumps=[],this.parks=[],this.near=new Map,this.rails=[],this.railsAt=new Map,this.rand=new Uint8Array(256*256*4);let s=12345;for(let r=0;r<this.rand.length;r++)s=Math.imul(s,1103515245)+12345&2147483647,this.rand[r]=s>>>16}readTrees(t){let e=this.info.trees,n=256,s=He/n,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(n*n+1),u=new Uint32Array(e);for(let f=0;f<e;f++)o[f]=(t[f]|t[f+e]<<8)/r,a[f]=(t[f+2*e]|t[f+3*e]<<8)/r,l[f]=(t[f+4*e]&127)/4,c[f]=t[f+4*e]>>7,u[f]=Math.min(n-1,a[f]/s|0)*n+Math.min(n-1,o[f]/s|0),h[u[f]+1]++;for(let f=0;f<n*n;f++)h[f+1]+=h[f];let p=h.slice(),d=this.tlist=new Uint32Array(e);for(let f=0;f<e;f++)d[p[u[f]]++]=f}eachTree(t,e,n,s){let r=He/256,o=Math.max(0,(t-n)/r|0),a=Math.min(255,(t+n)/r|0),l=Math.max(0,(e-n)/r|0),c=Math.min(255,(e+n)/r|0);for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let p=h*256+u;for(let d=this.tstart[p];d<this.tstart[p+1];d++)s(this.tlist[d])}}base(t,e){let n=t/2-.5,s=e/2-.5,r=Math.floor(n),o=Math.floor(s),a=n-r,l=s-o,c=this.height,h=(1-a)**3/6,u=(3*a*a*a-6*a*a+4)/6,p=a*a*a/6,d=1-h-u-p,f=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,g=1-f-v-m,x=w=>w<0?0:w>Oe-1?Oe-1:w,_=x(r-1),M=x(r),b=x(r+1),S=x(r+2),y=w=>(w=x(w)*Oe,c[w+_]*h+c[w+M]*u+c[w+b]*d+c[w+S]*p);return y(o-1)*f+y(o)*v+y(o+1)*g+y(o+2)*m}surface(t,e,n){let s=Math.min(Oe-2,Math.max(0,t/2-.5)),r=Math.min(Oe-2,Math.max(0,e/2-.5)),o=s|0,a=r|0,l=s-o,c=r-a,h=this.mask,u=(a*Oe+o)*4+n;return((h[u]*(1-l)+h[u+4]*l)*(1-c)+(h[u+Oe*4]*(1-l)+h[u+Oe*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,s=this.surface(t,e,1);s>.01&&(n+=s*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-s);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)n+=uy(a,t,e);return n}noise(t,e){let n=Math.floor(t),s=Math.floor(e),r=t-n,o=e-s;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(n,s,2),l=this.rnd(n+1,s,2),c=this.rnd(n,s+1,2),h=this.rnd(n+1,s+1,2);return(a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o)*2-1}mogul(t,e){let s=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let u=o-1;u<=o+1;u++){let p=(u&1)*.5,d=Math.floor(s-p+.5);for(let f=d-1;f<=d+1;f++){let v=f+p+(this.rnd(f,u,0)-.5)*.42,m=u+(this.rnd(f,u,1)-.5)*.42,g=s-v,x=(r-m)*.866,_=Math.sqrt(g*g+x*x);_<a?(l=a,a=_):_<l&&(l=_)}}let c=Math.min(1,(l-a)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,s=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),o=(this.y(t,e-n)-this.y(t,e+n))/(2*n),a=1/Math.sqrt(r*r+o*o+1);return s[0]=r*a,s[1]=a,s[2]=o*a,s}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let s=null,r=n*n;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-n||t>a[2]+n||e<a[1]-n||e>a[3]+n))for(let l=1;l<o.line.length;l++){let c=fy(t,e,o.line[l-1],o.line[l]);c<r&&(r=c,s=o)}}return s}addJump(t,e,n){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,w:4.5+e*.6,...n,down:e*5}),this.jumps.push(t);let s=Math.hypot(Math.max(t.up,t.flat+t.down),t.w+2);for(let r=t.x-s>>5;r<=t.x+s>>5;r++)for(let o=t.z-s>>5;o<=t.z+s>>5;o++){let a=r*1024+o;this.near.has(a)||this.near.set(a,[]),this.near.get(a).push(t)}}placePark(t){t.line&&!this.run(t.run)&&this.info.runs.push({name:t.run,d:t.d,m:0,line:t.line});let e=this.run(t.run);if(!e)return;let n=e.line;this.base(...n[0])<this.base(...n.at(-1))&&(n=[...n].reverse());let s=f=>{let v=Ke(n,f-8),m=Ke(n,f+8),g=Math.hypot(m[0]-v[0],m[1]-v[1])||1;return[(m[0]-v[0])/g,(m[1]-v[1])/g]},r=(f,v)=>{let m=Ke(n,f),g=s(f);return[m[0]-g[1]*v,m[1]+g[0]*v]},o=this.mask,a=t.wide||26;for(let f=Math.max(9,t.from-40);f<t.to+40;f+=1.5)for(let v=-a-4;v<=a+4;v+=1.5){let[m,g]=r(f,v),x=((g>>1)*Oe+(m>>1))*4,_=1-fp(a-2,a+4,Math.abs(v));o[x+2]=Math.max(o[x+2],255*_*(1-o[x]/255)),o[x+1]*=1-_}let l=t.lines.map(([f,v])=>{let{h:m,gap:g}=Iu[f],x=[];for(let _=t.from;_<t.to;){let M=m[0]+(m[1]-m[0])*(_-t.from)/(t.to-t.from),[b,S]=r(_,v),y=r(_-M*3.1,v),w=r(_+M*7.2,v),E=Math.hypot(w[0]-y[0],w[1]-y[1]),A=(w[0]-y[0])/E,P=(w[1]-y[1])/E,N=k=>{let z=this.slope(k[0],k[1],6);return-(z[0]*A+z[1]*P)},I=k=>{let z=this.slope(k[0],k[1],6);return Math.abs(z[0]*P-z[1]*A)},F=[b+A*M*5,S+P*M*5],O=N(y)>.08&&N([b,S])>.1&&N([b,S])<.4&&N(F)>.13&&N(F)<.42&&I([b,S])<.16&&I(F)<.16&&this.surface(b,S,2)>.7;for(let k=-M*3.1-14;k<M*7.2+14&&O;k+=4){let z=b+A*k,q=S+P*k,T=6.5+M*.6;this.eachTree(z,q,T,L=>{Math.hypot(this.tx[L]-z,this.tz[L]-q)<T&&(O=!1)})}if(O){let k={x:b,z:S,dx:A,dz:P,run:t.run,park:t.name,size:f};this.addJump(k,M),x.push(k),_+=g}else _+=4}return{size:f,off:v,jumps:x}}).filter(f=>f.jumps.length);if(!l.length)return;let c=Math.max(4,t.from-34),h=Ke(n,c),u=s(c),p=f=>[h[0]-u[1]*f,h[1]+u[0]*f],d=[h];for(let f=c+15;f<t.to+30;f+=15)d.push(Ke(n,f));this.parks.push({...t,spot:r,lines:l,line:d,at:c,dir:u,posts:[p(-7),p(7)],start:Ke(n,Math.max(1,c-14))})}housesNear(t,e){if(!this.houses){this.houses=new Map;for(let n of this.info.buildings){let s=[n.p.reduce((r,o)=>r+o[0],0)/n.p.length,n.p.reduce((r,o)=>r+o[1],0)/n.p.length];for(let r=s[0]-60>>7;r<=s[0]+60>>7;r++)for(let o=s[1]-60>>7;o<=s[1]+60>>7;o++){let a=r*1024+o;this.houses.has(a)||this.houses.set(a,[]),this.houses.get(a).push(n)}}}return this.houses.get((t>>7)*1024+(e>>7))||[]}postHit(t,e,n=0){for(let s of this.parks)for(let r of s.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+n)return[r[0],r[1],.4+n,o]}return null}railsNear(t,e){return this.railsAt.get((t>>5)*1024+(e>>5))||hy}railHit(t,e,n=0){for(let s of this.railsNear(t,e)){let[r,o]=ks(s,t,e);if(r>-s.ramp.up&&r<s.len&&Math.abs(o)<s.k.wide+n)return s}return null}placeJumps(){for(let e of yn.parks)this.placePark(e);let t=yn.jumps;for(let[e,n]of t){let s=this.run(e);if(!s)continue;let r=bi(s.line);n.forEach((o,a)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=Ke(s.line,o*r+c),[u,p]=this.slope(h[0],h[1],8),d=Math.hypot(u,p);if(d<.14||d>.5)continue;let f=-u/d,v=-p/d,m=h[0]+v*7,g=h[1]-f*7,x=!0;for(let M=-20;M<45&&x;M+=6)this.eachTree(m+f*M,g+v*M,5,b=>{Math.hypot(this.tx[b]-m-f*M,this.tz[b]-g-v*M)<5&&(x=!1)});this.jumps.some(M=>Math.hypot(M.x-m,M.z-g)<60)&&(x=!1);let _=this.surface(m,g,2)-Math.abs(d-.3)*2;x&&(!l||_>l.score)&&(l={x:m,z:g,dx:f,dz:v,score:_,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}for(let e of this.parks)e.rails&&(e.rails={...e.rails,all:op(this,e,e.spot)})}};function uy(i,t,e){let n=t-i.x,s=e-i.z,r=n*i.dx+s*i.dz,o=Math.abs(n*-i.dz+s*i.dx);if(r<-i.up||r>i.flat+i.down||o>i.w+1.6)return 0;let a;if(r<=0){let l=1+r/i.up;a=i.h*l*l}else if(r<.5)a=i.h*(1-r*.5);else if(r<i.flat)a=i.h*.75;else{let l=(r-i.flat)/i.down;a=i.h*.75*(1-l*l*(3-2*l))}return a*(1-fp(i.w,i.w+1.6,o))}function fy(i,t,e,n){let s=n[0]-e[0],r=n[1]-e[1],o=s*s+r*r,a=o?((i-e[0])*s+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(i-e[0]-s*a)**2+(t-e[1]-r*a)**2}var bi=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);return t};function Ke(i,t){for(let e=1;e<i.length;e++){let n=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]);if(t<=n||e===i.length-1){let s=n?Math.min(1,Math.max(0,t/n)):0;return[i[e-1][0]+(i[e][0]-i[e-1][0])*s,i[e-1][1]+(i[e][1]-i[e-1][1])*s]}t-=n}return i[0]}var Ye=`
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
`,dp=`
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
`;var Cr="#f3f6fb",Sc="#22384a",vs={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Vista House":{wall:"#5f574a",trim:"#3d5f80",roof:"#2b5a88",seam:"#234c75",doors:"#5a4a3c",gableGlass:1,lower:1,parts:[{at:[3,12,-16.8,-2],along:"v",rise:4.1},{at:[6,17.1,-11,-2],along:"u",rise:3.9},{at:[-14.9,-6,-16.8,-3],along:"v",rise:4.1},{at:[-5.5,5.5,5,16.8],along:"v",rise:4.3}]},"Pioneer Crossing":{wall:"#8a4a2c",trim:"#4c2a20",roof:"#54524f",doors:"#7c2f22",stone:1,tight:1,tall:1,parts:[{at:[-23,22.7,-18.8,18.8],hi:"+v",rise:5.2,struts:1},{at:[-28.5,-23,-18.8,5.6],hi:"+u",rise:1.3},{at:[22.7,28.5,-18.8,5.2],hi:"-u",rise:1.3}]},Aerie:{wall:"#c5852f",trim:"#2d2e31",roof:"#3a3b3e",rafter:"#d79a3e",doors:"#a93a24",tight:1,tall:1,lower:1,parts:[{at:[-24,19.6,-17.7,0],hi:"-v",rise:3.2},{at:[-23.2,-6,.2,16.4],hi:"+v",rise:3}]},"The Overlook":{wall:"#6a4c33",trim:"#33402f",roof:"#4d5a50",doors:"#6d2f1c",stone:1,bare:.25,lower:1,parts:[{at:[-16.3,16.3,-14.1,1.7],along:"u",rise:3.7},{at:[-11.3,-4.8,-6,9.6],along:"v",rise:2.4},{at:[-4.8,2.7,-6,14.1],along:"v",rise:3,glass:1},{at:[5,15,-6,8.9],along:"v",rise:3.2}]},"TenMile Station":{wall:"#59402b",trim:"#2a1d14",roof:"#6b4433",doors:"#6d2f1c",stone:1,bare:.3,lower:1,parts:[{at:[-16,16,-14.7,14.7],along:"u",rise:5.4},{at:[1,12,-14.9,14.9],along:"v",rise:4.3,glass:1}]},"Flyer's":{wall:"#6e4d31",trim:"#2f3b30",roof:"#4b5148",pitch:.62,stone:1,bare:.2,doors:"#7a2f1f"},"Koko's Hut":{wall:"#5c4630",trim:"#2b2119",roof:"#5a4a3e",pitch:.46,stone:1,bare:.3,front:1,doors:"#6d2f1c",lower:1},"T-Rex Grill":{wall:"#4f5a43",trim:"#33271d",roof:"#5a4638",pitch:.7,bare:.3,doors:"#b5622a"},"Summit House":{wall:"#6b4b32",trim:"#2c2a22",roof:"#4a5550",doors:"#7a2f1f",stone:1,bare:.2,lower:1,parts:[{at:[-15.8,25.5,3,21.2],along:"u",rise:4.8},{at:[-15.9,-5.4,-12,12],along:"v",rise:3.3},{at:[-25.5,-2.6,-21,-12],along:"u",rise:2.8},{at:[5.8,14.9,-7.1,9],along:"v",rise:3.2,glass:1}]},"Timber Ridge Lodge":{wall:"#7d5230",trim:"#3a2616",roof:"#5b4034",doors:"#274a35",stone:1,bare:.25,lower:1,parts:[{at:[-2.7,33.5,14.2,33.4],along:"u",rise:5.2},{at:[-.7,15.8,-5,17],along:"v",rise:4.2},{at:[-12,11,-20,-5],along:"u",rise:4,glass:1},{at:[-30,-10,-31,-18],along:"u",rise:3.4,glass:1}]},"Labonte's Smokehouse BBQ":{wall:"#7b3324",trim:"#2b211b",roof:"#4c4a48",pitch:.6,stone:1,bare:.25,front:1,doors:"#d9a441"},"Mountain House Lodge":{wall:"#80694c",trim:"#33291f",roof:"#48584f",doors:"#6d2f1c",stone:1,bare:.2,parts:[{at:[-33.9,33.9,-18.5,0],along:"u",rise:5},{at:[-6.3,6.3,-31.4,-5],along:"v",rise:3.8,glass:1},{at:[-17.5,-9.2,7,31.4],along:"v",rise:2.6}]},"Union Creek":{wall:"#8b7455",trim:"#3d3024",roof:"#56604f",pitch:.4,stone:1,cross:1,bare:.2,doors:"#6d2f1c",lower:1},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},Rr={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45},pp=[["#6b4a30","#33261b","#4e5a50"],["#8a6b48","#3b2c20","#5b5753"],["#59493a","#2c2520","#6a4433"],["#7d3f2b","#33241c","#4f4d4b"],["#6f7466","#38352c","#4d5358"],["#a08a68","#4a3827","#5b5f58"]].map(([i,t,e])=>({...Rr,wall:i,trim:t,roof:e,town:1,pitch:.7})),dy=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};function py(i){let t=0,e=1,n=0;i.forEach((d,f)=>{let v=i[(f+1)%i.length],m=Math.hypot(v[0]-d[0],v[1]-d[1]);m>t&&(t=m,e=(v[0]-d[0])/m,n=(v[1]-d[1])/m)});let s=i.map(d=>d[0]*e+d[1]*n),r=i.map(d=>-d[0]*n+d[1]*e),o=[Math.min(...s),Math.max(...s)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],c=a[1]-a[0],h=(o[0]+o[1])/2,u=(a[0]+a[1])/2,p=[h*e-u*n,h*n+u*e];return c>l&&([l,c]=[c,l],[e,n]=[-n,e]),{c:p,dx:e,dz:n,l,w:c}}var mp=(i,t)=>{let e=new vi;return e.moveTo(-i/2,0),e.lineTo(i/2,0),e.lineTo(0,t),e.closePath(),new xr(e)};function Zo(i,t,e,n,s={}){let r=[],o=xt(i.c[0],t,i.c[1],0,Math.atan2(-i.dz,i.dx)),a=(v,m,...g)=>r.push([v,m,o.clone().multiply(xt(...g))]),l=s.over??.9,c=i.w/2,h=Math.atan2(e,c),u=Math.hypot(c,e)+l,p=i.l+(s.end??1)*2,d=u/2,f=n.bare??.12;for(let v of[-1,1]){let m=(g,x,_,M,b=0)=>a(g,x,b,e-Math.sin(h)*_+Math.cos(h)*M,v*(Math.cos(h)*_+Math.sin(h)*M),v*h,0,0);m(Q(p,.16,u),n.roof,d,.08),m(Q(p+.1,.26,.14),n.trim,u,.02);for(let g of[-1,1])m(Q(.12,.34,u),n.trim,d,.02,g*p/2);if(n.seam){for(let g=-p/2+.3;g<p/2;g+=.55)m(Q(.05,.08,u),n.seam,d,.18,g);m(Q(p*.5,.12,u*.2),Cr,u*.88,.2,v*p*.16)}else if(s.metal){for(let g=-p/2+.5;g<p/2;g+=.62)m(Q(.05,.07,u),"#8f979d",d,.18,g);m(Q(p*.96,.16,u*.16),Cr,u*.09,.22),m(Q(p*.5,.13,u*.3),Cr,u*.82,.2,v*p*.18);for(let g=-p/2+4;g<p/2-3;g+=4.4)m(Q(1.5,.9,1.5),"#6f777d",u*.62,.35,g),m(Q(1.15,.1,1),Sc,u*.62,.83,g)}else if(m(Q(p*.98,.26,u*(1-f)),Cr,u*(1-f)/2,.26),f>.2)for(let g=0;g<3;g++)m(Q(p*.16,.2,u*f*.8),Cr,u*(1-f*.55),.24,(g-1+(v>0?.25:-.2))*p*.3)}for(let v of[-1,1]){let m=v*(i.l/2+.02),g=mp(i.w,e);a(g,n.wall,m,0,0,0,Math.PI/2,0);let x=Math.max(2,Math.floor(e/.42));for(let _=1;_<x;_++){let M=i.w*(1-_/x);a(Q(.05,.035,M),n.trim,m+v*.02,e*_/x,0)}if(s.glass||n.gableGlass){let _=i.w*.62,M=e*.72;a(mp(_,M),Sc,m+v*.07,e*.08,0,0,Math.PI/2,0);for(let b=-2;b<=2;b++){let S=b*_/5,y=M*(1-Math.abs(S)/(_/2));y>.2&&a(Q(.1,y,.1),n.trim,m+v*.1,e*.08+y/2,S)}a(Q(.1,.12,_),n.trim,m+v*.1,e*.08,0),a(Q(.1,.1,_*.55),n.trim,m+v*.1,e*.08+M*.45,0)}else e>1.7&&(a(Q(.08,.8,1.1),Sc,m+v*.05,e*.34,0),a(Q(.06,1,1.3),n.trim,m+v*.02,e*.34,0))}return r}function my(i,t,{at:[e,n,s,r],hi:o,rise:a,struts:l},c){let h=[],u={"+v":[i.dx,i.dz],"-v":[-i.dx,-i.dz],"+u":[i.dz,-i.dx],"-u":[-i.dz,i.dx]}[o],p=(e+n)/2,d=(s+r)/2,f=o[1]==="v",v=f?n-e:r-s,m=f?r-s:n-e,g=xt(i.c[0]+p*i.dx-d*i.dz,t,i.c[1]+p*i.dz+d*i.dx,0,Math.atan2(-u[1],u[0])),x=(E,A,...P)=>h.push([E,A,g.clone().multiply(xt(...P))]),_=Math.atan2(a,m),M=l?3:a>2?1.6:.5,b=.8,S=Math.hypot(m,a)+M+b,y=(E,A,P,N=0,I=0)=>{let F=(M-b)/2+N;x(E,A,I,a/2+Math.sin(_)*F+Math.cos(_)*P,Math.cos(_)*F-Math.sin(_)*P,-_)},w=c.rafter||c.trim;y(Q(v+1.6,.2,S),c.roof,.3),y(Q(v+1.4,.26,S-.5),Cr,.5,-.2),y(Q(v+1.7,.5,.16),c.trim,.22,S/2);for(let E of[-1,1])y(Q(.16,.5,S),c.trim,.22,0,E*(v/2+.8));if(x(Q(v,a,.16),c.wall,0,a/2,m/2),a>2){let E=Math.max(2,Math.round(v/3.2)),A=v/E;for(let P=0;P<E;P++){let N=-v/2+(P+.5)*A;x(Q(A-.7,a-.75,.1),Sc,N,a/2-.05,m/2+.1);for(let I of[-.5,0,.5])x(Q(.1,a-.75,.14),c.trim,N+I*(A-.7),a/2-.05,m/2+.14);for(let I of[.33,a/2,a-.43])x(Q(A-.6,.1,.14),c.trim,N,I,m/2+.14)}for(let P=0;P<=E;P++){let N=-v/2+P*A;if(y(Q(.2,.3,M+1.2),w,.02,S/2-(M+1.2)/2,N),l){let I=M-.7,F=a+I*Math.tan(_)-.1,O=F+2.4;x(Q(.26,Math.hypot(O,I),.26),c.trim,N,F-O/2,m/2+.1+I/2,Math.atan2(I,O))}}}for(let E of[-1,1]){let A=new vi;A.moveTo(-m/2,0),A.lineTo(m/2,0),A.lineTo(m/2,a),A.closePath(),x(new xr(A),c.wall,E*v/2,0,0,0,-Math.PI/2);for(let P=.4;P<a;P+=.42){let N=-m/2+m*P/a;x(Q(.05,.035,m/2-N),c.trim,E*(v/2+.02),P,(N+m/2)/2)}}return h}function gy(i,t,e,n,s){let r=t>0?1:-1;i.forEach((o,a)=>{let l=i[(a+1)%i.length],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<13)return;let h=(l[0]-o[0])/c,u=(l[1]-o[1])/c,p=u*r,d=-h*r,f=Math.max(1,Math.round(c/24)),v=Math.min(14,c/f*.62),m=8;for(let g=0;g<f;g++){let x=(g+.5)*c/f,_=o[0]+h*x,M=o[1]+u*x;dy(i,_-p*(m+1),M-d*(m+1))&&s.push(...Zo({c:[_-p*(m/2-.3),M-d*(m/2-.3)],dx:p,dz:d,l:m,w:v},e,v/2*.95,n,{over:.6,end:.5}))}})}var xy=(i,t,e,n)=>{if(e.hi)return my(i,t,e,n);let[s,r,o,a]=e.at,l=(s+r)/2,c=(o+a)/2,h=[i.c[0]+l*i.dx-c*i.dz,i.c[1]+l*i.dz+c*i.dx],u=e.along==="v";return Zo({c:h,dx:u?-i.dz:i.dx,dz:u?i.dx:i.dz,l:u?a-o:r-s,w:u?r-s:a-o},t,e.rise,n,{glass:e.glass,over:.8,end:.9})};function wc(i,t,e){let n=!vs[i]&&yn.village,s=vs[i]||(n?pp[Math.abs(Math.round(t[0][0]*7+t[0][1]*13))%pp.length]:Rr),r=py(t),o=[];if(s.parts){for(let c of s.parts)o.push(...xy(r,e,c,s));return{k:s,f:r,out:o,flat:!0}}if(s.aframe){let c=s.aframe,h=c.to[0]-c.from[0],u=c.to[1]-c.from[1],p=Math.hypot(h,u),d=h/p,f=u/p,v=p+c.back,m=(p-c.back)/2,g=[c.from[0]+d*m-f*-c.wide/2*1,c.from[1]+f*m+d*-c.wide/2*1];return o.push(...Zo({c:g,dx:d,dz:f,l:v,w:c.wide},e-.1,c.rise,s,{metal:1,glass:1,over:.5,end:.7})),{k:s,f:r,out:o,flat:!0}}if(!vs[i]){let c=0;if(t.forEach((h,u)=>{let p=t[(u+1)%t.length];c+=h[0]*p[1]-p[0]*h[1]}),Math.abs(c)/2<r.l*r.w*.8||r.w>22)return n&&gy(t,c,e,s,o),{k:s,f:r,out:o,flat:!0,plain:!0}}let a=r.w/2*s.pitch;o.push(...Zo(r,e,a,s));let l=xt(r.c[0],e,r.c[1],0,Math.atan2(-r.dz,r.dx));if(s.cross||s.middle||s.front){let c=s.front?r.l*.34:s.cross?r.l*.42:6.4,h=Math.min(a*.95,c/2*(s.front?.42:.8)),u={c:r.c,dx:-r.dz,dz:r.dx,l:r.w+1.6,w:c};o.push(...Zo(u,e,h,{...s,wall:s.middle||s.wall,bare:.1},{over:.6,end:.9}))}return{k:s,f:r,out:o,flat:!1,rise:a,R:l}}function Ln(i,t,e={}){return new xe({glslVersion:Ee,side:e.side??Di,uniforms:{...i,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${He}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Ye}${Bi} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var vy=(i,t)=>{let e=new Me(t).getRGB({},In),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new je(s,3)),i};function ze(i){let t=[],e=[],n=[],s=[];for(let[o,a,l]of i){o=o.clone(),l&&o.applyMatrix4(l),vy(o,a);let c=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.color.array);let h=o.attributes.position.count;if(o.index)for(let u of o.index.array)s.push(u+c);else for(let u=0;u<h;u++)s.push(u+c)}let r=new Ae;return r.setAttribute("position",new ee(t,3)),r.setAttribute("normal",new ee(e,3)),r.setAttribute("color",new ee(n,3)),r.setIndex(s),r}var xt=(i,t,e,n=0,s=0,r=0)=>new re().compose(new H(i,t,e),new De().setFromEuler(new cn(n,s,r)),new H(1,1,1)),Q=(i,t,e)=>new us(i,t,e),be=(i,t,e,n=10)=>new Ls(i,t,e,n);function gp(i,t,e,n={}){let r=new Set;for(let x of[...i.info.runs,...i.info.lifts])for(let _=1;_<x.line.length;_++){let M=x.line[_-1],b=x.line[_],S=Math.ceil(Math.hypot(b[0]-M[0],b[1]-M[1])/60)||1;for(let y=0;y<=S;y++){let w=(M[0]+(b[0]-M[0])*y/S)/60|0,E=(M[1]+(b[1]-M[1])*y/S)/60|0;for(let A=-1;A<=1;A++)for(let P=-1;P<=1;P++)r.add((w+A)*1e3+E+P)}}let o=[],a=[],l=(x,_,M,b)=>{o.push(...x,..._,...M);for(let S=0;S<3;S++)a.push(...b)},c=(x,_,M,b,S)=>{l(x,_,M,S),l(x,M,b,S)},h=[.45,.43,.41],u=[.16,.22,.28],p=x=>new Me(x).getRGB({},In),d=x=>{let _=p(x);return[_.r,_.g,_.b]},f=[];for(let x of i.info.buildings){if(n[x.name])continue;let _=x.p,M=_.length,b=x.y-3,S=x.y+x.h,y=0;for(let N=0;N<M;N++)y+=_[N][0]*_[(N+1)%M][1]-_[(N+1)%M][0]*_[N][1];let w=y<0?_:[..._].reverse(),E=vs[x.name]||_.some(N=>r.has((N[0]/60|0)*1e3+(N[1]/60|0))),A=E?wc(x.name,_,S):{k:Rr,out:[],plain:!0},P=d(A.k.wall);if(f.push(...A.out),A.plain){let N=w.reduce((z,q)=>z+q[0],0)/M,I=w.reduce((z,q)=>z+q[1],0)/M,F=w.map(z=>{let q=Math.hypot(z[0]-N,z[1]-I);return[z[0]+(z[0]-N)/q*.9,z[1]+(z[1]-I)/q*.9]}),O=[.95,.96,.98],k=Gn.triangulateShape(F.map(z=>new Lt(z[0],z[1])),[]);for(let z of k)l(...z.map(q=>[F[q][0],S+.5,F[q][1]]),O);F.forEach((z,q)=>{let T=F[(q+1)%M];c([z[0],S-.15,z[1]],[z[0],S+.5,z[1]],[T[0],S+.5,T[1]],[T[0],S-.15,T[1]],O)})}w.forEach((N,I)=>{let F=w[(I+1)%M],O=Math.hypot(F[0]-N[0],F[1]-N[1]),k=(F[0]-N[0])/O,z=(F[1]-N[1])/O,q=z*.16,T=-k*.16,L=A.k.town&&x.h>9?4.2:1.1,X=(J,ut,B=0)=>[N[0]+k*J+q*B,ut,N[1]+z*J+T*B];if(c(X(0,b),X(0,x.y+L),X(O,x.y+L),X(O,b),A.k.town?[.52,.46,.38]:h),c(X(0,x.y+L),X(0,S),X(O,S),X(O,x.y+L),P),A.k.town){let J=Math.atan2(-z,k);for(let ut=x.y+L;ut<S-1;ut+=3)f.push([Q(O,.24,.3),A.k.trim,xt((N[0]+F[0])/2,ut,(N[1]+F[1])/2,0,J)])}for(let J=x.y+1.5;J+1.5<S;J+=3)for(let ut=1.2;ut+1.6<O;ut+=2.8)for(let B of[-1,1]){let tt=[X(ut,J,B),X(ut,J+1.4,B),X(ut+1.7,J+1.4,B),X(ut+1.7,J,B)];c(...tt,u);let at=ut+.85,K=N[0]+k*at+q*B,ct=N[1]+z*at+T*B,mt=Math.atan2(-z,k);if(B>0&&E)for(let[zt,Et,wt,jt]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])f.push([Q(zt,Et,.14),A.k.trim,xt(K+k*wt,J+jt,ct+z*wt,0,mt)])}if(E&&f.push([Q(.22,S-x.y+.4,.22),A.k.trim,xt(N[0],(S+x.y)/2,N[1])]),A.k.middle&&O>15){let J=O/2,ut=Math.atan2(-z,k),B=(tt,at)=>xt(N[0]+k*J+z*.06*tt,at,N[1]+z*J-k*.06*tt,0,ut);for(let tt of[-1,1]){f.push([Q(6.2,S-x.y,.3),A.k.middle,B(tt*3,(S+x.y)/2)],[Q(4.4,S-x.y-2.2,.36),"#22384a",B(tt*3.4,(S+x.y)/2+.6)]);for(let at of[-1.5,0,1.5])f.push([Q(.16,S-x.y-2.2,.46),A.k.trim,B(tt*3.4,(S+x.y)/2+.6).multiply(xt(at,0,0))])}}if(A.k.porch&&O>14){let J=O/2,ut=Math.atan2(-z,k),B=(tt,at,K)=>xt(N[0]+k*(J+tt)-z*-at,K,N[1]+z*(J+tt)+k*-at,0,ut);for(let tt of[-1,1]){for(let at of[-5,-1.7,1.7,5])f.push([Q(.34,3.1,.34),A.k.porch,B(at,tt*2.2,x.y+1.55)]);f.push([Q(11,.3,2.6),A.k.porch,B(0,tt*1.1,x.y+3.2)],[Q(11.4,.22,2.9),"#f3f6fb",B(0,tt*1.15,x.y+3.46)],[Q(10.6,.12,.12),A.k.porch,B(0,tt*2.2,x.y+1.05)])}}})}let v=new Ae;v.setAttribute("position",new ee(o,3)),v.setAttribute("color",new ee(a,3)),v.computeVertexNormals();let m=new $e;if(m.add(new he(v,Ln(t,e,{side:me}))),m.children[0].frustumCulled=!1,f.length){let x=new he(ze(f),Ln(t,e,{side:me}));x.frustumCulled=!1,m.add(x)}let g=[];for(let x of i.jumps)for(let _ of[-1,1])for(let[M,b]of[[0,"#e8581c"],[-x.up,"#1c62e8"]]){let S=x.x+x.dx*M-x.dz*_*(x.w+1.2),y=x.z+x.dz*M+x.dx*_*(x.w+1.2);g.push([be(.035,.035,2,6),b,xt(S,i.y(S,y)+.8,y)])}if(g.length){let x=new he(ze(g),Ln(t,e));x.frustumCulled=!1,m.add(x)}return m}var Si=.54,Ir=3.12,Dr=3.55,Qe=2.9,si=3.72,Pr=(i,t,e)=>new H(i,t,e),$o=(i,t,e=14,n=7)=>new Po(new pr(i.map(s=>Pr(...s)),!1,"catmullrom",.35),e,t,n),Lr=(i,t,e,n=.03)=>{let s=new vi,r=i/2-n,o=t/2-n;s.moveTo(-r,-o-n),s.lineTo(r,-o-n),s.quadraticCurveTo(r+n,-o-n,r+n,-o),s.lineTo(r+n,o),s.quadraticCurveTo(r+n,o+n,r,o+n),s.lineTo(-r,o+n),s.quadraticCurveTo(-r-n,o+n,-r-n,o),s.lineTo(-r-n,-o),s.quadraticCurveTo(-r-n,-o-n,-r,-o-n);let a=new gr(s,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-n)/2),a},Xe="#a3abb0",Vi="#2a2e32",Nr="#23272c",Pu="#e2b117";function yy(i,t){let e=i*Si,n=e/2+.05,s=-Ir,r=[];if(r.push([Q(.13,.15,t?.62:.34),Vi,xt(0,-.02,0)],[be(.05,.05,.3,8),Xe,xt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([be(.07,.07,.05,10),"#111",xt(.12,.06,o,0,0,Math.PI/2)]);r.push([$o([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),Xe]),r.push([$o([[-n,s+.02,-.12],[-n,s+.05,.2],[-n,s+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,s+.55,.28],[n,s+.05,.2],[n,s+.02,-.12]],.032,60,7),Xe]),r.push([Q(e+.1,.05,.05),Xe,xt(0,s-.1,.12)],[Q(e+.1,.05,.05),Xe,xt(0,s-.1,-.22)],[Q(e+.06,.05,.04),Xe,xt(0,s+.62,.32)]);for(let o=0;o<i;o++){let a=(o-(i-1)/2)*Si;r.push([Lr(Si-.05,.09,.46),Nr,xt(a,s-.045,-.1,.05)],[Lr(Si-.05,.56,.08),Nr,xt(a,s+.34,.27,-.16)],[Lr(Si-.16,.1,.02,.02),i===6?"#b3261e":"#3b4249",xt(a,s+.53,.245,-.16)])}return ze(r)}var _y=i=>{let t=i*Si,e=-Ir;return ze([[Q(.07,1.8,.07),Xe,xt(.12,-.9,.1)],[Q(t+.1,.05,.05),Xe,xt(0,-1.82,.25)],...[-1,1].map(n=>[Q(.05,1.35,.05),Xe,xt(n*(t/2+.05),e+.66,.25)]),[Q(t,.09,.46),Nr,xt(0,e-.04,-.1)],[Q(t,.56,.08),Nr,xt(0,e+.34,.27,-.16)]])},Nu={w:4*Si+.22,z0:-1.86,z1:.52,y0:-3.66,y1:-1.46},Jo="#1f4a78";function xp(i){let{w:t,z0:e,z1:n,y0:s,y1:r}=Nu,o=n-e,a=(e+n)/2,l=t/2,c=s+.84,h=[[$o([[.12,-.06,0],[.3,-.22,0],[.33,-.7,-.1],[.2,-1.1,a*.7],[0,r+.05,a]],.05,18,8),Xe],[Q(.13,.15,.62),Vi,xt(0,-.02,0)]];if(h.push([Lr(t+.06,.2,o+.06,.09),"#dfe5e9",xt(0,r+.04,a)],[Q(t,.1,o),Vi,xt(0,s+.05,a)]),i)return h.push([Q(t,c-s,o),Jo,xt(0,(s+c)/2,a)],[Q(t-.05,r-c,o-.05),"#16222c",xt(0,(r+c)/2,a)]),ze(h);let u=(s+c)/2,p=c-s;for(let f of[e,n])h.push([Q(t,p,.05),Jo,xt(0,u,f)],[Q(t,.05,.07),Xe,xt(0,c,f)]);h.push([Q(.05,p,o),Jo,xt(-l,u,a)],[Q(.07,.05,o),Xe,xt(-l,c,a)]);let d=(o-Bs)/2;for(let f of[-1,1]){let v=a+f*(Bs+d)/2;h.push([Q(.05,p,d),Jo,xt(l,u,v)],[Q(.07,.05,d),Xe,xt(l,c,v)],[Q(.07,r-s,.07),Xe,xt(l,(s+r)/2,a+f*Bs/2)]);for(let m of[-l,l])h.push([Q(.08,r-s,.08),Xe,xt(m,(s+r)/2,a+f*o/2)])}for(let[f,v]of[[-.1,1],[a*2+.1,-1]])h.push([Q(t-.12,.09,.46),Nr,xt(0,-Ir-.045,f)],[Q(t-.12,.5,.07),Nr,xt(0,-Ir+.3,f+v*.36,v*-.12)],[Q(t-.12,.4,.05),"#59636b",xt(0,-Ir-.28,f+v*.16)]);for(let f of[s+.25,c+.1])h.push([Q(.16,.05,.62),Vi,xt(-l-.1,f,a)]);for(let[f,v]of["#d9431e","#2a75c9","#f1b62c","#3aa06b"].entries())h.push([Q(.03,1.75,.09),v,xt(-l-.12,s+1.05,a-.24+f*.16)]);return ze(h)}var Bs=.92,My=()=>{let{w:i,z0:t,z1:e,y0:n,y1:s}=Nu,r=(t+e)/2,o=i/2+.05;return ze([[Q(.04,.82,Bs),Jo,xt(o,n+.42,r)],[Q(.05,.06,Bs),Xe,xt(o,s-.05,r)],...[-1,1].map(a=>[Q(.05,s-n-.06,.06),Xe,xt(o,(n+s)/2,r+a*(Bs/2-.03))])])},by=()=>{let{w:i,z0:t,z1:e,y0:n,y1:s}=Nu,r=n+.84,o=s-r,a=(r+s)/2,l=(t+e)/2;return ze([[Q(i,o,.01),"#fff",xt(0,a,t)],[Q(i,o,.01),"#fff",xt(0,a,e)],[Q(.01,o,e-t),"#fff",xt(-i/2,a,l)],[Q(.01,o,e-t),"#fff",xt(i/2,a,l)]])},vp=i=>i.kind==="gondola"?"g":[2,4,6].includes(i.seats)?i.seats:4;function Sy(i){let t=i*Si,e=t/2-.02,n=[[$o([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),Vi]];for(let s=0;s<i;s+=2){let r=(s-(i-1)/2)*Si+Si/2,o=i===2?0:r;n.push([$o([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),Vi],[be(.02,.02,i===2?.8:.86,6),Vi,xt(o,-1,-.6,0,0,Math.PI/2)])}return ze(n)}function yp(i){let t=[[Q(Qe*2+.5,.34,.36),Xe,xt(0,-.86,0)]];if(i){for(let e of[-1,1])t.push([Q(.16,.5,3.2),Vi,xt(e*(Qe-.1),-.45,0)]);return ze(t)}for(let e of[-1,1]){let n=e*Qe;t.push([Q(.1,.16,3),"#7d868c",xt(n-e*.13,-.52,0)],[Q(.12,.42,.5),Xe,xt(n-e*.13,-.7,0)]);for(let s of[-1,1])t.push([Q(.08,.12,1.25),"#6b747a",xt(n-e*.11,-.36,s*.82)]);for(let s=0;s<6;s++){let r=(s-2.5)*.53;t.push([be(.215,.215,.07,18),"#17191b",xt(n,-.24,r,0,0,Math.PI/2)],[be(.15,.15,.09,12),"#9aa3a9",xt(n,-.24,r,0,0,Math.PI/2)])}t.push([Q(.42,.03,3.6),"#868f95",xt(n-e*.52,-.92,0)]);for(let s of[-.45,0])t.push([Q(.03,.03,3.6),Pu,xt(n-e*.73,s,0)]);for(let s of[-1.78,0,1.78])t.push([Q(.03,.95,.03),Pu,xt(n-e*.73,-.45,s)]);t.push([Q(.11,1.75,.11),Xe,xt(n-e*.95,0,0)],[Q(.12,.1,.12),Pu,xt(n-e*.3,.86,0)])}return t.push([Q(Qe*2+.6,.13,.13),Xe,xt(0,.88,0)],[be(.05,.05,.5,8),Vi,xt(0,1.1,0)]),ze(t)}var wy=ze([[new Ls(.27,.43,1,18,1,!0),Xe,xt(0,.5,0)]]),Ty=(()=>{let i=[];for(let t of[-.2,.2])i.push([Q(.035,1,.035),"#79828a",xt(t,.5,.62)]);for(let t=0;t<4;t++)i.push([Q(.4,.025,.025),"#79828a",xt(0,(t+.5)/4,.62)]);return i.push([Q(.03,.03,.32),"#79828a",xt(0,.5,.46)]),ze(i)})();function Ay(i,t,e,n){let s=new vi;s.moveTo(-t/2,0),s.lineTo(t/2,0),s.lineTo(t/2+.16,e*.45),s.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),s.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),s.lineTo(-t/2-.16,e*.45),s.lineTo(-t/2,0);let r=new gr(s,{depth:i-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(i-1.2)/2),r}var Lu=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Tc=class{constructor(t,e,n){this.group=new $e,this.lifts=[];let s=Ln(e,n,{gloss:.35}),r=Ln(e,n,{gloss:.7,side:me}),o=Ln(e,n,{gloss:2.4,side:me}),a=[],l=[],c=[],h=[],u=[];this.world=t,this.booths=[],this.lines=[];for(let x of t.info.lifts){let _=x.line;!x.oneway&&t.base(..._[0])>t.base(..._.at(-1))&&(_=[..._].reverse());let M=bi(_);if(M<60)continue;let b=_[0],S=_.at(-1),y=Math.hypot(S[0]-b[0],S[1]-b[1]),w=(S[0]-b[0])/y,E=(S[1]-b[1])/y,A=Math.atan2(-w,-E),P=!!x.fast,N=P?5:2.4,I=t.info.pylons.map(T=>{let L=(T[0]-b[0])*w+(T[1]-b[1])*E;return Math.abs((T[0]-b[0])*-E+(T[1]-b[1])*w)<9&&L>12&&L<M-12?L:-1}).filter(T=>T>0).sort((T,L)=>T-L);if(I=I.filter((T,L)=>!L||T-I[L-1]>8),I.length<2){let T=Math.round(M/85);I=Array.from({length:T-1},(L,X)=>(X+1)*M/T)}let F=T=>{let L=-1e9;for(let X of[-1,1])for(let J of[-4,0,4])L=Math.max(L,t.base(T[0]-E*X*Qe+w*J,T[1]+w*X*Qe+E*J));return L},O=[{s:0,y:F(b)+si},...I.map(T=>{let L=Ke(_,T);return{s:T,y:t.base(...L)+9.6,p:L,tower:!0}}),{s:M,y:F(S)+si}],k={...x,line:_,len:M,dx:w,dz:E,yaw:A,pts:O,gap:Qe,v:N,fast:P,arc:Math.PI*Qe,rate:1,phase:0};k.total=2*(M+k.arc),this.lifts.push(k);for(let T=0;T<60;T++){let L=0;for(let X=5;X<M-5;X+=4)for(let J of[-1,1]){let ut=this.at(k,X,J),B=t.y(ut[0],ut[2])+si+Math.min(2.2,Math.min(X,M-X)*.06)-ut[1];if(B<=.01)continue;L++;let tt=1;for(;tt<O.length-1&&O[tt].s<X;)tt++;((X-O[tt-1].s)/(O[tt].s-O[tt-1].s)>.5||tt===1)&&tt<O.length-1?O[tt].y+=B*.6:tt>1&&(O[tt-1].y+=B*.6)}if(!L)break}let z=T=>{if(!P)return N;let L=(T+k.arc/2)%(k.total/2),X=Math.abs(L>k.total/4?L-k.total/2:L)-k.arc/2;return .95+(N-.95)*Lu((X-3)/11)};k.T=[0];for(let T=0;T<k.total;T+=.5)k.T.push(k.T.at(-1)+.5/z(T+.25));k.time=k.T.at(-1),k.n=Math.round(k.time/(x.kind==="gondola"?12:{6:8.5,4:7.5,2:6.2}[x.seats]||7)),k.gapT=k.time/k.n,k.booth=[],O.forEach((T,L)=>{if(T.tower){let X=t.base(...T.p)-1.2;h.push({x:T.p[0],z:T.p[1],y:T.y,g:X,yaw:A}),c.push([String(L),T.p[0]-w*.46,Math.min(T.y-2,X+5.2),T.p[1]-E*.46,A,.62])}}),[[b,O[0].y,1],[S,O.at(-1).y,-1]].forEach(([T,L,X])=>{let J=L-si,ut=xt(T[0],L,T[1],0,A),B=(wt,jt,...Z)=>a.push([wt,jt,ut.clone().multiply(xt(...Z))]),tt=-X;if(P){l.push(["shell",ut.clone().multiply(xt(0,-.32,tt*3.4))]),B(Q(1.3,si+4,1.6),"#b9c0c4",0,-si/2-2,tt*-.6),B(Q(.8,si+4,1.1),"#b9c0c4",0,-si/2-2,tt*6.6),B(Q(5,.25,14.4),"#50585e",0,-.3,tt*3.4);for(let wt of[-1,1]){B(Q(.12,.14,13.4),"#7f888e",wt*Qe,.22,tt*3.4);for(let jt=0;jt<16;jt++)B(be(.16,.16,.1,10),"#16181a",wt*Qe,.42,tt*(3.4+(jt-7.5)*.8),0,0,Math.PI/2)}B(be(2.7,2.7,.16,36),"#6b7379",0,.1,-tt*.2)}else{B(be(Qe,Qe,.1,40),"#8b9399",0,0,0),B(new Io(Qe-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let wt=0;wt<6;wt++)B(Q(Qe*1.9,.16,.14),"#666f75",0,.1,0,0,wt*Math.PI/6);B(be(.34,.34,.7,14),Vi,0,.1,0),B(be(.36,.5,si+4,18),Xe,0,-si/2-2.1,0),B(Q(.5,.42,5.6),Xe,0,.72,tt*1.9),B(Q(.6,si+5,.6),Xe,0,-si/2-1.6,tt*4.4);for(let wt of[-1.5,1.5])B(Q(.1,2.5,.1),Xe,wt,1.9,-tt*.13);B(Q(3.1,.1,.1),Xe,0,.72,-tt*.13),B(Q(3.62,.74,.05),"#3a4046",0,2.75,-tt*.165),X>0&&(B(Lr(1.7,1.25,3,.18),"#2f5d8c",0,1.55,tt*1.3),B(Q(1.74,.14,3.04),"#e8ecef",0,1.25,tt*1.3))}let at=Qe+3.1,K=tt*1.5,ct=T[0]-E*at+-w*K,mt=T[1]+w*at-E*K,zt=Math.max(t.base(ct,mt),J-.6)-L,Et=(wt,jt,Z,it,dt,...yt)=>B(wt,jt,at+Z,zt+it,K+dt,...yt);this.booths.push([ct,mt]),k.booth.push([ct,mt]),Et(Q(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[wt,jt]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])Et(Q(.14,1.4,.14),"#4d3826",wt,1.65,jt);if(Et(Q(3.1,.14,3.5),"#3b2c20",0,2.38,0),Et(Lr(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",Q(2.16,1.3,2.56),ut.clone().multiply(xt(at,zt+1.62,K))]),Et(Q(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),Et(Q(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),Et(be(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([x.name,T[0]+w*tt*(P?-4.36:-.2)*-1*(X>0,1),L+(P?.95:2.75),T[1]+E*tt*(P?-4.36:-.2)*-1,X>0?A+Math.PI:A,3.6,1]),X>0){let wt=Math.min(4,Math.max(2,x.seats/2+1)),jt=-si+.1;for(let Z=0;Z<=wt;Z++)for(let it=0;it<5;it++){let dt=Qe+(Z-wt/2)*1.35,yt=3.5+it*2.4,_t=T[0]-E*dt-w*yt,Yt=T[1]+w*dt-E*yt,Wt=t.y(_t,Yt)-L;if(!this.blocked(ct,mt,_t,Yt)&&(B(be(.028,.028,1.3,7),"#e8641c",dt,Wt+.5,yt),it)){let ae=T[0]-E*dt-w*(yt-2.4),_e=T[1]+w*dt-E*(yt-2.4),ve=t.y(ae,_e)-L,W=Math.hypot(2.4,Wt-ve);B(Q(.022,.022,W),"#1c3f8f",dt,(Wt+ve)/2+1,yt-1.2,Math.atan2(-(Wt-ve),2.4))}}for(let Z=0;Z<wt;Z++)for(let it=0;it<4;it++){let dt=Qe+(Z+.5-wt/2)*1.35,yt=4.2+it*2+(Z*7+it*3)%5*.1;this.lines.push([T[0]-E*dt-w*yt,T[1]+w*dt-E*yt,A+((Z*5+it*3)%7-3)*.07,k])}B(Q(2.6,.05,.16),"#c81e1e",Qe,jt-.02,1.4)}});let q=[];for(let T=0;T<k.total;){let L=this.loop(k,T);q.push([L[0],L[1]+0,L[2]]),T+=T>M&&T<M+k.arc||T>2*M+k.arc?.6:5}u.push(q)}let p=(x,_,M=!0)=>{let b=new he(x,_);return b.frustumCulled=!1,this.group.add(b),M&&this.solid.push(b),b};this.solid=[],p(ze(a),s);let d=Ay(15.4,6.5,2.35,.85),f=[],v=[];for(let x of l)if(x[0]==="glass")v.push([x[1],"#1d2a33",x[2]]);else{let _=x[1];f.push([d,"#dfe5e9",_]);for(let M of[-1,1])v.push([Q(.05,.72,12.6),"#101820",_.clone().multiply(xt(M*3.4,1.12,0))]),f.push([Q(.06,.16,13.2),"#b3261e",_.clone().multiply(xt(M*3.36,.42,0,0,0,M*-.1))]);for(let M of[-1,1])v.push([Q(4.6,.85,.05),"#101820",_.clone().multiply(xt(0,1.2,M*7.7))])}p(ze(f),r),p(ze(v),o);let m=(x,_,M=!0)=>{let b=new Ni(x,s,_);return b.frustumCulled=!1,b.count=0,this.group.add(b),M&&this.solid.push(b),b};this.towers=h,this.tube=m(wy,h.length),this.heads=m(yp(!1),24),this.ladders=m(Ty,24),this.headF=m(yp(!0),h.length,!1),this.kinds={};let g=new Set(this.lifts.map(vp));for(let x of[2,4,6])this.kinds[x]={near:m(yy(x,x===6),14),far:m(_y(x),320,!1),bar:m(Sy(x),14)};if(g.has("g")){this.kinds.g={near:m(xp(!1),14),far:m(xp(!0),320),bar:m(My(),14)};let x=new xe({glslVersion:Ee,side:me,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP; void main(){ vec4 p = modelMatrix*instanceMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Ye} in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(SKYC*.22,vP)),.26); }`}),_=this.kinds.g.glass=new Ni(by(),x,14);_.frustumCulled=!1,_.count=0,_.renderOrder=3,this.group.add(_)}this.ribbon=Du(u,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(Vs(c,e,n)),this.cx=this.cz=1e9,this.m=new re,this.riders=null}blocked(t,e,n,s){return Math.hypot(t-n,e-s)<1.9}at(t,e,n){let s=1;for(;s<t.pts.length-1&&t.pts[s].s<e;)s++;let r=t.pts[s-1],o=t.pts[s],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,c=Ke(t.line,e);return[c[0]-t.dz*n*Qe,l,c[1]+t.dx*n*Qe]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let s=n?(e-t.len)/Qe:(e-2*t.len-t.arc)/Qe,r=n?t.line.at(-1):t.line[0],o=(n?t.pts.at(-1):t.pts[0]).y,a=n?1:-1,l=a*Qe*Math.cos(s),c=a*Qe*Math.sin(s);return[r[0]-t.dz*l+t.dx*c,o,r[1]+t.dx*l+t.dz*c,t.yaw+s+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,s=t.T.length-1;for(;s-n>1;){let r=n+s>>1;t.T[r]<=e?n=r:s=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[s]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}bring(t,e,n){let s=Math.min(t.T.length-2,Math.max(0,n/.5)),r=s|0,o=t.T[r]+(t.T[r+1]-t.T[r])*(s-r)-e*t.gapT;t.phase=(o%t.time+t.time)%t.time}pickChair(t,e){let n=0,s=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<s&&(s=a,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*Si}taken(t,e,n){if(t.kind==="gondola"||this.held&&this.held.has(this.lifts.indexOf(t)+":"+e+":"+n))return!1;let s=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return s=(s^s>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&s<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new cn(0,0,0,"YXZ"),s=new De,r=Pr(0,0,0),o=Pr(1,1,1),a=this.m,l=new re,c={2:[0,0],4:[0,0],6:[0,0],g:[0,0]},h=this.riders;h&&h.begin();for(let u of this.lifts){let p=vp(u),d=this.kinds[p],f=c[p];for(let v=0;v<u.n;v++){let m=this.chairU(u,v),g=this.loop(u,m),x=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(x>1500)continue;let _=e&&e.L===u&&e.i===v,M=_?0:Math.sin(u.phase*1.3+v*2.1)*.018;if(s.setFromEuler(n.set(M,- -g[3],0)),a.compose(r.set(g[0],g[1],g[2]),s,o),x<42&&f[0]<14){d.near.setMatrixAt(f[0],a);let b=m<u.len,S=b?1-Lu((m-14)/8)+Lu((m-u.len+26)/8):1;d.glass&&d.glass.setMatrixAt(f[0],a),d.bar.setMatrixAt(f[0]++,l.copy(a).multiply(d.glass?xt(0,0,S*Bs*.9):xt(0,-Ir+.64,.22,S*1.75)))}else f[1]<320&&d.far.setMatrixAt(f[1]++,a);if(h&&x<420&&m>1.5&&m<u.len-2)for(let b=0;b<u.seats;b++)this.taken(u,v,b)&&!(_&&b===e.k)&&h.add(l.copy(a).multiply(xt(this.seat(u,v,b),-Dr,0)),v*7+b*3+u.seats,x)}}for(let u in this.kinds){let p=this.kinds[u],d=[p.near,p.bar,p.far];p.glass&&(p.glass.count=c[u][0],d.push(p.glass)),p.near.count=p.bar.count=c[u][0],p.far.count=c[u][1];for(let f of d)f.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let u=0,p=0,d=0;for(let f of this.towers){let v=f.y-.7-f.g,m=Math.hypot(f.x-t.x,f.z-t.z);s.setFromEuler(n.set(0,f.yaw,0)),this.tube.setMatrixAt(d++,a.compose(r.set(f.x,f.g,f.z),s,Pr(1,v,1))),m<170&&u<24?(this.ladders.setMatrixAt(u,a),this.heads.setMatrixAt(u++,a.compose(r.set(f.x,f.y,f.z),s,o))):this.headF.setMatrixAt(p++,a.compose(r.set(f.x,f.y,f.z),s,o))}this.tube.count=d,this.heads.count=this.ladders.count=u,this.headF.count=p;for(let f of[this.tube,this.heads,this.ladders,this.headF])f.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(s=>Math.hypot(s.line[0][0]-t,s.line[0][1]-e)<n)}hit(t,e,n=.3){for(let s of this.towers){let r=Math.hypot(t-s.x,e-s.z);if(r<.43+n)return[s.x,s.z,.43+n,r]}for(let s of this.lifts)for(let r of[0,1]){let o=r?s.line.at(-1):s.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+n)return[o[0],o[1],.75+n,a];let l=s.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function Du(i,t,e,n,s=0){let r=[],o=[],a=[],l=[];for(let p of i)for(let d=0;d<p.length;d++){let f=p[Math.max(0,d-1)],v=p[Math.min(p.length-1,d+1)],m=Pr(v[0]-f[0],v[1]-f[1],v[2]-f[2]).normalize(),g=r.length/3;for(let x of[-1,1])r.push(...p[d]),o.push(m.x,m.y,m.z),a.push(x);d&&l.push(g-2,g-1,g,g-1,g+1,g)}let c=new Ae,h=(p,d)=>new ee(p,d);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(o,3)),c.setAttribute("aS",h(a,1)),c.setIndex(l);let u=new he(c,new xe({glslVersion:Ee,side:me,uniforms:{...t,uR:{value:e},uCol:{value:Pr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ye} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${s.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return u.frustumCulled=!1,u.renderOrder=2,u}function Vs(i,t,e,n={}){let s=[...new Set(i.map(b=>b[0]))],r=b=>b.length>3,o=document.createElement("canvas"),a=128,l=[],c=0;for(let b of s)l.push([b,c]),c+=a;let h=Math.ceil(c/2048),u=640;o.width=u*h,o.height=Math.min(2048,c||1);let p=o.getContext("2d"),d={};p.textAlign="center",p.textBaseline="middle";for(let[b,S]of l){let y=Math.floor(S/2048)*u,w=S%2048,E=n[b]||{},A=E.w||(r(b)?u:128);p.fillStyle=E.bg||(r(b)?"#163a5c":"#f4f4f0"),p.fillRect(y,w,A,a),p.strokeStyle=E.fg||(r(b)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(y+7,w+7,A-14,a-14),p.fillStyle=E.fg||(r(b)?"#fff":"#111");let P=b.split("|");P.forEach((N,I)=>{let F=E.f||(r(b)?P.length>1?50:66:84);do p.font=`800 ${F}px system-ui,sans-serif`;while(p.measureText(N).width>A-44&&(F-=3)>14);p.fillText(N,y+A/2,w+a*(I+.5)/P.length*(P.length>1?.84:1)+(P.length>1?a*.08:4))}),d[b]=[y/o.width,w/o.height,A/o.width,a/o.height,A/a]}let f=[],v=[],m=[],g=[];for(let[b,S,y,w,E,A]of i){let[P,N,I,F,O]=d[b],k=A/O,z=Math.cos(E),q=Math.sin(E),T=f.length/3;for(let[L,X]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])f.push(S+z*L*A,y+X*k,w-q*L*A),m.push(q,0,z),v.push(P+I*(L+.5),N+F*(.5-X));g.push(T,T+1,T+2,T,T+2,T+3)}let x=new Ps(o);x.flipY=!1,x.anisotropy=8,x.generateMipmaps=!0,x.minFilter=Wn;let _=new Ae;_.setAttribute("position",new ee(f,3)),_.setAttribute("normal",new ee(m,3)),_.setAttribute("uv",new ee(v,2)),_.setIndex(g);let M=new he(_,new xe({glslVersion:Ee,side:me,uniforms:{...t,tLight:e,tS:{value:x}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return M.frustumCulled=!1,M}var Ey="#2a63d8",_p=["#e8731a","#f2c21b","#d9342b","#2f9e5b"],Cy="#2b3036";function Ry(i,t,e,n){let s=(h,u,p=0)=>new H(i.x+i.dx*h-i.dz*p,u,i.z+i.dz*h+i.dx*p),r=h=>xs(i,h)[0],o=_p[t%_p.length],a=i.k.bend.map(([h])=>h*i.len),l=(h,u,p,d,f,v=0)=>{let m=s(...h),g=s(...u),x=m.clone().sub(g),_=x.length();x.normalize();let M=new H(-i.dz,0,i.dx),b=new H().crossVectors(x,M).normalize(),S=new re().makeBasis(M,b,x).setPosition(m.add(g).multiplyScalar(.5).addScaledVector(b,v));return y=>n.push([y||Q(p,d,_+.02),f,S])};for(let h=1;h<a.length;h++){let u=[a[h-1],r(a[h-1])],p=[a[h],r(a[h])],d=Math.hypot(p[0]-u[0],p[1]-u[1]);if(i.kind==="box"){l(u,p,.5,.05,"#eef2f5",-.025)(),l(u,p,.54,.16,o,-.13)();for(let f of[-.26,.26])l([...u,f],[...p,f],.035,.05,"#9aa4ac",-.02)()}else l(u,p,0,0,o,-.06)(be(.06,.06,d+.04,12).rotateX(Math.PI/2))}for(let h of[0,i.len]){let u=h?.28:-.28;i.kind!=="box"&&l([h,r(h)],[h+u,r(h)-.42],0,0,o,-.05)(be(.055,.055,.55,10).rotateX(Math.PI/2))}let c=Math.round(i.len/2.4);for(let h=0;h<=c;h++){let u=.35+(i.len-.7)*h/c,p=r(u)-.08,d=e.y(i.x+i.dx*u,i.z+i.dz*u)-.5;for(let f of i.kind==="box"?[-.2,.2]:[0]){let v=s(u,(p+d)/2,f);n.push([be(.035,.035,p-d,8),Cy,xt(v.x,v.y,v.z)])}}}function Mp(i,t,e){let n=new $e,s=[],r=[],o={},a=d=>Math.atan2(-d[0],-d[1]);for(let d of i.parks){let[f,v]=d.posts,m=[(f[0]+v[0])/2,(f[1]+v[1])/2],g=a(d.dir),x=Math.max(i.y(...f),i.y(...v))+4.6,_=`${d.name.toUpperCase()}|TERRAIN PARK`;o[_]={bg:"#e0471c",fg:"#fff"};for(let[b,S]of[f,v]){let y=i.y(b,S),w=x-y+.9;s.push([be(.16,.19,w,12),"#20262d",xt(b,y+w/2-.5,S)])}let M=Math.hypot(f[0]-v[0],f[1]-v[1]);for(let b of[-.85,.85])s.push([Q(M,.12,.12),"#20262d",xt(m[0],x-.6+b,m[1],0,g)]);for(let b of[0,Math.PI])r.push([_,m[0]+Math.sin(g+b)*.07,x-.6,m[1]+Math.cos(g+b)*.07,g+b,7.6]);for(let b of d.lines){let S=b.jumps[0],y=Iu[b.size],w=[S.dx,S.dz],E=`${y.name.toUpperCase()}|JUMPS`,A=S.x-S.dx*(S.up+9)-S.dz*(S.w+2.2),P=S.z-S.dz*(S.up+9)+S.dx*(S.w+2.2),N=i.y(A,P);o[E]={bg:y.bg,fg:"#fff"},s.push([be(.05,.05,2.6,8),"#20262d",xt(A,N+1,P)]);for(let I of[0,Math.PI])r.push([E,A+Math.sin(a(w)+I)*.07,N+2.1,P+Math.cos(a(w)+I)*.07,a(w)+I,2.3])}d.rails?.all.forEach((b,S)=>{if(Ry(b,S,i,s),S)return;let y=b.x-b.dx*7-b.dz*2.6,w=b.z-b.dz*7+b.dx*2.6,E=i.y(y,w),A="RAILS|& BOXES",P=a([b.dx,b.dz]);o[A]={bg:"#7a3cc2",fg:"#fff"},s.push([be(.05,.05,2.6,8),"#20262d",xt(y,E+1,w)]);for(let N of[0,Math.PI])r.push([A,y+Math.sin(P+N)*.07,E+2.1,w+Math.cos(P+N)*.07,P+N,2.3])})}if(s.length){let d=new he(ze(s),Ln(t,e));d.frustumCulled=!1,n.add(d),n.solid=[d],n.add(Vs(r,t,e,o))}let l=[],c=[],h=new Me(Ey),u=(d,f,v)=>{let m=d.x+d.dx*f-d.dz*v,g=d.z+d.dz*f+d.dx*v;return[m,i.y(m,g)+.045,g]},p=(d,f,v,m,g,x,_)=>{for(let M=0;M<x;M++)for(let b=0;b<_;b++){let S=E=>f+(v-f)*E/x,y=E=>m+(g-m)*E/_,w=[u(d,S(M),y(b)),u(d,S(M+1),y(b)),u(d,S(M+1),y(b+1)),u(d,S(M),y(b+1))];for(let E of[0,1,2,0,2,3])l.push(...w[E]),c.push(h.r,h.g,h.b)}};for(let d of i.jumps)if(d.park){p(d,-.38,-.04,-d.w+.1,d.w-.1,1,10);for(let f of[-1,1])p(d,-d.up*.8,-.38,f*(d.w-.1),f*(d.w-.32),8,1)}if(l.length){let d=new Ae;d.setAttribute("position",new ee(l,3)),d.setAttribute("color",new ee(c,3)),d.computeVertexNormals();let f=new he(d,Ln(t,e,{side:me,gloss:0}));f.frustumCulled=!1,n.add(f)}return n}var Gi=9.81,bp=78,Sp=.86,Fr=1/120,Uu=.98,wp=.5,Tp=1.16,Xn=(i,t,e)=>Math.min(e,Math.max(t,i)),ys=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ko=i=>(i=Xn(i,0,1),i*i*(3-2*i)),Ap=.95,Iy={},Ur=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:Uu,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1,rail:null,square:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.rail&&Au(this),this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let s=!0;for(let r=1.5;r<14&&s;r+=1.5){let o=this.x+Math.sin(e+n)*r,a=this.z-Math.cos(e+n)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(s=!1)})}if(s)return ys(e+n)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),n=this.w;if(this.away=0,e<3||this.air)return t;let s=Math.atan2(this.vx,-this.vz),r=Xn(e*1.7,9,30),o=t*.5,a=c=>{let h=s+c,u=Math.sin(h),p=-Math.cos(h),d=r;return n.eachTree(this.x+u*r/2,this.z+p*r/2,r/2+2,f=>{let v=n.tx[f]-this.x,m=n.tz[f]-this.z,g=v*u+m*p;g>0&&g<d&&Math.abs(v*p-m*u)<1.5&&(d=g)}),d},l=a(o);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let u=a(h)-Math.abs(h-o)*r*.35;u>c&&(c=u,this.away=h)}c<=l?this.away=0:this.away=Xn((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return Xn(t+this.away,-1,1)}step(t,e=Fr){let n=this.x,s=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=Iy);let o=this.down>0?0:Xn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&!this.rail&&(o=this.help(o||r.rails.length&&ap(this))),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=Ap,this.edge=this.lean=0,this.emit("up")))),this.rail?cp(this,t,o,e):(this.air?this.fly(t,o,e):this.ski(t,o,e),r.rails.length&&lp(this,n,s)),this.x=Xn(this.x,12,He-12),this.z=Xn(this.z,12,He-12),r.ropes&&this.hitRopes(n,s),this.hitTrees(this.down>0)}ski(t,e,n){let s=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));s.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],u=Math.hypot(l,h,c);l/=u,h/=u,c/=u;let p=h*r[2]-c*r[1],d=c*r[0]-l*r[2],f=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let m=this.vx*l+this.vy*h+this.vz*c,g=this.vx*p+this.vy*d+this.vz*f,x=Math.hypot(m,g),_=s.surface(this.x,this.z,0),M=s.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*M));let b=t.tuck&&!o,S=t.brake&&!o,y=Math.abs(this.edge),w=15*Math.cos(y*1.02)/(b?.62:1),E=0;if(!o){let wt=x/w*Math.sign(this.edge)*Ko(y/.25),jt=(1.25+.35*M-.5*_)*Gi/Math.max(x,2.5),Z=this.edge*(this.easy?3.2/(1+(x/11)**2):2.5/(1+(x/7)**2));if(E=Xn(wt+Z,-jt-.5,jt+.5),S&&x>.4){let it=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||ys(this.yaw-it)||1)>0?1:-1),E=Xn(ys(it+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=ys(this.yaw+E*n)}let A=Gi*r[1],P=this.load,N=-Gi*h,I=-Gi*d,F=o?.7:b?.2:.52,O=.5*Sp*F*x/bp+(this.easy&&!o?Math.max(0,x-(b?17:11))*.045:0),k=(o?.45:.032+.012*(this.fresh||0)+.035*(1-M)+_*.4)*A*P;m+=(N-O*m)*n,g+=(I-O*g)*n,m-=Math.sign(m)*Math.min(Math.abs(m),k*n);let z=(o?.3:S?this.easy?.95:.62:(1.05+.5*M)*(.55+.45*Ko(y*1.6)+.35*Ko(1-x/4)))*A*Math.max(.15,P),q=Math.abs(g),T=Math.min(q,z*n);if(g-=Math.sign(g)*T,!o&&!S&&(m+=Math.sign(m)*T*.32*Math.min(1,Math.abs(m)/6)),this.slip=q,this.carve=Math.abs(E)*x/Gi,o){let wt=Math.hypot(m,g),jt=Math.max(0,Math.min(wt,x)-(3.5+1.1*x)*n),Z=wt?jt/wt:0;m*=Z,g*=Z}if(this.vx=l*m+p*g,this.vy=h*m+d*g,this.vz=c*m+f*g,this.lean+=(Xn(Math.atan2(E*x,Gi),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let wt=Math.exp(-7*n);this.vx*=wt,this.vy*=wt,this.vz*=wt}this.skating=!!b&&x<4.2&&N<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let L=this.y,X=L+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let J=s.y(this.x,this.z),ut=(J-L)/n,B=t.jump&&!o;this.crouch=Xn(this.crouch+(B?n*3.2:-n*7),0,1);let tt=0;this.wasJump&&!B&&!o&&(tt=1.7+2.5*this.jumpLoad),B&&(this.jumpLoad=this.crouch),this.wasJump=B;let at=!o&&this.speed>4&&this.lastG-ut>1.6&&this.lastG>this.vy-1,K=this.lastG;this.lastG=at?0:ut;let ct=(o?.3:this.rise>0?.56+(Uu-.56)*Ko(1-this.rise/Ap):b?.68:Uu)-(B?.28*this.crouch:0),mt=this.legV,zt=Xn(95*(ct-this.leg)+15*(ut-mt)+Gi,0,62);mt+=(zt-Gi)*n;let Et=X+mt*n-J;this.load+=(zt/Gi-this.load)*.2,Et<wp&&!o&&(mt=Math.max(mt,ut),Et=wp),o&&(Et=Xn(Et,.25,.45),mt=ut),this.leg=Et,this.legV=mt,this.y=J,!o&&(at||tt||this.rise<=0&&Et>Tp||zt<=0&&Et>ct+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=tt||at?Math.max(this.vy,at?K:ut*.92)+(tt||(B?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(mt,this.vy+3)),this.y=J+.02,this.square=!1,this.jumped=!!tt||at&&!!B,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(Et,Tp),(tt||at&&B)&&this.emit("pop"))}fly(t,e,n){let s=.5*Sp*(t.tuck?.3:.55)*this.speed/bp;if(this.vx-=this.vx*s*n,this.vy-=(Gi+this.vy*s)*n,this.vz-=this.vz*s*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let o=this.jumped?1:Ko((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let a=Xn(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,n*(a?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,e?this.square=!1:this.square&&(this.spin*=1-Math.min(1,n*11)),this.yaw=ys(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),s=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(ys(this.yaw-s)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(ys(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let u=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),d=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",n);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",n);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!a&&r>2&&(this.yaw=s),a&&r>1&&(this.yaw=ys(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:u,flips:p,back:d,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let f=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];f<0&&(this.vx-=f*e[0],this.vy-=f*e[1],this.vz-=f*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let s=this.speed;if(n.kind==="rope"&&s<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),s>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",s*.6)}hitTrees(t){let e=this.w;{let n=e.postHit(this.x,this.z),s=n||e.liftHit&&e.liftHit(this.x,this.z);if(s&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=s,c=l?(this.x-r)/l:1,h=l?(this.z-o)/l:0,u=-(this.vx*c+this.vz*h);this.x=r+c*(a+.02),this.z=o+h*(a+.02),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>3.5&&!t&&this.crash(n?"Hit the park sign":"Hit a lift tower",u)}}e.eachTree(this.x,this.z,1.2,n=>{let s=e.th[n],r=this.x-e.tx[n],o=this.z-e.tz[n],a=.32+s*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[n],e.tz[n])+s*.85)return;let c=l?r/l:1,h=l?o/l:0,u=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(a+.24),this.z=e.tz[n]+h*(a+.24),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",u)});for(let n of e.housesNear(this.x,this.z)){let s=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-s[0])>60||Math.abs(this.z-s[1])>60||this.y>n.y+n.h||!Gs(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-s[0],a=this.z-s[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function Gs(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++)e[s][1]>t!=e[r][1]>t&&i<(e[r][0]-e[s][0])*(t-e[s][1])/(e[r][1]-e[s][1])+e[s][0]&&(n=!n);return n}var Ep="out vec4 o; in vec2 vUv;",Py="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",Hs=(i,t,e,n,s,r={})=>{let o=new $i(i,t,e,n,s);return Object.assign(o,{magFilter:rn,minFilter:rn,wrapS:jn,wrapT:jn},r),o.needsUpdate=!0,o},Ac=i=>new Uint8Array(i.buffer,i.byteOffset,i.length),Ec=class{constructor(t,e,n,s,r){this.r=t,this.w=e,this.shared=n;let o={generateMipmaps:!0,minFilter:Wn,anisotropy:8},a={magFilter:Ge,minFilter:Ge},l=Hs(e.height,Oe,Oe,Os,zn,a),c=Hs(Ac(e.mask),Oe,Oe,un,on,o),h=Hs(Ac(e.light),Oe,Oe,un,on,o),u=e.photo,p=Hs(Ac(u.data),u.w,u.w,un,on,o),d=Hs(e.rand,256,256,un,on,a);this.quadCam=new ms(-1,1,1,-1,0,1),this.quad=new he(new yi(2,2)),this.quad.frustumCulled=!1,this.qs=new cs,this.qs.add(this.quad);let f=(b,S,y=un)=>new Sn(b,b,{type:ii,format:y,depthBuffer:!1,generateMipmaps:!!S,minFilter:S?Wn:rn,magFilter:rn,anisotropy:S?8:1}),v=f(Oe,!0,Oi);this.pass(new xe({glslVersion:Ee,uniforms:{tH:{value:l}},vertexShader:Py,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${Ep}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Oe-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let m=new _i,g=[null,...e.jumps],x=b=>new wn(new Float32Array(g.flatMap(S=>S?b(S):[0,0,0,0])),4);m.setAttribute("position",new ee([0,0,0,1,0,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aJA",x(b=>[b.x,b.z,b.dx,b.dz])),m.setAttribute("aJB",x(b=>[b.h,b.up,b.flat,b.w])),m.instanceCount=g.length,this.plain=this.quad.geometry,this.patches=m,this.levels=[[s?1024:512,200,14],[s?2048:1024,1400,160]].map(([b,S,y])=>({rt:f(b,!0),n:b,size:S,step:y,c:new Lt(-1e6,0)})),this.dm=new xe({glslVersion:Ee,uniforms:{tMask:{value:c},tRand:{value:d},uC:{value:new Lt},uS:{value:1},uE:{value:.1}},side:me,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${dp} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${Ep} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=new Uint8Array(Oe*Oe);for(let b=0;b<_.length;b++)_[b]=e.lane.data[b*4];e.lane=null;let M=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:Hs(Ac(e.paved.data),e.paved.w,e.paved.w,un,on,o)},tLane:{value:Hs(_,Oe,Oe,Os,on,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new H},uD1:{value:new H}};this.mesh=this.build(s?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],s=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<s;c++)for(let h=0;h<s;h++)e.push(r(h),h===0||c===0||h===s-1||c===s-1?1:0,r(c));for(let c=0;c<s-1;c++)for(let h=0;h<s-1;h++){let u=c*s+h;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}let o=new _i;o.setAttribute("position",new ee(e,3)),o.setIndex(n),this.inst=new wn(new Float32Array(3*600),3).setUsage(Mi),o.setAttribute("aNode",this.inst);let a=new xe({glslVersion:Ee,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Oe-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ye}${Bi} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new he(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Oe>>4,n=new Float32Array(e*e).fill(1e9),s=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Oe;r++)for(let o=0;o<Oe;o++){let a=(r>>4)*e+(o>>4),l=t[r*Oe+o];l<n[a]&&(n[a]=l),l>s[a]&&(s[a]=l)}for(this.pyr=[{n:e,lo:n,hi:s}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let c=0;c<o;c++)for(let h=0;h<o;h++){let u=2*c*e+2*h;a[c*o+h]=Math.min(r.lo[u],r.lo[u+1],r.lo[u+e],r.lo[u+e+1]),l[c*o+h]=Math.max(r.hi[u],r.hi[u+1],r.hi[u+e],r.hi[u+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,n){this.levels.forEach((h,u)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let p=h.size/h.n*8;h.c.set(Math.round(e.x/p)*p,Math.round(e.z/p)*p),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.quad.geometry=this.patches,this.pass(this.dm,h.rt),this.quad.geometry=this.plain,this.uniforms["uD"+u].value.set(h.c.x,h.c.y,h.size)});let s=0,r=this.inst.array,o=new Hn,a=(h,u,p)=>{let d=32<<h,f=this.pyr[h],v=p*f.n+u,m=u*d,g=p*d,x=f.lo[v]-4,_=f.hi[v]+4;if(o.min.set(m,x,g),o.max.set(m+d,_,g+d),!n.intersectsBox(o))return;let M=Math.hypot(Math.max(m-t.x,0,t.x-m-d),Math.max(x-t.y,0,t.y-_),Math.max(g-t.z,0,t.z-g-d));if(h&&M<d*1.7){for(let b=0;b<4;b++)a(h-1,2*u+(b&1),2*p+(b>>1));return}s<600&&(r[s*3]=m,r[s*3+1]=g,r[s*3+2]=d,s++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let u=0;u<c;u++)a(l,u,h);this.mesh.geometry.instanceCount=s,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,s=e/2,r=new Float32Array(s*s*3),o=new Float32Array(s*s*3),a=[],l=(u,p)=>n[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,u))];for(let u=0;u<s;u++)for(let p=0;p<s;p++){let d=(u*s+p)*3,f=2*p,v=2*u;r[d]=t.x+(f+.5)*t.cell,r[d+1]=l(f,v),r[d+2]=t.z+(v+.5)*t.cell;let m=(l(f+1,v)-l(f-1,v))/80,g=(l(f,v+1)-l(f,v-1))/80,x=Math.hypot(m,1,g);o[d]=-m/x,o[d+1]=1/x,o[d+2]=-g/x}for(let u=0;u<s-1;u++)for(let p=0;p<s-1;p++){let d=u*s+p,f=r[d*3],v=r[d*3+2];f>90&&f<He-170&&v>90&&v<He-170||a.push(d,d+s,d+1,d+1,d+s,d+s+1)}let c=new Ae;c.setAttribute("position",new je(r,3)),c.setAttribute("normal",new je(o,3)),c.setIndex(a);let h=new he(c,new xe({glslVersion:Ee,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${He-8}.&&vP.z>8.&&vP.z<${He-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function Cp(i){let t=new he(new Ro(1,48,24),new xe({glslVersion:Ee,side:Tn,depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${Ye} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function Ly(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),s=5,r=()=>(s=s*16807%2147483647)/2147483647,o=(u,p)=>{n.strokeStyle=p?"#6d6660":"#3a2c22",n.lineCap="round";for(let f=1022;f>24;f-=8)n.lineWidth=2+11*(f/1024),n.beginPath(),n.moveTo(u,f),n.lineTo(u,f-9),n.stroke();let d=p?34:74;for(let f=0;f<d;f++){let v=f/d,m=14+v*(1024*(p?.8:.93)),g=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let x=0;x<(p?2:7);x++){let _=x%2?1:-1,M=g*(x<2?1:.35+.6*r()),b=M*(p?.1:.34+.2*r()),S=m+(r()-.5)*12;if(p){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(u,S),n.quadraticCurveTo(u+_*M*.5,S-4,u+_*M,S+b),n.stroke();continue}let y=Math.max(3,M/3.2|0);for(let w=0;w<=y;w++){let E=w/y,A=u+_*M*E,P=S+b*E*E,N=11*(1-E*.55)+3,I=18+30*r()*(.5+E*.5);n.strokeStyle=`rgb(${I*.72|0},${I*1.22|0},${I*.88|0})`,n.lineWidth=1.9;for(let F=0;F<3;F++)n.beginPath(),n.moveTo(A,P),n.lineTo(A+_*N*(.3+.5*r()),P+N*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let w=1;w<=y;w++){let E=w/y;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(u+_*M*E,S+b*E*E-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*E,0,7),n.fill())}}}};o(128,!1),o(384,!0);let a=n.getImageData(0,0,512,1024),l=a.data,c=new Uint8Array(l);for(let u=0;u<l.length;u+=4)if(!c[u+3]){let p=u/4%512;l[u]=p<256?38:110,l[u+1]=p<256?56:104,l[u+2]=p<256?48:98,l[u+3]=0}let h=new $i(new Uint8Array(l.buffer),512,1024,un,on);return h.generateMipmaps=!0,h.minFilter=Wn,h.magFilter=rn,h.anisotropy=4,h.needsUpdate=!0,h}var Rp=i=>`${Ye}${i?Bi:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${i?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${i?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${i?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,Cc=class{constructor(t,e,n,s){this.w=t,this.group=new $e,this.near=s?120:75,this.max=s?2600:1100;let r=this.u={...e,tTree:{value:Ly()},uNear:{value:this.near},tLight:n},o=t.info.trees,a=this.ty=new Float32Array(o);for(let y=0;y<o;y++)a[y]=t.base(t.tx[y],t.tz[y])-.25;let l=new Ae;l.setAttribute("position",new ee([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new xe({glslVersion:Ee,side:me,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${He}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:Rp(!1)}),h=256,u=He/h,p=Array.from({length:u*u},()=>[]);for(let y=0;y<o;y++)p[Math.min(u-1,t.tz[y]/h|0)*u+Math.min(u-1,t.tx[y]/h|0)].push(y);let d=o>7e5;if(this.keep=s?[[2200,.5]]:d?[[2600,.25],[1100,.5]]:[[1500,.5]],this.thin=d||!s&&o>3e5,this.thin)for(let y of p)y.sort((w,E)=>(Math.imul(w,2654435761)>>>0)-(Math.imul(E,2654435761)>>>0));for(let y of p){if(!y.length)continue;let w=new Float32Array(y.length*4),E=new Float32Array(y.length),A=new Hn;y.forEach((I,F)=>{w.set([t.tx[I],a[I],t.tz[I],t.th[I]],F*4),E[F]=t.tdead[I],A.expandByPoint(new H(t.tx[I],a[I],t.tz[I])),A.expandByPoint(new H(t.tx[I],a[I]+t.th[I],t.tz[I]))});let P=new _i;P.index=l.index,P.setAttribute("position",l.attributes.position),P.setAttribute("aT",new wn(w,4)),P.setAttribute("aK",new wn(E,1)),P.instanceCount=y.length,P.boundingSphere=A.getBoundingSphere(new Qn),P.boundingSphere.radius+=6;let N=new he(P,c);this.group.add(N),(this.cards||=[]).push(N)}let f=[],v=[],m=[],g=[],x=(y,w,E)=>(f.push(...y),v.push(...w),m.push(...E),f.length/3-1);for(let y=0;y<4;y++){let w=y*Math.PI/4,E=Math.cos(w),A=Math.sin(w),P=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([N,I])=>x([N*E,I,N*A],[(N*.98+.5)*.5,1-I],[N*E*1.8,.5,N*A*1.8]));g.push(P[0],P[1],P[2],P[0],P[2],P[3])}let _=9,M=()=>(_=_*16807%2147483647)/2147483647;for(let y=0;y<64;y++){let w=Math.pow((y+.5)/64,.8),E=y*2.39996,A=.93-.84*w,P=(.06+.44*Math.pow(w,.75))*(.8+.4*M()),N=P*.38,I=.075+.1*w,F=Math.cos(E),O=Math.sin(E),k=.3+.6*M(),z=(L,X,J)=>[F*L-O*X,A-J,O*L+F*X],q=[F*.7,.75,O*.7],T=[x(z(0,-I*.4,0),[.25,k-.05],q),x(z(0,I*.4,0),[.25,k+.05],q),x(z(P*.6,I*.6,N*.4),[.25+.13,k+.05],q),x(z(P*.6,-I*.6,N*.4),[.25+.13,k-.05],q),x(z(P,I*.35,N),[.25+.205,k+.05],q),x(z(P,-I*.35,N),[.25+.205,k-.05],q)];g.push(T[0],T[1],T[2],T[0],T[2],T[3],T[3],T[2],T[4],T[3],T[4],T[5])}for(let y=0;y<=6;y++){let w=y/6*Math.PI*2,E=Math.cos(w),A=Math.sin(w);if(x([E*.035,-.03,A*.035],[.25,.97],[E,.1,A]),x([E*.012,.7,A*.012],[.25,.97],[E,.1,A]),y){let P=f.length/3-4;g.push(P,P+1,P+3,P,P+3,P+2)}}let b=new _i;b.setAttribute("position",new ee(f,3)),b.setAttribute("uv",new ee(v,2)),b.setAttribute("normal",new ee(m,3)),b.setIndex(g),this.a=new wn(new Float32Array(this.max*4),4).setUsage(Mi),this.k=new wn(new Float32Array(this.max),1).setUsage(Mi),b.setAttribute("aT",this.a),b.setAttribute("aK",this.k),b.instanceCount=0;let S=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${He}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new he(b,new xe({glslVersion:Ee,side:me,uniforms:r,vertexShader:S+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:Rp(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new he(b,new xe({glslVersion:Ee,side:me,uniforms:{...r,uTime:e.uTime},vertexShader:S+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count,c=Math.hypot(a.center.x-t.x,a.center.z-t.z),h=this.keep.find(u=>c>u[0]);o.instanceCount=h?Math.ceil(l*h[1]):l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,s=[];e.eachTree(t.x,t.z,n,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<n*n&&s.push([o,r])}),s.length>this.max?(s.sort((r,o)=>r[0]-o[0]),s.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(s.at(-1)[0])-9)):this.u.uNear.value=this.near,s.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=s.length}};var Fu=(i,t)=>(i>>4)*1024+(t>>4);function Pp(i){let t=i.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(f,v)=>f>6&&v>6&&f<He-6&&v<He-6,s=(f,v,m,g)=>m.some(x=>x.some((_,M)=>M&&Ny(f,v,x[M-1],_)<g*g)),r=t.lifts.map(f=>f.line),o=t.buildings.map(f=>[...f.p,f.p[0]]),a=(f,v,m)=>{let g={a:f,b:v,kind:m},x=Math.ceil(Math.hypot(v[0]-f[0],v[1]-f[1])/6);for(let _=0;_<=x;_++){let M=Fu(f[0]+(v[0]-f[0])*_/x,f[1]+(v[1]-f[1])*_/x),b=e.grid.get(M);b||e.grid.set(M,b=[]),b.includes(g)||b.push(g)}return g},l=(f,v)=>{let m=[];for(let g=1;g<f.length;g++){let x=f[g-1],_=f[g],M=Math.max(1,Math.round(Math.hypot(_[0]-x[0],_[1]-x[1])/v));for(let b=g>1?1:0;b<=M;b++)m.push([x[0]+(_[0]-x[0])*b/M,x[1]+(_[1]-x[1])*b/M])}return m},c=(f,v)=>t.runs.some(m=>m.line.some((g,x)=>{if(!x)return!1;let _=m.line[x-1],M=g[0]-_[0],b=g[1]-_[1],S=v[0]-f[0],y=v[1]-f[1],w=M*y-b*S;if(!w)return!1;let E=((f[0]-_[0])*y-(f[1]-_[1])*S)/w,A=((f[0]-_[0])*b-(f[1]-_[1])*M)/w;return E>=0&&E<=1&&A>-.35&&A<1.35})),h=(f,v,m)=>{let g=null,x=0;for(let[_,M]of l(f,8)){if(g&&Math.hypot(_-g[0],M-g[2])<.05)continue;let b=Math.hypot(...i.slope(_,M,3));if(!n(_,M)||b>1.35||s(_,M,o,5)||s(_,M,r,7)||v&&s(_,M,t.roads,12)){g=null;continue}let y=i.y(_,M),w=[_,y,M];if(e.poles.push(w),g&&!c([g[0],g[2]],[_,M])&&(e.spans.push([g,w]),a([g[0],g[2]],[_,M],"rope"),e.m+=Math.hypot(_-g[0],M-g[2]),v&&++x%8===4)){let E=_-g[0],A=M-g[2],P=Math.hypot(E,A),N=(_+g[0])/2,I=(M+g[2])/2,F=-A/P,O=E/P;m(N+F*3,I+O*3)||(F=-F,O=-O),e.signs.push([N,(y+g[1])/2,I,Math.atan2(F,O)])}g=w}},u=t.boundary,p=[...u,u[0]],d=(f,v)=>{let m=!1;for(let g=0,x=u.length-1;g<u.length;x=g++)u[g][1]>v!=u[x][1]>v&&f<(u[x][0]-u[g][0])*(v-u[g][1])/(u[x][1]-u[g][1])+u[g][0]&&(m=!m);return m};e.inside=d,h(p,!0,d);for(let f of t.ropes)h(f,!1);for(let f of t.gates)e.gates.push(f.map(([v,m])=>[v,i.y(v,m),m]));for(let f of t.fences){let v=null;for(let[m,g]of l(f,2.4)){if(!n(m,g)){v=null;continue}let x=[m,i.y(m,g),g];e.posts.push(x),v&&!c([v[0],v[2]],[m,g])&&(e.rails.push([v,x]),a([v[0],v[2]],[m,g],"fence")),v=x}}return e.cross=(f,v,m,g)=>{for(let x of new Set([Fu(f,v),Fu(m,g)]))for(let _ of e.grid.get(x)||[]){let{a:M,b}=_,S=m-f,y=g-v,w=b[0]-M[0],E=b[1]-M[1],A=S*E-y*w;if(Math.abs(A)<1e-9)continue;let P=((M[0]-f)*E-(M[1]-v)*w)/A,N=((M[0]-f)*y-(M[1]-v)*S)/A;if(P>=0&&P<=1&&N>=0&&N<=1){let I=Math.hypot(w,E),F=-E/I,O=w/I;return F*S+O*y>0&&(F=-F,O=-O),{kind:_.kind,nx:F,nz:O}}}return null},e}function Ny(i,t,e,n){let s=n[0]-e[0],r=n[1]-e[1],o=Math.min(1,Math.max(0,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r||1)));return(i-e[0]-s*o)**2+(t-e[1]-r*o)**2}var Ip=1.12;function Lp(i,t,e){let n=i.ropes,s=new $e,r=Ln(t,e),o=(b,S)=>{let y=new Ni(b,r,Math.max(1,S.length));return y.count=S.length,S.forEach((w,E)=>y.setMatrixAt(E,w)),y.frustumCulled=!1,s.add(y),y},a=ze([[be(.017,.021,2.1,6),"#c9a767",xt(0,.55,0)],[be(.024,.024,.22,6),"#e4561b",xt(0,1.5,0)],...[.2,.6,1].map(b=>[be(.024,.024,.02,6),"#8f7340",xt(0,b,0)])]),l=o(a,n.poles.map((b,S)=>xt(b[0],b[1],b[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(b,S,y,w,E=5)=>Array.from({length:E+1},(A,P)=>{let N=P/E;return[b[0]+(S[0]-b[0])*N,b[1]+(S[1]-b[1])*N+y-4*N*(1-N)*w,b[2]+(S[2]-b[2])*N]});s.add(Du(n.spans.map(([b,S],y)=>c(b,S,Ip,.16+y*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],u=[];n.spans.forEach(([b,S],y)=>{let w=Math.max(2,Math.round(Math.hypot(b[0]-S[0],b[2]-S[2])/1.6)),E=.16+y*7%5*.025,A=Math.hypot(S[0]-b[0],S[2]-b[2])||1,P=(S[0]-b[0])/A*.05,N=(S[2]-b[2])/A*.05;for(let I=0;I<w;I++){let F=(I+.5)/w,O=b[0]+(S[0]-b[0])*F,k=b[1]+(S[1]-b[1])*F+Ip-4*F*(1-F)*E,z=b[2]+(S[2]-b[2])*F,q=.26+I*3%4*.03;for(let[T,L]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(O+P*T,k-q*L,z+N*T),u.push(L,y*3.7+I*1.3)}});let p=new Ae;p.setAttribute("position",new ee(h,3)),p.setAttribute("uv",new ee(u,2));let d=new he(p,new xe({glslVersion:Ee,side:me,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ye} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));d.frustumCulled=!1,s.add(d);let f=n.signs.map(([b,S,y,w])=>["SKI AREA|BOUNDARY",b+Math.sin(w)*.05,S+1.02,y+Math.cos(w)*.05,w,1.5]),v=[];for(let[b,S]of n.gates){let y=[(b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2],w=Math.hypot(S[0]-b[0],S[2]-b[2]),E=Math.atan2(-(S[2]-b[2]),S[0]-b[0]);for(let A of[b,S])v.push([be(.07,.07,3.4,10),"#5b4630",xt(A[0],A[1]+1.3,A[2])]);v.push([Q(w+.3,.12,.1),"#5b4630",xt(y[0],y[1]+2.95,y[2],0,E)]);for(let A of[0,Math.PI])f.push(["OPEN|ACCESS GATE",y[0]+Math.sin(E+A)*.08,y[1]+2.55,y[2]+Math.cos(E+A)*.08,E+A,Math.min(2.6,w*.8)])}if(v.length){let b=new he(ze(v),r);b.frustumCulled=!1,s.add(b),s.solid2=b}f.length&&s.add(Vs(f,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let m=ze([[Q(.11,1.7,.11),"#6d5a45",xt(0,.45,0)]]),g=o(m,n.posts.map((b,S)=>xt(b[0],b[1],b[2],0,S*.3,Math.sin(S*5.1)*.03))),x=ze([.42,.8,1.16].map(b=>[Q(1,.14,.035),"#8a7459",xt(0,b,0)])),_=n.rails.map(([b,S])=>{let y=new H(S[0]-b[0],S[1]-b[1],S[2]-b[2]),w=y.length(),E=Math.atan2(-y.z,y.x);return xt((b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2,0,E,Math.asin(y.y/w)).scale(new H(w+.1,1,1))}),M=o(x,_);return s.solid=[l,g,M,...s.solid2?[s.solid2]:[]],s}var Dy=Math.PI*2,zu=(i,t,e)=>Math.min(e,Math.max(t,i)),kn=(i,t,e)=>i+(t-i)*e,jo=i=>(i=zu(i,0,1),i*i*(3-2*i)),Uy=.105,Fy=-.17,Np=1.7,Dp=3.7,Oy=i=>.72+.3*Math.abs(i),ku=(i,t=0)=>Math.max(Math.abs(i)/Oy(i),.95*Math.min(1,Math.abs(t)))*(i<0?-1:1),Ou=(i,t)=>{let e=t>0?Uy:Fy;return[Math.sin(t)*e,i+e-Math.cos(t)*e]};function Up(i,t,e=0){let n=Math.abs(ku(t,e)),s=jo((Math.abs(t)-2)/1.4),r=kn(.61,.37,s),o=n?r*Math.abs(t)/n/2:0,a=zu(o/.3,0,1),l=.3*a*(1-s*.75),c=-kn(.56,.74,s)*a;if(i-=Math.floor(i),i<r){let _=i/r,M=_<.16?l*(1-jo(_/.16)):_>.55?c*jo((_-.55)/.45)**1.3:0;return[...Ou(kn(-o,o,_),M),M]}let h=(i-r)/(1-r),u=Ou(o,c),p=Ou(-o,l),d=n?(1-r)/n*Math.abs(t):0,f=2*h**3-3*h*h+1,v=h**3-2*h*h+h,m=-2*h**3+3*h*h,g=h**3-h*h,x=kn(.055+.035*a,.23,s)*Math.sin(Math.PI*h**kn(.8,.62,s));return[f*u[0]+m*p[0]+x,f*u[1]+m*p[1]+(v+g)*d*.8,h<.72?kn(c,l,jo(h/.72))-s*.45*Math.sin(Math.PI*zu(h/.7,0,1)):l]}function Fp(i,t,e=0){let n=jo((Math.abs(t)-2)/1.4),s=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(Dy*o*(i-a));return{run:n,drop:kn(.018*s,.072,n),bob:kn(.018*s*r(2,.3),-.042*r(2,.185),n),sway:-kn(.03,.012,n)*s*r(1,.3),yaw:-kn(.13,.16,n)*s*r(1,.02),tilt:-kn(.05,.06,n)*s*r(1,.3),chest:kn(.15,.24,n)*s*r(1,.04),pitch:-kn(.05+.02*s,.23,n)-.018*s*r(2,.1),swing:[-1,1].map(o=>o*kn(.46*s,.78,n)*r(1,.03)),bend:[-1,1].map(o=>kn(.3+.26*s*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),n))}}var Nn=(i=0,t=0,e=0)=>new H(i,t,e),Or=Nn(),_n=1/120;var Op=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],Ws=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],zp=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(i=>i&&Nn(...i)),ky=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],By=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],Vy=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],Rc=class{constructor(t,e,n,s,r=1,o=null,a=Math.random){this.w=s,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(d=>d.clone()),this.q=this.p.map(d=>d.clone());let l=Nn(e.vx,e.vy,e.vz),c=l.length(),h=Nn(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let u=h.multiplyScalar(-Math.min(3,.8+n*.1+c*.05)).add(Nn((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((d,f)=>{let v=Nn().crossVectors(u,Or.copy(d).sub(p)).add(l);f>4&&f<9&&v.add(Nn(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[f].addScaledVector(v,-_n)}),this.off=n>8||c>13,this.skis=[0,1].map(d=>{let f=o[d],v=Nn(0,.02,-.8).applyMatrix4(f),m=Nn(0,.02,.9).applyMatrix4(f),g=Nn(0,1,0).transformDirection(f),x=()=>(a()-.5)*2,_=l.clone().multiplyScalar(.75+a()*.35).add(Nn(x()*.4,.3+a()*.5,x()*.4)),M=Nn(x()*.7,x()*.7,x()*.7);return{p:[v,m],q:[v,m].map((b,S)=>b.clone().addScaledVector(_.clone().addScaledVector(M,S?1:-1),-_n)),up:g,len:v.distanceTo(m),at:this.off?.03+d*.16+a()*.12:1e9}}),this.tips=[0,1].map(d=>{let f=this.p[7+d].clone().add(Nn(0,-.7,.6));return{p:f,q:f.clone().addScaledVector(l,-_n)}})}ground(t,e,n,s){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+n-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,u=l*o[0]+c*o[1]+h*o[2];l-=u*o[0],c-=u*o[1],h-=u*o[2];let p=Math.hypot(l,c,h),d=p?Math.min(1,s*Math.max(a,9.8*_n*_n)*1.3/p):0;return e.x+=l*d+o[0]*u*.85,e.y+=c*d+o[1]*u*.85,e.z+=h*d+o[2]*u*.85,!0}stick(t,e,n,s,r=1,o=1){let a=Or.subVectors(e,t),l=a.length()||1e-6,c=(l-n)/l*s,h=r+o;t.addScaledVector(a,c*r/h),e.addScaledVector(a,-c*o/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=_n;)this.acc-=_n,this.sub()}sub(){let{p:t,q:e,s:n,w:s}=this,r=this.k;this.t+=_n;let o=9.81*_n*_n,a=0,l=Nn(),c=Nn();t.forEach((f,v)=>{a+=Ws[v],l.addScaledVector(f,Ws[v]),c.addScaledVector(Or.subVectors(f,e[v]),Ws[v])}),l.divideScalar(a),c.divideScalar(a);let h=(n.vx*_n-c.x)*10*_n+(n.x-l.x)*30*_n*_n,u=(n.vz*_n-c.z)*10*_n+(n.z-l.z)*30*_n*_n,p=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((f,v)=>{let m=e[v],g=f.x,x=f.y,_=f.z,M=g-m.x,b=x-m.y,S=_-m.z;f.x+=c.x+(M-c.x)*(.997-p)+h,f.y+=c.y+(b-c.y)*(.997-p)-o,f.z+=c.z+(S-c.z)*(.997-p)+u,m.set(g,x,_)});let d=[];s.eachTree(l.x,l.z,2.2,f=>{d.push([s.tx[f],s.tz[f],.16+s.th[f]*.012])});for(let f=0;f<7;f++){if(f<6)for(let[m,g,x]of d){let _=l.x-m,M=l.z-g,b=Math.hypot(_,M)||1;t.forEach((S,y)=>{let w=S.x-m,E=S.z-g,A=Math.hypot(w,E),P=x+Op[y];A<P&&(S.x+=_/b*(P-A),S.z+=M/b*(P-A))})}for(let[m,g,x]of ky)this.stick(t[m],t[g],zp[m].distanceTo(zp[g])*r,x,1/Ws[m],1/Ws[g]);for(let[m,g,x]of By)this.stick(t[m],t[g],x*r,1,1/Ws[m],1/Ws[g]);for(let[m,g,x]of Vy)t[m].distanceTo(t[g])<x*r&&this.stick(t[m],t[g],x*r,.5);let v=this.front(9,10);for(let[m,g,x,_]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let M=Or.copy(t[g]).sub(t[m]).dot(v)-t[x].clone().sub(t[m]).dot(v)*.5;if(M*_<.015){let b=(.015*_-M)*.4;t[g].addScaledVector(v,b),t[m].addScaledVector(v,-b*.3),t[x].addScaledVector(v,-b*.3)}}t.forEach((m,g)=>this.ground(m,e[g],Op[g]*r,f?0:g>6&&g<9?.5:.75))}for(let f of this.skis)if(!(this.t<f.at)){f.p.forEach((v,m)=>{let g=f.q[m],x=v.x,_=v.y,M=v.z;v.x+=(x-g.x)*.998,v.y+=(_-g.y)*.998-o,v.z+=(M-g.z)*.998,g.set(x,_,M)});for(let v=0;v<3;v++){this.stick(f.p[0],f.p[1],f.len,1);let m=0;if(f.p.forEach((g,x)=>{m+=this.ground(g,f.q[x],.015,v?0:.7)}),m&&!v){let g=s.normal(f.p[0].x,f.p[0].z,.5);f.up.lerp(Or.set(...g),.05*m).normalize()}}}this.tips.forEach((f,v)=>{let m=f.p.x,g=f.p.y,x=f.p.z;f.p.x+=(m-f.q.x)*.996,f.p.y+=(g-f.q.y)*.996-o,f.p.z+=(x-f.q.z)*.996,f.q.set(m,g,x);for(let _=0;_<2;_++)this.stick(t[7+v],f.p,1*r,1,.1,1),this.ground(f.p,f.q,.01,_?0:.3)})}front(t,e){let n=Or.subVectors(this.p[e],this.p[t]).clone();return Nn().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var Gt=(i=0,t=0,e=0)=>new H(i,t,e),wi=(i,t,e)=>Math.min(e,Math.max(t,i)),fn=(i,t,e)=>{let n=wi(.5+.5*(t-i)/e,0,1);return t+(i-t)*n-e*n*(1-n)},Br=Math.hypot,Dn=(i,t,e,n,s,r,o)=>{let a=s[0]-n[0],l=s[1]-n[1],c=s[2]-n[2],h=wi(((i-n[0])*a+(t-n[1])*l+(e-n[2])*c)/(a*a+l*l+c*c),0,1);return Br(i-n[0]-a*h,t-n[1]-l*h,e-n[2]-c*h)-r-(o-r)*h},qn=(i,t,e,n,s)=>(Br((i-n[0])/s[0],(t-n[1])/s[1],(e-n[2])/s[2])-1)*Math.min(...s),Qo=(i,t,e,n,s,r)=>{let o=Math.abs(i-n[0])-s[0]+r,a=Math.abs(t-n[1])-s[1]+r,l=Math.abs(e-n[2])-s[2]+r;return Br(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function Ic(i,t,e,n){let s=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,o,a]=s,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=[],u=[],p=[],d=(v,m,g)=>v+r*(m+o*g);for(let v=0;v<a;v++)for(let m=0;m<o;m++)for(let g=0;g<r;g++)l[d(g,m,v)]=i(t[0]+g*n,t[1]+m*n,t[2]+v*n);for(let v=0;v<a-1;v++)for(let m=0;m<o-1;m++)for(let g=0;g<r-1;g++){let x=0,_=0,M=0,b=0,S=0,y=d(g,m,v);for(let I=0;I<8;I++)l[d(g+(I&1),m+(I>>1&1),v+(I>>2))]<0&&(x|=1<<I);if(!x||x===255)continue;for(let I=0;I<8;I++)for(let F=1;F<8;F<<=1){let O=I|F;if(O===I||!((x>>I^x>>O)&1))continue;let k=l[d(g+(I&1),m+(I>>1&1),v+(I>>2))],z=l[d(g+(O&1),m+(O>>1&1),v+(O>>2))],q=k/(k-z);_+=(I&1)+(F===1?q:0),M+=(I>>1&1)+(F===2?q:0),b+=(I>>2)+(F===4?q:0),S++}_=t[0]+(g+_/S)*n,M=t[1]+(m+M/S)*n,b=t[2]+(v+b/S)*n;let w=n*.7,E=i(_+w,M,b)-i(_-w,M,b),A=i(_,M+w,b)-i(_,M-w,b),P=i(_,M,b+w)-i(_,M,b-w),N=Br(E,A,P)||1;c[y]=h.length/3,h.push(_,M,b),u.push(E/N,A/N,P/N)}let f=[1,r,r*o];for(let v=1;v<a-1;v++)for(let m=1;m<o-1;m++)for(let g=1;g<r-1;g++){let x=d(g,m,v);for(let _=0;_<3;_++){let M=l[x]<0,b=l[x+f[_]]<0;if(M===b)continue;let S=f[(_+1)%3],y=f[(_+2)%3],w=[c[x],c[x-S],c[x-S-y],c[x-y]];w.some(E=>E<0)||(M?p.push(w[0],w[1],w[2],w[0],w[2],w[3]):p.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:u,I:p}}var Xs=.095,Gy=.41,Hy=.4063,kr=.29,ta=.265,ri=[.5,-.866,0],Ti=[.185,1.43,0],ci=[Ti[0]+kr*ri[0],Ti[1]+kr*ri[1],0],Bu=[ci[0]+ta*ri[0],ci[1]+ta*ri[1],0],ea=[0,.115,.03],le={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},Vu=17,Vn=(i,t)=>[i[0]*t,i[1],i[2]],Bn={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function Wy(i,t,e,n=.012){let s=e/.76,r=Math.abs(i),o=qn(i,t,e,[0,.955,.008],[.172,.135,.135]);o=fn(o,Dn(i,t,s,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=fn(o,Dn(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=fn(o,Dn(i,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=fn(o,qn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=fn(o,qn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*wi((t-.845)/.008,0,1));let a=Dn(r,t,e,[Xs,.93,0],[.098,.52,-.006],.103,.074);a=fn(a,Dn(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=fn(a,Dn(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=fn(o,a,.045);let l=Dn(r,t,e,Ti,ci,.076,.062);return l=fn(l,Dn(r,t,e,ci,[ci[0]+.235*ri[0],ci[1]+.235*ri[1],0],.062,.05),.025),o=fn(o,l,.035),t<.8?Math.max(o,n*wi((.8-t)/.06,0,1)-r):o}var Xy=(i,t,e,n)=>{let s=Qo(i,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)s=fn(s,Dn(i,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return s=fn(s,Dn(i,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),fn(s,Dn(i,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function qy(i,t,e){let n=t-.1,s=Qo(i,t,e,[0,.082,-.045],[.05,.045,.15],.036);s=fn(s,Dn(i,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),s=fn(s,qn(i,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])s=Math.min(s,Qo(i,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])s=Math.min(s,Qo(i,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(s,-(t-.036))}function Pc(i=1){let t=[],e=[],n=[],s=[],r=[],o=[],a=(x,_,M,b)=>{let S=t.length/3;for(let y=0;y<x.P.length;y+=3){let w=[x.P[y],x.P[y+1],x.P[y+2]],E=[x.Q[y],x.Q[y+1],x.Q[y+2]];if(b&&(w=b(w,1),E=b(E,0)),t.push(...w),e.push(...E),n.push(_),typeof M=="function"){let A=M(w);s.push(...A[0]),r.push(...A[1])}else s.push(M,0,0,0),r.push(1,0,0,0)}for(let y of x.I)o.push(y+S)},l=[[le.pelvis,[0,.9,0],[0,.98,0],.13],[le.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((x,_)=>[[le.th[_],Vn([Xs,.9,0],x),Vn([.098,.53,0],x),.085],[le.sh[_],Vn([.098,.51,0],x),Vn([.1,.2,.03],x),.08],[le.ua[_],Vn([Ti[0]+.02,Ti[1]-.02,0],x),Vn(ci,x),.07],[le.fa[_],Vn(ci,x),Vn(Bu,x),.055]])],c=([x,_,M])=>{let b=l.map(([E,A,P,N])=>E!==le.pelvis&&E!==le.chest&&Math.sign(A[0])!==Math.sign(x)&&Math.abs(x)>.012?[E,9]:[E,Dn(x,_,M,A,P,N,N)]).sort((E,A)=>E[1]-A[1]),S=b[0][1],y=b.slice(0,4).map(E=>Math.max(0,1-(E[1]-S)/.085)**2),w=y.reduce((E,A)=>E+A);return[b.slice(0,4).map(E=>E[0]),y.map(E=>E/w)]};a(Ic((x,_,M)=>Wy(x,_,M,.0145*i),[-.6,.06,-.24],[.6,1.68,.25],.021*i),Bn.cloth,c);let h=i>2.5,u=h?3:i>1.5?1.7:1,p=.0095*u,d=(x,_,M,b,S=p)=>a(Ic(x,_,M,S),b,le.head);d((x,_,M)=>{let b=qn(x,_,M,[0,1.655,-.004],[.076,.108,.094]);return b=fn(b,qn(x,_,M,[0,1.595,-.028],[.052,.045,.06]),.03),b=fn(b,Dn(x,_,M,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),b},[-.1,1.5,-.15],[.1,1.79,.12],Bn.skin),d((x,_,M)=>{let b=Dn(x,_,M*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return b=fn(b,qn(x,_,M,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(b,_-1.634-M*.1)},[-.11,1.4,-.14],[.11,1.66,.12],Bn.gaiter),d((x,_,M)=>{let b=Math.abs(x),S=qn(x,_,M,[0,1.695,.012],[.114,.118,.139]);S=fn(S,qn(b,_,M,[.072,1.655,.02],[.04,.078,.062]),.025);let y=1.722-.02*wi((M+.1)/.1,0,1)-(M>-.02?.11*wi((M+.02)/.05,0,1):0);if(S=Math.max(S,y-_),i<1.5)for(let w of[0,.042])S=Math.max(S,-Qo(b,_,M,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],Bn.helmet);let f=(x,_,M,b)=>{let S=Br(x*.92,M+.012);return Math.max(Math.abs(S-.102)-b,Math.abs(_-1.676-.004*Math.cos(x*40))-.037+.1*Math.max(0,.018-Math.abs(x))*(_<1.66?1:0)*8,M+.022+Math.abs(x)*.1)};h||d((x,_,M)=>f(x,_,M,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],Bn.strap,.0085*u),d((x,_,M)=>{let b=Br(x*.92,M+.012);return Math.max(b-.1175-(h?.012:0),(h?.075:.1)-b,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(x))*.7:0),M+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],Bn.lens,.0075*u),h||d((x,_,M)=>Math.max(Math.abs(qn(x,_,M,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-M*.16)-.016,-M-.045),[-.14,1.6,-.1],[.14,1.78,.18],Bn.strap,.01*u),h||d((x,_,M)=>{let b=.035+.012*Math.sin(_*28);return Dn(x,_,M,[0,1.6,.085],[0,1.36,.125],b,.016)},[-.08,1.32,.02],[.08,1.67,.18],Bn.hair,.013*u),d((x,_,M)=>{let b=.0022*Math.sin(Math.atan2(M,x)*26),S=qn(x,_,M,[0,1.7,.01],[.109,.122,.131]),y=Math.max(qn(x,_,M,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+M*.12)-.026),w=1.712-(M>0?.05*wi(M/.06,0,1):0);return Math.min(Math.max(fn(S-b,y-b,.012),w-_),qn(x,_,M,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(x*260)*Math.sin(_*260)*Math.sin(M*260))},[-.13,1.62,-.14],[.13,1.89,.17],Bn.beanie);let v=Gt(...ri);[-1,1].forEach((x,_)=>{let M=new re().compose(Gt(...Vn(Bu,x)),new De().setFromUnitVectors(Gt(0,-1,0),Gt(ri[0]*x,ri[1],0)),Gt(1,1,1)),b=(I,F)=>{let O=Gt(...I);return F?O.applyMatrix4(M):O.transformDirection(M),O.toArray()};a(Ic(h?(I,F,O)=>qn(I,F,O,[0,-.045,-.01],[.045,.062,.045]):(I,F,O)=>Xy(I,F,O,x),[-.08,-.14,-.08],[.08,.1,.07],.0085*u),Bn.glove,le.fa[_],b),a(Ic(qy,[-.1,.02,-.22],[.1,.41,.14],.0125*u),Bn.boot,I=>{let F=wi((I[1]-.1)/.12,0,1),O=F*F*(3-2*F);return[[le.foot[_],le.sh[_],0,0],[1-O,O,0,0]]},(I,F)=>F?[I[0]+x*.1,I[1],I[2]]:I);let S=1.74,y=h?8:i>1.5?16:30,w={P:[],Q:[],I:[]},E=(I,F,O,k)=>{let z=w.P.length/3,q=Gt(...F).sub(Gt(...I)),T=Gt(...O).sub(Gt(...I)),L=q.cross(T).normalize().toArray();for(let X of[I,F,O,k])w.P.push(...X),w.Q.push(...L);w.I.push(z,z+1,z+2,z,z+2,z+3)},A=null;for(let I=0;I<=y;I++){let F=I/y,O=-(.47-F)*S,k=Math.abs(F-.5)*2,z=F<.1?Math.sqrt(Math.max(.02,1-((.1-F)/.1)**2)):F>.975?.8:1,q=(.044+.019*k*k)*z,T=F<.14?((.14-F)/.14)**2*.105:F>.94?((F-.94)/.06)**2*.022:0,L=.006+.009*(1-k),X=[[-q,T,O],[q,T,O],[q,T+.004,O],[q*.82,T+L,O],[-q*.82,T+L,O],[-q,T+.004,O]];if(A)for(let J=0;J<6;J++)E(A[J],X[J],X[(J+1)%6],A[(J+1)%6]);A=X}let P=(I,F)=>{let[O,k,z]=I,[q,T,L]=F,X=(J,ut,B)=>[O+q*J,k+T*ut,z+L*B];E(X(-1,1,1),X(1,1,1),X(1,1,-1),X(-1,1,-1)),E(X(-1,-1,1),X(1,-1,1),X(1,1,1),X(-1,1,1)),E(X(1,-1,-1),X(-1,-1,-1),X(-1,1,-1),X(1,1,-1)),E(X(1,-1,1),X(1,-1,-1),X(1,1,-1),X(1,1,1)),E(X(-1,-1,-1),X(-1,-1,1),X(-1,1,1),X(-1,1,-1))};a(w,Bn.ski,le.ski[_]),w.P=[],w.Q=[],w.I=[],P([0,.027,-.2],[.027,.014,.05]),P([0,.052,-.205],[.026,.016,.026]),P([0,.027,.115],[.027,.014,.06]),P([0,.062,.125],[.024,.026,.022]),P([0,.02,.125],[.066,.004,.012]),a(w,Bn.strap,le.ski[_]);let N=(I,F,O,k)=>{let z=h?3:7;for(let q=0;q<z;q++){let T=(L,X,J)=>[Math.cos(L/z*6.2832)*J,X,Math.sin(L/z*6.2832)*J];E(T(q,I,O),T(q,F,k),T(q+1,F,k),T(q+1,I,O))}};w.P=[],w.Q=[],w.I=[],N(-1.08,-.05,.0055,.008),a(w,Bn.pole,le.pole[_]),w.P=[],w.Q=[],w.I=[],N(-.07,.06,.014,.015),N(.06,.068,.015,.003),N(-1,-.985,.046,.02),N(-.985,-.98,.02,.005),a(w,Bn.strap,le.pole[_])});let m=new Ae,g=(x,_)=>new ee(x,_);return m.setAttribute("position",g(t,3)),m.setAttribute("normal",g(e,3)),m.setAttribute("aMat",g(n,1)),m.setAttribute("aSk",g(s,4)),m.setAttribute("aSw",g(r,4)),m.setIndex(o),m}var Vp=i=>`precision highp float; precision highp sampler2D; in float aMat; ${i==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${Vu}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${i==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${i==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${He}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,Gp=i=>`${Ye}${Bi} flat in float vTone; ${i==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Gu=i=>{let t=new Me;return t.setStyle(i),t},_s=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],kp,Bp,zr,Hp=!1,Wp=i=>{Hp=i};function Nc(){return Hp?(zr||=Pc(3.1),[zr,zr,zr]):(kp||=Pc(1),Bp||=Pc(1.9),zr||=Pc(3.1),[kp,Bp,zr])}var es=new De,Yy=Gt(1,1,1),an=(i,t)=>{let e=i.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new De().setFromRotationMatrix(new re().makeBasis(Gt().crossVectors(e,n),e,n))},Zy=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Xs,.93,0],[.098,.52,0],[.1,0,0],Ti,ci,[0,0,0],[0,0,0]].flatMap(i=>[Vn(i,-1),i])],Jy=[[le.pelvis,[0,.95,0]],[le.chest,[0,1.42,0]],[le.head,[0,1.7,-.01]],...[[le.chest,Ti],[le.ua,ci],[le.fa,Bu],[le.pelvis,[Xs,.93,0]],[le.th,[.098,.52,0]],[le.foot,[.1,ea[1],ea[2]]]].flatMap(([i,t])=>[-1,1].map((e,n)=>[i.length?i[n]:i,Vn(t,e)]))],$y=Array(11).fill("#888"),Dc=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],Uc=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],Fc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],Ky=0,jy=i=>{let t=Ky++;return{c:[i[0],i[1],i[2],i[3],i[1],Fc[t%6],Dc[(t*5+1)%6],Uc[(t*7+1)%6],i[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var Ai=class{constructor(t,e,n={}){this.root=new $e;let s=n.outfit||_s[0];this.m=Array.from({length:Vu},()=>new re),this.set=Gt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:$y.map(Gu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new xe({glslVersion:Ee,uniforms:r,vertexShader:Vp("skin"),fragmentShader:Gp("skin"),side:me});let[o,a]=Nc();this.mesh=new he(n.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...jy(s),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new xe({glslVersion:Ee,uniforms:{uB:r.uB,uSet:{value:Gt(1,0,0)}},side:me,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${Vu}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new he(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Gt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(Gu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,s,r){let o=Gt().subVectors(e,t),a=o.length();a>(n+s)*.999&&(e.copy(t).addScaledVector(o,(n+s)*.999/a),a=(n+s)*.999),o.normalize();let l=(n*n+a*a-s*s)/(2*a),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),c)}update(t,e,n,s){let r=this.pose,o=Math.min(1,n*9),a=(Z,it)=>(r[Z]=(r[Z]||0)+(it-(r[Z]||0))*o,r[Z]),l=!!t.onFoot,c=t.walkAmt||0,h=s==="bench",u=[-1,1],p=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),d=a("g",t.air&&e.grab?1:0),f=0,v=a("w",t.air||l||s?0:t.wedge||0),m=a("a",t.air?1:t.rail?.75:0),g=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),x=a("e",t.edge||0),_=a("i",!l&&!s&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let M=l||s||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),b=-(t.lean||0)*(1-m),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let y=s?0:Math.sin(Math.PI*r.dip)**2,w=l?Fp(t.walk||0,t.walkV||0,t.walkTurn||0):null,E=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,P=t.skating?1:0,N=a("sk1",P),I=Math.sin(r.sk),F=l||_>.9?Math.sin(Math.PI*wi((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,O=u.map(Z=>Gt(Z*(.115+.05*m+.04*Math.abs(x)),0,-Z*x*.13+0)),k=b*.95-g*.42,z=u.map((Z,it)=>new cn(d*-.3+m*.06,Z*(.3*v-.34*N),k+d*Z*.12+Z*.1*v));v>.01&&O.forEach((Z,it)=>{Z.x+=u[it]*.13*v}),N>.01&&O.forEach((Z,it)=>{let dt=u[it]*I,yt=Math.max(0,dt),_t=Math.max(0,-dt);Z.x+=u[it]*(.05+.3*yt*yt)*N,Z.z+=(.24*yt*yt-.1*_t)*N,Z.y+=.07*Math.max(0,Math.cos(r.sk)*-u[it])*(1-yt)*N});let q=t.soft?.046:.022;l&&O.forEach((Z,it)=>{let[dt,yt,_t]=Up((t.walk||0)+it*.5,t.walkV||0,t.walkTurn||0),Yt=c,Wt=Math.abs(t.walkV||0)>2.6?.065:.095;Z.set(u[it]*((.115+.01*E*u[it])*(1-Yt)+Wt*Yt),dt*Yt,yt*Yt+u[it]*.035*(1-Yt)),z[it].set(_t*Yt,-u[it]*(.16-.09*Yt),0),Z.y-=.036*Math.cos(_t*Yt)+q,Z.z-=.036*Math.sin(_t*Yt)});let T=[0,0];if(l&&t.under){let Z=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,it=Math.cos(Z),dt=Math.sin(Z);O.forEach((yt,_t)=>{let Yt=wi((t.under(this.root.position.x+(yt.x*it+yt.z*dt)*this.scale,this.root.position.z+(yt.z*it-yt.x*dt)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+_t]=(r["g"+_t]||0)+(Yt-(r["g"+_t]||0))*Math.min(1,n*16),T[_t]=r["g"+_t],yt.y+=T[_t]})}s&&O.forEach((Z,it)=>{let dt=h?0:Math.sin(r.time*1.25+it*1.9);Z.set(u[it]*.125,h?0:.06+.008*dt,h?-.44:-.47+.035*dt),z[it].set(h?0:.1+.07*dt,-u[it]*.04,0)}),f>.02&&O.forEach((Z,it)=>{Z.x+=u[it]*.2*f,Z.y+=.14*f*it,z[it].y+=(it?-.7:.5)*f,z[it].z+=(it?.3:-.2)*f});let L=s?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),X=Gt(-Math.sin(b)*L*.96,L*Math.cos(b),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);s&&X.set(0,h?.565:.56,h?.02:-.03),f>.01&&X.lerp(Gt(.05,.26,.1),f),l&&X.set(w.sway*c+.028*E*A,.906-q-.01*A*Math.abs(E)+(w.bob-w.drop)*c+Math.min(T[0],T[1])*.85,.012-.03*w.run*c),N>.01&&(X.x-=.13*I*N,X.y-=.03*N),X.y-=.27*y,X.z+=.1*y,_&&!l&&(X.x+=.02*E*_);let J=s?h?-.1:.04:l?w.pitch*c-.035*A-.75*y+wi((t.walkUp||0)*-.35,-.22,.16)*c:-.75*y-N*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+d*.5+f*.4-m*.1),ut=b*-.42,B=l?w.chest*c:-x*.3+g*.75,tt=new De().setFromEuler(l?new cn(J*.5,w.yaw*c,w.tilt*c-.035*E*A,"YXZ"):new cn(J*.42,B*.3,b*.5,"YXZ")),at=new De().setFromEuler(new cn(J,B,l?w.tilt*-.35*c+.02*E*A:b+ut-I*.1*N,"YXZ")),K=Gt(0,1,0),ct=(...Z)=>this.bone(...Z),mt=es;ct(le.pelvis,[0,.95,0],mt,X,tt);let zt=Gt(0,.04,0).applyQuaternion(tt).add(X);zt.y+=S,ct(le.chest,[0,.99,0],mt,zt,at);let Et=(Z,it,dt)=>Gt(Z,it-.99,dt).applyQuaternion(at).add(zt),wt=Et(0,1.497,.004),jt=new cn(J*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),B*(l?.08:.45)-x*.22+(l?(t.walkTurn||0)*-.3:0)+(_||s||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(s?1:l?A:_):0),b*.18,"YXZ");ct(le.head,[0,1.52,0],mt,wt,new De().setFromEuler(jt)),this.eye.set(0,.16,-.13).applyEuler(jt).add(wt),u.forEach((Z,it)=>{let dt=new De().setFromEuler(z[it]),yt=Gt(...ea).applyQuaternion(dt).add(O[it]),_t=Gt(Z*Xs,-.02,0).applyQuaternion(tt).add(X),Yt=Gt(0,0,-1).applyQuaternion(dt),Wt=Gt(Z*(s?.04:.1)-b*.35,.15,-1),ae=this.joint(_t,yt,Gy,Hy,Wt),_e=yt.clone().sub(Gt(...ea).applyQuaternion(dt));ct(le.foot[it],[Z*.1,0,0],mt,_e,dt),ct(le.ski[it],[0,0,0],mt,_e,dt);let ve=Gt().subVectors(ae,_t),W=Gt().subVectors(yt,ae),Ze=Gt(Z*.003,-.41,-0),ye=Gt(Z*.002,-.405,.03),Ce=Gt(0,0,-1);ct(le.th[it],[Z*Xs,.93,0],an(Ze,Ce),_t,an(ve,Wt.clone().lerp(Gt(0,1,0).applyQuaternion(tt),ve.y>-.15?.9:0))),ct(le.sh[it],[Z*.098,.52,0],an(ye,Ce),ae,an(W,Yt));let Tt=Et(Z*Ti[0],Ti[1],0),ke=Gt(Z*(.15+.22*m+.05*Math.abs(x)),-.25+.12*m+.03*_,-.36+.1*_),Bt=ke.lerp(Gt(-Z*.07,-.1,-.42),p);{let At=Math.sin(r.sk*2);Bt.z+=(.1-.3*At)*N,Bt.y+=(.1*At-.04)*N}Bt.y+=Math.max(0,x*Z)*.06,Bt.z+=Math.max(0,-x*Z)*.06;{let At=M*(r.sg===Z?1:0);Bt.z-=.12*At,Bt.y-=.05*At}if(Bt.applyEuler(new cn(J*.3,B*.6,0)).add(Tt),l){let At=w.swing[it]*c+.06*Math.sin(r.time*.9+it)*A,rt=w.bend[it]*c+.34*A,lt=Z*(.24-.1*w.run*c);Bt.set(lt*kr+Z*.02*A-Z*.1*w.run*c,-Math.cos(At)*kr-Math.cos(At+rt)*ta,-Math.sin(At)*kr-Math.sin(At+rt)*ta).multiplyScalar(.985).applyEuler(new cn(J*.55,B*.7,0)).add(Tt)}y>.01&&Bt.lerp(O[it].clone().add(Gt(Z*.09,.3,-.02)),y*.9),F>.01&&it===1&&!s&&Bt.lerp(Et(.075,1.6,-.215),Math.min(1,F*1.15)),h?Bt.set(Z*.14+Math.sin(r.time*.7+it)*.015,.86+(it?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):s&&Bt.set(Z*.17,.66,-.26),d>.01&&it===1&&Bt.lerp(O[1].clone().add(Gt(.1,.14,.12)),d),f>.01&&Bt.lerp(Gt(Z*.6,.34+.22*Z,-.25),f);let $t=l?Gt(Z*(.3+.5*(it?F:0)),-.35,.85):Gt(Z*.75,-.55,.45),D=this.joint(Tt,Bt,kr,ta,$t),C=Gt(Z*ri[0],ri[1],0),$=D.clone().sub(Tt.clone().add(Bt).multiplyScalar(.5));$.length()<.02&&$.copy($t),$.normalize().negate(),ct(le.ua[it],Vn(Ti,Z),an(C,Ce),Tt,an(Gt().subVectors(D,Tt),$));let vt=Gt().subVectors(Bt,D).normalize();ct(le.fa[it],Vn(ci,Z),an(C,Ce),D,an(vt,$));let pt=Bt.clone().addScaledVector(vt,.065),Pt=s?Gt(Z*.06,-.25,-1):Gt(Z*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===Z?.62*M:0));ct(le.pole[it],[0,0,0],mt,pt,new De().setFromUnitVectors(K,Pt.normalize().negate()))})}bone(t,e,n,s,r){let o=r.clone().multiply(n.clone().invert());this.m[t].compose(s,o,Yy).multiply(new re().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,s){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=y=>new re().multiplyMatrices(r.matrixWorld,this.m[y]);this.rag=new Rc(Jy.map(([y,w])=>Gt(...w).applyMatrix4(S(y))),t,s??t.hard??6,n,this.scale,le.ski.map(S)),this.rise=0}let d=this.rag;d.step(e),r.quaternion.identity();let f=1/this.scale,v=d.p.map(S=>S.clone().sub(r.position).multiplyScalar(f)),m=Gt().subVectors(v[1],v[0]).normalize(),g=d.front(9,10),x=d.front(3,4),_=m.clone().negate();this.bone(le.pelvis,[0,.95,0],es,v[0],an(_,g)),this.bone(le.chest,[0,1.42,0],es,v[1],an(_,x));let M=Gt().subVectors(v[1],v[2]).normalize().lerp(_,.35),b=Gt(0,.078,0).applyQuaternion(an(_,x)).add(v[1]);this.bone(le.head,[0,1.52,0],es,b,an(M,x)),this.eye.copy(v[2]),[-1,1].forEach((S,y)=>{let w=Gt().subVectors(v[11+y],v[9+y]),E=Gt().subVectors(v[13+y],v[11+y]),A=g.clone().addScaledVector(m,.4),P=E.clone().normalize(),N=g.clone().addScaledVector(P,-g.dot(P));N.lengthSq()<.02&&N.copy(m),N.normalize(),this.bone(le.th[y],[S*Xs,.93,0],an(Gt(S*.003,-.41,0),Gt(0,0,-1)),v[9+y],an(w,A)),this.bone(le.sh[y],[S*.098,.52,0],an(Gt(S*.002,-.405,.03),Gt(0,0,-1)),v[11+y],an(E,N));let I=an(P.clone().addScaledVector(N,-.16),N),F=v[13+y].clone().sub(Gt(...ea).applyQuaternion(I));this.bone(le.foot[y],[S*.1,0,0],es,F,I);let O=Gt().subVectors(v[5+y],v[3+y]),k=Gt().subVectors(v[7+y],v[5+y]),z=Gt(S*ri[0],ri[1],0),q=v[3+y].clone().add(v[7+y]).multiplyScalar(.5).sub(v[5+y]);q.lengthSq()<.001&&q.copy(x),this.bone(le.ua[y],Vn(Ti,S),an(z,Gt(0,0,-1)),v[3+y],an(O,q)),this.bone(le.fa[y],Vn(ci,S),an(z,Gt(0,0,-1)),v[5+y],an(k,q));let T=v[7+y].clone().addScaledVector(k.clone().normalize(),.065),L=d.tips[y].p.clone().sub(r.position).multiplyScalar(f).sub(T).normalize();this.bone(le.pole[y],[0,0,0],es,T,new De().setFromUnitVectors(Gt(0,-1,0),L));let X=d.skis[y];if(d.t<X.at)this.bone(le.ski[y],[0,0,0],es,F,I);else{let J=Gt().subVectors(X.p[0],X.p[1]).normalize(),ut=an(X.up.clone().negate(),J),B=X.p[1].clone().addScaledVector(J,.9*this.scale).sub(r.position).multiplyScalar(f);B.addScaledVector(X.up,-.02);let tt=Gt().crossVectors(J,X.up).normalize(),at=Gt().crossVectors(tt,J);ut.setFromRotationMatrix(new re().makeBasis(tt,at,J.clone().negate())),this.bone(le.ski[y],[0,0,0],es,B,ut)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new re().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=Gt(),c=Gt(),h=Gt(),u=new De,p=new De;this.m.forEach((d,f)=>{let v=Zy[f],m=new re().multiplyMatrices(o,this.from[f]),g=Gt(...v).applyMatrix4(m),x=Gt(...v).applyMatrix4(d);m.decompose(l,u,h),d.decompose(c,p,h),this.bone(f,v,es,x.lerp(g,a),p.slerp(u,a))})}planted(){this.set.x=3;let t=(e,n,s,r,o,a)=>this.m[e].compose(Gt(n,s,r),new De().setFromEuler(new cn(o,0,a)),Gt(1,1,1));t(le.ski[0],-.08,.7,.05,1.42,.02),t(le.ski[1],.09,.72,.02,1.44,-.03),t(le.pole[0],.42,.92,0,.05,.02),t(le.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new Ae,s=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(s.array.length),c=new Float32Array(l.length),h=Gt(),u=Gt(),p=Gt();for(let d=0;d<s.count;d++){u.set(0,0,0),p.set(0,0,0);for(let f=0;f<4;f++){let v=a[d*4+f];if(!v)continue;let m=this.m[o[d*4+f]];u.addScaledVector(h.fromBufferAttribute(s,d).applyMatrix4(m),v),p.addScaledVector(h.fromBufferAttribute(r,d).transformDirection(m),v)}l.set([u.x,u.y,u.z],d*3),p.normalize(),c.set([p.x,p.y,p.z],d*3)}if(n.setAttribute("position",new je(l,3)),n.setAttribute("normal",new je(c,3)),n.setAttribute("aBind",s),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let d=[],f=t.index.array,v=t.attributes.aMat.array;for(let m=0;m<f.length;m+=3){let g=v[f[m]];g!==7&&g!==8&&!(g===9&&s.getY(f[m])<.2)&&d.push(f[m],f[m+1],f[m+2])}n.setIndex(d)}return n}},Lc=class{constructor(t,e,n,s){this.max=s;let r=n.clone(),o=a=>new wn(new Float32Array(s*a),a).setUsage(Mi);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new Ni(r,new xe({glslVersion:Ee,side:me,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:Vp("inst"),fragmentShader:Gp("inst")}),s),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=_s.map(a=>a.map(Gu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,s=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,s[0].r,s[0].g,s[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var Yn=(i,t,e)=>Math.min(e,Math.max(t,i)),Vr=i=>Math.atan2(Math.sin(i),Math.cos(i)),Oc=1/60,Qy=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],Hu=class{constructor(t,e,n=e%4){this.w=t,this.s=new Ur(t),this.seed=e*7919+13,this.level=n,this.k=Qy[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=bi(e),s=0,r=0,o=1e9,a=0,l=0;for(let c=0;c<n;c+=8,r++){let h=Ke(e,c),u=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,d=>{Math.hypot(this.w.tx[d]-h[0],this.w.tz[d]-h[1])<4.5&&(p=!0)}),p||s++,o-u<.35?l+=8:l=0,o=Math.min(o,u),a=Math.max(a,u-o,l>(t.d==="easy"?90:40)?9:0)}t.open=s/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=bi(n),this.run=t,this.at=e;let s=this.r(-4,4),r=Ke(n,e),o=Ke(n,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=s,this.gates=this.w.parks.filter(u=>u.run===t.name).map(u=>u.at),this.park=null;let c=this.level&&this.w.parks.find(u=>u.run===t.name);if(c&&this.r()<.6){let u=c.lines.length;this.park={from:c.at,to:c.to+40,off:c.lines[Math.min(u-1,this.level-1)].off},c.rails?.all.length&&this.level>1&&this.r()<.45&&(this.park={...this.park,off:c.rails.off,rails:c.rails.all})}if(!this.park){let u=this.w.parks.find(p=>p.run===t.name&&p.rails?.all.length);u&&(this.park={from:u.at,to:u.to+10,off:u.rails.off+(s<0?-3.8:3.8)})}this.s.reset(r[0]-(o[1]-r[1])/a*s,r[1]+(o[0]-r[0])/a*s,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let h=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*h,this.s.vz=-Math.cos(l)*h,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,s){let r=Math.sin(n),o=-Math.cos(n),a=this.w,l=t,c=e;for(let h=2;h<=s;h+=2){let u=t+r*h,p=e+o*h,d=!1;if(a.eachTree(u,p,1.7,f=>{Math.hypot(a.tx[f]-u,a.tz[f]-p)<1.9&&(d=!0)}),d||a.ropes&&a.ropes.cross(l,c,u,p)||a.liftHit&&a.liftHit(u,p,1.1)||a.slow&&a.slow.near(u,p)||a.postHit(u,p,.8)||!this.line2&&a.railHit(u,p,.8))return h;l=u,c=p}return s+1}step(t){let e=this.s,n=Oc,s=1e9,r=this.at;for(let k=this.at-6;k<this.at+24;k+=6){let z=Ke(this.line,Yn(k,0,this.L)),q=Math.hypot(z[0]-e.x,z[1]-e.z);q<s&&(s=q,r=Yn(k,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,c=Ke(this.line,Math.min(this.L,r+9+l*1.2)),h=Ke(this.line,Math.min(this.L,r+14+l*1.2)),u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,p=c[0]-(h[1]-c[1])/u*a,d=c[1]+(h[0]-c[0])/u*a,f=this.w.slope(e.x,e.z,6),v=Math.hypot(...f),m=Math.atan2(p-e.x,-(d-e.z));if(this.line2=null,o&&o.rails)for(let k of o.rails){let[z,q]=ks(k,e.x,e.z);if(!(z>k.len)){e.rail||z>-24&&Math.abs(q)<Math.max(.7,-z*.3)?(this.line2=k,m=Vr(k.yaw-Math.atan2(q,6))):z>-8&&(m=Vr(k.yaw+Math.atan2((q<0?-3:3)-q,8)));break}}this.ph+=l/this.turn*Math.PI*n*(1+.25*Math.min(1,v));let g=this.max*(v>.5?.8:1),x=Yn((l-g)/(this.max*.35),-1,1),_=Yn((o?.16:this.swing)*(1+.55*x)*Yn(.35+v*2.2,.3,1.15),.12,1.25)*Yn(l/4,0,1)*(this.gates.some(k=>r>k-26&&r<k+6)?.3:1),M=Math.sin(this.ph),b=this.line2?m:m+(M+.16*Math.sin(this.ph*3))*_,S=Yn(6+l*1.7,8,32),y=this.clear(e.x,e.z,b,S);if(y<=S){let k=b,z=y-0;for(let q of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let T=this.clear(e.x,e.z,b+q,S),L=T-Math.abs(q)*2.5-Math.abs(Vr(b+q-m))*2;L>z&&(z=L,k=b+q,y=T)}b=k}let w=Math.sin(e.yaw),E=-Math.cos(e.yaw),A=0;for(let k of t){if(k===e)continue;let z=k.x-e.x,q=k.z-e.z,T=Math.hypot(z,q),L=z*w+q*E,X=-z*E+q*w,J=5+l*.8;T<J&&L>0&&(b-=Math.sign(X||1)*(1-T/J)*.9*Yn(1.6-Math.abs(X)/3,0,1),Math.abs(X)<1.6&&T<3+l*.4&&(A=1))}this.next-=n,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n,this.line2&&(this.stop=Math.min(this.stop,0));let P=this.stop>0||!!A&&l>2;if(this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?b=this.out??=e.clearWay():this.out=void 0,this.stuck>1.8+1.4*(this.pushes||0)&&this.free>0&&!e.air){this.pushes=(this.pushes||0)+1;let k=this.out,z=-1;for(let q of[0,.5,-.5,1,-1]){let T=this.clear(e.x,e.z,this.out+q+(this.pushes>1?.25:0),14)-Math.abs(q)*2;T>z&&(z=T,k=this.out+q+(this.pushes>1?.25:0))}e.vx=Math.sin(k)*2.8,e.vz=-Math.cos(k)*2.8}l>3&&(this.pushes=0);let N=Vr(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let I=P&&l<1.2||e.air&&e.airT>.3?0:Yn(Vr(b-e.yaw)*1.5-N*.16,-1,1);this.steer+=Yn(I-this.steer,-this.k.hands*n,this.k.hands*n);let F=y<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:P||F||l>g*1.4&&!this.k.wedge,tuck:!P&&l<2.4};let O=this.k.wedge?Yn(.55+(l-this.max)*.4,.35,1)*Yn((l-1.6)/1.6,0,1):0;if(e.wedge+=(O-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let k=Math.exp(-n*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=k,e.vy*=k,e.vz*=k}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(k=>k.type==="crash").length}},t_=new re,Xp=new H,qp=new H,na=new H,ia=new H,zc=class{constructor(t,e,n,s,r){this.w=t,this.group=new $e,this.list=[],this.acc=0;for(let p=0;p<r;p++){let d=new Hu(t,p+1,[1,2,3,0,2,1,3][p%7]),f=new Ai(e,n,{outfit:_s[(p+1)%_s.length],low:!0,scale:.9+p*13%9*.018});f.up=new H(0,1,0),f.root.visible=!1,this.group.add(f.root),s.add(f.shadow),this.list.push({r:d,h:f,p:{}})}let[,o,a]=Nc(),l=(p,d,f,v=!0)=>{let m=new Ai(e,n,{});return m.pose.time=2,m.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:d},{},1,p),m.bake(f,v)},c=(p,d)=>{let f=new Lc(e,n,p,d);return this.group.add(f.mesh),f},h=l(!0,!1,a),u=l(!1,!1,a);this.sit=[c(l(!0,!1,o),8),c(h,90)],this.stand=[c(l(!1,!1,o),6),c(u,60)],this.dim=[c(h,24),c(u,24)],this.work=c(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,d,f)=>{f<60&&this.dim[0].add(p,d),(f<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,d)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,n){let{r:s}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[s.r(0,r.length)|0],l=a.line[s.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!s.suits(a)||(a.L||=bi(a.line))<120)continue;let h=s.r(0,a.L-60),u=a.line;this.w.base(...u[0])<this.w.base(...u.at(-1))&&(u=[...u].reverse());let p=Ke(u,h),d=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(d<22||d>330)&&(ia.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&d<130&&n.containsPoint(ia))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(f=>f!==t&&f.r.live&&Math.hypot(f.r.s.x-p[0],f.r.s.z-p[1])<14))){s.start(a,h),t.h.up.set(...s.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let s=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),...this.friends||[],e];for(;this.acc>=Oc;){this.acc-=Oc;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(s);let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l);if(c<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-o.vx,e.vz-o.vz),u=c?a/c:1,p=c?l/c:0;e.x+=u*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),o.crash("",h),o.vx-=u*2,o.vz-=p*2)}}}}update(t,e,n,s,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,s),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/Oc,c=o.p,h=o.h,u=c.x+(a.x-c.x)*l,p=c.y+(a.y-c.y)*l,d=c.z+(a.z-c.z)*l,f=c.yaw+Vr(a.yaw-c.yaw)*l,v=Math.hypot(u-n.x,p-n.y,d-n.z);ia.set(u,p+.9,d);let m=s.intersectsSphere(new Qn(ia.clone(),2));if(h.root.visible=m||v<40,!h.root.visible){h.sync();continue}if(qp.set(...a.air?[0,1,0]:a.n),h.up.lerp(qp,1-Math.exp(-t*(a.air?2:12))).normalize(),na.set(Math.sin(f),0,-Math.cos(f)),na.addScaledVector(h.up,-na.dot(h.up)).normalize(),Xp.crossVectors(na,h.up),h.root.quaternion.setFromRotationMatrix(t_.makeBasis(Xp,h.up,ia.copy(na).negate())),h.root.position.set(u,p+.02,d),(v<260||a.down>0)&&(h.update(a,o.r.inp,t),h.tumble(a,t,this.w)),r&&v<70&&!a.air){let g=a.speed,x=(a.down>0?g*.35:(a.slip*1.5+a.carve*3*Yn((g-5)/9,0,1))*Yn(g/6,0,1))*t*22,_=Math.cos(f),M=Math.sin(f),b=a.slip>.8?Math.sign(a.vx*_+a.vz*M):-Math.sign(a.edge);for(let S=0;S<x+Math.random()-.5;S++){let y=(Math.random()-.7)*1.4;r.add(u+_*b*.2+M*y,p+.05,d+M*b*.2-_*y,a.vx*.45+_*b*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+M*b*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=Nc()[v<9?0:v<55?1:2],h.mesh.visible=m,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let s=new re,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,c],h)=>{if(h%10===3)return;let u=Math.hypot(o-e.x,a-e.z);u>260||(s.makeRotationY(l).setPosition(o,n.y(o,a)+.02,a),u<60&&this.dim[1].add(s,h*5+1),(u<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(s,h*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],c=l[0]-o.dz*4.45,h=l[1]+o.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(s.copy(new re().makeRotationY(o.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(o=>o.end()),this.work.end()}};var ns=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],e_=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],kc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",Fc[0],Dc[1],Uc[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},Wu=[["Jacket",0,ns],["Second colour",1,ns],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,ns],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,ns],["Goggles",5,Fc],["Neck warmer",4,ns],["Gloves",10,ns],["Boots",9,ns],["Skis",8,ns],["Skin",6,Dc],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,Uc],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function Gr(i){let t={...kc,c:[...kc.c]};if(!i||typeof i!="object")return t;Array.isArray(i.c)&&i.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of Wu)typeof e=="string"&&n.some(s=>s[1]===i[e])&&(t[e]=i[e]);return t}function Yp(i=Math.random){let t={...kc,c:[...kc.c]},e=n=>n[i()*n.length|0];for(let[,n,s]of Wu)typeof n=="string"?t[n]=e(s)[1]:t.c[n]=e(s);return t}function Zp(i,t,e){i.replaceChildren();let n=[];for(let[r,o,a]of Wu){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),a.forEach((u,p)=>{let d=document.createElement("button"),f=Array.isArray(u)?u[1]:u;d.type="button",Array.isArray(u)?d.textContent=u[0]:(d.className="sw",d.style.background=u,d.setAttribute("aria-label",`${r}: ${a===ns?e_[p]:"choice "+(p+1)}`)),d.onclick=()=>{typeof o=="string"?t[o]=f:t.c[o]=f,s(),e(t)},n.push(()=>d.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===f))),h.append(d)}),i.append(l)}let s=()=>n.forEach(r=>r());return s(),s}var sa=yn.lodges,hi=2.4,oi=2.6,Xu=.4,qu=class{constructor(t,e){this.w=t,this.real=e.name,this.name=sa[e.name];let n=e.p,s=0;for(let d=0;d<n.length;d++){let f=n[(d+1)%n.length];s+=n[d][0]*f[1]-f[0]*n[d][1]}this.pts=s>0?n:[...n].reverse(),this.area=Math.abs(s)/2;let r=this.pts,o=r.length,a=r.map(d=>d[0]),l=r.map(d=>d[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((d,f)=>d+f)/o,l.reduce((d,f)=>d+f)/o];let c=-1e9;for(let d=this.box[0]-1;d<=this.box[2]+1;d++)for(let f=this.box[1]-1;f<=this.box[3]+1;f++)Gs(d,f,r)&&(c=Math.max(c,t.y(d,f)));for(let d of r)c=Math.max(c,t.y(...d));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((d,f)=>{let v=r[(f+1)%o],m=Math.hypot(v[0]-d[0],v[1]-d[1]),g=(v[0]-d[0])/m,x=(v[1]-d[1])/m;return{a:d,l:m,dx:g,dz:x,ox:x,oz:-g}});let h=null;for(let d of this.edges)if(!(d.l<4.5))for(let f of[.5,.3,.7]){let v=d.l*f;if(v<2||d.l-v<2)continue;let m=0;for(let g=1;g<9;g+=1){let x=this.fy-t.y(d.a[0]+d.dx*v+d.ox*g,d.a[1]+d.dz*v+d.oz*g);m+=x<0?-x*9:x,(this.w.info.buildings.some(_=>_!==e&&Gs(d.a[0]+d.dx*v+d.ox*g,d.a[1]+d.dz*v+d.oz*g,_.p))||Gs(d.a[0]+d.dx*v+d.ox*g,d.a[1]+d.dz*v+d.oz*g,r))&&(m+=50)}(!h||m<h.bad)&&(h={e:d,u:v,bad:m})}let u=h.e,p=h.u;this.door={e:u,u:p,x:u.a[0]+u.dx*p,z:u.a[1]+u.dz*p},this.rampEnd=oi;for(let d=oi;d<26&&(this.rampEnd=d,!(this.fy-(d-oi)*Xu<=t.y(this.door.x+u.ox*d,this.door.z+u.oz*d)+.02));d+=.25);this.solid=[],this.segs=[];for(let d of this.edges)d===u?this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*(p-hi/2),d.a[1]+d.dz*(p-hi/2)],[d.a[0]+d.dx*(p+hi/2),d.a[1]+d.dz*(p+hi/2),d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]):this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]);this.furnish()}in(t,e){return Gs(t,e,this.pts)}local(t,e){let n=this.door.e,s=t-this.door.x,r=e-this.door.z;return[s*n.dx+r*n.dz,s*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,s]=this.local(t,e);return Math.abs(n)>1.9||s<-.4||s>this.rampEnd?-1e9:s<oi?this.fy:this.fy-(s-oi)*Xu}furnish(){let t=[...this.edges].sort((v,m)=>m.l-v.l),e=this.door.e,n=(v,m,g)=>[v.a[0]+v.dx*m-v.ox*g,v.a[1]+v.dz*m-v.oz*g],s=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],o=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let a=(v,m,g,x,_,M,b)=>{this.items.push({kind:v,x:m,z:g,ry:x,w:_,d:M,...b}),this.solid.push([m,g,Math.cos(x),-Math.sin(x),_/2,M/2])},l=n(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],s(r)+Math.PI,2.6,1.1);let c=Math.min(6,o.l*(r===o?.38:.6)),h=n(o,o.l*(r===o?.72:.5),1.75);this.bar=[h[0],h[1]],a("bar",h[0],h[1],s(o)+Math.PI,c,.75),this.seats=[];let u=s(t[0]),p=t[0].dx,d=t[0].dz,f=60;for(let v=-f;v<=f;v+=3.5)for(let m=-f;m<=f;m+=3.1){let g=this.c[0]+p*v-d*m,x=this.c[1]+d*v+p*m;if(!this.in(g,x))continue;let _=this.edges.every(S=>{let y=(g-S.a[0])*S.dx+(x-S.a[1])*S.dz,w=Math.abs((g-S.a[0])*S.ox+(x-S.a[1])*S.oz);return y<-1||y>S.l+1||w>1.7}),[M,b]=this.local(g,x);if(Math.abs(M)<2.2&&b>-4&&(_=!1),(Math.hypot(g-l[0],x-l[1])<2.9||Math.abs((g-h[0])*o.dx+(x-h[1])*o.dz)<c/2+1&&Math.abs((g-h[0])*o.ox+(x-h[1])*o.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){a("table",g,x,u,1.9,1.75);for(let S of[-1,1])for(let y of[-.45,.45])this.seats.push([g+p*y-d*S*.72,x+d*y+p*S*.72,Math.atan2(d*S,p*S)])}}}block(t,e,n=.3){for(let s=0;s<2;s++){for(let[r,o,a,l]of this.segs){let c=a-r,h=l-o,u=Math.min(1,Math.max(0,((t-r)*c+(e-o)*h)/(c*c+h*h))),p=t-r-c*u,d=e-o-h*u,f=Math.hypot(p,d),v=n+.16;f<v&&f>1e-6&&(t+=p/f*(v-f),e+=d/f*(v-f))}for(let[r,o,a,l,c,h]of this.solid){let u=t-r,p=e-o,d=u*a+p*l,f=-u*l+p*a,v=c+n-Math.abs(d),m=h+n-Math.abs(f);if(v>0&&m>0)if(v<m){let g=Math.sign(d||1)*v;t+=a*g,e+=l*g}else{let g=Math.sign(f||1)*m;t-=l*g,e+=a*g}}}return[t,e]}},n_=(i,t)=>new Lt(i,t),i_={leg:.5,lean:0,edge:0,crouch:0,down:0},Bc=class{constructor(t,e,n){this.group=new $e,this.list=t.info.buildings.filter(x=>sa[x.name]).map(x=>new qu(t,x)),this.fireU={value:new H(0,-1e4,0)},this.casters=[];let s=Ln(e,n,{side:me}),r=this.inner(e,n),o=[],a=[],l=[],c="#352a21",h="#7d7a74",u="#b08d66",p="#86694c",d="#f3f6fb",f="#26282b";for(let x of this.list){let _=vs[x.real]||Rr,M=_.wall,b=_.trim,S=_.deck||"#8a6644",y=x.fy,w=y+x.H,E=(L,X,J,ut)=>xt(L.a[0]+L.dx*X+L.ox*J,ut,L.a[1]+L.dz*X+L.oz*J,0,Math.atan2(-L.dz,L.dx));for(let L of x.edges){let X=[];L===x.door.e&&X.push([x.door.u-hi/2,x.door.u+hi/2,0,2.5]);let J=Math.floor((L.l-1)/3.1);for(let K=0;K<J;K++){let ct=(K+.5)*L.l/J;X.some(mt=>ct+1.3>mt[0]&&ct-1.3<mt[1])||X.push([ct-(_.tall?1.3:1.05),ct+(_.tall?1.3:1.05),_.tall?.35:.95,_.tall?3.7:2.75])}X.sort((K,ct)=>K[0]-ct[0]);let ut=(K,ct,mt,zt)=>{if(ct-K<.01||zt-mt<.01)return;let Et=(K+ct)/2,wt=(mt+zt)/2;o.push([Q(ct-K,zt-mt,.14),M,E(L,Et,.08,wt)]),a.push([Q(ct-K,zt-mt,.12),u,E(L,Et,-.06,wt)])},B=0;for(let K of X){ut(B,K[0],y,w),ut(K[0],K[1],y,y+K[2]),ut(K[0],K[1],y+K[3],w),B=K[1];let ct=K[1]-K[0],mt=(K[0]+K[1])/2;if(K[2]){l.push([new yi(ct,K[3]-K[2]),"#ffffff",E(L,mt,.05,y+(K[2]+K[3])/2)]);for(let zt of[-1,0,1])o.push([Q(.09,K[3]-K[2],.26),b,E(L,mt+zt*ct/2,.03,y+(K[2]+K[3])/2)]);for(let zt of[K[2],K[3]])o.push([Q(ct+.2,.1,.34),b,E(L,mt,.05,y+zt)])}else for(let zt of[-1,1])o.push([Q(.18,2.6,.36),b,E(L,mt+zt*(ct/2+.05),.02,y+1.25)]),o.push([Q(1.1,2.4,.07),_.doors||"#8b3a22",E(L,mt+zt*(ct/2+.12),.72,y+1.2).multiply(xt(0,0,0,0,zt*1.45))])}ut(B,L.l,y,w);let tt=K=>y-x.w.y(L.a[0]+L.dx*K+L.ox,L.a[1]+L.dz*K+L.oz),at=6;for(let K=0;K<=L.l;K+=1.5)at=Math.max(at,tt(K)+1.2);o.push([Q(L.l+.3,at,.3),h,E(L,L.l/2,.02,y-at/2)]),yn.village&&vs[x.real]&&this.base(_,L,y,tt,E,o),o.push([Q(L.l+.2,.3,.3),b,E(L,L.l/2,.1,w)]);for(let K=y+.95+.24;K<w-.2;K+=.24){let ct=0;for(let mt of[...X,[L.l,L.l,0,9]])!(K>y+mt[2]&&K<y+mt[3])&&mt[0]<L.l||(mt[0]-ct>.05&&o.push([Q(mt[0]-ct,.025,.05),b,E(L,(ct+mt[0])/2,.16,K)]),ct=mt[1])}{let K=L===x.door.e?[[0,x.door.u-hi/2-.2],[x.door.u+hi/2+.2,L.l]]:[[0,L.l]];for(let[ct,mt]of K)if(_.skirt){o.push([Q(mt-ct,.92,.1),_.skirt,E(L,(ct+mt)/2,.17,y+.46)]);for(let zt=ct+.1;zt<mt;zt+=.2)o.push([Q(.06,.92,.05),"#7f807c",E(L,zt,.24,y+.46)])}if(_.stone&&L===x.door.e)for(let ct of[-1,1])o.push([Q(1.3,2.9,.7),"#a58a68",E(L,x.door.u+ct*(hi/2+.85),.3,y+1.45)],...[0,1,2,3,4,5,6].map(mt=>[Q(.34+mt*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][mt%3],E(L,x.door.u+ct*(hi/2+.5+mt*5%4*.22),.68,y+.3+mt*.37)]));_.stone&&L===x.door.e&&o.push([Q(hi+3.6,.22,1.9),b,E(L,x.door.u,.8,y+3)],[Q(hi+3.4,.16,1.8),d,E(L,x.door.u,.8,y+3.2)])}if(x.roofY-w>.5&&(o.push([Q(L.l+.1,x.roofY-w,.2),M,E(L,L.l/2,.05,(x.roofY+w)/2)]),x.roofY-w>2.4))for(let K=2;K<L.l-1;K+=3.1)o.push([Q(1.7,1.3,.1),"#2c3f54",E(L,K,.13,w+1.6)]);if(!_.tight)for(let K=.3;K<L.l;K+=1.6)o.push([Q(.18,.2,1),b,E(L,K,.5,x.roofY-.12)])}let A=Gn.triangulateShape(x.pts.map(L=>n_(L[0],L[1])),[]),P=(L,X,J,ut,B)=>{let tt=[],at=[];for(let ct of A)for(let mt of ct){let zt=x.pts[mt],Et=Math.hypot(zt[0]-x.c[0],zt[1]-x.c[1]);tt.push(zt[0]+(zt[0]-x.c[0])/Et*X,L,zt[1]+(zt[1]-x.c[1])/Et*X),at.push(0,B,0)}let K=new Ae;K.setAttribute("position",new ee(tt,3)),K.setAttribute("normal",new ee(at,3)),J.push([K,ut])};P(y,0,a,p,1),P(w,0,a,"#94775a",-1);let N=wc(x.real,x.pts,x.roofY);if(o.push(...N.out),N.flat&&(P(x.roofY,_.tight?.1:1,o,c,-1),P(x.roofY+.55,_.tight?.15:1.05,o,d,1)),N.flat)for(let L=0;L<x.pts.length;L++){let X=tt=>{let at=Math.hypot(tt[0]-x.c[0],tt[1]-x.c[1]);return[tt[0]+(tt[0]-x.c[0])/at*(_.tight?.12:1.02),tt[1]+(tt[1]-x.c[1])/at*(_.tight?.12:1.02)]},J=X(x.pts[L]),ut=X(x.pts[(L+1)%x.pts.length]),B=Math.hypot(ut[0]-J[0],ut[1]-J[1]);o.push([Q(B,.56,.1),_.tight?b:d,xt((J[0]+ut[0])/2,x.roofY+.28,(J[1]+ut[1])/2,0,Math.atan2(-(ut[1]-J[1]),ut[0]-J[0]))])}let I=[...x.edges].sort((L,X)=>X.l-L.l)[0],F=Math.atan2(-I.dz,I.dx);for(let L of x.items)L.kind==="table"&&a.push([be(.02,.02,.9,5),f,xt(L.x,w-.45,L.z)],[be(.1,.24,.2,12),"#ffdf9e",xt(L.x,w-.95,L.z)]);let O=x.door,k=O.e,z=x.rampEnd-oi,q=(L,X,J,ut,B,tt=0)=>o.push([ut,B,E(k,O.u+L,X,J).multiply(xt(0,0,0,tt))]);q(0,oi/2,y-.1,Q(3.8,.2,oi),S);for(let L of[-1.7,1.7])q(L,oi-.15,y-1.6,Q(.2,3.1,.2),c);let T=Math.max(1,Math.round(z/.38));for(let L=0;L<T;L++)q(0,oi+(L+.5)*z/T,y-(L+.5)*z/T*Xu-.1,Q(3.4,.2,z/T+.03),S);for(let L of[-1.85,1.85]){q(L,oi/2,y+1,Q(.09,.09,oi),b);for(let X=.2;X<=oi;X+=1.1)q(L,X,y+.5,Q(.09,1,.09),b)}q(3.4,1.1,x.w.y(O.x+k.dx*3.4+k.ox*1.1,O.z+k.dz*3.4+k.oz*1.1)+1,Q(2.2,.1,.1),c);for(let L=0;L<7;L++)q(2.5+L*.3,1.2,x.w.y(O.x+k.dx*3.4+k.ox*1.1,O.z+k.dz*3.4+k.oz*1.1)+.85,Q(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][L],-.12);for(let L of x.items){let X=xt(L.x,y,L.z,0,L.ry),J=(ut,B,...tt)=>a.push([ut,B,X.clone().multiply(xt(...tt))]);if(L.kind==="table"){J(Q(1.9,.07,.82),"#b98550",0,.76,0);for(let ut of[-.75,.75])J(Q(.1,.74,.6),c,ut,.37,0);for(let ut of[-.72,.72]){J(Q(1.8,.06,.32),"#a87342",0,.46,ut);for(let B of[-.7,.7])J(Q(.08,.44,.26),c,B,.22,ut)}J(be(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),J(be(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(L.kind==="fire"){J(Q(2.6,1.6,.35),h,0,.8,-1*-.45);for(let B of[-1.02,1.02])J(Q(.56,1.35,.95),h,B,.67,0);J(Q(2.7,.5,1.05),"#837e76",0,1.55,0),J(Q(2.9,.12,1.2),c,0,1.86,0),J(Q(1.9,x.H-1.9,.8),h,0,1.9+(x.H-1.9)/2,0),J(Q(1.5,.1,.9),"#23201e",0,.05,0);for(let B of[-.2,0,.2])J(be(.075,.075,.95,8),"#2d1c12",B*.4,.18+Math.abs(B)*.3,B,0,0,Math.PI/2+B);J(Q(3,.02,2),"#7c2620",0,.015,-2)}if(L.kind==="bar"){J(Q(L.w,1.02,.6),"#5c3a22",0,.51,0),J(Q(L.w+.2,.07,.8),"#c08c55",0,1.06,0),J(Q(L.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),J(Q(L.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let ut=-L.w*.4;ut<L.w*.4;ut+=.32)J(be(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(ut*7))%4],ut,1.87,1.55),J(be(.06,.05,.11,10),"#f4f1ea",ut,2.25,1.55);J(Q(.5,.42,.4),"#b9bec2",L.w*.28,1.3,.1);for(let ut of[-.3,-.1,.1])J(be(.05,.042,.1,10),"#e9e4d8",ut,1.15,-.12);for(let ut=-L.w*.4;ut<=L.w*.4;ut+=.8)J(be(.17,.17,.06,12),c,ut,.74,-.85),J(be(.03,.03,.72,6),f,ut,.37,-.85)}}this.sign(x,e),this.flame(x,e)}let v=new he(ze(o),s),m=new he(ze(a),r);v.frustumCulled=m.frustumCulled=!1,this.group.add(v,m),this.casters.push(v,m);let g=new he(ze(l),new xe({glslVersion:Ee,side:me,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));g.frustumCulled=!1,g.renderOrder=3,this.group.add(g),this.people=[0,1,2,3,4,5].map(x=>{let _=new Ai(e,n,{outfit:_s[(x*3+2)%_s.length],tone:(x*.31+.1)%1,hair:x%2,low:!0});return _.gear(!1),_.indoor(1),_.root.visible=!1,this.group.add(_.root),_}),this.at=null}base(t,e,n,s,r,o){let a=Math.max(1,Math.floor((e.l-.6)/3.1)),l=e.l/a;for(let c=0;c<a;c++){let h=(c+.5)*l,u=Math.min(s(h-l/2+.1),s(h),s(h+l/2-.1));if(t.lower&&u>3.1){o.push([Q(l+.02,2.75,.12),t.wall,r(e,h,.2,n-1.45)]);for(let f=.4;f<2.7;f+=.3)o.push([Q(l,.025,.05),t.trim,r(e,h,.27,n-f)]);o.push([Q(1.9,1.35,.08),"#22384a",r(e,h,.27,n-1.45)]);for(let f of[-1,0,1])o.push([Q(.1,1.45,.14),t.trim,r(e,h+f*.95,.3,n-1.45)]);for(let f of[-.7,.7])o.push([Q(2.05,.11,.16),t.trim,r(e,h,.3,n-1.45+f)]);o.push([Q(l+.02,.2,.2),t.trim,r(e,h,.24,n-2.85)])}let p=t.lower&&u>3.1?3:.1,d=Math.max(s(h-l/2),s(h+l/2))+.2;for(let f=p+.2,v=0;f<d;f+=.42,v++)for(let m=v%2*.45;m<l-.3;m+=.95){let g=Math.abs(Math.sin((e.a[0]+h+m)*12.9+v*78.2)*43758.5)%1,x=.5+g*.42;o.push([Q(x,.36,.08),["#8d8069","#a3947a","#6f6759","#93897c","#7b6a55"][g*5|0],r(e,Math.min(e.l-x/2,h-l/2+m+.47),.18+g*.04,n-f)])}}}inner(t,e){return new xe({glslVersion:Ee,side:me,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye}${Bi} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let s=n.getContext("2d");s.fillStyle="#33210f",s.fillRect(0,0,1024,160),s.strokeStyle="#d9b27c",s.lineWidth=8,s.strokeRect(10,10,1004,140),s.fillStyle="#f4e3c3",s.font="700 88px Georgia,serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t.name,512,84);let r=new Ps(n);r.anisotropy=8;let o=t.door.e,a=new he(new yi(4.2,.66),new xe({glslVersion:Ee,side:me,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Ye} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),s=new he(new yi(1.15,.95),new xe({glslVersion:Ee,side:me,transparent:!0,depthWrite:!1,blending:Uo,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));s.position.set(n.x,t.fy+.6,n.z),s.rotation.y=n.ry,s.renderOrder=4,this.group.add(s)}near(t,e,n=22){return this.list.find(s=>t>s.box[0]-n&&t<s.box[2]+n&&e>s.box[1]-n&&e<s.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(i_,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((s,r)=>{let o=n&&n.seats[(r*5+1)%n.seats.length];s.root.visible=!!o,o&&(s.root.position.set(o[0],n.fy,o[1]),s.root.rotation.y=o[2],s.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},Vc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let s=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return s;let o=r.floor(t,e);return r.in(t,e)||o>s?o:s}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let s=(e.walk||0)*(e.grab?Dp:Np);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(s)>2?4.5:6),s-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,o=t.z-Math.cos(this.yaw)*this.v*n,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,f=>{let v=r-this.w.tx[f],m=o-this.w.tz[f],g=Math.hypot(v,m),x=.65;g<x&&g&&(r+=v/g*(x-g),o+=m/g*(x-g))});for(let f of this.w.info.buildings)!sa[f.name]&&Gs(r,o,f.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(He-12,Math.max(12,r)),t.z=Math.min(He-12,Math.max(12,o));let u=this.ground(t.x,t.z);this.y+=(u-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(u-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=ku(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(f,v)=>this.ground(f,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let d=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(d-(t.walkAmt||0))*Math.min(1,n*10)}};var Gc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new Ae;n.setAttribute("position",this.pa=new je(this.p,3)),n.setAttribute("aL",this.la=new je(this.l,2)),this.mesh=new go(n,new xe({glslVersion:Ee,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${Ye} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,s,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([s,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:n,v:s,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let c=1-t*2.4;s[l]=s[l]*c+t*.8,s[l+1]=(s[l+1]-6*t)*c,s[l+2]*=c,n[l]+=s[l]*t,n[l+1]+=s[l+1]*t,n[l+2]+=s[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},Hc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let s=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),o=[];for(let l=0;l<n*2;l++){let c=l*4;o.push(c,c+1,c+2,c+2,c+1,c+3)}let a=this.g=new Ae;a.setAttribute("position",this.pa=new je(s,3).setUsage(Mi)),a.setAttribute("aA",this.aa=new je(r,2).setUsage(Mi)),a.setIndex(o),this.mesh=new he(a,new xe({glslVersion:Ee,transparent:!0,depthWrite:!1,side:me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,s,r,o,a,l){let c=[e-r*a,n,s-o*a,e+r*a,n,s+o*a],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-s)<.32)){if(h&&Math.hypot(h.x-e,h.z-s)<3){let u=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],u*12),this.A.set([0,h.str,1,h.str,0,l,1,l],u*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:s,cur:c,str:l}}}},Wc=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;let u=e.createGain();return u.gain.value=0,c.connect(h).connect(u).connect(this.out),c.start(0,Math.random()*3),{l:h,g:u}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let s=this.c.currentTime;t.g.gain.setTargetAtTime(e,s,.06),n&&t.l.frequency.setTargetAtTime(n,s,.1)}update(t,e,n=0){if(!this.c)return;let s=t.speed,r=e?0:1,o=t.air||t.rail?0:1;this.set(this.wind,Math.min(.6,r*((s/34)**1.7*.55+.015)+n*.3),220+r*s*26+n*260),this.set(this.glide,r*o*Math.min(.13,s*.006)*Math.min(1.6,t.load),700+s*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+s*40),t.rail&&r&&(this.set(this.glide,.16,2300+s*70),this.set(this.edge,.07,4200))}hit(t,e=130){if(!this.c)return;let n=this.c,s=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain();s.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,n.currentTime),o.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),s.connect(r).connect(o).connect(this.out),s.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var Zn=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],s_={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Jp=[.94,.34],Xc=[28,17,28],ra=class{constructor(t="Sunny"){this.i=Math.max(0,Zn.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=Zn[this.i].slice(2),this.clock=0,this.news=null}get name(){return Zn[this.i][0]}go(t){let e=this.name;this.i=t%Zn.length,this.t=0,this.name!==e&&(this.news=s_[this.name]||null)}skip(){let t=this.i;do t=(t+1)%Zn.length;while(!["Sunny","Snow","Blizzard"].includes(Zn[t][0])||Zn[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}at(t,e){for(t%=Zn.length,e=Math.max(0,e)%3e3;e>Zn[t][1];)e-=Zn[t][1],t=(t+1)%Zn.length;t!==this.i&&this.go(t),this.t=e}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>Zn[this.i][1]&&this.go(this.i+1);let n=Zn[this.i].slice(2),s=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(n[o]-this.now[o])*s;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};ra.CYCLE=Zn;var qc=class{constructor(t,e){let n=new _i,s=new Float32Array(e*4),r=7;for(let o=0;o<s.length;o++)s[o]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new ee([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new wn(s,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new H},uVel:{value:new H},uRes:{value:new Lt(1,1)}},this.last=new H(1e9,0,0),this.cv=new H,this.wind=new H,this.mesh=new he(n,new xe({glslVersion:Ee,transparent:!0,depthWrite:!1,side:me,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${Xc.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${Ye} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,s,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!s,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(Jp[0]*l,-1.5-l*.1,Jp[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%Xc[0],c.y%Xc[1],c.z%Xc[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},$p=(i,t,e)=>t.set(i.now[0],i.now[1]*(.75+.6*i.gust)*(e?.4:1),Math.max(0,(i.now[3]-4)/13)*i.now[2]*(.55+.45*i.gust),i.fresh);var Kp=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["breck","How many peaks have you skied today?",["Just one.","Four more to go!"],["All five!","Your legs must be jelly."],["I lost count.","That\u2019s how you know it\u2019s a good day."]],["breck","Have you been up the Imperial?",["Yes! It\u2019s so high.","I could hardly breathe up there."],["Not yet.","Go when it\u2019s sunny. You can see forever."],["Is it scary?","Only if you look down."]],["breck","Peak 8 or Peak 9?",["Peak 8!","Straight to the park, then."],["Peak 9!","Nice long cruisers. Good pick."],["Peak 10!","Ooh, somebody likes it steep."]],["breck","Did you see the jumps in Freeway?",["I hit one!","And you\u2019re still in one piece!"],["They\u2019re huge.","Start small. Everybody does."],["Just watching.","Best show on the mountain."]],["keystone","Gondola or chairlift?",["Gondola! It\u2019s warm.","And you can take your gloves off to eat a snack."],["Chairlift.","You\u2019re tough. My nose would freeze."],["Whichever has no line.","Smart. Very smart."]],["keystone","Have you skied all three mountains yet?",["Only Dercum so far.","North Peak is next, then. Bring your legs."],["All three!","Even the Outback? That\u2019s a long way back there!"],["There are three?!","One behind the other. Keep going!"]],["keystone","I\u2019m skiing Schoolmarm top to bottom.",["The whole thing?","It goes on for miles. I packed a snack."],["I love that one.","Me too. You can see the whole valley."],["Race you!","No way, I\u2019m enjoying the view."]],["keystone","Did you see the jumps in A51?",["I hit one!","And you landed it? Nice!"],["They\u2019re huge.","Try Easy Street first. Those are small."],["Just watching.","Best show on the mountain."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],jp=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,Qp=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]],Hr=["Follow me!","Wait for me!","Race you to the bottom!","Let\u2019s take the lift","Lodge break?","Nice one!","Are you okay?","Yes!","No, thanks","That was awesome!","Which way?","Let\u2019s hit a jump","Let\u2019s ski moguls","I\u2019m stuck!","Ha ha ha!","Good run!"];var oa=Kp.filter(i=>i[0]===ts||!Object.hasOwn(Ar,i[0])&&(ts==="abasin"||!jp.test(JSON.stringify(i)))).map(i=>i[0]===ts?["any",...i.slice(1)]:i),Yu=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=oa.map((l,c)=>c).filter(l=>t.includes(oa[l][0]));if(!e.length)return null;let n=t.find(l=>["crash","air","fast"].includes(l)),s=e.filter(l=>!n||oa[l][0]===n),r=s.filter(l=>!this.said.includes(l));r.length&&(s=r);let o=s.flatMap(l=>oa[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),oa[a]}answer(t){return t[this.rnd()*t.length|0]}},tm=i=>2.6+i.length*.06,Yc=class{constructor(t,e,n,s){this.root=t,this.panel=e,this.button=n,this.touch=s,this.mouth=new Yu,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new H,n.onclick=()=>this.key()}bubble(t,e,n,s){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(n?" me":s?" pal":""),s){let l=document.createElement("b");l.textContent=s,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:tm(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",Qp.map(([e,n])=>[e,this.mouth.answer(n)]),t)}show(t,e,n){this.open={replies:e,who:n,t:14};let s=this.panel;s.replaceChildren();let r=document.createElement("p");r.textContent=t,s.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let c=document.createElement("i");c.textContent=a+1,l.append(c)}l.append(o),l.onclick=()=>this.choose(a),s.append(l)}),s.hidden=!1,n.hold&&n.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[n,s]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,n),!0):(this.bubble(this.me,n,!0),this.next={who:e.who,text:s,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,n){this.event&&(this.event.t-=t)<-4&&(this.event=null);let s=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||s&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=s?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...n,...r.tags,...s?[s]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:tm(o[1])+5},s&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,n,s){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),c=l.distanceTo(e.position);l.project(e);let h=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&c<60;if(o.el.style.opacity=h?Math.min(1,o.t*3):0,!h)return!0;let u=o.w||=o.el.offsetWidth,p=o.h||=o.el.offsetHeight,d=Math.max(.72,Math.min(1,14/c)),f=Math.min(n-u*d/2-8,Math.max(u*d/2+8,(l.x*.5+.5)*n)),v=Math.min(s-60,Math.max(p*d+58,(-l.y*.5+.5)*s));for(let m of r)Math.abs(m[0]-f)<(m[2]+u*d)/2&&Math.abs(m[1]-v)<(m[3]+p*d)/2+6&&(v=m[1]-m[3]/2-p*d/2-12);return r.push([f,v,u*d,p*d]),o.el.style.transform=`translate(${f|0}px,${v|0}px) translate(-50%,-100%) scale(${d.toFixed(2)})`,!0})}};var aa=(i,t,e)=>Math.min(e,Math.max(t,i)),Ju=i=>Math.atan2(Math.sin(i),Math.cos(i)),r_=.2,Jn={air:1,down:2,onFoot:4,skating:8,tuck:16,brake:32,grab:64,ride:128,away:256},$u=["x","y","z","yaw","vx","vy","vz","leg","lean","edge","crouch","slip","carve","flip","walk","walkV","walkAmt","hard"],Zu=i=>Math.round((i||0)*1e3)/1e3;function o_(i,t,e,n,s){let r=0;for(let o of["air","onFoot","skating"])i[o]&&(r|=Jn[o]);for(let o of["tuck","brake","grab"])t[o]&&(r|=Jn[o]);return i.down>0&&(r|=Jn.down),n&&(r|=Jn.ride),s&&(r|=Jn.away),[r,Zu(e%9e4),n?n.lift*8+n.k:0,n?Zu(n.s):0,...$u.map(o=>Zu(o==="walk"?(i.walk||0)%1:o==="yaw"?Ju(i.yaw):o==="flip"?Ju(i.flip||0):i[o]))]}var Ku=class{constructor(){this.q=[],this.off=null,this.s={n:[0,1,0],wedge:0},this.inp={}}add(t,e){if(!Array.isArray(t)||t.length!==4+$u.length||!t.every(Number.isFinite))return!1;let n=e-t[1];(this.off===null||Math.abs(n-this.off)>5)&&(this.off=this.use=n,this.q=[]),this.off=n<this.off?n:this.off+(n-this.off)*.02;let s=this.q.at(-1);return s&&t[1]<=s[1]?!1:(this.q.push(t),this.q.length>40&&this.q.shift(),this.heard=e,!0)}at(t){let e=this.q;if(!e.length)return null;let n=aa(t-(this.saw??t),0,.1)*.08;this.saw=t,this.use+=aa(this.off-this.use,-n,n);let s=t-this.use-r_;for(;e.length>2&&e[1][1]<=s;)e.shift();let r=e[0],o=e.length>1?e[1]:r,a=this.s,l=o[1]-r[1],c=Math.hypot(o[4]-r[4],o[6]-r[6])>6+45*l,h=o===r?0:c?s>=o[1]?1:0:aa((s-r[1])/l,0,1),u=h<1?r:o,p=u[0];$u.forEach((f,v)=>{let m=r[4+v],g=o[4+v];a[f]=f==="yaw"||f==="flip"?m+Ju(g-m)*h:f==="walk"?m+(((g-m)%1+1.5)%1-.5)*h:m+(g-m)*h});let d=aa(s-o[1],0,.35);d&&h===(o===r?0:1)&&!(p&Jn.ride)&&(a.x+=a.vx*d,a.y+=a.vy*d,a.z+=a.vz*d),a.air=!!(p&Jn.air),a.onFoot=!!(p&Jn.onFoot),a.skating=!!(p&Jn.skating),a.down=p&Jn.down?1:0;for(let f of["tuck","brake","grab"])this.inp[f]=!!(p&Jn[f]);return a.speed=t-this.heard>1.5?0:Math.hypot(a.vx,a.vy,a.vz),a.brakeSide=Math.sign(a.edge)||1,this.ride=p&Jn.ride?{lift:u[2]>>3,k:u[2]&7,s:r[2]===o[2]&&r[0]&o[0]&Jn.ride?r[3]+(o[3]-r[3])*h:u[3]}:null,this.away=!!(p&Jn.away)||t-this.heard>4,a}},ju=class{constructor(t,e,n){Object.assign(this,{url:t,getPass:e,on:n,ws:null,code:null,tries:0})}async open(t){let e=this.turn={};clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null);let n=null;try{n=await this.getPass()}catch{}if(this.turn!==e)return;if(n&&n.noTime)return this.code=null,this.on.stop("No play time left today");let s;try{s=this.ws=new WebSocket(this.url+"/"+(n&&n.pass?"?pass="+encodeURIComponent(n.pass):""))}catch{return this.lost()}let r=setTimeout(()=>s.close(),15e3);s.onopen=()=>{clearTimeout(r),this.say(t())},s.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a.type==="party"&&(this.code=a.code,this.tries=0),a.type==="no"&&(this.code=null,this.close()),a.type==="timeup"&&(this.up=!0),this.on.message(a)},s.onclose=o=>{if(clearTimeout(r),clearInterval(this.fresh),this.ws===s){if(this.ws=null,o.code===4003||this.up)return this.code=null,this.up=!1,this.on.stop("Play time is up for now");this.lost(t)}},n&&n.pass&&(this.fresh=setInterval(async()=>{let o=await this.getPass();o&&o.pass&&this.say({type:"renew",pass:o.pass})},6e5))}lost(t){if(this.code&&this.tries<6){this.on.wait();let e=this.turn;setTimeout(()=>{this.turn===e&&this.code&&this.open(this.again)},800*2**this.tries++)}else this.code=null,this.on.stop(this.tries?"The connection was lost":"Could not connect. Try again in a moment")}say(t){this.ws&&this.ws.readyState===1&&this.ws.bufferedAmount<65536&&this.ws.send(JSON.stringify(t))}close(){this.turn={},this.code=null,clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null)}},ln=(i,t,e)=>{let n=document.createElement(i);return t!==void 0&&(n.textContent=t),e&&(n.className=e),n},Zc=class{constructor(t){this.g=t,this.pals=new Map,this.busy="",this.sent=0,this.said=0,this.now=()=>performance.now()/1e3;let e=this.link=new ju(t.url,t.getPass,{message:n=>this.hear(n),stop:n=>{this.end(),this.busy=n,t.toast(n),this.show()},wait:()=>{this.busy="Lost the connection. Trying again\u2026",this.show()}});e.again=()=>({type:"join",code:e.code,look:t.look()}),this.up=new H,this.fw=new H,this.rt=new H,this.m=new re,this.v=new H,this.q=new De,this.show()}get on(){return!!this.link.code}start(){this.link.code=null,this.link.tries=0,this.busy="Starting a party\u2026",this.show(),this.link.open(()=>({type:"make",m:this.g.mountain,look:this.g.look(),wx:this.g.sky.i}))}join(t){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)return this.busy="A code has five letters",this.show();this.link.code=null,this.link.tries=0,this.busy="Joining\u2026",this.show(),this.link.open(()=>({type:"join",code:t,look:this.g.look()}))}leave(){this.link.say({type:"leave"}),this.link.close(),this.end(),this.busy="",this.show()}end(){for(let t of[...this.pals.keys()])this.drop(t);this.wx=null,this.g.lifts.held=null,this.follow=!1}hear(t){let e=this.g;if(t.type==="party"){if(t.m!==e.mountain){let n=t.code;return this.link.close(),e.change(t.m,n)}for(let n of[...this.pals.keys()])this.drop(n);t.who.forEach(n=>this.add(n)),this.wx={i:t.wx.i,at:this.now()-t.wx.t},this.busy="",this.sent=0,this.was||(this.follow=t.who.length>0),this.was=t.code,e.begin(),this.show()}else if(t.type==="no")this.busy=t.why==="full"?"That party is full (8 skiers)":"No party has that code. Check the letters",this.was=null,this.show();else if(t.type==="in")this.drop(t.id),this.add(t),e.toast(t.name+" is here","They joined your party"),this.show();else if(t.type==="wx")this.wx={i:t.i,at:this.now()-t.t};else{let n=this.pals.get(t.id);if(!n)return;t.type==="s"?n.track.add(t.d,this.now()):t.type==="say"&&Hr[t.i]?e.talk.bubble(n.who,Hr[t.i],!1,n.name):t.type==="look"?n.h.look(Gr(t.look)):t.type==="out"&&(this.drop(t.id),e.toast(n.name+" left",""),this.show())}}add(t){let e=this.g,n=e.make(Gr(t.look)),s={id:t.id,name:String(t.name).slice(0,20),h:n,track:new Ku,tag:ln("div","","tag"),up:new H(0,1,0)};n.root.visible=!1,e.scene.add(n.root),e.casters.add(n.shadow),e.tags.append(s.tag),s.who={id:"p"+t.id,at:()=>s.here&&this.pals.has(s.id)?[n.root.position.x,n.root.position.y+(s.track.ride?1.7:2.05),n.root.position.z]:null},this.pals.set(t.id,s)}drop(t){let e=this.pals.get(t);e&&(this.g.scene.remove(e.h.root),this.g.casters.remove(e.h.shadow),e.h.mat.dispose(),e.h.dmat.dispose(),e.tag.remove(),this.pals.delete(t))}say(t){!this.on||!Hr[t]||this.now()-this.said<.7||(this.said=this.now(),this.link.say({type:"say",i:t}),this.g.talk.bubble(this.g.talk.me,Hr[t],!0))}sky(t){this.on&&(this.wx={i:t,at:this.now()},this.link.say({type:"wx",i:t}))}send(t,e,n,s){if(!this.on)return;let r=this.now(),o=s||!n&&t.speed<.05&&!(t.walkAmt>.02)&&!(t.down>0);r-this.sent<(o?.5:n?.2:1/13)||(this.sent=r,this.link.say({type:"s",d:o_(t,e,r,n,s)}))}step(t,e,n,s,r){let o=this.g,a=this.now(),l=new Set,c=[];this.wx&&o.sky.at(this.wx.i,a-this.wx.at);for(let h of this.pals.values()){let u=h.track.at(a),p=h.h,d=p.root;if(h.here=!!u,d.visible=!!u,!u){p.sync(),h.tag.style.opacity=0;continue}let f=h.track.ride,v=f&&o.lifts.lifts[f.lift];if(f&&!v)continue;if(v){let E=v.total/v.n;if(h.L!==v||Math.abs(o.lifts.chairU(v,h.i)-f.s)>E*.8){let I=1e9;for(let F=0;F<v.n;F++){let O=Math.abs(o.lifts.chairU(v,F)-f.s);O<I&&(I=O,h.i=F)}h.L=v}h.k=Math.min(f.k,v.seats-1),l.add(o.lifts.lifts.indexOf(v)+":"+h.i+":"+h.k);let A=o.lifts.chairU(v,h.i),P=o.lifts.at(v,A,1),N=o.lifts.seat(v,h.i,h.k);u.x=P[0]-v.dz*N,u.z=P[2]+v.dx*N,u.y=P[1]-Dr-.02+(1-p.scale)*.43,u.yaw=Math.atan2(v.dx,-v.dz),u.n=[0,1,0],u.lean=u.edge=u.flip=0,u.leg=.9}else h.L=null,!u.air&&!u.onFoot?o.world.normal(u.x,u.z,.5,u.n):u.n=[0,1,0];this.up.set(...u.n),h.up.lerp(this.up,1-Math.exp(-t*(u.air?2:12))).normalize();let m=this.fw.set(Math.sin(u.yaw),0,-Math.cos(u.yaw));m.addScaledVector(h.up,-m.dot(h.up)).normalize(),this.rt.crossVectors(m,h.up),d.quaternion.setFromRotationMatrix(this.m.makeBasis(this.rt,h.up,this.v.copy(m).negate())),d.position.set(u.x,u.y+(u.onFoot?0:.02),u.z),u.flip&&!v&&(this.q.setFromAxisAngle(this.v.set(1,0,0),-u.flip),d.quaternion.multiply(this.q),d.position.addScaledVector(h.up,.85).sub(this.v.set(0,.85,0).applyQuaternion(d.quaternion))),p.gear(!u.onFoot&&!(v&&v.kind==="gondola")),p.update(u,h.track.inp,t,!!v),p.tumble(u,t,o.world,Math.max(4,u.hard||6)),p.sync();let g=Math.hypot(u.x-r.x,u.z-r.z);h.d=g,p.shadow.visible=g<75,!v&&!h.track.away&&c.push(u);let x=this.v.set(u.x,u.y+2.25,u.z).project(e),_=x.z>1,M=_||Math.abs(x.x)>.94,b=M?(_?-x.x:x.x)>0?n-14:14:(x.x*.5+.5)*n,S=M?s*.42+[...this.pals.keys()].indexOf(h.id)*26:aa((-x.y*.5+.5)*s,92,s-130),y=o.talk.b.some(E=>E.who===h.who),w=(M&&b<n/2?"\u2039 ":"")+h.name+(h.track.away?" (away)":g>25?" "+(g<1e3?Math.round(g/5)*5+" m":(g/1e3).toFixed(1)+" km"):"")+(M&&b>n/2?" \u203A":"");h.text!==w&&(h.tag.textContent=h.text=w),h.tag.style.opacity=y&&!M?0:1,h.tag.style.transform=`translate(${b|0}px,${S|0}px) translate(${M?b>n/2?"-100%":"0":"-50%"},-100%)`}if(o.lifts.held=l.size?l:null,this.spots=c,this.follow){let h=[...this.pals.values()].find(u=>u.here&&!u.track.away);h&&(this.follow=!1,o.goTo(h))}(this.tick=(this.tick||0)-t)<0&&(this.tick=.7,this.far())}seatBy(t){for(let e of this.pals.values())if(e.here&&e.L===t&&this.g.lifts.chairU(t,e.i)<70){let n=this.free(e);if(n>=0)return{i:e.i,k:n,s:e.track.ride.s}}return null}free(t){let e=this.g.lifts.lifts.indexOf(t.L),n=t.L.seats,s=this.g.lifts.held;for(let r of[t.k+1,t.k-1,t.k+2,t.k-2,t.k+3,t.k-3])if(r>=0&&r<n&&!(s&&s.has(e+":"+t.i+":"+r)))return r;return-1}far(){for(let t of this.pals.values())t.row&&(t.row.textContent=t.here?t.track.away?"Away":t.track.ride?"On the lift":t.track.s.onFoot?"On foot":t.d<25?"Right here":t.d<1e3?Math.round(t.d/10)*10+" m away":(t.d/1e3).toFixed(1)+" km away":"Getting ready")}toggle(t=this.g.panel.hidden){this.g.panel.hidden=!t,t&&this.show()}show(){let t=this.g.panel,e=t.querySelector("input"),n=e?e.value:"",s=[],r=ln("button","\u2715","shut");if(r.setAttribute("aria-label","Close"),r.onclick=()=>this.toggle(!1),this.on){let o=ln("div",void 0,"pals"),a=ln("div",void 0,"says"),l=ln("button","Leave the party","bye");for(let c of this.pals.values()){let h=ln("div"),u=ln("div"),p=ln("button","Go there");u.append(ln("b",c.name),c.row=ln("small")),p.onclick=()=>{c.here&&this.g.goTo(c)},h.append(u,p),o.append(h)}Hr.forEach((c,h)=>{let u=ln("button");!this.g.touch&&h<9&&u.append(ln("i",h+1)),u.append(c),u.onclick=()=>{this.say(h),this.g.touch&&this.toggle(!1)},a.append(u)}),l.onclick=()=>{this.was=null,this.leave()},s.push(ln("h2","Your party"),ln("div",this.link.code,"code"),ln("p",this.pals.size?"Friends join with this code.":"Tell your friends this code. They press Ski with friends and type it."),o,a,l)}else{let o=ln("button","Start a party","big"),a=ln("div",void 0,"type"),l=ln("input"),c=ln("button","Join");l.maxLength=7,l.placeholder="Code",l.autocomplete="off",l.spellcheck=!1,l.setAttribute("aria-label","Party code"),l.value=n,l.oninput=()=>{l.value=l.value.toUpperCase()},a.append(l,c);let h=()=>{l.blur(),this.was=null,this.join(l.value)};c.onclick=h,l.onkeydown=u=>{u.key==="Enter"&&h()},o.onclick=()=>{this.was=null,this.start()},s.push(ln("h2","Ski together"),ln("p","Start a party and tell your friends the code. Or type the code a friend gave you."),o,a)}this.busy&&s.splice(1,0,ln("p",this.busy,"note")),t.replaceChildren(r,...s),this.far()}};var a_={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function em(i){let t={zones:[],signs:[]};for(let e of i.info.runs){let n=a_[e.name];if(!n)continue;let s=e.line;if(s.length<2)continue;i.base(...s[0])<i.base(...s.at(-1))&&(s=[...s].reverse());let r=bi(s),o=n[0]*r,a=n[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:s,a:o,b:a});let l=(u,p,d)=>{let f=Ke(s,u),v=Ke(s,Math.min(r,u+8)),m=Math.hypot(v[0]-f[0],v[1]-f[1])||1,g=(v[0]-f[0])/m,x=(v[1]-f[1])/m;for(let _ of[d,d+2.5,d-2.5,d+5]){let M=f[0]-x*_*p,b=f[1]+g*_*p,S=!1;if(i.eachTree(M,b,3,y=>{Math.hypot(i.tx[y]-M,i.tz[y]-b)<2.4&&(S=!0)}),(i.info.lifts.some(y=>[y.line[0],y.line.at(-1)].some(w=>Math.hypot(w[0]-M,w[1]-b)<14))||Math.hypot(...i.slope(M,b,3))>.7||t.signs.some(y=>Math.hypot(y.x-M,y.z-b)<14)||i.nearestLodge&&i.nearestLodge(M,b))&&(S=!0),!S){t.signs.push({x:M,z:b,dx:g,dz:x});return}}},c=Math.min(o+14,a-10);l(c,-1,4.6),l(c+9,1,4.6);let h=-1;for(let u=c+150;u<a-40;u+=150)l(u,h=-h,6.5)}return t.in=(e,n)=>{for(let s of t.zones)for(let r=s.a;r<=s.b;r+=10){let o=Ke(s.l,r);if(Math.hypot(o[0]-e,o[1]-n)<16)return s}return null},t.near=(e,n)=>{for(let s of t.signs)if((s.x-e)**2+(s.z-n)**2<4.4)return!0;return!1},t.hit=(e,n,s,r)=>t.signs.find(o=>{let a=(h,u)=>(h-o.x)*o.dx+(u-o.z)*o.dz,l=a(e,n),c=a(s,r);return l*c<=0&&l!==c&&Math.abs(-(s-o.x)*o.dz+(r-o.z)*o.dx)<Jc/2})||null,t}var Jc=2.7;function nm(i,t,e){let n=new $e,s=[],r=[];for(let a of i.slow.signs){let l=i.y(a.x,a.z),c=Math.atan2(-a.dx,-a.dz);for(let h of[-1,1]){let u=a.x-a.dz*h*Jc/2,p=a.z+a.dx*h*Jc/2,d=i.y(u,p);s.push([be(.022,.028,2.7,7),"#c9a767",xt(u,d+.85,p)],[be(.045,.045,.3,8),"#e4561b",xt(u,l+2.18,p)])}for(let h of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(c+h)*.03,l+1.42,a.z+Math.cos(c+h)*.03,c+h,Jc])}if(!s.length)return n;let o=new he(ze(s),Ln(t,e));return o.frustumCulled=!1,n.add(o,Vs(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),n.solid=[o],n}var bt=i=>document.getElementById(i),la=3.28084,im=2.23694,Wr=(i,t,e)=>Math.min(e,Math.max(t,i)),Ms=new URLSearchParams(location.search),Hi=matchMedia("(pointer: coarse)").matches,l_=Ms.get("q")==="low",ss=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,is={points:0,speed:0,air:0,runs:0},Ei=Gr(null),ca=()=>{},sm=()=>{ss&&Promise.resolve(ss.save({best:is,look:Ei})).catch(()=>{})};ss&&ss.load().then(i=>{i&&i.best&&(is={...is,...i.best}),i&&i.look&&(Object.assign(Ei,Gr(i.look)),ca())}).catch(()=>{});bt("blurb").textContent=yn.blurb;bt("area").textContent=yn.name;bt("mtns").replaceChildren(...Object.entries(Ar).map(([i,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",i===ts),e.onclick=()=>{if(i===ts)return;let n=new URL(location.href);n.searchParams.set("m",i),location.replace(n)},e}));async function c_(){let i=document.createElement("canvas").getContext("webgl2"),t=i&&i.getExtension("WEBGL_debug_renderer_info"),e=Ms.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(i.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!Hi&&!l_&&!e;i&&i.getExtension("WEBGL_lose_context")?.loseContext(),Wp(e);let s=new _c({canvas:bt("view"),antialias:!e,powerPreference:"high-performance"});if(s.autoClear=!1,s.outputColorSpace=Is,!s.extensions.get("EXT_color_buffer_float")&&!s.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await up(U=>{bt("bar").style.width=U*85+"%"});await new Promise(U=>setTimeout(U,30));let o=new Fn(62,1,.12,26e3),a=new cs,l=new cs,c=n?2048:1024,h=42,u=new Sn(c,c,{depthTexture:new xi(c,c,ni),colorBuffer:!0}),p=new ms(-h,h,h,-h,1,260),d=new re;p.layers.set(1),u.depthTexture.minFilter=u.depthTexture.magFilter=Ge;let f=new H(...r.info.sun).normalize(),v={uSun:{value:f},uEye:{value:new H},uTime:{value:0},tShadow:{value:u.depthTexture},uShadowM:{value:d},uShadowOn:{value:1},uWx:{value:new We}},m=new Ec(s,r,v,n,e),g=m.uniforms.tLight;bt("bar").style.width="92%",await new Promise(U=>setTimeout(U,30));let x=new Cc(r,v,g,n),_=new Tc(r,v,g),M=new Ai(v,g,{look:Ei,low:e}),b=Mp(r,v,g),S=new Bc(r,v,g),y=new Vc(r,S),w=new Ai(v,g,{look:Ei,low:!0}),E=new zc(r,v,g,l,e?3:n?28:13),A=new Gc(v),P=new Hc(v,g),N=new Wc,I=new ra(Ms.get("weather")||"Sunny"),F=new qc(v,e?700:n?9e3:3500),O=!1;r.ropes=Pp(r),r.slow=em(r),r.liftHit=(U,V)=>_.hit(U,V),_.riders=E.riders,E.first=!0;let k=Lp(r,v,g),z=nm(r,v,g);w.planted(),ca=()=>{M.look(Ei),w.look(Ei),w.planted()},e&&(v.uShadowOn.value=0,x.near=x.u.uNear.value=14,x.reach=520),a.add(k,z,E.group,Cp(v),m.far,m.mesh,P.mesh,gp(r,v,g,sa),b,S.group,w.root,_.group,x.group,M.root,A.mesh,F.mesh),l.add(x.caster,M.shadow),x.caster.layers.set(1),S.casters.forEach(U=>U.layers.enable(1)),w.root.visible=!1;for(let U of[..._.solid,...k.solid,...E.solid,...z.solid||[],...b.solid||[]])U.layers.enable(1);a.traverse(U=>U.layers.enable(0)),E.shades.forEach(U=>U.layers.set(1));let q=new xe({glslVersion:Ee,side:me,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new Ur(r),L={},X=new Set,J={x:0,on:!1},ut={},B="menu",tt=0,at=null,K=null,ct=!1,mt=0,zt=new H,Et=new H(0,0,-1),wt=!0,jt=0,Z=null,it=!1;T.easy=!0;let dt=()=>{L.x=T.x,L.y=T.y,L.z=T.z,L.yaw=T.yaw};function yt(U,V,j,st){T.reset(U,V,j),dt(),wt=!0,at=null,M.gear(!0),T.onFoot&&W(),P.lift(),K={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:st},B="ski",Dt(!1),bt("card").hidden=!0}function _t(U){let V=U.line;r.base(...V[0])<r.base(...V.at(-1))&&(V=[...V].reverse());let j=V[0],st=V[1];for(let St of V)if(Math.hypot(St[0]-j[0],St[1]-j[1])>14){st=St;break}yt(j[0],j[1],Math.atan2(st[0]-j[0],-(st[1]-j[1])),U.name)}function Yt(U){yt(U.start[0],U.start[1],Math.atan2(U.dir[0],-U.dir[1]),U.name)}function Wt(U){let V=U.door.e,j=U.rampEnd+3.5;yt(U.door.x+V.ox*j,U.door.z+V.oz*j,Math.atan2(-V.ox,V.oz),null),K=null,ve()}function ae(U){let V=U.line.at(-1),j=null;for(let st of r.info.runs)if(st.d==="easy"||st.d==="intermediate"){let St=bi(st.line);for(let Mt=0;Mt<St;Mt+=5){let Ct=Ke(st.line,Mt),qt=Math.hypot(Ct[0]-V[0],Ct[1]-V[1]);if(qt>260||j&&qt>j.d||qt<14)continue;let Jt=r.slope(Ct[0],Ct[1],9),te=Math.hypot(...Jt);te>.17&&te<.5&&(j={d:qt,c:Ct,g:Jt})}}j||(j={c:[V[0]+U.dx*9-U.dz*6,V[1]+U.dz*9+U.dx*6]},j.g=r.slope(j.c[0],j.c[1],14)),yt(j.c[0],j.c[1],Math.atan2(-j.g[0],j.g[1]),null)}let _e=0;function ve(){if(T.air||T.rail||T.down>0||T.speed>2.5)return;T.onFoot=!0,y.start(T),M.gear(!1);let U=Math.cos(T.yaw),V=Math.sin(T.yaw);w.root.visible=!0,w.root.position.set(T.x+U*.9,T.y,T.z+V*.9),w.root.rotation.y=-T.yaw,P.lift(),wt=!0}function W(){T.onFoot=!1,T.walkAmt=0,M.gear(!0),w.root.visible=!1,wt=!0}function Ze(){if(B!=="ski"||at)return;if(!T.onFoot)return ve();let U=S.near(T.x,T.z,1);if(U&&(U.in(T.x,T.z)||U.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return $t("Skis go on outside","Walk back out to the snow");let V=T.yaw,j=T.x,st=T.z;W(),T.reset(j,st,V),dt()}let ye=()=>{if(!T.onFoot)return null;let U=S.near(T.x,T.z,1);return U&&U.in(T.x,T.z)&&Math.hypot(U.bar[0]-T.x,U.bar[1]-T.z)<3.8?U:null},Ce=()=>{let U=(...Mt)=>Mt.some(Ct=>X.has(Ct))?1:0,V=U("ArrowLeft","KeyA"),j=U("ArrowRight","KeyD"),st=U("ArrowUp","KeyW")||ut.tuck,St=U("ArrowDown","KeyS")||ut.brake;return{steer:Wr(j-V+J.x,-1,1),tuck:!!st,brake:!!St&&!T.air,jump:!!(U("Space")||ut.jump),grab:!!(U("ShiftLeft","ShiftRight","KeyG")||ut.grab),walk:(st?1:0)-(St?.7:0),flip:T.air?(st?1:0)-(St?1:0):0}},Tt={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},ke=0,Bt=!1,$t=(U,V="",j)=>{bt("toast").innerHTML="";let st=document.createElement("b"),St=document.createElement("span");st.textContent=U,St.textContent=V,bt("toast").append(st,St),bt("toast").className=j?"on bad":"on",ke=2.4};function D(){for(let U of T.events){if(U.type==="crash"){$t(U.why,"",!0),N.hit(.6,90),jt=.18,K&&K.crashes++,vn.note("crash");for(let V=0;V<40;V++)C(2,.11)}if(U.type==="duck"){let V=r.ropes.inside(T.x,T.z);$t(V?"Under the rope":"Outside the ski area",V?"":"No ski patrol out here. In real life, use a gate")}if(U.type==="pop"&&N.hit(.15,300),U.type==="rail"&&N.hit(.3,1500),U.type==="grind"&&U.dist>1.5){let V=Math.round((40+U.dist*14+(U.across&&U.kind==="box"?60:0)+(U.whole?60:0)+{box:0,rail:40,rainbow:80,kink:110}[U.kind])/10)*10,j=Tu[U.kind].name+(U.across?" slide":"");K&&!K.done&&(K.points+=V,V>K.trick&&(K.trick=V,K.bestTrick=j)),$t(j,`${U.dist*la|0} ft${U.whole?" \xB7 the whole thing":""} \xB7 +${V}`)}if(U.type==="land"){N.hit(Math.min(.8,.1+U.hit*.07)),jt=Math.min(.3,U.hit*.03);for(let St=0;St<Math.min(60,U.hit*8);St++)C(1.4+U.hit*.2,.1);let V=[];U.switch&&V.push("switch"),U.spin>=180&&V.push(U.spin),U.flips&&V.push((U.flips>1?"double ":"")+(U.back?"backflip":"front flip")),U.grab>.25&&V.push("grab");let j=Math.round((U.air*100+U.spin*.9+U.flips*450+(U.grab>.25?80+U.grab*90:0))*(U.clean?1.25:1)*(U.switch?1.1:1)*(Bt?1.1:1)/10)*10,st=V.join(" ").replace(/^./,St=>St.toUpperCase());K&&!K.done&&(K.points+=j,K.air=Math.max(K.air,U.air),j>K.trick&&(K.trick=j,K.bestTrick=st||"Straight air")),j>=220&&vn.note("air"),(U.air>.55||V.length)&&$t(st||(U.dist*la|0)+" ft air",`${U.air.toFixed(1)} s \xB7 ${U.dist*la|0} ft \xB7 +${j}`)}}T.events.length=0}let C=(U,V)=>A.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*U*2,T.vy*.3+Math.random()*U*1.3,T.vz*.35+(Math.random()-.5)*U*2,V);function $(){K.done=!0,Bt=!1;let U=K.y0-T.y,V=K.top*im;is={points:Math.max(is.points,K.points),speed:Math.max(is.speed,V),air:Math.max(is.air,K.air),runs:is.runs+1},sm(),ss&&K.points>0&&Promise.resolve(ss.submitScore(K.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let j=[["Vertical",(U*la|0).toLocaleString()+" ft"],["Top speed",V.toFixed(0)+" mph"],["Longest air",K.air.toFixed(1)+" s"],["Best trick",K.bestTrick||"None yet"],["Falls",K.crashes],["Points",K.points.toLocaleString()],["Your best",is.points.toLocaleString()]];bt("rows").replaceChildren(...j.map(([st,St])=>{let Mt=document.createElement("div"),Ct=document.createElement("span"),qt=document.createElement("b");return Ct.textContent=st,qt.textContent=St,Mt.append(Ct,qt),Mt})),bt("card").hidden=!1,setTimeout(()=>{bt("card").hidden=!0},9e3)}let vt=0;function pt(U){if(ke>0&&(ke-=U)<=0&&(bt("toast").className=""),(vt-=U)>0)return;vt=.1,bt("mph").textContent=Math.round(T.speed*im),bt("alt").textContent=Math.round(T.y*la).toLocaleString()+" ft",bt("pts").textContent=K?K.points.toLocaleString():0;let V=r.nearestRun(T.x,T.z),j=V?Tt[V.d]||Tt.intermediate:null;bt("run").hidden=!V,V&&(bt("rn").textContent=V.name||"Unnamed run",bt("ri").textContent=j[0],bt("ri").style.color=j[1]);let st=bt("feet");st.hidden=!!at||!T.onFoot&&T.speed>2.5||T.air||!!T.rail,bt("mine2").hidden=st.hidden,bt("pb").textContent=(Hi?"":"P  ")+"Party"+(nn.on?" "+(nn.pals.size+1):""),bt("pb").classList.toggle("on",nn.on),st.textContent=(Hi?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),bt("b-tuck").textContent=T.onFoot?"Walk":"Tuck",bt("b-brake").textContent=T.onFoot?"Back":"Stop",bt("b-jump").hidden=!!T.onFoot,bt("b-grab").textContent=T.onFoot?"Run":"Grab";let St=S.near(T.x,T.z,14);St&&(bt("run").hidden=!1,bt("rn").textContent=St.name,bt("ri").textContent="");let Mt=!at&&!T.onFoot&&B==="ski"&&T.speed<9&&_.near(T.x,T.z,32);bt("lift").hidden=!Mt&&!at,Mt?bt("lift").textContent=(Hi?"Tap to ride ":"E  Ride ")+Mt.name:at&&(bt("lift").textContent=(Hi?"Tap: skip to the top":"E  Skip to the top")+" of "+at.L.name),ye()&&!Bt&&(bt("lift").hidden=!1,bt("lift").textContent=(Hi?"Tap for":"E  Order")+" hot chocolate")}function Pt(U,V,j=nn.seatBy(U)){let st=j?j.i:_.pickChair(U,V);U.rate=1,M.gear(U.kind!=="gondola");let St=j?j.k:U.seats/2|0;return j&&j.s!==void 0&&_.bring(U,j.i,j.s),{L:U,i:st,k:St,s:_.chairU(U,st)}}function At(){if(ye()){Bt||(Bt=!0,$t("Hot chocolate","Warm hands: 10% more points until you finish a run"),N.hit(.06,500));return}if(T.onFoot)return;if(at)return at.L.rate=1,ae(at.L);if(B!=="ski")return;let U=_.near(T.x,T.z,32);U&&T.speed<9&&(at=Pt(U,3),T.vx=T.vy=T.vz=0,T.air=!1,T.rail=null,T.down=0,P.lift())}let rt=yn.box,lt=900,It=lt*(rt[3]-rt[1])/(rt[2]-rt[0])|0,Ht=U=>(rt[2]-U)/(rt[2]-rt[0])*lt,G=U=>(rt[3]-U)/(rt[3]-rt[1])*It;function ht(){let U=bt("mapc"),V=U.getContext("2d");if(!Z){U.width=lt,U.height=It;let j=V.createImageData(lt,It),st=j.data;for(let se=0;se<It;se++)for(let Ie=0;Ie<lt;Ie++){let Be=rt[2]-Ie/lt*(rt[2]-rt[0]),mn=rt[3]-se/It*(rt[3]-rt[1]),En=((mn>>1)*Oe+(Be>>1))*4,bn=r.light,[Un,Qu]=r.slope(Be,mn,4),rm=Wr((-Un*f.x+f.y-Qu*f.z)/Math.hypot(Un,1,Qu),0,1),tf=bn[En+1]/255,$c=118+92*rm+45*(bn[En+2]/255-.5),ga=(se*lt+Ie)*4,Kc=bn[En+2]<165?.62:1,jc=r.mask[En]/255;st[ga]=$c*(.8+.14*tf)*Kc*(1-.4*jc),st[ga+1]=$c*(.88+.1*tf)*(Kc<1?.76:1)*(1-.42*jc),st[ga+2]=$c*1.05*(Kc<1?.7:1)*(1-.45*jc),st[ga+3]=255}V.putImageData(j,0,0);let St=se=>{V.beginPath(),se.forEach((Ie,Be)=>V[Be?"lineTo":"moveTo"](Ht(Ie[0]),G(Ie[1]))),V.stroke()};V.lineJoin=V.lineCap="round";let Mt={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};V.strokeStyle="rgba(255,214,40,.75)",V.lineWidth=17;for(let se of r.slow.zones)St(Array.from({length:24},(Ie,Be)=>Ke(se.l,se.a+(se.b-se.a)*Be/23)));for(let se of r.info.runs)V.strokeStyle="rgba(255,255,255,.75)",V.lineWidth=4.5,St(se.line),V.strokeStyle=Mt[se.d],V.lineWidth=2.4,St(se.line);for(let se of _.lifts)V.strokeStyle="#fff",V.lineWidth=7,St(se.line),V.strokeStyle="#e0471c",V.lineWidth=3.5,St(se.line);let Ct=Math.max(1,It/1080),qt=[],Jt=(se,Ie,Be,mn,En)=>{for(se=Wr(se,3,lt-Be-3);qt.some(bn=>se<bn[0]+bn[2]+5&&se+Be+5>bn[0]&&Ie<bn[1]+bn[3]+1&&Ie+mn+1>bn[1]);)Ie+=En;return qt.push([se,Ie,Be,mn]),[se,Ie]},te=(se,Ie)=>{V.font=`${se} ${Math.round(Ie*Ct)}px system-ui`};te(600,14);let sn=S.list.map(se=>{let Ie=Ht(se.c[0]),Be=G(se.c[1]),mn=V.measureText(se.name).width+10*Ct;return qt.push([Ie-11*Ct,Be-11*Ct,22*Ct,20*Ct]),[se,Ie,Be,mn,...Jt(Ie+14*Ct+mn>lt?Ie-14*Ct-mn:Ie+14*Ct,Be-10*Ct,mn,20*Ct,4)]});for(let se of _.lifts){te(600,15);let Ie=se.line.at(-1),Be=V.measureText(se.name).width+12*Ct,[mn,En]=Jt(Ht(Ie[0])-Be/2,G(Ie[1])-34*Ct,Be,21*Ct,-4);V.fillStyle="#e0471c",V.fillRect(mn,En,Be,21*Ct),V.fillStyle="#fff",V.fillText(se.name,mn+6*Ct,En+16*Ct)}for(let[se,Ie,Be,mn,En,bn]of sn){te(600,14);let Un=Ct;V.fillStyle="#5b3418",V.beginPath(),V.moveTo(Ie-11*Un,Be),V.lineTo(Ie,Be-11*Un),V.lineTo(Ie+11*Un,Be),V.lineTo(Ie+8*Un,Be),V.lineTo(Ie+8*Un,Be+9*Un),V.lineTo(Ie-8*Un,Be+9*Un),V.lineTo(Ie-8*Un,Be),V.fill(),V.fillRect(En,bn,mn,20*Un),V.fillStyle="#fff",V.fillText(se.name,En+5*Un,bn+15*Un)}for(let se of r.parks)V.strokeStyle="#fff",V.lineWidth=15,St(se.line),V.strokeStyle="#f08a00",V.lineWidth=11,St(se.line);for(let se of r.parks){te(700,15);let Ie=se.line[se.line.length>>1],Be="\u25B2 "+se.name,mn=V.measureText(Be).width+14*Ct,[En,bn]=Jt(Ht(Ie[0])+14,G(Ie[1])-12*Ct,mn,24*Ct,4);se.tag=[En,bn,mn,24*Ct],V.fillStyle="#f08a00",V.fillRect(En,bn,mn,24*Ct),V.fillStyle="#14181d",V.fillText(Be,En+7*Ct,bn+17*Ct)}Z=V.getImageData(0,0,lt,It)}V.putImageData(Z,0,0),ft&&!ft.lodge&&(V.strokeStyle="#ffcf33",V.lineWidth=7,V.beginPath(),(ft.run||ft.lift||ft.park).line.forEach((j,st)=>V[st?"lineTo":"moveTo"](Ht(j[0]),G(j[1]))),V.stroke());for(let j of nn.pals.values())if(j.here){let st=Ht(j.track.s.x),St=G(j.track.s.z);V.font="700 16px system-ui",V.fillStyle="#2fd07a",V.strokeStyle="#111",V.lineWidth=3,V.beginPath(),V.arc(st,St,8,0,7),V.fill(),V.stroke(),V.strokeStyle="rgba(9,24,48,.85)",V.lineWidth=5,V.strokeText(j.name,st+13,St+5),V.fillStyle="#fff",V.fillText(j.name,st+13,St+5)}B==="ski"&&(V.fillStyle="#ffcf33",V.strokeStyle="#111",V.lineWidth=3,V.beginPath(),V.arc(Ht(T.x),G(T.z),8,0,7),V.fill(),V.stroke())}let ft=null,Rt=U=>{let V=bt("mapc").getBoundingClientRect(),j=rt[2]-(U.clientX-V.left)/V.width*(rt[2]-rt[0]),st=rt[3]-(U.clientY-V.top)/V.height*(rt[3]-rt[1]);{let Mt=Ht(j),Ct=G(st),qt=r.parks.find(({tag:[Jt,te,sn,se]})=>Mt>Jt-2&&Mt<Jt+sn+2&&Ct>te-2&&Ct<te+se+2)||r.parks.find(Jt=>Jt.line.some(te=>Math.hypot(te[0]-j,te[1]-st)<14));if(qt)return{park:qt}}for(let Mt of S.list)if(Math.hypot(Mt.c[0]-j,Mt.c[1]-st)<42)return{lodge:Mt};for(let Mt of _.lifts)if(Math.hypot(Mt.line.at(-1)[0]-j,Mt.line.at(-1)[1]+45-st)<80)return{lift:Mt};let St=r.nearestRun(j,st,45);return St?{run:St}:null},Ot=()=>{bt("pick").textContent=ft?ft.lodge?ft.lodge.name+": start at the front door":ft.park?`\u25B2  ${ft.park.name} terrain park: ${ft.park.lines.map(U=>U.size).join(", ")} jumps${ft.park.rails?.all.length?", rails and boxes":""}`:ft.lift?"Top of "+ft.lift.name:`${(Tt[ft.run.d]||[""])[0]}  ${ft.run.name||"Unnamed run"}${ft.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};bt("mapc").addEventListener("pointermove",U=>{ft=Rt(U),Ot(),ht()}),bt("mapc").addEventListener("click",U=>{ft=Rt(U),ft&&(N.start(),ft.park?Yt(ft.park):ft.lodge?Wt(ft.lodge):ft.lift?ae(ft.lift):_t(ft.run))});function Dt(U){bt("map").hidden=!U,ct=U&&B==="ski",U&&(ft=null,Ot(),ht())}let oe=U=>{if(U==="KeyP"&&B==="ski")nn.toggle();else if(U==="KeyM")Dt(bt("map").hidden);else if(U==="Escape")vn.close(),nn.toggle(!1),Dt(!1);else if(U==="KeyC")tt=(tt+1)%3,wt=!0;else if(U==="KeyE")At();else if(U==="KeyF")Ze();else if(U==="KeyB")R();else if(U==="KeyT"&&B==="ski"&&!ct)vn.key();else if(/^(Digit|Numpad)[1-9]$/.test(U))vn.open||bt("party").hidden?vn.choose(+U.slice(-1)-1):nn.say(+U.slice(-1)-1);else if(U==="KeyN")it=!it,N.mute(it);else if(U==="KeyR"&&B==="ski"&&!at&&!T.onFoot){let V=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-V[0],V[1])),dt(),P.lift()}};addEventListener("keydown",U=>{if(U.target instanceof HTMLInputElement){U.code==="Escape"&&(U.target.blur(),nn.toggle(!1));return}if(B==="menu"&&!bt("party").hidden){U.code==="Escape"&&nn.toggle(!1);return}if(B!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(U.code)&&U.preventDefault(),U.repeat||B==="dress"){U.code==="Escape"&&Le(!1);return}if(N.start(),X.add(U.code),B==="menu"&&(U.code==="Enter"||U.code==="Space"))return fe();oe(U.code)}),addEventListener("keyup",U=>X.delete(U.code));let gt=null;bt("view").addEventListener("pointerdown",U=>{gt=[U.clientX,U.clientY],bt("view").setPointerCapture(U.pointerId)}),bt("view").addEventListener("pointermove",U=>{if(gt&&B==="dress"){qe+=(U.clientX-gt[0])*.009,gt=[U.clientX,U.clientY];return}!gt||!T.onFoot||(y.yaw-=(U.clientX-gt[0])*.005,y.pitch=Wr(y.pitch+(U.clientY-gt[1])*.004,-1.1,1.1),gt=[U.clientX,U.clientY])}),addEventListener("pointerup",()=>{gt=null}),addEventListener("blur",()=>{X.clear();for(let U in ut)ut[U]=0;J.x=0});let fe=()=>{N.start(),bt("menu").hidden=!0,ae(_.lifts.find(U=>U.name.startsWith(yn.start))),bt("hud").hidden=!1};bt("park").onclick=()=>{N.start(),bt("menu").hidden=!0,bt("hud").hidden=!1,Yt(r.parks[0])},bt("go").onclick=fe,bt("pickrun").onclick=()=>{N.start(),bt("menu").hidden=!0,bt("hud").hidden=!1,Dt(!0)},bt("lift").onclick=At,bt("feet").onclick=Ze,bt("mb").onclick=()=>Dt(bt("map").hidden),bt("vb").onclick=()=>oe("KeyC"),bt("wx").onclick=()=>R(),bt("mapx").onclick=()=>{B==="menu"?fe():Dt(!1)},document.body.classList.toggle("touch",Hi),bt("pad").addEventListener("pointerdown",U=>{bt("pad").setPointerCapture(U.pointerId),J.on=!0,Qt(U)});let Qt=U=>{if(!J.on)return;let V=bt("pad").getBoundingClientRect(),j=(U.clientX-V.left-V.width/2)/(V.width*.4);J.x=Math.abs(j)<.12?0:Wr(j,-1,1),bt("nub").style.transform=`translate(${J.x*V.width*.32}px,0)`};bt("pad").addEventListener("pointermove",Qt);for(let U of["pointerup","pointercancel"])bt("pad").addEventListener(U,()=>{J.on=!1,J.x=0,bt("nub").style.transform=""});for(let U of["tuck","brake","jump","grab"]){let V=bt("b-"+U);V.addEventListener("pointerdown",j=>{j.preventDefault(),V.setPointerCapture(j.pointerId),ut[U]=1,N.start()});for(let j of["pointerup","pointercancel"])V.addEventListener(j,()=>{ut[U]=0})}let Nt=e?.34:Math.min(devicePixelRatio,n?2:1.5),pe=()=>{s.setPixelRatio(Nt),s.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,A.mesh.material.uniforms.uPx.value=innerHeight*Nt*.8};addEventListener("resize",pe),pe();let Ue=new H,tn=new H,bs=new H,qs=new re,Xr=new De,Ne=new H,qr=new H(0,1,0),Mn=new H,Ss=new Ki,ha=new re;function ua(U,V,j){let st=L.x+(T.x-L.x)*U,St=L.y+(T.y-L.y)*U,Mt=L.z+(T.z-L.z)*U,Ct=T.yaw-L.yaw;Ct=Math.atan2(Math.sin(Ct),Math.cos(Ct));let qt=L.yaw+Ct*U,Jt=1-Math.exp(-V*(T.air?2:14));if(Ne.set(...T.air?[0,1,0]:T.n),qr.lerp(Ne,wt?1:Jt).normalize(),Ue.copy(qr),tn.set(Math.sin(qt),0,-Math.cos(qt)),T.air&&!T.down){let te=Math.hypot(T.vx,T.vz);tn.y=Wr(T.vy/Math.max(te,4),-.7,.4)*.55}if(tn.addScaledVector(Ue,-tn.dot(Ue)).normalize(),bs.crossVectors(tn,Ue),qs.makeBasis(bs,Ue,Ne.copy(tn).negate()),M.root.quaternion.setFromRotationMatrix(qs),M.root.position.set(st,St+.02,Mt),T.flip){Xr.setFromAxisAngle(Ne.set(1,0,0),-T.flip),M.root.quaternion.multiply(Xr);let te=.85;M.root.position.addScaledVector(Ue,te).sub(Ne.set(0,te,0).applyQuaternion(M.root.quaternion))}M.update(T,j,V,!!at),M.tumble(T,V,r),M.sync()}function Ys(U){let V=Math.hypot(T.vx,T.vz),j=M.root.position,st=tt===2&&!(T.down>0)&&!(T.rise>0);if(wt?Et.copy(tn):(Ne.set(T.vx,0,T.vz),V>1.5?Ne.normalize():Ne.set(tn.x,0,tn.z).normalize(),Et.lerp(Ne,1-Math.exp(-U*(1.6+V*.12)))),Et.y=0,Et.normalize(),T.onFoot){let qt=S.near(j.x,j.z,1),Jt=qt&&(qt.in(j.x,j.z)||Math.abs(qt.local(j.x,j.z)[0])<2&&qt.local(j.x,j.z)[1]<1.2&&qt.local(j.x,j.z)[1]>-1),te=Math.cos(y.pitch);Mn.set(Math.sin(T.yaw)*te,Math.sin(y.pitch),-Math.cos(T.yaw)*te),M.root.visible=!Jt,Jt?(o.position.set(j.x,j.y+1.68+(Math.cos(y.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),j.z),Mn.multiplyScalar(5).add(o.position)):(Ne.set(j.x-Math.sin(T.yaw)*3.4,j.y+2.1,j.z+Math.cos(T.yaw)*3.4),Ne.y=Math.max(Ne.y,r.y(Ne.x,Ne.z)+.8),wt?zt.copy(Ne):zt.lerp(Ne,1-Math.exp(-U*9)),o.position.copy(zt),Mn.multiplyScalar(4).add(Ne.set(j.x,j.y+1.35,j.z))),o.up.set(0,1,0),o.lookAt(Mn),o.fov+=((Jt?72:60)-o.fov)*(wt?1:Math.min(1,U*6)),M.firstPerson(!1),Et.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),wt=!1;return}let St=r.slope(j.x,j.z,8),Mt=St[0]*Et.x+St[1]*Et.z;if(M.firstPerson(st),st){if(o.position.copy(M.eye).applyMatrix4(M.root.matrixWorld.compose(M.root.position,M.root.quaternion,Ne.set(1,1,1))).addScaledVector(tn,.02),Mn.copy(o.position).addScaledVector(T.flip?tn:Et,10),Mn.y+=Mt*8-1.2,o.up.copy(Ue).lerp(Ne.set(0,1,0),.6).addScaledVector(bs,T.lean*.25),T.flip){o.quaternion.copy(M.root.quaternion);return}}else{let qt=(tt?3.6:6.2)+V*.055,Jt=(tt?1.75:2.5)+V*.012;Ne.copy(j).addScaledVector(Et,-qt),Ne.y=j.y-Mt*qt*.75+Jt;let te=wt?1:1-Math.exp(-U*11);wt?zt.copy(Ne):(zt.x+=(Ne.x-zt.x)*Math.max(te,.35),zt.z+=(Ne.z-zt.z)*Math.max(te,.35),zt.y+=(Ne.y-zt.y)*te),zt.y=Math.max(zt.y,r.y(zt.x,zt.z)+1),o.position.copy(zt),Mn.copy(j).addScaledVector(Et,5+V*.2),Mn.y+=1+Mt*(5+V*.2)*.8,o.up.set(0,1,0).addScaledVector(bs,T.lean*.07)}jt>0&&(jt-=U,o.position.y+=Math.sin(jt*70)*jt*.25),o.lookAt(Mn);let Ct=(o.aspect<1?74:60)+Math.min(22,V*.55)+(st?12:0);o.fov+=(Ct-o.fov)*(wt?1:Math.min(1,U*3)),wt=!1}function fa(U){if(T.air||T.rail||at||T.onFoot){P.lift();return}let V=[Math.cos(T.yaw),Math.sin(T.yaw)],j=Math.abs(T.edge),st=T.speed;if(T.down>0){if(P.lift(),st>2&&!T.air)for(let qt=0;qt<Math.min(9,st*.7);qt++)C(st*.17,.16);return}if(st>.5)for(let qt of[0,1]){let Jt=qt?.15:-.15,te=T.x+V[0]*Jt,sn=T.z+V[1]*Jt;P.add(qt,te,r.y(te,sn)+.035,sn,V[0],V[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,j+T.slip*.3))}let St=(T.slip*1.7+T.carve*5*ot(st))*Math.min(1,st/6)+Math.max(1-r.surface(T.x,T.z,2),I.fresh*.8)*st*.05,Mt=St*U*26,Ct=T.slip>.8?Math.sign(T.vx*V[0]+T.vz*V[1]):-Math.sign(T.edge);for(let qt=0;qt<Mt+Math.random()-.5;qt++){let Jt=(Math.random()-.7)*1.5,te=Ct*.2;A.add(T.x+V[0]*te+V[1]*Jt,T.y+.05,T.z+V[1]*te-V[0]*Jt,T.vx*.45+V[0]*Ct*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+St*.18),T.vz*.45+V[1]*Ct*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let vn=new Yc(bt("bubs"),bt("say"),bt("talk"),Hi),ws=new H;vn.me={id:"me",at:()=>M.root.visible&&tt!==2?[M.root.position.x,M.root.position.y+2.05,M.root.position.z]:ws.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},vn.none=()=>$t("Nobody close enough","Ski up to someone and try again"),vn.near=()=>Yr().find(U=>U.d<26);function Yr(){let U=[],V=M.root.position,j=(st,St,Mt,Ct,qt,Jt,te,sn)=>{let se=Math.hypot(St-V.x,Mt-V.y-1.9,Ct-V.z);se<qt&&U.push({id:st,d:se,tags:Jt,at:te,hold:sn})};if(at){let{L:st,i:St,k:Mt}=at;for(let Ct=0;Ct<st.seats;Ct++)if(Ct!==Mt&&_.taken(st,St,Ct)){let qt=()=>{if(!at||at.L!==st||at.i!==St)return null;let te=_.at(st,at.s,1),sn=_.seat(st,St,Ct);return[te[0]-st.dz*sn,te[1]-Dr+1.62,te[2]+st.dx*sn]},Jt=qt();j("c"+St+Ct,...Jt,9,["lift","any"],qt)}return U}return O?(S.people.forEach((st,St)=>{if(st.root.visible){let Mt=st.root.position;j("i"+St,Mt.x,Mt.y+1.5,Mt.z,16,["lodge","any"],()=>st.root.visible&&O?[Mt.x,Mt.y+1.55,Mt.z]:null)}}),U.sort((st,St)=>st.d-St.d)):(E.list.forEach((st,St)=>{let Mt=st.r;if(!Mt.live||Mt.s.down>0)return;let Ct=Mt.falls,qt=()=>Mt.live?[st.h.root.position.x,st.h.root.position.y+2.05*(st.h.scale||1),st.h.root.position.z]:null,Jt=qt();j("s"+St,...Jt,28,["any","run",...Mt.level===0?["learner"]:Mt.level===3?["expert"]:[]],qt,()=>{T.speed<6&&(Mt.stop=Math.max(Mt.stop,9))})}),_.lines.forEach(([st,St],Mt)=>{if(Mt%10===3||Math.hypot(st-V.x,St-V.z)>16)return;let Ct=r.y(st,St)+2.05;j("q"+Mt,st,Ct,St,16,["lift","any"],()=>[st,Ct,St])}),U.sort((st,St)=>st.d-St.d))}let da=/^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(Ms.get("server")||"");function pa(U){let V=U.track.s;if(Dt(!1),B!=="ski")return;if(U.L){let St=nn.free(U);if(St<0)return $t("Their chair is full","Meet them at the top");T.onFoot&&W(),T.down=0,T.air=!1,T.rail=null,T.vx=T.vy=T.vz=0,at=Pt(U.L,0,{i:U.i,k:St,s:U.track.ride.s}),P.lift(),wt=!0;return}let j=S.near(V.x,V.z,1);if(j&&(j.in(V.x,V.z)||j.floor(V.x,V.z)>r.y(V.x,V.z)+.1))return Wt(j);let st=null;for(let St of[2.4,3.6,5])for(let Mt of[Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI]){if(st)break;let Ct=V.x+Math.sin(V.yaw+Mt)*St,qt=V.z-Math.cos(V.yaw+Mt)*St,Jt=!(r.ropes&&r.ropes.cross(V.x,V.z,Ct,qt))&&!_.hit(Ct,qt,.6)&&!S.near(Ct,qt,1);r.eachTree(Ct,qt,1.8,te=>{Math.hypot(r.tx[te]-Ct,r.tz[te]-qt)<1.7&&(Jt=!1)}),Jt&&(st=[Ct,qt])}if(!st)return $t("No room there","Too many trees. Try again in a moment");yt(st[0],st[1],V.yaw,null),$t("Here you are","Next to "+U.name)}let nn=new Zc({url:da?Ms.get("server"):"wss://above-treeline-server.fly.dev",getPass:async()=>ss&&ss.getPass?ss.getPass("above-treeline"):null,mountain:ts,look:()=>Ei,sky:I,talk:vn,world:r,lifts:_,scene:a,casters:l,make:U=>new Ai(v,g,{look:U,low:!0}),panel:bt("party"),tags:bt("bubs"),toast:$t,touch:Hi,goTo:pa,begin:()=>{B==="menu"&&fe()},change:(U,V)=>{let j=new URL(location.href);j.searchParams.set("m",U),j.searchParams.set("party",V),location.replace(j)}});bt("pb").onclick=()=>nn.toggle(),bt("friends").onclick=()=>{N.start(),nn.toggle(!0)};let Zr=0,Jr=0;function ma(U){if(B!=="ski")return vn.clear();let V=I.now,j=[I.name==="Blizzard"?"blizzard":V[2]>.1?"snow":V[0]<.3?"sun":"any"];I.fresh>.55&&j[0]!=="blizzard"&&j.push("fresh"),vn.step(U,Yr(),j);let st=!at&&!T.onFoot&&r.slow.in(T.x,T.z);bt("slow").hidden=!st,Jr-=U,Zr=st&&T.speed>13.4?Zr+U:0,Zr>.8&&Jr<0&&(Jr=25,$t("Slow zone","Keep it under 30 mph here"),vn.note("fast"))}let R=()=>{B==="ski"&&!ct&&(I.skip(),nn.sky(I.i))};function Y(U){I.step(U,B==="ski");{let V=S.near(o.position.x,o.position.z,1);O=!!(V&&T.onFoot&&B==="ski"&&V.in(o.position.x,o.position.z))}$p(I,v.uWx.value,O),T.fresh=I.fresh,B==="menu"&&v.uWx.value.set(0,0,0,0),I.news&&B==="ski"&&ke<=0&&($t(...I.news),I.news=null),bt("wx").textContent=(Hi?"":"B  ")+I.name}let ot=U=>Math.min(1,Math.max(0,(U-5)/12));function et(U){if(e)return;let V=Ne.set(U.x+Et.x*22,U.y,U.z+Et.z*22),j=2*h/c;p.position.copy(V).addScaledVector(f,130),p.up.set(0,1,0),p.lookAt(V),p.updateMatrixWorld();let st=V.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new H(1,0,0).applyQuaternion(p.quaternion),Math.round(st.x/j)*j-st.x).addScaledVector(new H(0,1,0).applyQuaternion(p.quaternion),Math.round(st.y/j)*j-st.y),p.updateMatrixWorld(),d.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let St=m.mesh;s.setRenderTarget(u),s.clear(),s.render(l,p),a.overrideMaterial=q,s.render(a,p),a.overrideMaterial=null,s.setRenderTarget(null)}function nt(U){o.updateProjectionMatrix(),o.updateMatrixWorld(),v.uEye.value.copy(o.position),v.uTime.value+=U,F.update(U,I,o.position,O||B==="menu",innerWidth*Nt,innerHeight*Nt),Ss.setFromProjectionMatrix(ha.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),m.update(o.position,B==="menu"?o.position:M.root.position,Ss),x.update(o.position);{let V=B==="menu"?o.position:T;B==="menu"&&(E.first=!0),E.update(U,V,o.position,Ss,A),E.lines(_,o.position,r),S.live(U)}_.update(o.position,at),et(B==="menu"?o.position:M.root.position),s.clear(),s.render(a,o)}function Ft(U,V){if(T.riding=!!at,_.step(U),E.step(U,T,j=>{T.crash("Ran into someone",j)}),at){let j=at,st=j.L;if(st.rate=V.tuck?4:1,j.s=_.chairU(st,j.i),j.s>st.len-3||j.s<0)return st.rate=1,ae(st);let St=_.at(st,j.s,1),Mt=_.seat(st,j.i,j.k);T.x=St[0]-st.dz*Mt,T.z=St[2]+st.dx*Mt,T.y=St[1]-Dr-.02+(1-M.scale)*.43,T.yaw=Math.atan2(st.dx,-st.dz),T.vx=st.dx*st.v,T.vz=st.dz*st.v,T.vy=0,T.speed=st.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],dt();return}if(T.onFoot){if(y.step(T,V,U),y.stepped){let j=S.near(T.x,T.z,1),st=Math.abs(y.v);if(j&&j.floor(T.x,T.z)>-1e8)N.hit(.05+st*.01,110);else if(N.hit(.05+st*.012,700),st>2.4)for(let St=0;St<5;St++)C(.5,.05)}dt();return}for(mt=Math.min(mt+U,.1);mt>=Fr;)dt(),T.step(V),mt-=Fr,T.down<=0&&!T.air&&r.slow.hit(L.x,L.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=L.x,T.z=L.z,T.y=L.y,T.vx*=-.3,T.vz*=-.3)),D(),K&&!K.done&&(K.t+=Fr,T.air||(K.top=Math.max(K.top,T.speed)));K&&!K.done&&K.y0-T.y>60&&_.near(T.x,T.z,42)&&$()}let Xt=0,Ut=performance.now(),kt=0,ne=0,ie=0,we=U=>{let V=U*.015-.5,j=yn.fly;o.position.set(j.x-Math.sin(V)*j.dx,j.y,j.z-Math.cos(V)*j.dz),o.up.set(0,1,0),o.lookAt(...j.at),o.fov=52};function Kt(U){Xt>90?setTimeout(()=>requestAnimationFrame(Kt),Math.min(400,Xt)):requestAnimationFrame(Kt);let V=(U-Ut)/1e3;Ut=U;let j=Math.min(.05,V);if(document.hidden||(V<.5&&!e&&B==="ski"&&!ct&&(V>1/42?(kt++,ne=0):(kt=Math.max(0,kt-1),ne++),kt>45&&Nt>.6&&(Nt=Math.max(.6,Nt*.85),kt=0,pe(),Nt<.75&&x.near>60&&(x.near=60,x.cx=1e9)),ne>900&&Nt<Math.min(devicePixelRatio,n?2:1.5)*.99&&(Nt*=1.1,ne=0,pe())),nn.send(T,Ce(),at&&{lift:_.lifts.indexOf(at.L),k:at.k,s:at.s},ct||B!=="ski"),B==="menu"&&(ie=V>.3&&!document.hidden?ie+1:ie>2?ie:0),ct))return;let st=performance.now();if(Re(j),e){let St=new Uint8Array(4);s.getContext().readPixels(0,0,1,1,6408,5121,St)}Xt=performance.now()-st}let ge="menu",qe=.35,Ve={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function Le(U){if(U){if(B==="dress"||at||T.air||T.rail||T.down>0||B==="ski"&&T.speed>2.5)return;Dt(!1),ge=B,B==="menu"&&(bt("menu").hidden=!0,ae(_.lifts.find(V=>V.name.startsWith(yn.start)))),B="dress",bt("hud").hidden=!0,qe=.35,M.gear(!0),dn()}else sm(),nn.link.say({type:"look",look:Ei}),B=ge,bt("menu").hidden=ge!=="menu",bt("hud").hidden=ge==="menu",ge==="menu"&&(K=null),M.gear(!T.onFoot),wt=!0,X.clear();bt("dress").hidden=!U}let dn=Zp(bt("rowsd"),Ei,()=>ca());bt("mine").onclick=bt("mine2").onclick=()=>Le(!0),bt("dok").onclick=()=>Le(!1),bt("drand").onclick=()=>{Object.assign(Ei,Yp()),ca(),dn()};function Zt(U){let V=r.slope(T.x,T.z,8),j=Math.atan2(-V[0],V[1]),st=innerWidth<=innerHeight,St=st?5.4:4.1,Mt=st?0:.95,Ct=r.y(T.x,T.z);M.firstPerson(!1),M.root.visible=!0,M.root.position.set(T.x,Ct+.03,T.z),Ue.set(...r.normal(T.x,T.z,.5,[0,1,0])),M.root.quaternion.setFromUnitVectors(Ne.set(0,1,0),Ue).multiply(Xr.setFromAxisAngle(Ne,-(j+qe))),M.update(Ve,{},U),M.sync();let qt=Math.sin(j),Jt=-Math.cos(j),te=st?.15:.88;o.position.set(T.x+qt*St,Math.max(Ct+1.35+V[0]*qt*St+V[1]*Jt*St*1,r.y(T.x+qt*St,T.z+Jt*St)+.7),T.z+Jt*St),o.up.set(0,1,0),o.lookAt(T.x+Jt*Mt,Ct+te,T.z-qt*Mt),o.fov=36}let pn="";function Re(U,V=Ce(),j){if((e||ie>2)&&B==="menu"){let st=innerWidth+"x"+innerHeight;if(pn===st)return;pn=st}else pn="";if(B==="dress")Zt(U);else if(B==="menu")M.root.visible=!1,we(v.uTime.value);else{M.root.visible=!0,S.update(T.x,T.z),Ft(U,V),ua(at?1:mt/Fr,U,V),Ys(U);{let st=window.__ski.fixed;st&&(o.position.set(st[0],st[1],st[2]),o.up.set(0,1,0),o.lookAt(st[3],st[4],st[5]),o.fov=50)}fa(U),pt(U)}nn.step(U,o,innerWidth,innerHeight,T),E.friends=nn.spots,ma(U),A.update(U),Y(U),N.update(T,B==="menu"||!!at,B==="menu"?0:Math.min(1,I.now[3]/17)**2*(.6+.4*I.gust)*(O?.25:1)),j||(nt(U),B==="ski"&&vn.draw(U,o,innerWidth,innerHeight))}window.__ski={riding:()=>at&&{lift:_.lifts.indexOf(at.L),k:at.k,s:at.s},party:nn,talk:vn,folk:Yr,sky:I,snowfall:F,spray:A,s:T,world:r,crowd:E,view:()=>tt,tick:Re,run:U=>{for(let V=0;V<U*60;V++)Re(1/60,Ce(),!0)},dropIn:yt,startRun:_t,toPark:Yt,topOf:ae,lifts:_,renderer:s,body:M,rideLift:(U,V)=>{let j=_.lifts.find(st=>st.name===U);at=Pt(j,V),B="ski",wt=!0},toLodge:Wt,lodges:S,walker:y,skisOff:ve,skisOn:W,dress:Le,mine:Ei,wear:()=>ca(),soft:e,setView:U=>{tt=U,wt=!0},cam:o,terrain:m,trees:x,toggleMap:Dt,hide:()=>{bt("menu").hidden=!0,bt("hud").hidden=!1}},bt("bar").style.width="100%",bt("load").hidden=!0,bt("menu").hidden=!1,Ms.has("still")?Re(.016):requestAnimationFrame(Kt),window.__ready=!0,/^[A-Z]{5}$/.test(Ms.get("party")||"")&&nn.join(Ms.get("party"))}c_().catch(i=>{console.error(i),bt("load").hidden=!1,bt("msg").textContent="The mountain could not load: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
