(()=>{var Md=0,Mh=1,Sd=2;var xo=1,bd=2,or=3,Ei=0,vn=1,ge=2,Ts=0,ar=1,vo=2,Sh=3,bh=4,wd=5;var As=100,Td=101,Ad=102,Ed=103,Cd=104,Rd=200,Id=201,Pd=202,Ld=203,wh=204,Th=205,Nd=206,Dd=207,Ud=208,Fd=209,Od=210,zd=211,Bd=212,kd=213,Vd=214,Ia=0,Pa=1,La=2,Ks=3,Na=4,Da=5,Ua=6,Fa=7,Ah=0,Gd=1,Hd=2,Ci=0,Eh=1,Ch=2,Rh=3,Ih=4,Ph=5,Lh=6,Nh=7;var Dh=300,qi=301,hs=302,yo=303,_o=304,Oa=1e3,Xn=1001,za=1002,ze=1003,dl=1004;var Uh=1005;var Qe=1006,Wd=1007;var Fn=1008;var tn=1009,Fh=1010,Oh=1011,lr=1012,fl=1013,Jn=1014,In=1015,$n=1016,pl=1017,ml=1018,Es=1020,zh=35902,Bh=35899,kh=1021,Vh=1022,rn=1023,wi=1026,Ri=1027,cr=1028,gl=1029,us=1030,xl=1031;var vl=1033,Mo=33776,So=33777,bo=33778,wo=33779,yl=35840,_l=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Tl=37496,Al=37488,El=37489,To=37490,Cl=37491,Rl=37808,Il=37809,Pl=37810,Ll=37811,Nl=37812,Dl=37813,Ul=37814,Fl=37815,Ol=37816,zl=37817,Bl=37818,kl=37819,Vl=37820,Gl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ao=36285,Zl=36286;var Vr=2300,Ba=2301,Ca=2302,uh=2303,dh=2400,fh=2401,ph=2402;var Xd=3200;var Gh=0,qd=1,Yi="",bn="srgb",Ms="srgb-linear",Gr="linear",Oe="srgb";var Ra=7680;var Yd=519,Zd=512,Jd=513,$d=514,Hh=515,Kd=516,jd=517,Wh=518,Xh=519,Qd=35044,mi=35048;var Re="300 es",ni=2e3,Hr=2001;function zp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tf(){let s=Wr("canvas");return s.style.display="block",s}var Vu={},js=null;function qh(...s){let t="THREE."+s.shift();js?js("log",t,...s):console.log(t,...s)}function ef(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function he(...s){s=ef(s);let t="THREE."+s.shift();if(js)js("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function le(...s){s=ef(s);let t="THREE."+s.shift();if(js)js("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function bi(...s){let t=s.join(" ");t in Vu||(Vu[t]=!0,he(...s))}function nf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sf={[Ia]:Ia,[La]:Ua,[Na]:Na,[Ks]:Da,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Da]:Ks},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bc=Math.PI/180,ka=180/Math.PI;function hr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function Vp(s,t){return(s%t+t)%t}function kc(s,t,e){return(1-e)*s+e*t}function Jl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Yh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Hp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],f=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==f||h!==d){let m=l*p+c*f+h*d+u*v;m<0&&(p=-p,f=-f,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+p*a,c=c*g+f*a,h=h*g+d*a,u=u*g+v*a}else{l=l*g+p*a,c=c*g+f*a,h=h*g+d*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-a*f,t[e+2]=c*d+h*f+a*p-l*u,t[e+3]=h*d-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),f=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new V,Gu=new Le,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],v=i[0],m=i[3],g=i[6],y=i[1],M=i[4],_=i[7],b=i[2],S=i[5],x=i[8];return r[0]=o*v+a*y+l*b,r[3]=o*m+a*M+l*S,r[6]=o*g+a*_+l*x,r[1]=c*v+h*y+u*b,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*x,r[2]=p*v+f*y+d*b,r[5]=p*m+f*M+d*S,r[8]=p*g+f*_+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,d=e*u+n*p+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=p*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new de,Hu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let s={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?Gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ms]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),s}var Ce=Wp();function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Wr("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hc(i[o].image)):r.push(Hc(i[o]))}else r=Hc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var qp=0,Wc=new V,Rn=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Xn,i=Xn,r=Qe,o=Fn,a=rn,l=tn,c=s.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=hr(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oa:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oa:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Dh;Rn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,b=(g+1)/2,S=(h+p)/4,x=(u+v)/4,w=(d+m)/4;return M>_&&M>b?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=x/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=w/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,u,p,f,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,f,d,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,p,f,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=f,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,d=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=d+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,v=c*u;e[0]=p+v*a,e[4]=d*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-d,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,d=a*h,v=a*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=d*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,f=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Zp)}lookAt(t,e,n){let i=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Qi.crossVectors(n,Hn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Qi.crossVectors(n,Hn)),Qi.normalize(),jo.crossVectors(Hn,Qi),i[0]=Qi.x,i[4]=jo.x,i[8]=Hn.x,i[1]=Qi.y,i[5]=jo.y,i[9]=Hn.y,i[2]=Qi.z,i[6]=jo.z,i[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],b=n[15],S=i[0],x=i[4],w=i[8],R=i[12],A=i[1],D=i[5],I=i[9],P=i[13],O=i[2],F=i[6],W=i[10],z=i[14],T=i[3],B=i[7],U=i[11],Z=i[15];return r[0]=o*S+a*A+l*O+c*T,r[4]=o*x+a*D+l*F+c*B,r[8]=o*w+a*I+l*W+c*U,r[12]=o*R+a*P+l*z+c*Z,r[1]=h*S+u*A+p*O+f*T,r[5]=h*x+u*D+p*F+f*B,r[9]=h*w+u*I+p*W+f*U,r[13]=h*R+u*P+p*z+f*Z,r[2]=d*S+v*A+m*O+g*T,r[6]=d*x+v*D+m*F+g*B,r[10]=d*w+v*I+m*W+g*U,r[14]=d*R+v*P+m*z+g*Z,r[3]=y*S+M*A+_*O+b*T,r[7]=y*x+M*D+_*F+b*B,r[11]=y*w+M*I+_*W+b*U,r[15]=y*R+M*P+_*z+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*p,M=a*f-c*u,_=a*p-l*u,b=o*f-c*h,S=o*p-l*h,x=o*u-a*h;return e*(v*y-m*M+g*_)-n*(d*y-m*b+g*S)+i*(d*M-v*b+g*x)-r*(d*_-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],v=t[13],m=t[14],g=t[15],y=e*a-n*o,M=e*l-i*o,_=e*c-r*o,b=n*l-i*a,S=n*c-r*a,x=i*c-r*l,w=h*v-u*d,R=h*m-p*d,A=h*g-f*d,D=u*m-p*v,I=u*g-f*v,P=p*g-f*m,O=y*P-M*I+_*D+b*A-S*R+x*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(a*P-l*I+c*D)*F,t[1]=(i*I-n*P-r*D)*F,t[2]=(v*x-m*S+g*b)*F,t[3]=(p*S-u*x-f*b)*F,t[4]=(l*A-o*P-c*R)*F,t[5]=(e*P-i*A+r*R)*F,t[6]=(m*_-d*x-g*M)*F,t[7]=(h*x-p*_+f*M)*F,t[8]=(o*I-a*A+c*w)*F,t[9]=(n*A-e*I-r*w)*F,t[10]=(d*S-v*_+g*y)*F,t[11]=(u*_-h*S-f*y)*F,t[12]=(a*R-o*D-l*w)*F,t[13]=(e*D-n*R+i*w)*F,t[14]=(v*M-d*b-m*y)*F,t[15]=(h*b-u*M+p*y)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,d=r*u,v=o*h,m=o*u,g=a*u,y=l*c,M=l*h,_=l*u,b=n.x,S=n.y,x=n.z;return i[0]=(1-(v+g))*b,i[1]=(f+_)*b,i[2]=(d-M)*b,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(p+g))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(d+M)*x,i[9]=(m-y)*x,i[10]=(1-(p+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Os.set(i[0],i[1],i[2]).length(),a=Os.set(i[4],i[5],i[6]).length(),l=Os.set(i[8],i[9],i[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,h=1/a,u=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===ni)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Hr)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===ni)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Hr)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new V,oi=new se,Yp=new V(0,0,0),Zp=new V(1,1,1),Qi=new V,jo=new V,Hn=new V,Xu=new se,qu=new Le,sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Yu=new V,zs=new Le,Oi=new se,Qo=new V,Lr=new V,$p=new V,Kp=new Le,Zu=new V(1,0,0),Ju=new V(0,1,0),$u=new V(0,0,1),Ku={type:"added"},jp={type:"removed"},Bs={type:"childadded",child:null},Xc={type:"childremoved",child:null},qc=!0,Yc=!0,ui=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new sn,n=new Le,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new de}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=qc,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Lr,Qo,this.up):Oi.lookAt(Qo,Lr,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(Oi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=t}};ui.DEFAULT_UP=new V(0,1,0);var Xe=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=Vp(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,i),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Ce.workingToColorSpace(Sn.copy(this),t),Math.round(we(Sn.r*255,0,255))*65536+Math.round(we(Sn.g*255,0,255))*256+Math.round(we(Sn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=bn){Ce.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,i=Sn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(gs),ai.s===0&&(ai.h=gs.h),gs.s===0&&(gs.h=ai.h);let n=kc(ai.h,gs.h,e),i=kc(ai.s,gs.s,e),r=kc(ai.l,gs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Me;Me.NAMES=rf;var is=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new V,zi=new V,Jc=new V,Bi=new V,ks=new V,Vs=new V,ju=new V,$c=new V,Kc=new V,jc=new V,Qc=new Ve,th=new Ve,eh=new Ve,Yr=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),li.subVectors(t,e),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){li.subVectors(i,e),zi.subVectors(n,e),Jc.subVectors(t,e);let o=li.dot(li),a=li.dot(zi),l=li.dot(Jc),c=zi.dot(zi),h=zi.dot(Jc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(th,r.y),o.addScaledVector(eh,r.z),o}static isFrontFacing(t,e,n,i){return li.subVectors(n,e),zi.subVectors(t,e),li.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ks.subVectors(i,n),Vs.subVectors(r,n),$c.subVectors(t,n);let l=ks.dot($c),c=Vs.dot($c);if(l<=0&&c<=0)return e.copy(n);Kc.subVectors(t,i);let h=ks.dot(Kc),u=Vs.dot(Kc);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);jc.subVectors(t,r);let f=ks.dot(jc),d=Vs.dot(jc);if(d>=0&&f<=d)return e.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Vs,a);let m=h*d-f*u;if(m<=0&&u-h>=0&&f-d>=0)return ju.subVectors(r,i),a=(u-h)/(u-h+(f-d)),e.copy(i).addScaledVector(ju,a);let g=1/(m+v+p);return o=v*g,a=p*g,e.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),ea.subVectors(this.max,Nr),Gs.subVectors(t.a,Nr),Hs.subVectors(t.b,Nr),Ws.subVectors(t.c,Nr),!nh(tm,Gs,Hs,Ws,ea)))return!1;ts.subVectors(Hs,Gs),es.subVectors(Ws,Hs),xs.subVectors(Gs,Ws);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-xs.z,xs.y,ts.z,0,-ts.x,es.z,0,-es.x,xs.z,0,-xs.x,-ts.y,ts.x,0,-es.y,es.x,0,-xs.y,xs.x,0];return nh(e,Gs,Hs,Ws,ea)?(na.crossVectors(ts,es),e=[na.x,na.y,na.z],nh(e,Gs,Hs,Ws,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,ta=new Un,Gs=new V,Hs=new V,Ws=new V,ts=new V,es=new V,xs=new V,Nr=new V,ea=new V,na=new V,vs=new V,tm=[1,0,0,0,1,0,0,0,1];function nh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){vs.fromArray(s,r);let a=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new V,ia=new Ct,em=0,Je=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hp(t,this.array)}};var Zr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Un,Dr=new V,ih=new V,qn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(ih)),this.expandByPoint(Dr.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,ei=new se,sh=new ui,Xs=new V,Wn=new Un,Ur=new Un,Mi=new V,sa=new V,ra=new V,Te=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?Jr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,Wn.min),ra.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(sa.addVectors(Wn.min,Ur.min),ra.addVectors(Wn.max,Ur.max),Wn.expandByPoint(sa),Wn.expandByPoint(ra)):(Wn.expandByPoint(Ur.min),Wn.expandByPoint(Ur.max))}Wn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Mi.add(Xs)),i=Math.max(i,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new V,l[R]=new V;let h=new V,u=new V,p=new V,f=new Ct,d=new Ct,v=new Ct,m=new V,g=new V;function y(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,D),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),u.sub(h),p.sub(h),d.sub(f),v.sub(f);let I=1/(d.x*v.y-v.x*d.y);isFinite(I)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(I),g.copy(p).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(I),a[R].add(m),a[A].add(m),a[D].add(m),l[R].add(g),l[A].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let D=M[R],I=D.start,P=D.count;for(let O=I,F=Math.min(t.count,I+P);O<F;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new V,b=new V,S=new V,x=new V;function w(R){S.fromBufferAttribute(i,R),x.copy(S);let A=a[R];_.copy(A),_.sub(S.multiplyScalar(S.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),b.crossVectors(x,A);let I=b.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,A=n.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)p[d++]=c[f++]}return new Je(p,h,u)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=new V,sm=new V,rm=new de,hi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=rh.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),i=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},om=0,ss=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=ar,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Th,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new V,oh=new V,oa=new V,aa=new V,$r=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oh.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=aa.dot(this.direction),l=-aa.dot(oa),c=aa.lengthSq(),h=Math.abs(1-o*o),u,p,f,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let v=1/h;u*=v,p*=v,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(oh).addScaledVector(oa,p),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,d=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(h),x,w,R,A,D,I,P,O,F,W,z,T;if(_>=b&&_>=S?(R=l,I=u,F=d,T=g,l>=0?(x=c,w=h,A=p,D=f,P=v,O=m,W=y,z=M):(x=h,w=c,A=f,D=p,P=m,O=v,W=M,z=y)):b>=S?(R=c,I=p,F=v,T=y,c>=0?(x=h,w=l,A=f,D=u,P=m,O=d,W=M,z=g):(x=l,w=h,A=u,D=f,P=d,O=m,W=g,z=M)):(R=h,I=f,F=m,T=M,h>=0?(x=l,w=c,A=u,D=p,P=d,O=v,W=g,z=y):(x=c,w=l,A=p,D=u,P=v,O=d,W=y,z=g)),R===0)return null;let B=x/R,U=w/R,Z=1/R,j=A-B*I,$=D-U*I,H=P-B*F,X=O-U*F,it=W-B*T,xt=z-U*T,ut=it*X-xt*H,wt=j*xt-$*it,$t=H*$-X*j;if(i){if(ut<0||wt<0||$t<0)return null}else if((ut<0||wt<0||$t<0)&&(ut>0||wt>0||$t>0))return null;let pt=ut+wt+$t;if(pt===0)return null;let Ht=Z*(ut*I+wt*F+$t*T);return(pt>0?Ht<0:Ht>0)?null:this.at(Ht/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new se,ys=new $r,la=new qn,td=new V,ca=new V,ha=new V,ua=new V,ed=new V,nd=new V,id=new V,da=new Ct,fa=new Ct,pa=new Ct,ah=new Ve,ma=new Ve,sd=new V,ga=new V,ce=class extends ui{constructor(t=new Te,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ah.fromBufferAttribute(o[c],e),a?ma.addScaledVector(ah,u):ma.addScaledVector(ah.sub(n),u))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(la.containsPoint(ys.origin)===!1&&(ys.intersectSphere(la,td)===null||ys.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let m=p[d],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let S=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);i=xa(this,g,t,n,c,h,u,S,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=d,g=v;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=xa(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let m=p[d],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let S=_,x=_+1,w=_+2;i=xa(this,g,t,n,c,h,u,S,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=d,g=v;m<g;m+=3){let y=m,M=m+1,_=m+2;i=xa(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function am(s,t,e,n,i,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ei,a),l===null)return null;ga.copy(a),ga.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:s}}function xa(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ca),s.getVertexAttribute("position",l,ha),s.getVertexAttribute("position",c,ua);let h=am(s,t,e,n,ca,ha,ua,sd);if(h){let u=new V;Yr.getBarycoord(sd,ca,ha,ua,u),i&&(s.getVertexAttribute("uv",a,da),s.getVertexAttribute("uv",l,fa),s.getVertexAttribute("uv",c,pa),h.uv=new Ct().addScaledVector(da,u.x).addScaledVector(fa,u.y).addScaledVector(pa,u.z)),r&&(s.getVertexAttribute("uv1",a,da),s.getVertexAttribute("uv1",l,fa),s.getVertexAttribute("uv1",c,pa),h.uv1=new Ct().addScaledVector(da,u.x).addScaledVector(fa,u.y).addScaledVector(pa,u.z)),o&&(s.getVertexAttribute("normal",a,ed),s.getVertexAttribute("normal",l,nd),s.getVertexAttribute("normal",c,id),h.normal=new V().addScaledVector(ed,u.x).addScaledVector(nd,u.y).addScaledVector(id,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};Yr.getNormal(ca,ha,ua,p.normal),h.face=p,h.barycoord=u}return h}var Hi=class extends Rn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ze,h=ze,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class extends Je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new se,rd=new se,va=[],od=new Un,lm=new se,Fr=new ce,Or=new qn,Wi=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),od.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Or.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qs),rd.multiplyMatrices(n,qs),Fr.matrixWorld=rd,Fr.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,cr,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new qn,cm=new Ct(.5,.5),ya=new V,Xi=class{constructor(t=new hi,e=new hi,n=new hi,i=new hi,r=new hi,o=new hi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(i[0].setComponents(c-o,f-h,g-d,b-y).normalize(),i[1].setComponents(c+o,f+h,g+d,b+y).normalize(),i[2].setComponents(c+a,f+u,g+v,b+M).normalize(),i[3].setComponents(c-a,f-u,g-v,b-M).normalize(),n)i[4].setComponents(l,p,m,_).normalize(),i[5].setComponents(c-l,f-p,g-m,b-_).normalize();else if(i[4].setComponents(c-l,f-p,g-m,b-_).normalize(),e===ni)i[5].setComponents(c+l,f+p,g+m,b+_).normalize();else if(e===Hr)i[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=cm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ya.x=i.normal.x>0?t.max.x:t.min.x,ya.y=i.normal.y>0?t.max.y:t.min.y,ya.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new se,Xa=class s{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Xi),n[i].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Xi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var qa=class extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ld=new se,mh=new $r,_a=new qn,Ma=new V,Kr=class extends ui{constructor(t=new Te,e=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;ld.copy(i).invert(),mh.copy(t.ray).applyMatrix4(ld);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=p,v=f;d<v;d++){let m=c.getX(d);Ma.fromBufferAttribute(u,m),cd(Ma,m,l,i,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=p,v=f;d<v;d++)Ma.fromBufferAttribute(u,d),cd(Ma,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cd(s,t,e,n,i,r,o){let a=mh.distanceSqToPoint(s);if(a<e){let l=new V;mh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jr=class extends Rn{constructor(t=[],e=qi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ss=class extends Rn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Rn{constructor(t,e,n=Jn,i,r,o,a=ze,l=ze,c,h=wi,u=1){if(h!==wi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends di{constructor(t,e=Jn,n=qi,i,r,o=ze,a=ze,l,c=wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},to=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class s extends Te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function d(v,m,g,y,M,_,b,S,x,w,R){let A=_/x,D=b/w,I=_/2,P=b/2,O=S/2,F=x+1,W=w+1,z=0,T=0,B=new V;for(let U=0;U<W;U++){let Z=U*D-P;for(let j=0;j<F;j++){let $=j*A-I;B[v]=$*y,B[m]=Z*M,B[g]=O,c.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[g]=S>0?1:-1,h.push(B.x,B.y,B.z),u.push(j/x),u.push(1-U/w),z+=1}}for(let U=0;U<w;U++)for(let Z=0;Z<x;Z++){let j=p+Z+F*U,$=p+Z+F*(U+1),H=p+(Z+1)+F*(U+1),X=p+(Z+1)+F*U;l.push(j,$,X),l.push($,H,X),T+=6}a.addGroup(f,T,R),f+=T,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class s extends Te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(f,2));function y(){let _=new V,b=new V,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let R=[],A=w/r,D=A*(e-t)+t;for(let I=0;I<=i;I++){let P=I/i,O=P*l+a,F=Math.sin(O),W=Math.cos(O);b.x=D*F,b.y=-A*n+m,b.z=D*W,u.push(b.x,b.y,b.z),_.set(F,x,W).normalize(),p.push(_.x,_.y,_.z),f.push(P,1-A),R.push(d++)}v.push(R)}for(let w=0;w<i;w++)for(let R=0;R<r;R++){let A=v[R][w],D=v[R+1][w],I=v[R+1][w+1],P=v[R][w+1];(t>0||R!==0)&&(h.push(A,D,P),S+=3),(e>0||R!==r-1)&&(h.push(D,I,P),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let b=d,S=new Ct,x=new V,w=0,R=_===!0?t:e,A=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*A,0),p.push(0,A,0),f.push(.5,.5),d++;let D=d;for(let I=0;I<=i;I++){let O=I/i*l+a,F=Math.cos(O),W=Math.sin(O);x.x=R*W,x.y=m*A,x.z=R*F,u.push(x.x,x.y,x.z),p.push(0,A,0),S.x=F*.5+.5,S.y=W*.5*A+.5,f.push(S.x,S.y),d++}for(let I=0;I<i;I++){let P=b+I,O=D+I;_===!0?h.push(O,O+1,P):h.push(O+1,O,P),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(o-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],r=[],o=[],a=new V,l=new se;for(let f=0;f<=t;f++){let d=f/t;i[f]=this.getTangentAt(d,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(we(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(we(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],f*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ya=class extends er{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,i(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var hd=new V,ud=new V,lh=new Zh,ch=new Zh,hh=new Zh,nr=class extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ud.subVectors(i[0],i[1]).add(i[0]),c=ud);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(hd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),lh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,v,m),ch.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,v,m),hh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ch.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),hh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function hm(s,t){let e=1-s;return e*e*t}function um(s,t){return 2*(1-s)*s*t}function dm(s,t){return s*s*t}function Br(s,t,e,n){return hm(s,t)+um(s,e)+dm(s,n)}function fm(s,t){let e=1-s;return e*e*e*t}function pm(s,t){let e=1-s;return 3*e*e*s*t}function mm(s,t){return 3*(1-s)*s*s*t}function gm(s,t){return s*s*s*t}function kr(s,t,e,n,i){return fm(s,t)+pm(s,e)+mm(s,n)+gm(s,i)}var eo=class extends Yn{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,i.x,r.x,o.x,a.x),kr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Yn{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,i.x,r.x,o.x,a.x),kr(t,i.y,r.y,o.y,a.y),kr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends Yn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Yn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Yn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,i.x,r.x,o.x),Br(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Yn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,i.x,r.x,o.x),Br(t,i.y,r.y,o.y),Br(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(dd(a,l.x,c.x,h.x,u.x),dd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:nr,CubicBezierCurve:eo,CubicBezierCurve3:Za,EllipseCurve:er,LineCurve:no,LineCurve3:Ja,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),Ka=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new $a[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},oo=class extends Ka{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new io(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new eo(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new er(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends oo{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new oo().fromJSON(i))}return this}};function xm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=of(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let p=e;p<i;p+=e){let f=s[p],d=s[p+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ao(r,o,e,a,l,c,0),o}function of(s,t,e,n,i){let r;if(i===Nm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=fd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fd(o/n|0,s[o],s[o+1],r);return r&&ir(r,r.next)&&(co(r),r=r.next),r}function ws(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||je(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Em(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?ym(s,n,i,r):vm(s)){t.push(l.i,s.i,c.i),co(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=_m(ws(s),t),ao(s,t,e,n,i,r,2)):o===2&&Mm(s,t,e,n,i,r):ao(ws(s),t,e,n,i,r,1);break}}}function vm(s){let t=s.prev,e=s,n=s.next;if(je(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),p=Math.max(i,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&zr(i,a,r,l,o,c,d.x,d.y)&&je(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ym(s,t,e,n){let i=s.prev,r=s,o=s.next;if(je(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,f=Math.min(a,l,c),d=Math.min(h,u,p),v=Math.max(a,l,c),m=Math.max(h,u,p),g=gh(f,d,t,e,n),y=gh(v,m,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=d&&M.y<=m&&M!==i&&M!==o&&zr(a,h,l,u,c,p,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=d&&_.y<=m&&_!==i&&_!==o&&zr(a,h,l,u,c,p,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=d&&M.y<=m&&M!==i&&M!==o&&zr(a,h,l,u,c,p,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=d&&_.y<=m&&_!==i&&_!==o&&zr(a,h,l,u,c,p,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _m(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ir(n,i)&&lf(n,e,e.next,i)&&lo(n,i)&&lo(i,n)&&(t.push(n.i,e.i,i.i),co(e),co(e.next),e=s=i),e=e.next}while(e!==s);return ws(e)}function Mm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Im(o,a)){let l=cf(o,a);o=ws(o,o.next),l=ws(l,l.next),ao(o,t,e,n,i,r,0),ao(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Sm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=of(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rm(c))}i.sort(bm);for(let r=0;r<i.length;r++)e=wm(i[r],e);return e}function bm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function wm(s,t){let e=Tm(s,t);if(!e)return t;let n=cf(e,s);return ws(n,n.next),ws(e,e.next)}function Tm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(ir(s,e))return e;do{if(ir(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&af(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);lo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Am(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Am(s,t){return je(s.prev,s,t.prev)<0&&je(t.next,s,s.next)<0}function Em(s,t,e,n){let i=s;do i.z===0&&(i.z=gh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Cm(i)}function Cm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function gh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Rm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function af(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function zr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&af(s,t,e,n,i,r,o,a)}function Im(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Pm(s,t)&&(lo(s,t)&&lo(t,s)&&Lm(s,t)&&(je(s.prev,s,t.prev)||je(s,t.prev,t))||ir(s,t)&&je(s.prev,s,s.next)>0&&je(t.prev,t,t.next)>0)}function je(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ir(s,t){return s.x===t.x&&s.y===t.y}function lf(s,t,e,n){let i=ba(je(s,t,e)),r=ba(je(s,t,n)),o=ba(je(e,n,s)),a=ba(je(e,n,t));return!!(i!==r&&o!==a||i===0&&Sa(s,e,t)||r===0&&Sa(s,n,t)||o===0&&Sa(e,s,n)||a===0&&Sa(e,t,n))}function Sa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ba(s){return s>0?1:s<0?-1:0}function Pm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function lo(s,t){return je(s.prev,s,s.next)<0?je(s,t,s.next)>=0&&je(s,s.prev,t)>=0:je(s,t,s.prev)<0||je(s,s.next,t)<0}function Lm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function cf(s,t){let e=xh(s.i,s.x,s.y),n=xh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fd(s,t,e,n){let i=xh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function co(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var vh=class{static triangulate(t,e,n=2){return xm(t,e,n)}},Dn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];pd(t),md(n,t);let o=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,md(n,e[l]);let a=vh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function md(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var sr=class s extends Te{constructor(t=new Ai([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dm,M,_=!1,b,S,x,w;if(g){M=g.getSpacedPoints(h),_=!0,p=!1;let J=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,J),S=new V,x=new V,w=new V}p||(m=0,f=0,d=0,v=0);let R=a.extractPoints(c),A=R.shape,D=R.holes;!Dn.isClockWise(A)&&(A=A.reverse());for(let J=0,st=D.length;J<st;J++){let ct=D[J];Dn.isClockWise(ct)&&(D[J]=ct.reverse())}function P(J){let ct=10000000000000001e-36,Et=J[0];for(let _t=1;_t<=J.length;_t++){let Zt=_t%J.length,Xt=J[Zt],fe=Xt.x-Et.x,ue=Xt.y-Et.y,ve=fe*fe+ue*ue,q=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Et.x),Math.abs(Et.y)),He=ct*q*q;if(ve<=He){J.splice(Zt,1),_t--;continue}Et=Xt}}P(A),D.forEach(P);let O=D.length,F=A;for(let J=0;J<O;J++){let st=D[J];A=A.concat(st)}function W(J,st,ct){return st||le("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,ct)}let z=A.length;function T(J,st,ct){let Et,_t,Zt,Xt=J.x-st.x,fe=J.y-st.y,ue=ct.x-J.x,ve=ct.y-J.y,q=Xt*Xt+fe*fe,He=Xt*ve-fe*ue;if(Math.abs(He)>Number.EPSILON){let pe=Math.sqrt(q),Ee=Math.sqrt(ue*ue+ve*ve),bt=st.x-fe/pe,Ne=st.y+Xt/pe,Ut=ct.x-ve/Ee,ie=ct.y+ue/Ee,N=((Ut-bt)*ve-(ie-Ne)*ue)/(Xt*ve-fe*ue);Et=bt+Xt*N-J.x,_t=Ne+fe*N-J.y;let E=Et*Et+_t*_t;if(E<=2)return new Ct(Et,_t);Zt=Math.sqrt(E/2)}else{let pe=!1;Xt>Number.EPSILON?ue>Number.EPSILON&&(pe=!0):Xt<-Number.EPSILON?ue<-Number.EPSILON&&(pe=!0):Math.sign(fe)===Math.sign(ve)&&(pe=!0),pe?(Et=-fe,_t=Xt,Zt=Math.sqrt(q)):(Et=Xt,_t=fe,Zt=Math.sqrt(q/2))}return new Ct(Et/Zt,_t/Zt)}let B=[];for(let J=0,st=F.length,ct=st-1,Et=J+1;J<st;J++,ct++,Et++)ct===st&&(ct=0),Et===st&&(Et=0),B[J]=T(F[J],F[ct],F[Et]);let U=[],Z,j=B.concat();for(let J=0,st=O;J<st;J++){let ct=D[J];Z=[];for(let Et=0,_t=ct.length,Zt=_t-1,Xt=Et+1;Et<_t;Et++,Zt++,Xt++)Zt===_t&&(Zt=0),Xt===_t&&(Xt=0),Z[Et]=T(ct[Et],ct[Zt],ct[Xt]);U.push(Z),j=j.concat(Z)}let $;if(m===0)$=Dn.triangulateShape(F,D);else{let J=[],st=[];for(let ct=0;ct<m;ct++){let Et=ct/m,_t=f*Math.cos(Et*Math.PI/2),Zt=d*Math.sin(Et*Math.PI/2)+v;for(let Xt=0,fe=F.length;Xt<fe;Xt++){let ue=W(F[Xt],B[Xt],Zt);wt(ue.x,ue.y,-_t),Et===0&&J.push(ue)}for(let Xt=0,fe=O;Xt<fe;Xt++){let ue=D[Xt];Z=U[Xt];let ve=[];for(let q=0,He=ue.length;q<He;q++){let pe=W(ue[q],Z[q],Zt);wt(pe.x,pe.y,-_t),Et===0&&ve.push(pe)}Et===0&&st.push(ve)}}$=Dn.triangulateShape(J,st)}let H=$.length,X=d+v;for(let J=0;J<z;J++){let st=p?W(A[J],j[J],X):A[J];_?(x.copy(b.normals[0]).multiplyScalar(st.x),S.copy(b.binormals[0]).multiplyScalar(st.y),w.copy(M[0]).add(x).add(S),wt(w.x,w.y,w.z)):wt(st.x,st.y,0)}for(let J=1;J<=h;J++)for(let st=0;st<z;st++){let ct=p?W(A[st],j[st],X):A[st];_?(x.copy(b.normals[J]).multiplyScalar(ct.x),S.copy(b.binormals[J]).multiplyScalar(ct.y),w.copy(M[J]).add(x).add(S),wt(w.x,w.y,w.z)):wt(ct.x,ct.y,u/h*J)}for(let J=m-1;J>=0;J--){let st=J/m,ct=f*Math.cos(st*Math.PI/2),Et=d*Math.sin(st*Math.PI/2)+v;for(let _t=0,Zt=F.length;_t<Zt;_t++){let Xt=W(F[_t],B[_t],Et);wt(Xt.x,Xt.y,u+ct)}for(let _t=0,Zt=D.length;_t<Zt;_t++){let Xt=D[_t];Z=U[_t];for(let fe=0,ue=Xt.length;fe<ue;fe++){let ve=W(Xt[fe],Z[fe],Et);_?wt(ve.x,ve.y+M[h-1].y,M[h-1].x+ct):wt(ve.x,ve.y,u+ct)}}}it(),xt();function it(){let J=i.length/3;if(p){let st=0,ct=z*st;for(let Et=0;Et<H;Et++){let _t=$[Et];$t(_t[2]+ct,_t[1]+ct,_t[0]+ct)}st=h+m*2,ct=z*st;for(let Et=0;Et<H;Et++){let _t=$[Et];$t(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let st=0;st<H;st++){let ct=$[st];$t(ct[2],ct[1],ct[0])}for(let st=0;st<H;st++){let ct=$[st];$t(ct[0]+z*h,ct[1]+z*h,ct[2]+z*h)}}n.addGroup(J,i.length/3-J,0)}function xt(){let J=i.length/3,st=0;ut(F,st),st+=F.length;for(let ct=0,Et=D.length;ct<Et;ct++){let _t=D[ct];ut(_t,st),st+=_t.length}n.addGroup(J,i.length/3-J,1)}function ut(J,st){let ct=J.length;for(;--ct>=0;){let Et=ct,_t=ct-1;_t<0&&(_t=J.length-1);for(let Zt=0,Xt=h+m*2;Zt<Xt;Zt++){let fe=z*Zt,ue=z*(Zt+1),ve=st+Et+fe,q=st+_t+fe,He=st+_t+ue,pe=st+Et+ue;pt(ve,q,He,pe)}}}function wt(J,st,ct){l.push(J),l.push(st),l.push(ct)}function $t(J,st,ct){Ht(J),Ht(st),Ht(ct);let Et=i.length/3,_t=y.generateTopUV(n,i,Et-3,Et-2,Et-1);te(_t[0]),te(_t[1]),te(_t[2])}function pt(J,st,ct,Et){Ht(J),Ht(st),Ht(Et),Ht(st),Ht(ct),Ht(Et);let _t=i.length/3,Zt=y.generateSideWallUV(n,i,_t-6,_t-3,_t-2,_t-1);te(Zt[0]),te(Zt[1]),te(Zt[3]),te(Zt[1]),te(Zt[2]),te(Zt[3])}function Ht(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function te(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $a[i.type]().fromJSON(i)),new s(n,t.options)}},Dm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],f=t[i*3+1],d=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(p,1-d),new Ct(v,1-g)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(f,1-d),new Ct(m,1-g)]}};function Um(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fi=class s extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,f=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*p-o;for(let M=0;M<c;M++){let _=M*u-r;d.push(_,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),b=y+1+c*(g+1),S=y+1+c*g;f.push(M,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ho=class s extends Te{constructor(t=new Ai([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let u=i.length/3,p=h.extractPoints(e),f=p.shape,d=p.holes;Dn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=d.length;m<g;m++){let y=d[m];Dn.isClockWise(y)===!0&&(d[m]=y.reverse())}let v=Dn.triangulateShape(f,d);for(let m=0,g=d.length;m<g;m++){let y=d[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],M=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(M,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Fm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var uo=class s extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,p=new V,f=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=o+M*a,b=t*Math.cos(_),S=Math.sqrt(t*t-b*b),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=i+R*r;u.x=-S*Math.cos(A),u.y=b,u.z=S*Math.sin(A),d.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(R+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],b=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&f.push(M,_,S),(g!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fo=class s extends Te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new V,f=new V,d=new V;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,M=(i+1)*(v-1)+m,_=(i+1)*v+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var po=class s extends Te{constructor(t=new so(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Ct,h=new V,u=[],p=[],f=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(f,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let _=o.normals[M],b=o.binormals[M];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,w=Math.sin(x),R=-Math.cos(x);l.x=R*_.x+w*b.x,l.y=R*_.y+w*b.y,l.z=R*_.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){let b=(i+1)*(M-1)+(_-1),S=(i+1)*M+(_-1),x=(i+1)*M+_,w=(i+1)*(M-1)+_;d.push(b,S,w),d.push(S,x,w)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(gd(i))i.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function wn(s){let t={};for(let e=0;e<s.length;e++){let n=Cs(s[e]);for(let i in n)t[i]=n[i]}return t}function gd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Om(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var hf={clone:Cs,merge:wn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new de().fromArray(i.value);break;case"m4":this.uniforms[n].value=new se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function wa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=t,a=2*e-n;break;case ph:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:o=t,l=2*n-e;break;case ph:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),v=d*d,m=v*d,g=-p*m+2*p*v-p*d,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*d+1,M=(-1-f)*m+(1.5+f)*v+.5*d,_=f*m-f*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[c+b]+M*o[l+b]+_*o[u+b];return r}},nl=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},il=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},sl=class extends os{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let p=a*2,f=t-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=f*p+d*2,y=u[g],M=u[g+1],_=t*p+d*2,b=h[_],S=h[_+1],x=Vm(n,e,y,b,i);r[d]=uf(x,v,M,S,m)}return r}};function uf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function km(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Vm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=uf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=km(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),wa(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;wa(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;wa(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){le("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&kp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let v=e[u+d];if(v!==e[p+d]||v!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,wa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function vd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Ba;var as=class extends Zn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Vr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};rl.prototype.ValueTypeName="color";var ol=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};ol.prototype.ValueTypeName="number";var al=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Le.slerpFlat(r,0,o,c-a,o,c,l);return r}},mo=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Vr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=new V,Aa=new Le,Si=new V,go=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,Aa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,Aa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,Si.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ns=new V,yd=new Ct,_d=new Ct,Cn=class extends go{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,yd,_d),e.subVectors(_d,yd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cs=class extends go{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pi=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zs=-90,Js=1,rr=class extends ui{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Zs,Js,t,e);i.layers=this.layers,this.add(i);let r=new Cn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ul=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",Gm=new RegExp("["+$h+"]","g"),Kh="[^"+$h+"]",Hm="[^"+$h.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",Kh),Xm=/(WCOD+)?/.source.replace("WCOD",Hm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Zm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),Jm=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],yh=class{constructor(t,e,n){let i=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(i)||Ea.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=yh;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);var _h=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function jh(s,t,e,n){let i=$m(n);switch(e){case kh:return s*t;case cr:return s*t/i.components*i.byteLength;case gl:return s*t/i.components*i.byteLength;case us:return s*t*2/i.components*i.byteLength;case xl:return s*t*2/i.components*i.byteLength;case Vh:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case vl:return s*t*4/i.components*i.byteLength;case Mo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:case Sl:return Math.max(s,16)*Math.max(t,8)/4;case yl:case Ml:return Math.max(s,8)*Math.max(t,8)/2;case bl:case wl:case Al:case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tl:case To:case Cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ao:case Zl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(s){switch(s){case tn:case Fh:return{byteLength:1,components:1};case lr:case Oh:case $n:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Jn:case fl:case In:return{byteLength:4,components:1};case zh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Df(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function jm(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,u);else{p.sort(i);let f=0;for(let d=1;d<p.length;d++){let v=p[f],m=p[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,p[f]=m)}p.length=f+1;for(let d=0,v=p.length;d<v;d++){let m=p[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ANISOTROPY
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,$0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:d0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:_0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:E0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:W0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:z0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:G0,lights_pars_begin:H0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:$0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Eg,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:zg,skinning_pars_vertex:Bg,skinning_vertex:kg,skinnormal_vertex:Vg,specularmap_fragment:Gg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:$g,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ox,distance_frag:ax,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:bx,meshtoon_vert:wx,meshtoon_frag:Tx,points_vert:Ax,points_frag:Ex,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Ix,sprite_frag:Px},Ro=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rs(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new ce(i,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Qe),new rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new ce(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(s,t,e){return new Ro(s,{minFilter:Fn,generateMipmaps:t,type:$n,colorSpace:Ms,depthBuffer:e})}function dr(s,t,e){return new xe({name:s,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:vn,blending:Ts,depthTest:!1,depthWrite:!1})}function ff(s){return dr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(s){return dr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lx=256,mf=256,Nx=512,eu=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Jl(6/r),16),Lx),a=Math.min(2*o,mf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ql(o,!1,!1),n.texture.minFilter=Qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dx());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===qi||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(i),mf),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dx(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:wn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:wn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Me(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:wn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:wn([kt.points,kt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:wn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:wn([kt.common,kt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:wn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:wn([kt.sprite,kt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:wn([kt.common,kt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:wn([kt.lights,kt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var $l={r:0,b:0,g:0},Ux=new se,Uf=new de;Uf.set(-1,0,0,0,1,0,0,0,1);function Fx(s,t,e,n,i,r){let o=new Me(0),a=i===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,d=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===qi||x===hs||x===yo||x===_o)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new eu(s)),x.renderTarget=d.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(b){let S=!1,x=v(b);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(b,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ce(new rs(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Cs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Oe,(h!==x||u!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ce(new fi(2,2),new xe({name:"BackgroundMaterial",uniforms:Cs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,S){b.getRGB($l,Jh(s)),e.buffers.color.setClear($l.r,$l.g,$l.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,M(o,a)},render:g,addToRenderList:y,dispose:_}}function Ox(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(D,I,P,O,F){let W=!1,z=u(D,O,P,I);r!==z&&(r=z,c(r.object)),W=f(D,O,P,F),W&&d(D,O,P,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(D,I,P,O),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,I,P,O){let F=O.wireframe===!0,W=n[I.id];W===void 0&&(W={},n[I.id]=W);let z=D.isInstancedMesh===!0?D.id:0,T=W[z];T===void 0&&(T={},W[z]=T);let B=T[P.id];B===void 0&&(B={},T[P.id]=B);let U=B[F];return U===void 0&&(U=p(l()),B[F]=U),U}function p(D){let I=[],P=[],O=[];for(let F=0;F<e;F++)I[F]=0,P[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function f(D,I,P,O){let F=r.attributes,W=I.attributes,z=0,T=P.getAttributes();for(let B in T)if(T[B].location>=0){let Z=F[B],j=W[B];if(j===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function d(D,I,P,O){let F={},W=I.attributes,z=0,T=P.getAttributes();for(let B in T)if(T[B].location>=0){let Z=W[B];Z===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));let j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),F[B]=j,z++}r.attributes=F,r.attributesNum=z,r.index=O}function v(){let D=r.newAttributes;for(let I=0,P=D.length;I<P;I++)D[I]=0}function m(D){g(D,0)}function g(D,I){let P=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;P[D]=1,O[D]===0&&(s.enableVertexAttribArray(D),O[D]=1),F[D]!==I&&(s.vertexAttribDivisor(D,I),F[D]=I)}function y(){let D=r.newAttributes,I=r.enabledAttributes;for(let P=0,O=I.length;P<O;P++)I[P]!==D[P]&&(s.disableVertexAttribArray(P),I[P]=0)}function M(D,I,P,O,F,W,z){z===!0?s.vertexAttribIPointer(D,I,P,F,W):s.vertexAttribPointer(D,I,P,O,F,W)}function _(D,I,P,O){v();let F=O.attributes,W=P.getAttributes(),z=I.defaultAttributeValues;for(let T in W){let B=W[T];if(B.location>=0){let U=F[T];if(U===void 0&&(T==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),T==="instanceColor"&&D.instanceColor&&(U=D.instanceColor)),U!==void 0){let Z=U.normalized,j=U.itemSize,$=t.get(U);if($===void 0)continue;let H=$.buffer,X=$.type,it=$.bytesPerElement,xt=X===s.INT||X===s.UNSIGNED_INT||U.gpuType===fl;if(U.isInterleavedBufferAttribute){let ut=U.data,wt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,$t=U.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let pt=0;pt<B.locationSize;pt++)g(B.location+pt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let pt=0;pt<B.locationSize;pt++)m(B.location+pt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let pt=0;pt<B.locationSize;pt++)M(B.location+pt,j/B.locationSize,X,Z,wt*it,($t+j/B.locationSize*pt)*it,xt)}else{if(U.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)g(B.location+ut,U.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ut=0;ut<B.locationSize;ut++)m(B.location+ut);s.bindBuffer(s.ARRAY_BUFFER,H);for(let ut=0;ut<B.locationSize;ut++)M(B.location+ut,j/B.locationSize,X,Z,j*it,j/B.locationSize*ut*it,xt)}}else if(z!==void 0){let Z=z[T];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(B.location,Z);break;case 3:s.vertexAttrib3fv(B.location,Z);break;case 4:s.vertexAttrib4fv(B.location,Z);break;default:s.vertexAttrib1fv(B.location,Z)}}}}y()}function b(){R();for(let D in n){let I=n[D];for(let P in I){let O=I[P];for(let F in O){let W=O[F];for(let z in W)h(W[z].object),delete W[z];delete O[F]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let I=n[D.id];for(let P in I){let O=I[P];for(let F in O){let W=O[F];for(let z in W)h(W[z].object),delete W[z];delete O[F]}}delete n[D.id]}function x(D){for(let I in n){let P=n[I];for(let O in P){let F=P[O];if(F[D.id]===void 0)continue;let W=F[D.id];for(let z in W)h(W[z].object),delete W[z];delete F[D.id]}}}function w(D){for(let I in n){let P=n[I],O=D.isInstancedMesh===!0?D.id:0,F=P[O];if(F!==void 0){for(let W in F){let z=F[W];for(let T in z)h(z[T].object),delete z[T];delete F[W]}delete P[O],Object.keys(P).length===0&&delete n[I]}}}function R(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function zx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Bx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==rn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==In&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:S}}function kx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new hi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(d,p,M,f);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,d){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=f+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var gf=256,Vx=3,Gx=20,Ff=256,Of=16,Hx=3,Wx=new V,Xx=new Me,tc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Wx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Xx));let m=new rr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,Jl(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===hs?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-Vx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Hx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qx(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function Yx(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function Zx(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function Jx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===yo||f===_o)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let v=new Ro(d.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===yo||f===_o,v=f===qi||f===hs;if(d||v){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new tc(s)),m=d?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return d&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new tc(s)),m=d?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,f){return f===yo?p.mapping=qi:f===_o&&(p.mapping=hs),p}function l(p){let f=0,d=6;for(let v=0;v<d;v++)p[v]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function $x(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&bi("WebGLRenderer: "+n+" extension not supported."),i}}}function Kx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(d=>delete i[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=m.count>=65535?Jr:Zr,_=new M(Math.ceil(y/3)*6,1),b=_.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,R=0;w<y;w+=3){let A=x[w+0],D=x[w+1],I=x[w+2];b[R++]=A,b[R++]=D,b[R++]=D,b[R++]=I,b[R++]=I,b[R++]=A}}else{g=m.version;for(let x=0,w=0;x<y;x+=3){let R=x+0,A=x+1,D=x+2;b[w++]=R,b[w++]=A,b[w++]=A,b[w++]=D,b[w++]=D,b[w++]=R}}_.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,_)}function p(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in i){let v=i[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function jx(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=p[m];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tv(s,t,e){let n=new WeakMap,i=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),d===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*b*4*u),x=new Xr(S,_,b,u);x.type=In,x.needsUpdate=!0;let w=M*4;for(let A=0;A<u;A++){let D=m[A],I=g[A],P=y[A],O=_*b*4*A;for(let F=0;F<D.count;F++){let W=F*w;f===!0&&(i.fromBufferAttribute(D,F),S[O+W+0]=i.x,S[O+W+1]=i.y,S[O+W+2]=i.z,S[O+W+3]=0),d===!0&&(i.fromBufferAttribute(I,F),S[O+W+4]=i.x,S[O+W+5]=i.y,S[O+W+6]=i.z,S[O+W+7]=0),v===!0&&(i.fromBufferAttribute(P,F),S[O+W+8]=i.x,S[O+W+9]=i.y,S[O+W+10]=i.z,S[O+W+11]=P.itemSize===4?i.w:1)}}p={count:u,texture:x,size:new Ct(_,b)},n.set(a,p),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function ev(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var nv={[Eh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function iv(s,t,e,n,i,r){let o=new gn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ce(h,u),f=new cs(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,y=null,M=[],_=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<M.length;w++){let R=M[w];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let x=o.width,w=o.height;M.length>0&&a===null&&(a=new gn(x,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new gn(x,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new di(x,w),r===!0&&(c.format=Ri,c.type=Es)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<M.length;A++){let D=M[A];D.setSize&&D.setSize(x,w),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ci&&M.length===0)return!1;if(y=x,x!==null){let w=x.width,R=x.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return _===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ci,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let R=o,A=a;for(let D=0;D<M.length;D++){let I=M[D];I.enabled!==!1&&(I.render(S,A,R,w),I.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(d!==S.outputColorSpace||v!==S.toneMapping){d=S.outputColorSpace,v=S.toneMapping,u.defines={},Ce.getTransfer(d)===Oe&&(u.defines.SRGB_TRANSFER="");let D=nv[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(p,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zf=new Rn,Bf=new di(1,1),kf=new Qr(1),Vf=new Xr,Gf=new Ha,Hf=new jr,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function fr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=xf[i];if(r===void 0&&(r=new Float32Array(i),xf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nc(s,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function lv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Mf.set(n),s.uniformMatrix2fv(this.addr,!1,Mf),hn(e,n)}}function cv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;_f.set(n),s.uniformMatrix3fv(this.addr,!1,_f),hn(e,n)}}function hv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;yf.set(n),s.uniformMatrix4fv(this.addr,!1,yf),hn(e,n)}}function uv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function mv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function ic(s){return s.version===0&&(s.compareFunction=Xh,s.needsUpdate=!0),s}function yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ic(Bf):r=zf,e.setTexture2D(t||r,i)}function _v(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gf,i)}function Mv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ic(kf):r=Hf,e.setTextureCube(t||r,i)}function Sv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vf,i)}function bv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}function wv(s,t){s.uniform1fv(this.addr,t)}function Tv(s,t){let e=fr(t,this.size,2);s.uniform2fv(this.addr,e)}function Av(s,t){let e=fr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ev(s,t){let e=fr(t,this.size,4);s.uniform4fv(this.addr,e)}function Cv(s,t){let e=fr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rv(s,t){let e=fr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Iv(s,t){let e=fr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pv(s,t){s.uniform1iv(this.addr,t)}function Lv(s,t){s.uniform2iv(this.addr,t)}function Nv(s,t){s.uniform3iv(this.addr,t)}function Dv(s,t){s.uniform4iv(this.addr,t)}function Uv(s,t){s.uniform1uiv(this.addr,t)}function Fv(s,t){s.uniform2uiv(this.addr,t)}function Ov(s,t){s.uniform3uiv(this.addr,t)}function zv(s,t){s.uniform4uiv(this.addr,t)}function Bv(s,t,e){let n=this.cache,i=t.length,r=nc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ic(Bf):o=zf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function kv(s,t,e){let n=this.cache,i=t.length,r=nc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gf,r[o])}function Vv(s,t,e){let n=this.cache,i=t.length,r=nc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ic(kf):o=Hf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Gv(s,t,e){let n=this.cache,i=t.length,r=nc(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function Hv(s){switch(s){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Nv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bv(e.type)}},iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hv(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function Sf(s,t){s.seq.push(t),s.map[t.id]=t}function Wv(s,t,e){let n=s.name,i=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sf(e,c===void 0?new nu(a,s,t):new iu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new su(a),Sf(e,u)),e=u}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function bf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Xv=37297,qv=0;function Yv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wf=new de;function Zv(s){Ce._getMatrix(wf,Ce.workingColorSpace,s);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(s)){case Gr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yv(s.getShaderSource(t),a)}else return r}function Jv(s,t){let e=Zv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $v={[Eh]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Ih]:"ACESFilmic",[Lh]:"AgX",[Nh]:"Neutral",[Ph]:"Custom"};function Kv(s,t){let e=$v[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new V;function jv(){Ce.getLuminanceCoefficients(Kl);let s=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function ty(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ey(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Co(s){return s!==""}function Af(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(s){return s.replace(ny,iy)}function iy(s,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ru(e)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(s){return s.replace(sy,ry)}function ry(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var oy={[xo]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function ay(s){return oy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[hs]:"ENVMAP_MODE_REFRACTION"};function cy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hy={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function uy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hy[s.combine]||"ENVMAP_BLENDING_NONE"}function dy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ay(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cy(e),u=uy(e),p=Qv(e),f=ty(r),d=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(v=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?be.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=ru(o),o=Af(o,e),o=Ef(o,e),a=ru(a),a=Af(a,e),a=Ef(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Re?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Re?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,M=g+m+a,_=bf(i,i.VERTEX_SHADER,y),b=bf(i,i.FRAGMENT_SHADER,M);i.attachShader(d,_),i.attachShader(d,b),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function S(A){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(d)||"",I=i.getShaderInfoLog(_)||"",P=i.getShaderInfoLog(b)||"",O=D.trim(),F=I.trim(),W=P.trim(),z=!0,T=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,_,b);else{let B=Tf(i,_,"vertex"),U=Tf(i,b,"fragment");le("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+B+`
`+U)}else O!==""?he("WebGLProgram: Program Info Log:",O):(F===""||W==="")&&(T=!1);T&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:v},fragmentShader:{log:W,prefix:m}})}i.deleteShader(_),i.deleteShader(b),x=new ur(i,d),w=ey(i,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(d,Xv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=b,this}var fy=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new au(t),e.set(t,n)),n}},au=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function py(s){return s===us||s===To||s===Ao}function my(s,t,e,n,i,r){let o=new qr,a=new ou,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,w,R,A,D,I){let P=A.fog,O=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||F,W),T=p[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&he("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let U=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=U!==void 0?U.length:0,j=0;O.morphAttributes.position!==void 0&&(j=1),O.morphAttributes.normal!==void 0&&(j=2),O.morphAttributes.color!==void 0&&(j=3);let $,H,X,it;if(T){let Ft=Pi[T];$=Ft.vertexShader,H=Ft.fragmentShader}else{$=x.vertexShader,H=x.fragmentShader;let Ft=a.getVertexShaderStage(x),oe=a.getFragmentShaderStage(x);a.update(x,Ft,oe),X=Ft.id,it=oe.id}let xt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,$t=D.isBatchedMesh===!0,pt=!!x.map,Ht=!!x.matcap,te=!!z,J=te&&z.isPMREMTexture===!0,st=!!x.aoMap,ct=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Zt=!!x.displacementMap,Xt=!!x.emissiveMap,fe=!!x.metalnessMap,ue=!!x.roughnessMap,ve=x.anisotropy>0,q=x.clearcoat>0,He=x.diffuseRoughness>0,pe=x.dispersion>0,Ee=x.retroreflectivity>0,bt=x.iridescence>0,Ne=x.sheen>0,Ut=x.transmission>0,ie=ve&&!!x.anisotropyMap,N=q&&!!x.clearcoatMap,E=q&&!!x.clearcoatNormalMap,Q=q&&!!x.clearcoatRoughnessMap,mt=He&&!!x.diffuseRoughnessMap,ht=bt&&!!x.iridescenceMap,Rt=bt&&!!x.iridescenceThicknessMap,ft=Ne&&!!x.sheenColorMap,at=Ne&&!!x.sheenRoughnessMap,lt=!!x.specularMap,Tt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,G=Ut&&!!x.transmissionMap,nt=Ut&&!!x.thicknessMap,vt=!!x.gradientMap,At=!!x.alphaMap,It=x.alphaTest>0,zt=!!x.alphaHash,ne=!!x.extensions,gt=Ci;x.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(gt=s.toneMapping);let me=J?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qt={shaderID:T,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:H,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:$t,batchingColor:$t&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Ht,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:J,envMapMaxLod:J?me.length-1:null,envMapSize:J?me[0].width:null,aoMap:st,lightMap:ct,bumpMap:Et,normalMap:_t,displacementMap:Zt,emissiveMap:Xt,normalMapObjectSpace:_t&&x.normalMapType===qd,normalMapTangentSpace:_t&&x.normalMapType===Gh,packedNormalMap:_t&&x.normalMapType===Gh&&py(x.normalMap.format),metalnessMap:fe,roughnessMap:ue,anisotropy:ve,anisotropyMap:ie,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:Q,diffuseRoughness:He,diffuseRoughnessMap:mt,dispersion:pe,retroreflection:Ee,iridescence:bt,iridescenceMap:ht,iridescenceThicknessMap:Rt,sheen:Ne,sheenColorMap:ft,sheenRoughnessMap:at,specularMap:lt,specularColorMap:Tt,specularIntensityMap:Wt,transmission:Ut,transmissionMap:G,thicknessMap:nt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:At,alphaTest:It,alphaHash:zt,combine:x.combine,mapUv:pt&&f(x.map.channel),aoMapUv:st&&f(x.aoMap.channel),lightMapUv:ct&&f(x.lightMap.channel),bumpMapUv:Et&&f(x.bumpMap.channel),normalMapUv:_t&&f(x.normalMap.channel),displacementMapUv:Zt&&f(x.displacementMap.channel),emissiveMapUv:Xt&&f(x.emissiveMap.channel),metalnessMapUv:fe&&f(x.metalnessMap.channel),roughnessMapUv:ue&&f(x.roughnessMap.channel),anisotropyMapUv:ie&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(x.sheenRoughnessMap.channel),specularMapUv:lt&&f(x.specularMap.channel),specularColorMapUv:Tt&&f(x.specularColorMap.channel),specularIntensityMapUv:Wt&&f(x.specularIntensityMap.channel),transmissionMapUv:G&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:At&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||ve),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(pt||At),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Ce.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ge,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let w=p[x.type],R;if(w){let A=Pi[w];R=hf.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new dy(s,w,x,i),c.push(R),h.set(w,R)),R}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function gy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function xy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function If(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,d,v,m,g){let y=s[t];return y===void 0?(y={id:p.id,object:p,geometry:f,material:d,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:g},s[t]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=d,y.materialVariant=o(p),y.groupOrder=v,y.renderOrder=p.renderOrder,y.z=m,y.group=g),t++,y}function l(p,f,d,v,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(p,f,d,v,m,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function c(p,f,d,v,m,g){let y=a(p,f,d,v,m,g);d.transmission>0?n.unshift(y):d.transparent===!0?i.unshift(y):e.unshift(y)}function h(p,f){e.length>1&&e.sort(p||xy),n.length>1&&n.sort(f||If),i.length>1&&i.sort(f||If)}function u(){for(let p=t,f=s.length;p<f;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function vy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Pf,s.set(n,[o])):i>=r.length?(o=new Pf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function yy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Me};break;case"SpotLight":e={position:new V,direction:new V,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function _y(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var My=0;function Sy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function by(s){let t=new yy,e=_y(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,r=new se,o=new se;function a(c){let h=0,u=0,p=0,f=0,d=0,v=0,m=0,g=0,y=0,M=0,_=0,b=0,S=0,x=0,w=0,R=0;c.sort(Sy);for(let D=0,I=c.length;D<I;D++){let P=c[D],O=P.color,F=P.intensity,W=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===us?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*F,u+=O.g*F,p+=O.b*F;else if(P.isSunLight){let T=t.get(P);if(T.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,U=e.get(P);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[d]=U,n.sunShadowMap[d]=z;let Z=B.getViewportCount();for(let j=0;j<Z;j++)n.sunShadowMatrix[v+j]=B.getMatrix(j),n.sunShadowCascade[v+j]=B._cascadeData[j];v+=Z,d++}n.sun[f]=T,f++}else if(P.isDirectionalLight){let T=t.get(P);if(T.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,U=e.get(P);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=T,m++}else if(P.isSpotLight){let T=t.get(P);T.position.setFromMatrixPosition(P.matrixWorld),T.color.copy(O).multiplyScalar(F),T.distance=W,T.coneCos=Math.cos(P.angle),T.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),T.decay=P.decay,n.spot[y]=T;let B=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,B.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[y]=B.matrix,P.castShadow){let U=e.get(P);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=z,x++}y++}else if(P.isRectAreaLight){let T=t.get(P);T.color.copy(O).multiplyScalar(F),T.halfWidth.set(P.width*.5,0,0),T.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=T,M++}else if(P.isPointLight){let T=t.get(P);if(T.color.copy(P.color).multiplyScalar(P.intensity),T.distance=P.distance,T.decay=P.decay,P.castShadow){let B=P.shadow,U=e.get(P);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=T,g++}else if(P.isHemisphereLight){let T=t.get(P);T.skyColor.copy(P.color).multiplyScalar(F),T.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[_]=T,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==_||A.numSunShadows!==d||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=_,A.numSunShadows=d,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=w,n.version=My++)}function l(c,h){let u=0,p=0,f=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(_.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Lf(s){let t=new by(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Lf(s),t.set(i,[a])):r>=o.length?(a=new Lf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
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
}`,Ey=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Cy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Nf=new se,Eo=new V,tu=new V;function Ry(s,t,e){let n=new Xi,i=new Ct,r=new Ct,o=new Ve,a=new Qa,l=new tl,c={},h=e.maxTextureSize,u={[Ei]:vn,[vn]:Ei,[ge]:ge},p=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new Te;d.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===bd&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(F=>F.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,F=S.length;O<F;O++){let W=S[O],z=W.shadow;if(z===void 0){he("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let T=z.getFrameExtents();i.multiply(T),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/T.x),i.x=r.x*T.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/T.y),i.y=r.y*T.y,z.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===or){if(W.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(i.x,i.y,{format:us,type:$n,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new di(i.x,i.y,In),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze}else W.isPointLight?(z.map=new Ro(i.x),z.map.depthTexture=new Qr(i.x,Jn)):(z.map=new gn(i.x,i.y),z.map.depthTexture=new di(i.x,i.y,Jn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=wi,this.type===xo?(z.map.depthTexture.compareFunction=B?Wh:Hh,z.map.depthTexture.minFilter=Qe,z.map.depthTexture.magFilter=Qe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let U=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,w);let Z=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let j=0;j<U;j++){let $=z.getCamera(j);if(W.isPointLight){let H=z.camera,X=z.matrix,it=W.distance||H.far;it!==H.far&&(H.far=it,H.updateProjectionMatrix()),Eo.setFromMatrixPosition(W.matrixWorld),H.position.copy(Eo),tu.copy(H.position),tu.add(Ey[j]),H.up.copy(Cy[j]),H.lookAt(tu),H.updateMatrixWorld(),X.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Nf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Nf,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,j),s.clear();else{j===0&&(s.setRenderTarget(z.map),s.clear());let H=z.getViewport(j);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),I.viewport(o)}n=z.getFrustum(j),_(x,w,$,W,Z,this.type)}z.isPointLightShadow!==!0&&this.type===or&&y(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,D)};function y(S,x){let w=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(i.x,i.y,{format:us,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,w,p,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,w,f,v,null)}function M(S,x,w,R){let A=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=A.uuid,P=x.uuid,O=c[I];O===void 0&&(O={},c[I]=O);let F=O[P];F===void 0&&(F=A.clone(),O[P]=F,x.addEventListener("dispose",b)),A=F}if(A.visible=x.visible,A.wireframe=x.wireframe,R===or?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=s.properties.get(A);I.light=w}return A}function _(S,x,w,R,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===or)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let O=t.update(S),F=S.material;if(Array.isArray(F)){let W=O.groups;for(let z=0,T=W.length;z<T;z++){let B=W[z],U=F[B.materialIndex];if(U&&U.visible){let Z=M(S,U,R,D);S.onBeforeShadow(s,S,x,w,O,Z,B),s.renderBufferDirect(w,null,O,Z,S,B),S.onAfterShadow(s,S,x,w,O,Z,B)}}}else if(F.visible){let W=M(S,F,R,D);S.onBeforeShadow(s,S,x,w,O,W,null),s.renderBufferDirect(w,null,O,W,S,null),S.onAfterShadow(s,S,x,w,O,W,null)}}let P=S.children;for(let O=0,F=P.length;O<F;O++)_(P[O],x,w,R,A,D)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let R=c[w],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Iy(s,t){function e(){let G=!1,nt=new Ve,vt=null,At=new Ve(0,0,0,0);return{setMask:function(It){vt!==It&&!G&&(s.colorMask(It,It,It,It),vt=It)},setLocked:function(It){G=It},setClear:function(It,zt,ne,gt,me){me===!0&&(It*=gt,zt*=gt,ne*=gt),nt.set(It,zt,ne,gt),At.equals(nt)===!1&&(s.clearColor(It,zt,ne,gt),At.copy(nt))},reset:function(){G=!1,vt=null,At.set(-1,0,0,0)}}}function n(){let G=!1,nt=!1,vt=null,At=null,It=null;return{setReversed:function(zt){if(nt!==zt){let ne=t.get("EXT_clip_control");zt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),nt=zt;let gt=It;It=null,this.setClear(gt)}},getReversed:function(){return nt},setTest:function(zt){zt?ut(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(zt){vt!==zt&&!G&&(s.depthMask(zt),vt=zt)},setFunc:function(zt){if(nt&&(zt=sf[zt]),At!==zt){switch(zt){case Ia:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case Na:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Ua:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=zt}},setLocked:function(zt){G=zt},setClear:function(zt){It!==zt&&(It=zt,nt&&(zt=1-zt),s.clearDepth(zt))},reset:function(){G=!1,vt=null,At=null,It=null,nt=!1}}}function i(){let G=!1,nt=null,vt=null,At=null,It=null,zt=null,ne=null,gt=null,me=null;return{setTest:function(qt){G||(qt?ut(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(qt){nt!==qt&&!G&&(s.stencilMask(qt),nt=qt)},setFunc:function(qt,Ft,oe){(vt!==qt||At!==Ft||It!==oe)&&(s.stencilFunc(qt,Ft,oe),vt=qt,At=Ft,It=oe)},setOp:function(qt,Ft,oe){(zt!==qt||ne!==Ft||gt!==oe)&&(s.stencilOp(qt,Ft,oe),zt=qt,ne=Ft,gt=oe)},setLocked:function(qt){G=qt},setClear:function(qt){me!==qt&&(s.clearStencil(qt),me=qt)},reset:function(){G=!1,nt=null,vt=null,At=null,It=null,zt=null,ne=null,gt=null,me=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,d=[],v=null,m=!1,g=null,y=null,M=null,_=null,b=null,S=null,x=null,w=new Me(0,0,0),R=0,A=!1,D=null,I=null,P=null,O=null,F=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,T=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=T>=1):B.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=T>=2);let U=null,Z={},j=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),H=new Ve().fromArray(j),X=new Ve().fromArray($);function it(G,nt,vt,At){let It=new Uint8Array(4),zt=s.createTexture();s.bindTexture(G,zt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<vt;ne++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(nt+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return zt}let xt={};xt[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(Ks),_t(!1),Zt(Mh),ut(s.CULL_FACE),ct(Ts);function ut(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function wt(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function $t(G,nt){return G===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===nt&&p[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),p[s.DRAW_FRAMEBUFFER]=nt,p[s.READ_FRAMEBUFFER]=nt,!0):p[G]===nt?!1:(s.bindFramebuffer(G,nt),p[G]=nt,!0)}function pt(G){return G===s.FRAMEBUFFER&&(G=s.DRAW_FRAMEBUFFER),p[G]||null}function Ht(G,nt){let vt=d,At=!1;if(G){vt=f.get(nt),vt===void 0&&(vt=[],f.set(nt,vt));let It=G.textures;if(vt.length!==It.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let zt=0,ne=It.length;zt<ne;zt++)vt[zt]=s.COLOR_ATTACHMENT0+zt;vt.length=It.length,At=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,At=!0);At&&s.drawBuffers(vt)}function te(G){return v!==G?(s.useProgram(G),v=G,!0):!1}let J={[As]:s.FUNC_ADD,[Td]:s.FUNC_SUBTRACT,[Ad]:s.FUNC_REVERSE_SUBTRACT};J[Ed]=s.MIN,J[Cd]=s.MAX;let st={[Rd]:s.ZERO,[Id]:s.ONE,[Pd]:s.SRC_COLOR,[wh]:s.SRC_ALPHA,[Od]:s.SRC_ALPHA_SATURATE,[Ud]:s.DST_COLOR,[Nd]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[Th]:s.ONE_MINUS_SRC_ALPHA,[Fd]:s.ONE_MINUS_DST_COLOR,[Dd]:s.ONE_MINUS_DST_ALPHA,[zd]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[kd]:s.CONSTANT_ALPHA,[Vd]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(G,nt,vt,At,It,zt,ne,gt,me,qt){if(G===Ts){m===!0&&(wt(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),G!==wd){if(G!==g||qt!==A){if((y!==As||b!==As)&&(s.blendEquation(s.FUNC_ADD),y=As,b=As),qt)switch(G){case ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vo:s.blendFunc(s.ONE,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:le("WebGLState: Invalid blending: ",G);break}else switch(G){case ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",G);break}M=null,_=null,S=null,x=null,w.set(0,0,0),R=0,g=G,A=qt}return}It=It||nt,zt=zt||vt,ne=ne||At,(nt!==y||It!==b)&&(s.blendEquationSeparate(J[nt],J[It]),y=nt,b=It),(vt!==M||At!==_||zt!==S||ne!==x)&&(s.blendFuncSeparate(st[vt],st[At],st[zt],st[ne]),M=vt,_=At,S=zt,x=ne),(gt.equals(w)===!1||me!==R)&&(s.blendColor(gt.r,gt.g,gt.b,me),w.copy(gt),R=me),g=G,A=!1}function Et(G,nt){G.side===ge?wt(s.CULL_FACE):ut(s.CULL_FACE);let vt=G.side===vn;nt&&(vt=!vt),_t(vt),G.blending===ar&&G.transparent===!1?ct(Ts):ct(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let At=G.stencilWrite;a.setTest(At),At&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(G){D!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),D=G)}function Zt(G){G!==Md?(ut(s.CULL_FACE),G!==I&&(G===Mh?s.cullFace(s.BACK):G===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),I=G}function Xt(G){G!==P&&(z&&s.lineWidth(G),P=G)}function fe(G,nt,vt){G?(ut(s.POLYGON_OFFSET_FILL),(O!==nt||F!==vt)&&(O=nt,F=vt,o.getReversed()&&(nt=-nt,vt=-vt),s.polygonOffset(nt,vt))):wt(s.POLYGON_OFFSET_FILL)}function ue(G){G?ut(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function ve(G){G===void 0&&(G=s.TEXTURE0+W-1),U!==G&&(s.activeTexture(G),U=G)}function q(G,nt,vt){vt===void 0&&(U===null?vt=s.TEXTURE0+W-1:vt=U);let At=Z[vt];At===void 0&&(At={type:void 0,texture:void 0},Z[vt]=At),(At.type!==G||At.texture!==nt)&&(U!==vt&&(s.activeTexture(vt),U=vt),s.bindTexture(G,nt||xt[G]),At.type=G,At.texture=nt)}function He(){let G=Z[U];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(G){le("WebGLState:",G)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(G){le("WebGLState:",G)}}function bt(){try{s.texSubImage2D(...arguments)}catch(G){le("WebGLState:",G)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(G){le("WebGLState:",G)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(G){le("WebGLState:",G)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(G){le("WebGLState:",G)}}function N(){try{s.texStorage2D(...arguments)}catch(G){le("WebGLState:",G)}}function E(){try{s.texStorage3D(...arguments)}catch(G){le("WebGLState:",G)}}function Q(){try{s.texImage2D(...arguments)}catch(G){le("WebGLState:",G)}}function mt(){try{s.texImage3D(...arguments)}catch(G){le("WebGLState:",G)}}function ht(G){return u[G]!==void 0?u[G]:s.getParameter(G)}function Rt(G,nt){u[G]!==nt&&(s.pixelStorei(G,nt),u[G]=nt)}function ft(G){H.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),H.copy(G))}function at(G){X.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function lt(G,nt){let vt=c.get(nt);vt===void 0&&(vt=new WeakMap,c.set(nt,vt));let At=vt.get(G);At===void 0&&(At=s.getUniformBlockIndex(nt,G.name),s.uniformBlockBinding(nt,At,At),vt.set(G,At))}function Tt(G,nt,vt){let It=c.get(nt).get(G);l[It]!==vt&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,vt),l[It]=vt)}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},U=null,Z={},p={},l={},f=new WeakMap,d=[],v=null,m=!1,g=null,y=null,M=null,_=null,b=null,S=null,x=null,w=new Me(0,0,0),R=0,A=!1,D=null,I=null,P=null,O=null,F=null,H.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:wt,bindFramebuffer:$t,getBoundFramebuffer:pt,drawBuffers:Ht,useProgram:te,setBlending:ct,setMaterial:Et,setFlipSided:_t,setCullFace:Zt,setLineWidth:Xt,setPolygonOffset:fe,setScissorTest:ue,activeTexture:ve,bindTexture:q,unbindTexture:He,compressedTexImage2D:pe,compressedTexImage3D:Ee,texImage2D:Q,texImage3D:mt,pixelStorei:Rt,getParameter:ht,updateUBOMapping:lt,uniformBlockBinding:Tt,texStorage2D:N,texStorage3D:E,texSubImage2D:bt,texSubImage3D:Ne,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ie,scissor:ft,viewport:at,reset:Wt}}function Py(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,v=new FinalizationRegistry(N=>d.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return m?new OffscreenCanvas(N,E):Wr("canvas")}function y(N,E,Q){let mt=1,ht=ie(N);if((ht.width>Q||ht.height>Q)&&(mt=Q/Math.max(ht.width,ht.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Rt=Math.floor(mt*ht.width),ft=Math.floor(mt*ht.height);p===void 0&&(p=g(Rt,ft));let at=E?g(Rt,ft):p;return at.width=Rt,at.height=ft,at.getContext("2d").drawImage(N,0,0,Rt,ft),he("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Rt+"x"+ft+")."),at}else return"data"in N&&he("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),N;return N}function M(N){return N.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function _(N){s.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,E,Q,mt,ht,Rt=!1){if(N!==null){if(s[N]!==void 0)return s[N];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft;mt&&(ft=t.get("EXT_texture_norm16"),ft||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===s.RED&&(Q===s.FLOAT&&(at=s.R32F),Q===s.HALF_FLOAT&&(at=s.R16F),Q===s.UNSIGNED_BYTE&&(at=s.R8),Q===s.UNSIGNED_SHORT&&ft&&(at=ft.R16_EXT),Q===s.SHORT&&ft&&(at=ft.R16_SNORM_EXT)),E===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.R8UI),Q===s.UNSIGNED_SHORT&&(at=s.R16UI),Q===s.UNSIGNED_INT&&(at=s.R32UI),Q===s.BYTE&&(at=s.R8I),Q===s.SHORT&&(at=s.R16I),Q===s.INT&&(at=s.R32I)),E===s.RG&&(Q===s.FLOAT&&(at=s.RG32F),Q===s.HALF_FLOAT&&(at=s.RG16F),Q===s.UNSIGNED_BYTE&&(at=s.RG8),Q===s.UNSIGNED_SHORT&&ft&&(at=ft.RG16_EXT),Q===s.SHORT&&ft&&(at=ft.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.RG8UI),Q===s.UNSIGNED_SHORT&&(at=s.RG16UI),Q===s.UNSIGNED_INT&&(at=s.RG32UI),Q===s.BYTE&&(at=s.RG8I),Q===s.SHORT&&(at=s.RG16I),Q===s.INT&&(at=s.RG32I)),E===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(at=s.RGB16UI),Q===s.UNSIGNED_INT&&(at=s.RGB32UI),Q===s.BYTE&&(at=s.RGB8I),Q===s.SHORT&&(at=s.RGB16I),Q===s.INT&&(at=s.RGB32I)),E===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),Q===s.UNSIGNED_INT&&(at=s.RGBA32UI),Q===s.BYTE&&(at=s.RGBA8I),Q===s.SHORT&&(at=s.RGBA16I),Q===s.INT&&(at=s.RGBA32I)),E===s.RGB&&(Q===s.UNSIGNED_SHORT&&ft&&(at=ft.RGB16_EXT),Q===s.SHORT&&ft&&(at=ft.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),E===s.RGBA){let lt=Rt?Gr:Ce.getTransfer(ht);Q===s.FLOAT&&(at=s.RGBA32F),Q===s.HALF_FLOAT&&(at=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(at=lt===Oe?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&ft&&(at=ft.RGBA16_EXT),Q===s.SHORT&&ft&&(at=ft.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(N,E){let Q;return N?E===null||E===Jn||E===Es?Q=s.DEPTH24_STENCIL8:E===In?Q=s.DEPTH32F_STENCIL8:E===lr&&(Q=s.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Jn||E===Es?Q=s.DEPTH_COMPONENT24:E===In?Q=s.DEPTH_COMPONENT32F:E===lr&&(Q=s.DEPTH_COMPONENT16),Q}function w(N,E){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==ze&&N.minFilter!==Qe?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function R(N){let E=new WeakRef(N);n.get(N).__ref=E,d.add(E),v.register(N,E,E)}function A(N){let E=n.get(N).__ref;E!==void 0&&(d.delete(E),v.unregister(E))}function D(N){P(N.target)}function I(N){O(N.target)}function P(N){N.removeEventListener("dispose",D),A(N),W(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function O(N){N.removeEventListener("dispose",I),A(N),T(N)}function F(){for(let N of d){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):P(E))}d.clear(),u.clear()}function W(N){let E=n.get(N);if(E.__webglInit===void 0)return;let Q=N.source,mt=f.get(Q);if(mt){let ht=mt[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&z(N),Object.keys(mt).length===0&&f.delete(Q)}n.remove(N)}function z(N){let E=n.get(N);s.deleteTexture(E.__webglTexture);let Q=N.source,mt=f.get(Q);delete mt[E.__cacheKey],o.memory.textures--}function T(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Q=N.depthTexture;if(Q&&Q.renderTarget===N&&P(Q),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let Rt=0;Rt<E.__webglFramebuffer[ht].length;Rt++)s.deleteFramebuffer(E.__webglFramebuffer[ht][Rt]);else s.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[ht]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let mt=N.textures;for(let ht=0,Rt=mt.length;ht<Rt;ht++){let ft=n.get(mt[ht]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(mt[ht])}n.remove(N)}let B=0;function U(){B=0}function Z(){return B}function j(N){B=N}function $(){let N=B;return N>=i.maxTextures&&he("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,N}function H(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function X(N,E){let Q=n.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){let mt=N.image;if(mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(Q,N,E);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+E)}function it(N,E){let Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){ct(Q,N,E);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+E)}function xt(N,E){let Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){ct(Q,N,E);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+E)}function ut(N,E){let Q=n.get(N);if(N.version>0&&Q.__version!==N.version){Et(Q,N,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+E)}let wt={[Oa]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},$t={[ze]:s.NEAREST,[dl]:s.NEAREST_MIPMAP_NEAREST,[Uh]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[Wd]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},pt={[Zd]:s.NEVER,[Xh]:s.ALWAYS,[Jd]:s.LESS,[Hh]:s.LEQUAL,[$d]:s.EQUAL,[Wh]:s.GEQUAL,[Kd]:s.GREATER,[jd]:s.NOTEQUAL};function Ht(N,E){let Q=E.magFilter,mt=E.minFilter;if(E.type===In&&E.format!==wi&&E.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((Q!==ze||mt!==ze&&mt!==dl)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=ze,mt=mt!==ze&&mt!==Qe&&E.mipmaps.length>0?dl:ze),s.texParameteri(N,s.TEXTURE_WRAP_S,wt[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,wt[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,wt[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,$t[Q]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,$t[mt]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ze||E.minFilter!==Uh&&E.minFilter!==Fn||E.type===In&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(N,E){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",D),R(E));let mt=E.source,ht=f.get(mt);ht===void 0&&(ht={},f.set(mt,ht));let Rt=H(E);if(Rt!==N.__cacheKey){ht[Rt]===void 0&&(ht[Rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ht[Rt].usedTimes++;let ft=ht[N.__cacheKey];ft!==void 0&&(ht[N.__cacheKey].usedTimes--,ft.usedTimes===0&&z(E)),N.__cacheKey=Rt,N.__webglTexture=ht[Rt].texture}return Q}function J(N,E,Q){return Math.floor(Math.floor(N/Q)/E)}function st(N,E,Q,mt){let Rt=N.updateRanges;if(Rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Q,mt,E.data);else{Rt.sort((Wt,G)=>Wt.start-G.start);let ft=0;for(let Wt=1;Wt<Rt.length;Wt++){let G=Rt[ft],nt=Rt[Wt],vt=G.start+G.count,At=J(nt.start,E.width,4),It=J(G.start,E.width,4);nt.start<=vt+1&&At===It&&J(nt.start+nt.count-1,E.width,4)===At?G.count=Math.max(G.count,nt.start+nt.count-G.start):(++ft,Rt[ft]=nt)}Rt.length=ft+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),lt=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Wt=0,G=Rt.length;Wt<G;Wt++){let nt=Rt[Wt],vt=Math.floor(nt.start/4),At=Math.ceil(nt.count/4),It=vt%E.width,zt=Math.floor(vt/E.width),ne=At,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,It),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,It,zt,ne,gt,Q,mt,E.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function ct(N,E,Q){let mt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=s.TEXTURE_3D);let ht=te(N,E),Rt=E.source;e.bindTexture(mt,N.__webglTexture,s.TEXTURE0+Q);let ft=n.get(Rt);if(Rt.version!==ft.__version||ht===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let gt=Ce.getPrimaries(Ce.workingColorSpace),me=E.colorSpace===Yi?null:Ce.getPrimaries(E.colorSpace),qt=E.colorSpace===Yi||gt===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let lt=y(E.image,!1,i.maxTextureSize);lt=Ut(E,lt);let Tt=r.convert(E.format,E.colorSpace),Wt=r.convert(E.type),G=S(E.internalFormat,Tt,Wt,E.normalized,E.colorSpace,E.isVideoTexture);Ht(mt,E);let nt,vt=E.mipmaps,At=E.isVideoTexture!==!0,It=ft.__version===void 0||ht===!0,zt=Rt.dataReady,ne=w(E,lt);if(E.isDepthTexture)G=x(E.format===Ri,E.type),It&&(At?e.texStorage2D(s.TEXTURE_2D,1,G,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,G,lt.width,lt.height,0,Tt,Wt,null));else if(E.isDataTexture)if(vt.length>0){At&&It&&e.texStorage2D(s.TEXTURE_2D,ne,G,vt[0].width,vt[0].height);for(let gt=0,me=vt.length;gt<me;gt++)nt=vt[gt],At?zt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,nt.width,nt.height,Tt,Wt,nt.data):e.texImage2D(s.TEXTURE_2D,gt,G,nt.width,nt.height,0,Tt,Wt,nt.data);E.generateMipmaps=!1}else At?(It&&e.texStorage2D(s.TEXTURE_2D,ne,G,lt.width,lt.height),zt&&st(E,lt,Tt,Wt)):e.texImage2D(s.TEXTURE_2D,0,G,lt.width,lt.height,0,Tt,Wt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){At&&It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,G,vt[0].width,vt[0].height,lt.depth);for(let gt=0,me=vt.length;gt<me;gt++)if(nt=vt[gt],E.format!==rn)if(Tt!==null)if(At){if(zt)if(E.layerUpdates.size>0){let qt=jh(nt.width,nt.height,E.format,E.type);for(let Ft of E.layerUpdates){let oe=nt.data.subarray(Ft*qt/nt.data.BYTES_PER_ELEMENT,(Ft+1)*qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Ft,nt.width,nt.height,1,Tt,oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,nt.width,nt.height,lt.depth,Tt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,G,nt.width,nt.height,lt.depth,0,nt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,nt.width,nt.height,lt.depth,Tt,Wt,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,G,nt.width,nt.height,lt.depth,0,Tt,Wt,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{At&&It&&e.texStorage2D(s.TEXTURE_2D,ne,G,vt[0].width,vt[0].height);for(let gt=0,me=vt.length;gt<me;gt++)nt=vt[gt],E.format!==rn?Tt!==null?At?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,nt.width,nt.height,Tt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,G,nt.width,nt.height,0,nt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?zt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,nt.width,nt.height,Tt,Wt,nt.data):e.texImage2D(s.TEXTURE_2D,gt,G,nt.width,nt.height,0,Tt,Wt,nt.data)}else if(E.isDataArrayTexture)if(At){if(It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,G,lt.width,lt.height,lt.depth),zt)if(E.layerUpdates.size>0){let gt=jh(lt.width,lt.height,E.format,E.type);for(let me of E.layerUpdates){let qt=lt.data.subarray(me*gt/lt.data.BYTES_PER_ELEMENT,(me+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,lt.width,lt.height,1,Tt,Wt,qt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Wt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,G,lt.width,lt.height,lt.depth,0,Tt,Wt,lt.data);else if(E.isData3DTexture)At?(It&&e.texStorage3D(s.TEXTURE_3D,ne,G,lt.width,lt.height,lt.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Wt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,G,lt.width,lt.height,lt.depth,0,Tt,Wt,lt.data);else if(E.isFramebufferTexture){if(It)if(At)e.texStorage2D(s.TEXTURE_2D,ne,G,lt.width,lt.height);else{let gt=lt.width,me=lt.height;for(let qt=0;qt<ne;qt++)e.texImage2D(s.TEXTURE_2D,qt,G,gt,me,0,Tt,Wt,null),gt>>=1,me>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let gt=s.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==gt){gt.appendChild(lt),u.add(E),gt.onpaint=oe=>{let Ie=oe.changedElements;for(let _n of u)Ie.includes(_n.image)&&(_n.needsUpdate=!0)},gt.requestPaint();return}let me;try{me=gt.getElementImageDefaultSize(lt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;gt.requestPaint();return}let qt=Math.ceil(me.width),Ft=Math.ceil(me.height);if(qt===0||Ft===0)return;(It||N.__width!==qt||N.__height!==Ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qt,Ft,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=qt,N.__height=Ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,lt,{width:qt,height:Ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(At&&It){let gt=ie(vt[0]);e.texStorage2D(s.TEXTURE_2D,ne,G,gt.width,gt.height)}for(let gt=0,me=vt.length;gt<me;gt++)nt=vt[gt],At?zt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Tt,Wt,nt):e.texImage2D(s.TEXTURE_2D,gt,G,Tt,Wt,nt);E.generateMipmaps=!1}else if(At){if(It){let gt=ie(lt);e.texStorage2D(s.TEXTURE_2D,ne,G,gt.width,gt.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Wt,lt)}else e.texImage2D(s.TEXTURE_2D,0,G,Tt,Wt,lt);M(E)&&E.mipmapsAutoUpdate===!0&&_(mt),ft.__version=Rt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Et(N,E,Q){if(E.image.length!==6)return;let mt=te(N,E),ht=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Q);let Rt=n.get(ht);if(ht.version!==Rt.__version||mt===!0){e.activeTexture(s.TEXTURE0+Q);let ft=Ce.getPrimaries(Ce.workingColorSpace),at=E.colorSpace===Yi?null:Ce.getPrimaries(E.colorSpace),lt=E.colorSpace===Yi||ft===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Tt=E.isCompressedTexture||E.image[0].isCompressedTexture,Wt=E.image[0]&&E.image[0].isDataTexture,G=[];for(let Ft=0;Ft<6;Ft++)!Tt&&!Wt?G[Ft]=y(E.image[Ft],!0,i.maxCubemapSize):G[Ft]=Wt?E.image[Ft].image:E.image[Ft],G[Ft]=Ut(E,G[Ft]);let nt=G[0],vt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),It=S(E.internalFormat,vt,At,E.normalized,E.colorSpace),zt=E.isVideoTexture!==!0,ne=Rt.__version===void 0||mt===!0,gt=ht.dataReady,me=w(E,nt);Ht(s.TEXTURE_CUBE_MAP,E);let qt;if(E.isDepthTexture){if(It=x(E.format===Ri,E.type),ne)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,It,nt.width,nt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,It,nt.width,nt.height,0,vt,At,null)}else if(Tt){zt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,me,It,nt.width,nt.height);for(let Ft=0;Ft<6;Ft++){qt=G[Ft].mipmaps;for(let oe=0;oe<qt.length;oe++){let Ie=qt[oe];E.format!==rn?vt!==null?zt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,Ie.width,Ie.height,vt,Ie.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,It,Ie.width,Ie.height,0,Ie.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,Ie.width,Ie.height,vt,At,Ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,It,Ie.width,Ie.height,0,vt,At,Ie.data)}}}else{if(qt=E.mipmaps,zt&&ne){qt.length>0&&me++;let Ft=ie(G[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,me,It,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Wt){zt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,G[Ft].width,G[Ft].height,vt,At,G[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,It,G[Ft].width,G[Ft].height,0,vt,At,G[Ft].data);for(let oe=0;oe<qt.length;oe++){let _n=qt[oe].image[Ft].image;zt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,_n.width,_n.height,vt,At,_n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,It,_n.width,_n.height,0,vt,At,_n.data)}}else{zt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,vt,At,G[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,It,vt,At,G[Ft]);for(let oe=0;oe<qt.length;oe++){let Ie=qt[oe];zt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,vt,At,Ie.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,It,vt,At,Ie.image[Ft])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Rt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function _t(N,E,Q,mt,ht,Rt){let ft=r.convert(Q.format,Q.colorSpace),at=r.convert(Q.type),lt=S(Q.internalFormat,ft,at,Q.normalized,Q.colorSpace),Tt=n.get(E),Wt=n.get(Q);if(Wt.__renderTarget=E,!Tt.__hasExternalTextures){let G=Math.max(1,E.width>>Rt),nt=Math.max(1,E.height>>Rt);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,Rt,lt,G,nt,E.depth,0,ft,at,null):e.texImage2D(ht,Rt,lt,G,nt,0,ft,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),bt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,ht,Wt.__webglTexture,0,Ee(E)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,ht,Wt.__webglTexture,Rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(N,E,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){let mt=E.depthTexture,ht=mt&&mt.isDepthTexture?mt.type:null,Rt=x(E.stencilBuffer,ht),ft=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(E),Rt,E.width,E.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(E),Rt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,N)}else{let mt=E.textures;for(let ht=0;ht<mt.length;ht++){let Rt=mt[ht],ft=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),lt=S(Rt.internalFormat,ft,at,Rt.normalized,Rt.colorSpace);bt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(E),lt,E.width,E.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(E),lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(N,E,Q){let mt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(E.depthTexture);ht.__renderTarget=E;let Rt=mt?E.depthTexture.image[0]:E.depthTexture.image;(!ht.__webglTexture||Rt.width!==E.width||Rt.height!==E.height)&&(Rt.width=E.width,Rt.height=E.height,E.depthTexture.needsUpdate=!0),mt?ut(E.depthTexture,0):X(E.depthTexture,0);let ft=ht.__webglTexture,at=Ee(E),lt=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Tt=E.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===wi)bt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,lt,ft,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,lt,ft,0);else if(E.depthTexture.format===Ri)bt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,lt,ft,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,lt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(N){let E=n.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let mt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){let ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",ht)};mt.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=mt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(Q)for(let mt=0;mt<6;mt++)Xt(E.__webglFramebuffer[mt],N,mt);else N.texture.mipmaps.length>0?Xt(E.__webglFramebuffer[0],N,0):Xt(E.__webglFramebuffer,N,0);else if(Q){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=s.createRenderbuffer(),Zt(E.__webglDepthbuffer[mt],N,!1);else{let ht=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,Rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,Rt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Zt(E.__webglDepthbuffer,N,!1);else{let ht=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,Rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(N,E,Q){let mt=n.get(N);E!==void 0&&_t(mt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&fe(N)}function ve(N){let E=N.texture,Q=n.get(N),mt=n.get(E);N.addEventListener("dispose",I),R(N);let ht=N.textures,Rt=N.isWebGLCubeRenderTarget===!0,ft=ht.length>1;if(ft||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=E.version,o.memory.textures++),Rt){Q.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){Q.__webglFramebuffer[at]=[];for(let lt=0;lt<E.mipmaps.length;lt++)Q.__webglFramebuffer[at][lt]=s.createFramebuffer()}else Q.__webglFramebuffer[at]=s.createFramebuffer()}else{if(E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)Q.__webglFramebuffer[at]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(ft)for(let at=0,lt=ht.length;at<lt;at++){let Tt=n.get(ht[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&bt(N)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let at=0;at<ht.length;at++){let lt=ht[at];Q.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[at]);let Tt=r.convert(lt.format,lt.colorSpace),Wt=r.convert(lt.type),G=S(lt.internalFormat,Tt,Wt,lt.normalized,lt.colorSpace,N.isXRRenderTarget===!0),nt=Ee(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,G,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,Q.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(Q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)_t(Q.__webglFramebuffer[at][lt],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else _t(Q.__webglFramebuffer[at],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let at=0,lt=ht.length;at<lt;at++){let Tt=ht[at],Wt=n.get(Tt),G=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,Wt.__webglTexture),Ht(G,Tt),_t(Q.__webglFramebuffer,N,Tt,s.COLOR_ATTACHMENT0+at,G,0),M(Tt)&&_(G)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,mt.__webglTexture),Ht(at,E),E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)_t(Q.__webglFramebuffer[lt],N,E,s.COLOR_ATTACHMENT0,at,lt);else _t(Q.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,at,0);M(E)?_(at):E.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&fe(N)}function q(N){let E=N.textures;for(let Q=0,mt=E.length;Q<mt;Q++){let ht=E[Q];if(M(ht)&&ht.mipmapsAutoUpdate===!0){let Rt=b(N),ft=n.get(ht).__webglTexture;e.bindTexture(Rt,ft),_(Rt),e.unbindTexture()}}}let He=[];function pe(N){if(N.samples>0){if(bt(N)===!1){let E=N.textures,Q=N.width,mt=N.height,ht=s.COLOR_BUFFER_BIT,Rt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(N),at=E.length>1;if(at)for(let Tt=0;Tt<E.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Tt=0;Tt<E.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[Tt]);let Wt=n.get(E[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,Q,mt,0,0,Q,mt,ht,s.NEAREST),l===!0&&(He.length=0,He.push(s.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&He.push(Rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<E.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,ft.__webglColorRenderbuffer[Tt]);let Wt=n.get(E[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ee(N){return Math.min(i.maxSamples,N.samples)}function bt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(N){let E=o.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ut(N,E){let Q=N.colorSpace,mt=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==Ms&&Q!==Yi&&(Ce.getTransfer(Q)===Oe?(mt!==rn||ht!==tn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",Q)),E}function ie(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=U,this.getTextureUnits=Z,this.setTextureUnits=j,this.setTexture2D=X,this.setTexture2DArray=it,this.setTexture3D=xt,this.setTextureCube=ut,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=bt,this.dispose=F}function Ly(s,t){function e(n,i=Yi){let r,o=Ce.getTransfer(i);if(n===tn)return s.UNSIGNED_BYTE;if(n===pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return s.BYTE;if(n===Oh)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===fl)return s.INT;if(n===Jn)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===$n)return s.HALF_FLOAT;if(n===kh)return s.ALPHA;if(n===Vh)return s.RGB;if(n===rn)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===cr)return s.RED;if(n===gl)return s.RED_INTEGER;if(n===us)return s.RG;if(n===xl)return s.RG_INTEGER;if(n===vl)return s.RGBA_INTEGER;if(n===Mo||n===So||n===bo||n===wo)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===_l||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Tl||n===Al||n===El||n===To||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ao||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dy=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:Ny,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,v=typeof XRWebGLBinding<"u",m=new lu,g={},y=e.getContextAttributes(),M=null,_=null,b=[],S=[],x=new Ct,w=null,R=null,A=new Cn;A.viewport=new Ve;let D=new Cn;D.viewport=new Ve;let I=[A,D],P=new ul,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let X=b[H];return X===void 0&&(X=new tr,b[H]=X),X.getTargetRaySpace()},this.getControllerGrip=function(H){let X=b[H];return X===void 0&&(X=new tr,b[H]=X),X.getGripSpace()},this.getHand=function(H){let X=b[H];return X===void 0&&(X=new tr,b[H]=X),X.getHandSpace()};function W(H){let X=S.indexOf(H.inputSource);if(X===-1)return;let it=b[X];it!==void 0&&(it.update(H.inputSource,H.frame,c||o),it.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",T);for(let H=0;H<b.length;H++){let X=S[H];X!==null&&(S[H]=null,b[H].disconnect(X))}O=null,F=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(M),f=null,p=null,u=null,i=null,_=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",z),i.addEventListener("inputsourceschange",T),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,xt=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=y.stencil?Ri:wi,xt=y.stencil?Es:Jn);let wt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(wt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new gn(p.textureWidth,p.textureHeight,{format:rn,type:tn,depthTexture:new di(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let it={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function T(H){for(let X=0;X<H.removed.length;X++){let it=H.removed[X],xt=S.indexOf(it);xt>=0&&(S[xt]=null,b[xt].disconnect(it))}for(let X=0;X<H.added.length;X++){let it=H.added[X],xt=S.indexOf(it);if(xt===-1){for(let wt=0;wt<b.length;wt++)if(wt>=S.length){S.push(it),xt=wt;break}else if(S[wt]===null){S[wt]=it,xt=wt;break}if(xt===-1)break}let ut=b[xt];ut&&ut.connect(it)}}function B(H,X){X===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(X.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let X=H.near,it=H.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(it=m.depthFar)),P.near=D.near=A.near=X,P.far=D.far=A.far=it,(O!==P.near||F!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,F=P.far),P.layers.mask=H.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let xt=H.parent,ut=P.cameras;B(P,xt);for(let wt=0;wt<ut.length;wt++)B(ut[wt],xt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),U(H,P,xt)};function U(H,X,it){it===null?H.matrix.copy(X.matrixWorld):(H.matrix.copy(it.matrixWorld),H.matrix.invert(),H.matrix.multiply(X.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(X.projectionMatrix),H.projectionMatrixInverse.copy(X.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ka*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(H){return g[H]};let Z=null;function j(H,X){if(h=X.getViewerPose(c||o),d=X,h!==null){let it=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let xt=!1;it.length!==P.cameras.length&&(P.cameras.length=0,xt=!0);for(let pt=0;pt<it.length;pt++){let Ht=it[pt],te=null;if(f!==null)te=f.getViewport(Ht);else{let st=u.getViewSubImage(p,Ht);te=st.viewport,pt===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let J=I[pt];J===void 0&&(J=new Cn,J.layers.enable(pt),J.viewport=new Ve,I[pt]=J),J.matrix.fromArray(Ht.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ht.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(te.x,te.y,te.width,te.height),pt===0&&(P.matrix.copy(J.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),xt===!0&&P.cameras.push(J)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let pt=u.getDepthInformation(it[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,i.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<it.length;pt++){let Ht=it[pt].camera;if(Ht){let te=g[Ht];te||(te=new to,g[Ht]=te);let J=u.getCameraImage(Ht);te.sourceTexture=J}}}}for(let it=0;it<b.length;it++){let xt=S[it],ut=b[it];xt!==null&&ut!==void 0&&ut.update(xt,X,c||o)}Z&&Z(H,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),d=null}let $=new Df;$.setAnimationLoop(j),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},Uy=new se,Wf=new de;Wf.set(-1,0,0,0,1,0,0,0,1);function Fy(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Oy(s,t,e,n){let i={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,M){let _=i[y.id];_===void 0&&(d(y),_=l(y),i[y.id]=_,y.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=s.createBuffer(),_=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],_=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,x=_.length;S<x;S++){let w=_[S];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],S,R,b);else h(w,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,b){if(p(y,M,_,b)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let A=x[R],D=v(A,!0);u(A,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function p(y,M,_,b){let S=y.value,x=M+"_"+_;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],R=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(R=!0);return R}return f(S,b,x)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let b=M[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function d(y){let M=y.uniforms,_=0,b=16;for(let x=0,w=M.length;x<w;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,D=R.length;A<D;A++){let I=R[A],P=Array.isArray(I.value)?I.value:[I.value],O=Array.isArray(M[x])||Array.isArray(I.value),F=_;for(let z=0,T=P.length;z<T;z++){let B=P[z],U=v(B,O),Z=_%b,j=Z%U.boundary,$=Z+j;_+=j,$!==0&&b-$<U.storage&&(_+=b-$),z===0&&(F=_),_+=U.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((_-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let S=_%b;return S>0&&(_+=b-S),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):he("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function By(){return Ii===null&&(Ii=new Hi(zy,16,16,us,$n),Ii.name="DFG_LUT",Ii.minFilter=Qe,Ii.magFilter=Qe,Ii.wrapS=Xn,Ii.wrapT=Xn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var ec=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=tn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=f,m=new Set([vl,xl,gl]),g=new Set([tn,Jn,lr,Es,pl,ml]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,I=null,P=null,O=null,F=null;this._outputColorSpace=bn;let W=0,z=0,T=null,B=-1,U=null,Z=new Ve,j=new Ve,$=null,H=new Me(0),X=0,it=e.width,xt=e.height,ut=1,wt=null,$t=null,pt=new Ve(0,0,it,xt),Ht=new Ve(0,0,it,xt),te=!1,J=new Xi,st=new Xa,ct=!1,Et=!1,_t=new se,Zt=new V,Xt=new Ve,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ve(){return T===null?ut:1}let q=n;function He(C,Y){return e.getContext(C,Y)}let pe,Ee,bt,Ne,Ut,ie,N,E,Q,mt,ht,Rt,ft,at,lt,Tt,Wt,G,nt,vt,At,It,zt;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),q===null){let Y="webgl2";if(q=He(Y,C),q===null)throw He(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(C){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),le("WebGLRenderer: "+C.message),C}function ne(){pe=new $x(q),pe.init(),At=new Ly(q,pe),Ee=new Bx(q,pe,t,At),bt=new Iy(q,pe),Ee.reversedDepthBuffer&&p&&bt.buffers.depth.setReversed(!0),P=q.createFramebuffer(),O=q.createFramebuffer(),F=q.createFramebuffer(),Ne=new Qx(q),Ut=new gy,ie=new Py(q,pe,bt,Ut,Ee,At,Ne),N=new Jx(A),E=new jm(q),It=new Ox(q,E),Q=new Kx(q,E,Ne,It),mt=new ev(q,Q,E,It,Ne),G=new tv(q,Ee,ie),lt=new kx(Ut),ht=new my(A,N,pe,Ee,It,lt),Rt=new Fy(A,Ut),ft=new vy,at=new wy(pe),Wt=new Fx(A,N,bt,mt,d,l),Tt=new Ry(A,mt,Ee),zt=new Oy(q,Ne,Ee,bt),nt=new zx(q,pe,Ne),vt=new jx(q,pe,Ne),Ne.programs=ht.programs,A.capabilities=Ee,A.extensions=pe,A.properties=Ut,A.renderLists=ft,A.shadowMap=Tt,A.state=bt,A.info=Ne}v!==tn&&(R=new iv(v,e.width,e.height,a,i,r));let gt=new cu(A,q);this.xr=gt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(C){C===void 0||C===ut||(ut=C,this.setSize(it,xt,!1))},this.getSize=function(C){return C.set(it,xt)},this.setSize=function(C,Y,ot=!0){if(gt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}it=C,xt=Y,e.width=Math.floor(C*ut),e.height=Math.floor(Y*ut),ot===!0&&(e.style.width=C+"px",e.style.height=Y+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(it*ut,xt*ut).floor()},this.setDrawingBufferSize=function(C,Y,ot){it=C,xt=Y,ut=ot,e.width=Math.floor(C*ot),e.height=Math.floor(Y*ot),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(v===tn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Z)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,Y,ot,tt){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,Y,ot,tt),bt.viewport(Z.copy(pt).multiplyScalar(ve()).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,Y,ot,tt){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,Y,ot,tt),bt.scissor(j.copy(Ht).multiplyScalar(ve()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){bt.setScissorTest(te=C)},this.setOpaqueSort=function(C){wt=C},this.setTransparentSort=function(C){$t=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,ot=!0){let tt=0;if(C){let et=!1;if(T!==null){let Nt=T.texture.format;et=m.has(Nt)}if(et){let Nt=T.texture.type,Kt=g.has(Nt),Pt=Wt.getClearColor(),Bt=Wt.getClearAlpha(),ee=Pt.r,ae=Pt.g,Se=Pt.b;Kt?(y[0]=ee,y[1]=ae,y[2]=Se,y[3]=Bt,q.clearBufferuiv(q.COLOR,0,y)):(M[0]=ee,M[1]=ae,M[2]=Se,M[3]=Bt,q.clearBufferiv(q.COLOR,0,M))}else tt|=q.COLOR_BUFFER_BIT}Y&&(tt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&q.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),R!==null&&R.dispose(),Wt.dispose(),ft.dispose(),at.dispose(),ie.dispose(),Ut.dispose(),N.dispose(),mt.dispose(),Q.dispose(),It.dispose(),zt.dispose(),ht.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Er),gt.removeEventListener("sessionend",ti),ri.stop()};function me(C){C.preventDefault(),qh("WebGLRenderer: Context Lost."),D=!0}function qt(){qh("WebGLRenderer: Context Restored."),D=!1;let C=Ne.autoReset,Y=Tt.enabled,ot=Tt.autoUpdate,tt=Tt.needsUpdate,et=Tt.type;ne(),Ne.autoReset=C,Tt.enabled=Y,Tt.autoUpdate=ot,Tt.needsUpdate=tt,Tt.type=et}function Ft(C){le("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let Y=C.target;Y.removeEventListener("dispose",oe),Ie(Y)}function Ie(C){_n(C),Ut.remove(C)}function _n(C){let Y=Ut.get(C).programs;Y!==void 0&&(Y.forEach(function(ot){ht.releaseProgram(ot)}),(C.isShaderMaterial||C.isNodeMaterial)&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ot,tt,et,Nt){Y===null&&(Y=fe);let Kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=Rr(C,Y,ot,tt,et);bt.setMaterial(tt,Kt);let Bt=ot.index,ee=1;if(tt.wireframe===!0){if(Bt=Q.getWireframeAttribute(ot),Bt===void 0)return;ee=2}let ae=ot.drawRange,Se=ot.attributes.position,jt=ae.start*ee,ye=(ae.start+ae.count)*ee;Nt!==null&&(jt=Math.max(jt,Nt.start*ee),ye=Math.min(ye,(Nt.start+Nt.count)*ee)),Bt!==null?(jt=Math.max(jt,0),ye=Math.min(ye,Bt.count)):Se!=null&&(jt=Math.max(jt,0),ye=Math.min(ye,Se.count));let Ze=ye-jt;if(Ze<0||Ze===1/0)return;It.setup(et,tt,Pt,ot,Bt);let Pe,Ue=nt;if(Bt!==null&&(Pe=E.get(Bt),Ue=vt,Ue.setIndex(Pe)),et.isMesh)tt.wireframe===!0?(bt.setLineWidth(tt.wireframeLinewidth*ve()),Ue.setMode(q.LINES)):Ue.setMode(q.TRIANGLES);else if(et.isLine){let fn=tt.linewidth;fn===void 0&&(fn=1),bt.setLineWidth(fn*ve()),et.isLineSegments?Ue.setMode(q.LINES):et.isLineLoop?Ue.setMode(q.LINE_LOOP):Ue.setMode(q.LINE_STRIP)}else et.isPoints?Ue.setMode(q.POINTS):et.isSprite&&Ue.setMode(q.TRIANGLES);if(et.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let fn=et._multiDrawStarts,Jt=et._multiDrawCounts,on=et._multiDrawCount,L=Bt?E.get(Bt).bytesPerElement:1,k=Ut.get(tt).currentProgram.getUniforms();for(let K=0;K<on;K++)k.setValue(q,"_gl_DrawID",K),Ue.render(fn[K]/L,Jt[K])}else if(et.isInstancedMesh)Ue.renderInstances(jt,Ze,et.count);else if(ot.isInstancedBufferGeometry){let fn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Jt=Math.min(ot.instanceCount,fn);Ue.renderInstances(jt,Ze,Jt)}else Ue.render(jt,Ze)};function Ar(C,Y,ot,tt){I!==null&&C.isNodeMaterial&&I.setObject(tt,C),ct===!0&&lt.setState(C,ot,!1),C.transparent===!0&&C.side===ge&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,Fi(C,Y,tt),C.side=Ei,C.needsUpdate=!0,Fi(C,Y,tt),C.side=ge):Fi(C,Y,tt)}this.compile=function(C,Y,ot=null){ot===null&&(ot=C),I!==null&&I.renderStart(C,Y,ot),S=at.get(ot),S.init(Y),w.push(S),ot.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),C!==ot&&C.traverseVisible(function(et){et.isLight&&et.layers.test(Y.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,Et),ct===!0&&lt.setGlobalState(this.clippingPlanes,Y),I!==null&&Tt.render(S.state.shadowsArray,ot,Y);let tt=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Nt=et.material;if(Nt)if(Array.isArray(Nt))for(let Kt=0;Kt<Nt.length;Kt++){let Pt=Nt[Kt];Ar(Pt,ot,Y,et),tt.add(Pt)}else Ar(Nt,ot,Y,et),tt.add(Nt)}),S=w.pop(),I!==null&&I.renderEnd(),tt},this.compileAsync=function(C,Y,ot=null){let tt=this.compile(C,Y,ot);return new Promise(et=>{function Nt(){if(tt.forEach(function(Kt){let Bt=Ut.get(Kt).currentProgram;(Bt===void 0||Bt.isReady())&&tt.delete(Kt)}),tt.size===0){et(C);return}setTimeout(Nt,10)}pe.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ms=null;function De(C){ms&&ms(C)}function Er(){ri.stop()}function ti(){ri.start()}let ri=new Df;ri.setAnimationLoop(De),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(C){ms=C,gt.setAnimationLoop(C),C===null?ri.stop():ri.start()},gt.addEventListener("sessionstart",Er),gt.addEventListener("sessionend",ti),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(C,Y);let ot=gt.enabled===!0&&gt.isPresenting===!0,tt=R!==null&&(T===null||ot)&&R.begin(A,T);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(Y),Y=gt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Y,T),S=at.get(C,w.length),S.init(Y),S.state.textureUnits=ie.getTextureUnits(),w.push(S),_t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?st.setFromArrayCamera(Y):J.setFromProjectionMatrix(_t,ni,Y.reversedDepth),Et=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,Et),b=ft.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Kt=A.xr.getDepthSensingMesh();Kt!==null&&Cr(Kt,Y,-1/0,A.sortObjects)}Cr(C,Y,0,A.sortObjects),b.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(wt,$t),ue=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ue&&Wt.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),ct===!0&&lt.beginShadows();let et=S.state.shadowsArray;if(Tt.render(et,C,Y),ct===!0&&lt.endShadows(),(tt&&R.hasRenderPass())===!1){let Kt=b.opaque,Pt=b.transmissive;if(S.setupLights(),Y.isArrayCamera){let Bt=Y.cameras;if(Pt.length>0)for(let ee=0,ae=Bt.length;ee<ae;ee++){let Se=Bt[ee];Zo(Kt,Pt,C,Se)}ue&&Wt.render(C);for(let ee=0,ae=Bt.length;ee<ae;ee++){let Se=Bt[ee];Yo(b,C,Se,Se.viewport)}}else Pt.length>0&&Zo(Kt,Pt,C,Y),ue&&Wt.render(C),Yo(b,C,Y)}T!==null&&z===0&&(ie.updateMultisampleRenderTarget(T),ie.updateRenderTargetMipmap(T)),tt&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,Y),It.resetDefaultState(),B=-1,U=null,w.pop(),w.length>0?(S=w[w.length-1],ie.setTextureUnits(S.state.textureUnits),ct===!0&&lt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function Cr(C,Y,ot,tt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Kt=Y.isArrayCamera?st:J;if(!C.frustumCulled||C.intersectsFrustum(Kt)){tt&&Xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_t);let Pt=mt.update(C),Bt=C.material;Bt.visible&&b.push(C,Pt,Bt,ot,Xt.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let Kt=Y.isArrayCamera?st:J;if(!C.frustumCulled||C.intersectsFrustum(Kt)){let Pt=mt.update(C),Bt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Xt.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Xt.copy(Pt.boundingSphere.center)),Xt.applyMatrix4(C.matrixWorld).applyMatrix4(_t)),Array.isArray(Bt)){let ee=Pt.groups;for(let ae=0,Se=ee.length;ae<Se;ae++){let jt=ee[ae],ye=Bt[jt.materialIndex];ye&&ye.visible&&b.push(C,Pt,ye,ot,Xt.z,jt,Y)}}else Bt.visible&&b.push(C,Pt,Bt,ot,Xt.z,null,Y)}}}let Nt=C.children;for(let Kt=0,Pt=Nt.length;Kt<Pt;Kt++)Cr(Nt[Kt],Y,ot,tt)}function Yo(C,Y,ot,tt){let{opaque:et,transmissive:Nt,transparent:Kt}=C;S.setupLightsView(ot),ct===!0&&lt.setGlobalState(A.clippingPlanes,ot),tt&&bt.viewport(Z.copy(tt)),et.length>0&&Us(et,Y,ot),Nt.length>0&&Us(Nt,Y,ot),Kt.length>0&&Us(Kt,Y,ot),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Zo(C,Y,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let jt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new gn(1,1,{generateMipmaps:!0,type:jt?$n:tn,minFilter:Fn,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Nt=S.state.transmissionRenderTarget[tt.id],Kt=tt.viewport||Z;Nt.setSize(Kt.z*A.transmissionResolutionScale,Kt.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),Bt=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(Nt),A.getClearColor(H),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),ue&&Wt.render(ot);let ae=A.toneMapping;A.toneMapping=Ci;let Se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),ct===!0&&lt.setGlobalState(A.clippingPlanes,tt),Us(C,ot,tt),ie.updateMultisampleRenderTarget(Nt),ie.updateRenderTargetMipmap(Nt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ye=0,Ze=Y.length;ye<Ze;ye++){let Pe=Y[ye],{object:Ue,geometry:fn,material:Jt,group:on}=Pe;if(Jt.side===ge&&Ue.layers.test(tt.layers)){let L=Jt.side;Jt.side=vn,Jt.needsUpdate=!0,dn(Ue,ot,tt,fn,Jt,on),Jt.side=L,Jt.needsUpdate=!0,jt=!0}}jt===!0&&(ie.updateMultisampleRenderTarget(Nt),ie.updateRenderTargetMipmap(Nt))}A.setRenderTarget(Pt,Bt,ee),A.setClearColor(H,X),Se!==void 0&&(tt.viewport=Se),A.toneMapping=ae}function Us(C,Y,ot){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let et=0,Nt=C.length;et<Nt;et++){let Kt=C[et],{object:Pt,geometry:Bt,group:ee}=Kt,ae=Kt.material;ae.allowOverride===!0&&tt!==null&&(ae=tt),Pt.layers.test(ot.layers)&&dn(Pt,Y,ot,Bt,ae,ee)}}function dn(C,Y,ot,tt,et,Nt){I!==null&&et.isNodeMaterial&&I.setObject(C,et),C.onBeforeRender(A,Y,ot,tt,et,Nt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(A,Y,ot,tt,C,Nt),et.transparent===!0&&et.side===ge&&et.forceSinglePass===!1?(et.side=vn,et.needsUpdate=!0,A.renderBufferDirect(ot,Y,tt,et,C,Nt),et.side=Ei,et.needsUpdate=!0,A.renderBufferDirect(ot,Y,tt,et,C,Nt),et.side=ge):A.renderBufferDirect(ot,Y,tt,et,C,Nt),C.onAfterRender(A,Y,ot,tt,et,Nt)}function Jo(C){let Y=0;for(let ot of C)ot.texture!==null&&Y++;return Y}function Fi(C,Y,ot){Y.isScene!==!0&&(Y=fe);let tt=Ut.get(C),et=S.state.lights,Nt=S.state.shadowsArray,Kt=et.state.version,Pt=ht.getParameters(C,et.state,Nt,Y,ot,S.state.lightProbeGridArray),Bt=ht.getProgramCacheKey(Pt),ee=tt.programs;tt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;tt.envMap=N.get(C.envMap||tt.environment,ae),tt.envMapRotation=tt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,ee===void 0&&(C.addEventListener("dispose",oe),ee=new Map,tt.programs=ee,tt.programVariants=new Map);let Se=ee.get(Bt);if(Se!==void 0){if(tt.currentProgram===Se&&tt.lightsStateVersion===Kt)return Ke(C,Pt),Se}else Pt.uniforms=ht.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,ot,Pt),C.onBeforeCompile(Pt,A),Se=ht.acquireProgram(Pt,Bt),ee.set(Bt,Se),tt.uniforms=Pt.uniforms;let jt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=lt.uniform),Ke(C,Pt),tt.needsLights=Uc(C),tt.lightsStateVersion=Kt,tt.needsLights&&(jt.ambientLightColor.value=et.state.ambient,jt.sunLights.value=et.state.sun,jt.sunLightShadows.value=et.state.sunShadow,jt.directionalLights.value=et.state.directional,jt.directionalLightShadows.value=et.state.directionalShadow,jt.spotLights.value=et.state.spot,jt.spotLightShadows.value=et.state.spotShadow,jt.rectAreaLights.value=et.state.rectArea,jt.ltc_1.value=et.state.rectAreaLTC1,jt.ltc_2.value=et.state.rectAreaLTC2,jt.pointLights.value=et.state.point,jt.pointLightShadows.value=et.state.pointShadow,jt.hemisphereLights.value=et.state.hemi,jt.sunShadowMatrix.value=et.state.sunShadowMatrix,jt.sunShadowCascade.value=et.state.sunShadowCascade,jt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,jt.spotLightMatrix.value=et.state.spotLightMatrix,jt.spotLightMap.value=et.state.spotLightMap,jt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=Jo(S.state.lightProbeGridArray),tt.currentProgram=Se,tt.uniformsList=null,Se}function Dc(C,Y,ot,tt,et){let Nt=Ut.get(C),Kt=Nt.currentProgram.id+","+tt+","+et,Pt=Nt.programVariants.get(Kt);return Pt===void 0?(Pt=Fi(C,Y,ot),Nt.programVariants.set(Kt,Pt)):(Nt.currentProgram=Pt,Nt.uniformsList=null,Nt.outputColorSpace=tt,Nt.toneMapping=et),Pt}function $o(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=ur.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ke(C,Y){let ot=Ut.get(C);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Rr(C,Y,ot,tt,et){Y.isScene!==!0&&(Y=fe),ie.resetTextureUnits();let Nt=Y.fog,Kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,Pt=T===null?A.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ce.workingColorSpace,Bt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ee=N.get(tt.envMap||Kt,Bt),ae=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Se=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),jt=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,Ze=!!ot.morphAttributes.color,Pe=Ci;tt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let Ue=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,fn=Ue!==void 0?Ue.length:0,Jt=Ut.get(tt),on=S.state.lights;if(ct===!0&&(Et===!0||C!==U)){let Lt=C===U&&tt.id===B;lt.setState(tt,C,Lt)}let L=!1,k=!1;tt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==on.state.version||et.isBatchedMesh&&Jt.batching===!1||!et.isBatchedMesh&&Jt.batching===!0||et.isBatchedMesh&&Jt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Jt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Jt.instancing===!1||!et.isInstancedMesh&&Jt.instancing===!0||et.isSkinnedMesh&&Jt.skinning===!1||!et.isSkinnedMesh&&Jt.skinning===!0||et.isInstancedMesh&&Jt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Jt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Jt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Jt.instancingMorph===!1&&et.morphTexture!==null||Jt.envMap!==ee||tt.fog===!0&&Jt.fog!==Nt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==lt.numPlanes||Jt.numIntersection!==lt.numIntersection)||Jt.vertexAlphas!==ae||Jt.vertexTangents!==Se||Jt.morphTargets!==jt||Jt.morphNormals!==ye||Jt.morphColors!==Ze||Jt.morphTargetsCount!==fn||Jt.numLightProbeGrids!==Jo(S.state.lightProbeGridArray)?L=!0:(Jt.outputColorSpace!==Pt||Jt.toneMapping!==Pe)&&(k=!0):(L=!0,Jt.__version=tt.version);let K=Jt.currentProgram;(L===!0||k===!0)&&(K=k===!0?Dc(tt,Y,et,Pt,Pe):Fi(tt,Y,et),I&&tt.isNodeMaterial&&I.onUpdateProgram(tt,K,Jt));let rt=!1,Mt=!1,Gt=!1,Dt=K.getUniforms(),yt=Jt.uniforms;if(bt.useProgram(K.program)&&(rt=!0,Mt=!0,Gt=!0),tt.id!==B&&(B=tt.id,Mt=!0),rt||U!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Dt.setValue(q,"projectionMatrix",C.projectionMatrix),Dt.setValue(q,"viewMatrix",C.matrixWorldInverse);let _e=Dt.map.cameraPosition;_e!==void 0&&_e.setValue(q,Zt.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&Dt.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Dt.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),U!==C&&(U=C,Mt=!0,Gt=!0)}if(Jt.needsLights&&(on.state.sunShadowMap.length>0&&Dt.setValue(q,"sunShadowMap",on.state.sunShadowMap,ie),on.state.directionalShadowMap.length>0&&Dt.setValue(q,"directionalShadowMap",on.state.directionalShadowMap,ie),on.state.spotShadowMap.length>0&&Dt.setValue(q,"spotShadowMap",on.state.spotShadowMap,ie),on.state.pointShadowMap.length>0&&Dt.setValue(q,"pointShadowMap",on.state.pointShadowMap,ie)),et.isSkinnedMesh){Dt.setOptional(q,et,"bindMatrix"),Dt.setOptional(q,et,"bindMatrixInverse");let Lt=et.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Dt.setValue(q,"boneTexture",Lt.boneTexture,ie))}et.isBatchedMesh&&(Dt.setOptional(q,et,"batchingTexture"),Dt.setValue(q,"batchingTexture",et._matricesTexture,ie),Dt.setOptional(q,et,"batchingIdTexture"),Dt.setValue(q,"batchingIdTexture",et._indirectTexture,ie),Dt.setOptional(q,et,"batchingColorTexture"),et._colorsTexture!==null&&Dt.setValue(q,"batchingColorTexture",et._colorsTexture,ie));let Yt=ot.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&G.update(et,ot,K),(Mt||Jt.receiveShadow!==et.receiveShadow)&&(Jt.receiveShadow=et.receiveShadow,Dt.setValue(q,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(yt.envMapIntensity.value=Y.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=By()),Mt){if(Dt.setValue(q,"toneMappingExposure",A.toneMappingExposure),Jt.needsLights&&Ir(yt,Gt),Nt&&tt.fog===!0&&Rt.refreshFogUniforms(yt,Nt),Rt.refreshMaterialUniforms(yt,tt,ut,xt,S.state.transmissionRenderTarget[C.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Lt=_,_e=0;for(let Fe of S.state.lightProbeGridArray)Fe.texture!==null&&(Lt.textures[_e]=Fe.texture,Lt.min[_e]=Fe.boundingBox.min,Lt.max[_e]=Fe.boundingBox.max,Lt.resolution[_e]=Fe.resolution,Lt.intensity[_e]=Fe.intensity,_e++);for(let Fe in Lt)Lt[Fe].length=_e;yt.probesSH.value=Lt.textures,yt.probesMin.value=Lt.min,yt.probesMax.value=Lt.max,yt.probesResolution.value=Lt.resolution,yt.probesIntensity.value=Lt.intensity}ur.upload(q,$o(Jt),yt,ie)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ur.upload(q,$o(Jt),yt,ie),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Dt.setValue(q,"center",et.center),Dt.setValue(q,"modelViewMatrix",et.modelViewMatrix),Dt.setValue(q,"normalMatrix",et.normalMatrix),Dt.setValue(q,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Lt=tt.uniformsGroups;for(let _e=0,Fe=Lt.length;_e<Fe;_e++){let mn=Lt[_e];zt.update(mn,K),zt.bind(mn,K)}}return K}function Ir(C,Y){C.ambientLightColor.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Uc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,Y,ot){let tt=Ut.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Ut.get(C.texture).__webglTexture=Y,Ut.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let ot=Ut.get(C);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ot=0){T=C,W=Y,z=ot;let tt=null,et=!1,Nt=!1;if(C){let Pt=Ut.get(C);if(Pt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(q.FRAMEBUFFER,Pt.__webglFramebuffer),Z.copy(C.viewport),j.copy(C.scissor),$=C.scissorTest,bt.viewport(Z),bt.scissor(j),bt.setScissorTest($),B=-1;return}else if(Pt.__webglFramebuffer===void 0)ie.setupRenderTarget(C);else if(Pt.__hasExternalTextures)ie.rebindTextures(C,Ut.get(C.texture).__webglTexture,Ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ae=C.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&Ut.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(C)}}let Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Nt=!0);let ee=Ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ee[Y])?tt=ee[Y][ot]:tt=ee[Y],et=!0):C.samples>0&&ie.useMultisampledRTT(C)===!1?tt=Ut.get(C).__webglMultisampledFramebuffer:Array.isArray(ee)?tt=ee[ot]:tt=ee,Z.copy(C.viewport),j.copy(C.scissor),$=C.scissorTest}else Z.copy(pt).multiplyScalar(ut).round(),j.copy(Ht).multiplyScalar(ut).round(),$=te;if(ot!==0&&(tt=P),bt.bindFramebuffer(q.FRAMEBUFFER,tt)&&bt.drawBuffers(C,tt),bt.viewport(Z),bt.scissor(j),bt.setScissorTest($),et){let Pt=Ut.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pt.__webglTexture,ot)}else if(Nt){let Pt=Y;for(let Bt=0;Bt<C.textures.length;Bt++){let ee=Ut.get(C.textures[Bt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Bt,ee.__webglTexture,ot,Pt)}}else if(C!==null&&ot!==0){let Pt=Ut.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Pt.__webglTexture,ot)}B=-1};function Pr(C){let Y=Ut.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=Ee.textureFormatReadable(C.format),Y.__typeReadable=Ee.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,ot,tt,et,Nt,Kt,Pt=0){if(!(C&&C.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&(Bt=Bt[Kt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let ee=bt.getBoundFramebuffer(q.READ_FRAMEBUFFER);bt.bindFramebuffer(q.READ_FRAMEBUFFER,Bt);try{let ae=C.textures[Pt],Se=ae.format,jt=ae.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Pt);let ye=Pr(ae);if(ye.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-tt&&ot>=0&&ot<=C.height-et&&q.readPixels(Y,ot,tt,et,At.convert(Se),At.convert(jt),Nt)}finally{bt.bindFramebuffer(q.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ot,tt,et,Nt,Kt,Pt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Kt!==void 0&&(Bt=Bt[Kt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(Y>=0&&Y<=C.width-tt&&ot>=0&&ot<=C.height-et){let ee=bt.getBoundFramebuffer(q.READ_FRAMEBUFFER);bt.bindFramebuffer(q.READ_FRAMEBUFFER,Bt);let ae=C.textures[Pt],Se=ae.format,jt=ae.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Pt);let ye=Pr(ae);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ze),q.bufferData(q.PIXEL_PACK_BUFFER,Nt.byteLength,q.STREAM_READ),q.readPixels(Y,ot,tt,et,At.convert(Se),At.convert(jt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(q.READ_FRAMEBUFFER,ee);let Pe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await nf(q,Pe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ze),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Nt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ze),q.deleteSync(Pe),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,ot=0){let tt=Math.pow(2,-ot),et=Math.floor(C.image.width*tt),Nt=Math.floor(C.image.height*tt),Kt=Y!==null?Y.x:0,Pt=Y!==null?Y.y:0;ie.setTexture2D(C,0),bt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Kt,Pt,et,Nt),bt.unbindTexture()},this.copyTextureToTexture=function(C,Y,ot=null,tt=null,et=0,Nt=0){let Kt,Pt,Bt,ee,ae,Se,jt,ye,Ze,Pe=C.isCompressedTexture?C.mipmaps[Nt]:C.image;if(ot!==null)Kt=ot.max.x-ot.min.x,Pt=ot.max.y-ot.min.y,Bt=ot.isBox3?ot.max.z-ot.min.z:1,ee=ot.min.x,ae=ot.min.y,Se=ot.isBox3?ot.min.z:0;else{let Dt=Math.pow(2,-et);Kt=Math.floor(C.width*Dt),Pt=Math.floor(C.height*Dt),C.isDataArrayTexture?Bt=Pe.depth:C.isData3DTexture?Bt=Math.floor(Pe.depth*Dt):Bt=1,ee=0,ae=0,Se=0}tt!==null?(jt=tt.x,ye=tt.y,Ze=tt.z):(jt=0,ye=0,Ze=0);let Ue=At.convert(Y.format),fn=At.convert(Y.type),Jt;Y.isData3DTexture?(ie.setTexture3D(Y,0),Jt=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ie.setTexture2DArray(Y,0),Jt=q.TEXTURE_2D_ARRAY):(ie.setTexture2D(Y,0),Jt=q.TEXTURE_2D),bt.activeTexture(q.TEXTURE0),bt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),bt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),bt.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let on=bt.getParameter(q.UNPACK_ROW_LENGTH),L=bt.getParameter(q.UNPACK_IMAGE_HEIGHT),k=bt.getParameter(q.UNPACK_SKIP_PIXELS),K=bt.getParameter(q.UNPACK_SKIP_ROWS),rt=bt.getParameter(q.UNPACK_SKIP_IMAGES);bt.pixelStorei(q.UNPACK_ROW_LENGTH,Pe.width),bt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pe.height),bt.pixelStorei(q.UNPACK_SKIP_PIXELS,ee),bt.pixelStorei(q.UNPACK_SKIP_ROWS,ae),bt.pixelStorei(q.UNPACK_SKIP_IMAGES,Se);let Mt=C.isDataArrayTexture||C.isData3DTexture,Gt=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Dt=Ut.get(C),yt=Ut.get(Y),Yt=Ut.get(Dt.__renderTarget),Lt=Ut.get(yt.__renderTarget);bt.bindFramebuffer(q.READ_FRAMEBUFFER,Yt.__webglFramebuffer),bt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let _e=0;_e<Bt;_e++)Mt&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(C).__webglTexture,et,Se+_e),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(Y).__webglTexture,Nt,Ze+_e)),q.blitFramebuffer(ee,ae,ee+Kt,ae+Pt,jt,ye,jt+Kt,ye+Pt,q.DEPTH_BUFFER_BIT,q.NEAREST);bt.bindFramebuffer(q.READ_FRAMEBUFFER,null),bt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||Ut.has(C)){let Dt=Ut.get(C),yt=Ut.get(Y);bt.bindFramebuffer(q.READ_FRAMEBUFFER,O),bt.bindFramebuffer(q.DRAW_FRAMEBUFFER,F);for(let Yt=0;Yt<Bt;Yt++)Mt?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dt.__webglTexture,et,Se+Yt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dt.__webglTexture,et),Gt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,yt.__webglTexture,Nt,Ze+Yt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yt.__webglTexture,Nt),et!==0?q.blitFramebuffer(ee,ae,ee+Kt,ae+Pt,jt,ye,jt+Kt,ye+Pt,q.COLOR_BUFFER_BIT,q.NEAREST):Gt?q.copyTexSubImage3D(Jt,Nt,jt,ye,Ze+Yt,ee,ae,Kt,Pt):q.copyTexSubImage2D(Jt,Nt,jt,ye,ee,ae,Kt,Pt);bt.bindFramebuffer(q.READ_FRAMEBUFFER,null),bt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Gt?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Jt,Nt,jt,ye,Ze,Kt,Pt,Bt,Ue,fn,Pe.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Jt,Nt,jt,ye,Ze,Pe.width,Pe.height,Bt,Ue,Pe.data):q.texSubImage3D(Jt,Nt,jt,ye,Ze,Kt,Pt,Bt,Ue,fn,Pe):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Nt,jt,ye,Kt,Pt,Ue,fn,Pe.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Nt,jt,ye,Pe.width,Pe.height,Ue,Pe.data):q.texSubImage2D(q.TEXTURE_2D,Nt,jt,ye,Kt,Pt,Ue,fn,Pe);bt.pixelStorei(q.UNPACK_ROW_LENGTH,on),bt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,L),bt.pixelStorei(q.UNPACK_SKIP_PIXELS,k),bt.pixelStorei(q.UNPACK_SKIP_ROWS,K),bt.pixelStorei(q.UNPACK_SKIP_IMAGES,rt),Nt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Jt),bt.unbindTexture()},this.initRenderTarget=function(C){Ut.get(C).__webglFramebuffer===void 0&&ie.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ie.setTextureCube(C,0):C.isData3DTexture?ie.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ie.setTexture2DArray(C,0):ie.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){W=0,z=0,T=null,bt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var pr={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]]},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]]}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]]}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]},breck:{name:"Breckenridge",short:"Breck",size:6144,data:"breck",start:"Colorado SuperChair",blurb:"Ski the real Breckenridge, built from a laser survey of the mountain. Peaks 6 to 10, with the runs, chairlifts and trees where they stand in Colorado, up to the top of the Imperial.",box:[150,300,6e3,6e3],fly:{x:3300,y:3950,z:700,dx:1100,dz:300,at:[2600,3450,3300]},lodges:{"Vista House":"Vista Haus","The Overlook":"The Overlook","TenMile Station":"TenMile Station","Pioneer Crossing":"Pioneer Crossing"},parks:[{name:"Freeway",run:"Freeway",d:"intermediate",line:[[3820,3305],[3836,3286],[3928,3169],[3989,3094],[4031,3043],[4040,3031],[4097,2957],[4147,2788],[4167,2698]],from:60,to:640,wide:28,lines:[["medium",-13],["large",13]]},{name:"Eldorado",run:"Eldorado Park",d:"easy",line:[[5012,3979],[5030,3947],[5144,3836],[5187,3808]],from:34,to:210,wide:12,lines:[["small",0]]}],jumps:[["Cashier",[.3,.6]],["Bonanza",[.35,.65]],["Springmeier",[.3,.6]],["Duke's Run",[.4,.7]],["Crystal",[.3,.6]],["Columbia",[.4,.7]],["Monte Cristo",[.35,.65]],["Pioneer",[.4,.7]],["Wirepatch",[.4]],["Angels Rest",[.4]],["Cimarron",[.4,.7]],["Centennial",[.35,.65]]]}},Xf=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,Zi=Object.hasOwn(pr,Xf||"")?Xf:"abasin",On=pr[Zi];var ke=On.size,Be=ke/2;function du(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./${On.data}/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);n.remove(),t(a)},document.head.append(n)})}async function hu(s){let t=new Blob([await du(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function qf(s,t,e,n){let i=t*t,r=new Float32Array(i),o=0;for(let a=0;a<t;a++){let l=0;for(let c=0;c<t;c++){let h=a*t+c,u=s[h]|s[h+i]<<8,p=u>>>1^-(u&1);c===0?(o+=p,l=o):l+=p,r[h]=e+l*n}}return r}async function Io(s){let t=await createImageBitmap(new Blob([await du(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var fu={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function Yf(s=()=>{}){let t=0,e=f=>f.then(d=>(s(++t/9),d)),n=await e(du("world.json").then(f=>JSON.parse(new TextDecoder().decode(f)))),[i,r,o,a,l,c,h,u]=await Promise.all([e(hu("height.bin")),e(hu("far.bin")),e(hu("trees.bin")),e(Io("mask.png")),e(Io("light.webp")),e(Io("photo.webp")),e(Io("paved.png")),e(Io("lane.png"))]),p=new uu(n,qf(i,Be,n.base,n.q),a.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=u,p.far=qf(r,n.far.n,n.far.base,n.far.q),p.readTrees(o),p.placeJumps(),p}var Zf=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),uu=class{constructor(t,e,n){this.info=t,this.height=e,this.mask=n,this.jumps=[],this.parks=[],this.near=new Map,this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=ke/n,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(n*n+1),u=new Uint32Array(e);for(let d=0;d<e;d++)o[d]=(t[d]|t[d+e]<<8)/r,a[d]=(t[d+2*e]|t[d+3*e]<<8)/r,l[d]=(t[d+4*e]&127)/4,c[d]=t[d+4*e]>>7,u[d]=Math.min(n-1,a[d]/i|0)*n+Math.min(n-1,o[d]/i|0),h[u[d]+1]++;for(let d=0;d<n*n;d++)h[d+1]+=h[d];let p=h.slice(),f=this.tlist=new Uint32Array(e);for(let d=0;d<e;d++)f[p[u[d]]++]=d}eachTree(t,e,n,i){let r=ke/256,o=Math.max(0,(t-n)/r|0),a=Math.min(255,(t+n)/r|0),l=Math.max(0,(e-n)/r|0),c=Math.min(255,(e+n)/r|0);for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let p=h*256+u;for(let f=this.tstart[p];f<this.tstart[p+1];f++)i(this.tlist[f])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=this.height,h=(1-a)**3/6,u=(3*a*a*a-6*a*a+4)/6,p=a*a*a/6,f=1-h-u-p,d=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,g=1-d-v-m,y=w=>w<0?0:w>Be-1?Be-1:w,M=y(r-1),_=y(r),b=y(r+1),S=y(r+2),x=w=>(w=y(w)*Be,c[w+M]*h+c[w+_]*u+c[w+b]*f+c[w+S]*p);return x(o-1)*d+x(o)*v+x(o+1)*g+x(o+2)*m}surface(t,e,n){let i=Math.min(Be-2,Math.max(0,t/2-.5)),r=Math.min(Be-2,Math.max(0,e/2-.5)),o=i|0,a=r|0,l=i-o,c=r-a,h=this.mask,u=(a*Be+o)*4+n;return((h[u]*(1-l)+h[u+4]*l)*(1-c)+(h[u+Be*4]*(1-l)+h[u+Be*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)n+=ky(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,o=e-i;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let u=o-1;u<=o+1;u++){let p=(u&1)*.5,f=Math.floor(i-p+.5);for(let d=f-1;d<=f+1;d++){let v=d+p+(this.rnd(d,u,0)-.5)*.42,m=u+(this.rnd(d,u,1)-.5)*.42,g=i-v,y=(r-m)*.866,M=Math.sqrt(g*g+y*y);M<a?(l=a,a=M):M<l&&(l=M)}}let c=Math.min(1,(l-a)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),o=(this.y(t,e-n)-this.y(t,e+n))/(2*n),a=1/Math.sqrt(r*r+o*o+1);return i[0]=r*a,i[1]=a,i[2]=o*a,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-n||t>a[2]+n||e<a[1]-n||e>a[3]+n))for(let l=1;l<o.line.length;l++){let c=Vy(t,e,o.line[l-1],o.line[l]);c<r&&(r=c,i=o)}}return i}addJump(t,e){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,down:e*5,w:4.5+e*.6}),this.jumps.push(t);let n=Math.hypot(t.flat+t.down,t.w+2);for(let i=t.x-n>>5;i<=t.x+n>>5;i++)for(let r=t.z-n>>5;r<=t.z+n>>5;r++){let o=i*1024+r;this.near.has(o)||this.near.set(o,[]),this.near.get(o).push(t)}}placePark(t){t.line&&!this.run(t.run)&&this.info.runs.push({name:t.run,d:t.d,m:0,line:t.line});let e=this.run(t.run);if(!e)return;let n=e.line;this.base(...n[0])<this.base(...n.at(-1))&&(n=[...n].reverse());let i=d=>{let v=qe(n,d-8),m=qe(n,d+8),g=Math.hypot(m[0]-v[0],m[1]-v[1])||1;return[(m[0]-v[0])/g,(m[1]-v[1])/g]},r=(d,v)=>{let m=qe(n,d),g=i(d);return[m[0]-g[1]*v,m[1]+g[0]*v]},o=this.mask,a=t.wide||26;for(let d=Math.max(9,t.from-40);d<t.to+40;d+=1.5)for(let v=-a-4;v<=a+4;v+=1.5){let[m,g]=r(d,v),y=((g>>1)*Be+(m>>1))*4,M=1-Zf(a-2,a+4,Math.abs(v));o[y+2]=Math.max(o[y+2],255*M*(1-o[y]/255)),o[y+1]*=1-M}let l=t.lines.map(([d,v])=>{let{h:m,gap:g}=fu[d],y=[];for(let M=t.from;M<t.to;){let _=m[0]+(m[1]-m[0])*(M-t.from)/(t.to-t.from),[b,S]=r(M,v),x=r(M-_*3.1,v),w=r(M+_*7.2,v),R=Math.hypot(w[0]-x[0],w[1]-x[1]),A=(w[0]-x[0])/R,D=(w[1]-x[1])/R,I=W=>{let z=this.slope(W[0],W[1],6);return-(z[0]*A+z[1]*D)},P=W=>{let z=this.slope(W[0],W[1],6);return Math.abs(z[0]*D-z[1]*A)},O=[b+A*_*5,S+D*_*5],F=I(x)>.08&&I([b,S])>.1&&I([b,S])<.4&&I(O)>.13&&I(O)<.42&&P([b,S])<.16&&P(O)<.16&&this.surface(b,S,2)>.7;for(let W=-_*3.1-14;W<_*7.2+14&&F;W+=4){let z=b+A*W,T=S+D*W,B=6.5+_*.6;this.eachTree(z,T,B,U=>{Math.hypot(this.tx[U]-z,this.tz[U]-T)<B&&(F=!1)})}if(F){let W={x:b,z:S,dx:A,dz:D,run:t.run,park:t.name,size:d};this.addJump(W,_),y.push(W),M+=g}else M+=4}return{size:d,off:v,jumps:y}}).filter(d=>d.jumps.length);if(!l.length)return;let c=Math.max(4,t.from-34),h=qe(n,c),u=i(c),p=d=>[h[0]-u[1]*d,h[1]+u[0]*d],f=[h];for(let d=c+15;d<t.to+30;d+=15)f.push(qe(n,d));this.parks.push({...t,lines:l,line:f,at:c,dir:u,posts:[p(-7),p(7)],start:qe(n,Math.max(1,c-14))})}housesNear(t,e){if(!this.houses){this.houses=new Map;for(let n of this.info.buildings){let i=[n.p.reduce((r,o)=>r+o[0],0)/n.p.length,n.p.reduce((r,o)=>r+o[1],0)/n.p.length];for(let r=i[0]-60>>7;r<=i[0]+60>>7;r++)for(let o=i[1]-60>>7;o<=i[1]+60>>7;o++){let a=r*1024+o;this.houses.has(a)||this.houses.set(a,[]),this.houses.get(a).push(n)}}}return this.houses.get((t>>7)*1024+(e>>7))||[]}postHit(t,e,n=0){for(let i of this.parks)for(let r of i.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+n)return[r[0],r[1],.4+n,o]}return null}placeJumps(){for(let e of On.parks)this.placePark(e);let t=On.jumps;for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=gi(i.line);n.forEach((o,a)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=qe(i.line,o*r+c),[u,p]=this.slope(h[0],h[1],8),f=Math.hypot(u,p);if(f<.14||f>.5)continue;let d=-u/f,v=-p/f,m=h[0]+v*7,g=h[1]-d*7,y=!0;for(let _=-20;_<45&&y;_+=6)this.eachTree(m+d*_,g+v*_,5,b=>{Math.hypot(this.tx[b]-m-d*_,this.tz[b]-g-v*_)<5&&(y=!1)});this.jumps.some(_=>Math.hypot(_.x-m,_.z-g)<60)&&(y=!1);let M=this.surface(m,g,2)-Math.abs(f-.3)*2;y&&(!l||M>l.score)&&(l={x:m,z:g,dx:d,dz:v,score:M,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}}};function ky(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,o=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||o>s.w+1.6)return 0;let a;if(r<=0){let l=1+r/s.up;a=s.h*l*l}else if(r<.5)a=s.h*(1-r*.5);else if(r<s.flat)a=s.h*.75;else{let l=(r-s.flat)/s.down;a=s.h*.75*(1-l*l*(3-2*l))}return a*(1-Zf(s.w,s.w+1.6,o))}function Vy(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=i*i+r*r,a=o?((s-e[0])*i+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var gi=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function qe(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var Ye=`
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
`,Li=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,Jf=`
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
float detail(vec2 p){ vec3 m = textureLod(tMask, p/${ke}., 0.).rgb; float y = 0.; if (m.g > .01) y += m.g*mogul(p);
  y += (1.-m.b)*(1.-m.g)*(.10*rn(p*.23)+.035*rn(p*.9)); return y; }
`;var sc="#f3f6fb",pu="#22384a",mr={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},Po={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45};function Gy(s){let t=0,e=1,n=0;s.forEach((f,d)=>{let v=s[(d+1)%s.length],m=Math.hypot(v[0]-f[0],v[1]-f[1]);m>t&&(t=m,e=(v[0]-f[0])/m,n=(v[1]-f[1])/m)});let i=s.map(f=>f[0]*e+f[1]*n),r=s.map(f=>-f[0]*n+f[1]*e),o=[Math.min(...i),Math.max(...i)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],c=a[1]-a[0],h=(o[0]+o[1])/2,u=(a[0]+a[1])/2,p=[h*e-u*n,h*n+u*e];return c>l&&([l,c]=[c,l],[e,n]=[-n,e]),{c:p,dx:e,dz:n,l,w:c}}var $f=(s,t)=>{let e=new Ai;return e.moveTo(-s/2,0),e.lineTo(s/2,0),e.lineTo(0,t),e.closePath(),new ho(e)};function mu(s,t,e,n,i={}){let r=[],o=Ot(s.c[0],t,s.c[1],0,Math.atan2(-s.dz,s.dx)),a=(v,m,...g)=>r.push([v,m,o.clone().multiply(Ot(...g))]),l=i.over??.9,c=s.w/2,h=Math.atan2(e,c),u=Math.hypot(c,e)+l,p=s.l+(i.end??1)*2,f=u/2,d=n.bare??.12;for(let v of[-1,1]){let m=(g,y,M,_,b=0)=>a(g,y,b,e-Math.sin(h)*M+Math.cos(h)*_,v*(Math.cos(h)*M+Math.sin(h)*_),v*h,0,0);m(dt(p,.16,u),n.roof,f,.08),m(dt(p+.1,.26,.14),n.trim,u,.02);for(let g of[-1,1])m(dt(.12,.34,u),n.trim,f,.02,g*p/2);if(i.metal){for(let g=-p/2+.5;g<p/2;g+=.62)m(dt(.05,.07,u),"#8f979d",f,.18,g);m(dt(p*.96,.16,u*.16),sc,u*.09,.22),m(dt(p*.5,.13,u*.3),sc,u*.82,.2,v*p*.18);for(let g=-p/2+4;g<p/2-3;g+=4.4)m(dt(1.5,.9,1.5),"#6f777d",u*.62,.35,g),m(dt(1.15,.1,1),pu,u*.62,.83,g)}else if(m(dt(p*.98,.26,u*(1-d)),sc,u*(1-d)/2,.26),d>.2)for(let g=0;g<3;g++)m(dt(p*.16,.2,u*d*.8),sc,u*(1-d*.55),.24,(g-1+(v>0?.25:-.2))*p*.3)}for(let v of[-1,1]){let m=v*(s.l/2+.02),g=$f(s.w,e);a(g,n.wall,m,0,0,0,Math.PI/2,0);let y=Math.max(2,Math.floor(e/.42));for(let M=1;M<y;M++){let _=s.w*(1-M/y);a(dt(.05,.035,_),n.trim,m+v*.02,e*M/y,0)}if(i.glass||n.gableGlass){let M=s.w*.62,_=e*.72;a($f(M,_),pu,m+v*.07,e*.08,0,0,Math.PI/2,0);for(let b=-2;b<=2;b++){let S=b*M/5,x=_*(1-Math.abs(S)/(M/2));x>.2&&a(dt(.1,x,.1),n.trim,m+v*.1,e*.08+x/2,S)}a(dt(.1,.12,M),n.trim,m+v*.1,e*.08,0),a(dt(.1,.1,M*.55),n.trim,m+v*.1,e*.08+_*.45,0)}else e>1.7&&(a(dt(.08,.8,1.1),pu,m+v*.05,e*.34,0),a(dt(.06,1,1.3),n.trim,m+v*.02,e*.34,0))}return r}function rc(s,t,e){let n=mr[s]||Po,i=Gy(t),r=[];if(n.aframe){let l=n.aframe,c=l.to[0]-l.from[0],h=l.to[1]-l.from[1],u=Math.hypot(c,h),p=c/u,f=h/u,d=u+l.back,v=(u-l.back)/2,m=[l.from[0]+p*v-f*-l.wide/2*1,l.from[1]+f*v+p*-l.wide/2*1];return r.push(...mu({c:m,dx:p,dz:f,l:d,w:l.wide},e-.1,l.rise,n,{metal:1,glass:1,over:.5,end:.7})),{k:n,f:i,out:r,flat:!0}}if(!mr[s]){let l=0;if(t.forEach((c,h)=>{let u=t[(h+1)%t.length];l+=c[0]*u[1]-u[0]*c[1]}),Math.abs(l)/2<i.l*i.w*.8||i.w>22)return{k:n,f:i,out:r,flat:!0,plain:!0}}let o=i.w/2*n.pitch;r.push(...mu(i,e,o,n));let a=Ot(i.c[0],e,i.c[1],0,Math.atan2(-i.dz,i.dx));if(n.cross||n.middle||n.front){let l=n.front?i.l*.34:n.cross?i.l*.42:6.4,c=Math.min(o*.95,l/2*(n.front?.42:.8)),h={c:i.c,dx:-i.dz,dz:i.dx,l:i.w+1.6,w:l};r.push(...mu(h,e,c,{...n,wall:n.middle||n.wall,bare:.1},{over:.6,end:.9}))}return{k:n,f:i,out:r,flat:!1,rise:o,R:a}}function Tn(s,t,e={}){return new xe({glslVersion:Re,side:e.side??Ei,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${ke}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Ye}${Li} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var Hy=(s,t)=>{let e=new Me(t).getRGB({},bn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Je(i,3)),s};function Ge(s){let t=[],e=[],n=[],i=[];for(let[o,a,l]of s){o=o.clone(),l&&o.applyMatrix4(l),Hy(o,a);let c=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.color.array);let h=o.attributes.position.count;if(o.index)for(let u of o.index.array)i.push(u+c);else for(let u=0;u<h;u++)i.push(u+c)}let r=new Te;return r.setAttribute("position",new Qt(t,3)),r.setAttribute("normal",new Qt(e,3)),r.setAttribute("color",new Qt(n,3)),r.setIndex(i),r}var Ot=(s,t,e,n=0,i=0,r=0)=>new se().compose(new V(s,t,e),new Le().setFromEuler(new sn(n,i,r)),new V(1,1,1)),dt=(s,t,e)=>new rs(s,t,e),Ae=(s,t,e,n=10)=>new bs(s,t,e,n);function Kf(s,t,e,n={}){let r=new Set;for(let y of[...s.info.runs,...s.info.lifts])for(let M=1;M<y.line.length;M++){let _=y.line[M-1],b=y.line[M],S=Math.ceil(Math.hypot(b[0]-_[0],b[1]-_[1])/60)||1;for(let x=0;x<=S;x++){let w=(_[0]+(b[0]-_[0])*x/S)/60|0,R=(_[1]+(b[1]-_[1])*x/S)/60|0;for(let A=-1;A<=1;A++)for(let D=-1;D<=1;D++)r.add((w+A)*1e3+R+D)}}let o=[],a=[],l=(y,M,_,b)=>{o.push(...y,...M,..._);for(let S=0;S<3;S++)a.push(...b)},c=(y,M,_,b,S)=>{l(y,M,_,S),l(y,_,b,S)},h=[.45,.43,.41],u=[.16,.22,.28],p=y=>new Me(y).getRGB({},bn),f=y=>{let M=p(y);return[M.r,M.g,M.b]},d=[];for(let y of s.info.buildings){if(n[y.name])continue;let M=y.p,_=M.length,b=y.y-3,S=y.y+y.h,x=0;for(let I=0;I<_;I++)x+=M[I][0]*M[(I+1)%_][1]-M[(I+1)%_][0]*M[I][1];let w=x<0?M:[...M].reverse(),R=mr[y.name]||M.some(I=>r.has((I[0]/60|0)*1e3+(I[1]/60|0))),A=R?rc(y.name,M,S):{k:Po,out:[],plain:!0},D=f(A.k.wall);if(d.push(...A.out),A.plain){let I=w.reduce((z,T)=>z+T[0],0)/_,P=w.reduce((z,T)=>z+T[1],0)/_,O=w.map(z=>{let T=Math.hypot(z[0]-I,z[1]-P);return[z[0]+(z[0]-I)/T*.9,z[1]+(z[1]-P)/T*.9]}),F=[.95,.96,.98],W=Dn.triangulateShape(O.map(z=>new Ct(z[0],z[1])),[]);for(let z of W)l(...z.map(T=>[O[T][0],S+.5,O[T][1]]),F);O.forEach((z,T)=>{let B=O[(T+1)%_];c([z[0],S-.15,z[1]],[z[0],S+.5,z[1]],[B[0],S+.5,B[1]],[B[0],S-.15,B[1]],F)})}w.forEach((I,P)=>{let O=w[(P+1)%_],F=Math.hypot(O[0]-I[0],O[1]-I[1]),W=(O[0]-I[0])/F,z=(O[1]-I[1])/F,T=z*.06,B=-W*.06,U=(Z,j,$=0)=>[I[0]+W*Z+T*$,j,I[1]+z*Z+B*$];c(U(0,b),U(0,y.y+1.1),U(F,y.y+1.1),U(F,b),h),c(U(0,y.y+1.1),U(0,S),U(F,S),U(F,y.y+1.1),D);for(let Z=y.y+1.5;Z+1.5<S;Z+=3)for(let j=1.2;j+1.6<F;j+=2.8)for(let $ of[-1,1]){let H=[U(j,Z,$),U(j,Z+1.4,$),U(j+1.7,Z+1.4,$),U(j+1.7,Z,$)];c(...H,u);let X=j+.85,it=I[0]+W*X+T*$*1.3,xt=I[1]+z*X+B*$*1.3,ut=Math.atan2(-z,W);if($>0&&R)for(let[wt,$t,pt,Ht]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])d.push([dt(wt,$t,.14),A.k.trim,Ot(it+W*pt,Z+Ht,xt+z*pt,0,ut)])}if(R&&d.push([dt(.22,S-y.y+.4,.22),A.k.trim,Ot(I[0],(S+y.y)/2,I[1])]),A.k.middle&&F>15){let Z=F/2,j=Math.atan2(-z,W),$=(H,X)=>Ot(I[0]+W*Z+T*H,X,I[1]+z*Z+B*H,0,j);for(let H of[-1,1]){d.push([dt(6.2,S-y.y,.3),A.k.middle,$(H*3,(S+y.y)/2)],[dt(4.4,S-y.y-2.2,.36),"#22384a",$(H*3.4,(S+y.y)/2+.6)]);for(let X of[-1.5,0,1.5])d.push([dt(.16,S-y.y-2.2,.46),A.k.trim,$(H*3.4,(S+y.y)/2+.6).multiply(Ot(X,0,0))])}}if(A.k.porch&&F>14){let Z=F/2,j=Math.atan2(-z,W),$=(H,X,it)=>Ot(I[0]+W*(Z+H)-z*-X,it,I[1]+z*(Z+H)+W*-X,0,j);for(let H of[-1,1]){for(let X of[-5,-1.7,1.7,5])d.push([dt(.34,3.1,.34),A.k.porch,$(X,H*2.2,y.y+1.55)]);d.push([dt(11,.3,2.6),A.k.porch,$(0,H*1.1,y.y+3.2)],[dt(11.4,.22,2.9),"#f3f6fb",$(0,H*1.15,y.y+3.46)],[dt(10.6,.12,.12),A.k.porch,$(0,H*2.2,y.y+1.05)])}}})}let v=new Te;v.setAttribute("position",new Qt(o,3)),v.setAttribute("color",new Qt(a,3)),v.computeVertexNormals();let m=new Xe;if(m.add(new ce(v,Tn(t,e,{side:ge}))),m.children[0].frustumCulled=!1,d.length){let y=new ce(Ge(d),Tn(t,e,{side:ge}));y.frustumCulled=!1,m.add(y)}let g=[];for(let y of s.jumps)for(let M of[-1,1])for(let[_,b]of[[0,"#e8581c"],[-y.up,"#1c62e8"]]){let S=y.x+y.dx*_-y.dz*M*(y.w+1.2),x=y.z+y.dz*_+y.dx*M*(y.w+1.2);g.push([Ae(.035,.035,2,6),b,Ot(S,s.y(S,x)+.8,x)])}if(g.length){let y=new ce(Ge(g),Tn(t,e));y.frustumCulled=!1,m.add(y)}return m}var Ni=.54,vu=3.12,xr=3.55,$e=2.9,Kn=3.72,gr=(s,t,e)=>new V(s,t,e),oc=(s,t,e=14,n=7)=>new po(new nr(s.map(i=>gr(...i)),!1,"catmullrom",.35),e,t,n),Lo=(s,t,e,n=.03)=>{let i=new Ai,r=s/2-n,o=t/2-n;i.moveTo(-r,-o-n),i.lineTo(r,-o-n),i.quadraticCurveTo(r+n,-o-n,r+n,-o),i.lineTo(r+n,o),i.quadraticCurveTo(r+n,o+n,r,o+n),i.lineTo(-r,o+n),i.quadraticCurveTo(-r-n,o+n,-r-n,o),i.lineTo(-r-n,-o),i.quadraticCurveTo(-r-n,-o-n,-r,-o-n);let a=new sr(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-n)/2),a},un="#a3abb0",Rs="#2a2e32",ac="#23272c",gu="#e2b117";function Wy(s,t){let e=s*Ni,n=e/2+.05,i=-vu,r=[];if(r.push([dt(.13,.15,t?.62:.34),Rs,Ot(0,-.02,0)],[Ae(.05,.05,.3,8),un,Ot(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([Ae(.07,.07,.05,10),"#111",Ot(.12,.06,o,0,0,Math.PI/2)]);r.push([oc([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),un]),r.push([oc([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),un]),r.push([dt(e+.1,.05,.05),un,Ot(0,i-.1,.12)],[dt(e+.1,.05,.05),un,Ot(0,i-.1,-.22)],[dt(e+.06,.05,.04),un,Ot(0,i+.62,.32)]);for(let o=0;o<s;o++){let a=(o-(s-1)/2)*Ni;r.push([Lo(Ni-.05,.09,.46),ac,Ot(a,i-.045,-.1,.05)],[Lo(Ni-.05,.56,.08),ac,Ot(a,i+.34,.27,-.16)],[Lo(Ni-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",Ot(a,i+.53,.245,-.16)])}return Ge(r)}var Xy=s=>{let t=s*Ni,e=-vu;return Ge([[dt(.07,1.8,.07),un,Ot(.12,-.9,.1)],[dt(t+.1,.05,.05),un,Ot(0,-1.82,.25)],...[-1,1].map(n=>[dt(.05,1.35,.05),un,Ot(n*(t/2+.05),e+.66,.25)]),[dt(t,.09,.46),ac,Ot(0,e-.04,-.1)],[dt(t,.56,.08),ac,Ot(0,e+.34,.27,-.16)]])};function qy(s){let t=s*Ni,e=t/2-.02,n=[[oc([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),Rs]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*Ni+Ni/2,o=s===2?0:r;n.push([oc([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),Rs],[Ae(.02,.02,s===2?.8:.86,6),Rs,Ot(o,-1,-.6,0,0,Math.PI/2)])}return Ge(n)}function jf(s){let t=[[dt($e*2+.5,.34,.36),un,Ot(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([dt(.16,.5,3.2),Rs,Ot(e*($e-.1),-.45,0)]);return Ge(t)}for(let e of[-1,1]){let n=e*$e;t.push([dt(.1,.16,3),"#7d868c",Ot(n-e*.13,-.52,0)],[dt(.12,.42,.5),un,Ot(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([dt(.08,.12,1.25),"#6b747a",Ot(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([Ae(.215,.215,.07,18),"#17191b",Ot(n,-.24,r,0,0,Math.PI/2)],[Ae(.15,.15,.09,12),"#9aa3a9",Ot(n,-.24,r,0,0,Math.PI/2)])}t.push([dt(.42,.03,3.6),"#868f95",Ot(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([dt(.03,.03,3.6),gu,Ot(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([dt(.03,.95,.03),gu,Ot(n-e*.73,-.45,i)]);t.push([dt(.11,1.75,.11),un,Ot(n-e*.95,0,0)],[dt(.12,.1,.12),gu,Ot(n-e*.3,.86,0)])}return t.push([dt($e*2+.6,.13,.13),un,Ot(0,.88,0)],[Ae(.05,.05,.5,8),Rs,Ot(0,1.1,0)]),Ge(t)}var Yy=Ge([[new bs(.27,.43,1,18,1,!0),un,Ot(0,.5,0)]]),Zy=(()=>{let s=[];for(let t of[-.2,.2])s.push([dt(.035,1,.035),"#79828a",Ot(t,.5,.62)]);for(let t=0;t<4;t++)s.push([dt(.4,.025,.025),"#79828a",Ot(0,(t+.5)/4,.62)]);return s.push([dt(.03,.03,.32),"#79828a",Ot(0,.5,.46)]),Ge(s)})();function Jy(s,t,e,n){let i=new Ai;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new sr(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var xu=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),lc=class{constructor(t,e,n){this.group=new Xe,this.lifts=[];let i=Tn(e,n,{gloss:.35}),r=Tn(e,n,{gloss:.7,side:ge}),o=Tn(e,n,{gloss:2.4,side:ge}),a=[],l=[],c=[],h=[],u=[];this.world=t,this.booths=[],this.lines=[];for(let g of t.info.lifts){let y=g.line;t.base(...y[0])>t.base(...y.at(-1))&&(y=[...y].reverse());let M=gi(y);if(M<60)continue;let _=y[0],b=y.at(-1),S=Math.hypot(b[0]-_[0],b[1]-_[1]),x=(b[0]-_[0])/S,w=(b[1]-_[1])/S,R=Math.atan2(-x,-w),A=!!g.fast,D=A?5:2.4,I=t.info.pylons.map(T=>{let B=(T[0]-_[0])*x+(T[1]-_[1])*w;return Math.abs((T[0]-_[0])*-w+(T[1]-_[1])*x)<9&&B>12&&B<M-12?B:-1}).filter(T=>T>0).sort((T,B)=>T-B);if(I=I.filter((T,B)=>!B||T-I[B-1]>8),I.length<2){let T=Math.round(M/85);I=Array.from({length:T-1},(B,U)=>(U+1)*M/T)}let P=T=>{let B=-1e9;for(let U of[-1,1])for(let Z of[-4,0,4])B=Math.max(B,t.base(T[0]-w*U*$e+x*Z,T[1]+x*U*$e+w*Z));return B},O=[{s:0,y:P(_)+Kn},...I.map(T=>{let B=qe(y,T);return{s:T,y:t.base(...B)+9.6,p:B,tower:!0}}),{s:M,y:P(b)+Kn}],F={...g,line:y,len:M,dx:x,dz:w,yaw:R,pts:O,gap:$e,v:D,fast:A,arc:Math.PI*$e,rate:1,phase:0};F.total=2*(M+F.arc),this.lifts.push(F);for(let T=0;T<60;T++){let B=0;for(let U=5;U<M-5;U+=4)for(let Z of[-1,1]){let j=this.at(F,U,Z),$=t.y(j[0],j[2])+Kn+Math.min(2.2,Math.min(U,M-U)*.06)-j[1];if($<=.01)continue;B++;let H=1;for(;H<O.length-1&&O[H].s<U;)H++;((U-O[H-1].s)/(O[H].s-O[H-1].s)>.5||H===1)&&H<O.length-1?O[H].y+=$*.6:H>1&&(O[H-1].y+=$*.6)}if(!B)break}let W=T=>{if(!A)return D;let B=(T+F.arc/2)%(F.total/2),U=Math.abs(B>F.total/4?B-F.total/2:B)-F.arc/2;return .95+(D-.95)*xu((U-3)/11)};F.T=[0];for(let T=0;T<F.total;T+=.5)F.T.push(F.T.at(-1)+.5/W(T+.25));F.time=F.T.at(-1),F.n=Math.round(F.time/({6:8.5,4:7.5,2:6.2}[g.seats]||7)),F.gapT=F.time/F.n,F.booth=[],O.forEach((T,B)=>{if(T.tower){let U=t.base(...T.p)-1.2;h.push({x:T.p[0],z:T.p[1],y:T.y,g:U,yaw:R}),c.push([String(B),T.p[0]-x*.46,Math.min(T.y-2,U+5.2),T.p[1]-w*.46,R,.62])}}),[[_,O[0].y,1],[b,O.at(-1).y,-1]].forEach(([T,B,U])=>{let Z=B-Kn,j=Ot(T[0],B,T[1],0,R),$=(pt,Ht,...te)=>a.push([pt,Ht,j.clone().multiply(Ot(...te))]),H=-U;if(A){l.push(["shell",j.clone().multiply(Ot(0,-.32,H*3.4))]),$(dt(1.3,Kn+4,1.6),"#b9c0c4",0,-Kn/2-2,H*-.6),$(dt(.8,Kn+4,1.1),"#b9c0c4",0,-Kn/2-2,H*6.6),$(dt(5,.25,14.4),"#50585e",0,-.3,H*3.4);for(let pt of[-1,1]){$(dt(.12,.14,13.4),"#7f888e",pt*$e,.22,H*3.4);for(let Ht=0;Ht<16;Ht++)$(Ae(.16,.16,.1,10),"#16181a",pt*$e,.42,H*(3.4+(Ht-7.5)*.8),0,0,Math.PI/2)}$(Ae(2.7,2.7,.16,36),"#6b7379",0,.1,-H*.2)}else{$(Ae($e,$e,.1,40),"#8b9399",0,0,0),$(new fo($e-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let pt=0;pt<6;pt++)$(dt($e*1.9,.16,.14),"#666f75",0,.1,0,0,pt*Math.PI/6);$(Ae(.34,.34,.7,14),Rs,0,.1,0),$(Ae(.36,.5,Kn+4,18),un,0,-Kn/2-2.1,0),$(dt(.5,.42,5.6),un,0,.72,H*1.9),$(dt(.6,Kn+5,.6),un,0,-Kn/2-1.6,H*4.4);for(let pt of[-1.5,1.5])$(dt(.1,2.5,.1),un,pt,1.9,-H*.13);$(dt(3.1,.1,.1),un,0,.72,-H*.13),$(dt(3.62,.74,.05),"#3a4046",0,2.75,-H*.165),U>0&&($(Lo(1.7,1.25,3,.18),"#2f5d8c",0,1.55,H*1.3),$(dt(1.74,.14,3.04),"#e8ecef",0,1.25,H*1.3))}let X=$e+3.1,it=H*1.5,xt=T[0]-w*X+-x*it,ut=T[1]+x*X-w*it,wt=Math.max(t.base(xt,ut),Z-.6)-B,$t=(pt,Ht,te,J,st,...ct)=>$(pt,Ht,X+te,wt+J,it+st,...ct);this.booths.push([xt,ut]),F.booth.push([xt,ut]),$t(dt(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[pt,Ht]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])$t(dt(.14,1.4,.14),"#4d3826",pt,1.65,Ht);if($t(dt(3.1,.14,3.5),"#3b2c20",0,2.38,0),$t(Lo(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",dt(2.16,1.3,2.56),j.clone().multiply(Ot(X,wt+1.62,it))]),$t(dt(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),$t(dt(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),$t(Ae(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([g.name,T[0]+x*H*(A?-4.36:-.2)*-1*(U>0,1),B+(A?.95:2.75),T[1]+w*H*(A?-4.36:-.2)*-1,U>0?R+Math.PI:R,3.6,1]),U>0){let pt=Math.min(4,Math.max(2,g.seats/2+1)),Ht=-Kn+.1;for(let te=0;te<=pt;te++)for(let J=0;J<5;J++){let st=$e+(te-pt/2)*1.35,ct=3.5+J*2.4,Et=T[0]-w*st-x*ct,_t=T[1]+x*st-w*ct,Zt=t.y(Et,_t)-B;if(!this.blocked(xt,ut,Et,_t)&&($(Ae(.028,.028,1.3,7),"#e8641c",st,Zt+.5,ct),J)){let Xt=T[0]-w*st-x*(ct-2.4),fe=T[1]+x*st-w*(ct-2.4),ue=t.y(Xt,fe)-B,ve=Math.hypot(2.4,Zt-ue);$(dt(.022,.022,ve),"#1c3f8f",st,(Zt+ue)/2+1,ct-1.2,Math.atan2(-(Zt-ue),2.4))}}for(let te=0;te<pt;te++)for(let J=0;J<4;J++){let st=$e+(te+.5-pt/2)*1.35,ct=4.2+J*2+(te*7+J*3)%5*.1;this.lines.push([T[0]-w*st-x*ct,T[1]+x*st-w*ct,R+((te*5+J*3)%7-3)*.07,F])}$(dt(2.6,.05,.16),"#c81e1e",$e,Ht-.02,1.4)}});let z=[];for(let T=0;T<F.total;){let B=this.loop(F,T);z.push([B[0],B[1]+0,B[2]]),T+=T>M&&T<M+F.arc||T>2*M+F.arc?.6:5}u.push(z)}let p=(g,y,M=!0)=>{let _=new ce(g,y);return _.frustumCulled=!1,this.group.add(_),M&&this.solid.push(_),_};this.solid=[],p(Ge(a),i);let f=Jy(15.4,6.5,2.35,.85),d=[],v=[];for(let g of l)if(g[0]==="glass")v.push([g[1],"#1d2a33",g[2]]);else{let y=g[1];d.push([f,"#dfe5e9",y]);for(let M of[-1,1])v.push([dt(.05,.72,12.6),"#101820",y.clone().multiply(Ot(M*3.4,1.12,0))]),d.push([dt(.06,.16,13.2),"#b3261e",y.clone().multiply(Ot(M*3.36,.42,0,0,0,M*-.1))]);for(let M of[-1,1])v.push([dt(4.6,.85,.05),"#101820",y.clone().multiply(Ot(0,1.2,M*7.7))])}p(Ge(d),r),p(Ge(v),o);let m=(g,y,M=!0)=>{let _=new Wi(g,i,y);return _.frustumCulled=!1,_.count=0,this.group.add(_),M&&this.solid.push(_),_};this.towers=h,this.tube=m(Yy,h.length),this.heads=m(jf(!1),24),this.ladders=m(Zy,24),this.headF=m(jf(!0),h.length,!1),this.kinds={};for(let g of[2,4,6])this.kinds[g]={near:m(Wy(g,g===6),14),far:m(Xy(g),320,!1),bar:m(qy(g),14)};this.ribbon=yu(u,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(Is(c,e,n)),this.cx=this.cz=1e9,this.m=new se,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],o=t.pts[i],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,c=qe(t.line,e);return[c[0]-t.dz*n*$e,l,c[1]+t.dx*n*$e]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/$e:(e-2*t.len-t.arc)/$e,r=n?t.line.at(-1):t.line[0],o=(n?t.pts.at(-1):t.pts[0]).y,a=n?1:-1,l=a*$e*Math.cos(i),c=a*$e*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,o,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}bring(t,e,n){let i=Math.min(t.T.length-2,Math.max(0,n/.5)),r=i|0,o=t.T[r]+(t.T[r+1]-t.T[r])*(i-r)-e*t.gapT;t.phase=(o%t.time+t.time)%t.time}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<i&&(i=a,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*Ni}taken(t,e,n){if(this.held&&this.held.has(this.lifts.indexOf(t)+":"+e+":"+n))return!1;let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new sn(0,0,0,"YXZ"),i=new Le,r=gr(0,0,0),o=gr(1,1,1),a=this.m,l=new se,c={2:[0,0],4:[0,0],6:[0,0]},h=this.riders;h&&h.begin();for(let u of this.lifts){let p=this.kinds[u.seats]||this.kinds[4],f=c[u.seats]||c[4];for(let d=0;d<u.n;d++){let v=this.chairU(u,d),m=this.loop(u,v),g=Math.hypot(m[0]-t.x,m[1]-t.y,m[2]-t.z);if(g>1500)continue;let y=e&&e.L===u&&e.i===d,M=y?0:Math.sin(u.phase*1.3+d*2.1)*.018;if(i.setFromEuler(n.set(M,- -m[3],0)),a.compose(r.set(m[0],m[1],m[2]),i,o),g<42&&f[0]<14){p.near.setMatrixAt(f[0],a);let _=v<u.len,b=_?1-xu((v-14)/8)+xu((v-u.len+26)/8):1;p.bar.setMatrixAt(f[0]++,l.copy(a).multiply(Ot(0,-vu+.64,.22,b*1.75)))}else f[1]<320&&p.far.setMatrixAt(f[1]++,a);if(h&&g<420&&v>1.5&&v<u.len-2)for(let _=0;_<u.seats;_++)this.taken(u,d,_)&&!(y&&_===e.k)&&h.add(l.copy(a).multiply(Ot(this.seat(u,d,_),-xr,0)),d*7+_*3+u.seats,g)}}for(let u of[2,4,6]){let p=this.kinds[u];p.near.count=p.bar.count=c[u][0],p.far.count=c[u][1];for(let f of[p.near,p.bar,p.far])f.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let u=0,p=0,f=0;for(let d of this.towers){let v=d.y-.7-d.g,m=Math.hypot(d.x-t.x,d.z-t.z);i.setFromEuler(n.set(0,d.yaw,0)),this.tube.setMatrixAt(f++,a.compose(r.set(d.x,d.g,d.z),i,gr(1,v,1))),m<170&&u<24?(this.ladders.setMatrixAt(u,a),this.heads.setMatrixAt(u++,a.compose(r.set(d.x,d.y,d.z),i,o))):this.headF.setMatrixAt(p++,a.compose(r.set(d.x,d.y,d.z),i,o))}this.tube.count=f,this.heads.count=this.ladders.count=u,this.headF.count=p;for(let d of[this.tube,this.heads,this.ladders,this.headF])d.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let o=r?i.line.at(-1):i.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+n)return[o[0],o[1],.75+n,a];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function yu(s,t,e,n,i=0){let r=[],o=[],a=[],l=[];for(let p of s)for(let f=0;f<p.length;f++){let d=p[Math.max(0,f-1)],v=p[Math.min(p.length-1,f+1)],m=gr(v[0]-d[0],v[1]-d[1],v[2]-d[2]).normalize(),g=r.length/3;for(let y of[-1,1])r.push(...p[f]),o.push(m.x,m.y,m.z),a.push(y);f&&l.push(g-2,g-1,g,g-1,g+1,g)}let c=new Te,h=(p,f)=>new Qt(p,f);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(o,3)),c.setAttribute("aS",h(a,1)),c.setIndex(l);let u=new ce(c,new xe({glslVersion:Re,side:ge,uniforms:{...t,uR:{value:e},uCol:{value:gr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ye} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return u.frustumCulled=!1,u.renderOrder=2,u}function Is(s,t,e,n={}){let i=[...new Set(s.map(b=>b[0]))],r=b=>b.length>3,o=document.createElement("canvas"),a=128,l=[],c=0;for(let b of i)l.push([b,c]),c+=a;let h=Math.ceil(c/2048),u=640;o.width=u*h,o.height=Math.min(2048,c||1);let p=o.getContext("2d"),f={};p.textAlign="center",p.textBaseline="middle";for(let[b,S]of l){let x=Math.floor(S/2048)*u,w=S%2048,R=n[b]||{},A=R.w||(r(b)?u:128);p.fillStyle=R.bg||(r(b)?"#163a5c":"#f4f4f0"),p.fillRect(x,w,A,a),p.strokeStyle=R.fg||(r(b)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(x+7,w+7,A-14,a-14),p.fillStyle=R.fg||(r(b)?"#fff":"#111");let D=b.split("|");D.forEach((I,P)=>{let O=R.f||(r(b)?D.length>1?50:66:84);do p.font=`800 ${O}px system-ui,sans-serif`;while(p.measureText(I).width>A-44&&(O-=3)>14);p.fillText(I,x+A/2,w+a*(P+.5)/D.length*(D.length>1?.84:1)+(D.length>1?a*.08:4))}),f[b]=[x/o.width,w/o.height,A/o.width,a/o.height,A/a]}let d=[],v=[],m=[],g=[];for(let[b,S,x,w,R,A]of s){let[D,I,P,O,F]=f[b],W=A/F,z=Math.cos(R),T=Math.sin(R),B=d.length/3;for(let[U,Z]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])d.push(S+z*U*A,x+Z*W,w-T*U*A),m.push(T,0,z),v.push(D+P*(U+.5),I+O*(.5-Z));g.push(B,B+1,B+2,B,B+2,B+3)}let y=new Ss(o);y.flipY=!1,y.anisotropy=8,y.generateMipmaps=!0,y.minFilter=Fn;let M=new Te;M.setAttribute("position",new Qt(d,3)),M.setAttribute("normal",new Qt(m,3)),M.setAttribute("uv",new Qt(v,2)),M.setIndex(g);let _=new ce(M,new xe({glslVersion:Re,side:ge,uniforms:{...t,tLight:e,tS:{value:y}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return _.frustumCulled=!1,_}var $y="#2a63d8";function Qf(s,t,e){let n=new Xe,i=[],r=[],o={},a=f=>Math.atan2(-f[0],-f[1]);for(let f of s.parks){let[d,v]=f.posts,m=[(d[0]+v[0])/2,(d[1]+v[1])/2],g=a(f.dir),y=Math.max(s.y(...d),s.y(...v))+4.6,M=`${f.name.toUpperCase()}|TERRAIN PARK`;o[M]={bg:"#e0471c",fg:"#fff"};for(let[b,S]of[d,v]){let x=s.y(b,S),w=y-x+.9;i.push([Ae(.16,.19,w,12),"#20262d",Ot(b,x+w/2-.5,S)])}let _=Math.hypot(d[0]-v[0],d[1]-v[1]);for(let b of[-.85,.85])i.push([dt(_,.12,.12),"#20262d",Ot(m[0],y-.6+b,m[1],0,g)]);for(let b of[0,Math.PI])r.push([M,m[0]+Math.sin(g+b)*.07,y-.6,m[1]+Math.cos(g+b)*.07,g+b,7.6]);for(let b of f.lines){let S=b.jumps[0],x=fu[b.size],w=[S.dx,S.dz],R=`${x.name.toUpperCase()}|JUMPS`,A=S.x-S.dx*(S.up+9)-S.dz*(S.w+2.2),D=S.z-S.dz*(S.up+9)+S.dx*(S.w+2.2),I=s.y(A,D);o[R]={bg:x.bg,fg:"#fff"},i.push([Ae(.05,.05,2.6,8),"#20262d",Ot(A,I+1,D)]);for(let P of[0,Math.PI])r.push([R,A+Math.sin(a(w)+P)*.07,I+2.1,D+Math.cos(a(w)+P)*.07,a(w)+P,2.3])}}if(i.length){let f=new ce(Ge(i),Tn(t,e));f.frustumCulled=!1,n.add(f),n.solid=[f],n.add(Is(r,t,e,o))}let l=[],c=[],h=new Me($y),u=(f,d,v)=>{let m=f.x+f.dx*d-f.dz*v,g=f.z+f.dz*d+f.dx*v;return[m,s.y(m,g)+.045,g]},p=(f,d,v,m,g,y,M)=>{for(let _=0;_<y;_++)for(let b=0;b<M;b++){let S=R=>d+(v-d)*R/y,x=R=>m+(g-m)*R/M,w=[u(f,S(_),x(b)),u(f,S(_+1),x(b)),u(f,S(_+1),x(b+1)),u(f,S(_),x(b+1))];for(let R of[0,1,2,0,2,3])l.push(...w[R]),c.push(h.r,h.g,h.b)}};for(let f of s.jumps)if(f.park){p(f,-.38,-.04,-f.w+.1,f.w-.1,1,10);for(let d of[-1,1])p(f,-f.up*.8,-.38,d*(f.w-.1),d*(f.w-.32),8,1)}if(l.length){let f=new Te;f.setAttribute("position",new Qt(l,3)),f.setAttribute("color",new Qt(c,3)),f.computeVertexNormals();let d=new ce(f,Tn(t,e,{side:ge,gloss:0}));d.frustumCulled=!1,n.add(d)}return n}var Di=9.81,tp=78,ep=.86,yr=1/120,_u=.98,np=.5,ip=1.16,zn=(s,t,e)=>Math.min(e,Math.max(t,s)),ds=s=>Math.atan2(Math.sin(s),Math.cos(s)),No=s=>(s=zn(s,0,1),s*s*(3-2*s)),sp=.95,Ky={},vr=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:_u,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let o=this.x+Math.sin(e+n)*r,a=this.z-Math.cos(e+n)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(i=!1)})}if(i)return ds(e+n)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),n=this.w;if(this.away=0,e<3||this.air)return t;let i=Math.atan2(this.vx,-this.vz),r=zn(e*1.7,9,30),o=t*.5,a=c=>{let h=i+c,u=Math.sin(h),p=-Math.cos(h),f=r;return n.eachTree(this.x+u*r/2,this.z+p*r/2,r/2+2,d=>{let v=n.tx[d]-this.x,m=n.tz[d]-this.z,g=v*u+m*p;g>0&&g<f&&Math.abs(v*p-m*u)<1.5&&(f=g)}),f},l=a(o);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let u=a(h)-Math.abs(h-o)*r*.35;u>c&&(c=u,this.away=h)}c<=l?this.away=0:this.away=zn((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return zn(t+this.away,-1,1)}step(t,e=yr){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=Ky);let o=this.down>0?0:zn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&(o=this.help(o)),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=sp,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,o,e):this.ski(t,o,e),this.x=zn(this.x,12,ke-12),this.z=zn(this.z,12,ke-12),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],u=Math.hypot(l,h,c);l/=u,h/=u,c/=u;let p=h*r[2]-c*r[1],f=c*r[0]-l*r[2],d=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let m=this.vx*l+this.vy*h+this.vz*c,g=this.vx*p+this.vy*f+this.vz*d,y=Math.hypot(m,g),M=i.surface(this.x,this.z,0),_=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*_));let b=t.tuck&&!o,S=t.brake&&!o,x=Math.abs(this.edge),w=15*Math.cos(x*1.02)/(b?.62:1),R=0;if(!o){let Ht=y/w*Math.sign(this.edge)*No(x/.25),te=(1.25+.35*_-.5*M)*Di/Math.max(y,2.5),J=this.edge*(this.easy?3.2/(1+(y/11)**2):2.5/(1+(y/7)**2));if(R=zn(Ht+J,-te-.5,te+.5),S&&y>.4){let st=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||ds(this.yaw-st)||1)>0?1:-1),R=zn(ds(st+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=ds(this.yaw+R*n)}let A=Di*r[1],D=this.load,I=-Di*h,P=-Di*f,O=o?.7:b?.2:.52,F=.5*ep*O*y/tp+(this.easy&&!o?Math.max(0,y-(b?17:11))*.045:0),W=(o?.45:.032+.012*(this.fresh||0)+.035*(1-_)+M*.4)*A*D;m+=(I-F*m)*n,g+=(P-F*g)*n,m-=Math.sign(m)*Math.min(Math.abs(m),W*n);let z=(o?.3:S?this.easy?.95:.62:(1.05+.5*_)*(.55+.45*No(x*1.6)+.35*No(1-y/4)))*A*Math.max(.15,D),T=Math.abs(g),B=Math.min(T,z*n);if(g-=Math.sign(g)*B,!o&&!S&&(m+=Math.sign(m)*B*.32*Math.min(1,Math.abs(m)/6)),this.slip=T,this.carve=Math.abs(R)*y/Di,o){let Ht=Math.hypot(m,g),te=Math.max(0,Math.min(Ht,y)-(3.5+1.1*y)*n),J=Ht?te/Ht:0;m*=J,g*=J}if(this.vx=l*m+p*g,this.vy=h*m+f*g,this.vz=c*m+d*g,this.lean+=(zn(Math.atan2(R*y,Di),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let Ht=Math.exp(-7*n);this.vx*=Ht,this.vy*=Ht,this.vz*=Ht}this.skating=!!b&&y<4.2&&I<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let U=this.y,Z=U+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let j=i.y(this.x,this.z),$=(j-U)/n,H=t.jump&&!o;this.crouch=zn(this.crouch+(H?n*3.2:-n*7),0,1);let X=0;this.wasJump&&!H&&!o&&(X=1.7+2.5*this.jumpLoad),H&&(this.jumpLoad=this.crouch),this.wasJump=H;let it=!o&&this.speed>4&&this.lastG-$>1.6&&this.lastG>this.vy-1,xt=this.lastG;this.lastG=it?0:$;let ut=(o?.3:this.rise>0?.56+(_u-.56)*No(1-this.rise/sp):b?.68:_u)-(H?.28*this.crouch:0),wt=this.legV,$t=zn(95*(ut-this.leg)+15*($-wt)+Di,0,62);wt+=($t-Di)*n;let pt=Z+wt*n-j;this.load+=($t/Di-this.load)*.2,pt<np&&!o&&(wt=Math.max(wt,$),pt=np),o&&(pt=zn(pt,.25,.45),wt=$),this.leg=pt,this.legV=wt,this.y=j,!o&&(it||X||this.rise<=0&&pt>ip||$t<=0&&pt>ut+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=X||it?Math.max(this.vy,it?xt:$*.92)+(X||(H?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(wt,this.vy+3)),this.y=j+.02,this.jumped=!!X||it&&!!H,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(pt,ip),(X||it&&H)&&this.emit("pop"))}fly(t,e,n){let i=.5*ep*(t.tuck?.3:.55)*this.speed/tp;if(this.vx-=this.vx*i*n,this.vy-=(Di+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let o=this.jumped?1:No((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let a=zn(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,n*(a?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=ds(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(ds(this.yaw-i)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(ds(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let u=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),f=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",n);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",n);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!a&&r>2&&(this.yaw=i),a&&r>1&&(this.yaw=ds(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:u,flips:p,back:f,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let d=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];d<0&&(this.vx-=d*e[0],this.vy-=d*e[1],this.vz-=d*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;{let n=e.postHit(this.x,this.z),i=n||e.liftHit&&e.liftHit(this.x,this.z);if(i&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=i,c=l?(this.x-r)/l:1,h=l?(this.z-o)/l:0,u=-(this.vx*c+this.vz*h);this.x=r+c*(a+.02),this.z=o+h*(a+.02),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>3.5&&!t&&this.crash(n?"Hit the park sign":"Hit a lift tower",u)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],o=this.z-e.tz[n],a=.32+i*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?o/l:0,u=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(a+.24),this.z=e.tz[n]+h*(a+.24),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",u)});for(let n of e.housesNear(this.x,this.z)){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!Ps(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-i[0],a=this.z-i[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function Ps(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var rp="out vec4 o; in vec2 vUv;",jy="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",Ls=(s,t,e,n,i,r={})=>{let o=new Hi(s,t,e,n,i);return Object.assign(o,{magFilter:Qe,minFilter:Qe,wrapS:Xn,wrapT:Xn},r),o.needsUpdate=!0,o},Do=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),cc=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let o={generateMipmaps:!0,minFilter:Fn,anisotropy:8},a={magFilter:ze,minFilter:ze},l=Ls(e.height,Be,Be,cr,In,a),c=Ls(Do(e.mask),Be,Be,rn,tn,o),h=Ls(Do(e.light),Be,Be,rn,tn,o),u=e.photo,p=Ls(Do(u.data),u.w,u.w,rn,tn,o),f=Ls(e.rand,256,256,rn,tn,a);this.quadCam=new cs(-1,1,1,-1,0,1),this.quad=new ce(new fi(2,2)),this.quad.frustumCulled=!1,this.qs=new is,this.qs.add(this.quad);let d=(_,b)=>new gn(_,_,{type:$n,format:rn,depthBuffer:!1,generateMipmaps:!!b,minFilter:b?Fn:Qe,magFilter:Qe,anisotropy:b?8:1}),v=d(Be,!0);this.pass(new xe({glslVersion:Re,uniforms:{tH:{value:l}},vertexShader:jy,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${rp}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Be-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let m=new pi,g=[null,...e.jumps],y=_=>new xn(new Float32Array(g.flatMap(b=>b?_(b):[0,0,0,0])),4);m.setAttribute("position",new Qt([0,0,0,1,0,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aJA",y(_=>[_.x,_.z,_.dx,_.dz])),m.setAttribute("aJB",y(_=>[_.h,_.up,_.flat,_.w])),m.instanceCount=g.length,this.plain=this.quad.geometry,this.patches=m,this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([_,b,S])=>({rt:d(_,!0),n:_,size:b,step:S,c:new Ct(-1e6,0)})),this.dm=new xe({glslVersion:Re,uniforms:{tMask:{value:c},tRand:{value:f},uC:{value:new Ct},uS:{value:1},uE:{value:.1}},side:ge,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${Jf} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${rp} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let M=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:Ls(Do(e.paved.data),e.paved.w,e.paved.w,rn,tn,o)},tLane:{value:Ls(Do(e.lane.data),Be,Be,rn,tn,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new V},uD1:{value:new V}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let u=c*i+h;n.push(u,u+i,u+1,u+1,u+i,u+i+1)}let o=new pi;o.setAttribute("position",new Qt(e,3)),o.setIndex(n),this.inst=new xn(new Float32Array(3*600),3).setUsage(mi),o.setAttribute("aNode",this.inst);let a=new xe({glslVersion:Re,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Be-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ye}${Li} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/${ke}.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new ce(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Be>>4,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Be;r++)for(let o=0;o<Be;o++){let a=(r>>4)*e+(o>>4),l=t[r*Be+o];l<n[a]&&(n[a]=l),l>i[a]&&(i[a]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let c=0;c<o;c++)for(let h=0;h<o;h++){let u=2*c*e+2*h;a[c*o+h]=Math.min(r.lo[u],r.lo[u+1],r.lo[u+e],r.lo[u+e+1]),l[c*o+h]=Math.max(r.hi[u],r.hi[u+1],r.hi[u+e],r.hi[u+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,n){this.levels.forEach((h,u)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let p=h.size/h.n*8;h.c.set(Math.round(e.x/p)*p,Math.round(e.z/p)*p),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.quad.geometry=this.patches,this.pass(this.dm,h.rt),this.quad.geometry=this.plain,this.uniforms["uD"+u].value.set(h.c.x,h.c.y,h.size)});let i=0,r=this.inst.array,o=new Un,a=(h,u,p)=>{let f=32<<h,d=this.pyr[h],v=p*d.n+u,m=u*f,g=p*f,y=d.lo[v]-4,M=d.hi[v]+4;if(o.min.set(m,y,g),o.max.set(m+f,M,g+f),!n.intersectsBox(o))return;let _=Math.hypot(Math.max(m-t.x,0,t.x-m-f),Math.max(y-t.y,0,t.y-M),Math.max(g-t.z,0,t.z-g-f));if(h&&_<f*1.7){for(let b=0;b<4;b++)a(h-1,2*u+(b&1),2*p+(b>>1));return}i<600&&(r[i*3]=m,r[i*3+1]=g,r[i*3+2]=f,i++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let u=0;u<c;u++)a(l,u,h);this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),o=new Float32Array(i*i*3),a=[],l=(u,p)=>n[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,u))];for(let u=0;u<i;u++)for(let p=0;p<i;p++){let f=(u*i+p)*3,d=2*p,v=2*u;r[f]=t.x+(d+.5)*t.cell,r[f+1]=l(d,v),r[f+2]=t.z+(v+.5)*t.cell;let m=(l(d+1,v)-l(d-1,v))/80,g=(l(d,v+1)-l(d,v-1))/80,y=Math.hypot(m,1,g);o[f]=-m/y,o[f+1]=1/y,o[f+2]=-g/y}for(let u=0;u<i-1;u++)for(let p=0;p<i-1;p++){let f=u*i+p,d=r[f*3],v=r[f*3+2];d>90&&d<ke-170&&v>90&&v<ke-170||a.push(f,f+i,f+1,f+1,f+i,f+i+1)}let c=new Te;c.setAttribute("position",new Je(r,3)),c.setAttribute("normal",new Je(o,3)),c.setIndex(a);let h=new ce(c,new xe({glslVersion:Re,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${ke-8}.&&vP.z>8.&&vP.z<${ke-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function op(s){let t=new ce(new uo(1,48,24),new xe({glslVersion:Re,side:vn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${Ye} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function Qy(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,o=(u,p)=>{n.strokeStyle=p?"#6d6660":"#3a2c22",n.lineCap="round";for(let d=1022;d>24;d-=8)n.lineWidth=2+11*(d/1024),n.beginPath(),n.moveTo(u,d),n.lineTo(u,d-9),n.stroke();let f=p?34:74;for(let d=0;d<f;d++){let v=d/f,m=14+v*(1024*(p?.8:.93)),g=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let y=0;y<(p?2:7);y++){let M=y%2?1:-1,_=g*(y<2?1:.35+.6*r()),b=_*(p?.1:.34+.2*r()),S=m+(r()-.5)*12;if(p){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(u,S),n.quadraticCurveTo(u+M*_*.5,S-4,u+M*_,S+b),n.stroke();continue}let x=Math.max(3,_/3.2|0);for(let w=0;w<=x;w++){let R=w/x,A=u+M*_*R,D=S+b*R*R,I=11*(1-R*.55)+3,P=18+30*r()*(.5+R*.5);n.strokeStyle=`rgb(${P*.72|0},${P*1.22|0},${P*.88|0})`,n.lineWidth=1.9;for(let O=0;O<3;O++)n.beginPath(),n.moveTo(A,D),n.lineTo(A+M*I*(.3+.5*r()),D+I*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let w=1;w<=x;w++){let R=w/x;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(u+M*_*R,S+b*R*R-2,3.4+2.6*r(),1.8+1.7*r(),M*.35*R,0,7),n.fill())}}}};o(128,!1),o(384,!0);let a=n.getImageData(0,0,512,1024),l=a.data,c=new Uint8Array(l);for(let u=0;u<l.length;u+=4)if(!c[u+3]){let p=u/4%512;l[u]=p<256?38:110,l[u+1]=p<256?56:104,l[u+2]=p<256?48:98,l[u+3]=0}let h=new Hi(new Uint8Array(l.buffer),512,1024,rn,tn);return h.generateMipmaps=!0,h.minFilter=Fn,h.magFilter=Qe,h.anisotropy=4,h.needsUpdate=!0,h}var ap=s=>`${Ye}${s?Li:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,hc=class{constructor(t,e,n,i){this.w=t,this.group=new Xe,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:Qy()},uNear:{value:this.near},tLight:n},o=t.info.trees,a=this.ty=new Float32Array(o);for(let S=0;S<o;S++)a[S]=t.base(t.tx[S],t.tz[S])-.25;let l=new Te;l.setAttribute("position",new Qt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new xe({glslVersion:Re,side:ge,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${ke}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:ap(!1)}),h=256,u=ke/h,p=Array.from({length:u*u},()=>[]);for(let S=0;S<o;S++)p[Math.min(u-1,t.tz[S]/h|0)*u+Math.min(u-1,t.tx[S]/h|0)].push(S);if(this.thin=!i&&o>3e5,this.thin)for(let S of p)S.sort((x,w)=>(Math.imul(x,2654435761)>>>0)-(Math.imul(w,2654435761)>>>0));for(let S of p){if(!S.length)continue;let x=new Float32Array(S.length*4),w=new Float32Array(S.length),R=new Un;S.forEach((I,P)=>{x.set([t.tx[I],a[I],t.tz[I],t.th[I]],P*4),w[P]=t.tdead[I],R.expandByPoint(new V(t.tx[I],a[I],t.tz[I])),R.expandByPoint(new V(t.tx[I],a[I]+t.th[I],t.tz[I]))});let A=new pi;A.index=l.index,A.setAttribute("position",l.attributes.position),A.setAttribute("aT",new xn(x,4)),A.setAttribute("aK",new xn(w,1)),A.instanceCount=S.length,A.boundingSphere=R.getBoundingSphere(new qn),A.boundingSphere.radius+=6;let D=new ce(A,c);this.group.add(D),(this.cards||=[]).push(D)}let f=[],d=[],v=[],m=[],g=(S,x,w)=>(f.push(...S),d.push(...x),v.push(...w),f.length/3-1);for(let S=0;S<4;S++){let x=S*Math.PI/4,w=Math.cos(x),R=Math.sin(x),A=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([D,I])=>g([D*w,I,D*R],[(D*.98+.5)*.5,1-I],[D*w*1.8,.5,D*R*1.8]));m.push(A[0],A[1],A[2],A[0],A[2],A[3])}let y=9,M=()=>(y=y*16807%2147483647)/2147483647;for(let S=0;S<64;S++){let x=Math.pow((S+.5)/64,.8),w=S*2.39996,R=.93-.84*x,A=(.06+.44*Math.pow(x,.75))*(.8+.4*M()),D=A*.38,I=.075+.1*x,P=Math.cos(w),O=Math.sin(w),F=.3+.6*M(),W=(B,U,Z)=>[P*B-O*U,R-Z,O*B+P*U],z=[P*.7,.75,O*.7],T=[g(W(0,-I*.4,0),[.25,F-.05],z),g(W(0,I*.4,0),[.25,F+.05],z),g(W(A*.6,I*.6,D*.4),[.25+.13,F+.05],z),g(W(A*.6,-I*.6,D*.4),[.25+.13,F-.05],z),g(W(A,I*.35,D),[.25+.205,F+.05],z),g(W(A,-I*.35,D),[.25+.205,F-.05],z)];m.push(T[0],T[1],T[2],T[0],T[2],T[3],T[3],T[2],T[4],T[3],T[4],T[5])}for(let S=0;S<=6;S++){let x=S/6*Math.PI*2,w=Math.cos(x),R=Math.sin(x);if(g([w*.035,-.03,R*.035],[.25,.97],[w,.1,R]),g([w*.012,.7,R*.012],[.25,.97],[w,.1,R]),S){let A=f.length/3-4;m.push(A,A+1,A+3,A,A+3,A+2)}}let _=new pi;_.setAttribute("position",new Qt(f,3)),_.setAttribute("uv",new Qt(d,2)),_.setAttribute("normal",new Qt(v,3)),_.setIndex(m),this.a=new xn(new Float32Array(this.max*4),4).setUsage(mi),this.k=new xn(new Float32Array(this.max),1).setUsage(mi),_.setAttribute("aT",this.a),_.setAttribute("aK",this.k),_.instanceCount=0;let b=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${ke}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new ce(_,new xe({glslVersion:Re,side:ge,uniforms:r,vertexShader:b+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:ap(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new ce(_,new xe({glslVersion:Re,side:ge,uniforms:{...r,uTime:e.uTime},vertexShader:b+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count;o.instanceCount=Math.hypot(a.center.x-t.x,a.center.z-t.z)>1500?l>>1:l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<n*n&&i.push([o,r])}),i.length>this.max?(i.sort((r,o)=>r[0]-o[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};var Mu=(s,t)=>(s>>4)*1024+(t>>4);function cp(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(d,v)=>d>6&&v>6&&d<ke-6&&v<ke-6,i=(d,v,m,g)=>m.some(y=>y.some((M,_)=>_&&t1(d,v,y[_-1],M)<g*g)),r=t.lifts.map(d=>d.line),o=t.buildings.map(d=>[...d.p,d.p[0]]),a=(d,v,m)=>{let g={a:d,b:v,kind:m},y=Math.ceil(Math.hypot(v[0]-d[0],v[1]-d[1])/6);for(let M=0;M<=y;M++){let _=Mu(d[0]+(v[0]-d[0])*M/y,d[1]+(v[1]-d[1])*M/y),b=e.grid.get(_);b||e.grid.set(_,b=[]),b.includes(g)||b.push(g)}return g},l=(d,v)=>{let m=[];for(let g=1;g<d.length;g++){let y=d[g-1],M=d[g],_=Math.max(1,Math.round(Math.hypot(M[0]-y[0],M[1]-y[1])/v));for(let b=g>1?1:0;b<=_;b++)m.push([y[0]+(M[0]-y[0])*b/_,y[1]+(M[1]-y[1])*b/_])}return m},c=(d,v)=>t.runs.some(m=>m.line.some((g,y)=>{if(!y)return!1;let M=m.line[y-1],_=g[0]-M[0],b=g[1]-M[1],S=v[0]-d[0],x=v[1]-d[1],w=_*x-b*S;if(!w)return!1;let R=((d[0]-M[0])*x-(d[1]-M[1])*S)/w,A=((d[0]-M[0])*b-(d[1]-M[1])*_)/w;return R>=0&&R<=1&&A>-.35&&A<1.35})),h=(d,v,m)=>{let g=null,y=0;for(let[M,_]of l(d,8)){if(g&&Math.hypot(M-g[0],_-g[2])<.05)continue;let b=Math.hypot(...s.slope(M,_,3));if(!n(M,_)||b>1.35||i(M,_,o,5)||i(M,_,r,7)||v&&i(M,_,t.roads,12)){g=null;continue}let x=s.y(M,_),w=[M,x,_];if(e.poles.push(w),g&&!c([g[0],g[2]],[M,_])&&(e.spans.push([g,w]),a([g[0],g[2]],[M,_],"rope"),e.m+=Math.hypot(M-g[0],_-g[2]),v&&++y%8===4)){let R=M-g[0],A=_-g[2],D=Math.hypot(R,A),I=(M+g[0])/2,P=(_+g[2])/2,O=-A/D,F=R/D;m(I+O*3,P+F*3)||(O=-O,F=-F),e.signs.push([I,(x+g[1])/2,P,Math.atan2(O,F)])}g=w}},u=t.boundary,p=[...u,u[0]],f=(d,v)=>{let m=!1;for(let g=0,y=u.length-1;g<u.length;y=g++)u[g][1]>v!=u[y][1]>v&&d<(u[y][0]-u[g][0])*(v-u[g][1])/(u[y][1]-u[g][1])+u[g][0]&&(m=!m);return m};e.inside=f,h(p,!0,f);for(let d of t.ropes)h(d,!1);for(let d of t.gates)e.gates.push(d.map(([v,m])=>[v,s.y(v,m),m]));for(let d of t.fences){let v=null;for(let[m,g]of l(d,2.4)){if(!n(m,g)){v=null;continue}let y=[m,s.y(m,g),g];e.posts.push(y),v&&!c([v[0],v[2]],[m,g])&&(e.rails.push([v,y]),a([v[0],v[2]],[m,g],"fence")),v=y}}return e.cross=(d,v,m,g)=>{for(let y of new Set([Mu(d,v),Mu(m,g)]))for(let M of e.grid.get(y)||[]){let{a:_,b}=M,S=m-d,x=g-v,w=b[0]-_[0],R=b[1]-_[1],A=S*R-x*w;if(Math.abs(A)<1e-9)continue;let D=((_[0]-d)*R-(_[1]-v)*w)/A,I=((_[0]-d)*x-(_[1]-v)*S)/A;if(D>=0&&D<=1&&I>=0&&I<=1){let P=Math.hypot(w,R),O=-R/P,F=w/P;return O*S+F*x>0&&(O=-O,F=-F),{kind:M.kind,nx:O,nz:F}}}return null},e}function t1(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var lp=1.12;function hp(s,t,e){let n=s.ropes,i=new Xe,r=Tn(t,e),o=(b,S)=>{let x=new Wi(b,r,Math.max(1,S.length));return x.count=S.length,S.forEach((w,R)=>x.setMatrixAt(R,w)),x.frustumCulled=!1,i.add(x),x},a=Ge([[Ae(.017,.021,2.1,6),"#c9a767",Ot(0,.55,0)],[Ae(.024,.024,.22,6),"#e4561b",Ot(0,1.5,0)],...[.2,.6,1].map(b=>[Ae(.024,.024,.02,6),"#8f7340",Ot(0,b,0)])]),l=o(a,n.poles.map((b,S)=>Ot(b[0],b[1],b[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(b,S,x,w,R=5)=>Array.from({length:R+1},(A,D)=>{let I=D/R;return[b[0]+(S[0]-b[0])*I,b[1]+(S[1]-b[1])*I+x-4*I*(1-I)*w,b[2]+(S[2]-b[2])*I]});i.add(yu(n.spans.map(([b,S],x)=>c(b,S,lp,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],u=[];n.spans.forEach(([b,S],x)=>{let w=Math.max(2,Math.round(Math.hypot(b[0]-S[0],b[2]-S[2])/1.6)),R=.16+x*7%5*.025,A=Math.hypot(S[0]-b[0],S[2]-b[2])||1,D=(S[0]-b[0])/A*.05,I=(S[2]-b[2])/A*.05;for(let P=0;P<w;P++){let O=(P+.5)/w,F=b[0]+(S[0]-b[0])*O,W=b[1]+(S[1]-b[1])*O+lp-4*O*(1-O)*R,z=b[2]+(S[2]-b[2])*O,T=.26+P*3%4*.03;for(let[B,U]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(F+D*B,W-T*U,z+I*B),u.push(U,x*3.7+P*1.3)}});let p=new Te;p.setAttribute("position",new Qt(h,3)),p.setAttribute("uv",new Qt(u,2));let f=new ce(p,new xe({glslVersion:Re,side:ge,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ye} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));f.frustumCulled=!1,i.add(f);let d=n.signs.map(([b,S,x,w])=>["SKI AREA|BOUNDARY",b+Math.sin(w)*.05,S+1.02,x+Math.cos(w)*.05,w,1.5]),v=[];for(let[b,S]of n.gates){let x=[(b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2],w=Math.hypot(S[0]-b[0],S[2]-b[2]),R=Math.atan2(-(S[2]-b[2]),S[0]-b[0]);for(let A of[b,S])v.push([Ae(.07,.07,3.4,10),"#5b4630",Ot(A[0],A[1]+1.3,A[2])]);v.push([dt(w+.3,.12,.1),"#5b4630",Ot(x[0],x[1]+2.95,x[2],0,R)]);for(let A of[0,Math.PI])d.push(["OPEN|ACCESS GATE",x[0]+Math.sin(R+A)*.08,x[1]+2.55,x[2]+Math.cos(R+A)*.08,R+A,Math.min(2.6,w*.8)])}if(v.length){let b=new ce(Ge(v),r);b.frustumCulled=!1,i.add(b),i.solid2=b}d.length&&i.add(Is(d,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let m=Ge([[dt(.11,1.7,.11),"#6d5a45",Ot(0,.45,0)]]),g=o(m,n.posts.map((b,S)=>Ot(b[0],b[1],b[2],0,S*.3,Math.sin(S*5.1)*.03))),y=Ge([.42,.8,1.16].map(b=>[dt(1,.14,.035),"#8a7459",Ot(0,b,0)])),M=n.rails.map(([b,S])=>{let x=new V(S[0]-b[0],S[1]-b[1],S[2]-b[2]),w=x.length(),R=Math.atan2(-x.z,x.x);return Ot((b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2,0,R,Math.asin(x.y/w)).scale(new V(w+.1,1,1))}),_=o(y,M);return i.solid=[l,g,_,...i.solid2?[i.solid2]:[]],i}var e1=Math.PI*2,bu=(s,t,e)=>Math.min(e,Math.max(t,s)),Pn=(s,t,e)=>s+(t-s)*e,Uo=s=>(s=bu(s,0,1),s*s*(3-2*s)),n1=.105,i1=-.17,up=1.7,dp=3.7,s1=s=>.72+.3*Math.abs(s),wu=(s,t=0)=>Math.max(Math.abs(s)/s1(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),Su=(s,t)=>{let e=t>0?n1:i1;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function fp(s,t,e=0){let n=Math.abs(wu(t,e)),i=Uo((Math.abs(t)-2)/1.4),r=Pn(.61,.37,i),o=n?r*Math.abs(t)/n/2:0,a=bu(o/.3,0,1),l=.3*a*(1-i*.75),c=-Pn(.56,.74,i)*a;if(s-=Math.floor(s),s<r){let M=s/r,_=M<.16?l*(1-Uo(M/.16)):M>.55?c*Uo((M-.55)/.45)**1.3:0;return[...Su(Pn(-o,o,M),_),_]}let h=(s-r)/(1-r),u=Su(o,c),p=Su(-o,l),f=n?(1-r)/n*Math.abs(t):0,d=2*h**3-3*h*h+1,v=h**3-2*h*h+h,m=-2*h**3+3*h*h,g=h**3-h*h,y=Pn(.055+.035*a,.23,i)*Math.sin(Math.PI*h**Pn(.8,.62,i));return[d*u[0]+m*p[0]+y,d*u[1]+m*p[1]+(v+g)*f*.8,h<.72?Pn(c,l,Uo(h/.72))-i*.45*Math.sin(Math.PI*bu(h/.7,0,1)):l]}function pp(s,t,e=0){let n=Uo((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(e1*o*(s-a));return{run:n,drop:Pn(.018*i,.072,n),bob:Pn(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-Pn(.03,.012,n)*i*r(1,.3),yaw:-Pn(.13,.16,n)*i*r(1,.02),tilt:-Pn(.05,.06,n)*i*r(1,.3),chest:Pn(.15,.24,n)*i*r(1,.04),pitch:-Pn(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(o=>o*Pn(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(o=>Pn(.3+.26*i*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),n))}}var An=(s=0,t=0,e=0)=>new V(s,t,e),_r=An(),pn=1/120;var mp=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],Ns=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],gp=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&An(...s)),o1=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],a1=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],l1=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],uc=class{constructor(t,e,n,i,r=1,o=null,a=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(f=>f.clone()),this.q=this.p.map(f=>f.clone());let l=An(e.vx,e.vy,e.vz),c=l.length(),h=An(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let u=h.multiplyScalar(-Math.min(3,.8+n*.1+c*.05)).add(An((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((f,d)=>{let v=An().crossVectors(u,_r.copy(f).sub(p)).add(l);d>4&&d<9&&v.add(An(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[d].addScaledVector(v,-pn)}),this.off=n>8||c>13,this.skis=[0,1].map(f=>{let d=o[f],v=An(0,.02,-.8).applyMatrix4(d),m=An(0,.02,.9).applyMatrix4(d),g=An(0,1,0).transformDirection(d),y=()=>(a()-.5)*2,M=l.clone().multiplyScalar(.75+a()*.35).add(An(y()*.4,.3+a()*.5,y()*.4)),_=An(y()*.7,y()*.7,y()*.7);return{p:[v,m],q:[v,m].map((b,S)=>b.clone().addScaledVector(M.clone().addScaledVector(_,S?1:-1),-pn)),up:g,len:v.distanceTo(m),at:this.off?.03+f*.16+a()*.12:1e9}}),this.tips=[0,1].map(f=>{let d=this.p[7+f].clone().add(An(0,-.7,.6));return{p:d,q:d.clone().addScaledVector(l,-pn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+n-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,u=l*o[0]+c*o[1]+h*o[2];l-=u*o[0],c-=u*o[1],h-=u*o[2];let p=Math.hypot(l,c,h),f=p?Math.min(1,i*Math.max(a,9.8*pn*pn)*1.3/p):0;return e.x+=l*f+o[0]*u*.85,e.y+=c*f+o[1]*u*.85,e.z+=h*f+o[2]*u*.85,!0}stick(t,e,n,i,r=1,o=1){let a=_r.subVectors(e,t),l=a.length()||1e-6,c=(l-n)/l*i,h=r+o;t.addScaledVector(a,c*r/h),e.addScaledVector(a,-c*o/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=pn;)this.acc-=pn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=pn;let o=9.81*pn*pn,a=0,l=An(),c=An();t.forEach((d,v)=>{a+=Ns[v],l.addScaledVector(d,Ns[v]),c.addScaledVector(_r.subVectors(d,e[v]),Ns[v])}),l.divideScalar(a),c.divideScalar(a);let h=(n.vx*pn-c.x)*10*pn+(n.x-l.x)*30*pn*pn,u=(n.vz*pn-c.z)*10*pn+(n.z-l.z)*30*pn*pn,p=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((d,v)=>{let m=e[v],g=d.x,y=d.y,M=d.z,_=g-m.x,b=y-m.y,S=M-m.z;d.x+=c.x+(_-c.x)*(.997-p)+h,d.y+=c.y+(b-c.y)*(.997-p)-o,d.z+=c.z+(S-c.z)*(.997-p)+u,m.set(g,y,M)});let f=[];i.eachTree(l.x,l.z,2.2,d=>{f.push([i.tx[d],i.tz[d],.16+i.th[d]*.012])});for(let d=0;d<7;d++){if(d<6)for(let[m,g,y]of f){let M=l.x-m,_=l.z-g,b=Math.hypot(M,_)||1;t.forEach((S,x)=>{let w=S.x-m,R=S.z-g,A=Math.hypot(w,R),D=y+mp[x];A<D&&(S.x+=M/b*(D-A),S.z+=_/b*(D-A))})}for(let[m,g,y]of o1)this.stick(t[m],t[g],gp[m].distanceTo(gp[g])*r,y,1/Ns[m],1/Ns[g]);for(let[m,g,y]of a1)this.stick(t[m],t[g],y*r,1,1/Ns[m],1/Ns[g]);for(let[m,g,y]of l1)t[m].distanceTo(t[g])<y*r&&this.stick(t[m],t[g],y*r,.5);let v=this.front(9,10);for(let[m,g,y,M]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let _=_r.copy(t[g]).sub(t[m]).dot(v)-t[y].clone().sub(t[m]).dot(v)*.5;if(_*M<.015){let b=(.015*M-_)*.4;t[g].addScaledVector(v,b),t[m].addScaledVector(v,-b*.3),t[y].addScaledVector(v,-b*.3)}}t.forEach((m,g)=>this.ground(m,e[g],mp[g]*r,d?0:g>6&&g<9?.5:.75))}for(let d of this.skis)if(!(this.t<d.at)){d.p.forEach((v,m)=>{let g=d.q[m],y=v.x,M=v.y,_=v.z;v.x+=(y-g.x)*.998,v.y+=(M-g.y)*.998-o,v.z+=(_-g.z)*.998,g.set(y,M,_)});for(let v=0;v<3;v++){this.stick(d.p[0],d.p[1],d.len,1);let m=0;if(d.p.forEach((g,y)=>{m+=this.ground(g,d.q[y],.015,v?0:.7)}),m&&!v){let g=i.normal(d.p[0].x,d.p[0].z,.5);d.up.lerp(_r.set(...g),.05*m).normalize()}}}this.tips.forEach((d,v)=>{let m=d.p.x,g=d.p.y,y=d.p.z;d.p.x+=(m-d.q.x)*.996,d.p.y+=(g-d.q.y)*.996-o,d.p.z+=(y-d.q.z)*.996,d.q.set(m,g,y);for(let M=0;M<2;M++)this.stick(t[7+v],d.p,1*r,1,.1,1),this.ground(d.p,d.q,.01,M?0:.3)})}front(t,e){let n=_r.subVectors(this.p[e],this.p[t]).clone();return An().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var Vt=(s=0,t=0,e=0)=>new V(s,t,e),xi=(s,t,e)=>Math.min(e,Math.max(t,s)),ln=(s,t,e)=>{let n=xi(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},br=Math.hypot,En=(s,t,e,n,i,r,o)=>{let a=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=xi(((s-n[0])*a+(t-n[1])*l+(e-n[2])*c)/(a*a+l*l+c*c),0,1);return br(s-n[0]-a*h,t-n[1]-l*h,e-n[2]-c*h)-r-(o-r)*h},Bn=(s,t,e,n,i)=>(br((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),Fo=(s,t,e,n,i,r)=>{let o=Math.abs(s-n[0])-i[0]+r,a=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return br(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function dc(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,o,a]=i,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=[],u=[],p=[],f=(v,m,g)=>v+r*(m+o*g);for(let v=0;v<a;v++)for(let m=0;m<o;m++)for(let g=0;g<r;g++)l[f(g,m,v)]=s(t[0]+g*n,t[1]+m*n,t[2]+v*n);for(let v=0;v<a-1;v++)for(let m=0;m<o-1;m++)for(let g=0;g<r-1;g++){let y=0,M=0,_=0,b=0,S=0,x=f(g,m,v);for(let P=0;P<8;P++)l[f(g+(P&1),m+(P>>1&1),v+(P>>2))]<0&&(y|=1<<P);if(!y||y===255)continue;for(let P=0;P<8;P++)for(let O=1;O<8;O<<=1){let F=P|O;if(F===P||!((y>>P^y>>F)&1))continue;let W=l[f(g+(P&1),m+(P>>1&1),v+(P>>2))],z=l[f(g+(F&1),m+(F>>1&1),v+(F>>2))],T=W/(W-z);M+=(P&1)+(O===1?T:0),_+=(P>>1&1)+(O===2?T:0),b+=(P>>2)+(O===4?T:0),S++}M=t[0]+(g+M/S)*n,_=t[1]+(m+_/S)*n,b=t[2]+(v+b/S)*n;let w=n*.7,R=s(M+w,_,b)-s(M-w,_,b),A=s(M,_+w,b)-s(M,_-w,b),D=s(M,_,b+w)-s(M,_,b-w),I=br(R,A,D)||1;c[x]=h.length/3,h.push(M,_,b),u.push(R/I,A/I,D/I)}let d=[1,r,r*o];for(let v=1;v<a-1;v++)for(let m=1;m<o-1;m++)for(let g=1;g<r-1;g++){let y=f(g,m,v);for(let M=0;M<3;M++){let _=l[y]<0,b=l[y+d[M]]<0;if(_===b)continue;let S=d[(M+1)%3],x=d[(M+2)%3],w=[c[y],c[y-S],c[y-S-x],c[y-x]];w.some(R=>R<0)||(_?p.push(w[0],w[1],w[2],w[0],w[2],w[3]):p.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:u,I:p}}var Ds=.095,c1=.41,h1=.4063,Sr=.29,Oo=.265,jn=[.5,-.866,0],vi=[.185,1.43,0],ii=[vi[0]+Sr*jn[0],vi[1]+Sr*jn[1],0],Tu=[ii[0]+Oo*jn[0],ii[1]+Oo*jn[1],0],zo=[0,.115,.03],re={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},Au=17,Nn=(s,t)=>[s[0]*t,s[1],s[2]],Ln={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function u1(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),o=Bn(s,t,e,[0,.955,.008],[.172,.135,.135]);o=ln(o,En(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=ln(o,En(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=ln(o,En(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=ln(o,Bn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=ln(o,Bn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*xi((t-.845)/.008,0,1));let a=En(r,t,e,[Ds,.93,0],[.098,.52,-.006],.103,.074);a=ln(a,En(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=ln(a,En(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=ln(o,a,.045);let l=En(r,t,e,vi,ii,.076,.062);return l=ln(l,En(r,t,e,ii,[ii[0]+.235*jn[0],ii[1]+.235*jn[1],0],.062,.05),.025),o=ln(o,l,.035),t<.8?Math.max(o,n*xi((.8-t)/.06,0,1)-r):o}var d1=(s,t,e,n)=>{let i=Fo(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=ln(i,En(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=ln(i,En(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),ln(i,En(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function f1(s,t,e){let n=t-.1,i=Fo(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=ln(i,En(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=ln(i,Bn(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])i=Math.min(i,Fo(s,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,Fo(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function fc(s=1){let t=[],e=[],n=[],i=[],r=[],o=[],a=(y,M,_,b)=>{let S=t.length/3;for(let x=0;x<y.P.length;x+=3){let w=[y.P[x],y.P[x+1],y.P[x+2]],R=[y.Q[x],y.Q[x+1],y.Q[x+2]];if(b&&(w=b(w,1),R=b(R,0)),t.push(...w),e.push(...R),n.push(M),typeof _=="function"){let A=_(w);i.push(...A[0]),r.push(...A[1])}else i.push(_,0,0,0),r.push(1,0,0,0)}for(let x of y.I)o.push(x+S)},l=[[re.pelvis,[0,.9,0],[0,.98,0],.13],[re.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((y,M)=>[[re.th[M],Nn([Ds,.9,0],y),Nn([.098,.53,0],y),.085],[re.sh[M],Nn([.098,.51,0],y),Nn([.1,.2,.03],y),.08],[re.ua[M],Nn([vi[0]+.02,vi[1]-.02,0],y),Nn(ii,y),.07],[re.fa[M],Nn(ii,y),Nn(Tu,y),.055]])],c=([y,M,_])=>{let b=l.map(([R,A,D,I])=>R!==re.pelvis&&R!==re.chest&&Math.sign(A[0])!==Math.sign(y)&&Math.abs(y)>.012?[R,9]:[R,En(y,M,_,A,D,I,I)]).sort((R,A)=>R[1]-A[1]),S=b[0][1],x=b.slice(0,4).map(R=>Math.max(0,1-(R[1]-S)/.085)**2),w=x.reduce((R,A)=>R+A);return[b.slice(0,4).map(R=>R[0]),x.map(R=>R/w)]};a(dc((y,M,_)=>u1(y,M,_,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),Ln.cloth,c);let h=s>2.5,u=h?3:s>1.5?1.7:1,p=.0095*u,f=(y,M,_,b,S=p)=>a(dc(y,M,_,S),b,re.head);f((y,M,_)=>{let b=Bn(y,M,_,[0,1.655,-.004],[.076,.108,.094]);return b=ln(b,Bn(y,M,_,[0,1.595,-.028],[.052,.045,.06]),.03),b=ln(b,En(y,M,_,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),b},[-.1,1.5,-.15],[.1,1.79,.12],Ln.skin),f((y,M,_)=>{let b=En(y,M,_*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return b=ln(b,Bn(y,M,_,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(b,M-1.634-_*.1)},[-.11,1.4,-.14],[.11,1.66,.12],Ln.gaiter),f((y,M,_)=>{let b=Math.abs(y),S=Bn(y,M,_,[0,1.695,.012],[.114,.118,.139]);S=ln(S,Bn(b,M,_,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*xi((_+.1)/.1,0,1)-(_>-.02?.11*xi((_+.02)/.05,0,1):0);if(S=Math.max(S,x-M),s<1.5)for(let w of[0,.042])S=Math.max(S,-Fo(b,M,_,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],Ln.helmet);let d=(y,M,_,b)=>{let S=br(y*.92,_+.012);return Math.max(Math.abs(S-.102)-b,Math.abs(M-1.676-.004*Math.cos(y*40))-.037+.1*Math.max(0,.018-Math.abs(y))*(M<1.66?1:0)*8,_+.022+Math.abs(y)*.1)};h||f((y,M,_)=>d(y,M,_,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],Ln.strap,.0085*u),f((y,M,_)=>{let b=br(y*.92,_+.012);return Math.max(b-.1175-(h?.012:0),(h?.075:.1)-b,Math.abs(M-1.677)-.029+(M<1.665?Math.max(0,.02-Math.abs(y))*.7:0),_+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],Ln.lens,.0075*u),h||f((y,M,_)=>Math.max(Math.abs(Bn(y,M,_,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(M-1.69-_*.16)-.016,-_-.045),[-.14,1.6,-.1],[.14,1.78,.18],Ln.strap,.01*u),h||f((y,M,_)=>{let b=.035+.012*Math.sin(M*28);return En(y,M,_,[0,1.6,.085],[0,1.36,.125],b,.016)},[-.08,1.32,.02],[.08,1.67,.18],Ln.hair,.013*u),f((y,M,_)=>{let b=.0022*Math.sin(Math.atan2(_,y)*26),S=Bn(y,M,_,[0,1.7,.01],[.109,.122,.131]),x=Math.max(Bn(y,M,_,[0,1.7,.01],[.117,.13,.139]),Math.abs(M-1.735+_*.12)-.026),w=1.712-(_>0?.05*xi(_/.06,0,1):0);return Math.min(Math.max(ln(S-b,x-b,.012),w-M),Bn(y,M,_,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(y*260)*Math.sin(M*260)*Math.sin(_*260))},[-.13,1.62,-.14],[.13,1.89,.17],Ln.beanie);let v=Vt(...jn);[-1,1].forEach((y,M)=>{let _=new se().compose(Vt(...Nn(Tu,y)),new Le().setFromUnitVectors(Vt(0,-1,0),Vt(jn[0]*y,jn[1],0)),Vt(1,1,1)),b=(P,O)=>{let F=Vt(...P);return O?F.applyMatrix4(_):F.transformDirection(_),F.toArray()};a(dc(h?(P,O,F)=>Bn(P,O,F,[0,-.045,-.01],[.045,.062,.045]):(P,O,F)=>d1(P,O,F,y),[-.08,-.14,-.08],[.08,.1,.07],.0085*u),Ln.glove,re.fa[M],b),a(dc(f1,[-.1,.02,-.22],[.1,.41,.14],.0125*u),Ln.boot,P=>{let O=xi((P[1]-.1)/.12,0,1),F=O*O*(3-2*O);return[[re.foot[M],re.sh[M],0,0],[1-F,F,0,0]]},(P,O)=>O?[P[0]+y*.1,P[1],P[2]]:P);let S=1.74,x=h?8:s>1.5?16:30,w={P:[],Q:[],I:[]},R=(P,O,F,W)=>{let z=w.P.length/3,T=Vt(...O).sub(Vt(...P)),B=Vt(...F).sub(Vt(...P)),U=T.cross(B).normalize().toArray();for(let Z of[P,O,F,W])w.P.push(...Z),w.Q.push(...U);w.I.push(z,z+1,z+2,z,z+2,z+3)},A=null;for(let P=0;P<=x;P++){let O=P/x,F=-(.47-O)*S,W=Math.abs(O-.5)*2,z=O<.1?Math.sqrt(Math.max(.02,1-((.1-O)/.1)**2)):O>.975?.8:1,T=(.044+.019*W*W)*z,B=O<.14?((.14-O)/.14)**2*.105:O>.94?((O-.94)/.06)**2*.022:0,U=.006+.009*(1-W),Z=[[-T,B,F],[T,B,F],[T,B+.004,F],[T*.82,B+U,F],[-T*.82,B+U,F],[-T,B+.004,F]];if(A)for(let j=0;j<6;j++)R(A[j],Z[j],Z[(j+1)%6],A[(j+1)%6]);A=Z}let D=(P,O)=>{let[F,W,z]=P,[T,B,U]=O,Z=(j,$,H)=>[F+T*j,W+B*$,z+U*H];R(Z(-1,1,1),Z(1,1,1),Z(1,1,-1),Z(-1,1,-1)),R(Z(-1,-1,1),Z(1,-1,1),Z(1,1,1),Z(-1,1,1)),R(Z(1,-1,-1),Z(-1,-1,-1),Z(-1,1,-1),Z(1,1,-1)),R(Z(1,-1,1),Z(1,-1,-1),Z(1,1,-1),Z(1,1,1)),R(Z(-1,-1,-1),Z(-1,-1,1),Z(-1,1,1),Z(-1,1,-1))};a(w,Ln.ski,re.ski[M]),w.P=[],w.Q=[],w.I=[],D([0,.027,-.2],[.027,.014,.05]),D([0,.052,-.205],[.026,.016,.026]),D([0,.027,.115],[.027,.014,.06]),D([0,.062,.125],[.024,.026,.022]),D([0,.02,.125],[.066,.004,.012]),a(w,Ln.strap,re.ski[M]);let I=(P,O,F,W)=>{let z=h?3:7;for(let T=0;T<z;T++){let B=(U,Z,j)=>[Math.cos(U/z*6.2832)*j,Z,Math.sin(U/z*6.2832)*j];R(B(T,P,F),B(T,O,W),B(T+1,O,W),B(T+1,P,F))}};w.P=[],w.Q=[],w.I=[],I(-1.08,-.05,.0055,.008),a(w,Ln.pole,re.pole[M]),w.P=[],w.Q=[],w.I=[],I(-.07,.06,.014,.015),I(.06,.068,.015,.003),I(-1,-.985,.046,.02),I(-.985,-.98,.02,.005),a(w,Ln.strap,re.pole[M])});let m=new Te,g=(y,M)=>new Qt(y,M);return m.setAttribute("position",g(t,3)),m.setAttribute("normal",g(e,3)),m.setAttribute("aMat",g(n,1)),m.setAttribute("aSk",g(i,4)),m.setAttribute("aSw",g(r,4)),m.setIndex(o),m}var yp=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${Au}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${ke}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,_p=s=>`${Ye}${Li} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Eu=s=>{let t=new Me;return t.setStyle(s),t},fs=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],xp,vp,Mr,Mp=!1,Sp=s=>{Mp=s};function mc(){return Mp?(Mr||=fc(3.1),[Mr,Mr,Mr]):(xp||=fc(1),vp||=fc(1.9),Mr||=fc(3.1),[xp,vp,Mr])}var Ji=new Le,p1=Vt(1,1,1),en=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new Le().setFromRotationMatrix(new se().makeBasis(Vt().crossVectors(e,n),e,n))},m1=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Ds,.93,0],[.098,.52,0],[.1,0,0],vi,ii,[0,0,0],[0,0,0]].flatMap(s=>[Nn(s,-1),s])],g1=[[re.pelvis,[0,.95,0]],[re.chest,[0,1.42,0]],[re.head,[0,1.7,-.01]],...[[re.chest,vi],[re.ua,ii],[re.fa,Tu],[re.pelvis,[Ds,.93,0]],[re.th,[.098,.52,0]],[re.foot,[.1,zo[1],zo[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,Nn(t,e)]))],x1=Array(11).fill("#888"),gc=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],xc=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],vc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],v1=0,y1=s=>{let t=v1++;return{c:[s[0],s[1],s[2],s[3],s[1],vc[t%6],gc[(t*5+1)%6],xc[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var yi=class{constructor(t,e,n={}){this.root=new Xe;let i=n.outfit||fs[0];this.m=Array.from({length:Au},()=>new se),this.set=Vt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:x1.map(Eu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new xe({glslVersion:Re,uniforms:r,vertexShader:yp("skin"),fragmentShader:_p("skin"),side:ge});let[o,a]=mc();this.mesh=new ce(n.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...y1(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new xe({glslVersion:Re,uniforms:{uB:r.uB,uSet:{value:Vt(1,0,0)}},side:ge,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${Au}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new ce(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Vt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(Eu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let o=Vt().subVectors(e,t),a=o.length();a>(n+i)*.999&&(e.copy(t).addScaledVector(o,(n+i)*.999/a),a=(n+i)*.999),o.normalize();let l=(n*n+a*a-i*i)/(2*a),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),c)}update(t,e,n,i){let r=this.pose,o=Math.min(1,n*9),a=(J,st)=>(r[J]=(r[J]||0)+(st-(r[J]||0))*o,r[J]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",u=[-1,1],p=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),f=a("g",t.air&&e.grab?1:0),d=0,v=a("w",t.air||l||i?0:t.wedge||0),m=a("a",t.air?1:0),g=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),y=a("e",t.edge||0),M=a("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let _=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),b=-(t.lean||0)*(1-m),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let x=i?0:Math.sin(Math.PI*r.dip)**2,w=l?pp(t.walk||0,t.walkV||0,t.walkTurn||0):null,R=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,D=t.skating?1:0,I=a("sk1",D),P=Math.sin(r.sk),O=l||M>.9?Math.sin(Math.PI*xi((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,F=u.map(J=>Vt(J*(.115+.05*m+.04*Math.abs(y)),0,-J*y*.13+0)),W=b*.95-g*.42,z=u.map((J,st)=>new sn(f*-.3+m*.06,J*(.3*v-.34*I),W+f*J*.12+J*.1*v));v>.01&&F.forEach((J,st)=>{J.x+=u[st]*.13*v}),I>.01&&F.forEach((J,st)=>{let ct=u[st]*P,Et=Math.max(0,ct),_t=Math.max(0,-ct);J.x+=u[st]*(.05+.3*Et*Et)*I,J.z+=(.24*Et*Et-.1*_t)*I,J.y+=.07*Math.max(0,Math.cos(r.sk)*-u[st])*(1-Et)*I});let T=t.soft?.046:.022;l&&F.forEach((J,st)=>{let[ct,Et,_t]=fp((t.walk||0)+st*.5,t.walkV||0,t.walkTurn||0),Zt=c,Xt=Math.abs(t.walkV||0)>2.6?.065:.095;J.set(u[st]*((.115+.01*R*u[st])*(1-Zt)+Xt*Zt),ct*Zt,Et*Zt+u[st]*.035*(1-Zt)),z[st].set(_t*Zt,-u[st]*(.16-.09*Zt),0),J.y-=.036*Math.cos(_t*Zt)+T,J.z-=.036*Math.sin(_t*Zt)});let B=[0,0];if(l&&t.under){let J=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,st=Math.cos(J),ct=Math.sin(J);F.forEach((Et,_t)=>{let Zt=xi((t.under(this.root.position.x+(Et.x*st+Et.z*ct)*this.scale,this.root.position.z+(Et.z*st-Et.x*ct)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+_t]=(r["g"+_t]||0)+(Zt-(r["g"+_t]||0))*Math.min(1,n*16),B[_t]=r["g"+_t],Et.y+=B[_t]})}i&&F.forEach((J,st)=>{let ct=h?0:Math.sin(r.time*1.25+st*1.9);J.set(u[st]*.125,h?0:.06+.008*ct,h?-.44:-.47+.035*ct),z[st].set(h?0:.1+.07*ct,-u[st]*.04,0)}),d>.02&&F.forEach((J,st)=>{J.x+=u[st]*.2*d,J.y+=.14*d*st,z[st].y+=(st?-.7:.5)*d,z[st].z+=(st?.3:-.2)*d});let U=i?0:Math.max(.34,t.leg-.085-.05*(1-M)*(l?0:1)-p*.03),Z=Vt(-Math.sin(b)*U*.96,U*Math.cos(b),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);i&&Z.set(0,h?.565:.56,h?.02:-.03),d>.01&&Z.lerp(Vt(.05,.26,.1),d),l&&Z.set(w.sway*c+.028*R*A,.906-T-.01*A*Math.abs(R)+(w.bob-w.drop)*c+Math.min(B[0],B[1])*.85,.012-.03*w.run*c),I>.01&&(Z.x-=.13*P*I,Z.y-=.03*I),Z.y-=.27*x,Z.z+=.1*x,M&&!l&&(Z.x+=.02*R*M);let j=i?h?-.1:.04:l?w.pitch*c-.035*A-.75*x+xi((t.walkUp||0)*-.35,-.22,.16)*c:-.75*x-I*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*M+p*.82+t.crouch*.35+f*.5+d*.4-m*.1),$=b*-.42,H=l?w.chest*c:-y*.3+g*.75,X=new Le().setFromEuler(l?new sn(j*.5,w.yaw*c,w.tilt*c-.035*R*A,"YXZ"):new sn(j*.42,H*.3,b*.5,"YXZ")),it=new Le().setFromEuler(new sn(j,H,l?w.tilt*-.35*c+.02*R*A:b+$-P*.1*I,"YXZ")),xt=Vt(0,1,0),ut=(...J)=>this.bone(...J),wt=Ji;ut(re.pelvis,[0,.95,0],wt,Z,X);let $t=Vt(0,.04,0).applyQuaternion(X).add(Z);$t.y+=S,ut(re.chest,[0,.99,0],wt,$t,it);let pt=(J,st,ct)=>Vt(J,st-.99,ct).applyQuaternion(it).add($t),Ht=pt(0,1.497,.004),te=new sn(j*.1+(M?Math.sin(r.time*.31)*.1*M:0)+(l?.02:.03),H*(l?.08:.45)-y*.22+(l?(t.walkTurn||0)*-.3:0)+(M||i||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?A:M):0),b*.18,"YXZ");ut(re.head,[0,1.52,0],wt,Ht,new Le().setFromEuler(te)),this.eye.set(0,.16,-.13).applyEuler(te).add(Ht),u.forEach((J,st)=>{let ct=new Le().setFromEuler(z[st]),Et=Vt(...zo).applyQuaternion(ct).add(F[st]),_t=Vt(J*Ds,-.02,0).applyQuaternion(X).add(Z),Zt=Vt(0,0,-1).applyQuaternion(ct),Xt=Vt(J*(i?.04:.1)-b*.35,.15,-1),fe=this.joint(_t,Et,c1,h1,Xt),ue=Et.clone().sub(Vt(...zo).applyQuaternion(ct));ut(re.foot[st],[J*.1,0,0],wt,ue,ct),ut(re.ski[st],[0,0,0],wt,ue,ct);let ve=Vt().subVectors(fe,_t),q=Vt().subVectors(Et,fe),He=Vt(J*.003,-.41,-0),pe=Vt(J*.002,-.405,.03),Ee=Vt(0,0,-1);ut(re.th[st],[J*Ds,.93,0],en(He,Ee),_t,en(ve,Xt.clone().lerp(Vt(0,1,0).applyQuaternion(X),ve.y>-.15?.9:0))),ut(re.sh[st],[J*.098,.52,0],en(pe,Ee),fe,en(q,Zt));let bt=pt(J*vi[0],vi[1],0),Ne=Vt(J*(.15+.22*m+.05*Math.abs(y)),-.25+.12*m+.03*M,-.36+.1*M),Ut=Ne.lerp(Vt(-J*.07,-.1,-.42),p);{let ft=Math.sin(r.sk*2);Ut.z+=(.1-.3*ft)*I,Ut.y+=(.1*ft-.04)*I}Ut.y+=Math.max(0,y*J)*.06,Ut.z+=Math.max(0,-y*J)*.06;{let ft=_*(r.sg===J?1:0);Ut.z-=.12*ft,Ut.y-=.05*ft}if(Ut.applyEuler(new sn(j*.3,H*.6,0)).add(bt),l){let ft=w.swing[st]*c+.06*Math.sin(r.time*.9+st)*A,at=w.bend[st]*c+.34*A,lt=J*(.24-.1*w.run*c);Ut.set(lt*Sr+J*.02*A-J*.1*w.run*c,-Math.cos(ft)*Sr-Math.cos(ft+at)*Oo,-Math.sin(ft)*Sr-Math.sin(ft+at)*Oo).multiplyScalar(.985).applyEuler(new sn(j*.55,H*.7,0)).add(bt)}x>.01&&Ut.lerp(F[st].clone().add(Vt(J*.09,.3,-.02)),x*.9),O>.01&&st===1&&!i&&Ut.lerp(pt(.075,1.6,-.215),Math.min(1,O*1.15)),h?Ut.set(J*.14+Math.sin(r.time*.7+st)*.015,.86+(st?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Ut.set(J*.17,.66,-.26),f>.01&&st===1&&Ut.lerp(F[1].clone().add(Vt(.1,.14,.12)),f),d>.01&&Ut.lerp(Vt(J*.6,.34+.22*J,-.25),d);let ie=l?Vt(J*(.3+.5*(st?O:0)),-.35,.85):Vt(J*.75,-.55,.45),N=this.joint(bt,Ut,Sr,Oo,ie),E=Vt(J*jn[0],jn[1],0),Q=N.clone().sub(bt.clone().add(Ut).multiplyScalar(.5));Q.length()<.02&&Q.copy(ie),Q.normalize().negate(),ut(re.ua[st],Nn(vi,J),en(E,Ee),bt,en(Vt().subVectors(N,bt),Q));let mt=Vt().subVectors(Ut,N).normalize();ut(re.fa[st],Nn(ii,J),en(E,Ee),N,en(mt,Q));let ht=Ut.clone().addScaledVector(mt,.065),Rt=i?Vt(J*.06,-.25,-1):Vt(J*(.15-.1*p),-.8+p*.5+.1*M,.52+p*.4-.35*M-(r.sg===J?.62*_:0));ut(re.pole[st],[0,0,0],wt,ht,new Le().setFromUnitVectors(xt,Rt.normalize().negate()))})}bone(t,e,n,i,r){let o=r.clone().multiply(n.clone().invert());this.m[t].compose(i,o,p1).multiply(new se().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=x=>new se().multiplyMatrices(r.matrixWorld,this.m[x]);this.rag=new uc(g1.map(([x,w])=>Vt(...w).applyMatrix4(S(x))),t,i??t.hard??6,n,this.scale,re.ski.map(S)),this.rise=0}let f=this.rag;f.step(e),r.quaternion.identity();let d=1/this.scale,v=f.p.map(S=>S.clone().sub(r.position).multiplyScalar(d)),m=Vt().subVectors(v[1],v[0]).normalize(),g=f.front(9,10),y=f.front(3,4),M=m.clone().negate();this.bone(re.pelvis,[0,.95,0],Ji,v[0],en(M,g)),this.bone(re.chest,[0,1.42,0],Ji,v[1],en(M,y));let _=Vt().subVectors(v[1],v[2]).normalize().lerp(M,.35),b=Vt(0,.078,0).applyQuaternion(en(M,y)).add(v[1]);this.bone(re.head,[0,1.52,0],Ji,b,en(_,y)),this.eye.copy(v[2]),[-1,1].forEach((S,x)=>{let w=Vt().subVectors(v[11+x],v[9+x]),R=Vt().subVectors(v[13+x],v[11+x]),A=g.clone().addScaledVector(m,.4),D=R.clone().normalize(),I=g.clone().addScaledVector(D,-g.dot(D));I.lengthSq()<.02&&I.copy(m),I.normalize(),this.bone(re.th[x],[S*Ds,.93,0],en(Vt(S*.003,-.41,0),Vt(0,0,-1)),v[9+x],en(w,A)),this.bone(re.sh[x],[S*.098,.52,0],en(Vt(S*.002,-.405,.03),Vt(0,0,-1)),v[11+x],en(R,I));let P=en(D.clone().addScaledVector(I,-.16),I),O=v[13+x].clone().sub(Vt(...zo).applyQuaternion(P));this.bone(re.foot[x],[S*.1,0,0],Ji,O,P);let F=Vt().subVectors(v[5+x],v[3+x]),W=Vt().subVectors(v[7+x],v[5+x]),z=Vt(S*jn[0],jn[1],0),T=v[3+x].clone().add(v[7+x]).multiplyScalar(.5).sub(v[5+x]);T.lengthSq()<.001&&T.copy(y),this.bone(re.ua[x],Nn(vi,S),en(z,Vt(0,0,-1)),v[3+x],en(F,T)),this.bone(re.fa[x],Nn(ii,S),en(z,Vt(0,0,-1)),v[5+x],en(W,T));let B=v[7+x].clone().addScaledVector(W.clone().normalize(),.065),U=f.tips[x].p.clone().sub(r.position).multiplyScalar(d).sub(B).normalize();this.bone(re.pole[x],[0,0,0],Ji,B,new Le().setFromUnitVectors(Vt(0,-1,0),U));let Z=f.skis[x];if(f.t<Z.at)this.bone(re.ski[x],[0,0,0],Ji,O,P);else{let j=Vt().subVectors(Z.p[0],Z.p[1]).normalize(),$=en(Z.up.clone().negate(),j),H=Z.p[1].clone().addScaledVector(j,.9*this.scale).sub(r.position).multiplyScalar(d);H.addScaledVector(Z.up,-.02);let X=Vt().crossVectors(j,Z.up).normalize(),it=Vt().crossVectors(X,j);$.setFromRotationMatrix(new se().makeBasis(X,it,j.clone().negate())),this.bone(re.ski[x],[0,0,0],Ji,H,$)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new se().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=Vt(),c=Vt(),h=Vt(),u=new Le,p=new Le;this.m.forEach((f,d)=>{let v=m1[d],m=new se().multiplyMatrices(o,this.from[d]),g=Vt(...v).applyMatrix4(m),y=Vt(...v).applyMatrix4(f);m.decompose(l,u,h),f.decompose(c,p,h),this.bone(d,v,Ji,y.lerp(g,a),p.slerp(u,a))})}planted(){this.set.x=3;let t=(e,n,i,r,o,a)=>this.m[e].compose(Vt(n,i,r),new Le().setFromEuler(new sn(o,0,a)),Vt(1,1,1));t(re.ski[0],-.08,.7,.05,1.42,.02),t(re.ski[1],.09,.72,.02,1.44,-.03),t(re.pole[0],.42,.92,0,.05,.02),t(re.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new Te,i=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=Vt(),u=Vt(),p=Vt();for(let f=0;f<i.count;f++){u.set(0,0,0),p.set(0,0,0);for(let d=0;d<4;d++){let v=a[f*4+d];if(!v)continue;let m=this.m[o[f*4+d]];u.addScaledVector(h.fromBufferAttribute(i,f).applyMatrix4(m),v),p.addScaledVector(h.fromBufferAttribute(r,f).transformDirection(m),v)}l.set([u.x,u.y,u.z],f*3),p.normalize(),c.set([p.x,p.y,p.z],f*3)}if(n.setAttribute("position",new Je(l,3)),n.setAttribute("normal",new Je(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let f=[],d=t.index.array,v=t.attributes.aMat.array;for(let m=0;m<d.length;m+=3){let g=v[d[m]];g!==7&&g!==8&&!(g===9&&i.getY(d[m])<.2)&&f.push(d[m],d[m+1],d[m+2])}n.setIndex(f)}return n}},pc=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),o=a=>new xn(new Float32Array(i*a),a).setUsage(mi);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new Wi(r,new xe({glslVersion:Re,side:ge,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:yp("inst"),fragmentShader:_p("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=fs.map(a=>a.map(Eu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var kn=(s,t,e)=>Math.min(e,Math.max(t,s)),yc=s=>Math.atan2(Math.sin(s),Math.cos(s)),_c=1/60,_1=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],Cu=class{constructor(t,e,n=e%4){this.w=t,this.s=new vr(t),this.seed=e*7919+13,this.level=n,this.k=_1[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=gi(e),i=0,r=0,o=1e9,a=0,l=0;for(let c=0;c<n;c+=8,r++){let h=qe(e,c),u=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,f=>{Math.hypot(this.w.tx[f]-h[0],this.w.tz[f]-h[1])<4.5&&(p=!0)}),p||i++,o-u<.35?l+=8:l=0,o=Math.min(o,u),a=Math.max(a,u-o,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=gi(n),this.run=t,this.at=e;let i=this.r(-4,4),r=qe(n,e),o=qe(n,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=i,this.park=null;let c=this.level&&this.w.parks.find(u=>u.run===t.name);if(c&&this.r()<.6){let u=c.lines.length;this.park={from:c.at,to:c.to+40,off:c.lines[Math.min(u-1,this.level-1)].off}}this.s.reset(r[0]-(o[1]-r[1])/a*i,r[1]+(o[0]-r[0])/a*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let h=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*h,this.s.vz=-Math.cos(l)*h,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),o=-Math.cos(n),a=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let u=t+r*h,p=e+o*h,f=!1;if(a.eachTree(u,p,1.7,d=>{Math.hypot(a.tx[d]-u,a.tz[d]-p)<1.9&&(f=!0)}),f||a.ropes&&a.ropes.cross(l,c,u,p)||a.liftHit&&a.liftHit(u,p,1.1)||a.slow&&a.slow.near(u,p)||a.postHit(u,p,.8))return h;l=u,c=p}return i+1}step(t){let e=this.s,n=_c,i=1e9,r=this.at;for(let W=this.at-6;W<this.at+24;W+=6){let z=qe(this.line,kn(W,0,this.L)),T=Math.hypot(z[0]-e.x,z[1]-e.z);T<i&&(i=T,r=kn(W,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,c=qe(this.line,Math.min(this.L,r+9+l*1.2)),h=qe(this.line,Math.min(this.L,r+14+l*1.2)),u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,p=c[0]-(h[1]-c[1])/u*a,f=c[1]+(h[0]-c[0])/u*a,d=Math.atan2(p-e.x,-(f-e.z)),v=this.w.slope(e.x,e.z,6),m=Math.hypot(...v);this.ph+=l/this.turn*Math.PI*n*(1+.25*Math.min(1,m));let g=this.max*(m>.5?.8:1),y=kn((l-g)/(this.max*.35),-1,1),M=kn((o?.16:this.swing)*(1+.55*y)*kn(.35+m*2.2,.3,1.15),.12,1.25)*kn(l/4,0,1),_=Math.sin(this.ph),b=d+(_+.16*Math.sin(this.ph*3))*M,S=kn(6+l*1.7,8,32),x=this.clear(e.x,e.z,b,S);if(x<=S){let W=b,z=x-0;for(let T of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let B=this.clear(e.x,e.z,b+T,S),U=B-Math.abs(T)*2.5-Math.abs(yc(b+T-d))*2;U>z&&(z=U,W=b+T,x=B)}b=W}let w=Math.sin(e.yaw),R=-Math.cos(e.yaw),A=0;for(let W of t){if(W===e)continue;let z=W.x-e.x,T=W.z-e.z,B=Math.hypot(z,T),U=z*w+T*R,Z=-z*R+T*w,j=5+l*.8;B<j&&U>0&&(b-=Math.sign(Z||1)*(1-B/j)*.9*kn(1.6-Math.abs(Z)/3,0,1),Math.abs(Z)<1.6&&B<3+l*.4&&(A=1))}this.next-=n,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let D=this.stop>0||!!A&&l>2;this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?b=this.out??=e.clearWay():this.out=void 0;let I=yc(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let P=D&&l<1.2||e.air&&e.airT>.3?0:kn(yc(b-e.yaw)*1.5-I*.16,-1,1);this.steer+=kn(P-this.steer,-this.k.hands*n,this.k.hands*n);let O=x<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:D||O||l>g*1.4&&!this.k.wedge,tuck:!D&&l<2.4};let F=this.k.wedge?kn(.55+(l-this.max)*.4,.35,1)*kn((l-1.6)/1.6,0,1):0;if(e.wedge+=(F-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let W=Math.exp(-n*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=W,e.vy*=W,e.vz*=W}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(W=>W.type==="crash").length}},M1=new se,bp=new V,wp=new V,Bo=new V,ko=new V,Mc=class{constructor(t,e,n,i,r){this.w=t,this.group=new Xe,this.list=[],this.acc=0;for(let p=0;p<r;p++){let f=new Cu(t,p+1,[1,2,3,0,2,1,3][p%7]),d=new yi(e,n,{outfit:fs[(p+1)%fs.length],low:!0,scale:.9+p*13%9*.018});d.up=new V(0,1,0),d.root.visible=!1,this.group.add(d.root),i.add(d.shadow),this.list.push({r:f,h:d,p:{}})}let[,o,a]=mc(),l=(p,f,d,v=!0)=>{let m=new yi(e,n,{});return m.pose.time=2,m.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:f},{},1,p),m.bake(d,v)},c=(p,f)=>{let d=new pc(e,n,p,f);return this.group.add(d.mesh),d},h=l(!0,!1,a),u=l(!1,!1,a);this.sit=[c(l(!0,!1,o),8),c(h,90)],this.stand=[c(l(!1,!1,o),6),c(u,60)],this.dim=[c(h,24),c(u,24)],this.work=c(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,f,d)=>{d<60&&this.dim[0].add(p,f),(d<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,f)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[i.r(0,r.length)|0],l=a.line[i.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(a)||(a.L||=gi(a.line))<120)continue;let h=i.r(0,a.L-60),u=a.line;this.w.base(...u[0])<this.w.base(...u.at(-1))&&(u=[...u].reverse());let p=qe(u,h),f=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(f<22||f>330)&&(ko.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&f<130&&n.containsPoint(ko))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(d=>d!==t&&d.r.live&&Math.hypot(d.r.s.x-p[0],d.r.s.z-p[1])<14))){i.start(a,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),...this.friends||[],e];for(;this.acc>=_c;){this.acc-=_c;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(i);let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l);if(c<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-o.vx,e.vz-o.vz),u=c?a/c:1,p=c?l/c:0;e.x+=u*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),o.crash("",h),o.vx-=u*2,o.vz-=p*2)}}}}update(t,e,n,i,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,i),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/_c,c=o.p,h=o.h,u=c.x+(a.x-c.x)*l,p=c.y+(a.y-c.y)*l,f=c.z+(a.z-c.z)*l,d=c.yaw+yc(a.yaw-c.yaw)*l,v=Math.hypot(u-n.x,p-n.y,f-n.z);ko.set(u,p+.9,f);let m=i.intersectsSphere(new qn(ko.clone(),2));if(h.root.visible=m||v<40,!h.root.visible){h.sync();continue}if(wp.set(...a.air?[0,1,0]:a.n),h.up.lerp(wp,1-Math.exp(-t*(a.air?2:12))).normalize(),Bo.set(Math.sin(d),0,-Math.cos(d)),Bo.addScaledVector(h.up,-Bo.dot(h.up)).normalize(),bp.crossVectors(Bo,h.up),h.root.quaternion.setFromRotationMatrix(M1.makeBasis(bp,h.up,ko.copy(Bo).negate())),h.root.position.set(u,p+.02,f),(v<260||a.down>0)&&(h.update(a,o.r.inp,t),h.tumble(a,t,this.w)),r&&v<70&&!a.air){let g=a.speed,y=(a.down>0?g*.35:(a.slip*1.5+a.carve*3*kn((g-5)/9,0,1))*kn(g/6,0,1))*t*22,M=Math.cos(d),_=Math.sin(d),b=a.slip>.8?Math.sign(a.vx*M+a.vz*_):-Math.sign(a.edge);for(let S=0;S<y+Math.random()-.5;S++){let x=(Math.random()-.7)*1.4;r.add(u+M*b*.2+_*x,p+.05,f+_*b*.2-M*x,a.vx*.45+M*b*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+_*b*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=mc()[v<9?0:v<55?1:2],h.mesh.visible=m,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new se,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,c],h)=>{if(h%10===3)return;let u=Math.hypot(o-e.x,a-e.z);u>260||(i.makeRotationY(l).setPosition(o,n.y(o,a)+.02,a),u<60&&this.dim[1].add(i,h*5+1),(u<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],c=l[0]-o.dz*4.45,h=l[1]+o.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new se().makeRotationY(o.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(o=>o.end()),this.work.end()}};var $i=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],S1=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],Sc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",vc[0],gc[1],xc[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},Ru=[["Jacket",0,$i],["Second colour",1,$i],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,$i],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,$i],["Goggles",5,vc],["Neck warmer",4,$i],["Gloves",10,$i],["Boots",9,$i],["Skis",8,$i],["Skin",6,gc],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,xc],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function wr(s){let t={...Sc,c:[...Sc.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of Ru)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function Tp(s=Math.random){let t={...Sc,c:[...Sc.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of Ru)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function Ap(s,t,e){s.replaceChildren();let n=[];for(let[r,o,a]of Ru){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),a.forEach((u,p)=>{let f=document.createElement("button"),d=Array.isArray(u)?u[1]:u;f.type="button",Array.isArray(u)?f.textContent=u[0]:(f.className="sw",f.style.background=u,f.setAttribute("aria-label",`${r}: ${a===$i?S1[p]:"choice "+(p+1)}`)),f.onclick=()=>{typeof o=="string"?t[o]=d:t.c[o]=d,i(),e(t)},n.push(()=>f.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===d))),h.append(f)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var Vo=On.lodges,si=2.4,Qn=2.6,Iu=.4,Pu=class{constructor(t,e){this.w=t,this.real=e.name,this.name=Vo[e.name];let n=e.p,i=0;for(let f=0;f<n.length;f++){let d=n[(f+1)%n.length];i+=n[f][0]*d[1]-d[0]*n[f][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,o=r.length,a=r.map(f=>f[0]),l=r.map(f=>f[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((f,d)=>f+d)/o,l.reduce((f,d)=>f+d)/o];let c=-1e9;for(let f=this.box[0]-1;f<=this.box[2]+1;f++)for(let d=this.box[1]-1;d<=this.box[3]+1;d++)Ps(f,d,r)&&(c=Math.max(c,t.y(f,d)));for(let f of r)c=Math.max(c,t.y(...f));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((f,d)=>{let v=r[(d+1)%o],m=Math.hypot(v[0]-f[0],v[1]-f[1]),g=(v[0]-f[0])/m,y=(v[1]-f[1])/m;return{a:f,l:m,dx:g,dz:y,ox:y,oz:-g}});let h=null;for(let f of this.edges)if(!(f.l<4.5))for(let d of[.5,.3,.7]){let v=f.l*d;if(v<2||f.l-v<2)continue;let m=0;for(let g=1;g<9;g+=1){let y=this.fy-t.y(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g);m+=y<0?-y*9:y,(this.w.info.buildings.some(M=>M!==e&&Ps(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g,M.p))||Ps(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g,r))&&(m+=50)}(!h||m<h.bad)&&(h={e:f,u:v,bad:m})}let u=h.e,p=h.u;this.door={e:u,u:p,x:u.a[0]+u.dx*p,z:u.a[1]+u.dz*p},this.rampEnd=Qn;for(let f=Qn;f<26&&(this.rampEnd=f,!(this.fy-(f-Qn)*Iu<=t.y(this.door.x+u.ox*f,this.door.z+u.oz*f)+.02));f+=.25);this.solid=[],this.segs=[];for(let f of this.edges)f===u?this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*(p-si/2),f.a[1]+f.dz*(p-si/2)],[f.a[0]+f.dx*(p+si/2),f.a[1]+f.dz*(p+si/2),f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]):this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]);this.furnish()}in(t,e){return Ps(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<Qn?this.fy:this.fy-(i-Qn)*Iu}furnish(){let t=[...this.edges].sort((v,m)=>m.l-v.l),e=this.door.e,n=(v,m,g)=>[v.a[0]+v.dx*m-v.ox*g,v.a[1]+v.dz*m-v.oz*g],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],o=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let a=(v,m,g,y,M,_,b)=>{this.items.push({kind:v,x:m,z:g,ry:y,w:M,d:_,...b}),this.solid.push([m,g,Math.cos(y),-Math.sin(y),M/2,_/2])},l=n(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],i(r),2.6,1.1);let c=Math.min(6,o.l*(r===o?.38:.6)),h=n(o,o.l*(r===o?.72:.5),1.75);this.bar=[h[0],h[1]],a("bar",h[0],h[1],i(o),c,.75),this.seats=[];let u=i(t[0]),p=t[0].dx,f=t[0].dz,d=60;for(let v=-d;v<=d;v+=3.5)for(let m=-d;m<=d;m+=3.1){let g=this.c[0]+p*v-f*m,y=this.c[1]+f*v+p*m;if(!this.in(g,y))continue;let M=this.edges.every(S=>{let x=(g-S.a[0])*S.dx+(y-S.a[1])*S.dz,w=Math.abs((g-S.a[0])*S.ox+(y-S.a[1])*S.oz);return x<-1||x>S.l+1||w>1.7}),[_,b]=this.local(g,y);if(Math.abs(_)<2.2&&b>-4&&(M=!1),(Math.hypot(g-l[0],y-l[1])<2.9||Math.abs((g-h[0])*o.dx+(y-h[1])*o.dz)<c/2+1&&Math.abs((g-h[0])*o.ox+(y-h[1])*o.oz)<2.4)&&(M=!1),!(!M||this.items.length>44)){a("table",g,y,u,1.9,1.75);for(let S of[-1,1])for(let x of[-.45,.45])this.seats.push([g+p*x-f*S*.72,y+f*x+p*S*.72,Math.atan2(f*S,p*S)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,o,a,l]of this.segs){let c=a-r,h=l-o,u=Math.min(1,Math.max(0,((t-r)*c+(e-o)*h)/(c*c+h*h))),p=t-r-c*u,f=e-o-h*u,d=Math.hypot(p,f),v=n+.16;d<v&&d>1e-6&&(t+=p/d*(v-d),e+=f/d*(v-d))}for(let[r,o,a,l,c,h]of this.solid){let u=t-r,p=e-o,f=u*a+p*l,d=-u*l+p*a,v=c+n-Math.abs(f),m=h+n-Math.abs(d);if(v>0&&m>0)if(v<m){let g=Math.sign(f||1)*v;t+=a*g,e+=l*g}else{let g=Math.sign(d||1)*m;t-=l*g,e+=a*g}}}return[t,e]}},b1=(s,t)=>new Ct(s,t),w1={leg:.5,lean:0,edge:0,crouch:0,down:0},bc=class{constructor(t,e,n){this.group=new Xe,this.list=t.info.buildings.filter(y=>Vo[y.name]).map(y=>new Pu(t,y)),this.fireU={value:new V(0,-1e4,0)},this.casters=[];let i=Tn(e,n,{side:ge}),r=this.inner(e,n),o=[],a=[],l=[],c="#352a21",h="#7d7a74",u="#b08d66",p="#86694c",f="#f3f6fb",d="#26282b";for(let y of this.list){let M=mr[y.real]||Po,_=M.wall,b=M.trim,S=M.deck||"#8a6644",x=y.fy,w=x+y.H,R=(U,Z,j,$)=>Ot(U.a[0]+U.dx*Z+U.ox*j,$,U.a[1]+U.dz*Z+U.oz*j,0,Math.atan2(-U.dz,U.dx));for(let U of y.edges){let Z=[];U===y.door.e&&Z.push([y.door.u-si/2,y.door.u+si/2,0,2.5]);let j=Math.floor((U.l-1)/3.1);for(let X=0;X<j;X++){let it=(X+.5)*U.l/j;Z.some(xt=>it+1.3>xt[0]&&it-1.3<xt[1])||Z.push([it-1.05,it+1.05,.95,2.75])}Z.sort((X,it)=>X[0]-it[0]);let $=(X,it,xt,ut)=>{if(it-X<.01||ut-xt<.01)return;let wt=(X+it)/2,$t=(xt+ut)/2;o.push([dt(it-X,ut-xt,.14),_,R(U,wt,.08,$t)]),a.push([dt(it-X,ut-xt,.12),u,R(U,wt,-.06,$t)])},H=0;for(let X of Z){$(H,X[0],x,w),$(X[0],X[1],x,x+X[2]),$(X[0],X[1],x+X[3],w),H=X[1];let it=X[1]-X[0],xt=(X[0]+X[1])/2;if(X[2]){l.push([new fi(it,X[3]-X[2]),"#ffffff",R(U,xt,.05,x+(X[2]+X[3])/2)]);for(let ut of[-1,0,1])o.push([dt(.09,X[3]-X[2],.26),b,R(U,xt+ut*it/2,.03,x+(X[2]+X[3])/2)]);for(let ut of[X[2],X[3]])o.push([dt(it+.2,.1,.34),b,R(U,xt,.05,x+ut)])}else for(let ut of[-1,1])o.push([dt(.18,2.6,.36),b,R(U,xt+ut*(it/2+.05),.02,x+1.25)]),o.push([dt(1.1,2.4,.07),M.doors||"#8b3a22",R(U,xt+ut*(it/2+.12),.72,x+1.2).multiply(Ot(0,0,0,0,ut*1.45))])}$(H,U.l,x,w),o.push([dt(U.l+.3,6,.3),h,R(U,U.l/2,.02,x-3)]),o.push([dt(U.l+.2,.3,.3),b,R(U,U.l/2,.1,w)]);for(let X=x+.95+.24;X<w-.2;X+=.24){let it=0;for(let xt of[...Z,[U.l,U.l,0,9]])!(X>x+xt[2]&&X<x+xt[3])&&xt[0]<U.l||(xt[0]-it>.05&&o.push([dt(xt[0]-it,.025,.05),b,R(U,(it+xt[0])/2,.16,X)]),it=xt[1])}{let X=U===y.door.e?[[0,y.door.u-si/2-.2],[y.door.u+si/2+.2,U.l]]:[[0,U.l]];for(let[it,xt]of X)if(M.skirt){o.push([dt(xt-it,.92,.1),M.skirt,R(U,(it+xt)/2,.17,x+.46)]);for(let ut=it+.1;ut<xt;ut+=.2)o.push([dt(.06,.92,.05),"#7f807c",R(U,ut,.24,x+.46)])}if(M.stone&&U===y.door.e)for(let it of[-1,1])o.push([dt(1.3,2.9,.7),"#a58a68",R(U,y.door.u+it*(si/2+.85),.3,x+1.45)],...[0,1,2,3,4,5,6].map(xt=>[dt(.34+xt*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][xt%3],R(U,y.door.u+it*(si/2+.5+xt*5%4*.22),.68,x+.3+xt*.37)]));M.stone&&U===y.door.e&&o.push([dt(si+3.6,.22,1.9),b,R(U,y.door.u,.8,x+3)],[dt(si+3.4,.16,1.8),f,R(U,y.door.u,.8,x+3.2)])}if(y.roofY-w>.5&&(o.push([dt(U.l+.1,y.roofY-w,.2),_,R(U,U.l/2,.05,(y.roofY+w)/2)]),y.roofY-w>2.4))for(let X=2;X<U.l-1;X+=3.1)o.push([dt(1.7,1.3,.1),"#2c3f54",R(U,X,.13,w+1.6)]);for(let X=.3;X<U.l;X+=1.6)o.push([dt(.18,.2,1),b,R(U,X,.5,y.roofY-.12)])}let A=Dn.triangulateShape(y.pts.map(U=>b1(U[0],U[1])),[]),D=(U,Z,j,$,H)=>{let X=[],it=[];for(let ut of A)for(let wt of ut){let $t=y.pts[wt],pt=Math.hypot($t[0]-y.c[0],$t[1]-y.c[1]);X.push($t[0]+($t[0]-y.c[0])/pt*Z,U,$t[1]+($t[1]-y.c[1])/pt*Z),it.push(0,H,0)}let xt=new Te;xt.setAttribute("position",new Qt(X,3)),xt.setAttribute("normal",new Qt(it,3)),j.push([xt,$])};D(x,0,a,p,1),D(w,0,a,"#94775a",-1);let I=rc(y.real,y.pts,y.roofY);if(o.push(...I.out),I.flat&&(D(y.roofY,1,o,c,-1),D(y.roofY+.55,1.05,o,f,1)),I.flat)for(let U=0;U<y.pts.length;U++){let Z=X=>{let it=Math.hypot(X[0]-y.c[0],X[1]-y.c[1]);return[X[0]+(X[0]-y.c[0])/it*1.02,X[1]+(X[1]-y.c[1])/it*1.02]},j=Z(y.pts[U]),$=Z(y.pts[(U+1)%y.pts.length]),H=Math.hypot($[0]-j[0],$[1]-j[1]);o.push([dt(H,.56,.1),f,Ot((j[0]+$[0])/2,y.roofY+.28,(j[1]+$[1])/2,0,Math.atan2(-($[1]-j[1]),$[0]-j[0]))])}let P=[...y.edges].sort((U,Z)=>Z.l-U.l)[0],O=Math.atan2(-P.dz,P.dx);for(let U of y.items)U.kind==="table"&&a.push([Ae(.02,.02,.9,5),d,Ot(U.x,w-.45,U.z)],[Ae(.1,.24,.2,12),"#ffdf9e",Ot(U.x,w-.95,U.z)]);let F=y.door,W=F.e,z=y.rampEnd-Qn,T=(U,Z,j,$,H,X=0)=>o.push([$,H,R(W,F.u+U,Z,j).multiply(Ot(0,0,0,X))]);T(0,Qn/2,x-.1,dt(3.8,.2,Qn),S);for(let U of[-1.7,1.7])T(U,Qn-.15,x-1.6,dt(.2,3.1,.2),c);let B=Math.max(1,Math.round(z/.38));for(let U=0;U<B;U++)T(0,Qn+(U+.5)*z/B,x-(U+.5)*z/B*Iu-.1,dt(3.4,.2,z/B+.03),S);for(let U of[-1.85,1.85]){T(U,Qn/2,x+1,dt(.09,.09,Qn),b);for(let Z=.2;Z<=Qn;Z+=1.1)T(U,Z,x+.5,dt(.09,1,.09),b)}T(3.4,1.1,y.w.y(F.x+W.dx*3.4+W.ox*1.1,F.z+W.dz*3.4+W.oz*1.1)+1,dt(2.2,.1,.1),c);for(let U=0;U<7;U++)T(2.5+U*.3,1.2,y.w.y(F.x+W.dx*3.4+W.ox*1.1,F.z+W.dz*3.4+W.oz*1.1)+.85,dt(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][U],-.12);for(let U of y.items){let Z=Ot(U.x,x,U.z,0,U.ry),j=($,H,...X)=>a.push([$,H,Z.clone().multiply(Ot(...X))]);if(U.kind==="table"){j(dt(1.9,.07,.82),"#b98550",0,.76,0);for(let $ of[-.75,.75])j(dt(.1,.74,.6),c,$,.37,0);for(let $ of[-.72,.72]){j(dt(1.8,.06,.32),"#a87342",0,.46,$);for(let H of[-.7,.7])j(dt(.08,.44,.26),c,H,.22,$)}j(Ae(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),j(Ae(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(U.kind==="fire"){j(dt(2.6,1.6,.35),h,0,.8,-1*-.45);for(let H of[-1.02,1.02])j(dt(.56,1.35,.95),h,H,.67,0);j(dt(2.7,.5,1.05),"#837e76",0,1.55,0),j(dt(2.9,.12,1.2),c,0,1.86,0),j(dt(1.9,y.H-1.9,.8),h,0,1.9+(y.H-1.9)/2,0),j(dt(1.5,.1,.9),"#23201e",0,.05,0);for(let H of[-.2,0,.2])j(Ae(.075,.075,.95,8),"#2d1c12",H*.4,.18+Math.abs(H)*.3,H,0,0,Math.PI/2+H);j(dt(3,.02,2),"#7c2620",0,.015,-2)}if(U.kind==="bar"){j(dt(U.w,1.02,.6),"#5c3a22",0,.51,0),j(dt(U.w+.2,.07,.8),"#c08c55",0,1.06,0),j(dt(U.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),j(dt(U.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let $=-U.w*.4;$<U.w*.4;$+=.32)j(Ae(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round($*7))%4],$,1.87,1.55),j(Ae(.06,.05,.11,10),"#f4f1ea",$,2.25,1.55);j(dt(.5,.42,.4),"#b9bec2",U.w*.28,1.3,.1);for(let $ of[-.3,-.1,.1])j(Ae(.05,.042,.1,10),"#e9e4d8",$,1.15,-.12);for(let $=-U.w*.4;$<=U.w*.4;$+=.8)j(Ae(.17,.17,.06,12),c,$,.74,-.85),j(Ae(.03,.03,.72,6),d,$,.37,-.85)}}this.sign(y,e),this.flame(y,e)}let v=new ce(Ge(o),i),m=new ce(Ge(a),r);v.frustumCulled=m.frustumCulled=!1,this.group.add(v,m),this.casters.push(v,m);let g=new ce(Ge(l),new xe({glslVersion:Re,side:ge,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));g.frustumCulled=!1,g.renderOrder=3,this.group.add(g),this.people=[0,1,2,3,4,5].map(y=>{let M=new yi(e,n,{outfit:fs[(y*3+2)%fs.length],tone:(y*.31+.1)%1,hair:y%2,low:!0});return M.gear(!1),M.indoor(1),M.root.visible=!1,this.group.add(M.root),M}),this.at=null}inner(t,e){return new xe({glslVersion:Re,side:ge,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye}${Li} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new Ss(n);r.anisotropy=8;let o=t.door.e,a=new ce(new fi(4.2,.66),new xe({glslVersion:Re,side:ge,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Ye} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new ce(new fi(1.15,.95),new xe({glslVersion:Re,side:ge,transparent:!0,depthWrite:!1,blending:vo,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(w1,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let o=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!o,o&&(i.root.position.set(o[0],n.fy,o[1]),i.root.rotation.y=o[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},wc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let o=r.floor(t,e);return r.in(t,e)||o>i?o:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?dp:up);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,o=t.z-Math.cos(this.yaw)*this.v*n,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,d=>{let v=r-this.w.tx[d],m=o-this.w.tz[d],g=Math.hypot(v,m),y=.65;g<y&&g&&(r+=v/g*(y-g),o+=m/g*(y-g))});for(let d of this.w.info.buildings)!Vo[d.name]&&Ps(r,o,d.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(ke-12,Math.max(12,r)),t.z=Math.min(ke-12,Math.max(12,o));let u=this.ground(t.x,t.z);this.y+=(u-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(u-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=wu(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(d,v)=>this.ground(d,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let f=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(f-(t.walkAmt||0))*Math.min(1,n*10)}};var Tc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new Te;n.setAttribute("position",this.pa=new Je(this.p,3)),n.setAttribute("aL",this.la=new Je(this.l,2)),this.mesh=new Kr(n,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${Ye} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:n,v:i,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},Ac=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),o=[];for(let l=0;l<n*2;l++){let c=l*4;o.push(c,c+1,c+2,c+2,c+1,c+3)}let a=this.g=new Te;a.setAttribute("position",this.pa=new Je(i,3).setUsage(mi)),a.setAttribute("aA",this.aa=new Je(r,2).setUsage(mi)),a.setIndex(o),this.mesh=new ce(a,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,side:ge,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,o,a,l){let c=[e-r*a,n,i-o*a,e+r*a,n,i+o*a],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let u=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],u*12),this.A.set([0,h.str,1,h.str,0,l,1,l],u*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},Ec=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;let u=e.createGain();return u.gain.value=0,c.connect(h).connect(u).connect(this.out),c.start(0,Math.random()*3),{l:h,g:u}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e,n=0){if(!this.c)return;let i=t.speed,r=e?0:1,o=t.air?0:1;this.set(this.wind,Math.min(.6,r*((i/34)**1.7*.55+.015)+n*.3),220+r*i*26+n*260),this.set(this.glide,r*o*Math.min(.13,i*.006)*Math.min(1.6,t.load),700+i*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+i*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,n.currentTime),o.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var Vn=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],T1={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Ep=[.94,.34],Cc=[28,17,28],Go=class{constructor(t="Sunny"){this.i=Math.max(0,Vn.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=Vn[this.i].slice(2),this.clock=0,this.news=null}get name(){return Vn[this.i][0]}go(t){let e=this.name;this.i=t%Vn.length,this.t=0,this.name!==e&&(this.news=T1[this.name]||null)}skip(){let t=this.i;do t=(t+1)%Vn.length;while(!["Sunny","Snow","Blizzard"].includes(Vn[t][0])||Vn[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}at(t,e){for(t%=Vn.length,e=Math.max(0,e)%3e3;e>Vn[t][1];)e-=Vn[t][1],t=(t+1)%Vn.length;t!==this.i&&this.go(t),this.t=e}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>Vn[this.i][1]&&this.go(this.i+1);let n=Vn[this.i].slice(2),i=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(n[o]-this.now[o])*i;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Go.CYCLE=Vn;var Rc=class{constructor(t,e){let n=new pi,i=new Float32Array(e*4),r=7;for(let o=0;o<i.length;o++)i[o]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new Qt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new xn(i,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new V},uVel:{value:new V},uRes:{value:new Ct(1,1)}},this.last=new V(1e9,0,0),this.cv=new V,this.wind=new V,this.mesh=new ce(n,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,side:ge,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${Cc.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${Ye} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,i,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!i,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(Ep[0]*l,-1.5-l*.1,Ep[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%Cc[0],c.y%Cc[1],c.z%Cc[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},Cp=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var Rp=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["breck","How many peaks have you skied today?",["Just one.","Four more to go!"],["All five!","Your legs must be jelly."],["I lost count.","That\u2019s how you know it\u2019s a good day."]],["breck","Have you been up the Imperial?",["Yes! It\u2019s so high.","I could hardly breathe up there."],["Not yet.","Go when it\u2019s sunny. You can see forever."],["Is it scary?","Only if you look down."]],["breck","Peak 8 or Peak 9?",["Peak 8!","Straight to the park, then."],["Peak 9!","Nice long cruisers. Good pick."],["Peak 10!","Ooh, somebody likes it steep."]],["breck","Did you see the jumps in Freeway?",["I hit one!","And you\u2019re still in one piece!"],["They\u2019re huge.","Start small. Everybody does."],["Just watching.","Best show on the mountain."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],Ip=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,Pp=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]],Tr=["Follow me!","Wait for me!","Race you to the bottom!","Let\u2019s take the lift","Lodge break?","Nice one!","Are you okay?","Yes!","No, thanks","That was awesome!","Which way?","Let\u2019s hit a jump","Let\u2019s ski moguls","I\u2019m stuck!","Ha ha ha!","Good run!"];var Ho=Rp.filter(s=>s[0]===Zi||!Object.hasOwn(pr,s[0])&&(Zi==="abasin"||!Ip.test(JSON.stringify(s)))).map(s=>s[0]===Zi?["any",...s.slice(1)]:s),Lu=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=Ho.map((l,c)=>c).filter(l=>t.includes(Ho[l][0]));if(!e.length)return null;let n=t.find(l=>["crash","air","fast"].includes(l)),i=e.filter(l=>!n||Ho[l][0]===n),r=i.filter(l=>!this.said.includes(l));r.length&&(i=r);let o=i.flatMap(l=>Ho[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),Ho[a]}answer(t){return t[this.rnd()*t.length|0]}},Lp=s=>2.6+s.length*.06,Ic=class{constructor(t,e,n,i){this.root=t,this.panel=e,this.button=n,this.touch=i,this.mouth=new Lu,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new V,n.onclick=()=>this.key()}bubble(t,e,n,i){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(n?" me":i?" pal":""),i){let l=document.createElement("b");l.textContent=i,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:Lp(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",Pp.map(([e,n])=>[e,this.mouth.answer(n)]),t)}show(t,e,n){this.open={replies:e,who:n,t:14};let i=this.panel;i.replaceChildren();let r=document.createElement("p");r.textContent=t,i.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let c=document.createElement("i");c.textContent=a+1,l.append(c)}l.append(o),l.onclick=()=>this.choose(a),i.append(l)}),i.hidden=!1,n.hold&&n.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[n,i]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,n),!0):(this.bubble(this.me,n,!0),this.next={who:e.who,text:i,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,n){this.event&&(this.event.t-=t)<-4&&(this.event=null);let i=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||i&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=i?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...n,...r.tags,...i?[i]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:Lp(o[1])+5},i&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,n,i){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),c=l.distanceTo(e.position);l.project(e);let h=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&c<60;if(o.el.style.opacity=h?Math.min(1,o.t*3):0,!h)return!0;let u=o.w||=o.el.offsetWidth,p=o.h||=o.el.offsetHeight,f=Math.max(.72,Math.min(1,14/c)),d=Math.min(n-u*f/2-8,Math.max(u*f/2+8,(l.x*.5+.5)*n)),v=Math.min(i-60,Math.max(p*f+58,(-l.y*.5+.5)*i));for(let m of r)Math.abs(m[0]-d)<(m[2]+u*f)/2&&Math.abs(m[1]-v)<(m[3]+p*f)/2+6&&(v=m[1]-m[3]/2-p*f/2-12);return r.push([d,v,u*f,p*f]),o.el.style.transform=`translate(${d|0}px,${v|0}px) translate(-50%,-100%) scale(${f.toFixed(2)})`,!0})}};var Wo=(s,t,e)=>Math.min(e,Math.max(t,s)),Du=s=>Math.atan2(Math.sin(s),Math.cos(s)),A1=.2,Gn={air:1,down:2,onFoot:4,skating:8,tuck:16,brake:32,grab:64,ride:128,away:256},Uu=["x","y","z","yaw","vx","vy","vz","leg","lean","edge","crouch","slip","carve","flip","walk","walkV","walkAmt","hard"],Nu=s=>Math.round((s||0)*1e3)/1e3;function E1(s,t,e,n,i){let r=0;for(let o of["air","onFoot","skating"])s[o]&&(r|=Gn[o]);for(let o of["tuck","brake","grab"])t[o]&&(r|=Gn[o]);return s.down>0&&(r|=Gn.down),n&&(r|=Gn.ride),i&&(r|=Gn.away),[r,Nu(e%9e4),n?n.lift*8+n.k:0,n?Nu(n.s):0,...Uu.map(o=>Nu(o==="walk"?(s.walk||0)%1:o==="yaw"?Du(s.yaw):o==="flip"?Du(s.flip||0):s[o]))]}var Fu=class{constructor(){this.q=[],this.off=null,this.s={n:[0,1,0],wedge:0},this.inp={}}add(t,e){if(!Array.isArray(t)||t.length!==4+Uu.length||!t.every(Number.isFinite))return!1;let n=e-t[1];(this.off===null||Math.abs(n-this.off)>5)&&(this.off=this.use=n,this.q=[]),this.off=n<this.off?n:this.off+(n-this.off)*.02;let i=this.q.at(-1);return i&&t[1]<=i[1]?!1:(this.q.push(t),this.q.length>40&&this.q.shift(),this.heard=e,!0)}at(t){let e=this.q;if(!e.length)return null;let n=Wo(t-(this.saw??t),0,.1)*.08;this.saw=t,this.use+=Wo(this.off-this.use,-n,n);let i=t-this.use-A1;for(;e.length>2&&e[1][1]<=i;)e.shift();let r=e[0],o=e.length>1?e[1]:r,a=this.s,l=o[1]-r[1],c=Math.hypot(o[4]-r[4],o[6]-r[6])>6+45*l,h=o===r?0:c?i>=o[1]?1:0:Wo((i-r[1])/l,0,1),u=h<1?r:o,p=u[0];Uu.forEach((d,v)=>{let m=r[4+v],g=o[4+v];a[d]=d==="yaw"||d==="flip"?m+Du(g-m)*h:d==="walk"?m+(((g-m)%1+1.5)%1-.5)*h:m+(g-m)*h});let f=Wo(i-o[1],0,.35);f&&h===(o===r?0:1)&&!(p&Gn.ride)&&(a.x+=a.vx*f,a.y+=a.vy*f,a.z+=a.vz*f),a.air=!!(p&Gn.air),a.onFoot=!!(p&Gn.onFoot),a.skating=!!(p&Gn.skating),a.down=p&Gn.down?1:0;for(let d of["tuck","brake","grab"])this.inp[d]=!!(p&Gn[d]);return a.speed=t-this.heard>1.5?0:Math.hypot(a.vx,a.vy,a.vz),a.brakeSide=Math.sign(a.edge)||1,this.ride=p&Gn.ride?{lift:u[2]>>3,k:u[2]&7,s:r[2]===o[2]&&r[0]&o[0]&Gn.ride?r[3]+(o[3]-r[3])*h:u[3]}:null,this.away=!!(p&Gn.away)||t-this.heard>4,a}},Ou=class{constructor(t,e,n){Object.assign(this,{url:t,getPass:e,on:n,ws:null,code:null,tries:0})}async open(t){let e=this.turn={};clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null);let n=null;try{n=await this.getPass()}catch{}if(this.turn!==e)return;if(n&&n.noTime)return this.code=null,this.on.stop("No play time left today");let i;try{i=this.ws=new WebSocket(this.url+"/"+(n&&n.pass?"?pass="+encodeURIComponent(n.pass):""))}catch{return this.lost()}let r=setTimeout(()=>i.close(),15e3);i.onopen=()=>{clearTimeout(r),this.say(t())},i.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a.type==="party"&&(this.code=a.code,this.tries=0),a.type==="no"&&(this.code=null,this.close()),a.type==="timeup"&&(this.up=!0),this.on.message(a)},i.onclose=o=>{if(clearTimeout(r),clearInterval(this.fresh),this.ws===i){if(this.ws=null,o.code===4003||this.up)return this.code=null,this.up=!1,this.on.stop("Play time is up for now");this.lost(t)}},n&&n.pass&&(this.fresh=setInterval(async()=>{let o=await this.getPass();o&&o.pass&&this.say({type:"renew",pass:o.pass})},6e5))}lost(t){if(this.code&&this.tries<6){this.on.wait();let e=this.turn;setTimeout(()=>{this.turn===e&&this.code&&this.open(this.again)},800*2**this.tries++)}else this.code=null,this.on.stop(this.tries?"The connection was lost":"Could not connect. Try again in a moment")}say(t){this.ws&&this.ws.readyState===1&&this.ws.bufferedAmount<65536&&this.ws.send(JSON.stringify(t))}close(){this.turn={},this.code=null,clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null)}},nn=(s,t,e)=>{let n=document.createElement(s);return t!==void 0&&(n.textContent=t),e&&(n.className=e),n},Pc=class{constructor(t){this.g=t,this.pals=new Map,this.busy="",this.sent=0,this.said=0,this.now=()=>performance.now()/1e3;let e=this.link=new Ou(t.url,t.getPass,{message:n=>this.hear(n),stop:n=>{this.end(),this.busy=n,t.toast(n),this.show()},wait:()=>{this.busy="Lost the connection. Trying again\u2026",this.show()}});e.again=()=>({type:"join",code:e.code,look:t.look()}),this.up=new V,this.fw=new V,this.rt=new V,this.m=new se,this.v=new V,this.q=new Le,this.show()}get on(){return!!this.link.code}start(){this.link.code=null,this.link.tries=0,this.busy="Starting a party\u2026",this.show(),this.link.open(()=>({type:"make",m:this.g.mountain,look:this.g.look(),wx:this.g.sky.i}))}join(t){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)return this.busy="A code has five letters",this.show();this.link.code=null,this.link.tries=0,this.busy="Joining\u2026",this.show(),this.link.open(()=>({type:"join",code:t,look:this.g.look()}))}leave(){this.link.say({type:"leave"}),this.link.close(),this.end(),this.busy="",this.show()}end(){for(let t of[...this.pals.keys()])this.drop(t);this.wx=null,this.g.lifts.held=null,this.follow=!1}hear(t){let e=this.g;if(t.type==="party"){if(t.m!==e.mountain){let n=t.code;return this.link.close(),e.change(t.m,n)}for(let n of[...this.pals.keys()])this.drop(n);t.who.forEach(n=>this.add(n)),this.wx={i:t.wx.i,at:this.now()-t.wx.t},this.busy="",this.sent=0,this.was||(this.follow=t.who.length>0),this.was=t.code,e.begin(),this.show()}else if(t.type==="no")this.busy=t.why==="full"?"That party is full (8 skiers)":"No party has that code. Check the letters",this.was=null,this.show();else if(t.type==="in")this.drop(t.id),this.add(t),e.toast(t.name+" is here","They joined your party"),this.show();else if(t.type==="wx")this.wx={i:t.i,at:this.now()-t.t};else{let n=this.pals.get(t.id);if(!n)return;t.type==="s"?n.track.add(t.d,this.now()):t.type==="say"&&Tr[t.i]?e.talk.bubble(n.who,Tr[t.i],!1,n.name):t.type==="look"?n.h.look(wr(t.look)):t.type==="out"&&(this.drop(t.id),e.toast(n.name+" left",""),this.show())}}add(t){let e=this.g,n=e.make(wr(t.look)),i={id:t.id,name:String(t.name).slice(0,20),h:n,track:new Fu,tag:nn("div","","tag"),up:new V(0,1,0)};n.root.visible=!1,e.scene.add(n.root),e.casters.add(n.shadow),e.tags.append(i.tag),i.who={id:"p"+t.id,at:()=>i.here&&this.pals.has(i.id)?[n.root.position.x,n.root.position.y+(i.track.ride?1.7:2.05),n.root.position.z]:null},this.pals.set(t.id,i)}drop(t){let e=this.pals.get(t);e&&(this.g.scene.remove(e.h.root),this.g.casters.remove(e.h.shadow),e.h.mat.dispose(),e.h.dmat.dispose(),e.tag.remove(),this.pals.delete(t))}say(t){!this.on||!Tr[t]||this.now()-this.said<.7||(this.said=this.now(),this.link.say({type:"say",i:t}),this.g.talk.bubble(this.g.talk.me,Tr[t],!0))}sky(t){this.on&&(this.wx={i:t,at:this.now()},this.link.say({type:"wx",i:t}))}send(t,e,n,i){if(!this.on)return;let r=this.now(),o=i||!n&&t.speed<.05&&!(t.walkAmt>.02)&&!(t.down>0);r-this.sent<(o?.5:n?.2:1/13)||(this.sent=r,this.link.say({type:"s",d:E1(t,e,r,n,i)}))}step(t,e,n,i,r){let o=this.g,a=this.now(),l=new Set,c=[];this.wx&&o.sky.at(this.wx.i,a-this.wx.at);for(let h of this.pals.values()){let u=h.track.at(a),p=h.h,f=p.root;if(h.here=!!u,f.visible=!!u,!u){p.sync(),h.tag.style.opacity=0;continue}let d=h.track.ride,v=d&&o.lifts.lifts[d.lift];if(d&&!v)continue;if(v){let R=v.total/v.n;if(h.L!==v||Math.abs(o.lifts.chairU(v,h.i)-d.s)>R*.8){let P=1e9;for(let O=0;O<v.n;O++){let F=Math.abs(o.lifts.chairU(v,O)-d.s);F<P&&(P=F,h.i=O)}h.L=v}h.k=Math.min(d.k,v.seats-1),l.add(o.lifts.lifts.indexOf(v)+":"+h.i+":"+h.k);let A=o.lifts.chairU(v,h.i),D=o.lifts.at(v,A,1),I=o.lifts.seat(v,h.i,h.k);u.x=D[0]-v.dz*I,u.z=D[2]+v.dx*I,u.y=D[1]-xr-.02+(1-p.scale)*.43,u.yaw=Math.atan2(v.dx,-v.dz),u.n=[0,1,0],u.lean=u.edge=u.flip=0,u.leg=.9}else h.L=null,!u.air&&!u.onFoot?o.world.normal(u.x,u.z,.5,u.n):u.n=[0,1,0];this.up.set(...u.n),h.up.lerp(this.up,1-Math.exp(-t*(u.air?2:12))).normalize();let m=this.fw.set(Math.sin(u.yaw),0,-Math.cos(u.yaw));m.addScaledVector(h.up,-m.dot(h.up)).normalize(),this.rt.crossVectors(m,h.up),f.quaternion.setFromRotationMatrix(this.m.makeBasis(this.rt,h.up,this.v.copy(m).negate())),f.position.set(u.x,u.y+(u.onFoot?0:.02),u.z),u.flip&&!v&&(this.q.setFromAxisAngle(this.v.set(1,0,0),-u.flip),f.quaternion.multiply(this.q),f.position.addScaledVector(h.up,.85).sub(this.v.set(0,.85,0).applyQuaternion(f.quaternion))),p.gear(!u.onFoot),p.update(u,h.track.inp,t,!!v),p.tumble(u,t,o.world,Math.max(4,u.hard||6)),p.sync();let g=Math.hypot(u.x-r.x,u.z-r.z);h.d=g,p.shadow.visible=g<75,!v&&!h.track.away&&c.push(u);let y=this.v.set(u.x,u.y+2.25,u.z).project(e),M=y.z>1,_=M||Math.abs(y.x)>.94,b=_?(M?-y.x:y.x)>0?n-14:14:(y.x*.5+.5)*n,S=_?i*.42+[...this.pals.keys()].indexOf(h.id)*26:Wo((-y.y*.5+.5)*i,92,i-130),x=o.talk.b.some(R=>R.who===h.who),w=(_&&b<n/2?"\u2039 ":"")+h.name+(h.track.away?" (away)":g>25?" "+(g<1e3?Math.round(g/5)*5+" m":(g/1e3).toFixed(1)+" km"):"")+(_&&b>n/2?" \u203A":"");h.text!==w&&(h.tag.textContent=h.text=w),h.tag.style.opacity=x&&!_?0:1,h.tag.style.transform=`translate(${b|0}px,${S|0}px) translate(${_?b>n/2?"-100%":"0":"-50%"},-100%)`}if(o.lifts.held=l.size?l:null,this.spots=c,this.follow){let h=[...this.pals.values()].find(u=>u.here&&!u.track.away);h&&(this.follow=!1,o.goTo(h))}(this.tick=(this.tick||0)-t)<0&&(this.tick=.7,this.far())}seatBy(t){for(let e of this.pals.values())if(e.here&&e.L===t&&this.g.lifts.chairU(t,e.i)<70){let n=this.free(e);if(n>=0)return{i:e.i,k:n,s:e.track.ride.s}}return null}free(t){let e=this.g.lifts.lifts.indexOf(t.L),n=t.L.seats,i=this.g.lifts.held;for(let r of[t.k+1,t.k-1,t.k+2,t.k-2,t.k+3,t.k-3])if(r>=0&&r<n&&!(i&&i.has(e+":"+t.i+":"+r)))return r;return-1}far(){for(let t of this.pals.values())t.row&&(t.row.textContent=t.here?t.track.away?"Away":t.track.ride?"On the lift":t.track.s.onFoot?"On foot":t.d<25?"Right here":t.d<1e3?Math.round(t.d/10)*10+" m away":(t.d/1e3).toFixed(1)+" km away":"Getting ready")}toggle(t=this.g.panel.hidden){this.g.panel.hidden=!t,t&&this.show()}show(){let t=this.g.panel,e=t.querySelector("input"),n=e?e.value:"",i=[],r=nn("button","\u2715","shut");if(r.setAttribute("aria-label","Close"),r.onclick=()=>this.toggle(!1),this.on){let o=nn("div",void 0,"pals"),a=nn("div",void 0,"says"),l=nn("button","Leave the party","bye");for(let c of this.pals.values()){let h=nn("div"),u=nn("div"),p=nn("button","Go there");u.append(nn("b",c.name),c.row=nn("small")),p.onclick=()=>{c.here&&this.g.goTo(c)},h.append(u,p),o.append(h)}Tr.forEach((c,h)=>{let u=nn("button");!this.g.touch&&h<9&&u.append(nn("i",h+1)),u.append(c),u.onclick=()=>{this.say(h),this.g.touch&&this.toggle(!1)},a.append(u)}),l.onclick=()=>{this.was=null,this.leave()},i.push(nn("h2","Your party"),nn("div",this.link.code,"code"),nn("p",this.pals.size?"Friends join with this code.":"Tell your friends this code. They press Ski with friends and type it."),o,a,l)}else{let o=nn("button","Start a party","big"),a=nn("div",void 0,"type"),l=nn("input"),c=nn("button","Join");l.maxLength=7,l.placeholder="Code",l.autocomplete="off",l.spellcheck=!1,l.setAttribute("aria-label","Party code"),l.value=n,l.oninput=()=>{l.value=l.value.toUpperCase()},a.append(l,c);let h=()=>{l.blur(),this.was=null,this.join(l.value)};c.onclick=h,l.onkeydown=u=>{u.key==="Enter"&&h()},o.onclick=()=>{this.was=null,this.start()},i.push(nn("h2","Ski together"),nn("p","Start a party and tell your friends the code. Or type the code a friend gave you."),o,a)}this.busy&&i.splice(1,0,nn("p",this.busy,"note")),t.replaceChildren(r,...i),this.far()}};var C1={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function Np(s){let t={zones:[],signs:[]};for(let e of s.info.runs){let n=C1[e.name];if(!n)continue;let i=e.line;if(i.length<2)continue;s.base(...i[0])<s.base(...i.at(-1))&&(i=[...i].reverse());let r=gi(i),o=n[0]*r,a=n[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:i,a:o,b:a});let l=(u,p,f)=>{let d=qe(i,u),v=qe(i,Math.min(r,u+8)),m=Math.hypot(v[0]-d[0],v[1]-d[1])||1,g=(v[0]-d[0])/m,y=(v[1]-d[1])/m;for(let M of[f,f+2.5,f-2.5,f+5]){let _=d[0]-y*M*p,b=d[1]+g*M*p,S=!1;if(s.eachTree(_,b,3,x=>{Math.hypot(s.tx[x]-_,s.tz[x]-b)<2.4&&(S=!0)}),(s.info.lifts.some(x=>[x.line[0],x.line.at(-1)].some(w=>Math.hypot(w[0]-_,w[1]-b)<14))||Math.hypot(...s.slope(_,b,3))>.7||t.signs.some(x=>Math.hypot(x.x-_,x.z-b)<14)||s.nearestLodge&&s.nearestLodge(_,b))&&(S=!0),!S){t.signs.push({x:_,z:b,dx:g,dz:y});return}}},c=Math.min(o+14,a-10);l(c,-1,4.6),l(c+9,1,4.6);let h=-1;for(let u=c+150;u<a-40;u+=150)l(u,h=-h,6.5)}return t.in=(e,n)=>{for(let i of t.zones)for(let r=i.a;r<=i.b;r+=10){let o=qe(i.l,r);if(Math.hypot(o[0]-e,o[1]-n)<16)return i}return null},t.near=(e,n)=>{for(let i of t.signs)if((i.x-e)**2+(i.z-n)**2<4.4)return!0;return!1},t.hit=(e,n,i,r)=>t.signs.find(o=>{let a=(h,u)=>(h-o.x)*o.dx+(u-o.z)*o.dz,l=a(e,n),c=a(i,r);return l*c<=0&&l!==c&&Math.abs(-(i-o.x)*o.dz+(r-o.z)*o.dx)<Lc/2})||null,t}var Lc=2.7;function Dp(s,t,e){let n=new Xe,i=[],r=[];for(let a of s.slow.signs){let l=s.y(a.x,a.z),c=Math.atan2(-a.dx,-a.dz);for(let h of[-1,1]){let u=a.x-a.dz*h*Lc/2,p=a.z+a.dx*h*Lc/2,f=s.y(u,p);i.push([Ae(.022,.028,2.7,7),"#c9a767",Ot(u,f+.85,p)],[Ae(.045,.045,.3,8),"#e4561b",Ot(u,l+2.18,p)])}for(let h of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(c+h)*.03,l+1.42,a.z+Math.cos(c+h)*.03,c+h,Lc])}if(!i.length)return n;let o=new ce(Ge(i),Tn(t,e));return o.frustumCulled=!1,n.add(o,Is(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),n.solid=[o],n}var St=s=>document.getElementById(s),Nc=3.28084,Up=2.23694,Xo=(s,t,e)=>Math.min(e,Math.max(t,s)),ps=new URLSearchParams(location.search),Ui=matchMedia("(pointer: coarse)").matches,R1=ps.get("q")==="low",ji=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,Ki={points:0,speed:0,air:0,runs:0},_i=wr(null),qo=()=>{},Fp=()=>{ji&&Promise.resolve(ji.save({best:Ki,look:_i})).catch(()=>{})};ji&&ji.load().then(s=>{s&&s.best&&(Ki={...Ki,...s.best}),s&&s.look&&(Object.assign(_i,wr(s.look)),qo())}).catch(()=>{});St("blurb").textContent=On.blurb;St("area").textContent=On.name;St("mtns").replaceChildren(...Object.entries(pr).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===Zi),e.onclick=()=>{if(s===Zi)return;let n=new URL(location.href);n.searchParams.set("m",s),location.replace(n)},e}));async function I1(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=ps.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!Ui&&!R1&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Sp(e);let i=new ec({canvas:St("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=Ms,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await Yf(L=>{St("bar").style.width=L*85+"%"});await new Promise(L=>setTimeout(L,30));let o=new Cn(62,1,.12,26e3),a=new is,l=new is,c=n?2048:1024,h=42,u=new gn(c,c,{depthTexture:new di(c,c,Jn),colorBuffer:!0}),p=new cs(-h,h,h,-h,1,260),f=new se;p.layers.set(1),u.depthTexture.minFilter=u.depthTexture.magFilter=ze;let d=new V(...r.info.sun).normalize(),v={uSun:{value:d},uEye:{value:new V},uTime:{value:0},tShadow:{value:u.depthTexture},uShadowM:{value:f},uShadowOn:{value:1},uWx:{value:new Ve}},m=new cc(i,r,v,n,e),g=m.uniforms.tLight;St("bar").style.width="92%",await new Promise(L=>setTimeout(L,30));let y=new hc(r,v,g,n),M=new lc(r,v,g),_=new yi(v,g,{look:_i,low:e}),b=new bc(r,v,g),S=new wc(r,b),x=new yi(v,g,{look:_i,low:!0}),w=new Mc(r,v,g,l,e?3:n?28:13),R=new Tc(v),A=new Ac(v,g),D=new Ec,I=new Go(ps.get("weather")||"Sunny"),P=new Rc(v,e?700:n?9e3:3500),O=!1;r.ropes=cp(r),r.slow=Np(r),r.liftHit=(L,k)=>M.hit(L,k),M.riders=w.riders,w.first=!0;let F=hp(r,v,g),W=Dp(r,v,g);x.planted(),qo=()=>{_.look(_i),x.look(_i),x.planted()},e&&(v.uShadowOn.value=0,y.near=y.u.uNear.value=14,y.reach=520),a.add(F,W,w.group,op(v),m.far,m.mesh,A.mesh,Kf(r,v,g,Vo),Qf(r,v,g),b.group,x.root,M.group,y.group,_.root,R.mesh,P.mesh),l.add(y.caster,_.shadow),y.caster.layers.set(1),b.casters.forEach(L=>L.layers.enable(1)),x.root.visible=!1;for(let L of[...M.solid,...F.solid,...w.solid,...W.solid||[]])L.layers.enable(1);a.traverse(L=>L.layers.enable(0)),w.shades.forEach(L=>L.layers.set(1));let z=new xe({glslVersion:Re,side:ge,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new vr(r),B={},U=new Set,Z={x:0,on:!1},j={},$="menu",H=0,X=null,it=null,xt=!1,ut=0,wt=new V,$t=new V(0,0,-1),pt=!0,Ht=0,te=null,J=!1;T.easy=!0;let st=()=>{B.x=T.x,B.y=T.y,B.z=T.z,B.yaw=T.yaw};function ct(L,k,K,rt){T.reset(L,k,K),st(),pt=!0,X=null,T.onFoot&&ve(),A.lift(),it={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:rt},$="ski",It(!1),St("card").hidden=!0}function Et(L){let k=L.line;r.base(...k[0])<r.base(...k.at(-1))&&(k=[...k].reverse());let K=k[0],rt=k[1];for(let Mt of k)if(Math.hypot(Mt[0]-K[0],Mt[1]-K[1])>14){rt=Mt;break}ct(K[0],K[1],Math.atan2(rt[0]-K[0],-(rt[1]-K[1])),L.name)}function _t(L){ct(L.start[0],L.start[1],Math.atan2(L.dir[0],-L.dir[1]),L.name)}function Zt(L){let k=L.door.e,K=L.rampEnd+3.5;ct(L.door.x+k.ox*K,L.door.z+k.oz*K,Math.atan2(-k.ox,k.oz),null),it=null,ue()}function Xt(L){let k=L.line.at(-1),K=null;for(let rt of r.info.runs)if(rt.d==="easy"||rt.d==="intermediate"){let Mt=gi(rt.line);for(let Gt=0;Gt<Mt;Gt+=5){let Dt=qe(rt.line,Gt),yt=Math.hypot(Dt[0]-k[0],Dt[1]-k[1]);if(yt>260||K&&yt>K.d||yt<14)continue;let Yt=r.slope(Dt[0],Dt[1],9),Lt=Math.hypot(...Yt);Lt>.17&&Lt<.5&&(K={d:yt,c:Dt,g:Yt})}}K||(K={c:[k[0]+L.dx*9-L.dz*6,k[1]+L.dz*9+L.dx*6]},K.g=r.slope(K.c[0],K.c[1],14)),ct(K.c[0],K.c[1],Math.atan2(-K.g[0],K.g[1]),null)}let fe=0;function ue(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,S.start(T),_.gear(!1);let L=Math.cos(T.yaw),k=Math.sin(T.yaw);x.root.visible=!0,x.root.position.set(T.x+L*.9,T.y,T.z+k*.9),x.root.rotation.y=-T.yaw,A.lift(),pt=!0}function ve(){T.onFoot=!1,T.walkAmt=0,_.gear(!0),x.root.visible=!1,pt=!0}function q(){if($!=="ski"||X)return;if(!T.onFoot)return ue();let L=b.near(T.x,T.z,1);if(L&&(L.in(T.x,T.z)||L.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return Ut("Skis go on outside","Walk back out to the snow");let k=T.yaw,K=T.x,rt=T.z;ve(),T.reset(K,rt,k),st()}let He=()=>{if(!T.onFoot)return null;let L=b.near(T.x,T.z,1);return L&&L.in(T.x,T.z)&&Math.hypot(L.bar[0]-T.x,L.bar[1]-T.z)<3.8?L:null},pe=()=>{let L=(...Gt)=>Gt.some(Dt=>U.has(Dt))?1:0,k=L("ArrowLeft","KeyA"),K=L("ArrowRight","KeyD"),rt=L("ArrowUp","KeyW")||j.tuck,Mt=L("ArrowDown","KeyS")||j.brake;return{steer:Xo(K-k+Z.x,-1,1),tuck:!!rt,brake:!!Mt&&!T.air,jump:!!(L("Space")||j.jump),grab:!!(L("ShiftLeft","ShiftRight","KeyG")||j.grab),walk:(rt?1:0)-(Mt?.7:0),flip:T.air?(rt?1:0)-(Mt?1:0):0}},Ee={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},bt=0,Ne=!1,Ut=(L,k="",K)=>{St("toast").innerHTML="";let rt=document.createElement("b"),Mt=document.createElement("span");rt.textContent=L,Mt.textContent=k,St("toast").append(rt,Mt),St("toast").className=K?"on bad":"on",bt=2.4};function ie(){for(let L of T.events){if(L.type==="crash"){Ut(L.why,"",!0),D.hit(.6,90),Ht=.18,it&&it.crashes++,dn.note("crash");for(let k=0;k<40;k++)N(2,.11)}if(L.type==="duck"){let k=r.ropes.inside(T.x,T.z);Ut(k?"Under the rope":"Outside the ski area",k?"":"No ski patrol out here. In real life, use a gate")}if(L.type==="pop"&&D.hit(.15,300),L.type==="land"){D.hit(Math.min(.8,.1+L.hit*.07)),Ht=Math.min(.3,L.hit*.03);for(let Mt=0;Mt<Math.min(60,L.hit*8);Mt++)N(1.4+L.hit*.2,.1);let k=[];L.switch&&k.push("switch"),L.spin>=180&&k.push(L.spin),L.flips&&k.push((L.flips>1?"double ":"")+(L.back?"backflip":"front flip")),L.grab>.25&&k.push("grab");let K=Math.round((L.air*100+L.spin*.9+L.flips*450+(L.grab>.25?80+L.grab*90:0))*(L.clean?1.25:1)*(L.switch?1.1:1)*(Ne?1.1:1)/10)*10,rt=k.join(" ").replace(/^./,Mt=>Mt.toUpperCase());it&&!it.done&&(it.points+=K,it.air=Math.max(it.air,L.air),K>it.trick&&(it.trick=K,it.bestTrick=rt||"Straight air")),K>=220&&dn.note("air"),(L.air>.55||k.length)&&Ut(rt||(L.dist*Nc|0)+" ft air",`${L.air.toFixed(1)} s \xB7 ${L.dist*Nc|0} ft \xB7 +${K}`)}}T.events.length=0}let N=(L,k)=>R.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*L*2,T.vy*.3+Math.random()*L*1.3,T.vz*.35+(Math.random()-.5)*L*2,k);function E(){it.done=!0,Ne=!1;let L=it.y0-T.y,k=it.top*Up;Ki={points:Math.max(Ki.points,it.points),speed:Math.max(Ki.speed,k),air:Math.max(Ki.air,it.air),runs:Ki.runs+1},Fp(),ji&&it.points>0&&Promise.resolve(ji.submitScore(it.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let K=[["Vertical",(L*Nc|0).toLocaleString()+" ft"],["Top speed",k.toFixed(0)+" mph"],["Longest air",it.air.toFixed(1)+" s"],["Best trick",it.bestTrick||"None yet"],["Falls",it.crashes],["Points",it.points.toLocaleString()],["Your best",Ki.points.toLocaleString()]];St("rows").replaceChildren(...K.map(([rt,Mt])=>{let Gt=document.createElement("div"),Dt=document.createElement("span"),yt=document.createElement("b");return Dt.textContent=rt,yt.textContent=Mt,Gt.append(Dt,yt),Gt})),St("card").hidden=!1,setTimeout(()=>{St("card").hidden=!0},9e3)}let Q=0;function mt(L){if(bt>0&&(bt-=L)<=0&&(St("toast").className=""),(Q-=L)>0)return;Q=.1,St("mph").textContent=Math.round(T.speed*Up),St("alt").textContent=Math.round(T.y*Nc).toLocaleString()+" ft",St("pts").textContent=it?it.points.toLocaleString():0;let k=r.nearestRun(T.x,T.z),K=k?Ee[k.d]||Ee.intermediate:null;St("run").hidden=!k,k&&(St("rn").textContent=k.name||"Unnamed run",St("ri").textContent=K[0],St("ri").style.color=K[1]);let rt=St("feet");rt.hidden=!!X||!T.onFoot&&T.speed>2.5||T.air,St("mine2").hidden=rt.hidden,St("pb").textContent=(Ui?"":"P  ")+"Party"+(Ke.on?" "+(Ke.pals.size+1):""),St("pb").classList.toggle("on",Ke.on),rt.textContent=(Ui?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),St("b-tuck").textContent=T.onFoot?"Walk":"Tuck",St("b-brake").textContent=T.onFoot?"Back":"Stop",St("b-jump").hidden=!!T.onFoot,St("b-grab").textContent=T.onFoot?"Run":"Grab";let Mt=b.near(T.x,T.z,14);Mt&&(St("run").hidden=!1,St("rn").textContent=Mt.name,St("ri").textContent="");let Gt=!X&&!T.onFoot&&$==="ski"&&T.speed<9&&M.near(T.x,T.z,32);St("lift").hidden=!Gt&&!X,Gt?St("lift").textContent=(Ui?"Tap to ride ":"E  Ride ")+Gt.name:X&&(St("lift").textContent=(Ui?"Tap: skip to the top":"E  Skip to the top")+" of "+X.L.name),He()&&!Ne&&(St("lift").hidden=!1,St("lift").textContent=(Ui?"Tap for":"E  Order")+" hot chocolate")}function ht(L,k,K=Ke.seatBy(L)){let rt=K?K.i:M.pickChair(L,k);L.rate=1;let Mt=K?K.k:L.seats/2|0;return K&&K.s!==void 0&&M.bring(L,K.i,K.s),{L,i:rt,k:Mt,s:M.chairU(L,rt)}}function Rt(){if(He()){Ne||(Ne=!0,Ut("Hot chocolate","Warm hands: 10% more points until you finish a run"),D.hit(.06,500));return}if(T.onFoot)return;if(X)return X.L.rate=1,Xt(X.L);if($!=="ski")return;let L=M.near(T.x,T.z,32);L&&T.speed<9&&(X=ht(L,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,A.lift())}let ft=On.box,at=900,lt=at*(ft[3]-ft[1])/(ft[2]-ft[0])|0,Tt=L=>(ft[2]-L)/(ft[2]-ft[0])*at,Wt=L=>(ft[3]-L)/(ft[3]-ft[1])*lt;function G(){let L=St("mapc"),k=L.getContext("2d");if(!te){L.width=at,L.height=lt;let K=k.createImageData(at,lt),rt=K.data;for(let yt=0;yt<lt;yt++)for(let Yt=0;Yt<at;Yt++){let Lt=ft[2]-Yt/at*(ft[2]-ft[0]),_e=ft[3]-yt/lt*(ft[3]-ft[1]),Fe=((_e>>1)*Be+(Lt>>1))*4,mn=r.light,[zu,Bu]=r.slope(Lt,_e,4),Op=Xo((-zu*d.x+d.y-Bu*d.z)/Math.hypot(zu,1,Bu),0,1),ku=mn[Fe+1]/255,Fc=118+92*Op+45*(mn[Fe+2]/255-.5),Ko=(yt*at+Yt)*4,Oc=mn[Fe+2]<165?.62:1,zc=r.mask[Fe]/255;rt[Ko]=Fc*(.8+.14*ku)*Oc*(1-.4*zc),rt[Ko+1]=Fc*(.88+.1*ku)*(Oc<1?.76:1)*(1-.42*zc),rt[Ko+2]=Fc*1.05*(Oc<1?.7:1)*(1-.45*zc),rt[Ko+3]=255}k.putImageData(K,0,0);let Mt=yt=>{k.beginPath(),yt.forEach((Yt,Lt)=>k[Lt?"lineTo":"moveTo"](Tt(Yt[0]),Wt(Yt[1]))),k.stroke()};k.lineJoin=k.lineCap="round";let Gt={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};k.strokeStyle="rgba(255,214,40,.75)",k.lineWidth=17;for(let yt of r.slow.zones)Mt(Array.from({length:24},(Yt,Lt)=>qe(yt.l,yt.a+(yt.b-yt.a)*Lt/23)));for(let yt of r.info.runs)k.strokeStyle="rgba(255,255,255,.75)",k.lineWidth=4.5,Mt(yt.line),k.strokeStyle=Gt[yt.d],k.lineWidth=2.4,Mt(yt.line);for(let yt of M.lifts)k.strokeStyle="#fff",k.lineWidth=7,Mt(yt.line),k.strokeStyle="#e0471c",k.lineWidth=3.5,Mt(yt.line);let Dt=[];for(let yt of M.lifts){k.font="600 15px system-ui";let Yt=yt.line.at(-1),Lt=k.measureText(yt.name).width,_e=Tt(Yt[0]),Fe=Wt(Yt[1])-28;for(;Dt.some(mn=>Math.abs(mn[0]-_e)<(mn[2]+Lt)/2+13&&Math.abs(mn[1]-Fe)<22);)Fe-=4;Dt.push([_e,Fe,Lt]),k.fillStyle="#e0471c",k.fillRect(_e-Lt/2-6,Fe,Lt+12,21),k.fillStyle="#fff",k.fillText(yt.name,_e-Lt/2,Fe+16)}for(let yt of b.list){k.font="600 14px system-ui";let Yt=Tt(yt.c[0]),Lt=Wt(yt.c[1]),_e=k.measureText(yt.name).width;k.fillStyle="#5b3418",k.beginPath(),k.moveTo(Yt-11,Lt),k.lineTo(Yt,Lt-11),k.lineTo(Yt+11,Lt),k.lineTo(Yt+8,Lt),k.lineTo(Yt+8,Lt+9),k.lineTo(Yt-8,Lt+9),k.lineTo(Yt-8,Lt),k.fill(),k.fillRect(Yt+14,Lt-10,_e+10,20),k.fillStyle="#fff",k.fillText(yt.name,Yt+19,Lt+5)}for(let yt of r.parks){k.strokeStyle="#fff",k.lineWidth=15,Mt(yt.line),k.strokeStyle="#f08a00",k.lineWidth=11,Mt(yt.line),k.font="700 15px system-ui";let Yt=yt.line[yt.line.length>>1],Lt="\u25B2 "+yt.name,_e=k.measureText(Lt).width+14,Fe=Tt(Yt[0])+14,mn=Wt(Yt[1])-12;yt.tag=[Fe,mn,_e,24],k.fillStyle="#f08a00",k.fillRect(Fe,mn,_e,24),k.fillStyle="#14181d",k.fillText(Lt,Fe+7,mn+17)}te=k.getImageData(0,0,at,lt)}k.putImageData(te,0,0),nt&&!nt.lodge&&(k.strokeStyle="#ffcf33",k.lineWidth=7,k.beginPath(),(nt.run||nt.lift||nt.park).line.forEach((K,rt)=>k[rt?"lineTo":"moveTo"](Tt(K[0]),Wt(K[1]))),k.stroke());for(let K of Ke.pals.values())if(K.here){let rt=Tt(K.track.s.x),Mt=Wt(K.track.s.z);k.font="700 16px system-ui",k.fillStyle="#2fd07a",k.strokeStyle="#111",k.lineWidth=3,k.beginPath(),k.arc(rt,Mt,8,0,7),k.fill(),k.stroke(),k.strokeStyle="rgba(9,24,48,.85)",k.lineWidth=5,k.strokeText(K.name,rt+13,Mt+5),k.fillStyle="#fff",k.fillText(K.name,rt+13,Mt+5)}$==="ski"&&(k.fillStyle="#ffcf33",k.strokeStyle="#111",k.lineWidth=3,k.beginPath(),k.arc(Tt(T.x),Wt(T.z),8,0,7),k.fill(),k.stroke())}let nt=null,vt=L=>{let k=St("mapc").getBoundingClientRect(),K=ft[2]-(L.clientX-k.left)/k.width*(ft[2]-ft[0]),rt=ft[3]-(L.clientY-k.top)/k.height*(ft[3]-ft[1]);for(let Gt of r.parks){let Dt=Tt(K),yt=Wt(rt),[Yt,Lt,_e,Fe]=Gt.tag;if(Dt>Yt-6&&Dt<Yt+_e+6&&yt>Lt-6&&yt<Lt+Fe+6||Gt.line.some(mn=>Math.hypot(mn[0]-K,mn[1]-rt)<14))return{park:Gt}}for(let Gt of b.list)if(Math.hypot(Gt.c[0]-K,Gt.c[1]-rt)<42)return{lodge:Gt};for(let Gt of M.lifts)if(Math.hypot(Gt.line.at(-1)[0]-K,Gt.line.at(-1)[1]+45-rt)<80)return{lift:Gt};let Mt=r.nearestRun(K,rt,45);return Mt?{run:Mt}:null},At=()=>{St("pick").textContent=nt?nt.lodge?nt.lodge.name+": start at the front door":nt.park?`\u25B2  ${nt.park.name} terrain park: ${nt.park.lines.map(L=>L.size).join(", ")} jumps`:nt.lift?"Top of "+nt.lift.name:`${(Ee[nt.run.d]||[""])[0]}  ${nt.run.name||"Unnamed run"}${nt.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};St("mapc").addEventListener("pointermove",L=>{nt=vt(L),At(),G()}),St("mapc").addEventListener("click",L=>{nt=vt(L),nt&&(D.start(),nt.park?_t(nt.park):nt.lodge?Zt(nt.lodge):nt.lift?Xt(nt.lift):Et(nt.run))});function It(L){St("map").hidden=!L,xt=L&&$==="ski",L&&(nt=null,At(),G())}let zt=L=>{if(L==="KeyP"&&$==="ski")Ke.toggle();else if(L==="KeyM")It(St("map").hidden);else if(L==="Escape")dn.close(),Ke.toggle(!1),It(!1);else if(L==="KeyC")H=(H+1)%3,pt=!0;else if(L==="KeyE")Rt();else if(L==="KeyF")q();else if(L==="KeyB")Pr();else if(L==="KeyT"&&$==="ski"&&!xt)dn.key();else if(/^(Digit|Numpad)[1-9]$/.test(L))dn.open||St("party").hidden?dn.choose(+L.slice(-1)-1):Ke.say(+L.slice(-1)-1);else if(L==="KeyN")J=!J,D.mute(J);else if(L==="KeyR"&&$==="ski"&&!X&&!T.onFoot){let k=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-k[0],k[1])),st(),A.lift()}};addEventListener("keydown",L=>{if(L.target instanceof HTMLInputElement){L.code==="Escape"&&(L.target.blur(),Ke.toggle(!1));return}if($==="menu"&&!St("party").hidden){L.code==="Escape"&&Ke.toggle(!1);return}if($!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(L.code)&&L.preventDefault(),L.repeat||$==="dress"){L.code==="Escape"&&Pe(!1);return}if(D.start(),U.add(L.code),$==="menu"&&(L.code==="Enter"||L.code==="Space"))return gt();zt(L.code)}),addEventListener("keyup",L=>U.delete(L.code));let ne=null;St("view").addEventListener("pointerdown",L=>{ne=[L.clientX,L.clientY],St("view").setPointerCapture(L.pointerId)}),St("view").addEventListener("pointermove",L=>{if(ne&&$==="dress"){ye+=(L.clientX-ne[0])*.009,ne=[L.clientX,L.clientY];return}!ne||!T.onFoot||(S.yaw-=(L.clientX-ne[0])*.005,S.pitch=Xo(S.pitch+(L.clientY-ne[1])*.004,-1.1,1.1),ne=[L.clientX,L.clientY])}),addEventListener("pointerup",()=>{ne=null}),addEventListener("blur",()=>{U.clear();for(let L in j)j[L]=0;Z.x=0});let gt=()=>{D.start(),St("menu").hidden=!0,Xt(M.lifts.find(L=>L.name.startsWith(On.start))),St("hud").hidden=!1};St("park").onclick=()=>{D.start(),St("menu").hidden=!0,St("hud").hidden=!1,_t(r.parks[0])},St("go").onclick=gt,St("pickrun").onclick=()=>{D.start(),St("menu").hidden=!0,St("hud").hidden=!1,It(!0)},St("lift").onclick=Rt,St("feet").onclick=q,St("mb").onclick=()=>It(St("map").hidden),St("vb").onclick=()=>zt("KeyC"),St("wx").onclick=()=>Pr(),St("mapx").onclick=()=>{$==="menu"?gt():It(!1)},document.body.classList.toggle("touch",Ui),St("pad").addEventListener("pointerdown",L=>{St("pad").setPointerCapture(L.pointerId),Z.on=!0,me(L)});let me=L=>{if(!Z.on)return;let k=St("pad").getBoundingClientRect(),K=(L.clientX-k.left-k.width/2)/(k.width*.4);Z.x=Math.abs(K)<.12?0:Xo(K,-1,1),St("nub").style.transform=`translate(${Z.x*k.width*.32}px,0)`};St("pad").addEventListener("pointermove",me);for(let L of["pointerup","pointercancel"])St("pad").addEventListener(L,()=>{Z.on=!1,Z.x=0,St("nub").style.transform=""});for(let L of["tuck","brake","jump","grab"]){let k=St("b-"+L);k.addEventListener("pointerdown",K=>{K.preventDefault(),k.setPointerCapture(K.pointerId),j[L]=1,D.start()});for(let K of["pointerup","pointercancel"])k.addEventListener(K,()=>{j[L]=0})}let qt=e?.34:Math.min(devicePixelRatio,n?2:1.5),Ft=()=>{i.setPixelRatio(qt),i.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,R.mesh.material.uniforms.uPx.value=innerHeight*qt*.8};addEventListener("resize",Ft),Ft();let oe=new V,Ie=new V,_n=new V,Ar=new se,ms=new Le,De=new V,Er=new V(0,1,0),ti=new V,ri=new Xi,Cr=new se;function Yo(L,k,K){let rt=B.x+(T.x-B.x)*L,Mt=B.y+(T.y-B.y)*L,Gt=B.z+(T.z-B.z)*L,Dt=T.yaw-B.yaw;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt));let yt=B.yaw+Dt*L,Yt=1-Math.exp(-k*(T.air?2:14));if(De.set(...T.air?[0,1,0]:T.n),Er.lerp(De,pt?1:Yt).normalize(),oe.copy(Er),Ie.set(Math.sin(yt),0,-Math.cos(yt)),T.air&&!T.down){let Lt=Math.hypot(T.vx,T.vz);Ie.y=Xo(T.vy/Math.max(Lt,4),-.7,.4)*.55}if(Ie.addScaledVector(oe,-Ie.dot(oe)).normalize(),_n.crossVectors(Ie,oe),Ar.makeBasis(_n,oe,De.copy(Ie).negate()),_.root.quaternion.setFromRotationMatrix(Ar),_.root.position.set(rt,Mt+.02,Gt),T.flip){ms.setFromAxisAngle(De.set(1,0,0),-T.flip),_.root.quaternion.multiply(ms);let Lt=.85;_.root.position.addScaledVector(oe,Lt).sub(De.set(0,Lt,0).applyQuaternion(_.root.quaternion))}_.update(T,K,k,!!X),_.tumble(T,k,r),_.sync()}function Zo(L){let k=Math.hypot(T.vx,T.vz),K=_.root.position,rt=H===2&&!(T.down>0)&&!(T.rise>0);if(pt?$t.copy(Ie):(De.set(T.vx,0,T.vz),k>1.5?De.normalize():De.set(Ie.x,0,Ie.z).normalize(),$t.lerp(De,1-Math.exp(-L*(1.6+k*.12)))),$t.y=0,$t.normalize(),T.onFoot){let yt=b.near(K.x,K.z,1),Yt=yt&&(yt.in(K.x,K.z)||Math.abs(yt.local(K.x,K.z)[0])<2&&yt.local(K.x,K.z)[1]<1.2&&yt.local(K.x,K.z)[1]>-1),Lt=Math.cos(S.pitch);ti.set(Math.sin(T.yaw)*Lt,Math.sin(S.pitch),-Math.cos(T.yaw)*Lt),_.root.visible=!Yt,Yt?(o.position.set(K.x,K.y+1.68+(Math.cos(S.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),K.z),ti.multiplyScalar(5).add(o.position)):(De.set(K.x-Math.sin(T.yaw)*3.4,K.y+2.1,K.z+Math.cos(T.yaw)*3.4),De.y=Math.max(De.y,r.y(De.x,De.z)+.8),pt?wt.copy(De):wt.lerp(De,1-Math.exp(-L*9)),o.position.copy(wt),ti.multiplyScalar(4).add(De.set(K.x,K.y+1.35,K.z))),o.up.set(0,1,0),o.lookAt(ti),o.fov+=((Yt?72:60)-o.fov)*(pt?1:Math.min(1,L*6)),_.firstPerson(!1),$t.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),pt=!1;return}let Mt=r.slope(K.x,K.z,8),Gt=Mt[0]*$t.x+Mt[1]*$t.z;if(_.firstPerson(rt),rt){if(o.position.copy(_.eye).applyMatrix4(_.root.matrixWorld.compose(_.root.position,_.root.quaternion,De.set(1,1,1))).addScaledVector(Ie,.02),ti.copy(o.position).addScaledVector(T.flip?Ie:$t,10),ti.y+=Gt*8-1.2,o.up.copy(oe).lerp(De.set(0,1,0),.6).addScaledVector(_n,T.lean*.25),T.flip){o.quaternion.copy(_.root.quaternion);return}}else{let yt=(H?3.6:6.2)+k*.055,Yt=(H?1.75:2.5)+k*.012;De.copy(K).addScaledVector($t,-yt),De.y=K.y-Gt*yt*.75+Yt;let Lt=pt?1:1-Math.exp(-L*11);pt?wt.copy(De):(wt.x+=(De.x-wt.x)*Math.max(Lt,.35),wt.z+=(De.z-wt.z)*Math.max(Lt,.35),wt.y+=(De.y-wt.y)*Lt),wt.y=Math.max(wt.y,r.y(wt.x,wt.z)+1),o.position.copy(wt),ti.copy(K).addScaledVector($t,5+k*.2),ti.y+=1+Gt*(5+k*.2)*.8,o.up.set(0,1,0).addScaledVector(_n,T.lean*.07)}Ht>0&&(Ht-=L,o.position.y+=Math.sin(Ht*70)*Ht*.25),o.lookAt(ti);let Dt=(o.aspect<1?74:60)+Math.min(22,k*.55)+(rt?12:0);o.fov+=(Dt-o.fov)*(pt?1:Math.min(1,L*3)),pt=!1}function Us(L){if(T.air||X||T.onFoot){A.lift();return}let k=[Math.cos(T.yaw),Math.sin(T.yaw)],K=Math.abs(T.edge),rt=T.speed;if(T.down>0){if(A.lift(),rt>2&&!T.air)for(let yt=0;yt<Math.min(9,rt*.7);yt++)N(rt*.17,.16);return}if(rt>.5)for(let yt of[0,1]){let Yt=yt?.15:-.15,Lt=T.x+k[0]*Yt,_e=T.z+k[1]*Yt;A.add(yt,Lt,r.y(Lt,_e)+.035,_e,k[0],k[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,K+T.slip*.3))}let Mt=(T.slip*1.7+T.carve*5*Y(rt))*Math.min(1,rt/6)+Math.max(1-r.surface(T.x,T.z,2),I.fresh*.8)*rt*.05,Gt=Mt*L*26,Dt=T.slip>.8?Math.sign(T.vx*k[0]+T.vz*k[1]):-Math.sign(T.edge);for(let yt=0;yt<Gt+Math.random()-.5;yt++){let Yt=(Math.random()-.7)*1.5,Lt=Dt*.2;R.add(T.x+k[0]*Lt+k[1]*Yt,T.y+.05,T.z+k[1]*Lt-k[0]*Yt,T.vx*.45+k[0]*Dt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+Mt*.18),T.vz*.45+k[1]*Dt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let dn=new Ic(St("bubs"),St("say"),St("talk"),Ui),Jo=new V;dn.me={id:"me",at:()=>_.root.visible&&H!==2?[_.root.position.x,_.root.position.y+2.05,_.root.position.z]:Jo.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},dn.none=()=>Ut("Nobody close enough","Ski up to someone and try again"),dn.near=()=>Fi().find(L=>L.d<26);function Fi(){let L=[],k=_.root.position,K=(rt,Mt,Gt,Dt,yt,Yt,Lt,_e)=>{let Fe=Math.hypot(Mt-k.x,Gt-k.y-1.9,Dt-k.z);Fe<yt&&L.push({id:rt,d:Fe,tags:Yt,at:Lt,hold:_e})};if(X){let{L:rt,i:Mt,k:Gt}=X;for(let Dt=0;Dt<rt.seats;Dt++)if(Dt!==Gt&&M.taken(rt,Mt,Dt)){let yt=()=>{if(!X||X.L!==rt||X.i!==Mt)return null;let Lt=M.at(rt,X.s,1),_e=M.seat(rt,Mt,Dt);return[Lt[0]-rt.dz*_e,Lt[1]-xr+1.62,Lt[2]+rt.dx*_e]},Yt=yt();K("c"+Mt+Dt,...Yt,9,["lift","any"],yt)}return L}return O?(b.people.forEach((rt,Mt)=>{if(rt.root.visible){let Gt=rt.root.position;K("i"+Mt,Gt.x,Gt.y+1.5,Gt.z,16,["lodge","any"],()=>rt.root.visible&&O?[Gt.x,Gt.y+1.55,Gt.z]:null)}}),L.sort((rt,Mt)=>rt.d-Mt.d)):(w.list.forEach((rt,Mt)=>{let Gt=rt.r;if(!Gt.live||Gt.s.down>0)return;let Dt=Gt.falls,yt=()=>Gt.live?[rt.h.root.position.x,rt.h.root.position.y+2.05*(rt.h.scale||1),rt.h.root.position.z]:null,Yt=yt();K("s"+Mt,...Yt,28,["any","run",...Gt.level===0?["learner"]:Gt.level===3?["expert"]:[]],yt,()=>{T.speed<6&&(Gt.stop=Math.max(Gt.stop,9))})}),M.lines.forEach(([rt,Mt],Gt)=>{if(Gt%10===3||Math.hypot(rt-k.x,Mt-k.z)>16)return;let Dt=r.y(rt,Mt)+2.05;K("q"+Gt,rt,Dt,Mt,16,["lift","any"],()=>[rt,Dt,Mt])}),L.sort((rt,Mt)=>rt.d-Mt.d))}let Dc=/^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(ps.get("server")||"");function $o(L){let k=L.track.s;if(It(!1),$!=="ski")return;if(L.L){let Mt=Ke.free(L);if(Mt<0)return Ut("Their chair is full","Meet them at the top");T.onFoot&&ve(),T.down=0,T.air=!1,T.vx=T.vy=T.vz=0,X=ht(L.L,0,{i:L.i,k:Mt,s:L.track.ride.s}),A.lift(),pt=!0;return}let K=b.near(k.x,k.z,1);if(K&&(K.in(k.x,k.z)||K.floor(k.x,k.z)>r.y(k.x,k.z)+.1))return Zt(K);let rt=null;for(let Mt of[2.4,3.6,5])for(let Gt of[Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI]){if(rt)break;let Dt=k.x+Math.sin(k.yaw+Gt)*Mt,yt=k.z-Math.cos(k.yaw+Gt)*Mt,Yt=!(r.ropes&&r.ropes.cross(k.x,k.z,Dt,yt))&&!M.hit(Dt,yt,.6)&&!b.near(Dt,yt,1);r.eachTree(Dt,yt,1.8,Lt=>{Math.hypot(r.tx[Lt]-Dt,r.tz[Lt]-yt)<1.7&&(Yt=!1)}),Yt&&(rt=[Dt,yt])}if(!rt)return Ut("No room there","Too many trees. Try again in a moment");ct(rt[0],rt[1],k.yaw,null),Ut("Here you are","Next to "+L.name)}let Ke=new Pc({url:Dc?ps.get("server"):"wss://above-treeline-server.fly.dev",getPass:async()=>ji&&ji.getPass?ji.getPass("above-treeline"):null,mountain:Zi,look:()=>_i,sky:I,talk:dn,world:r,lifts:M,scene:a,casters:l,make:L=>new yi(v,g,{look:L,low:!0}),panel:St("party"),tags:St("bubs"),toast:Ut,touch:Ui,goTo:$o,begin:()=>{$==="menu"&&gt()},change:(L,k)=>{let K=new URL(location.href);K.searchParams.set("m",L),K.searchParams.set("party",k),location.replace(K)}});St("pb").onclick=()=>Ke.toggle(),St("friends").onclick=()=>{D.start(),Ke.toggle(!0)};let Rr=0,Ir=0;function Uc(L){if($!=="ski")return dn.clear();let k=I.now,K=[I.name==="Blizzard"?"blizzard":k[2]>.1?"snow":k[0]<.3?"sun":"any"];I.fresh>.55&&K[0]!=="blizzard"&&K.push("fresh"),dn.step(L,Fi(),K);let rt=!X&&!T.onFoot&&r.slow.in(T.x,T.z);St("slow").hidden=!rt,Ir-=L,Rr=rt&&T.speed>13.4?Rr+L:0,Rr>.8&&Ir<0&&(Ir=25,Ut("Slow zone","Keep it under 30 mph here"),dn.note("fast"))}let Pr=()=>{$==="ski"&&!xt&&(I.skip(),Ke.sky(I.i))};function C(L){I.step(L,$==="ski");{let k=b.near(o.position.x,o.position.z,1);O=!!(k&&T.onFoot&&$==="ski"&&k.in(o.position.x,o.position.z))}Cp(I,v.uWx.value,O),T.fresh=I.fresh,$==="menu"&&v.uWx.value.set(0,0,0,0),I.news&&$==="ski"&&bt<=0&&(Ut(...I.news),I.news=null),St("wx").textContent=(Ui?"":"B  ")+I.name}let Y=L=>Math.min(1,Math.max(0,(L-5)/12));function ot(L){if(e)return;let k=De.set(L.x+$t.x*22,L.y,L.z+$t.z*22),K=2*h/c;p.position.copy(k).addScaledVector(d,130),p.up.set(0,1,0),p.lookAt(k),p.updateMatrixWorld();let rt=k.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new V(1,0,0).applyQuaternion(p.quaternion),Math.round(rt.x/K)*K-rt.x).addScaledVector(new V(0,1,0).applyQuaternion(p.quaternion),Math.round(rt.y/K)*K-rt.y),p.updateMatrixWorld(),f.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let Mt=m.mesh;i.setRenderTarget(u),i.clear(),i.render(l,p),a.overrideMaterial=z,i.render(a,p),a.overrideMaterial=null,i.setRenderTarget(null)}function tt(L){o.updateProjectionMatrix(),o.updateMatrixWorld(),v.uEye.value.copy(o.position),v.uTime.value+=L,P.update(L,I,o.position,O||$==="menu",innerWidth*qt,innerHeight*qt),ri.setFromProjectionMatrix(Cr.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),m.update(o.position,$==="menu"?o.position:_.root.position,ri),y.update(o.position);{let k=$==="menu"?o.position:T;$==="menu"&&(w.first=!0),w.update(L,k,o.position,ri,R),w.lines(M,o.position,r),b.live(L)}M.update(o.position,X),ot($==="menu"?o.position:_.root.position),i.clear(),i.render(a,o)}function et(L,k){if(T.riding=!!X,M.step(L),w.step(L,T,K=>{T.crash("Ran into someone",K)}),X){let K=X,rt=K.L;if(rt.rate=k.tuck?4:1,K.s=M.chairU(rt,K.i),K.s>rt.len-3||K.s<0)return rt.rate=1,Xt(rt);let Mt=M.at(rt,K.s,1),Gt=M.seat(rt,K.i,K.k);T.x=Mt[0]-rt.dz*Gt,T.z=Mt[2]+rt.dx*Gt,T.y=Mt[1]-xr-.02+(1-_.scale)*.43,T.yaw=Math.atan2(rt.dx,-rt.dz),T.vx=rt.dx*rt.v,T.vz=rt.dz*rt.v,T.vy=0,T.speed=rt.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],st();return}if(T.onFoot){if(S.step(T,k,L),S.stepped){let K=b.near(T.x,T.z,1),rt=Math.abs(S.v);if(K&&K.floor(T.x,T.z)>-1e8)D.hit(.05+rt*.01,110);else if(D.hit(.05+rt*.012,700),rt>2.4)for(let Mt=0;Mt<5;Mt++)N(.5,.05)}st();return}for(ut=Math.min(ut+L,.1);ut>=yr;)st(),T.step(k),ut-=yr,T.down<=0&&!T.air&&r.slow.hit(B.x,B.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=B.x,T.z=B.z,T.y=B.y,T.vx*=-.3,T.vz*=-.3)),ie(),it&&!it.done&&(it.t+=yr,T.air||(it.top=Math.max(it.top,T.speed)));it&&!it.done&&it.y0-T.y>60&&M.near(T.x,T.z,42)&&E()}let Nt=0,Kt=performance.now(),Pt=0,Bt=0,ee=0,ae=L=>{let k=L*.015-.5,K=On.fly;o.position.set(K.x-Math.sin(k)*K.dx,K.y,K.z-Math.cos(k)*K.dz),o.up.set(0,1,0),o.lookAt(...K.at),o.fov=52};function Se(L){Nt>90?setTimeout(()=>requestAnimationFrame(Se),Math.min(400,Nt)):requestAnimationFrame(Se);let k=(L-Kt)/1e3;Kt=L;let K=Math.min(.05,k);if(document.hidden||(k<.5&&!e&&$==="ski"&&!xt&&(k>1/42?(Pt++,Bt=0):(Pt=Math.max(0,Pt-1),Bt++),Pt>45&&qt>.6&&(qt=Math.max(.6,qt*.85),Pt=0,Ft(),qt<.75&&y.near>60&&(y.near=60,y.cx=1e9)),Bt>900&&qt<Math.min(devicePixelRatio,n?2:1.5)*.99&&(qt*=1.1,Bt=0,Ft())),Ke.send(T,pe(),X&&{lift:M.lifts.indexOf(X.L),k:X.k,s:X.s},xt||$!=="ski"),$==="menu"&&(ee=k>.3&&!document.hidden?ee+1:ee>2?ee:0),xt))return;let rt=performance.now();if(on(K),e){let Mt=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,Mt)}Nt=performance.now()-rt}let jt="menu",ye=.35,Ze={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function Pe(L){if(L){if($==="dress"||X||T.air||T.down>0||$==="ski"&&T.speed>2.5)return;It(!1),jt=$,$==="menu"&&(St("menu").hidden=!0,Xt(M.lifts.find(k=>k.name.startsWith(On.start)))),$="dress",St("hud").hidden=!0,ye=.35,_.gear(!0),Ue()}else Fp(),Ke.link.say({type:"look",look:_i}),$=jt,St("menu").hidden=jt!=="menu",St("hud").hidden=jt==="menu",jt==="menu"&&(it=null),_.gear(!T.onFoot),pt=!0,U.clear();St("dress").hidden=!L}let Ue=Ap(St("rowsd"),_i,()=>qo());St("mine").onclick=St("mine2").onclick=()=>Pe(!0),St("dok").onclick=()=>Pe(!1),St("drand").onclick=()=>{Object.assign(_i,Tp()),qo(),Ue()};function fn(L){let k=r.slope(T.x,T.z,8),K=Math.atan2(-k[0],k[1]),rt=innerWidth<=innerHeight,Mt=rt?5.4:4.1,Gt=rt?0:.95,Dt=r.y(T.x,T.z);_.firstPerson(!1),_.root.visible=!0,_.root.position.set(T.x,Dt+.03,T.z),oe.set(...r.normal(T.x,T.z,.5,[0,1,0])),_.root.quaternion.setFromUnitVectors(De.set(0,1,0),oe).multiply(ms.setFromAxisAngle(De,-(K+ye))),_.update(Ze,{},L),_.sync();let yt=Math.sin(K),Yt=-Math.cos(K),Lt=rt?.15:.88;o.position.set(T.x+yt*Mt,Math.max(Dt+1.35+k[0]*yt*Mt+k[1]*Yt*Mt*1,r.y(T.x+yt*Mt,T.z+Yt*Mt)+.7),T.z+Yt*Mt),o.up.set(0,1,0),o.lookAt(T.x+Yt*Gt,Dt+Lt,T.z-yt*Gt),o.fov=36}let Jt="";function on(L,k=pe(),K){if((e||ee>2)&&$==="menu"){let rt=innerWidth+"x"+innerHeight;if(Jt===rt)return;Jt=rt}else Jt="";if($==="dress")fn(L);else if($==="menu")_.root.visible=!1,ae(v.uTime.value);else{_.root.visible=!0,b.update(T.x,T.z),et(L,k),Yo(X?1:ut/yr,L,k),Zo(L);{let rt=window.__ski.fixed;rt&&(o.position.set(rt[0],rt[1],rt[2]),o.up.set(0,1,0),o.lookAt(rt[3],rt[4],rt[5]),o.fov=50)}Us(L),mt(L)}Ke.step(L,o,innerWidth,innerHeight,T),w.friends=Ke.spots,Uc(L),R.update(L),C(L),D.update(T,$==="menu"||!!X,$==="menu"?0:Math.min(1,I.now[3]/17)**2*(.6+.4*I.gust)*(O?.25:1)),K||(tt(L),$==="ski"&&dn.draw(L,o,innerWidth,innerHeight))}window.__ski={riding:()=>X&&{lift:M.lifts.indexOf(X.L),k:X.k,s:X.s},party:Ke,talk:dn,folk:Fi,sky:I,snowfall:P,spray:R,s:T,world:r,crowd:w,view:()=>H,tick:on,run:L=>{for(let k=0;k<L*60;k++)on(1/60,pe(),!0)},dropIn:ct,startRun:Et,toPark:_t,topOf:Xt,lifts:M,renderer:i,body:_,rideLift:(L,k)=>{let K=M.lifts.find(rt=>rt.name===L);X=ht(K,k),$="ski",pt=!0},toLodge:Zt,lodges:b,walker:S,skisOff:ue,skisOn:ve,dress:Pe,mine:_i,wear:()=>qo(),soft:e,setView:L=>{H=L,pt=!0},cam:o,terrain:m,trees:y,toggleMap:It,hide:()=>{St("menu").hidden=!0,St("hud").hidden=!1}},St("bar").style.width="100%",St("load").hidden=!0,St("menu").hidden=!1,ps.has("still")?on(.016):requestAnimationFrame(Se),window.__ready=!0,/^[A-Z]{5}$/.test(ps.get("party")||"")&&Ke.join(ps.get("party"))}I1().catch(s=>{console.error(s),St("load").hidden=!1,St("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
