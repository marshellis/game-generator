(()=>{var Md=0,_h=1,Sd=2;var mo=1,bd=2,or=3,Ei=0,vn=1,ge=2,ws=0,ar=1,go=2,Mh=3,Sh=4,wd=5;var Ts=100,Td=101,Ad=102,Ed=103,Cd=104,Rd=200,Id=201,Pd=202,Ld=203,bh=204,wh=205,Nd=206,Dd=207,Ud=208,Fd=209,Od=210,zd=211,Bd=212,kd=213,Vd=214,Ea=0,Ca=1,Ra=2,Ks=3,Ia=4,Pa=5,La=6,Na=7,Th=0,Gd=1,Hd=2,Ci=0,Ah=1,Eh=2,Ch=3,Rh=4,Ih=5,Ph=6,Lh=7;var Nh=300,qi=301,cs=302,xo=303,vo=304,Da=1e3,Xn=1001,Ua=1002,ze=1003,cl=1004;var Dh=1005;var Qe=1006,Wd=1007;var Fn=1008;var tn=1009,Uh=1010,Fh=1011,lr=1012,hl=1013,Jn=1014,In=1015,$n=1016,ul=1017,dl=1018,As=1020,Oh=35902,zh=35899,Bh=1021,kh=1022,rn=1023,wi=1026,Ri=1027,cr=1028,fl=1029,hs=1030,pl=1031;var ml=1033,yo=33776,_o=33777,Mo=33778,So=33779,gl=35840,xl=35841,vl=35842,yl=35843,_l=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,bo=37490,Tl=37491,Al=37808,El=37809,Cl=37810,Rl=37811,Il=37812,Pl=37813,Ll=37814,Nl=37815,Dl=37816,Ul=37817,Fl=37818,Ol=37819,zl=37820,Bl=37821,kl=36492,Vl=36494,Gl=36495,Hl=36283,Wl=36284,wo=36285,Xl=36286;var Br=2300,Fa=2301,Ta=2302,hh=2303,uh=2400,dh=2401,fh=2402;var Xd=3200;var Vh=0,qd=1,Yi="",bn="srgb",_s="srgb-linear",kr="linear",Oe="srgb";var Aa=7680;var Yd=519,Zd=512,Jd=513,$d=514,Gh=515,Kd=516,jd=517,Hh=518,Wh=519,Qd=35044,mi=35048;var Re="300 es",ni=2e3,Vr=2001;function zp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tf(){let s=Gr("canvas");return s.style.display="block",s}var Vu={},js=null;function Xh(...s){let t="THREE."+s.shift();js?js("log",t,...s):console.log(t,...s)}function ef(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function he(...s){s=ef(s);let t="THREE."+s.shift();if(js)js("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function le(...s){s=ef(s);let t="THREE."+s.shift();if(js)js("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function bi(...s){let t=s.join(" ");t in Vu||(Vu[t]=!0,he(...s))}function nf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sf={[Ea]:Ea,[Ra]:La,[Ia]:Ia,[Ks]:Pa,[Ca]:Ca,[La]:Ra,[Na]:Na,[Pa]:Ks},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,Oa=180/Math.PI;function hr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function Vp(s,t){return(s%t+t)%t}function Bc(s,t,e){return(1-e)*s+e*t}function ql(s){return Math.pow(2,Math.floor(Math.log2(s)))}function qh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Hp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],m=r[o+0],f=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==m||c!==f||h!==d){let p=l*m+c*f+h*d+u*v;p<0&&(m=-m,f=-f,d=-d,v=-v,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+m*a,c=c*g+f*a,h=h*g+d*a,u=u*g+v*a}else{l=l*g+m*a,c=c*g+f*a,h=h*g+d*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],m=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*f-c*m,t[e+1]=l*d+h*m+c*u-a*f,t[e+2]=c*d+h*f+a*m-l*u,t[e+3]=h*d-a*u-l*m-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),m=l(n/2),f=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*f*d,this._y=c*f*u-m*h*d,this._z=c*h*d+m*f*u,this._w=c*h*u-m*f*d;break;case"YXZ":this._x=m*h*u+c*f*d,this._y=c*f*u-m*h*d,this._z=c*h*d-m*f*u,this._w=c*h*u+m*f*d;break;case"ZXY":this._x=m*h*u-c*f*d,this._y=c*f*u+m*h*d,this._z=c*h*d+m*f*u,this._w=c*h*u-m*f*d;break;case"ZYX":this._x=m*h*u-c*f*d,this._y=c*f*u+m*h*d,this._z=c*h*d-m*f*u,this._w=c*h*u+m*f*d;break;case"YZX":this._x=m*h*u+c*f*d,this._y=c*f*u+m*h*d,this._z=c*h*d-m*f*u,this._w=c*h*u-m*f*d;break;case"XZY":this._x=m*h*u-c*f*d,this._y=c*f*u-m*h*d,this._z=c*h*d+m*f*u,this._w=c*h*u+m*f*d;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],m=n+a+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new k,Gu=new Le,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],m=n[2],f=n[5],d=n[8],v=i[0],p=i[3],g=i[6],y=i[1],M=i[4],_=i[7],S=i[2],b=i[5],x=i[8];return r[0]=o*v+a*y+l*S,r[3]=o*p+a*M+l*b,r[6]=o*g+a*_+l*x,r[1]=c*v+h*y+u*S,r[4]=c*p+h*M+u*b,r[7]=c*g+h*_+u*x,r[2]=m*v+f*y+d*S,r[5]=m*p+f*M+d*b,r[8]=m*g+f*_+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,m=a*l-h*r,f=c*r-o*l,d=e*u+n*m+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=m*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new de,Hu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let s={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_s]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),s}var Ce=Wp();function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Gr("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Gc(i[o].image)):r.push(Gc(i[o]))}else r=Gc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var qp=0,Hc=new k,Rn=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Xn,i=Xn,r=Qe,o=Fn,a=rn,l=tn,c=s.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=hr(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Nh;Rn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],m=l[1],f=l[5],d=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-v)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+v)<.1&&Math.abs(d+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,S=(g+1)/2,b=(h+m)/4,x=(u+v)/4,w=(d+p)/4;return M>_&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-d)*(p-d)+(u-v)*(u-v)+(m-h)*(m-h));return Math.abs(y)<.001&&(y=1),this.x=(p-d)/y,this.y=(u-v)/y,this.z=(m-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,u,m,f,d,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,m,f,d,v,p)}set(t,e,n,i,r,o,a,l,c,h,u,m,f,d,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=m,g[3]=f,g[7]=d,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,f=o*u,d=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=m-v*c,e[9]=-a*l,e[2]=v-m*c,e[6]=d+f*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*h,f=l*u,d=c*h,v=c*u;e[0]=m+v*a,e[4]=d*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-d,e[6]=v+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*h,f=l*u,d=c*h,v=c*u;e[0]=m-v*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*h,e[9]=v-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*h,f=o*u,d=a*h,v=a*u;e[0]=l*h,e[4]=d*c-f,e[8]=m*c+v,e[1]=l*u,e[5]=v*c+m,e[9]=f*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,f=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=v-m*u,e[8]=d*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+d,e[10]=m-v*u}else if(t.order==="XZY"){let m=o*l,f=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=m*u+v,e[5]=o*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*h,e[10]=v*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Zp)}lookAt(t,e,n){let i=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ji.crossVectors(n,Hn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ji.crossVectors(n,Hn)),ji.normalize(),Jo.crossVectors(Hn,ji),i[0]=ji.x,i[4]=Jo.x,i[8]=Hn.x,i[1]=ji.y,i[5]=Jo.y,i[9]=Hn.y,i[2]=ji.z,i[6]=Jo.z,i[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],m=n[9],f=n[13],d=n[2],v=n[6],p=n[10],g=n[14],y=n[3],M=n[7],_=n[11],S=n[15],b=i[0],x=i[4],w=i[8],E=i[12],A=i[1],U=i[5],N=i[9],I=i[13],P=i[2],O=i[6],H=i[10],G=i[14],T=i[3],z=i[7],D=i[11],Z=i[15];return r[0]=o*b+a*A+l*P+c*T,r[4]=o*x+a*U+l*O+c*z,r[8]=o*w+a*N+l*H+c*D,r[12]=o*E+a*I+l*G+c*Z,r[1]=h*b+u*A+m*P+f*T,r[5]=h*x+u*U+m*O+f*z,r[9]=h*w+u*N+m*H+f*D,r[13]=h*E+u*I+m*G+f*Z,r[2]=d*b+v*A+p*P+g*T,r[6]=d*x+v*U+p*O+g*z,r[10]=d*w+v*N+p*H+g*D,r[14]=d*E+v*I+p*G+g*Z,r[3]=y*b+M*A+_*P+S*T,r[7]=y*x+M*U+_*O+S*z,r[11]=y*w+M*N+_*H+S*D,r[15]=y*E+M*I+_*G+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],m=t[10],f=t[14],d=t[3],v=t[7],p=t[11],g=t[15],y=l*f-c*m,M=a*f-c*u,_=a*m-l*u,S=o*f-c*h,b=o*m-l*h,x=o*u-a*h;return e*(v*y-p*M+g*_)-n*(d*y-p*S+g*b)+i*(d*M-v*S+g*x)-r*(d*_-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],m=t[10],f=t[11],d=t[12],v=t[13],p=t[14],g=t[15],y=e*a-n*o,M=e*l-i*o,_=e*c-r*o,S=n*l-i*a,b=n*c-r*a,x=i*c-r*l,w=h*v-u*d,E=h*p-m*d,A=h*g-f*d,U=u*p-m*v,N=u*g-f*v,I=m*g-f*p,P=y*I-M*N+_*U+S*A-b*E+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*I-l*N+c*U)*O,t[1]=(i*N-n*I-r*U)*O,t[2]=(v*x-p*b+g*S)*O,t[3]=(m*b-u*x-f*S)*O,t[4]=(l*A-o*I-c*E)*O,t[5]=(e*I-i*A+r*E)*O,t[6]=(p*_-d*x-g*M)*O,t[7]=(h*x-m*_+f*M)*O,t[8]=(o*N-a*A+c*w)*O,t[9]=(n*A-e*N-r*w)*O,t[10]=(d*b-v*_+g*y)*O,t[11]=(u*_-h*b-f*y)*O,t[12]=(a*E-o*U-l*w)*O,t[13]=(e*U-n*E+i*w)*O,t[14]=(v*M-d*S-p*y)*O,t[15]=(h*S-u*M+m*y)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,m=r*c,f=r*h,d=r*u,v=o*h,p=o*u,g=a*u,y=l*c,M=l*h,_=l*u,S=n.x,b=n.y,x=n.z;return i[0]=(1-(v+g))*S,i[1]=(f+_)*S,i[2]=(d-M)*S,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(m+g))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(d+M)*x,i[9]=(p-y)*x,i[10]=(1-(m+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Os.set(i[0],i[1],i[2]).length(),a=Os.set(i[4],i[5],i[6]).length(),l=Os.set(i[8],i[9],i[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,h=1/a,u=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),m=(e+t)/(e-t),f=(n+i)/(n-i),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===ni)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Vr)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),m=-(e+t)/(e-t),f=-(n+i)/(n-i),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===ni)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Vr)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new k,oi=new se,Yp=new k(0,0,0),Zp=new k(1,1,1),ji=new k,Jo=new k,Hn=new k,Xu=new se,qu=new Le,sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],m=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Yu=new k,zs=new Le,Oi=new se,$o=new k,Ir=new k,$p=new k,Kp=new Le,Zu=new k(1,0,0),Ju=new k(0,1,0),$u=new k(0,0,1),Ku={type:"added"},jp={type:"removed"},Bs={type:"childadded",child:null},Wc={type:"childremoved",child:null},Xc=!0,qc=!0,ui=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new sn,n=new Le,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new de}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ir,$o,this.up):Oi.lookAt($o,Ir,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(Oi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Wc.child=t,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=t}};ui.DEFAULT_UP=new k(0,1,0);var Xe=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&m>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Yc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=Vp(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yc(o,r,t+1/3),this.g=Yc(o,r,t),this.b=Yc(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,i),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Ce.workingToColorSpace(Sn.copy(this),t),Math.round(we(Sn.r*255,0,255))*65536+Math.round(we(Sn.g*255,0,255))*256+Math.round(we(Sn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=bn){Ce.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,i=Sn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(ms),ai.s===0&&(ai.h=ms.h),ms.s===0&&(ms.h=ai.h);let n=Bc(ai.h,ms.h,e),i=Bc(ai.s,ms.s,e),r=Bc(ai.l,ms.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Me;Me.NAMES=rf;var ns=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new k,zi=new k,Zc=new k,Bi=new k,ks=new k,Vs=new k,ju=new k,Jc=new k,$c=new k,Kc=new k,jc=new Ve,Qc=new Ve,th=new Ve,Xr=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),li.subVectors(t,e),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){li.subVectors(i,e),zi.subVectors(n,e),Zc.subVectors(t,e);let o=li.dot(li),a=li.dot(zi),l=li.dot(Zc),c=zi.dot(zi),h=zi.dot(Zc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,f=(c*l-a*h)*m,d=(o*h-a*l)*m;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return jc.setScalar(0),Qc.setScalar(0),th.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(t,e,n,i){return li.subVectors(n,e),zi.subVectors(t,e),li.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ks.subVectors(i,n),Vs.subVectors(r,n),Jc.subVectors(t,n);let l=ks.dot(Jc),c=Vs.dot(Jc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,i);let h=ks.dot($c),u=Vs.dot($c);if(h>=0&&u<=h)return e.copy(i);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);Kc.subVectors(t,r);let f=ks.dot(Kc),d=Vs.dot(Kc);if(d>=0&&f<=d)return e.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Vs,a);let p=h*d-f*u;if(p<=0&&u-h>=0&&f-d>=0)return ju.subVectors(r,i),a=(u-h)/(u-h+(f-d)),e.copy(i).addScaledVector(ju,a);let g=1/(p+v+m);return o=v*g,a=m*g,e.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),jo.subVectors(this.max,Pr),Gs.subVectors(t.a,Pr),Hs.subVectors(t.b,Pr),Ws.subVectors(t.c,Pr),!eh(tm,Gs,Hs,Ws,jo)))return!1;Qi.subVectors(Hs,Gs),ts.subVectors(Ws,Hs),gs.subVectors(Gs,Ws);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-gs.z,gs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,gs.z,0,-gs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-gs.y,gs.x,0];return eh(e,Gs,Hs,Ws,jo)?(Qo.crossVectors(Qi,ts),e=[Qo.x,Qo.y,Qo.z],eh(e,Gs,Hs,Ws,jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new k,new k,new k,new k,new k,new k,new k,new k],ci=new k,Ko=new Un,Gs=new k,Hs=new k,Ws=new k,Qi=new k,ts=new k,gs=new k,Pr=new k,jo=new k,Qo=new k,xs=new k,tm=[1,0,0,0,1,0,0,0,1];function eh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){xs.fromArray(s,r);let a=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new k,ta=new Ct,em=0,Je=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hp(t,this.array)}};var qr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Un,Lr=new k,nh=new k,qn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(nh)),this.expandByPoint(Lr.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,ei=new se,ih=new ui,Xs=new k,Wn=new Un,Nr=new Un,Mi=new k,ea=new k,na=new k,Te=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,Wn.min),na.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(Wn.min,Nr.min),na.addVectors(Wn.max,Nr.max),Wn.expandByPoint(ea),Wn.expandByPoint(na)):(Wn.expandByPoint(Nr.min),Wn.expandByPoint(Nr.max))}Wn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Mi.add(Xs)),i=Math.max(i,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new k,l[E]=new k;let h=new k,u=new k,m=new k,f=new Ct,d=new Ct,v=new Ct,p=new k,g=new k;function y(E,A,U){c[E]=c[A]=c[U]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),m.fromBufferAttribute(n,U),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,U),u.sub(h),m.sub(h),d.sub(f),v.sub(f);let N=1/(d.x*v.y-v.x*d.y);isFinite(N)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(m,-d.y).multiplyScalar(N),g.copy(m).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(N),a[E].add(p),a[A].add(p),a[U].add(p),l[E].add(g),l[A].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,A=M.length;E<A;++E){let U=M[E],N=U.start,I=U.count;for(let P=N,O=Math.min(t.count,N+I);P<O;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new k,S=new k,b=new k,x=new k;function w(E){b.fromBufferAttribute(i,E),x.copy(b);let A=a[E];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,A);let N=S.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,N)}for(let E=0,A=n.count;E<A;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let i=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let m=0,f=t.count;m<f;m+=3){let d=t.getX(m+0),v=t.getX(m+1),p=t.getX(m+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,f=e.count;m<f;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),f=0,d=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)m[d++]=c[f++]}return new Je(m,h,u)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],f=t(m,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new k,sm=new k,rm=new de,hi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=sh.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(sh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),i=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},om=0,is=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=ar,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=wh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new k,rh=new k,ia=new k,sa=new k,Zr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rh.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-o*o),u,m,f,d;if(h>0)if(u=o*l-a,m=o*a-l,d=r*h,u>=0)if(m>=-d)if(m<=d){let v=1/h;u*=v,m*=v,f=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m<=-d?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c):m<=d?(u=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rh).addScaledVector(ia,m),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,i=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,i=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,m=t.y-o.y,f=t.z-o.z,d=e.x-o.x,v=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,w,E,A,U,N,I,P,O,H,G,T;if(_>=S&&_>=b?(E=l,N=u,O=d,T=g,l>=0?(x=c,w=h,A=m,U=f,I=v,P=p,H=y,G=M):(x=h,w=c,A=f,U=m,I=p,P=v,H=M,G=y)):S>=b?(E=c,N=m,O=v,T=y,c>=0?(x=h,w=l,A=f,U=u,I=p,P=d,H=M,G=g):(x=l,w=h,A=u,U=f,I=d,P=p,H=g,G=M)):(E=h,N=f,O=p,T=M,h>=0?(x=l,w=c,A=u,U=m,I=d,P=v,H=g,G=y):(x=c,w=l,A=m,U=u,I=v,P=d,H=y,G=g)),E===0)return null;let z=x/E,D=w/E,Z=1/E,j=A-z*N,K=U-D*N,W=I-z*O,Y=P-D*O,st=H-z*T,gt=G-D*T,ht=st*Y-gt*W,wt=j*gt-K*st,jt=W*K-Y*j;if(i){if(ht<0||wt<0||jt<0)return null}else if((ht<0||wt<0||jt<0)&&(ht>0||wt>0||jt>0))return null;let xt=ht+wt+jt;if(xt===0)return null;let Wt=Z*(ht*N+wt*O+jt*T);return(xt>0?Wt<0:Wt>0)?null:this.at(Wt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Va=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new se,vs=new Zr,ra=new qn,td=new k,oa=new k,aa=new k,la=new k,ed=new k,nd=new k,id=new k,ca=new Ct,ha=new Ct,ua=new Ct,oh=new Ve,da=new Ve,sd=new k,fa=new k,ce=class extends ui{constructor(t=new Te,e=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){da.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(oh.fromBufferAttribute(o[c],e),a?da.addScaledVector(oh,u):da.addScaledVector(oh.sub(n),u))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(ra.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ra,td)===null||vs.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let p=m[d],g=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,S=M;_<S;_+=3){let b=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);i=pa(this,g,t,n,c,h,u,b,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=d,g=v;p<g;p+=3){let y=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);i=pa(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let p=m[d],g=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,S=M;_<S;_+=3){let b=_,x=_+1,w=_+2;i=pa(this,g,t,n,c,h,u,b,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=d,g=v;p<g;p+=3){let y=p,M=p+1,_=p+2;i=pa(this,o,t,n,c,h,u,y,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function am(s,t,e,n,i,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ei,a),l===null)return null;fa.copy(a),fa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:s}}function pa(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,oa),s.getVertexAttribute("position",l,aa),s.getVertexAttribute("position",c,la);let h=am(s,t,e,n,oa,aa,la,sd);if(h){let u=new k;Xr.getBarycoord(sd,oa,aa,la,u),i&&(s.getVertexAttribute("uv",a,ca),s.getVertexAttribute("uv",l,ha),s.getVertexAttribute("uv",c,ua),h.uv=new Ct().addScaledVector(ca,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),r&&(s.getVertexAttribute("uv1",a,ca),s.getVertexAttribute("uv1",l,ha),s.getVertexAttribute("uv1",c,ua),h.uv1=new Ct().addScaledVector(ca,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),o&&(s.getVertexAttribute("normal",a,ed),s.getVertexAttribute("normal",l,nd),s.getVertexAttribute("normal",c,id),h.normal=new k().addScaledVector(ed,u.x).addScaledVector(nd,u.y).addScaledVector(id,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new k,materialIndex:0};Xr.getNormal(oa,aa,la,m.normal),h.face=m,h.barycoord=u}return h}var Hi=class extends Rn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ze,h=ze,u,m){super(null,o,a,l,c,h,i,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class extends Je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new se,rd=new se,ma=[],od=new Un,lm=new se,Dr=new ce,Ur=new qn,Wi=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),od.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Ur.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qs),rd.multiplyMatrices(n,qs),Dr.matrixWorld=rd,Dr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,cr,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new qn,cm=new Ct(.5,.5),ga=new k,Xi=class{constructor(t=new hi,e=new hi,n=new hi,i=new hi,r=new hi,o=new hi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],f=r[7],d=r[8],v=r[9],p=r[10],g=r[11],y=r[12],M=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,g-d,S-y).normalize(),i[1].setComponents(c+o,f+h,g+d,S+y).normalize(),i[2].setComponents(c+a,f+u,g+v,S+M).normalize(),i[3].setComponents(c-a,f-u,g-v,S-M).normalize(),n)i[4].setComponents(l,m,p,_).normalize(),i[5].setComponents(c-l,f-m,g-p,S-_).normalize();else if(i[4].setComponents(c-l,f-m,g-p,S-_).normalize(),e===ni)i[5].setComponents(c+l,f+m,g+p,S+_).normalize();else if(e===Vr)i[5].setComponents(l,m,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=cm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ga.x=i.normal.x>0?t.max.x:t.min.x,ga.y=i.normal.y>0?t.max.y:t.min.y,ga.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new se,Ga=class s{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Xi),n[i].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Xi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ha=class extends is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ld=new se,ph=new Zr,xa=new qn,va=new k,Jr=class extends ui{constructor(t=new Te,e=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(i),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;ld.copy(i).invert(),ph.copy(t.ray).applyMatrix4(ld);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=m,v=f;d<v;d++){let p=c.getX(d);va.fromBufferAttribute(u,p),cd(va,p,l,i,t,e,this)}}else{let m=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=m,v=f;d<v;d++)va.fromBufferAttribute(u,d),cd(va,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cd(s,t,e,n,i,r,o){let a=ph.distanceSqToPoint(s);if(a<e){let l=new k;ph.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends Rn{constructor(t=[],e=qi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ms=class extends Rn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Rn{constructor(t,e,n=Jn,i,r,o,a=ze,l=ze,c,h=wi,u=1){if(h!==wi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends di{constructor(t,e=Jn,n=qi,i,r,o=ze,a=ze,l,c=wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ss=class s extends Te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function d(v,p,g,y,M,_,S,b,x,w,E){let A=_/x,U=S/w,N=_/2,I=S/2,P=b/2,O=x+1,H=w+1,G=0,T=0,z=new k;for(let D=0;D<H;D++){let Z=D*U-I;for(let j=0;j<O;j++){let K=j*A-N;z[v]=K*y,z[p]=Z*M,z[g]=P,c.push(z.x,z.y,z.z),z[v]=0,z[p]=0,z[g]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/x),u.push(1-D/w),G+=1}}for(let D=0;D<w;D++)for(let Z=0;Z<x;Z++){let j=m+Z+O*D,K=m+Z+O*(D+1),W=m+(Z+1)+O*(D+1),Y=m+(Z+1)+O*D;l.push(j,K,Y),l.push(K,W,Y),T+=6}a.addGroup(f,T,E),f+=T,m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ss=class s extends Te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],m=[],f=[],d=0,v=[],p=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(f,2));function y(){let _=new k,S=new k,b=0,x=(e-t)/n;for(let w=0;w<=r;w++){let E=[],A=w/r,U=A*(e-t)+t;for(let N=0;N<=i;N++){let I=N/i,P=I*l+a,O=Math.sin(P),H=Math.cos(P);S.x=U*O,S.y=-A*n+p,S.z=U*H,u.push(S.x,S.y,S.z),_.set(O,x,H).normalize(),m.push(_.x,_.y,_.z),f.push(I,1-A),E.push(d++)}v.push(E)}for(let w=0;w<i;w++)for(let E=0;E<r;E++){let A=v[E][w],U=v[E+1][w],N=v[E+1][w+1],I=v[E][w+1];(t>0||E!==0)&&(h.push(A,U,I),b+=3),(e>0||E!==r-1)&&(h.push(U,N,I),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){let S=d,b=new Ct,x=new k,w=0,E=_===!0?t:e,A=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,p*A,0),m.push(0,A,0),f.push(.5,.5),d++;let U=d;for(let N=0;N<=i;N++){let P=N/i*l+a,O=Math.cos(P),H=Math.sin(P);x.x=E*H,x.y=p*A,x.z=E*O,u.push(x.x,x.y,x.z),m.push(0,A,0),b.x=O*.5+.5,b.y=H*.5*A+.5,f.push(b.x,b.y),d++}for(let N=0;N<i;N++){let I=S+N,P=U+N;_===!0?h.push(P,P+1,I):h.push(P+1,P,I),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],m=n[i+1]-h,f=(o-h)/m;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],r=[],o=[],a=new k,l=new se;for(let f=0;f<=t;f++){let d=f/t;i[f]=this.getTangentAt(d,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(we(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(we(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],f*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*h-f*u+this.aX,c=m*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends er{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;m*=h,f*=h,i(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var hd=new k,ud=new k,ah=new Yh,lh=new Yh,ch=new Yh,nr=class extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ud.subVectors(i[0],i[1]).add(i[0]),c=ud);let u=i[a%r],m=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(hd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=hd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(h),f);v<1e-4&&(v=1),d<1e-4&&(d=v),p<1e-4&&(p=v),ah.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,d,v,p),lh.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,d,v,p),ch.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,d,v,p)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),lh.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),ch.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return n.set(ah.calc(l),lh.calc(l),ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function hm(s,t){let e=1-s;return e*e*t}function um(s,t){return 2*(1-s)*s*t}function dm(s,t){return s*s*t}function Or(s,t,e,n){return hm(s,t)+um(s,e)+dm(s,n)}function fm(s,t){let e=1-s;return e*e*e*t}function pm(s,t){let e=1-s;return 3*e*e*s*t}function mm(s,t){return 3*(1-s)*s*s*t}function gm(s,t){return s*s*s*t}function zr(s,t,e,n,i){return fm(s,t)+pm(s,e)+mm(s,n)+gm(s,i)}var Qr=class extends Yn{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,i.x,r.x,o.x,a.x),zr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Yn{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,i.x,r.x,o.x,a.x),zr(t,i.y,r.y,o.y,a.y),zr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Yn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Yn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Yn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,i.x,r.x,o.x),Or(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Yn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,i.x,r.x,o.x),Or(t,i.y,r.y,o.y),Or(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(dd(a,l.x,c.x,h.x,u.x),dd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:nr,CubicBezierCurve:Qr,CubicBezierCurve3:Xa,EllipseCurve:er,LineCurve:to,LineCurve3:qa,QuadraticBezierCurve:eo,QuadraticBezierCurve3:no,SplineCurve:io}),Za=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ya[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},so=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new eo(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Qr(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new er(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends so{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new so().fromJSON(i))}return this}};function xm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=of(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let m=e;m<i;m+=e){let f=s[m],d=s[m+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ro(r,o,e,a,l,c,0),o}function of(s,t,e,n,i){let r;if(i===Nm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=fd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fd(o/n|0,s[o],s[o+1],r);return r&&ir(r,r.next)&&(ao(r),r=r.next),r}function bs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||je(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Em(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?ym(s,n,i,r):vm(s)){t.push(l.i,s.i,c.i),ao(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=_m(bs(s),t),ro(s,t,e,n,i,r,2)):o===2&&Mm(s,t,e,n,i,r):ro(bs(s),t,e,n,i,r,1);break}}}function vm(s){let t=s.prev,e=s,n=s.next;if(je(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),m=Math.max(i,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=m&&d.y>=u&&d.y<=f&&Fr(i,a,r,l,o,c,d.x,d.y)&&je(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ym(s,t,e,n){let i=s.prev,r=s,o=s.next;if(je(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,m=o.y,f=Math.min(a,l,c),d=Math.min(h,u,m),v=Math.max(a,l,c),p=Math.max(h,u,m),g=mh(f,d,t,e,n),y=mh(v,p,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=d&&M.y<=p&&M!==i&&M!==o&&Fr(a,h,l,u,c,m,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=d&&_.y<=p&&_!==i&&_!==o&&Fr(a,h,l,u,c,m,_.x,_.y)&&je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=d&&M.y<=p&&M!==i&&M!==o&&Fr(a,h,l,u,c,m,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=d&&_.y<=p&&_!==i&&_!==o&&Fr(a,h,l,u,c,m,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _m(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ir(n,i)&&lf(n,e,e.next,i)&&oo(n,i)&&oo(i,n)&&(t.push(n.i,e.i,i.i),ao(e),ao(e.next),e=s=i),e=e.next}while(e!==s);return bs(e)}function Mm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Im(o,a)){let l=cf(o,a);o=bs(o,o.next),l=bs(l,l.next),ro(o,t,e,n,i,r,0),ro(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Sm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=of(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rm(c))}i.sort(bm);for(let r=0;r<i.length;r++)e=wm(i[r],e);return e}function bm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function wm(s,t){let e=Tm(s,t);if(!e)return t;let n=cf(e,s);return bs(n,n.next),bs(e,e.next)}function Tm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(ir(s,e))return e;do{if(ir(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&af(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);oo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Am(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Am(s,t){return je(s.prev,s,t.prev)<0&&je(t.next,s,s.next)<0}function Em(s,t,e,n){let i=s;do i.z===0&&(i.z=mh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Cm(i)}function Cm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function mh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Rm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function af(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Fr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&af(s,t,e,n,i,r,o,a)}function Im(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Pm(s,t)&&(oo(s,t)&&oo(t,s)&&Lm(s,t)&&(je(s.prev,s,t.prev)||je(s,t.prev,t))||ir(s,t)&&je(s.prev,s,s.next)>0&&je(t.prev,t,t.next)>0)}function je(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ir(s,t){return s.x===t.x&&s.y===t.y}function lf(s,t,e,n){let i=_a(je(s,t,e)),r=_a(je(s,t,n)),o=_a(je(e,n,s)),a=_a(je(e,n,t));return!!(i!==r&&o!==a||i===0&&ya(s,e,t)||r===0&&ya(s,n,t)||o===0&&ya(e,s,n)||a===0&&ya(e,t,n))}function ya(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _a(s){return s>0?1:s<0?-1:0}function Pm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function oo(s,t){return je(s.prev,s,s.next)<0?je(s,t,s.next)>=0&&je(s,s.prev,t)>=0:je(s,t,s.prev)<0||je(s,s.next,t)<0}function Lm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function cf(s,t){let e=gh(s.i,s.x,s.y),n=gh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fd(s,t,e,n){let i=gh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ao(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var xh=class{static triangulate(t,e,n=2){return xm(t,e,n)}},Dn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];pd(t),md(n,t);let o=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,md(n,e[l]);let a=xh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function md(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var sr=class s extends Te{constructor(t=new Ai([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dm,M,_=!1,S,b,x,w;if(g){M=g.getSpacedPoints(h),_=!0,m=!1;let J=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,J),b=new k,x=new k,w=new k}m||(p=0,f=0,d=0,v=0);let E=a.extractPoints(c),A=E.shape,U=E.holes;!Dn.isClockWise(A)&&(A=A.reverse());for(let J=0,it=U.length;J<it;J++){let ct=U[J];Dn.isClockWise(ct)&&(U[J]=ct.reverse())}function I(J){let ct=10000000000000001e-36,Et=J[0];for(let _t=1;_t<=J.length;_t++){let Zt=_t%J.length,Xt=J[Zt],fe=Xt.x-Et.x,ue=Xt.y-Et.y,ve=fe*fe+ue*ue,X=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Et.x),Math.abs(Et.y)),He=ct*X*X;if(ve<=He){J.splice(Zt,1),_t--;continue}Et=Xt}}I(A),U.forEach(I);let P=U.length,O=A;for(let J=0;J<P;J++){let it=U[J];A=A.concat(it)}function H(J,it,ct){return it||le("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(it,ct)}let G=A.length;function T(J,it,ct){let Et,_t,Zt,Xt=J.x-it.x,fe=J.y-it.y,ue=ct.x-J.x,ve=ct.y-J.y,X=Xt*Xt+fe*fe,He=Xt*ve-fe*ue;if(Math.abs(He)>Number.EPSILON){let pe=Math.sqrt(X),Ee=Math.sqrt(ue*ue+ve*ve),bt=it.x-fe/pe,Ne=it.y+Xt/pe,Ut=ct.x-ve/Ee,ie=ct.y+ue/Ee,F=((Ut-bt)*ve-(ie-Ne)*ue)/(Xt*ve-fe*ue);Et=bt+Xt*F-J.x,_t=Ne+fe*F-J.y;let C=Et*Et+_t*_t;if(C<=2)return new Ct(Et,_t);Zt=Math.sqrt(C/2)}else{let pe=!1;Xt>Number.EPSILON?ue>Number.EPSILON&&(pe=!0):Xt<-Number.EPSILON?ue<-Number.EPSILON&&(pe=!0):Math.sign(fe)===Math.sign(ve)&&(pe=!0),pe?(Et=-fe,_t=Xt,Zt=Math.sqrt(X)):(Et=Xt,_t=fe,Zt=Math.sqrt(X/2))}return new Ct(Et/Zt,_t/Zt)}let z=[];for(let J=0,it=O.length,ct=it-1,Et=J+1;J<it;J++,ct++,Et++)ct===it&&(ct=0),Et===it&&(Et=0),z[J]=T(O[J],O[ct],O[Et]);let D=[],Z,j=z.concat();for(let J=0,it=P;J<it;J++){let ct=U[J];Z=[];for(let Et=0,_t=ct.length,Zt=_t-1,Xt=Et+1;Et<_t;Et++,Zt++,Xt++)Zt===_t&&(Zt=0),Xt===_t&&(Xt=0),Z[Et]=T(ct[Et],ct[Zt],ct[Xt]);D.push(Z),j=j.concat(Z)}let K;if(p===0)K=Dn.triangulateShape(O,U);else{let J=[],it=[];for(let ct=0;ct<p;ct++){let Et=ct/p,_t=f*Math.cos(Et*Math.PI/2),Zt=d*Math.sin(Et*Math.PI/2)+v;for(let Xt=0,fe=O.length;Xt<fe;Xt++){let ue=H(O[Xt],z[Xt],Zt);wt(ue.x,ue.y,-_t),Et===0&&J.push(ue)}for(let Xt=0,fe=P;Xt<fe;Xt++){let ue=U[Xt];Z=D[Xt];let ve=[];for(let X=0,He=ue.length;X<He;X++){let pe=H(ue[X],Z[X],Zt);wt(pe.x,pe.y,-_t),Et===0&&ve.push(pe)}Et===0&&it.push(ve)}}K=Dn.triangulateShape(J,it)}let W=K.length,Y=d+v;for(let J=0;J<G;J++){let it=m?H(A[J],j[J],Y):A[J];_?(x.copy(S.normals[0]).multiplyScalar(it.x),b.copy(S.binormals[0]).multiplyScalar(it.y),w.copy(M[0]).add(x).add(b),wt(w.x,w.y,w.z)):wt(it.x,it.y,0)}for(let J=1;J<=h;J++)for(let it=0;it<G;it++){let ct=m?H(A[it],j[it],Y):A[it];_?(x.copy(S.normals[J]).multiplyScalar(ct.x),b.copy(S.binormals[J]).multiplyScalar(ct.y),w.copy(M[J]).add(x).add(b),wt(w.x,w.y,w.z)):wt(ct.x,ct.y,u/h*J)}for(let J=p-1;J>=0;J--){let it=J/p,ct=f*Math.cos(it*Math.PI/2),Et=d*Math.sin(it*Math.PI/2)+v;for(let _t=0,Zt=O.length;_t<Zt;_t++){let Xt=H(O[_t],z[_t],Et);wt(Xt.x,Xt.y,u+ct)}for(let _t=0,Zt=U.length;_t<Zt;_t++){let Xt=U[_t];Z=D[_t];for(let fe=0,ue=Xt.length;fe<ue;fe++){let ve=H(Xt[fe],Z[fe],Et);_?wt(ve.x,ve.y+M[h-1].y,M[h-1].x+ct):wt(ve.x,ve.y,u+ct)}}}st(),gt();function st(){let J=i.length/3;if(m){let it=0,ct=G*it;for(let Et=0;Et<W;Et++){let _t=K[Et];jt(_t[2]+ct,_t[1]+ct,_t[0]+ct)}it=h+p*2,ct=G*it;for(let Et=0;Et<W;Et++){let _t=K[Et];jt(_t[0]+ct,_t[1]+ct,_t[2]+ct)}}else{for(let it=0;it<W;it++){let ct=K[it];jt(ct[2],ct[1],ct[0])}for(let it=0;it<W;it++){let ct=K[it];jt(ct[0]+G*h,ct[1]+G*h,ct[2]+G*h)}}n.addGroup(J,i.length/3-J,0)}function gt(){let J=i.length/3,it=0;ht(O,it),it+=O.length;for(let ct=0,Et=U.length;ct<Et;ct++){let _t=U[ct];ht(_t,it),it+=_t.length}n.addGroup(J,i.length/3-J,1)}function ht(J,it){let ct=J.length;for(;--ct>=0;){let Et=ct,_t=ct-1;_t<0&&(_t=J.length-1);for(let Zt=0,Xt=h+p*2;Zt<Xt;Zt++){let fe=G*Zt,ue=G*(Zt+1),ve=it+Et+fe,X=it+_t+fe,He=it+_t+ue,pe=it+Et+ue;xt(ve,X,He,pe)}}}function wt(J,it,ct){l.push(J),l.push(it),l.push(ct)}function jt(J,it,ct){Wt(J),Wt(it),Wt(ct);let Et=i.length/3,_t=y.generateTopUV(n,i,Et-3,Et-2,Et-1);te(_t[0]),te(_t[1]),te(_t[2])}function xt(J,it,ct,Et){Wt(J),Wt(it),Wt(Et),Wt(it),Wt(ct),Wt(Et);let _t=i.length/3,Zt=y.generateSideWallUV(n,i,_t-6,_t-3,_t-2,_t-1);te(Zt[0]),te(Zt[1]),te(Zt[3]),te(Zt[1]),te(Zt[2]),te(Zt[3])}function Wt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function te(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ya[i.type]().fromJSON(i)),new s(n,t.options)}},Dm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],m=t[i*3],f=t[i*3+1],d=t[i*3+2],v=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ct(o,1-l),new Ct(c,1-u),new Ct(m,1-d),new Ct(v,1-g)]:[new Ct(a,1-l),new Ct(h,1-u),new Ct(f,1-d),new Ct(p,1-g)]}};function Um(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fi=class s extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,m=e/l,f=[],d=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*m-o;for(let M=0;M<c;M++){let _=M*u-r;d.push(_,-y,0),v.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;f.push(M,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var lo=class s extends Te{constructor(t=new Ai([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let u=i.length/3,m=h.extractPoints(e),f=m.shape,d=m.holes;Dn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=d.length;p<g;p++){let y=d[p];Dn.isClockWise(y)===!0&&(d[p]=y.reverse())}let v=Dn.triangulateShape(f,d);for(let p=0,g=d.length;p<g;p++){let y=d[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=v.length;p<g;p++){let y=v[p],M=y[0]+u,_=y[1]+u,S=y[2]+u;n.push(M,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Fm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var co=class s extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,m=new k,f=[],d=[],v=[],p=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=o+M*a,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let E=w/e,A=i+E*r;u.x=-b*Math.cos(A),u.y=S,u.z=b*Math.sin(A),d.push(u.x,u.y,u.z),m.copy(u).normalize(),v.push(m.x,m.y,m.z),p.push(E+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&f.push(M,_,b),(g!==n-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ho=class s extends Te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],m=new k,f=new k,d=new k;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),m.x=t*Math.cos(y),m.y=t*Math.sin(y),d.subVectors(f,m).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let g=(i+1)*v+p-1,y=(i+1)*(v-1)+p-1,M=(i+1)*(v-1)+p,_=(i+1)*v+p;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var uo=class s extends Te{constructor(t=new no(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ct,h=new k,u=[],m=[],f=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(f,2));function v(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),y(),g()}function p(M){h=t.getPointAt(M/e,h);let _=o.normals[M],S=o.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,w=Math.sin(x),E=-Math.cos(x);l.x=E*_.x+w*S.x,l.y=E*_.y+w*S.y,l.z=E*_.z+w*S.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){let S=(i+1)*(M-1)+(_-1),b=(i+1)*M+(_-1),x=(i+1)*M+_,w=(i+1)*(M-1)+_;d.push(S,b,w),d.push(b,x,w)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Es(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(gd(i))i.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function wn(s){let t={};for(let e=0;e<s.length;e++){let n=Es(s[e]);for(let i in n)t[i]=n[i]}return t}function gd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Om(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Zh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var hf={clone:Es,merge:wn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new de().fromArray(i.value);break;case"m4":this.uniforms[n].value=new se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $a=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ma(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=t,a=2*e-n;break;case fh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=t,l=2*n-e;break;case fh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),v=d*d,p=v*d,g=-m*p+2*m*v-m*d,y=(1+m)*p+(-1.5-2*m)*v+(-.5+m)*d+1,M=(-1-f)*p+(1.5+f)*v+.5*d,_=f*p-f*v;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+M*o[l+S]+_*o[u+S];return r}},Qa=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},tl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends rs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),v=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*d;return r}let m=a*2,f=t-1;for(let d=0;d!==a;++d){let v=o[c+d],p=o[l+d],g=f*m+d*2,y=u[g],M=u[g+1],_=t*m+d*2,S=h[_],b=h[_+1],x=Vm(n,e,y,S,i);r[d]=uf(x,v,M,b,p)}return r}};function uf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function km(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Vm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=uf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=km(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ma(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ma(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ma(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){le("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&kp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,m=u-n,f=u+n;for(let d=0;d!==n;++d){let v=e[u+d];if(v!==e[m+d]||v!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,m=o*n;for(let f=0;f!==n;++f)e[m+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ma(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function vd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Fa;var os=class extends Zn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Br;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};nl.prototype.ValueTypeName="color";var il=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};il.prototype.ValueTypeName="number";var sl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Le.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Zn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Br;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Zn{constructor(t,e,n,i){super(t,e,n,i)}};rl.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new ol,al=class{constructor(t){this.manager=t!==void 0?t:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=new k,ba=new Le,Si=new k,po=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,ba,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,ba,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Si.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},es=new k,yd=new Ct,_d=new Ct,Cn=class extends po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,yd,_d),e.subVectors(_d,yd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ls=class extends po{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pi=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zs=-90,Js=1,rr=class extends ui{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Zs,Js,t,e);i.layers=this.layers,this.add(i);let r=new Cn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,m,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ll=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jh="\\[\\]\\.:\\/",Gm=new RegExp("["+Jh+"]","g"),$h="[^"+Jh+"]",Hm="[^"+Jh.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",$h),Xm=/(WCOD+)?/.source.replace("WCOD",Hm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),Zm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),Jm=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],vh=class{constructor(t,e,n){let i=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(e.objectIndex)||wa.includes(i)||wa.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=vh;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);var yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Kh(s,t,e,n){let i=$m(n);switch(e){case Bh:return s*t;case cr:return s*t/i.components*i.byteLength;case fl:return s*t/i.components*i.byteLength;case hs:return s*t*2/i.components*i.byteLength;case pl:return s*t*2/i.components*i.byteLength;case kh:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case ml:return s*t*4/i.components*i.byteLength;case yo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(s,16)*Math.max(t,8)/4;case gl:case vl:return Math.max(s,8)*Math.max(t,8)/2;case _l:case Ml:case bl:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sl:case bo:case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kl:case Vl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wo:case Xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(s){switch(s){case tn:case Uh:return{byteLength:1,components:1};case lr:case Fh:case $n:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case Jn:case hl:case In:return{byteLength:4,components:1};case Oh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Df(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function jm(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,m=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,c,h){let u=c.array,m=c.updateRanges;if(s.bindBuffer(h,l),m.length===0)s.bufferSubData(h,0,u);else{m.sort(i);let f=0;for(let d=1;d<m.length;d++){let v=m[f],p=m[d];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,m[f]=p)}m.length=f+1;for(let d=0,v=m.length;d<v;d++){let p=m[d];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Qm=`#ifdef USE_ALPHAHASH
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
}`,be={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:d0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:_0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:E0,colorspace_fragment:C0,colorspace_pars_fragment:R0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:W0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:z0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:G0,lights_pars_begin:H0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:J0,lights_physical_pars_fragment:$0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:_g,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Eg,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:zg,skinning_pars_vertex:Bg,skinning_vertex:kg,skinnormal_vertex:Vg,specularmap_fragment:Gg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:$g,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ox,distance_frag:ax,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:bx,meshtoon_vert:wx,meshtoon_frag:Tx,points_vert:Ax,points_frag:Ex,shadow_vert:Cx,shadow_frag:Rx,sprite_vert:Ix,sprite_frag:Px},Eo=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ss(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ws});r.uniforms.tEquirect.value=e;let o=new ce(i,r),a=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Qe),new rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new ce(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(s,t,e){return new Eo(s,{minFilter:Fn,generateMipmaps:t,type:$n,colorSpace:_s,depthBuffer:e})}function dr(s,t,e){return new xe({name:s,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:vn,blending:ws,depthTest:!1,depthWrite:!1})}function ff(s){return dr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Lx=256,mf=256,Nx=512,tu=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ql(6/r),16),Lx),a=Math.min(2*o,mf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=$l(o,!1,!1),n.texture.minFilter=Qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dx());let m=this._blurMaterial.uniforms;return m.envMap.value=u.texture,m.falloff.value=-.5/(h*h),m.level.value=Math.log2(u.width/a),m.sourceSize.value=a,m.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===qi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ql(i),mf),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dx(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:wn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:wn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Me(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:wn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:wn([kt.points,kt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:wn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:wn([kt.common,kt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:wn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:wn([kt.sprite,kt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:wn([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:wn([kt.lights,kt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Yl={r:0,b:0,g:0},Ux=new se,Uf=new de;Uf.set(-1,0,0,0,1,0,0,0,1);function Fx(s,t,e,n,i,r){let o=new Me(0),a=i===!0?0:1,l,c,h=null,u=0,m=null,f=new WeakMap,d=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===qi||x===cs||x===xo||x===vo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;d===null&&(d=new tu(s)),x.renderTarget=d.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(S){let b=!1,x=v(S);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new ce(new ss(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Es(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Oe,(h!==x||u!==x.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,m=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ce(new fi(2,2),new xe({name:"BackgroundMaterial",uniforms:Es(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,m=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(Yl,Zh(s)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:y,dispose:_}}function Ox(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=m(null),r=i,o=!1;function a(U,N,I,P,O){let H=!1,G=u(U,P,I,N);r!==G&&(r=G,c(r.object)),H=f(U,P,I,O),H&&d(U,P,I,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(U,N,I,P),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,N,I,P){let O=P.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let G=U.isInstancedMesh===!0?U.id:0,T=H[G];T===void 0&&(T={},H[G]=T);let z=T[I.id];z===void 0&&(z={},T[I.id]=z);let D=z[O];return D===void 0&&(D=m(l()),z[O]=D),D}function m(U){let N=[],I=[],P=[];for(let O=0;O<e;O++)N[O]=0,I[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,N,I,P){let O=r.attributes,H=N.attributes,G=0,T=I.getAttributes();for(let z in T)if(T[z].location>=0){let Z=O[z],j=H[z];if(j===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function d(U,N,I,P){let O={},H=N.attributes,G=0,T=I.getAttributes();for(let z in T)if(T[z].location>=0){let Z=H[z];Z===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),O[z]=j,G++}r.attributes=O,r.attributesNum=G,r.index=P}function v(){let U=r.newAttributes;for(let N=0,I=U.length;N<I;N++)U[N]=0}function p(U){g(U,0)}function g(U,N){let I=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;I[U]=1,P[U]===0&&(s.enableVertexAttribArray(U),P[U]=1),O[U]!==N&&(s.vertexAttribDivisor(U,N),O[U]=N)}function y(){let U=r.newAttributes,N=r.enabledAttributes;for(let I=0,P=N.length;I<P;I++)N[I]!==U[I]&&(s.disableVertexAttribArray(I),N[I]=0)}function M(U,N,I,P,O,H,G){G===!0?s.vertexAttribIPointer(U,N,I,O,H):s.vertexAttribPointer(U,N,I,P,O,H)}function _(U,N,I,P){v();let O=P.attributes,H=I.getAttributes(),G=N.defaultAttributeValues;for(let T in H){let z=H[T];if(z.location>=0){let D=O[T];if(D===void 0&&(T==="instanceMatrix"&&U.instanceMatrix&&(D=U.instanceMatrix),T==="instanceColor"&&U.instanceColor&&(D=U.instanceColor)),D!==void 0){let Z=D.normalized,j=D.itemSize,K=t.get(D);if(K===void 0)continue;let W=K.buffer,Y=K.type,st=K.bytesPerElement,gt=Y===s.INT||Y===s.UNSIGNED_INT||D.gpuType===hl;if(D.isInterleavedBufferAttribute){let ht=D.data,wt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,jt=D.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let xt=0;xt<z.locationSize;xt++)g(z.location+xt,ht.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let xt=0;xt<z.locationSize;xt++)p(z.location+xt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let xt=0;xt<z.locationSize;xt++)M(z.location+xt,j/z.locationSize,Y,Z,wt*st,(jt+j/z.locationSize*xt)*st,gt)}else{if(D.isInstancedBufferAttribute){for(let ht=0;ht<z.locationSize;ht++)g(z.location+ht,D.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ht=0;ht<z.locationSize;ht++)p(z.location+ht);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ht=0;ht<z.locationSize;ht++)M(z.location+ht,j/z.locationSize,Y,Z,j*st,j/z.locationSize*ht*st,gt)}}else if(G!==void 0){let Z=G[T];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(z.location,Z);break;case 3:s.vertexAttrib3fv(z.location,Z);break;case 4:s.vertexAttrib4fv(z.location,Z);break;default:s.vertexAttrib1fv(z.location,Z)}}}}y()}function S(){E();for(let U in n){let N=n[U];for(let I in N){let P=N[I];for(let O in P){let H=P[O];for(let G in H)h(H[G].object),delete H[G];delete P[O]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let N=n[U.id];for(let I in N){let P=N[I];for(let O in P){let H=P[O];for(let G in H)h(H[G].object),delete H[G];delete P[O]}}delete n[U.id]}function x(U){for(let N in n){let I=n[N];for(let P in I){let O=I[P];if(O[U.id]===void 0)continue;let H=O[U.id];for(let G in H)h(H[G].object),delete H[G];delete O[U.id]}}}function w(U){for(let N in n){let I=n[N],P=U.isInstancedMesh===!0?U.id:0,O=I[P];if(O!==void 0){for(let H in O){let G=O[H];for(let T in G)h(G[T].object),delete G[T];delete O[H]}delete I[P],Object.keys(I).length===0&&delete n[N]}}}function E(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function zx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let f=0;f<h;f++)m+=c[f];e.update(m,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Bx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==rn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==In&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:b}}function kx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new hi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||n!==0||i;return i=m,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,f){let d=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(d,m,M,f);for(let S=0;S!==M;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,m,f,d){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,d!==!0||p===null){let g=f+v*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var gf=256,Vx=3,Gx=20,Ff=256,Of=16,Hx=3,Wx=new k,Xx=new Me,Kl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Wx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,m=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Xx));let p=new rr(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=f,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,ql(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===cs?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),n=Math.log2(t)-Vx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Hx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qx(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Jx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(m,f=!1){return m==null?null:f?o(m):r(m)}function r(m){if(m&&m.isTexture){let f=m.mapping;if(f===xo||f===vo)if(t.has(m)){let d=t.get(m).texture;return a(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let v=new Eo(d.height);return v.fromEquirectangularTexture(s,m),t.set(m,v),m.addEventListener("dispose",c),a(v.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let f=m.mapping,d=f===xo||f===vo,v=f===qi||f===cs;if(d||v){let p=e.get(m),g=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Kl(s)),p=d?n.fromEquirectangular(m,p):n.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),p.texture;if(p!==void 0)return p.texture;{let y=m.image;return d&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Kl(s)),p=d?n.fromEquirectangular(m):n.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),m.addEventListener("dispose",h),p.texture):null}}}return m}function a(m,f){return f===xo?m.mapping=qi:f===vo&&(m.mapping=cs),m}function l(m){let f=0,d=6;for(let v=0;v<d;v++)m[v]!==void 0&&f++;return f===d}function c(m){let f=m.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(m){let f=m.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function $x(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&bi("WebGLRenderer: "+n+" extension not supported."),i}}}function Kx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(d=>delete i[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete i[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function u(d){let v=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,M=p.count>=65535?Yr:qr,_=new M(Math.ceil(y/3)*6,1),S=_.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,E=0;w<y;w+=3){let A=x[w+0],U=x[w+1],N=x[w+2];S[E++]=A,S[E++]=U,S[E++]=U,S[E++]=N,S[E++]=N,S[E++]=A}}else{g=p.version;for(let x=0,w=0;x<y;x+=3){let E=x+0,A=x+1,U=x+2;S[w++]=E,S[w++]=A,S[w++]=A,S[w++]=U,S[w++]=U,S[w++]=E}}_.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,_)}function m(d){let v=r.get(d);if(v){let p=d.index;p!==null&&v.version<p.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in i){let v=i[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:m,dispose:f}}function jx(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){s.drawElements(n,m,r,u*o),e.update(m,n,1)}function c(u,m,f){f!==0&&(s.drawElementsInstanced(n,m,r,u*o,f),e.update(m,n,f))}function h(u,m,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=m[p];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tv(s,t,e){let n=new WeakMap,i=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),d===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*u),x=new Hr(b,_,S,u);x.type=In,x.needsUpdate=!0;let w=M*4;for(let A=0;A<u;A++){let U=p[A],N=g[A],I=y[A],P=_*S*4*A;for(let O=0;O<U.count;O++){let H=O*w;f===!0&&(i.fromBufferAttribute(U,O),b[P+H+0]=i.x,b[P+H+1]=i.y,b[P+H+2]=i.z,b[P+H+3]=0),d===!0&&(i.fromBufferAttribute(N,O),b[P+H+4]=i.x,b[P+H+5]=i.y,b[P+H+6]=i.z,b[P+H+7]=0),v===!0&&(i.fromBufferAttribute(I,O),b[P+H+8]=i.x,b[P+H+9]=i.y,b[P+H+10]=i.z,b[P+H+11]=I.itemSize===4?i.w:1)}}m={count:u,texture:x,size:new Ct(_,S)},n.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:r}}function ev(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,m=t.get(c,u);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return m}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var nv={[Ah]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function iv(s,t,e,n,i,r){let o=new gn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ce(h,u),f=new ls(-1,1,1,-1,0,1),d=null,v=null,p=!1,g,y=null,M=[],_=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<M.length;w++){let E=M[w];E.setSize&&E.setSize(b,x)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let x=o.width,w=o.height;M.length>0&&a===null&&(a=new gn(x,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new gn(x,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&M.some(A=>A.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new di(x,w),r===!0&&(c.format=Ri,c.type=As)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let A=0;A<M.length;A++){let U=M[A];U.setSize&&U.setSize(x,w),E&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Ci&&M.length===0)return!1;if(y=x,x!==null){let w=x.width,E=x.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return _===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Ci,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let E=o,A=a;for(let U=0;U<M.length;U++){let N=M[U];N.enabled!==!1&&(N.render(b,A,E,w),N.needsSwap!==!1&&(E=A,A=A===a?l:a))}if(d!==b.outputColorSpace||v!==b.toneMapping){d=b.outputColorSpace,v=b.toneMapping,u.defines={},Ce.getTransfer(d)===Oe&&(u.defines.SRGB_TRANSFER="");let U=nv[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(y),b.render(m,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zf=new Rn,Bf=new di(1,1),kf=new Kr(1),Vf=new Hr,Gf=new ka,Hf=new $r,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function fr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=xf[i];if(r===void 0&&(r=new Float32Array(i),xf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ql(s,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function lv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Mf.set(n),s.uniformMatrix2fv(this.addr,!1,Mf),hn(e,n)}}function cv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;_f.set(n),s.uniformMatrix3fv(this.addr,!1,_f),hn(e,n)}}function hv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;yf.set(n),s.uniformMatrix4fv(this.addr,!1,yf),hn(e,n)}}function uv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function mv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function tc(s){return s.version===0&&(s.compareFunction=Wh,s.needsUpdate=!0),s}function yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tc(Bf):r=zf,e.setTexture2D(t||r,i)}function _v(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gf,i)}function Mv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tc(kf):r=Hf,e.setTextureCube(t||r,i)}function Sv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vf,i)}function bv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}function wv(s,t){s.uniform1fv(this.addr,t)}function Tv(s,t){let e=fr(t,this.size,2);s.uniform2fv(this.addr,e)}function Av(s,t){let e=fr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ev(s,t){let e=fr(t,this.size,4);s.uniform4fv(this.addr,e)}function Cv(s,t){let e=fr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rv(s,t){let e=fr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Iv(s,t){let e=fr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pv(s,t){s.uniform1iv(this.addr,t)}function Lv(s,t){s.uniform2iv(this.addr,t)}function Nv(s,t){s.uniform3iv(this.addr,t)}function Dv(s,t){s.uniform4iv(this.addr,t)}function Uv(s,t){s.uniform1uiv(this.addr,t)}function Fv(s,t){s.uniform2uiv(this.addr,t)}function Ov(s,t){s.uniform3uiv(this.addr,t)}function zv(s,t){s.uniform4uiv(this.addr,t)}function Bv(s,t,e){let n=this.cache,i=t.length,r=Ql(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=tc(Bf):o=zf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function kv(s,t,e){let n=this.cache,i=t.length,r=Ql(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gf,r[o])}function Vv(s,t,e){let n=this.cache,i=t.length,r=Ql(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=tc(kf):o=Hf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Gv(s,t,e){let n=this.cache,i=t.length,r=Ql(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function Hv(s){switch(s){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Nv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bv(e.type)}},nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hv(e.type)}},iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Sf(s,t){s.seq.push(t),s.map[t.id]=t}function Wv(s,t,e){let n=s.name,i=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),o=jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sf(e,c===void 0?new eu(a,s,t):new nu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new iu(a),Sf(e,u)),e=u}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function bf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Xv=37297,qv=0;function Yv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wf=new de;function Zv(s){Ce._getMatrix(wf,Ce.workingColorSpace,s);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(s)){case kr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yv(s.getShaderSource(t),a)}else return r}function Jv(s,t){let e=Zv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $v={[Ah]:"Linear",[Eh]:"Reinhard",[Ch]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Lh]:"Neutral",[Ih]:"Custom"};function Kv(s,t){let e=$v[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new k;function jv(){Ce.getLuminanceCoefficients(Zl);let s=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function ty(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ey(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ao(s){return s!==""}function Af(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(s){return s.replace(ny,iy)}function iy(s,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return su(e)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(s){return s.replace(sy,ry)}function ry(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var oy={[mo]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function ay(s){return oy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[cs]:"ENVMAP_MODE_REFRACTION"};function cy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hy={[Th]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function uy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":hy[s.combine]||"ENVMAP_BLENDING_NONE"}function dy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ay(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cy(e),u=uy(e),m=Qv(e),f=ty(r),d=i.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ao).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ao).join(`
`),p.length>0&&(p+=`
`)):(v=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?be.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),o=su(o),o=Af(o,e),o=Ef(o,e),a=su(a),a=Af(a,e),a=Ef(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Re?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Re?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+o,M=g+p+a,_=bf(i,i.VERTEX_SHADER,y),S=bf(i,i.FRAGMENT_SHADER,M);i.attachShader(d,_),i.attachShader(d,S),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function b(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(d)||"",N=i.getShaderInfoLog(_)||"",I=i.getShaderInfoLog(S)||"",P=U.trim(),O=N.trim(),H=I.trim(),G=!0,T=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,_,S);else{let z=Tf(i,_,"vertex"),D=Tf(i,S,"fragment");le("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+z+`
`+D)}else P!==""?he("WebGLProgram: Program Info Log:",P):(O===""||H==="")&&(T=!1);T&&(A.diagnostics={runnable:G,programLog:P,vertexShader:{log:O,prefix:v},fragmentShader:{log:H,prefix:p}})}i.deleteShader(_),i.deleteShader(S),x=new ur(i,d),w=ey(i,d)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(d,Xv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=S,this}var fy=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}},ou=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function py(s){return s===hs||s===bo||s===wo}function my(s,t,e,n,i,r){let o=new Wr,a=new ru,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,w,E,A,U,N){let I=A.fog,P=U.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||O,H),T=m[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&he("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let D=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=D!==void 0?D.length:0,j=0;P.morphAttributes.position!==void 0&&(j=1),P.morphAttributes.normal!==void 0&&(j=2),P.morphAttributes.color!==void 0&&(j=3);let K,W,Y,st;if(T){let Ft=Pi[T];K=Ft.vertexShader,W=Ft.fragmentShader}else{K=x.vertexShader,W=x.fragmentShader;let Ft=a.getVertexShaderStage(x),oe=a.getFragmentShaderStage(x);a.update(x,Ft,oe),Y=Ft.id,st=oe.id}let gt=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),wt=U.isInstancedMesh===!0,jt=U.isBatchedMesh===!0,xt=!!x.map,Wt=!!x.matcap,te=!!G,J=te&&G.isPMREMTexture===!0,it=!!x.aoMap,ct=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Zt=!!x.displacementMap,Xt=!!x.emissiveMap,fe=!!x.metalnessMap,ue=!!x.roughnessMap,ve=x.anisotropy>0,X=x.clearcoat>0,He=x.diffuseRoughness>0,pe=x.dispersion>0,Ee=x.retroreflectivity>0,bt=x.iridescence>0,Ne=x.sheen>0,Ut=x.transmission>0,ie=ve&&!!x.anisotropyMap,F=X&&!!x.clearcoatMap,C=X&&!!x.clearcoatNormalMap,Q=X&&!!x.clearcoatRoughnessMap,pt=He&&!!x.diffuseRoughnessMap,ut=bt&&!!x.iridescenceMap,Rt=bt&&!!x.iridescenceThicknessMap,ft=Ne&&!!x.sheenColorMap,at=Ne&&!!x.sheenRoughnessMap,lt=!!x.specularMap,Tt=!!x.specularColorMap,Ht=!!x.specularIntensityMap,V=Ut&&!!x.transmissionMap,nt=Ut&&!!x.thicknessMap,vt=!!x.gradientMap,At=!!x.alphaMap,It=x.alphaTest>0,zt=!!x.alphaHash,ne=!!x.extensions,mt=Ci;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(mt=s.toneMapping);let me=J?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,qt={shaderID:T,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:W,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:jt,batchingColor:jt&&U._colorsTexture!==null,instancing:wt,instancingColor:wt&&U.instanceColor!==null,instancingMorph:wt&&U.morphTexture!==null,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Wt,envMap:te,envMapMode:te&&G.mapping,envMapPMREM:J,envMapMaxLod:J?me.length-1:null,envMapSize:J?me[0].width:null,aoMap:it,lightMap:ct,bumpMap:Et,normalMap:_t,displacementMap:Zt,emissiveMap:Xt,normalMapObjectSpace:_t&&x.normalMapType===qd,normalMapTangentSpace:_t&&x.normalMapType===Vh,packedNormalMap:_t&&x.normalMapType===Vh&&py(x.normalMap.format),metalnessMap:fe,roughnessMap:ue,anisotropy:ve,anisotropyMap:ie,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:Q,diffuseRoughness:He,diffuseRoughnessMap:pt,dispersion:pe,retroreflection:Ee,iridescence:bt,iridescenceMap:ut,iridescenceThicknessMap:Rt,sheen:Ne,sheenColorMap:ft,sheenRoughnessMap:at,specularMap:lt,specularColorMap:Tt,specularIntensityMap:Ht,transmission:Ut,transmissionMap:V,thicknessMap:nt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:At,alphaTest:It,alphaHash:zt,combine:x.combine,mapUv:xt&&f(x.map.channel),aoMapUv:it&&f(x.aoMap.channel),lightMapUv:ct&&f(x.lightMap.channel),bumpMapUv:Et&&f(x.bumpMap.channel),normalMapUv:_t&&f(x.normalMap.channel),displacementMapUv:Zt&&f(x.displacementMap.channel),emissiveMapUv:Xt&&f(x.emissiveMap.channel),metalnessMapUv:fe&&f(x.metalnessMap.channel),roughnessMapUv:ue&&f(x.roughnessMap.channel),anisotropyMapUv:ie&&f(x.anisotropyMap.channel),clearcoatMapUv:F&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(x.sheenRoughnessMap.channel),specularMapUv:lt&&f(x.specularMap.channel),specularColorMapUv:Tt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ht&&f(x.specularIntensityMap.channel),transmissionMapUv:V&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:At&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_t||ve),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(xt||At),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&Ce.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ge,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)w.push(E),w.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(p(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let w=m[x.type],E;if(w){let A=Pi[w];E=hf.clone(A.uniforms)}else E=x.uniforms;return E}function M(x,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new dy(s,w,x,i),c.push(E),h.set(w,E)),E}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function gy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function xy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function If(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(m){let f=0;return m.isInstancedMesh&&(f+=2),m.isSkinnedMesh&&(f+=1),f}function a(m,f,d,v,p,g){let y=s[t];return y===void 0?(y={id:m.id,object:m,geometry:f,material:d,materialVariant:o(m),groupOrder:v,renderOrder:m.renderOrder,z:p,group:g},s[t]=y):(y.id=m.id,y.object=m,y.geometry=f,y.material=d,y.materialVariant=o(m),y.groupOrder=v,y.renderOrder=m.renderOrder,y.z=p,y.group=g),t++,y}function l(m,f,d,v,p,g,y){y.reversedDepth===!0&&(p=-p);let M=a(m,f,d,v,p,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function c(m,f,d,v,p,g){let y=a(m,f,d,v,p,g);d.transmission>0?n.unshift(y):d.transparent===!0?i.unshift(y):e.unshift(y)}function h(m,f){e.length>1&&e.sort(m||xy),n.length>1&&n.sort(f||If),i.length>1&&i.sort(f||If)}function u(){for(let m=t,f=s.length;m<f;m++){let d=s[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function vy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Pf,s.set(n,[o])):i>=r.length?(o=new Pf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function yy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Me};break;case"SpotLight":e={position:new k,direction:new k,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function _y(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var My=0;function Sy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function by(s){let t=new yy,e=_y(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new se,o=new se;function a(c){let h=0,u=0,m=0,f=0,d=0,v=0,p=0,g=0,y=0,M=0,_=0,S=0,b=0,x=0,w=0,E=0;c.sort(Sy);for(let U=0,N=c.length;U<N;U++){let I=c[U],P=I.color,O=I.intensity,H=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hs?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=P.r*O,u+=P.g*O,m+=P.b*O;else if(I.isSunLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,D=e.get(I);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[d]=D,n.sunShadowMap[d]=G;let Z=z.getViewportCount();for(let j=0;j<Z;j++)n.sunShadowMatrix[v+j]=z.getMatrix(j),n.sunShadowCascade[v+j]=z._cascadeData[j];v+=Z,d++}n.sun[f]=T,f++}else if(I.isDirectionalLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,D=e.get(I);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=T,p++}else if(I.isSpotLight){let T=t.get(I);T.position.setFromMatrixPosition(I.matrixWorld),T.color.copy(P).multiplyScalar(O),T.distance=H,T.coneCos=Math.cos(I.angle),T.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),T.decay=I.decay,n.spot[y]=T;let z=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[y]=z.matrix,I.castShadow){let D=e.get(I);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,n.spotShadow[y]=D,n.spotShadowMap[y]=G,x++}y++}else if(I.isRectAreaLight){let T=t.get(I);T.color.copy(P).multiplyScalar(O),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=T,M++}else if(I.isPointLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),T.distance=I.distance,T.decay=I.decay,I.castShadow){let z=I.shadow,D=e.get(I);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=T,g++}else if(I.isHemisphereLight){let T=t.get(I);T.skyColor.copy(I.color).multiplyScalar(O),T.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[_]=T,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==_||A.numSunShadows!==d||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=_,A.numSunShadows=d,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=w,n.version=My++)}function l(c,h){let u=0,m=0,f=0,d=0,v=0,p=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let S=n.directional[m];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),m++}else if(_.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Lf(s){let t=new by(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Lf(s),t.set(i,[a])):r>=o.length?(a=new Lf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ty=`void main() {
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
}`,Ey=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Cy=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Nf=new se,To=new k,Qh=new k;function Ry(s,t,e){let n=new Xi,i=new Ct,r=new Ct,o=new Ve,a=new $a,l=new Ka,c={},h=e.maxTextureSize,u={[Ei]:vn,[vn]:Ei,[ge]:ge},m=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let d=new Te;d.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(d,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(b,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===bd&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let E=s.getRenderTarget(),A=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ws),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=b.length;P<O;P++){let H=b[P],G=H.shadow;if(G===void 0){he("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let T=G.getFrameExtents();i.multiply(T),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/T.x),i.x=r.x*T.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/T.y),i.y=r.y*T.y,G.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===or){if(H.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(i.x,i.y,{format:hs,type:$n,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new di(i.x,i.y,In),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze}else H.isPointLight?(G.map=new Eo(i.x),G.map.depthTexture=new Kr(i.x,Jn)):(G.map=new gn(i.x,i.y),G.map.depthTexture=new di(i.x,i.y,Jn)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=wi,this.type===mo?(G.map.depthTexture.compareFunction=z?Hh:Gh,G.map.depthTexture.minFilter=Qe,G.map.depthTexture.magFilter=Qe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ze,G.map.depthTexture.magFilter=ze);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let D=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,w);let Z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let j=0;j<D;j++){let K=G.getCamera(j);if(H.isPointLight){let W=G.camera,Y=G.matrix,st=H.distance||W.far;st!==W.far&&(W.far=st,W.updateProjectionMatrix()),To.setFromMatrixPosition(H.matrixWorld),W.position.copy(To),Qh.copy(W.position),Qh.add(Ey[j]),W.up.copy(Cy[j]),W.lookAt(Qh),W.updateMatrixWorld(),Y.makeTranslation(-To.x,-To.y,-To.z),Nf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Nf,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,j),s.clear();else{j===0&&(s.setRenderTarget(G.map),s.clear());let W=G.getViewport(j);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),N.viewport(o)}n=G.getFrustum(j),_(x,w,K,H,Z,this.type)}G.isPointLightShadow!==!0&&this.type===or&&y(G,w),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(E,A,U)};function y(b,x){let w=t.update(v);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new gn(i.x,i.y,{format:hs,type:$n}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),m.uniforms.shadow_pass.value=b.map.depthTexture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,w,m,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,w,f,v,null)}function M(b,x,w,E){let A=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)A=U;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,I=x.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let O=P[I];O===void 0&&(O=A.clone(),P[I]=O,x.addEventListener("dispose",S)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,E===or?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=w}return A}function _(b,x,w,E,A,U){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===or)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let P=t.update(b),O=b.material;if(Array.isArray(O)){let H=P.groups;for(let G=0,T=H.length;G<T;G++){let z=H[G],D=O[z.materialIndex];if(D&&D.visible){let Z=M(b,D,E,U);b.onBeforeShadow(s,b,x,w,P,Z,z),s.renderBufferDirect(w,null,P,Z,b,z),b.onAfterShadow(s,b,x,w,P,Z,z)}}}else if(O.visible){let H=M(b,O,E,U);b.onBeforeShadow(s,b,x,w,P,H,null),s.renderBufferDirect(w,null,P,H,b,null),b.onAfterShadow(s,b,x,w,P,H,null)}}let I=b.children;for(let P=0,O=I.length;P<O;P++)_(I[P],x,w,E,A,U)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let E=c[w],A=b.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Iy(s,t){function e(){let V=!1,nt=new Ve,vt=null,At=new Ve(0,0,0,0);return{setMask:function(It){vt!==It&&!V&&(s.colorMask(It,It,It,It),vt=It)},setLocked:function(It){V=It},setClear:function(It,zt,ne,mt,me){me===!0&&(It*=mt,zt*=mt,ne*=mt),nt.set(It,zt,ne,mt),At.equals(nt)===!1&&(s.clearColor(It,zt,ne,mt),At.copy(nt))},reset:function(){V=!1,vt=null,At.set(-1,0,0,0)}}}function n(){let V=!1,nt=!1,vt=null,At=null,It=null;return{setReversed:function(zt){if(nt!==zt){let ne=t.get("EXT_clip_control");zt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),nt=zt;let mt=It;It=null,this.setClear(mt)}},getReversed:function(){return nt},setTest:function(zt){zt?ht(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(zt){vt!==zt&&!V&&(s.depthMask(zt),vt=zt)},setFunc:function(zt){if(nt&&(zt=sf[zt]),At!==zt){switch(zt){case Ea:s.depthFunc(s.NEVER);break;case Ca:s.depthFunc(s.ALWAYS);break;case Ra:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case Pa:s.depthFunc(s.GEQUAL);break;case La:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=zt}},setLocked:function(zt){V=zt},setClear:function(zt){It!==zt&&(It=zt,nt&&(zt=1-zt),s.clearDepth(zt))},reset:function(){V=!1,vt=null,At=null,It=null,nt=!1}}}function i(){let V=!1,nt=null,vt=null,At=null,It=null,zt=null,ne=null,mt=null,me=null;return{setTest:function(qt){V||(qt?ht(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(qt){nt!==qt&&!V&&(s.stencilMask(qt),nt=qt)},setFunc:function(qt,Ft,oe){(vt!==qt||At!==Ft||It!==oe)&&(s.stencilFunc(qt,Ft,oe),vt=qt,At=Ft,It=oe)},setOp:function(qt,Ft,oe){(zt!==qt||ne!==Ft||mt!==oe)&&(s.stencilOp(qt,Ft,oe),zt=qt,ne=Ft,mt=oe)},setLocked:function(qt){V=qt},setClear:function(qt){me!==qt&&(s.clearStencil(qt),me=qt)},reset:function(){V=!1,nt=null,vt=null,At=null,It=null,zt=null,ne=null,mt=null,me=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},m={},f=new WeakMap,d=[],v=null,p=!1,g=null,y=null,M=null,_=null,S=null,b=null,x=null,w=new Me(0,0,0),E=0,A=!1,U=null,N=null,I=null,P=null,O=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,T=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=T>=1):z.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=T>=2);let D=null,Z={},j=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),W=new Ve().fromArray(j),Y=new Ve().fromArray(K);function st(V,nt,vt,At){let It=new Uint8Array(4),zt=s.createTexture();s.bindTexture(V,zt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<vt;ne++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(nt+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return zt}let gt={};gt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(Ks),_t(!1),Zt(_h),ht(s.CULL_FACE),ct(ws);function ht(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function wt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function jt(V,nt){return V===s.FRAMEBUFFER?m[s.DRAW_FRAMEBUFFER]===nt&&m[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),m[s.DRAW_FRAMEBUFFER]=nt,m[s.READ_FRAMEBUFFER]=nt,!0):m[V]===nt?!1:(s.bindFramebuffer(V,nt),m[V]=nt,!0)}function xt(V){return V===s.FRAMEBUFFER&&(V=s.DRAW_FRAMEBUFFER),m[V]||null}function Wt(V,nt){let vt=d,At=!1;if(V){vt=f.get(nt),vt===void 0&&(vt=[],f.set(nt,vt));let It=V.textures;if(vt.length!==It.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let zt=0,ne=It.length;zt<ne;zt++)vt[zt]=s.COLOR_ATTACHMENT0+zt;vt.length=It.length,At=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,At=!0);At&&s.drawBuffers(vt)}function te(V){return v!==V?(s.useProgram(V),v=V,!0):!1}let J={[Ts]:s.FUNC_ADD,[Td]:s.FUNC_SUBTRACT,[Ad]:s.FUNC_REVERSE_SUBTRACT};J[Ed]=s.MIN,J[Cd]=s.MAX;let it={[Rd]:s.ZERO,[Id]:s.ONE,[Pd]:s.SRC_COLOR,[bh]:s.SRC_ALPHA,[Od]:s.SRC_ALPHA_SATURATE,[Ud]:s.DST_COLOR,[Nd]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[wh]:s.ONE_MINUS_SRC_ALPHA,[Fd]:s.ONE_MINUS_DST_COLOR,[Dd]:s.ONE_MINUS_DST_ALPHA,[zd]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[kd]:s.CONSTANT_ALPHA,[Vd]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(V,nt,vt,At,It,zt,ne,mt,me,qt){if(V===ws){p===!0&&(wt(s.BLEND),p=!1);return}if(p===!1&&(ht(s.BLEND),p=!0),V!==wd){if(V!==g||qt!==A){if((y!==Ts||S!==Ts)&&(s.blendEquation(s.FUNC_ADD),y=Ts,S=Ts),qt)switch(V){case ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case go:s.blendFunc(s.ONE,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:le("WebGLState: Invalid blending: ",V);break}else switch(V){case ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case go:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Mh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",V);break}M=null,_=null,b=null,x=null,w.set(0,0,0),E=0,g=V,A=qt}return}It=It||nt,zt=zt||vt,ne=ne||At,(nt!==y||It!==S)&&(s.blendEquationSeparate(J[nt],J[It]),y=nt,S=It),(vt!==M||At!==_||zt!==b||ne!==x)&&(s.blendFuncSeparate(it[vt],it[At],it[zt],it[ne]),M=vt,_=At,b=zt,x=ne),(mt.equals(w)===!1||me!==E)&&(s.blendColor(mt.r,mt.g,mt.b,me),w.copy(mt),E=me),g=V,A=!1}function Et(V,nt){V.side===ge?wt(s.CULL_FACE):ht(s.CULL_FACE);let vt=V.side===vn;nt&&(vt=!vt),_t(vt),V.blending===ar&&V.transparent===!1?ct(ws):ct(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let At=V.stencilWrite;a.setTest(At),At&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),fe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(V){U!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),U=V)}function Zt(V){V!==Md?(ht(s.CULL_FACE),V!==N&&(V===_h?s.cullFace(s.BACK):V===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),N=V}function Xt(V){V!==I&&(G&&s.lineWidth(V),I=V)}function fe(V,nt,vt){V?(ht(s.POLYGON_OFFSET_FILL),(P!==nt||O!==vt)&&(P=nt,O=vt,o.getReversed()&&(nt=-nt,vt=-vt),s.polygonOffset(nt,vt))):wt(s.POLYGON_OFFSET_FILL)}function ue(V){V?ht(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function ve(V){V===void 0&&(V=s.TEXTURE0+H-1),D!==V&&(s.activeTexture(V),D=V)}function X(V,nt,vt){vt===void 0&&(D===null?vt=s.TEXTURE0+H-1:vt=D);let At=Z[vt];At===void 0&&(At={type:void 0,texture:void 0},Z[vt]=At),(At.type!==V||At.texture!==nt)&&(D!==vt&&(s.activeTexture(vt),D=vt),s.bindTexture(V,nt||gt[V]),At.type=V,At.texture=nt)}function He(){let V=Z[D];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function bt(){try{s.texSubImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function F(){try{s.texStorage2D(...arguments)}catch(V){le("WebGLState:",V)}}function C(){try{s.texStorage3D(...arguments)}catch(V){le("WebGLState:",V)}}function Q(){try{s.texImage2D(...arguments)}catch(V){le("WebGLState:",V)}}function pt(){try{s.texImage3D(...arguments)}catch(V){le("WebGLState:",V)}}function ut(V){return u[V]!==void 0?u[V]:s.getParameter(V)}function Rt(V,nt){u[V]!==nt&&(s.pixelStorei(V,nt),u[V]=nt)}function ft(V){W.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function at(V){Y.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Y.copy(V))}function lt(V,nt){let vt=c.get(nt);vt===void 0&&(vt=new WeakMap,c.set(nt,vt));let At=vt.get(V);At===void 0&&(At=s.getUniformBlockIndex(nt,V.name),s.uniformBlockBinding(nt,At,At),vt.set(V,At))}function Tt(V,nt,vt){let It=c.get(nt).get(V);l[It]!==vt&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,vt),l[It]=vt)}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},D=null,Z={},m={},l={},f=new WeakMap,d=[],v=null,p=!1,g=null,y=null,M=null,_=null,S=null,b=null,x=null,w=new Me(0,0,0),E=0,A=!1,U=null,N=null,I=null,P=null,O=null,W.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:wt,bindFramebuffer:jt,getBoundFramebuffer:xt,drawBuffers:Wt,useProgram:te,setBlending:ct,setMaterial:Et,setFlipSided:_t,setCullFace:Zt,setLineWidth:Xt,setPolygonOffset:fe,setScissorTest:ue,activeTexture:ve,bindTexture:X,unbindTexture:He,compressedTexImage2D:pe,compressedTexImage3D:Ee,texImage2D:Q,texImage3D:pt,pixelStorei:Rt,getParameter:ut,updateUBOMapping:lt,uniformBlockBinding:Tt,texStorage2D:F,texStorage3D:C,texSubImage2D:bt,texSubImage3D:Ne,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ie,scissor:ft,viewport:at,reset:Ht}}function Py(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,m,f=new WeakMap,d=new Set,v=new FinalizationRegistry(F=>d.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return p?new OffscreenCanvas(F,C):Gr("canvas")}function y(F,C,Q){let pt=1,ut=ie(F);if((ut.width>Q||ut.height>Q)&&(pt=Q/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Rt=Math.floor(pt*ut.width),ft=Math.floor(pt*ut.height);m===void 0&&(m=g(Rt,ft));let at=C?g(Rt,ft):m;return at.width=Rt,at.height=ft,at.getContext("2d").drawImage(F,0,0,Rt,ft),he("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Rt+"x"+ft+")."),at}else return"data"in F&&he("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),F;return F}function M(F){return F.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function _(F){s.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(F,C,Q,pt,ut,Rt=!1){if(F!==null){if(s[F]!==void 0)return s[F];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ft;pt&&(ft=t.get("EXT_texture_norm16"),ft||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=C;if(C===s.RED&&(Q===s.FLOAT&&(at=s.R32F),Q===s.HALF_FLOAT&&(at=s.R16F),Q===s.UNSIGNED_BYTE&&(at=s.R8),Q===s.UNSIGNED_SHORT&&ft&&(at=ft.R16_EXT),Q===s.SHORT&&ft&&(at=ft.R16_SNORM_EXT)),C===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.R8UI),Q===s.UNSIGNED_SHORT&&(at=s.R16UI),Q===s.UNSIGNED_INT&&(at=s.R32UI),Q===s.BYTE&&(at=s.R8I),Q===s.SHORT&&(at=s.R16I),Q===s.INT&&(at=s.R32I)),C===s.RG&&(Q===s.FLOAT&&(at=s.RG32F),Q===s.HALF_FLOAT&&(at=s.RG16F),Q===s.UNSIGNED_BYTE&&(at=s.RG8),Q===s.UNSIGNED_SHORT&&ft&&(at=ft.RG16_EXT),Q===s.SHORT&&ft&&(at=ft.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.RG8UI),Q===s.UNSIGNED_SHORT&&(at=s.RG16UI),Q===s.UNSIGNED_INT&&(at=s.RG32UI),Q===s.BYTE&&(at=s.RG8I),Q===s.SHORT&&(at=s.RG16I),Q===s.INT&&(at=s.RG32I)),C===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(at=s.RGB16UI),Q===s.UNSIGNED_INT&&(at=s.RGB32UI),Q===s.BYTE&&(at=s.RGB8I),Q===s.SHORT&&(at=s.RGB16I),Q===s.INT&&(at=s.RGB32I)),C===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),Q===s.UNSIGNED_INT&&(at=s.RGBA32UI),Q===s.BYTE&&(at=s.RGBA8I),Q===s.SHORT&&(at=s.RGBA16I),Q===s.INT&&(at=s.RGBA32I)),C===s.RGB&&(Q===s.UNSIGNED_SHORT&&ft&&(at=ft.RGB16_EXT),Q===s.SHORT&&ft&&(at=ft.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),C===s.RGBA){let lt=Rt?kr:Ce.getTransfer(ut);Q===s.FLOAT&&(at=s.RGBA32F),Q===s.HALF_FLOAT&&(at=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(at=lt===Oe?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&ft&&(at=ft.RGBA16_EXT),Q===s.SHORT&&ft&&(at=ft.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(F,C){let Q;return F?C===null||C===Jn||C===As?Q=s.DEPTH24_STENCIL8:C===In?Q=s.DEPTH32F_STENCIL8:C===lr&&(Q=s.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Jn||C===As?Q=s.DEPTH_COMPONENT24:C===In?Q=s.DEPTH_COMPONENT32F:C===lr&&(Q=s.DEPTH_COMPONENT16),Q}function w(F,C){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==ze&&F.minFilter!==Qe?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){let C=new WeakRef(F);n.get(F).__ref=C,d.add(C),v.register(F,C,C)}function A(F){let C=n.get(F).__ref;C!==void 0&&(d.delete(C),v.unregister(C))}function U(F){I(F.target)}function N(F){P(F.target)}function I(F){F.removeEventListener("dispose",U),A(F),H(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function P(F){F.removeEventListener("dispose",N),A(F),T(F)}function O(){for(let F of d){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):I(C))}d.clear(),u.clear()}function H(F){let C=n.get(F);if(C.__webglInit===void 0)return;let Q=F.source,pt=f.get(Q);if(pt){let ut=pt[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&G(F),Object.keys(pt).length===0&&f.delete(Q)}n.remove(F)}function G(F){let C=n.get(F);s.deleteTexture(C.__webglTexture);let Q=F.source,pt=f.get(Q);delete pt[C.__cacheKey],o.memory.textures--}function T(F){let C=n.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Q=F.depthTexture;if(Q&&Q.renderTarget===F&&I(Q),F.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(C.__webglFramebuffer[ut]))for(let Rt=0;Rt<C.__webglFramebuffer[ut].length;Rt++)s.deleteFramebuffer(C.__webglFramebuffer[ut][Rt]);else s.deleteFramebuffer(C.__webglFramebuffer[ut]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ut])}else{if(Array.isArray(C.__webglFramebuffer))for(let ut=0;ut<C.__webglFramebuffer.length;ut++)s.deleteFramebuffer(C.__webglFramebuffer[ut]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ut=0;ut<C.__webglColorRenderbuffer.length;ut++)C.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ut]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pt=F.textures;for(let ut=0,Rt=pt.length;ut<Rt;ut++){let ft=n.get(pt[ut]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(pt[ut])}n.remove(F)}let z=0;function D(){z=0}function Z(){return z}function j(F){z=F}function K(){let F=z;return F>=i.maxTextures&&he("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,F}function W(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function Y(F,C){let Q=n.get(F);if(F.isVideoTexture&&Ne(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Q.__version!==F.version){let pt=F.image;if(pt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(Q,F,C);return}}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+C)}function st(F,C){let Q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){ct(Q,F,C);return}else F.isExternalTexture&&(Q.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+C)}function gt(F,C){let Q=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){ct(Q,F,C);return}e.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+C)}function ht(F,C){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){Et(Q,F,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+C)}let wt={[Da]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[Ua]:s.MIRRORED_REPEAT},jt={[ze]:s.NEAREST,[cl]:s.NEAREST_MIPMAP_NEAREST,[Dh]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[Wd]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},xt={[Zd]:s.NEVER,[Wh]:s.ALWAYS,[Jd]:s.LESS,[Gh]:s.LEQUAL,[$d]:s.EQUAL,[Hh]:s.GEQUAL,[Kd]:s.GREATER,[jd]:s.NOTEQUAL};function Wt(F,C){let Q=C.magFilter,pt=C.minFilter;if(C.type===In&&C.format!==wi&&C.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((Q!==ze||pt!==ze&&pt!==cl)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=ze,pt=pt!==ze&&pt!==Qe&&C.mipmaps.length>0?cl:ze),s.texParameteri(F,s.TEXTURE_WRAP_S,wt[C.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,wt[C.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,wt[C.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,jt[Q]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,jt[pt]),C.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,xt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ze||C.minFilter!==Dh&&C.minFilter!==Fn||C.type===In&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function te(F,C){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",U),E(C));let pt=C.source,ut=f.get(pt);ut===void 0&&(ut={},f.set(pt,ut));let Rt=W(C);if(Rt!==F.__cacheKey){ut[Rt]===void 0&&(ut[Rt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ut[Rt].usedTimes++;let ft=ut[F.__cacheKey];ft!==void 0&&(ut[F.__cacheKey].usedTimes--,ft.usedTimes===0&&G(C)),F.__cacheKey=Rt,F.__webglTexture=ut[Rt].texture}return Q}function J(F,C,Q){return Math.floor(Math.floor(F/Q)/C)}function it(F,C,Q,pt){let Rt=F.updateRanges;if(Rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,Q,pt,C.data);else{Rt.sort((Ht,V)=>Ht.start-V.start);let ft=0;for(let Ht=1;Ht<Rt.length;Ht++){let V=Rt[ft],nt=Rt[Ht],vt=V.start+V.count,At=J(nt.start,C.width,4),It=J(V.start,C.width,4);nt.start<=vt+1&&At===It&&J(nt.start+nt.count-1,C.width,4)===At?V.count=Math.max(V.count,nt.start+nt.count-V.start):(++ft,Rt[ft]=nt)}Rt.length=ft+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),lt=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Ht=0,V=Rt.length;Ht<V;Ht++){let nt=Rt[Ht],vt=Math.floor(nt.start/4),At=Math.ceil(nt.count/4),It=vt%C.width,zt=Math.floor(vt/C.width),ne=At,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,It),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,It,zt,ne,mt,Q,pt,C.data)}F.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function ct(F,C,Q){let pt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pt=s.TEXTURE_3D);let ut=te(F,C),Rt=C.source;e.bindTexture(pt,F.__webglTexture,s.TEXTURE0+Q);let ft=n.get(Rt);if(Rt.version!==ft.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let mt=Ce.getPrimaries(Ce.workingColorSpace),me=C.colorSpace===Yi?null:Ce.getPrimaries(C.colorSpace),qt=C.colorSpace===Yi||mt===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let lt=y(C.image,!1,i.maxTextureSize);lt=Ut(C,lt);let Tt=r.convert(C.format,C.colorSpace),Ht=r.convert(C.type),V=b(C.internalFormat,Tt,Ht,C.normalized,C.colorSpace,C.isVideoTexture);Wt(pt,C);let nt,vt=C.mipmaps,At=C.isVideoTexture!==!0,It=ft.__version===void 0||ut===!0,zt=Rt.dataReady,ne=w(C,lt);if(C.isDepthTexture)V=x(C.format===Ri,C.type),It&&(At?e.texStorage2D(s.TEXTURE_2D,1,V,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,V,lt.width,lt.height,0,Tt,Ht,null));else if(C.isDataTexture)if(vt.length>0){At&&It&&e.texStorage2D(s.TEXTURE_2D,ne,V,vt[0].width,vt[0].height);for(let mt=0,me=vt.length;mt<me;mt++)nt=vt[mt],At?zt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,Tt,Ht,nt.data):e.texImage2D(s.TEXTURE_2D,mt,V,nt.width,nt.height,0,Tt,Ht,nt.data);C.generateMipmaps=!1}else At?(It&&e.texStorage2D(s.TEXTURE_2D,ne,V,lt.width,lt.height),zt&&it(C,lt,Tt,Ht)):e.texImage2D(s.TEXTURE_2D,0,V,lt.width,lt.height,0,Tt,Ht,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){At&&It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,V,vt[0].width,vt[0].height,lt.depth);for(let mt=0,me=vt.length;mt<me;mt++)if(nt=vt[mt],C.format!==rn)if(Tt!==null)if(At){if(zt)if(C.layerUpdates.size>0){let qt=Kh(nt.width,nt.height,C.format,C.type);for(let Ft of C.layerUpdates){let oe=nt.data.subarray(Ft*qt/nt.data.BYTES_PER_ELEMENT,(Ft+1)*qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Ft,nt.width,nt.height,1,Tt,oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,lt.depth,Tt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,V,nt.width,nt.height,lt.depth,0,nt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,lt.depth,Tt,Ht,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,V,nt.width,nt.height,lt.depth,0,Tt,Ht,nt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{At&&It&&e.texStorage2D(s.TEXTURE_2D,ne,V,vt[0].width,vt[0].height);for(let mt=0,me=vt.length;mt<me;mt++)nt=vt[mt],C.format!==rn?Tt!==null?At?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,Tt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,V,nt.width,nt.height,0,nt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?zt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,nt.width,nt.height,Tt,Ht,nt.data):e.texImage2D(s.TEXTURE_2D,mt,V,nt.width,nt.height,0,Tt,Ht,nt.data)}else if(C.isDataArrayTexture)if(At){if(It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,V,lt.width,lt.height,lt.depth),zt)if(C.layerUpdates.size>0){let mt=Kh(lt.width,lt.height,C.format,C.type);for(let me of C.layerUpdates){let qt=lt.data.subarray(me*mt/lt.data.BYTES_PER_ELEMENT,(me+1)*mt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,lt.width,lt.height,1,Tt,Ht,qt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Ht,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,V,lt.width,lt.height,lt.depth,0,Tt,Ht,lt.data);else if(C.isData3DTexture)At?(It&&e.texStorage3D(s.TEXTURE_3D,ne,V,lt.width,lt.height,lt.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Ht,lt.data)):e.texImage3D(s.TEXTURE_3D,0,V,lt.width,lt.height,lt.depth,0,Tt,Ht,lt.data);else if(C.isFramebufferTexture){if(It)if(At)e.texStorage2D(s.TEXTURE_2D,ne,V,lt.width,lt.height);else{let mt=lt.width,me=lt.height;for(let qt=0;qt<ne;qt++)e.texImage2D(s.TEXTURE_2D,qt,V,mt,me,0,Tt,Ht,null),mt>>=1,me>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let mt=s.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==mt){mt.appendChild(lt),u.add(C),mt.onpaint=oe=>{let Ie=oe.changedElements;for(let _n of u)Ie.includes(_n.image)&&(_n.needsUpdate=!0)},mt.requestPaint();return}let me;try{me=mt.getElementImageDefaultSize(lt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;mt.requestPaint();return}let qt=Math.ceil(me.width),Ft=Math.ceil(me.height);if(qt===0||Ft===0)return;(It||F.__width!==qt||F.__height!==Ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qt,Ft,0,s.RGBA,s.UNSIGNED_BYTE,null),F.__width=qt,F.__height=Ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,lt,{width:qt,height:Ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(At&&It){let mt=ie(vt[0]);e.texStorage2D(s.TEXTURE_2D,ne,V,mt.width,mt.height)}for(let mt=0,me=vt.length;mt<me;mt++)nt=vt[mt],At?zt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,Tt,Ht,nt):e.texImage2D(s.TEXTURE_2D,mt,V,Tt,Ht,nt);C.generateMipmaps=!1}else if(At){if(It){let mt=ie(lt);e.texStorage2D(s.TEXTURE_2D,ne,V,mt.width,mt.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Ht,lt)}else e.texImage2D(s.TEXTURE_2D,0,V,Tt,Ht,lt);M(C)&&C.mipmapsAutoUpdate===!0&&_(pt),ft.__version=Rt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Et(F,C,Q){if(C.image.length!==6)return;let pt=te(F,C),ut=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+Q);let Rt=n.get(ut);if(ut.version!==Rt.__version||pt===!0){e.activeTexture(s.TEXTURE0+Q);let ft=Ce.getPrimaries(Ce.workingColorSpace),at=C.colorSpace===Yi?null:Ce.getPrimaries(C.colorSpace),lt=C.colorSpace===Yi||ft===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ht=C.image[0]&&C.image[0].isDataTexture,V=[];for(let Ft=0;Ft<6;Ft++)!Tt&&!Ht?V[Ft]=y(C.image[Ft],!0,i.maxCubemapSize):V[Ft]=Ht?C.image[Ft].image:C.image[Ft],V[Ft]=Ut(C,V[Ft]);let nt=V[0],vt=r.convert(C.format,C.colorSpace),At=r.convert(C.type),It=b(C.internalFormat,vt,At,C.normalized,C.colorSpace),zt=C.isVideoTexture!==!0,ne=Rt.__version===void 0||pt===!0,mt=ut.dataReady,me=w(C,nt);Wt(s.TEXTURE_CUBE_MAP,C);let qt;if(C.isDepthTexture){if(It=x(C.format===Ri,C.type),ne)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,It,nt.width,nt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,It,nt.width,nt.height,0,vt,At,null)}else if(Tt){zt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,me,It,nt.width,nt.height);for(let Ft=0;Ft<6;Ft++){qt=V[Ft].mipmaps;for(let oe=0;oe<qt.length;oe++){let Ie=qt[oe];C.format!==rn?vt!==null?zt?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,Ie.width,Ie.height,vt,Ie.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,It,Ie.width,Ie.height,0,Ie.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,0,0,Ie.width,Ie.height,vt,At,Ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe,It,Ie.width,Ie.height,0,vt,At,Ie.data)}}}else{if(qt=C.mipmaps,zt&&ne){qt.length>0&&me++;let Ft=ie(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,me,It,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Ht){zt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,V[Ft].width,V[Ft].height,vt,At,V[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,It,V[Ft].width,V[Ft].height,0,vt,At,V[Ft].data);for(let oe=0;oe<qt.length;oe++){let _n=qt[oe].image[Ft].image;zt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,_n.width,_n.height,vt,At,_n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,It,_n.width,_n.height,0,vt,At,_n.data)}}else{zt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,vt,At,V[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,It,vt,At,V[Ft]);for(let oe=0;oe<qt.length;oe++){let Ie=qt[oe];zt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,0,0,vt,At,Ie.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,oe+1,It,vt,At,Ie.image[Ft])}}}M(C)&&C.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Rt.__version=ut.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function _t(F,C,Q,pt,ut,Rt){let ft=r.convert(Q.format,Q.colorSpace),at=r.convert(Q.type),lt=b(Q.internalFormat,ft,at,Q.normalized,Q.colorSpace),Tt=n.get(C),Ht=n.get(Q);if(Ht.__renderTarget=C,!Tt.__hasExternalTextures){let V=Math.max(1,C.width>>Rt),nt=Math.max(1,C.height>>Rt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,Rt,lt,V,nt,C.depth,0,ft,at,null):e.texImage2D(ut,Rt,lt,V,nt,0,ft,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,F),bt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ut,Ht.__webglTexture,0,Ee(C)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ut,Ht.__webglTexture,Rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(F,C,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,F),C.depthBuffer){let pt=C.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,Rt=x(C.stencilBuffer,ut),ft=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(C),Rt,C.width,C.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(C),Rt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,F)}else{let pt=C.textures;for(let ut=0;ut<pt.length;ut++){let Rt=pt[ut],ft=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),lt=b(Rt.internalFormat,ft,at,Rt.normalized,Rt.colorSpace);bt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(C),lt,C.width,C.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(C),lt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,lt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(F,C,Q){let pt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(C.depthTexture);ut.__renderTarget=C;let Rt=pt?C.depthTexture.image[0]:C.depthTexture.image;(!ut.__webglTexture||Rt.width!==C.width||Rt.height!==C.height)&&(Rt.width=C.width,Rt.height=C.height,C.depthTexture.needsUpdate=!0),pt?ht(C.depthTexture,0):Y(C.depthTexture,0);let ft=ut.__webglTexture,at=Ee(C),lt=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Tt=C.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===wi)bt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,lt,ft,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,lt,ft,0);else if(C.depthTexture.format===Ri)bt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,lt,ft,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,lt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(F){let C=n.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let pt=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pt){let ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=pt}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(Q)for(let pt=0;pt<6;pt++)Xt(C.__webglFramebuffer[pt],F,pt);else F.texture.mipmaps.length>0?Xt(C.__webglFramebuffer[0],F,0):Xt(C.__webglFramebuffer,F,0);else if(Q){C.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[pt]),C.__webglDepthbuffer[pt]===void 0)C.__webglDepthbuffer[pt]=s.createRenderbuffer(),Zt(C.__webglDepthbuffer[pt],F,!1);else{let ut=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=C.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,Rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,Rt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Zt(C.__webglDepthbuffer,F,!1);else{let ut=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,Rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(F,C,Q){let pt=n.get(F);C!==void 0&&_t(pt.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&fe(F)}function ve(F){let C=F.texture,Q=n.get(F),pt=n.get(C);F.addEventListener("dispose",N),E(F);let ut=F.textures,Rt=F.isWebGLCubeRenderTarget===!0,ft=ut.length>1;if(ft||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=C.version,o.memory.textures++),Rt){Q.__webglFramebuffer=[];for(let at=0;at<6;at++)if(C.mipmaps.length>0){Q.__webglFramebuffer[at]=[];for(let lt=0;lt<C.mipmaps.length;lt++)Q.__webglFramebuffer[at][lt]=s.createFramebuffer()}else Q.__webglFramebuffer[at]=s.createFramebuffer()}else{if(C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let at=0;at<C.mipmaps.length;at++)Q.__webglFramebuffer[at]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(ft)for(let at=0,lt=ut.length;at<lt;at++){let Tt=n.get(ut[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&bt(F)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let lt=ut[at];Q.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[at]);let Tt=r.convert(lt.format,lt.colorSpace),Ht=r.convert(lt.type),V=b(lt.internalFormat,Tt,Ht,lt.normalized,lt.colorSpace,F.isXRRenderTarget===!0),nt=Ee(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,V,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,Q.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(Q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,C);for(let at=0;at<6;at++)if(C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)_t(Q.__webglFramebuffer[at][lt],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else _t(Q.__webglFramebuffer[at],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(C)?_(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let at=0,lt=ut.length;at<lt;at++){let Tt=ut[at],Ht=n.get(Tt),V=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,Ht.__webglTexture),Wt(V,Tt),_t(Q.__webglFramebuffer,F,Tt,s.COLOR_ATTACHMENT0+at,V,0),M(Tt)&&_(V)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,pt.__webglTexture),Wt(at,C),C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)_t(Q.__webglFramebuffer[lt],F,C,s.COLOR_ATTACHMENT0,at,lt);else _t(Q.__webglFramebuffer,F,C,s.COLOR_ATTACHMENT0,at,0);M(C)?_(at):C.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&fe(F)}function X(F){let C=F.textures;for(let Q=0,pt=C.length;Q<pt;Q++){let ut=C[Q];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let Rt=S(F),ft=n.get(ut).__webglTexture;e.bindTexture(Rt,ft),_(Rt),e.unbindTexture()}}}let He=[];function pe(F){if(F.samples>0){if(bt(F)===!1){let C=F.textures,Q=F.width,pt=F.height,ut=s.COLOR_BUFFER_BIT,Rt=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(F),at=C.length>1;if(at)for(let Tt=0;Tt<C.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Tt=0;Tt<C.length;Tt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[Tt]);let Ht=n.get(C[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ht,0)}s.blitFramebuffer(0,0,Q,pt,0,0,Q,pt,ut,s.NEAREST),l===!0&&(He.length=0,He.push(s.COLOR_ATTACHMENT0+Tt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&He.push(Rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<C.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,ft.__webglColorRenderbuffer[Tt]);let Ht=n.get(C[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let C=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ee(F){return Math.min(i.maxSamples,F.samples)}function bt(F){let C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ne(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function Ut(F,C){let Q=F.colorSpace,pt=F.format,ut=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==_s&&Q!==Yi&&(Ce.getTransfer(Q)===Oe?(pt!==rn||ut!==tn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",Q)),C}function ie(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=D,this.getTextureUnits=Z,this.setTextureUnits=j,this.setTexture2D=Y,this.setTexture2DArray=st,this.setTexture3D=gt,this.setTextureCube=ht,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=bt,this.dispose=O}function Ly(s,t){function e(n,i=Yi){let r,o=Ce.getTransfer(i);if(n===tn)return s.UNSIGNED_BYTE;if(n===ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return s.BYTE;if(n===Fh)return s.SHORT;if(n===lr)return s.UNSIGNED_SHORT;if(n===hl)return s.INT;if(n===Jn)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===$n)return s.HALF_FLOAT;if(n===Bh)return s.ALPHA;if(n===kh)return s.RGB;if(n===rn)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===cr)return s.RED;if(n===fl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===pl)return s.RG_INTEGER;if(n===ml)return s.RGBA_INTEGER;if(n===yo||n===_o||n===Mo||n===So)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===Ml||n===Sl||n===bl||n===wl||n===bo||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===Ml)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Vl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===wo||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ny=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:Ny,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,f=null,d=null,v=typeof XRWebGLBinding<"u",p=new au,g={},y=e.getContextAttributes(),M=null,_=null,S=[],b=[],x=new Ct,w=null,E=null,A=new Cn;A.viewport=new Ve;let U=new Cn;U.viewport=new Ve;let N=[A,U],I=new ll,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=S[W];return Y===void 0&&(Y=new tr,S[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=S[W];return Y===void 0&&(Y=new tr,S[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=S[W];return Y===void 0&&(Y=new tr,S[W]=Y),Y.getHandSpace()};function H(W){let Y=b.indexOf(W.inputSource);if(Y===-1)return;let st=S[Y];st!==void 0&&(st.update(W.inputSource,W.frame,c||o),st.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",T);for(let W=0;W<S.length;W++){let Y=b[W];Y!==null&&(b[W]=null,S[W].disconnect(Y))}P=null,O=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),f=null,m=null,u=null,i=null,_=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),E!==null){let W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",G),i.addEventListener("inputsourceschange",T),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,gt=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?Ri:wi,gt=y.stencil?As:Jn);let wt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(wt),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new gn(m.textureWidth,m.textureHeight,{format:rn,type:tn,depthTexture:new di(m.textureWidth,m.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function T(W){for(let Y=0;Y<W.removed.length;Y++){let st=W.removed[Y],gt=b.indexOf(st);gt>=0&&(b[gt]=null,S[gt].disconnect(st))}for(let Y=0;Y<W.added.length;Y++){let st=W.added[Y],gt=b.indexOf(st);if(gt===-1){for(let wt=0;wt<S.length;wt++)if(wt>=b.length){b.push(st),gt=wt;break}else if(b[wt]===null){b[wt]=st,gt=wt;break}if(gt===-1)break}let ht=S[gt];ht&&ht.connect(st)}}function z(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let Y=W.near,st=W.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(st=p.depthFar)),I.near=U.near=A.near=Y,I.far=U.far=A.far=st,(P!==I.near||O!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,O=I.far),I.layers.mask=W.layers.mask|6,A.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let gt=W.parent,ht=I.cameras;z(I,gt);for(let wt=0;wt<ht.length;wt++)z(ht[wt],gt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),D(W,I,gt)};function D(W,Y,st){st===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(st.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Oa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(W){l=W,m!==null&&(m.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(W){return g[W]};let Z=null;function j(W,Y){if(h=Y.getViewerPose(c||o),d=Y,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let gt=!1;st.length!==I.cameras.length&&(I.cameras.length=0,gt=!0);for(let xt=0;xt<st.length;xt++){let Wt=st[xt],te=null;if(f!==null)te=f.getViewport(Wt);else{let it=u.getViewSubImage(m,Wt);te=it.viewport,xt===0&&(t.setRenderTargetTextures(_,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(_))}let J=N[xt];J===void 0&&(J=new Cn,J.layers.enable(xt),J.viewport=new Ve,N[xt]=J),J.matrix.fromArray(Wt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Wt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(te.x,te.y,te.width,te.height),xt===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),gt===!0&&I.cameras.push(J)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let xt=u.getDepthInformation(st[0]);xt&&xt.isValid&&xt.texture&&p.init(xt,i.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<st.length;xt++){let Wt=st[xt].camera;if(Wt){let te=g[Wt];te||(te=new jr,g[Wt]=te);let J=u.getCameraImage(Wt);te.sourceTexture=J}}}}for(let st=0;st<S.length;st++){let gt=b[st],ht=S[st];gt!==null&&ht!==void 0&&ht.update(gt,Y,c||o)}Z&&Z(W,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),d=null}let K=new Df;K.setAnimationLoop(j),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},Uy=new se,Wf=new de;Wf.set(-1,0,0,0,1,0,0,0,1);function Fy(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Zh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),m(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function m(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Oy(s,t,e,n){let i={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,M){let _=i[y.id];_===void 0&&(d(y),_=l(y),i[y.id]=_,y.addEventListener("dispose",p));let S=M.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=s.createBuffer(),_=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=_.length;b<x;b++){let w=_[b];if(Array.isArray(w))for(let E=0,A=w.length;E<A;E++)h(w[E],b,E,S);else h(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,S){if(m(y,M,_,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let E=0;E<x.length;E++){let A=x[E],U=v(A,!0);u(A,y.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function m(y,M,_,S){let b=y.value,x=M+"_"+_;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],E=!1;for(let A=0;A<b.length;A++)f(b[A],w,A)===!0&&(E=!0);return E}return f(b,S,x)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let S=M[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function d(y){let M=y.uniforms,_=0,S=16;for(let x=0,w=M.length;x<w;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,U=E.length;A<U;A++){let N=E[A],I=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(M[x])||Array.isArray(N.value),O=_;for(let G=0,T=I.length;G<T;G++){let z=I[G],D=v(z,P),Z=_%S,j=Z%D.boundary,K=Z+j;_+=j,K!==0&&S-K<D.storage&&(_+=S-K),G===0&&(O=_),_+=D.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((_-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):he("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let M=y.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function By(){return Ii===null&&(Ii=new Hi(zy,16,16,hs,$n),Ii.name="DFG_LUT",Ii.minFilter=Qe,Ii.magFilter=Qe,Ii.wrapS=Xn,Ii.wrapT=Xn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var jl=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:f=tn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=f,p=new Set([ml,pl,fl]),g=new Set([tn,Jn,lr,As,ul,dl]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,N=null,I=null,P=null,O=null;this._outputColorSpace=bn;let H=0,G=0,T=null,z=-1,D=null,Z=new Ve,j=new Ve,K=null,W=new Me(0),Y=0,st=e.width,gt=e.height,ht=1,wt=null,jt=null,xt=new Ve(0,0,st,gt),Wt=new Ve(0,0,st,gt),te=!1,J=new Xi,it=new Ga,ct=!1,Et=!1,_t=new se,Zt=new k,Xt=new Ve,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ve(){return T===null?ht:1}let X=n;function He(R,q){return e.getContext(R,q)}let pe,Ee,bt,Ne,Ut,ie,F,C,Q,pt,ut,Rt,ft,at,lt,Tt,Ht,V,nt,vt,At,It,zt;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),X===null){let q="webgl2";if(X=He(q,R),X===null)throw He(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),le("WebGLRenderer: "+R.message),R}function ne(){pe=new $x(X),pe.init(),At=new Ly(X,pe),Ee=new Bx(X,pe,t,At),bt=new Iy(X,pe),Ee.reversedDepthBuffer&&m&&bt.buffers.depth.setReversed(!0),I=X.createFramebuffer(),P=X.createFramebuffer(),O=X.createFramebuffer(),Ne=new Qx(X),Ut=new gy,ie=new Py(X,pe,bt,Ut,Ee,At,Ne),F=new Jx(A),C=new jm(X),It=new Ox(X,C),Q=new Kx(X,C,Ne,It),pt=new ev(X,Q,C,It,Ne),V=new tv(X,Ee,ie),lt=new kx(Ut),ut=new my(A,F,pe,Ee,It,lt),Rt=new Fy(A,Ut),ft=new vy,at=new wy(pe),Ht=new Fx(A,F,bt,pt,d,l),Tt=new Ry(A,pt,Ee),zt=new Oy(X,Ne,Ee,bt),nt=new zx(X,pe,Ne),vt=new jx(X,pe,Ne),Ne.programs=ut.programs,A.capabilities=Ee,A.extensions=pe,A.properties=Ut,A.renderLists=ft,A.shadowMap=Tt,A.state=bt,A.info=Ne}v!==tn&&(E=new iv(v,e.width,e.height,a,i,r));let mt=new lu(A,X);this.xr=mt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(R){R===void 0||R===ht||(ht=R,this.setSize(st,gt,!1))},this.getSize=function(R){return R.set(st,gt)},this.setSize=function(R,q,ot=!0){if(mt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}st=R,gt=q,e.width=Math.floor(R*ht),e.height=Math.floor(q*ht),ot===!0&&(e.style.width=R+"px",e.style.height=q+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(st*ht,gt*ht).floor()},this.setDrawingBufferSize=function(R,q,ot){st=R,gt=q,ht=ot,e.width=Math.floor(R*ot),e.height=Math.floor(q*ot),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(v===tn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,q,ot,tt){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,q,ot,tt),bt.viewport(Z.copy(xt).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(Wt)},this.setScissor=function(R,q,ot,tt){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,q,ot,tt),bt.scissor(j.copy(Wt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){bt.setScissorTest(te=R)},this.setOpaqueSort=function(R){wt=R},this.setTransparentSort=function(R){jt=R},this.getClearColor=function(R){return R.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ot=!0){let tt=0;if(R){let et=!1;if(T!==null){let Nt=T.texture.format;et=p.has(Nt)}if(et){let Nt=T.texture.type,$t=g.has(Nt),Pt=Ht.getClearColor(),Bt=Ht.getClearAlpha(),ee=Pt.r,ae=Pt.g,Se=Pt.b;$t?(y[0]=ee,y[1]=ae,y[2]=Se,y[3]=Bt,X.clearBufferuiv(X.COLOR,0,y)):(M[0]=ee,M[1]=ae,M[2]=Se,M[3]=Bt,X.clearBufferiv(X.COLOR,0,M))}else tt|=X.COLOR_BUFFER_BIT}q&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),E!==null&&E.dispose(),Ht.dispose(),ft.dispose(),at.dispose(),ie.dispose(),Ut.dispose(),F.dispose(),pt.dispose(),Q.dispose(),It.dispose(),zt.dispose(),ut.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Tr),mt.removeEventListener("sessionend",ti),ri.stop()};function me(R){R.preventDefault(),Xh("WebGLRenderer: Context Lost."),U=!0}function qt(){Xh("WebGLRenderer: Context Restored."),U=!1;let R=Ne.autoReset,q=Tt.enabled,ot=Tt.autoUpdate,tt=Tt.needsUpdate,et=Tt.type;ne(),Ne.autoReset=R,Tt.enabled=q,Tt.autoUpdate=ot,Tt.needsUpdate=tt,Tt.type=et}function Ft(R){le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let q=R.target;q.removeEventListener("dispose",oe),Ie(q)}function Ie(R){_n(R),Ut.remove(R)}function _n(R){let q=Ut.get(R).programs;q!==void 0&&(q.forEach(function(ot){ut.releaseProgram(ot)}),(R.isShaderMaterial||R.isNodeMaterial)&&ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ot,tt,et,Nt){q===null&&(q=fe);let $t=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=Er(R,q,ot,tt,et);bt.setMaterial(tt,$t);let Bt=ot.index,ee=1;if(tt.wireframe===!0){if(Bt=Q.getWireframeAttribute(ot),Bt===void 0)return;ee=2}let ae=ot.drawRange,Se=ot.attributes.position,Kt=ae.start*ee,ye=(ae.start+ae.count)*ee;Nt!==null&&(Kt=Math.max(Kt,Nt.start*ee),ye=Math.min(ye,(Nt.start+Nt.count)*ee)),Bt!==null?(Kt=Math.max(Kt,0),ye=Math.min(ye,Bt.count)):Se!=null&&(Kt=Math.max(Kt,0),ye=Math.min(ye,Se.count));let Ze=ye-Kt;if(Ze<0||Ze===1/0)return;It.setup(et,tt,Pt,ot,Bt);let Pe,Ue=nt;if(Bt!==null&&(Pe=C.get(Bt),Ue=vt,Ue.setIndex(Pe)),et.isMesh)tt.wireframe===!0?(bt.setLineWidth(tt.wireframeLinewidth*ve()),Ue.setMode(X.LINES)):Ue.setMode(X.TRIANGLES);else if(et.isLine){let fn=tt.linewidth;fn===void 0&&(fn=1),bt.setLineWidth(fn*ve()),et.isLineSegments?Ue.setMode(X.LINES):et.isLineLoop?Ue.setMode(X.LINE_LOOP):Ue.setMode(X.LINE_STRIP)}else et.isPoints?Ue.setMode(X.POINTS):et.isSprite&&Ue.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let fn=et._multiDrawStarts,Jt=et._multiDrawCounts,on=et._multiDrawCount,L=Bt?C.get(Bt).bytesPerElement:1,B=Ut.get(tt).currentProgram.getUniforms();for(let $=0;$<on;$++)B.setValue(X,"_gl_DrawID",$),Ue.render(fn[$]/L,Jt[$])}else if(et.isInstancedMesh)Ue.renderInstances(Kt,Ze,et.count);else if(ot.isInstancedBufferGeometry){let fn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Jt=Math.min(ot.instanceCount,fn);Ue.renderInstances(Kt,Ze,Jt)}else Ue.render(Kt,Ze)};function wr(R,q,ot,tt){N!==null&&R.isNodeMaterial&&N.setObject(tt,R),ct===!0&&lt.setState(R,ot,!1),R.transparent===!0&&R.side===ge&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,Fi(R,q,tt),R.side=Ei,R.needsUpdate=!0,Fi(R,q,tt),R.side=ge):Fi(R,q,tt)}this.compile=function(R,q,ot=null){ot===null&&(ot=R),N!==null&&N.renderStart(R,q,ot),b=at.get(ot),b.init(q),w.push(b),ot.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),R!==ot&&R.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Et=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,Et),ct===!0&&lt.setGlobalState(this.clippingPlanes,q),N!==null&&Tt.render(b.state.shadowsArray,ot,q);let tt=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Nt=et.material;if(Nt)if(Array.isArray(Nt))for(let $t=0;$t<Nt.length;$t++){let Pt=Nt[$t];wr(Pt,ot,q,et),tt.add(Pt)}else wr(Nt,ot,q,et),tt.add(Nt)}),b=w.pop(),N!==null&&N.renderEnd(),tt},this.compileAsync=function(R,q,ot=null){let tt=this.compile(R,q,ot);return new Promise(et=>{function Nt(){if(tt.forEach(function($t){let Bt=Ut.get($t).currentProgram;(Bt===void 0||Bt.isReady())&&tt.delete($t)}),tt.size===0){et(R);return}setTimeout(Nt,10)}pe.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ps=null;function De(R){ps&&ps(R)}function Tr(){ri.stop()}function ti(){ri.start()}let ri=new Df;ri.setAnimationLoop(De),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(R){ps=R,mt.setAnimationLoop(R),R===null?ri.stop():ri.start()},mt.addEventListener("sessionstart",Tr),mt.addEventListener("sessionend",ti),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(R,q);let ot=mt.enabled===!0&&mt.isPresenting===!0,tt=E!==null&&(T===null||ot)&&E.begin(A,T);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(q),q=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,q,T),b=at.get(R,w.length),b.init(q),b.state.textureUnits=ie.getTextureUnits(),w.push(b),_t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?it.setFromArrayCamera(q):J.setFromProjectionMatrix(_t,ni,q.reversedDepth),Et=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,Et),S=ft.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let $t=A.xr.getDepthSensingMesh();$t!==null&&Ar($t,q,-1/0,A.sortObjects)}Ar(R,q,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(wt,jt),ue=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ue&&Ht.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&lt.beginShadows();let et=b.state.shadowsArray;if(Tt.render(et,R,q),ct===!0&&lt.endShadows(),(tt&&E.hasRenderPass())===!1){let $t=S.opaque,Pt=S.transmissive;if(b.setupLights(),q.isArrayCamera){let Bt=q.cameras;if(Pt.length>0)for(let ee=0,ae=Bt.length;ee<ae;ee++){let Se=Bt[ee];Xo($t,Pt,R,Se)}ue&&Ht.render(R);for(let ee=0,ae=Bt.length;ee<ae;ee++){let Se=Bt[ee];Wo(S,R,Se,Se.viewport)}}else Pt.length>0&&Xo($t,Pt,R,q),ue&&Ht.render(R),Wo(S,R,q)}T!==null&&G===0&&(ie.updateMultisampleRenderTarget(T),ie.updateRenderTargetMipmap(T)),tt&&E.end(A),R.isScene===!0&&R.onAfterRender(A,R,q),It.resetDefaultState(),z=-1,D=null,w.pop(),w.length>0?(b=w[w.length-1],ie.setTextureUnits(b.state.textureUnits),ct===!0&&lt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,N!==null&&N.renderEnd()};function Ar(R,q,ot,tt){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let $t=q.isArrayCamera?it:J;if(!R.frustumCulled||R.intersectsFrustum($t)){tt&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let Pt=pt.update(R),Bt=R.material;Bt.visible&&S.push(R,Pt,Bt,ot,Xt.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let $t=q.isArrayCamera?it:J;if(!R.frustumCulled||R.intersectsFrustum($t)){let Pt=pt.update(R),Bt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Xt.copy(Pt.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(Bt)){let ee=Pt.groups;for(let ae=0,Se=ee.length;ae<Se;ae++){let Kt=ee[ae],ye=Bt[Kt.materialIndex];ye&&ye.visible&&S.push(R,Pt,ye,ot,Xt.z,Kt,q)}}else Bt.visible&&S.push(R,Pt,Bt,ot,Xt.z,null,q)}}}let Nt=R.children;for(let $t=0,Pt=Nt.length;$t<Pt;$t++)Ar(Nt[$t],q,ot,tt)}function Wo(R,q,ot,tt){let{opaque:et,transmissive:Nt,transparent:$t}=R;b.setupLightsView(ot),ct===!0&&lt.setGlobalState(A.clippingPlanes,ot),tt&&bt.viewport(Z.copy(tt)),et.length>0&&Us(et,q,ot),Nt.length>0&&Us(Nt,q,ot),$t.length>0&&Us($t,q,ot),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Xo(R,q,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let Kt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new gn(1,1,{generateMipmaps:!0,type:Kt?$n:tn,minFilter:Fn,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Nt=b.state.transmissionRenderTarget[tt.id],$t=tt.viewport||Z;Nt.setSize($t.z*A.transmissionResolutionScale,$t.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),Bt=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(Nt),A.getClearColor(W),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),ue&&Ht.render(ot);let ae=A.toneMapping;A.toneMapping=Ci;let Se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),ct===!0&&lt.setGlobalState(A.clippingPlanes,tt),Us(R,ot,tt),ie.updateMultisampleRenderTarget(Nt),ie.updateRenderTargetMipmap(Nt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ye=0,Ze=q.length;ye<Ze;ye++){let Pe=q[ye],{object:Ue,geometry:fn,material:Jt,group:on}=Pe;if(Jt.side===ge&&Ue.layers.test(tt.layers)){let L=Jt.side;Jt.side=vn,Jt.needsUpdate=!0,dn(Ue,ot,tt,fn,Jt,on),Jt.side=L,Jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(ie.updateMultisampleRenderTarget(Nt),ie.updateRenderTargetMipmap(Nt))}A.setRenderTarget(Pt,Bt,ee),A.setClearColor(W,Y),Se!==void 0&&(tt.viewport=Se),A.toneMapping=ae}function Us(R,q,ot){let tt=q.isScene===!0?q.overrideMaterial:null;for(let et=0,Nt=R.length;et<Nt;et++){let $t=R[et],{object:Pt,geometry:Bt,group:ee}=$t,ae=$t.material;ae.allowOverride===!0&&tt!==null&&(ae=tt),Pt.layers.test(ot.layers)&&dn(Pt,q,ot,Bt,ae,ee)}}function dn(R,q,ot,tt,et,Nt){N!==null&&et.isNodeMaterial&&N.setObject(R,et),R.onBeforeRender(A,q,ot,tt,et,Nt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(A,q,ot,tt,R,Nt),et.transparent===!0&&et.side===ge&&et.forceSinglePass===!1?(et.side=vn,et.needsUpdate=!0,A.renderBufferDirect(ot,q,tt,et,R,Nt),et.side=Ei,et.needsUpdate=!0,A.renderBufferDirect(ot,q,tt,et,R,Nt),et.side=ge):A.renderBufferDirect(ot,q,tt,et,R,Nt),R.onAfterRender(A,q,ot,tt,et,Nt)}function qo(R){let q=0;for(let ot of R)ot.texture!==null&&q++;return q}function Fi(R,q,ot){q.isScene!==!0&&(q=fe);let tt=Ut.get(R),et=b.state.lights,Nt=b.state.shadowsArray,$t=et.state.version,Pt=ut.getParameters(R,et.state,Nt,q,ot,b.state.lightProbeGridArray),Bt=ut.getProgramCacheKey(Pt),ee=tt.programs;tt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;tt.envMap=F.get(R.envMap||tt.environment,ae),tt.envMapRotation=tt.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",oe),ee=new Map,tt.programs=ee,tt.programVariants=new Map);let Se=ee.get(Bt);if(Se!==void 0){if(tt.currentProgram===Se&&tt.lightsStateVersion===$t)return Ke(R,Pt),Se}else Pt.uniforms=ut.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,ot,Pt),R.onBeforeCompile(Pt,A),Se=ut.acquireProgram(Pt,Bt),ee.set(Bt,Se),tt.uniforms=Pt.uniforms;let Kt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=lt.uniform),Ke(R,Pt),tt.needsLights=Dc(R),tt.lightsStateVersion=$t,tt.needsLights&&(Kt.ambientLightColor.value=et.state.ambient,Kt.sunLights.value=et.state.sun,Kt.sunLightShadows.value=et.state.sunShadow,Kt.directionalLights.value=et.state.directional,Kt.directionalLightShadows.value=et.state.directionalShadow,Kt.spotLights.value=et.state.spot,Kt.spotLightShadows.value=et.state.spotShadow,Kt.rectAreaLights.value=et.state.rectArea,Kt.ltc_1.value=et.state.rectAreaLTC1,Kt.ltc_2.value=et.state.rectAreaLTC2,Kt.pointLights.value=et.state.point,Kt.pointLightShadows.value=et.state.pointShadow,Kt.hemisphereLights.value=et.state.hemi,Kt.sunShadowMatrix.value=et.state.sunShadowMatrix,Kt.sunShadowCascade.value=et.state.sunShadowCascade,Kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Kt.spotLightMatrix.value=et.state.spotLightMatrix,Kt.spotLightMap.value=et.state.spotLightMap,Kt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=qo(b.state.lightProbeGridArray),tt.currentProgram=Se,tt.uniformsList=null,Se}function Nc(R,q,ot,tt,et){let Nt=Ut.get(R),$t=Nt.currentProgram.id+","+tt+","+et,Pt=Nt.programVariants.get($t);return Pt===void 0?(Pt=Fi(R,q,ot),Nt.programVariants.set($t,Pt)):(Nt.currentProgram=Pt,Nt.uniformsList=null,Nt.outputColorSpace=tt,Nt.toneMapping=et),Pt}function Yo(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=ur.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Ke(R,q){let ot=Ut.get(R);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function Er(R,q,ot,tt,et){q.isScene!==!0&&(q=fe),ie.resetTextureUnits();let Nt=q.fog,$t=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Pt=T===null?A.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ce.workingColorSpace,Bt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ee=F.get(tt.envMap||$t,Bt),ae=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Se=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Kt=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,Ze=!!ot.morphAttributes.color,Pe=Ci;tt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let Ue=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,fn=Ue!==void 0?Ue.length:0,Jt=Ut.get(tt),on=b.state.lights;if(ct===!0&&(Et===!0||R!==D)){let Lt=R===D&&tt.id===z;lt.setState(tt,R,Lt)}let L=!1,B=!1;tt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==on.state.version||et.isBatchedMesh&&Jt.batching===!1||!et.isBatchedMesh&&Jt.batching===!0||et.isBatchedMesh&&Jt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Jt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Jt.instancing===!1||!et.isInstancedMesh&&Jt.instancing===!0||et.isSkinnedMesh&&Jt.skinning===!1||!et.isSkinnedMesh&&Jt.skinning===!0||et.isInstancedMesh&&Jt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Jt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Jt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Jt.instancingMorph===!1&&et.morphTexture!==null||Jt.envMap!==ee||tt.fog===!0&&Jt.fog!==Nt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==lt.numPlanes||Jt.numIntersection!==lt.numIntersection)||Jt.vertexAlphas!==ae||Jt.vertexTangents!==Se||Jt.morphTargets!==Kt||Jt.morphNormals!==ye||Jt.morphColors!==Ze||Jt.morphTargetsCount!==fn||Jt.numLightProbeGrids!==qo(b.state.lightProbeGridArray)?L=!0:(Jt.outputColorSpace!==Pt||Jt.toneMapping!==Pe)&&(B=!0):(L=!0,Jt.__version=tt.version);let $=Jt.currentProgram;(L===!0||B===!0)&&($=B===!0?Nc(tt,q,et,Pt,Pe):Fi(tt,q,et),N&&tt.isNodeMaterial&&N.onUpdateProgram(tt,$,Jt));let rt=!1,Mt=!1,Gt=!1,Dt=$.getUniforms(),yt=Jt.uniforms;if(bt.useProgram($.program)&&(rt=!0,Mt=!0,Gt=!0),tt.id!==z&&(z=tt.id,Mt=!0),rt||D!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Dt.setValue(X,"projectionMatrix",R.projectionMatrix),Dt.setValue(X,"viewMatrix",R.matrixWorldInverse);let _e=Dt.map.cameraPosition;_e!==void 0&&_e.setValue(X,Zt.setFromMatrixPosition(R.matrixWorld)),Ee.logarithmicDepthBuffer&&Dt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Dt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,Mt=!0,Gt=!0)}if(Jt.needsLights&&(on.state.sunShadowMap.length>0&&Dt.setValue(X,"sunShadowMap",on.state.sunShadowMap,ie),on.state.directionalShadowMap.length>0&&Dt.setValue(X,"directionalShadowMap",on.state.directionalShadowMap,ie),on.state.spotShadowMap.length>0&&Dt.setValue(X,"spotShadowMap",on.state.spotShadowMap,ie),on.state.pointShadowMap.length>0&&Dt.setValue(X,"pointShadowMap",on.state.pointShadowMap,ie)),et.isSkinnedMesh){Dt.setOptional(X,et,"bindMatrix"),Dt.setOptional(X,et,"bindMatrixInverse");let Lt=et.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Dt.setValue(X,"boneTexture",Lt.boneTexture,ie))}et.isBatchedMesh&&(Dt.setOptional(X,et,"batchingTexture"),Dt.setValue(X,"batchingTexture",et._matricesTexture,ie),Dt.setOptional(X,et,"batchingIdTexture"),Dt.setValue(X,"batchingIdTexture",et._indirectTexture,ie),Dt.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&Dt.setValue(X,"batchingColorTexture",et._colorsTexture,ie));let Yt=ot.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&V.update(et,ot,$),(Mt||Jt.receiveShadow!==et.receiveShadow)&&(Jt.receiveShadow=et.receiveShadow,Dt.setValue(X,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(yt.envMapIntensity.value=q.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=By()),Mt){if(Dt.setValue(X,"toneMappingExposure",A.toneMappingExposure),Jt.needsLights&&Cr(yt,Gt),Nt&&tt.fog===!0&&Rt.refreshFogUniforms(yt,Nt),Rt.refreshMaterialUniforms(yt,tt,ht,gt,b.state.transmissionRenderTarget[R.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Lt=_,_e=0;for(let Fe of b.state.lightProbeGridArray)Fe.texture!==null&&(Lt.textures[_e]=Fe.texture,Lt.min[_e]=Fe.boundingBox.min,Lt.max[_e]=Fe.boundingBox.max,Lt.resolution[_e]=Fe.resolution,Lt.intensity[_e]=Fe.intensity,_e++);for(let Fe in Lt)Lt[Fe].length=_e;yt.probesSH.value=Lt.textures,yt.probesMin.value=Lt.min,yt.probesMax.value=Lt.max,yt.probesResolution.value=Lt.resolution,yt.probesIntensity.value=Lt.intensity}ur.upload(X,Yo(Jt),yt,ie)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ur.upload(X,Yo(Jt),yt,ie),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Dt.setValue(X,"center",et.center),Dt.setValue(X,"modelViewMatrix",et.modelViewMatrix),Dt.setValue(X,"normalMatrix",et.normalMatrix),Dt.setValue(X,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Lt=tt.uniformsGroups;for(let _e=0,Fe=Lt.length;_e<Fe;_e++){let mn=Lt[_e];zt.update(mn,$),zt.bind(mn,$)}}return $}function Cr(R,q){R.ambientLightColor.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Dc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,q,ot){let tt=Ut.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Ut.get(R.texture).__webglTexture=q,Ut.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ot=Ut.get(R);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,ot=0){T=R,H=q,G=ot;let tt=null,et=!1,Nt=!1;if(R){let Pt=Ut.get(R);if(Pt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(X.FRAMEBUFFER,Pt.__webglFramebuffer),Z.copy(R.viewport),j.copy(R.scissor),K=R.scissorTest,bt.viewport(Z),bt.scissor(j),bt.setScissorTest(K),z=-1;return}else if(Pt.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(Pt.__hasExternalTextures)ie.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Pt.__boundDepthTexture!==ae){if(ae!==null&&Ut.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Nt=!0);let ee=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?tt=ee[q][ot]:tt=ee[q],et=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?tt=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?tt=ee[ot]:tt=ee,Z.copy(R.viewport),j.copy(R.scissor),K=R.scissorTest}else Z.copy(xt).multiplyScalar(ht).round(),j.copy(Wt).multiplyScalar(ht).round(),K=te;if(ot!==0&&(tt=I),bt.bindFramebuffer(X.FRAMEBUFFER,tt)&&bt.drawBuffers(R,tt),bt.viewport(Z),bt.scissor(j),bt.setScissorTest(K),et){let Pt=Ut.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pt.__webglTexture,ot)}else if(Nt){let Pt=q;for(let Bt=0;Bt<R.textures.length;Bt++){let ee=Ut.get(R.textures[Bt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Bt,ee.__webglTexture,ot,Pt)}}else if(R!==null&&ot!==0){let Pt=Ut.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,ot)}z=-1};function Rr(R){let q=Ut.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=Ee.textureFormatReadable(R.format),q.__typeReadable=Ee.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,ot,tt,et,Nt,$t,Pt=0){if(!(R&&R.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(Bt=Bt[$t]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let ee=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Bt);try{let ae=R.textures[Pt],Se=ae.format,Kt=ae.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let ye=Rr(ae);if(ye.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-tt&&ot>=0&&ot<=R.height-et&&X.readPixels(q,ot,tt,et,At.convert(Se),At.convert(Kt),Nt)}finally{bt.bindFramebuffer(X.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(R,q,ot,tt,et,Nt,$t,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(Bt=Bt[$t]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(q>=0&&q<=R.width-tt&&ot>=0&&ot<=R.height-et){let ee=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Bt);let ae=R.textures[Pt],Se=ae.format,Kt=ae.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let ye=Rr(ae);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.bufferData(X.PIXEL_PACK_BUFFER,Nt.byteLength,X.STREAM_READ),X.readPixels(q,ot,tt,et,At.convert(Se),At.convert(Kt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(X.READ_FRAMEBUFFER,ee);let Pe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await nf(X,Pe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Nt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ze),X.deleteSync(Pe),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ot=0){let tt=Math.pow(2,-ot),et=Math.floor(R.image.width*tt),Nt=Math.floor(R.image.height*tt),$t=q!==null?q.x:0,Pt=q!==null?q.y:0;ie.setTexture2D(R,0),bt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ot,0,0,$t,Pt,et,Nt),bt.unbindTexture()},this.copyTextureToTexture=function(R,q,ot=null,tt=null,et=0,Nt=0){let $t,Pt,Bt,ee,ae,Se,Kt,ye,Ze,Pe=R.isCompressedTexture?R.mipmaps[Nt]:R.image;if(ot!==null)$t=ot.max.x-ot.min.x,Pt=ot.max.y-ot.min.y,Bt=ot.isBox3?ot.max.z-ot.min.z:1,ee=ot.min.x,ae=ot.min.y,Se=ot.isBox3?ot.min.z:0;else{let Dt=Math.pow(2,-et);$t=Math.floor(R.width*Dt),Pt=Math.floor(R.height*Dt),R.isDataArrayTexture?Bt=Pe.depth:R.isData3DTexture?Bt=Math.floor(Pe.depth*Dt):Bt=1,ee=0,ae=0,Se=0}tt!==null?(Kt=tt.x,ye=tt.y,Ze=tt.z):(Kt=0,ye=0,Ze=0);let Ue=At.convert(q.format),fn=At.convert(q.type),Jt;q.isData3DTexture?(ie.setTexture3D(q,0),Jt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ie.setTexture2DArray(q,0),Jt=X.TEXTURE_2D_ARRAY):(ie.setTexture2D(q,0),Jt=X.TEXTURE_2D),bt.activeTexture(X.TEXTURE0),bt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),bt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),bt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let on=bt.getParameter(X.UNPACK_ROW_LENGTH),L=bt.getParameter(X.UNPACK_IMAGE_HEIGHT),B=bt.getParameter(X.UNPACK_SKIP_PIXELS),$=bt.getParameter(X.UNPACK_SKIP_ROWS),rt=bt.getParameter(X.UNPACK_SKIP_IMAGES);bt.pixelStorei(X.UNPACK_ROW_LENGTH,Pe.width),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pe.height),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,ee),bt.pixelStorei(X.UNPACK_SKIP_ROWS,ae),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,Se);let Mt=R.isDataArrayTexture||R.isData3DTexture,Gt=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Dt=Ut.get(R),yt=Ut.get(q),Yt=Ut.get(Dt.__renderTarget),Lt=Ut.get(yt.__renderTarget);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Yt.__webglFramebuffer),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let _e=0;_e<Bt;_e++)Mt&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,et,Se+_e),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(q).__webglTexture,Nt,Ze+_e)),X.blitFramebuffer(ee,ae,ee+$t,ae+Pt,Kt,ye,Kt+$t,ye+Pt,X.DEPTH_BUFFER_BIT,X.NEAREST);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Ut.has(R)){let Dt=Ut.get(R),yt=Ut.get(q);bt.bindFramebuffer(X.READ_FRAMEBUFFER,P),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let Yt=0;Yt<Bt;Yt++)Mt?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Dt.__webglTexture,et,Se+Yt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Dt.__webglTexture,et),Gt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,yt.__webglTexture,Nt,Ze+Yt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,yt.__webglTexture,Nt),et!==0?X.blitFramebuffer(ee,ae,ee+$t,ae+Pt,Kt,ye,Kt+$t,ye+Pt,X.COLOR_BUFFER_BIT,X.NEAREST):Gt?X.copyTexSubImage3D(Jt,Nt,Kt,ye,Ze+Yt,ee,ae,$t,Pt):X.copyTexSubImage2D(Jt,Nt,Kt,ye,ee,ae,$t,Pt);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Gt?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Jt,Nt,Kt,ye,Ze,$t,Pt,Bt,Ue,fn,Pe.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Jt,Nt,Kt,ye,Ze,Pe.width,Pe.height,Bt,Ue,Pe.data):X.texSubImage3D(Jt,Nt,Kt,ye,Ze,$t,Pt,Bt,Ue,fn,Pe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Nt,Kt,ye,$t,Pt,Ue,fn,Pe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Nt,Kt,ye,Pe.width,Pe.height,Ue,Pe.data):X.texSubImage2D(X.TEXTURE_2D,Nt,Kt,ye,$t,Pt,Ue,fn,Pe);bt.pixelStorei(X.UNPACK_ROW_LENGTH,on),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,L),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,B),bt.pixelStorei(X.UNPACK_SKIP_ROWS,$),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,rt),Nt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Jt),bt.unbindTexture()},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){H=0,G=0,T=null,bt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var ec={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]]},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]]}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]]}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]}},Xf=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,Cs=Object.hasOwn(ec,Xf||"")?Xf:"abasin",On=ec[Cs];var ke=On.size,Be=ke/2;function uu(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./${On.data}/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);n.remove(),t(a)},document.head.append(n)})}async function cu(s){let t=new Blob([await uu(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function qf(s,t,e,n){let i=t*t,r=new Float32Array(i),o=0;for(let a=0;a<t;a++){let l=0;for(let c=0;c<t;c++){let h=a*t+c,u=s[h]|s[h+i]<<8,m=u>>>1^-(u&1);c===0?(o+=m,l=o):l+=m,r[h]=e+l*n}}return r}async function Co(s){let t=await createImageBitmap(new Blob([await uu(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var du={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function Yf(s=()=>{}){let t=0,e=f=>f.then(d=>(s(++t/9),d)),n=await e(uu("world.json").then(f=>JSON.parse(new TextDecoder().decode(f)))),[i,r,o,a,l,c,h,u]=await Promise.all([e(cu("height.bin")),e(cu("far.bin")),e(cu("trees.bin")),e(Co("mask.png")),e(Co("light.webp")),e(Co("photo.webp")),e(Co("paved.png")),e(Co("lane.png"))]),m=new hu(n,qf(i,Be,n.base,n.q),a.data);return m.light=l.data,m.photo=c,m.paved=h,m.lane=u,m.far=qf(r,n.far.n,n.far.base,n.far.q),m.readTrees(o),m.placeJumps(),m}var Zf=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),hu=class{constructor(t,e,n){this.info=t,this.height=e,this.mask=n,this.jumps=[],this.parks=[],this.near=new Map,this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=ke/n,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(n*n+1),u=new Uint32Array(e);for(let d=0;d<e;d++)o[d]=(t[d]|t[d+e]<<8)/r,a[d]=(t[d+2*e]|t[d+3*e]<<8)/r,l[d]=(t[d+4*e]&127)/4,c[d]=t[d+4*e]>>7,u[d]=Math.min(n-1,a[d]/i|0)*n+Math.min(n-1,o[d]/i|0),h[u[d]+1]++;for(let d=0;d<n*n;d++)h[d+1]+=h[d];let m=h.slice(),f=this.tlist=new Uint32Array(e);for(let d=0;d<e;d++)f[m[u[d]]++]=d}eachTree(t,e,n,i){let r=ke/256,o=Math.max(0,(t-n)/r|0),a=Math.min(255,(t+n)/r|0),l=Math.max(0,(e-n)/r|0),c=Math.min(255,(e+n)/r|0);for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let m=h*256+u;for(let f=this.tstart[m];f<this.tstart[m+1];f++)i(this.tlist[f])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=this.height,h=(1-a)**3/6,u=(3*a*a*a-6*a*a+4)/6,m=a*a*a/6,f=1-h-u-m,d=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,g=1-d-v-p,y=w=>w<0?0:w>Be-1?Be-1:w,M=y(r-1),_=y(r),S=y(r+1),b=y(r+2),x=w=>(w=y(w)*Be,c[w+M]*h+c[w+_]*u+c[w+S]*f+c[w+b]*m);return x(o-1)*d+x(o)*v+x(o+1)*g+x(o+2)*p}surface(t,e,n){let i=Math.min(Be-2,Math.max(0,t/2-.5)),r=Math.min(Be-2,Math.max(0,e/2-.5)),o=i|0,a=r|0,l=i-o,c=r-a,h=this.mask,u=(a*Be+o)*4+n;return((h[u]*(1-l)+h[u+4]*l)*(1-c)+(h[u+Be*4]*(1-l)+h[u+Be*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)n+=ky(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,o=e-i;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let u=o-1;u<=o+1;u++){let m=(u&1)*.5,f=Math.floor(i-m+.5);for(let d=f-1;d<=f+1;d++){let v=d+m+(this.rnd(d,u,0)-.5)*.42,p=u+(this.rnd(d,u,1)-.5)*.42,g=i-v,y=(r-p)*.866,M=Math.sqrt(g*g+y*y);M<a?(l=a,a=M):M<l&&(l=M)}}let c=Math.min(1,(l-a)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),o=(this.y(t,e-n)-this.y(t,e+n))/(2*n),a=1/Math.sqrt(r*r+o*o+1);return i[0]=r*a,i[1]=a,i[2]=o*a,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-n||t>a[2]+n||e<a[1]-n||e>a[3]+n))for(let l=1;l<o.line.length;l++){let c=Vy(t,e,o.line[l-1],o.line[l]);c<r&&(r=c,i=o)}}return i}addJump(t,e){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,down:e*5,w:4.5+e*.6}),this.jumps.push(t);let n=Math.hypot(t.flat+t.down,t.w+2);for(let i=t.x-n>>5;i<=t.x+n>>5;i++)for(let r=t.z-n>>5;r<=t.z+n>>5;r++){let o=i*1024+r;this.near.has(o)||this.near.set(o,[]),this.near.get(o).push(t)}}placePark(t){let e=this.run(t.run);if(!e)return;let n=e.line;this.base(...n[0])<this.base(...n.at(-1))&&(n=[...n].reverse());let i=d=>{let v=qe(n,d-8),p=qe(n,d+8),g=Math.hypot(p[0]-v[0],p[1]-v[1])||1;return[(p[0]-v[0])/g,(p[1]-v[1])/g]},r=(d,v)=>{let p=qe(n,d),g=i(d);return[p[0]-g[1]*v,p[1]+g[0]*v]},o=this.mask,a=t.wide||26;for(let d=Math.max(9,t.from-40);d<t.to+40;d+=1.5)for(let v=-a-4;v<=a+4;v+=1.5){let[p,g]=r(d,v),y=((g>>1)*Be+(p>>1))*4,M=1-Zf(a-2,a+4,Math.abs(v));o[y+2]=Math.max(o[y+2],255*M*(1-o[y]/255)),o[y+1]*=1-M}let l=t.lines.map(([d,v])=>{let{h:p,gap:g}=du[d],y=[];for(let M=t.from;M<t.to;){let _=p[0]+(p[1]-p[0])*(M-t.from)/(t.to-t.from),[S,b]=r(M,v),x=r(M-_*3.1,v),w=r(M+_*7.2,v),E=Math.hypot(w[0]-x[0],w[1]-x[1]),A=(w[0]-x[0])/E,U=(w[1]-x[1])/E,N=H=>{let G=this.slope(H[0],H[1],6);return-(G[0]*A+G[1]*U)},I=H=>{let G=this.slope(H[0],H[1],6);return Math.abs(G[0]*U-G[1]*A)},P=[S+A*_*5,b+U*_*5],O=N(x)>.08&&N([S,b])>.1&&N([S,b])<.4&&N(P)>.13&&N(P)<.42&&I([S,b])<.16&&I(P)<.16&&this.surface(S,b,2)>.7;for(let H=-_*3.1-14;H<_*7.2+14&&O;H+=4){let G=S+A*H,T=b+U*H,z=6.5+_*.6;this.eachTree(G,T,z,D=>{Math.hypot(this.tx[D]-G,this.tz[D]-T)<z&&(O=!1)})}if(O){let H={x:S,z:b,dx:A,dz:U,run:t.run,park:t.name,size:d};this.addJump(H,_),y.push(H),M+=g}else M+=4}return{size:d,off:v,jumps:y}}).filter(d=>d.jumps.length);if(!l.length)return;let c=Math.max(4,t.from-34),h=qe(n,c),u=i(c),m=d=>[h[0]-u[1]*d,h[1]+u[0]*d],f=[h];for(let d=c+15;d<t.to+30;d+=15)f.push(qe(n,d));this.parks.push({...t,lines:l,line:f,at:c,dir:u,posts:[m(-7),m(7)],start:qe(n,Math.max(1,c-14))})}postHit(t,e,n=0){for(let i of this.parks)for(let r of i.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+n)return[r[0],r[1],.4+n,o]}return null}placeJumps(){for(let e of On.parks)this.placePark(e);let t=On.jumps;for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=gi(i.line);n.forEach((o,a)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=qe(i.line,o*r+c),[u,m]=this.slope(h[0],h[1],8),f=Math.hypot(u,m);if(f<.14||f>.5)continue;let d=-u/f,v=-m/f,p=h[0]+v*7,g=h[1]-d*7,y=!0;for(let _=-20;_<45&&y;_+=6)this.eachTree(p+d*_,g+v*_,5,S=>{Math.hypot(this.tx[S]-p-d*_,this.tz[S]-g-v*_)<5&&(y=!1)});this.jumps.some(_=>Math.hypot(_.x-p,_.z-g)<60)&&(y=!1);let M=this.surface(p,g,2)-Math.abs(f-.3)*2;y&&(!l||M>l.score)&&(l={x:p,z:g,dx:d,dz:v,score:M,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}}};function ky(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,o=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||o>s.w+1.6)return 0;let a;if(r<=0){let l=1+r/s.up;a=s.h*l*l}else if(r<.5)a=s.h*(1-r*.5);else if(r<s.flat)a=s.h*.75;else{let l=(r-s.flat)/s.down;a=s.h*.75*(1-l*l*(3-2*l))}return a*(1-Zf(s.w,s.w+1.6,o))}function Vy(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=i*i+r*r,a=o?((s-e[0])*i+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var gi=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function qe(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var Ye=`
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
`;var nc="#f3f6fb",fu="#22384a",ic={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},mu={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45};function Gy(s){let t=0,e=1,n=0;s.forEach((f,d)=>{let v=s[(d+1)%s.length],p=Math.hypot(v[0]-f[0],v[1]-f[1]);p>t&&(t=p,e=(v[0]-f[0])/p,n=(v[1]-f[1])/p)});let i=s.map(f=>f[0]*e+f[1]*n),r=s.map(f=>-f[0]*n+f[1]*e),o=[Math.min(...i),Math.max(...i)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],c=a[1]-a[0],h=(o[0]+o[1])/2,u=(a[0]+a[1])/2,m=[h*e-u*n,h*n+u*e];return c>l&&([l,c]=[c,l],[e,n]=[-n,e]),{c:m,dx:e,dz:n,l,w:c}}var $f=(s,t)=>{let e=new Ai;return e.moveTo(-s/2,0),e.lineTo(s/2,0),e.lineTo(0,t),e.closePath(),new lo(e)};function pu(s,t,e,n,i={}){let r=[],o=Ot(s.c[0],t,s.c[1],0,Math.atan2(-s.dz,s.dx)),a=(v,p,...g)=>r.push([v,p,o.clone().multiply(Ot(...g))]),l=i.over??.9,c=s.w/2,h=Math.atan2(e,c),u=Math.hypot(c,e)+l,m=s.l+(i.end??1)*2,f=u/2,d=n.bare??.12;for(let v of[-1,1]){let p=(g,y,M,_,S=0)=>a(g,y,S,e-Math.sin(h)*M+Math.cos(h)*_,v*(Math.cos(h)*M+Math.sin(h)*_),v*h,0,0);p(dt(m,.16,u),n.roof,f,.08),p(dt(m+.1,.26,.14),n.trim,u,.02);for(let g of[-1,1])p(dt(.12,.34,u),n.trim,f,.02,g*m/2);if(i.metal){for(let g=-m/2+.5;g<m/2;g+=.62)p(dt(.05,.07,u),"#8f979d",f,.18,g);p(dt(m*.96,.16,u*.16),nc,u*.09,.22),p(dt(m*.5,.13,u*.3),nc,u*.82,.2,v*m*.18);for(let g=-m/2+4;g<m/2-3;g+=4.4)p(dt(1.5,.9,1.5),"#6f777d",u*.62,.35,g),p(dt(1.15,.1,1),fu,u*.62,.83,g)}else if(p(dt(m*.98,.26,u*(1-d)),nc,u*(1-d)/2,.26),d>.2)for(let g=0;g<3;g++)p(dt(m*.16,.2,u*d*.8),nc,u*(1-d*.55),.24,(g-1+(v>0?.25:-.2))*m*.3)}for(let v of[-1,1]){let p=v*(s.l/2+.02),g=$f(s.w,e);a(g,n.wall,p,0,0,0,Math.PI/2,0);let y=Math.max(2,Math.floor(e/.42));for(let M=1;M<y;M++){let _=s.w*(1-M/y);a(dt(.05,.035,_),n.trim,p+v*.02,e*M/y,0)}if(i.glass||n.gableGlass){let M=s.w*.62,_=e*.72;a($f(M,_),fu,p+v*.07,e*.08,0,0,Math.PI/2,0);for(let S=-2;S<=2;S++){let b=S*M/5,x=_*(1-Math.abs(b)/(M/2));x>.2&&a(dt(.1,x,.1),n.trim,p+v*.1,e*.08+x/2,b)}a(dt(.1,.12,M),n.trim,p+v*.1,e*.08,0),a(dt(.1,.1,M*.55),n.trim,p+v*.1,e*.08+_*.45,0)}else e>1.7&&(a(dt(.08,.8,1.1),fu,p+v*.05,e*.34,0),a(dt(.06,1,1.3),n.trim,p+v*.02,e*.34,0))}return r}function sc(s,t,e){let n=ic[s]||mu,i=Gy(t),r=[];if(n.aframe){let l=n.aframe,c=l.to[0]-l.from[0],h=l.to[1]-l.from[1],u=Math.hypot(c,h),m=c/u,f=h/u,d=u+l.back,v=(u-l.back)/2,p=[l.from[0]+m*v-f*-l.wide/2*1,l.from[1]+f*v+m*-l.wide/2*1];return r.push(...pu({c:p,dx:m,dz:f,l:d,w:l.wide},e-.1,l.rise,n,{metal:1,glass:1,over:.5,end:.7})),{k:n,f:i,out:r,flat:!0}}if(!ic[s]){let l=0;if(t.forEach((c,h)=>{let u=t[(h+1)%t.length];l+=c[0]*u[1]-u[0]*c[1]}),Math.abs(l)/2<i.l*i.w*.8||i.w>22)return{k:n,f:i,out:r,flat:!0,plain:!0}}let o=i.w/2*n.pitch;r.push(...pu(i,e,o,n));let a=Ot(i.c[0],e,i.c[1],0,Math.atan2(-i.dz,i.dx));if(n.cross||n.middle||n.front){let l=n.front?i.l*.34:n.cross?i.l*.42:6.4,c=Math.min(o*.95,l/2*(n.front?.42:.8)),h={c:i.c,dx:-i.dz,dz:i.dx,l:i.w+1.6,w:l};r.push(...pu(h,e,c,{...n,wall:n.middle||n.wall,bare:.1},{over:.6,end:.9}))}return{k:n,f:i,out:r,flat:!1,rise:o,R:a}}function Tn(s,t,e={}){return new xe({glslVersion:Re,side:e.side??Ei,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${ke}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Ye}${Li} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var Hy=(s,t)=>{let e=new Me(t).getRGB({},bn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Je(i,3)),s};function Ge(s){let t=[],e=[],n=[],i=[];for(let[o,a,l]of s){o=o.clone(),l&&o.applyMatrix4(l),Hy(o,a);let c=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.color.array);let h=o.attributes.position.count;if(o.index)for(let u of o.index.array)i.push(u+c);else for(let u=0;u<h;u++)i.push(u+c)}let r=new Te;return r.setAttribute("position",new Qt(t,3)),r.setAttribute("normal",new Qt(e,3)),r.setAttribute("color",new Qt(n,3)),r.setIndex(i),r}var Ot=(s,t,e,n=0,i=0,r=0)=>new se().compose(new k(s,t,e),new Le().setFromEuler(new sn(n,i,r)),new k(1,1,1)),dt=(s,t,e)=>new ss(s,t,e),Ae=(s,t,e,n=10)=>new Ss(s,t,e,n);function Kf(s,t,e,n={}){let i=[],r=[],o=(p,g,y,M)=>{i.push(...p,...g,...y);for(let _=0;_<3;_++)r.push(...M)},a=(p,g,y,M,_)=>{o(p,g,y,_),o(p,y,M,_)},l=[.45,.43,.41],c=[.16,.22,.28],h=p=>new Me(p).getRGB({},bn),u=p=>{let g=h(p);return[g.r,g.g,g.b]},m=[];for(let p of s.info.buildings){if(n[p.name])continue;let g=p.p,y=g.length,M=p.y-3,_=p.y+p.h,S=0;for(let E=0;E<y;E++)S+=g[E][0]*g[(E+1)%y][1]-g[(E+1)%y][0]*g[E][1];let b=S<0?g:[...g].reverse(),x=sc(p.name,g,_),w=u(x.k.wall);if(m.push(...x.out),x.plain){let E=b.reduce((P,O)=>P+O[0],0)/y,A=b.reduce((P,O)=>P+O[1],0)/y,U=b.map(P=>{let O=Math.hypot(P[0]-E,P[1]-A);return[P[0]+(P[0]-E)/O*.9,P[1]+(P[1]-A)/O*.9]}),N=[.95,.96,.98],I=Dn.triangulateShape(U.map(P=>new Ct(P[0],P[1])),[]);for(let P of I)o(...P.map(O=>[U[O][0],_+.5,U[O][1]]),N);U.forEach((P,O)=>{let H=U[(O+1)%y];a([P[0],_-.15,P[1]],[P[0],_+.5,P[1]],[H[0],_+.5,H[1]],[H[0],_-.15,H[1]],N)})}b.forEach((E,A)=>{let U=b[(A+1)%y],N=Math.hypot(U[0]-E[0],U[1]-E[1]),I=(U[0]-E[0])/N,P=(U[1]-E[1])/N,O=P*.06,H=-I*.06,G=(T,z,D=0)=>[E[0]+I*T+O*D,z,E[1]+P*T+H*D];a(G(0,M),G(0,p.y+1.1),G(N,p.y+1.1),G(N,M),l),a(G(0,p.y+1.1),G(0,_),G(N,_),G(N,p.y+1.1),w);for(let T=p.y+1.5;T+1.5<_;T+=3)for(let z=1.2;z+1.6<N;z+=2.8)for(let D of[-1,1]){let Z=[G(z,T,D),G(z,T+1.4,D),G(z+1.7,T+1.4,D),G(z+1.7,T,D)];a(...Z,c);let j=z+.85,K=E[0]+I*j+O*D*1.3,W=E[1]+P*j+H*D*1.3,Y=Math.atan2(-P,I);if(D>0)for(let[st,gt,ht,wt]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])m.push([dt(st,gt,.14),x.k.trim,Ot(K+I*ht,T+wt,W+P*ht,0,Y)])}if(m.push([dt(.22,_-p.y+.4,.22),x.k.trim,Ot(E[0],(_+p.y)/2,E[1])]),x.k.middle&&N>15){let T=N/2,z=Math.atan2(-P,I),D=(Z,j)=>Ot(E[0]+I*T+O*Z,j,E[1]+P*T+H*Z,0,z);for(let Z of[-1,1]){m.push([dt(6.2,_-p.y,.3),x.k.middle,D(Z*3,(_+p.y)/2)],[dt(4.4,_-p.y-2.2,.36),"#22384a",D(Z*3.4,(_+p.y)/2+.6)]);for(let j of[-1.5,0,1.5])m.push([dt(.16,_-p.y-2.2,.46),x.k.trim,D(Z*3.4,(_+p.y)/2+.6).multiply(Ot(j,0,0))])}}if(x.k.porch&&N>14){let T=N/2,z=Math.atan2(-P,I),D=(Z,j,K)=>Ot(E[0]+I*(T+Z)-P*-j,K,E[1]+P*(T+Z)+I*-j,0,z);for(let Z of[-1,1]){for(let j of[-5,-1.7,1.7,5])m.push([dt(.34,3.1,.34),x.k.porch,D(j,Z*2.2,p.y+1.55)]);m.push([dt(11,.3,2.6),x.k.porch,D(0,Z*1.1,p.y+3.2)],[dt(11.4,.22,2.9),"#f3f6fb",D(0,Z*1.15,p.y+3.46)],[dt(10.6,.12,.12),x.k.porch,D(0,Z*2.2,p.y+1.05)])}}})}let f=new Te;f.setAttribute("position",new Qt(i,3)),f.setAttribute("color",new Qt(r,3)),f.computeVertexNormals();let d=new Xe;if(d.add(new ce(f,Tn(t,e,{side:ge}))),d.children[0].frustumCulled=!1,m.length){let p=new ce(Ge(m),Tn(t,e,{side:ge}));p.frustumCulled=!1,d.add(p)}let v=[];for(let p of s.jumps)for(let g of[-1,1])for(let[y,M]of[[0,"#e8581c"],[-p.up,"#1c62e8"]]){let _=p.x+p.dx*y-p.dz*g*(p.w+1.2),S=p.z+p.dz*y+p.dx*g*(p.w+1.2);v.push([Ae(.035,.035,2,6),M,Ot(_,s.y(_,S)+.8,S)])}if(v.length){let p=new ce(Ge(v),Tn(t,e));p.frustumCulled=!1,d.add(p)}return d}var Ni=.54,vu=3.12,mr=3.55,$e=2.9,Kn=3.72,pr=(s,t,e)=>new k(s,t,e),rc=(s,t,e=14,n=7)=>new uo(new nr(s.map(i=>pr(...i)),!1,"catmullrom",.35),e,t,n),Ro=(s,t,e,n=.03)=>{let i=new Ai,r=s/2-n,o=t/2-n;i.moveTo(-r,-o-n),i.lineTo(r,-o-n),i.quadraticCurveTo(r+n,-o-n,r+n,-o),i.lineTo(r+n,o),i.quadraticCurveTo(r+n,o+n,r,o+n),i.lineTo(-r,o+n),i.quadraticCurveTo(-r-n,o+n,-r-n,o),i.lineTo(-r-n,-o),i.quadraticCurveTo(-r-n,-o-n,-r,-o-n);let a=new sr(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-n)/2),a},un="#a3abb0",Rs="#2a2e32",oc="#23272c",gu="#e2b117";function Wy(s,t){let e=s*Ni,n=e/2+.05,i=-vu,r=[];if(r.push([dt(.13,.15,t?.62:.34),Rs,Ot(0,-.02,0)],[Ae(.05,.05,.3,8),un,Ot(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([Ae(.07,.07,.05,10),"#111",Ot(.12,.06,o,0,0,Math.PI/2)]);r.push([rc([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),un]),r.push([rc([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),un]),r.push([dt(e+.1,.05,.05),un,Ot(0,i-.1,.12)],[dt(e+.1,.05,.05),un,Ot(0,i-.1,-.22)],[dt(e+.06,.05,.04),un,Ot(0,i+.62,.32)]);for(let o=0;o<s;o++){let a=(o-(s-1)/2)*Ni;r.push([Ro(Ni-.05,.09,.46),oc,Ot(a,i-.045,-.1,.05)],[Ro(Ni-.05,.56,.08),oc,Ot(a,i+.34,.27,-.16)],[Ro(Ni-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",Ot(a,i+.53,.245,-.16)])}return Ge(r)}var Xy=s=>{let t=s*Ni,e=-vu;return Ge([[dt(.07,1.8,.07),un,Ot(.12,-.9,.1)],[dt(t+.1,.05,.05),un,Ot(0,-1.82,.25)],...[-1,1].map(n=>[dt(.05,1.35,.05),un,Ot(n*(t/2+.05),e+.66,.25)]),[dt(t,.09,.46),oc,Ot(0,e-.04,-.1)],[dt(t,.56,.08),oc,Ot(0,e+.34,.27,-.16)]])};function qy(s){let t=s*Ni,e=t/2-.02,n=[[rc([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),Rs]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*Ni+Ni/2,o=s===2?0:r;n.push([rc([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),Rs],[Ae(.02,.02,s===2?.8:.86,6),Rs,Ot(o,-1,-.6,0,0,Math.PI/2)])}return Ge(n)}function jf(s){let t=[[dt($e*2+.5,.34,.36),un,Ot(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([dt(.16,.5,3.2),Rs,Ot(e*($e-.1),-.45,0)]);return Ge(t)}for(let e of[-1,1]){let n=e*$e;t.push([dt(.1,.16,3),"#7d868c",Ot(n-e*.13,-.52,0)],[dt(.12,.42,.5),un,Ot(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([dt(.08,.12,1.25),"#6b747a",Ot(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([Ae(.215,.215,.07,18),"#17191b",Ot(n,-.24,r,0,0,Math.PI/2)],[Ae(.15,.15,.09,12),"#9aa3a9",Ot(n,-.24,r,0,0,Math.PI/2)])}t.push([dt(.42,.03,3.6),"#868f95",Ot(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([dt(.03,.03,3.6),gu,Ot(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([dt(.03,.95,.03),gu,Ot(n-e*.73,-.45,i)]);t.push([dt(.11,1.75,.11),un,Ot(n-e*.95,0,0)],[dt(.12,.1,.12),gu,Ot(n-e*.3,.86,0)])}return t.push([dt($e*2+.6,.13,.13),un,Ot(0,.88,0)],[Ae(.05,.05,.5,8),Rs,Ot(0,1.1,0)]),Ge(t)}var Yy=Ge([[new Ss(.27,.43,1,18,1,!0),un,Ot(0,.5,0)]]),Zy=(()=>{let s=[];for(let t of[-.2,.2])s.push([dt(.035,1,.035),"#79828a",Ot(t,.5,.62)]);for(let t=0;t<4;t++)s.push([dt(.4,.025,.025),"#79828a",Ot(0,(t+.5)/4,.62)]);return s.push([dt(.03,.03,.32),"#79828a",Ot(0,.5,.46)]),Ge(s)})();function Jy(s,t,e,n){let i=new Ai;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new sr(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var xu=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),ac=class{constructor(t,e,n){this.group=new Xe,this.lifts=[];let i=Tn(e,n,{gloss:.35}),r=Tn(e,n,{gloss:.7,side:ge}),o=Tn(e,n,{gloss:2.4,side:ge}),a=[],l=[],c=[],h=[],u=[];this.world=t,this.booths=[],this.lines=[];for(let g of t.info.lifts){let y=g.line;t.base(...y[0])>t.base(...y.at(-1))&&(y=[...y].reverse());let M=gi(y);if(M<60)continue;let _=y[0],S=y.at(-1),b=Math.hypot(S[0]-_[0],S[1]-_[1]),x=(S[0]-_[0])/b,w=(S[1]-_[1])/b,E=Math.atan2(-x,-w),A=!!g.fast,U=A?5:2.4,N=t.info.pylons.map(T=>{let z=(T[0]-_[0])*x+(T[1]-_[1])*w;return Math.abs((T[0]-_[0])*-w+(T[1]-_[1])*x)<9&&z>12&&z<M-12?z:-1}).filter(T=>T>0).sort((T,z)=>T-z);if(N=N.filter((T,z)=>!z||T-N[z-1]>8),N.length<2){let T=Math.round(M/85);N=Array.from({length:T-1},(z,D)=>(D+1)*M/T)}let I=T=>{let z=-1e9;for(let D of[-1,1])for(let Z of[-4,0,4])z=Math.max(z,t.base(T[0]-w*D*$e+x*Z,T[1]+x*D*$e+w*Z));return z},P=[{s:0,y:I(_)+Kn},...N.map(T=>{let z=qe(y,T);return{s:T,y:t.base(...z)+9.6,p:z,tower:!0}}),{s:M,y:I(S)+Kn}],O={...g,line:y,len:M,dx:x,dz:w,yaw:E,pts:P,gap:$e,v:U,fast:A,arc:Math.PI*$e,rate:1,phase:0};O.total=2*(M+O.arc),this.lifts.push(O);for(let T=0;T<60;T++){let z=0;for(let D=5;D<M-5;D+=4)for(let Z of[-1,1]){let j=this.at(O,D,Z),K=t.y(j[0],j[2])+Kn+Math.min(2.2,Math.min(D,M-D)*.06)-j[1];if(K<=.01)continue;z++;let W=1;for(;W<P.length-1&&P[W].s<D;)W++;((D-P[W-1].s)/(P[W].s-P[W-1].s)>.5||W===1)&&W<P.length-1?P[W].y+=K*.6:W>1&&(P[W-1].y+=K*.6)}if(!z)break}let H=T=>{if(!A)return U;let z=(T+O.arc/2)%(O.total/2),D=Math.abs(z>O.total/4?z-O.total/2:z)-O.arc/2;return .95+(U-.95)*xu((D-3)/11)};O.T=[0];for(let T=0;T<O.total;T+=.5)O.T.push(O.T.at(-1)+.5/H(T+.25));O.time=O.T.at(-1),O.n=Math.round(O.time/({6:8.5,4:7.5,2:6.2}[g.seats]||7)),O.gapT=O.time/O.n,O.booth=[],P.forEach((T,z)=>{if(T.tower){let D=t.base(...T.p)-1.2;h.push({x:T.p[0],z:T.p[1],y:T.y,g:D,yaw:E}),c.push([String(z),T.p[0]-x*.46,Math.min(T.y-2,D+5.2),T.p[1]-w*.46,E,.62])}}),[[_,P[0].y,1],[S,P.at(-1).y,-1]].forEach(([T,z,D])=>{let Z=z-Kn,j=Ot(T[0],z,T[1],0,E),K=(xt,Wt,...te)=>a.push([xt,Wt,j.clone().multiply(Ot(...te))]),W=-D;if(A){l.push(["shell",j.clone().multiply(Ot(0,-.32,W*3.4))]),K(dt(1.3,Kn+4,1.6),"#b9c0c4",0,-Kn/2-2,W*-.6),K(dt(.8,Kn+4,1.1),"#b9c0c4",0,-Kn/2-2,W*6.6),K(dt(5,.25,14.4),"#50585e",0,-.3,W*3.4);for(let xt of[-1,1]){K(dt(.12,.14,13.4),"#7f888e",xt*$e,.22,W*3.4);for(let Wt=0;Wt<16;Wt++)K(Ae(.16,.16,.1,10),"#16181a",xt*$e,.42,W*(3.4+(Wt-7.5)*.8),0,0,Math.PI/2)}K(Ae(2.7,2.7,.16,36),"#6b7379",0,.1,-W*.2)}else{K(Ae($e,$e,.1,40),"#8b9399",0,0,0),K(new ho($e-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let xt=0;xt<6;xt++)K(dt($e*1.9,.16,.14),"#666f75",0,.1,0,0,xt*Math.PI/6);K(Ae(.34,.34,.7,14),Rs,0,.1,0),K(Ae(.36,.5,Kn+4,18),un,0,-Kn/2-2.1,0),K(dt(.5,.42,5.6),un,0,.72,W*1.9),K(dt(.6,Kn+5,.6),un,0,-Kn/2-1.6,W*4.4);for(let xt of[-1.5,1.5])K(dt(.1,2.5,.1),un,xt,1.9,-W*.13);K(dt(3.1,.1,.1),un,0,.72,-W*.13),K(dt(3.62,.74,.05),"#3a4046",0,2.75,-W*.165),D>0&&(K(Ro(1.7,1.25,3,.18),"#2f5d8c",0,1.55,W*1.3),K(dt(1.74,.14,3.04),"#e8ecef",0,1.25,W*1.3))}let Y=$e+3.1,st=W*1.5,gt=T[0]-w*Y+-x*st,ht=T[1]+x*Y-w*st,wt=Math.max(t.base(gt,ht),Z-.6)-z,jt=(xt,Wt,te,J,it,...ct)=>K(xt,Wt,Y+te,wt+J,st+it,...ct);this.booths.push([gt,ht]),O.booth.push([gt,ht]),jt(dt(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[xt,Wt]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])jt(dt(.14,1.4,.14),"#4d3826",xt,1.65,Wt);if(jt(dt(3.1,.14,3.5),"#3b2c20",0,2.38,0),jt(Ro(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",dt(2.16,1.3,2.56),j.clone().multiply(Ot(Y,wt+1.62,st))]),jt(dt(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),jt(dt(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),jt(Ae(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([g.name,T[0]+x*W*(A?-4.36:-.2)*-1*(D>0,1),z+(A?.95:2.75),T[1]+w*W*(A?-4.36:-.2)*-1,D>0?E+Math.PI:E,3.6,1]),D>0){let xt=Math.min(4,Math.max(2,g.seats/2+1)),Wt=-Kn+.1;for(let te=0;te<=xt;te++)for(let J=0;J<5;J++){let it=$e+(te-xt/2)*1.35,ct=3.5+J*2.4,Et=T[0]-w*it-x*ct,_t=T[1]+x*it-w*ct,Zt=t.y(Et,_t)-z;if(!this.blocked(gt,ht,Et,_t)&&(K(Ae(.028,.028,1.3,7),"#e8641c",it,Zt+.5,ct),J)){let Xt=T[0]-w*it-x*(ct-2.4),fe=T[1]+x*it-w*(ct-2.4),ue=t.y(Xt,fe)-z,ve=Math.hypot(2.4,Zt-ue);K(dt(.022,.022,ve),"#1c3f8f",it,(Zt+ue)/2+1,ct-1.2,Math.atan2(-(Zt-ue),2.4))}}for(let te=0;te<xt;te++)for(let J=0;J<4;J++){let it=$e+(te+.5-xt/2)*1.35,ct=4.2+J*2+(te*7+J*3)%5*.1;this.lines.push([T[0]-w*it-x*ct,T[1]+x*it-w*ct,E+((te*5+J*3)%7-3)*.07,O])}K(dt(2.6,.05,.16),"#c81e1e",$e,Wt-.02,1.4)}});let G=[];for(let T=0;T<O.total;){let z=this.loop(O,T);G.push([z[0],z[1]+0,z[2]]),T+=T>M&&T<M+O.arc||T>2*M+O.arc?.6:5}u.push(G)}let m=(g,y,M=!0)=>{let _=new ce(g,y);return _.frustumCulled=!1,this.group.add(_),M&&this.solid.push(_),_};this.solid=[],m(Ge(a),i);let f=Jy(15.4,6.5,2.35,.85),d=[],v=[];for(let g of l)if(g[0]==="glass")v.push([g[1],"#1d2a33",g[2]]);else{let y=g[1];d.push([f,"#dfe5e9",y]);for(let M of[-1,1])v.push([dt(.05,.72,12.6),"#101820",y.clone().multiply(Ot(M*3.4,1.12,0))]),d.push([dt(.06,.16,13.2),"#b3261e",y.clone().multiply(Ot(M*3.36,.42,0,0,0,M*-.1))]);for(let M of[-1,1])v.push([dt(4.6,.85,.05),"#101820",y.clone().multiply(Ot(0,1.2,M*7.7))])}m(Ge(d),r),m(Ge(v),o);let p=(g,y,M=!0)=>{let _=new Wi(g,i,y);return _.frustumCulled=!1,_.count=0,this.group.add(_),M&&this.solid.push(_),_};this.towers=h,this.tube=p(Yy,h.length),this.heads=p(jf(!1),24),this.ladders=p(Zy,24),this.headF=p(jf(!0),h.length,!1),this.kinds={};for(let g of[2,4,6])this.kinds[g]={near:p(Wy(g,g===6),14),far:p(Xy(g),320,!1),bar:p(qy(g),14)};this.ribbon=yu(u,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(Is(c,e,n)),this.cx=this.cz=1e9,this.m=new se,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],o=t.pts[i],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,c=qe(t.line,e);return[c[0]-t.dz*n*$e,l,c[1]+t.dx*n*$e]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/$e:(e-2*t.len-t.arc)/$e,r=n?t.line.at(-1):t.line[0],o=(n?t.pts.at(-1):t.pts[0]).y,a=n?1:-1,l=a*$e*Math.cos(i),c=a*$e*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,o,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}bring(t,e,n){let i=Math.min(t.T.length-2,Math.max(0,n/.5)),r=i|0,o=t.T[r]+(t.T[r+1]-t.T[r])*(i-r)-e*t.gapT;t.phase=(o%t.time+t.time)%t.time}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<i&&(i=a,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*Ni}taken(t,e,n){if(this.held&&this.held.has(this.lifts.indexOf(t)+":"+e+":"+n))return!1;let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new sn(0,0,0,"YXZ"),i=new Le,r=pr(0,0,0),o=pr(1,1,1),a=this.m,l=new se,c={2:[0,0],4:[0,0],6:[0,0]},h=this.riders;h&&h.begin();for(let u of this.lifts){let m=this.kinds[u.seats]||this.kinds[4],f=c[u.seats]||c[4];for(let d=0;d<u.n;d++){let v=this.chairU(u,d),p=this.loop(u,v),g=Math.hypot(p[0]-t.x,p[1]-t.y,p[2]-t.z);if(g>1500)continue;let y=e&&e.L===u&&e.i===d,M=y?0:Math.sin(u.phase*1.3+d*2.1)*.018;if(i.setFromEuler(n.set(M,- -p[3],0)),a.compose(r.set(p[0],p[1],p[2]),i,o),g<42&&f[0]<14){m.near.setMatrixAt(f[0],a);let _=v<u.len,S=_?1-xu((v-14)/8)+xu((v-u.len+26)/8):1;m.bar.setMatrixAt(f[0]++,l.copy(a).multiply(Ot(0,-vu+.64,.22,S*1.75)))}else f[1]<320&&m.far.setMatrixAt(f[1]++,a);if(h&&g<420&&v>1.5&&v<u.len-2)for(let _=0;_<u.seats;_++)this.taken(u,d,_)&&!(y&&_===e.k)&&h.add(l.copy(a).multiply(Ot(this.seat(u,d,_),-mr,0)),d*7+_*3+u.seats,g)}}for(let u of[2,4,6]){let m=this.kinds[u];m.near.count=m.bar.count=c[u][0],m.far.count=c[u][1];for(let f of[m.near,m.bar,m.far])f.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let u=0,m=0,f=0;for(let d of this.towers){let v=d.y-.7-d.g,p=Math.hypot(d.x-t.x,d.z-t.z);i.setFromEuler(n.set(0,d.yaw,0)),this.tube.setMatrixAt(f++,a.compose(r.set(d.x,d.g,d.z),i,pr(1,v,1))),p<170&&u<24?(this.ladders.setMatrixAt(u,a),this.heads.setMatrixAt(u++,a.compose(r.set(d.x,d.y,d.z),i,o))):this.headF.setMatrixAt(m++,a.compose(r.set(d.x,d.y,d.z),i,o))}this.tube.count=f,this.heads.count=this.ladders.count=u,this.headF.count=m;for(let d of[this.tube,this.heads,this.ladders,this.headF])d.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let o=r?i.line.at(-1):i.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+n)return[o[0],o[1],.75+n,a];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function yu(s,t,e,n,i=0){let r=[],o=[],a=[],l=[];for(let m of s)for(let f=0;f<m.length;f++){let d=m[Math.max(0,f-1)],v=m[Math.min(m.length-1,f+1)],p=pr(v[0]-d[0],v[1]-d[1],v[2]-d[2]).normalize(),g=r.length/3;for(let y of[-1,1])r.push(...m[f]),o.push(p.x,p.y,p.z),a.push(y);f&&l.push(g-2,g-1,g,g-1,g+1,g)}let c=new Te,h=(m,f)=>new Qt(m,f);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(o,3)),c.setAttribute("aS",h(a,1)),c.setIndex(l);let u=new ce(c,new xe({glslVersion:Re,side:ge,uniforms:{...t,uR:{value:e},uCol:{value:pr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ye} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return u.frustumCulled=!1,u.renderOrder=2,u}function Is(s,t,e,n={}){let i=[...new Set(s.map(S=>S[0]))],r=S=>S.length>3,o=document.createElement("canvas"),a=128,l=[],c=0;for(let S of i)l.push([S,c]),c+=a;let h=Math.ceil(c/2048),u=640;o.width=u*h,o.height=Math.min(2048,c||1);let m=o.getContext("2d"),f={};m.textAlign="center",m.textBaseline="middle";for(let[S,b]of l){let x=Math.floor(b/2048)*u,w=b%2048,E=n[S]||{},A=E.w||(r(S)?u:128);m.fillStyle=E.bg||(r(S)?"#163a5c":"#f4f4f0"),m.fillRect(x,w,A,a),m.strokeStyle=E.fg||(r(S)?"#ffffff":"#16181b"),m.lineWidth=6,m.strokeRect(x+7,w+7,A-14,a-14),m.fillStyle=E.fg||(r(S)?"#fff":"#111");let U=S.split("|");U.forEach((N,I)=>{let P=E.f||(r(S)?U.length>1?50:66:84);do m.font=`800 ${P}px system-ui,sans-serif`;while(m.measureText(N).width>A-44&&(P-=3)>14);m.fillText(N,x+A/2,w+a*(I+.5)/U.length*(U.length>1?.84:1)+(U.length>1?a*.08:4))}),f[S]=[x/o.width,w/o.height,A/o.width,a/o.height,A/a]}let d=[],v=[],p=[],g=[];for(let[S,b,x,w,E,A]of s){let[U,N,I,P,O]=f[S],H=A/O,G=Math.cos(E),T=Math.sin(E),z=d.length/3;for(let[D,Z]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])d.push(b+G*D*A,x+Z*H,w-T*D*A),p.push(T,0,G),v.push(U+I*(D+.5),N+P*(.5-Z));g.push(z,z+1,z+2,z,z+2,z+3)}let y=new Ms(o);y.flipY=!1,y.anisotropy=8,y.generateMipmaps=!0,y.minFilter=Fn;let M=new Te;M.setAttribute("position",new Qt(d,3)),M.setAttribute("normal",new Qt(p,3)),M.setAttribute("uv",new Qt(v,2)),M.setIndex(g);let _=new ce(M,new xe({glslVersion:Re,side:ge,uniforms:{...t,tLight:e,tS:{value:y}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return _.frustumCulled=!1,_}var $y="#2a63d8";function Qf(s,t,e){let n=new Xe,i=[],r=[],o={},a=f=>Math.atan2(-f[0],-f[1]);for(let f of s.parks){let[d,v]=f.posts,p=[(d[0]+v[0])/2,(d[1]+v[1])/2],g=a(f.dir),y=Math.max(s.y(...d),s.y(...v))+4.6,M=`${f.name.toUpperCase()}|TERRAIN PARK`;o[M]={bg:"#e0471c",fg:"#fff"};for(let[S,b]of[d,v]){let x=s.y(S,b),w=y-x+.9;i.push([Ae(.16,.19,w,12),"#20262d",Ot(S,x+w/2-.5,b)])}let _=Math.hypot(d[0]-v[0],d[1]-v[1]);for(let S of[-.85,.85])i.push([dt(_,.12,.12),"#20262d",Ot(p[0],y-.6+S,p[1],0,g)]);for(let S of[0,Math.PI])r.push([M,p[0]+Math.sin(g+S)*.07,y-.6,p[1]+Math.cos(g+S)*.07,g+S,7.6]);for(let S of f.lines){let b=S.jumps[0],x=du[S.size],w=[b.dx,b.dz],E=`${x.name.toUpperCase()}|JUMPS`,A=b.x-b.dx*(b.up+9)-b.dz*(b.w+2.2),U=b.z-b.dz*(b.up+9)+b.dx*(b.w+2.2),N=s.y(A,U);o[E]={bg:x.bg,fg:"#fff"},i.push([Ae(.05,.05,2.6,8),"#20262d",Ot(A,N+1,U)]);for(let I of[0,Math.PI])r.push([E,A+Math.sin(a(w)+I)*.07,N+2.1,U+Math.cos(a(w)+I)*.07,a(w)+I,2.3])}}if(i.length){let f=new ce(Ge(i),Tn(t,e));f.frustumCulled=!1,n.add(f),n.solid=[f],n.add(Is(r,t,e,o))}let l=[],c=[],h=new Me($y),u=(f,d,v)=>{let p=f.x+f.dx*d-f.dz*v,g=f.z+f.dz*d+f.dx*v;return[p,s.y(p,g)+.045,g]},m=(f,d,v,p,g,y,M)=>{for(let _=0;_<y;_++)for(let S=0;S<M;S++){let b=E=>d+(v-d)*E/y,x=E=>p+(g-p)*E/M,w=[u(f,b(_),x(S)),u(f,b(_+1),x(S)),u(f,b(_+1),x(S+1)),u(f,b(_),x(S+1))];for(let E of[0,1,2,0,2,3])l.push(...w[E]),c.push(h.r,h.g,h.b)}};for(let f of s.jumps)if(f.park){m(f,-.38,-.04,-f.w+.1,f.w-.1,1,10);for(let d of[-1,1])m(f,-f.up*.8,-.38,d*(f.w-.1),d*(f.w-.32),8,1)}if(l.length){let f=new Te;f.setAttribute("position",new Qt(l,3)),f.setAttribute("color",new Qt(c,3)),f.computeVertexNormals();let d=new ce(f,Tn(t,e,{side:ge,gloss:0}));d.frustumCulled=!1,n.add(d)}return n}var Di=9.81,tp=78,ep=.86,xr=1/120,_u=.98,np=.5,ip=1.16,zn=(s,t,e)=>Math.min(e,Math.max(t,s)),us=s=>Math.atan2(Math.sin(s),Math.cos(s)),Io=s=>(s=zn(s,0,1),s*s*(3-2*s)),sp=.95,Ky={},gr=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:_u,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let o=this.x+Math.sin(e+n)*r,a=this.z-Math.cos(e+n)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(i=!1)})}if(i)return us(e+n)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),n=this.w;if(this.away=0,e<3||this.air)return t;let i=Math.atan2(this.vx,-this.vz),r=zn(e*1.7,9,30),o=t*.5,a=c=>{let h=i+c,u=Math.sin(h),m=-Math.cos(h),f=r;return n.eachTree(this.x+u*r/2,this.z+m*r/2,r/2+2,d=>{let v=n.tx[d]-this.x,p=n.tz[d]-this.z,g=v*u+p*m;g>0&&g<f&&Math.abs(v*m-p*u)<1.5&&(f=g)}),f},l=a(o);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let u=a(h)-Math.abs(h-o)*r*.35;u>c&&(c=u,this.away=h)}c<=l?this.away=0:this.away=zn((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return zn(t+this.away,-1,1)}step(t,e=xr){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=Ky);let o=this.down>0?0:zn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&(o=this.help(o)),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=sp,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,o,e):this.ski(t,o,e),this.x=zn(this.x,12,ke-12),this.z=zn(this.z,12,ke-12),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],u=Math.hypot(l,h,c);l/=u,h/=u,c/=u;let m=h*r[2]-c*r[1],f=c*r[0]-l*r[2],d=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let p=this.vx*l+this.vy*h+this.vz*c,g=this.vx*m+this.vy*f+this.vz*d,y=Math.hypot(p,g),M=i.surface(this.x,this.z,0),_=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*_));let S=t.tuck&&!o,b=t.brake&&!o,x=Math.abs(this.edge),w=15*Math.cos(x*1.02)/(S?.62:1),E=0;if(!o){let Wt=y/w*Math.sign(this.edge)*Io(x/.25),te=(1.25+.35*_-.5*M)*Di/Math.max(y,2.5),J=this.edge*(this.easy?3.2/(1+(y/11)**2):2.5/(1+(y/7)**2));if(E=zn(Wt+J,-te-.5,te+.5),b&&y>.4){let it=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||us(this.yaw-it)||1)>0?1:-1),E=zn(us(it+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=us(this.yaw+E*n)}let A=Di*r[1],U=this.load,N=-Di*h,I=-Di*f,P=o?.7:S?.2:.52,O=.5*ep*P*y/tp+(this.easy&&!o?Math.max(0,y-(S?17:11))*.045:0),H=(o?.45:.032+.012*(this.fresh||0)+.035*(1-_)+M*.4)*A*U;p+=(N-O*p)*n,g+=(I-O*g)*n,p-=Math.sign(p)*Math.min(Math.abs(p),H*n);let G=(o?.3:b?this.easy?.95:.62:(1.05+.5*_)*(.55+.45*Io(x*1.6)+.35*Io(1-y/4)))*A*Math.max(.15,U),T=Math.abs(g),z=Math.min(T,G*n);if(g-=Math.sign(g)*z,!o&&!b&&(p+=Math.sign(p)*z*.32*Math.min(1,Math.abs(p)/6)),this.slip=T,this.carve=Math.abs(E)*y/Di,o){let Wt=Math.hypot(p,g),te=Math.max(0,Math.min(Wt,y)-(3.5+1.1*y)*n),J=Wt?te/Wt:0;p*=J,g*=J}if(this.vx=l*p+m*g,this.vy=h*p+f*g,this.vz=c*p+d*g,this.lean+=(zn(Math.atan2(E*y,Di),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let Wt=Math.exp(-7*n);this.vx*=Wt,this.vy*=Wt,this.vz*=Wt}this.skating=!!S&&y<4.2&&N<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let D=this.y,Z=D+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let j=i.y(this.x,this.z),K=(j-D)/n,W=t.jump&&!o;this.crouch=zn(this.crouch+(W?n*3.2:-n*7),0,1);let Y=0;this.wasJump&&!W&&!o&&(Y=1.7+2.5*this.jumpLoad),W&&(this.jumpLoad=this.crouch),this.wasJump=W;let st=!o&&this.speed>4&&this.lastG-K>1.6&&this.lastG>this.vy-1,gt=this.lastG;this.lastG=st?0:K;let ht=(o?.3:this.rise>0?.56+(_u-.56)*Io(1-this.rise/sp):S?.68:_u)-(W?.28*this.crouch:0),wt=this.legV,jt=zn(95*(ht-this.leg)+15*(K-wt)+Di,0,62);wt+=(jt-Di)*n;let xt=Z+wt*n-j;this.load+=(jt/Di-this.load)*.2,xt<np&&!o&&(wt=Math.max(wt,K),xt=np),o&&(xt=zn(xt,.25,.45),wt=K),this.leg=xt,this.legV=wt,this.y=j,!o&&(st||Y||this.rise<=0&&xt>ip||jt<=0&&xt>ht+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=Y||st?Math.max(this.vy,st?gt:K*.92)+(Y||(W?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(wt,this.vy+3)),this.y=j+.02,this.jumped=!!Y||st&&!!W,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(xt,ip),(Y||st&&W)&&this.emit("pop"))}fly(t,e,n){let i=.5*ep*(t.tuck?.3:.55)*this.speed/tp;if(this.vx-=this.vx*i*n,this.vy-=(Di+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let o=this.jumped?1:Io((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let a=zn(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,n*(a?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=us(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(us(this.yaw-i)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(us(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let u=Math.round(Math.abs(this.spin)/Math.PI)*180,m=Math.round(Math.abs(this.flip)/(2*Math.PI)),f=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",n);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",n);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!a&&r>2&&(this.yaw=i),a&&r>1&&(this.yaw=us(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:u,flips:m,back:f,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let d=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];d<0&&(this.vx-=d*e[0],this.vy-=d*e[1],this.vz-=d*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;{let n=e.postHit(this.x,this.z),i=n||e.liftHit&&e.liftHit(this.x,this.z);if(i&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=i,c=l?(this.x-r)/l:1,h=l?(this.z-o)/l:0,u=-(this.vx*c+this.vz*h);this.x=r+c*(a+.02),this.z=o+h*(a+.02),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>3.5&&!t&&this.crash(n?"Hit the park sign":"Hit a lift tower",u)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],o=this.z-e.tz[n],a=.32+i*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?o/l:0,u=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(a+.24),this.z=e.tz[n]+h*(a+.24),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",u)});for(let n of e.info.buildings){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!Ps(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-i[0],a=this.z-i[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function Ps(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var rp="out vec4 o; in vec2 vUv;",jy="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",Ls=(s,t,e,n,i,r={})=>{let o=new Hi(s,t,e,n,i);return Object.assign(o,{magFilter:Qe,minFilter:Qe,wrapS:Xn,wrapT:Xn},r),o.needsUpdate=!0,o},Po=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),lc=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let o={generateMipmaps:!0,minFilter:Fn,anisotropy:8},a={magFilter:ze,minFilter:ze},l=Ls(e.height,Be,Be,cr,In,a),c=Ls(Po(e.mask),Be,Be,rn,tn,o),h=Ls(Po(e.light),Be,Be,rn,tn,o),u=e.photo,m=Ls(Po(u.data),u.w,u.w,rn,tn,o),f=Ls(e.rand,256,256,rn,tn,a);this.quadCam=new ls(-1,1,1,-1,0,1),this.quad=new ce(new fi(2,2)),this.quad.frustumCulled=!1,this.qs=new ns,this.qs.add(this.quad);let d=(_,S)=>new gn(_,_,{type:$n,format:rn,depthBuffer:!1,generateMipmaps:!!S,minFilter:S?Fn:Qe,magFilter:Qe,anisotropy:S?8:1}),v=d(Be,!0);this.pass(new xe({glslVersion:Re,uniforms:{tH:{value:l}},vertexShader:jy,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${rp}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Be-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let p=new pi,g=[null,...e.jumps],y=_=>new xn(new Float32Array(g.flatMap(S=>S?_(S):[0,0,0,0])),4);p.setAttribute("position",new Qt([0,0,0,1,0,0,1,1,0,0,1,0],3)),p.setIndex([0,1,2,0,2,3]),p.setAttribute("aJA",y(_=>[_.x,_.z,_.dx,_.dz])),p.setAttribute("aJB",y(_=>[_.h,_.up,_.flat,_.w])),p.instanceCount=g.length,this.plain=this.quad.geometry,this.patches=p,this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([_,S,b])=>({rt:d(_,!0),n:_,size:S,step:b,c:new Ct(-1e6,0)})),this.dm=new xe({glslVersion:Re,uniforms:{tMask:{value:c},tRand:{value:f},uC:{value:new Ct},uS:{value:1},uE:{value:.1}},side:ge,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${Jf} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${rp} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let M=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:m},tPaved:{value:Ls(Po(e.paved.data),e.paved.w,e.paved.w,rn,tn,o)},tLane:{value:Ls(Po(e.lane.data),Be,Be,rn,tn,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new k},uD1:{value:new k}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let u=c*i+h;n.push(u,u+i,u+1,u+1,u+i,u+i+1)}let o=new pi;o.setAttribute("position",new Qt(e,3)),o.setIndex(n),this.inst=new xn(new Float32Array(3*600),3).setUsage(mi),o.setAttribute("aNode",this.inst);let a=new xe({glslVersion:Re,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new ce(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Be>>4,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Be;r++)for(let o=0;o<Be;o++){let a=(r>>4)*e+(o>>4),l=t[r*Be+o];l<n[a]&&(n[a]=l),l>i[a]&&(i[a]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let c=0;c<o;c++)for(let h=0;h<o;h++){let u=2*c*e+2*h;a[c*o+h]=Math.min(r.lo[u],r.lo[u+1],r.lo[u+e],r.lo[u+e+1]),l[c*o+h]=Math.max(r.hi[u],r.hi[u+1],r.hi[u+e],r.hi[u+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,n){this.levels.forEach((h,u)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let m=h.size/h.n*8;h.c.set(Math.round(e.x/m)*m,Math.round(e.z/m)*m),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.quad.geometry=this.patches,this.pass(this.dm,h.rt),this.quad.geometry=this.plain,this.uniforms["uD"+u].value.set(h.c.x,h.c.y,h.size)});let i=0,r=this.inst.array,o=new Un,a=(h,u,m)=>{let f=32<<h,d=this.pyr[h],v=m*d.n+u,p=u*f,g=m*f,y=d.lo[v]-4,M=d.hi[v]+4;if(o.min.set(p,y,g),o.max.set(p+f,M,g+f),!n.intersectsBox(o))return;let _=Math.hypot(Math.max(p-t.x,0,t.x-p-f),Math.max(y-t.y,0,t.y-M),Math.max(g-t.z,0,t.z-g-f));if(h&&_<f*1.7){for(let S=0;S<4;S++)a(h-1,2*u+(S&1),2*m+(S>>1));return}i<600&&(r[i*3]=p,r[i*3+1]=g,r[i*3+2]=f,i++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let u=0;u<c;u++)a(l,u,h);this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),o=new Float32Array(i*i*3),a=[],l=(u,m)=>n[Math.min(e-1,Math.max(0,m))*e+Math.min(e-1,Math.max(0,u))];for(let u=0;u<i;u++)for(let m=0;m<i;m++){let f=(u*i+m)*3,d=2*m,v=2*u;r[f]=t.x+(d+.5)*t.cell,r[f+1]=l(d,v),r[f+2]=t.z+(v+.5)*t.cell;let p=(l(d+1,v)-l(d-1,v))/80,g=(l(d,v+1)-l(d,v-1))/80,y=Math.hypot(p,1,g);o[f]=-p/y,o[f+1]=1/y,o[f+2]=-g/y}for(let u=0;u<i-1;u++)for(let m=0;m<i-1;m++){let f=u*i+m,d=r[f*3],v=r[f*3+2];d>90&&d<ke-170&&v>90&&v<ke-170||a.push(f,f+i,f+1,f+1,f+i,f+i+1)}let c=new Te;c.setAttribute("position",new Je(r,3)),c.setAttribute("normal",new Je(o,3)),c.setIndex(a);let h=new ce(c,new xe({glslVersion:Re,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${ke-8}.&&vP.z>8.&&vP.z<${ke-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function op(s){let t=new ce(new co(1,48,24),new xe({glslVersion:Re,side:vn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${Ye} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function Qy(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,o=(u,m)=>{n.strokeStyle=m?"#6d6660":"#3a2c22",n.lineCap="round";for(let d=1022;d>24;d-=8)n.lineWidth=2+11*(d/1024),n.beginPath(),n.moveTo(u,d),n.lineTo(u,d-9),n.stroke();let f=m?34:74;for(let d=0;d<f;d++){let v=d/f,p=14+v*(1024*(m?.8:.93)),g=(m?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let y=0;y<(m?2:7);y++){let M=y%2?1:-1,_=g*(y<2?1:.35+.6*r()),S=_*(m?.1:.34+.2*r()),b=p+(r()-.5)*12;if(m){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(u,b),n.quadraticCurveTo(u+M*_*.5,b-4,u+M*_,b+S),n.stroke();continue}let x=Math.max(3,_/3.2|0);for(let w=0;w<=x;w++){let E=w/x,A=u+M*_*E,U=b+S*E*E,N=11*(1-E*.55)+3,I=18+30*r()*(.5+E*.5);n.strokeStyle=`rgb(${I*.72|0},${I*1.22|0},${I*.88|0})`,n.lineWidth=1.9;for(let P=0;P<3;P++)n.beginPath(),n.moveTo(A,U),n.lineTo(A+M*N*(.3+.5*r()),U+N*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let w=1;w<=x;w++){let E=w/x;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(u+M*_*E,b+S*E*E-2,3.4+2.6*r(),1.8+1.7*r(),M*.35*E,0,7),n.fill())}}}};o(128,!1),o(384,!0);let a=n.getImageData(0,0,512,1024),l=a.data,c=new Uint8Array(l);for(let u=0;u<l.length;u+=4)if(!c[u+3]){let m=u/4%512;l[u]=m<256?38:110,l[u+1]=m<256?56:104,l[u+2]=m<256?48:98,l[u+3]=0}let h=new Hi(new Uint8Array(l.buffer),512,1024,rn,tn);return h.generateMipmaps=!0,h.minFilter=Fn,h.magFilter=Qe,h.anisotropy=4,h.needsUpdate=!0,h}var ap=s=>`${Ye}${s?Li:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,cc=class{constructor(t,e,n,i){this.w=t,this.group=new Xe,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:Qy()},uNear:{value:this.near},tLight:n},o=t.info.trees,a=this.ty=new Float32Array(o);for(let b=0;b<o;b++)a[b]=t.base(t.tx[b],t.tz[b])-.25;let l=new Te;l.setAttribute("position",new Qt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new xe({glslVersion:Re,side:ge,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${ke}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:ap(!1)}),h=256,u=ke/h,m=Array.from({length:u*u},()=>[]);for(let b=0;b<o;b++)m[Math.min(u-1,t.tz[b]/h|0)*u+Math.min(u-1,t.tx[b]/h|0)].push(b);if(this.thin=!i&&o>3e5,this.thin)for(let b of m)b.sort((x,w)=>(Math.imul(x,2654435761)>>>0)-(Math.imul(w,2654435761)>>>0));for(let b of m){if(!b.length)continue;let x=new Float32Array(b.length*4),w=new Float32Array(b.length),E=new Un;b.forEach((N,I)=>{x.set([t.tx[N],a[N],t.tz[N],t.th[N]],I*4),w[I]=t.tdead[N],E.expandByPoint(new k(t.tx[N],a[N],t.tz[N])),E.expandByPoint(new k(t.tx[N],a[N]+t.th[N],t.tz[N]))});let A=new pi;A.index=l.index,A.setAttribute("position",l.attributes.position),A.setAttribute("aT",new xn(x,4)),A.setAttribute("aK",new xn(w,1)),A.instanceCount=b.length,A.boundingSphere=E.getBoundingSphere(new qn),A.boundingSphere.radius+=6;let U=new ce(A,c);this.group.add(U),(this.cards||=[]).push(U)}let f=[],d=[],v=[],p=[],g=(b,x,w)=>(f.push(...b),d.push(...x),v.push(...w),f.length/3-1);for(let b=0;b<4;b++){let x=b*Math.PI/4,w=Math.cos(x),E=Math.sin(x),A=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([U,N])=>g([U*w,N,U*E],[(U*.98+.5)*.5,1-N],[U*w*1.8,.5,U*E*1.8]));p.push(A[0],A[1],A[2],A[0],A[2],A[3])}let y=9,M=()=>(y=y*16807%2147483647)/2147483647;for(let b=0;b<64;b++){let x=Math.pow((b+.5)/64,.8),w=b*2.39996,E=.93-.84*x,A=(.06+.44*Math.pow(x,.75))*(.8+.4*M()),U=A*.38,N=.075+.1*x,I=Math.cos(w),P=Math.sin(w),O=.3+.6*M(),H=(z,D,Z)=>[I*z-P*D,E-Z,P*z+I*D],G=[I*.7,.75,P*.7],T=[g(H(0,-N*.4,0),[.25,O-.05],G),g(H(0,N*.4,0),[.25,O+.05],G),g(H(A*.6,N*.6,U*.4),[.25+.13,O+.05],G),g(H(A*.6,-N*.6,U*.4),[.25+.13,O-.05],G),g(H(A,N*.35,U),[.25+.205,O+.05],G),g(H(A,-N*.35,U),[.25+.205,O-.05],G)];p.push(T[0],T[1],T[2],T[0],T[2],T[3],T[3],T[2],T[4],T[3],T[4],T[5])}for(let b=0;b<=6;b++){let x=b/6*Math.PI*2,w=Math.cos(x),E=Math.sin(x);if(g([w*.035,-.03,E*.035],[.25,.97],[w,.1,E]),g([w*.012,.7,E*.012],[.25,.97],[w,.1,E]),b){let A=f.length/3-4;p.push(A,A+1,A+3,A,A+3,A+2)}}let _=new pi;_.setAttribute("position",new Qt(f,3)),_.setAttribute("uv",new Qt(d,2)),_.setAttribute("normal",new Qt(v,3)),_.setIndex(p),this.a=new xn(new Float32Array(this.max*4),4).setUsage(mi),this.k=new xn(new Float32Array(this.max),1).setUsage(mi),_.setAttribute("aT",this.a),_.setAttribute("aK",this.k),_.instanceCount=0;let S=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${ke}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new ce(_,new xe({glslVersion:Re,side:ge,uniforms:r,vertexShader:S+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:ap(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new ce(_,new xe({glslVersion:Re,side:ge,uniforms:{...r,uTime:e.uTime},vertexShader:S+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count;o.instanceCount=Math.hypot(a.center.x-t.x,a.center.z-t.z)>1500?l>>1:l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<n*n&&i.push([o,r])}),i.length>this.max?(i.sort((r,o)=>r[0]-o[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};var Mu=(s,t)=>(s>>4)*1024+(t>>4);function cp(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(d,v)=>d>6&&v>6&&d<ke-6&&v<ke-6,i=(d,v,p,g)=>p.some(y=>y.some((M,_)=>_&&t1(d,v,y[_-1],M)<g*g)),r=t.lifts.map(d=>d.line),o=t.buildings.map(d=>[...d.p,d.p[0]]),a=(d,v,p)=>{let g={a:d,b:v,kind:p},y=Math.ceil(Math.hypot(v[0]-d[0],v[1]-d[1])/6);for(let M=0;M<=y;M++){let _=Mu(d[0]+(v[0]-d[0])*M/y,d[1]+(v[1]-d[1])*M/y),S=e.grid.get(_);S||e.grid.set(_,S=[]),S.includes(g)||S.push(g)}return g},l=(d,v)=>{let p=[];for(let g=1;g<d.length;g++){let y=d[g-1],M=d[g],_=Math.max(1,Math.round(Math.hypot(M[0]-y[0],M[1]-y[1])/v));for(let S=g>1?1:0;S<=_;S++)p.push([y[0]+(M[0]-y[0])*S/_,y[1]+(M[1]-y[1])*S/_])}return p},c=(d,v)=>t.runs.some(p=>p.line.some((g,y)=>{if(!y)return!1;let M=p.line[y-1],_=g[0]-M[0],S=g[1]-M[1],b=v[0]-d[0],x=v[1]-d[1],w=_*x-S*b;if(!w)return!1;let E=((d[0]-M[0])*x-(d[1]-M[1])*b)/w,A=((d[0]-M[0])*S-(d[1]-M[1])*_)/w;return E>=0&&E<=1&&A>-.35&&A<1.35})),h=(d,v,p)=>{let g=null,y=0;for(let[M,_]of l(d,8)){let S=Math.hypot(...s.slope(M,_,3));if(!n(M,_)||S>1.35||i(M,_,o,5)||i(M,_,r,7)||v&&i(M,_,t.roads,12)){g=null;continue}let x=s.y(M,_),w=[M,x,_];if(e.poles.push(w),g&&!c([g[0],g[2]],[M,_])&&(e.spans.push([g,w]),a([g[0],g[2]],[M,_],"rope"),e.m+=Math.hypot(M-g[0],_-g[2]),v&&++y%8===4)){let E=M-g[0],A=_-g[2],U=Math.hypot(E,A),N=(M+g[0])/2,I=(_+g[2])/2,P=-A/U,O=E/U;p(N+P*3,I+O*3)||(P=-P,O=-O),e.signs.push([N,(x+g[1])/2,I,Math.atan2(P,O)])}g=w}},u=t.boundary,m=[...u,u[0]],f=(d,v)=>{let p=!1;for(let g=0,y=u.length-1;g<u.length;y=g++)u[g][1]>v!=u[y][1]>v&&d<(u[y][0]-u[g][0])*(v-u[g][1])/(u[y][1]-u[g][1])+u[g][0]&&(p=!p);return p};e.inside=f,h(m,!0,f);for(let d of t.ropes)h(d,!1);for(let d of t.gates)e.gates.push(d.map(([v,p])=>[v,s.y(v,p),p]));for(let d of t.fences){let v=null;for(let[p,g]of l(d,2.4)){if(!n(p,g)){v=null;continue}let y=[p,s.y(p,g),g];e.posts.push(y),v&&!c([v[0],v[2]],[p,g])&&(e.rails.push([v,y]),a([v[0],v[2]],[p,g],"fence")),v=y}}return e.cross=(d,v,p,g)=>{for(let y of new Set([Mu(d,v),Mu(p,g)]))for(let M of e.grid.get(y)||[]){let{a:_,b:S}=M,b=p-d,x=g-v,w=S[0]-_[0],E=S[1]-_[1],A=b*E-x*w;if(Math.abs(A)<1e-9)continue;let U=((_[0]-d)*E-(_[1]-v)*w)/A,N=((_[0]-d)*x-(_[1]-v)*b)/A;if(U>=0&&U<=1&&N>=0&&N<=1){let I=Math.hypot(w,E),P=-E/I,O=w/I;return P*b+O*x>0&&(P=-P,O=-O),{kind:M.kind,nx:P,nz:O}}}return null},e}function t1(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var lp=1.12;function hp(s,t,e){let n=s.ropes,i=new Xe,r=Tn(t,e),o=(S,b)=>{let x=new Wi(S,r,Math.max(1,b.length));return x.count=b.length,b.forEach((w,E)=>x.setMatrixAt(E,w)),x.frustumCulled=!1,i.add(x),x},a=Ge([[Ae(.017,.021,2.1,6),"#c9a767",Ot(0,.55,0)],[Ae(.024,.024,.22,6),"#e4561b",Ot(0,1.5,0)],...[.2,.6,1].map(S=>[Ae(.024,.024,.02,6),"#8f7340",Ot(0,S,0)])]),l=o(a,n.poles.map((S,b)=>Ot(S[0],S[1],S[2],Math.sin(b*12.9)*.06,b,Math.sin(b*7.7)*.06))),c=(S,b,x,w,E=5)=>Array.from({length:E+1},(A,U)=>{let N=U/E;return[S[0]+(b[0]-S[0])*N,S[1]+(b[1]-S[1])*N+x-4*N*(1-N)*w,S[2]+(b[2]-S[2])*N]});i.add(yu(n.spans.map(([S,b],x)=>c(S,b,lp,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],u=[];n.spans.forEach(([S,b],x)=>{let w=Math.max(2,Math.round(Math.hypot(S[0]-b[0],S[2]-b[2])/1.6)),E=.16+x*7%5*.025,A=Math.hypot(b[0]-S[0],b[2]-S[2])||1,U=(b[0]-S[0])/A*.05,N=(b[2]-S[2])/A*.05;for(let I=0;I<w;I++){let P=(I+.5)/w,O=S[0]+(b[0]-S[0])*P,H=S[1]+(b[1]-S[1])*P+lp-4*P*(1-P)*E,G=S[2]+(b[2]-S[2])*P,T=.26+I*3%4*.03;for(let[z,D]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(O+U*z,H-T*D,G+N*z),u.push(D,x*3.7+I*1.3)}});let m=new Te;m.setAttribute("position",new Qt(h,3)),m.setAttribute("uv",new Qt(u,2));let f=new ce(m,new xe({glslVersion:Re,side:ge,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ye} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));f.frustumCulled=!1,i.add(f);let d=n.signs.map(([S,b,x,w])=>["SKI AREA|BOUNDARY",S+Math.sin(w)*.05,b+1.02,x+Math.cos(w)*.05,w,1.5]),v=[];for(let[S,b]of n.gates){let x=[(S[0]+b[0])/2,(S[1]+b[1])/2,(S[2]+b[2])/2],w=Math.hypot(b[0]-S[0],b[2]-S[2]),E=Math.atan2(-(b[2]-S[2]),b[0]-S[0]);for(let A of[S,b])v.push([Ae(.07,.07,3.4,10),"#5b4630",Ot(A[0],A[1]+1.3,A[2])]);v.push([dt(w+.3,.12,.1),"#5b4630",Ot(x[0],x[1]+2.95,x[2],0,E)]);for(let A of[0,Math.PI])d.push(["OPEN|ACCESS GATE",x[0]+Math.sin(E+A)*.08,x[1]+2.55,x[2]+Math.cos(E+A)*.08,E+A,Math.min(2.6,w*.8)])}if(v.length){let S=new ce(Ge(v),r);S.frustumCulled=!1,i.add(S),i.solid2=S}d.length&&i.add(Is(d,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let p=Ge([[dt(.11,1.7,.11),"#6d5a45",Ot(0,.45,0)]]),g=o(p,n.posts.map((S,b)=>Ot(S[0],S[1],S[2],0,b*.3,Math.sin(b*5.1)*.03))),y=Ge([.42,.8,1.16].map(S=>[dt(1,.14,.035),"#8a7459",Ot(0,S,0)])),M=n.rails.map(([S,b])=>{let x=new k(b[0]-S[0],b[1]-S[1],b[2]-S[2]),w=x.length(),E=Math.atan2(-x.z,x.x);return Ot((S[0]+b[0])/2,(S[1]+b[1])/2,(S[2]+b[2])/2,0,E,Math.asin(x.y/w)).scale(new k(w+.1,1,1))}),_=o(y,M);return i.solid=[l,g,_,...i.solid2?[i.solid2]:[]],i}var e1=Math.PI*2,bu=(s,t,e)=>Math.min(e,Math.max(t,s)),Pn=(s,t,e)=>s+(t-s)*e,Lo=s=>(s=bu(s,0,1),s*s*(3-2*s)),n1=.105,i1=-.17,up=1.7,dp=3.7,s1=s=>.72+.3*Math.abs(s),wu=(s,t=0)=>Math.max(Math.abs(s)/s1(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),Su=(s,t)=>{let e=t>0?n1:i1;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function fp(s,t,e=0){let n=Math.abs(wu(t,e)),i=Lo((Math.abs(t)-2)/1.4),r=Pn(.61,.37,i),o=n?r*Math.abs(t)/n/2:0,a=bu(o/.3,0,1),l=.3*a*(1-i*.75),c=-Pn(.56,.74,i)*a;if(s-=Math.floor(s),s<r){let M=s/r,_=M<.16?l*(1-Lo(M/.16)):M>.55?c*Lo((M-.55)/.45)**1.3:0;return[...Su(Pn(-o,o,M),_),_]}let h=(s-r)/(1-r),u=Su(o,c),m=Su(-o,l),f=n?(1-r)/n*Math.abs(t):0,d=2*h**3-3*h*h+1,v=h**3-2*h*h+h,p=-2*h**3+3*h*h,g=h**3-h*h,y=Pn(.055+.035*a,.23,i)*Math.sin(Math.PI*h**Pn(.8,.62,i));return[d*u[0]+p*m[0]+y,d*u[1]+p*m[1]+(v+g)*f*.8,h<.72?Pn(c,l,Lo(h/.72))-i*.45*Math.sin(Math.PI*bu(h/.7,0,1)):l]}function pp(s,t,e=0){let n=Lo((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(e1*o*(s-a));return{run:n,drop:Pn(.018*i,.072,n),bob:Pn(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-Pn(.03,.012,n)*i*r(1,.3),yaw:-Pn(.13,.16,n)*i*r(1,.02),tilt:-Pn(.05,.06,n)*i*r(1,.3),chest:Pn(.15,.24,n)*i*r(1,.04),pitch:-Pn(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(o=>o*Pn(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(o=>Pn(.3+.26*i*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),n))}}var An=(s=0,t=0,e=0)=>new k(s,t,e),vr=An(),pn=1/120;var mp=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],Ns=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],gp=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&An(...s)),o1=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],a1=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],l1=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],hc=class{constructor(t,e,n,i,r=1,o=null,a=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(f=>f.clone()),this.q=this.p.map(f=>f.clone());let l=An(e.vx,e.vy,e.vz),c=l.length(),h=An(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let u=h.multiplyScalar(-Math.min(3,.8+n*.1+c*.05)).add(An((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),m=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((f,d)=>{let v=An().crossVectors(u,vr.copy(f).sub(m)).add(l);d>4&&d<9&&v.add(An(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[d].addScaledVector(v,-pn)}),this.off=n>8||c>13,this.skis=[0,1].map(f=>{let d=o[f],v=An(0,.02,-.8).applyMatrix4(d),p=An(0,.02,.9).applyMatrix4(d),g=An(0,1,0).transformDirection(d),y=()=>(a()-.5)*2,M=l.clone().multiplyScalar(.75+a()*.35).add(An(y()*.4,.3+a()*.5,y()*.4)),_=An(y()*.7,y()*.7,y()*.7);return{p:[v,p],q:[v,p].map((S,b)=>S.clone().addScaledVector(M.clone().addScaledVector(_,b?1:-1),-pn)),up:g,len:v.distanceTo(p),at:this.off?.03+f*.16+a()*.12:1e9}}),this.tips=[0,1].map(f=>{let d=this.p[7+f].clone().add(An(0,-.7,.6));return{p:d,q:d.clone().addScaledVector(l,-pn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+n-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,u=l*o[0]+c*o[1]+h*o[2];l-=u*o[0],c-=u*o[1],h-=u*o[2];let m=Math.hypot(l,c,h),f=m?Math.min(1,i*Math.max(a,9.8*pn*pn)*1.3/m):0;return e.x+=l*f+o[0]*u*.85,e.y+=c*f+o[1]*u*.85,e.z+=h*f+o[2]*u*.85,!0}stick(t,e,n,i,r=1,o=1){let a=vr.subVectors(e,t),l=a.length()||1e-6,c=(l-n)/l*i,h=r+o;t.addScaledVector(a,c*r/h),e.addScaledVector(a,-c*o/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=pn;)this.acc-=pn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=pn;let o=9.81*pn*pn,a=0,l=An(),c=An();t.forEach((d,v)=>{a+=Ns[v],l.addScaledVector(d,Ns[v]),c.addScaledVector(vr.subVectors(d,e[v]),Ns[v])}),l.divideScalar(a),c.divideScalar(a);let h=(n.vx*pn-c.x)*10*pn+(n.x-l.x)*30*pn*pn,u=(n.vz*pn-c.z)*10*pn+(n.z-l.z)*30*pn*pn,m=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((d,v)=>{let p=e[v],g=d.x,y=d.y,M=d.z,_=g-p.x,S=y-p.y,b=M-p.z;d.x+=c.x+(_-c.x)*(.997-m)+h,d.y+=c.y+(S-c.y)*(.997-m)-o,d.z+=c.z+(b-c.z)*(.997-m)+u,p.set(g,y,M)});let f=[];i.eachTree(l.x,l.z,2.2,d=>{f.push([i.tx[d],i.tz[d],.16+i.th[d]*.012])});for(let d=0;d<7;d++){if(d<6)for(let[p,g,y]of f){let M=l.x-p,_=l.z-g,S=Math.hypot(M,_)||1;t.forEach((b,x)=>{let w=b.x-p,E=b.z-g,A=Math.hypot(w,E),U=y+mp[x];A<U&&(b.x+=M/S*(U-A),b.z+=_/S*(U-A))})}for(let[p,g,y]of o1)this.stick(t[p],t[g],gp[p].distanceTo(gp[g])*r,y,1/Ns[p],1/Ns[g]);for(let[p,g,y]of a1)this.stick(t[p],t[g],y*r,1,1/Ns[p],1/Ns[g]);for(let[p,g,y]of l1)t[p].distanceTo(t[g])<y*r&&this.stick(t[p],t[g],y*r,.5);let v=this.front(9,10);for(let[p,g,y,M]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let _=vr.copy(t[g]).sub(t[p]).dot(v)-t[y].clone().sub(t[p]).dot(v)*.5;if(_*M<.015){let S=(.015*M-_)*.4;t[g].addScaledVector(v,S),t[p].addScaledVector(v,-S*.3),t[y].addScaledVector(v,-S*.3)}}t.forEach((p,g)=>this.ground(p,e[g],mp[g]*r,d?0:g>6&&g<9?.5:.75))}for(let d of this.skis)if(!(this.t<d.at)){d.p.forEach((v,p)=>{let g=d.q[p],y=v.x,M=v.y,_=v.z;v.x+=(y-g.x)*.998,v.y+=(M-g.y)*.998-o,v.z+=(_-g.z)*.998,g.set(y,M,_)});for(let v=0;v<3;v++){this.stick(d.p[0],d.p[1],d.len,1);let p=0;if(d.p.forEach((g,y)=>{p+=this.ground(g,d.q[y],.015,v?0:.7)}),p&&!v){let g=i.normal(d.p[0].x,d.p[0].z,.5);d.up.lerp(vr.set(...g),.05*p).normalize()}}}this.tips.forEach((d,v)=>{let p=d.p.x,g=d.p.y,y=d.p.z;d.p.x+=(p-d.q.x)*.996,d.p.y+=(g-d.q.y)*.996-o,d.p.z+=(y-d.q.z)*.996,d.q.set(p,g,y);for(let M=0;M<2;M++)this.stick(t[7+v],d.p,1*r,1,.1,1),this.ground(d.p,d.q,.01,M?0:.3)})}front(t,e){let n=vr.subVectors(this.p[e],this.p[t]).clone();return An().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var Vt=(s=0,t=0,e=0)=>new k(s,t,e),xi=(s,t,e)=>Math.min(e,Math.max(t,s)),ln=(s,t,e)=>{let n=xi(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},Mr=Math.hypot,En=(s,t,e,n,i,r,o)=>{let a=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=xi(((s-n[0])*a+(t-n[1])*l+(e-n[2])*c)/(a*a+l*l+c*c),0,1);return Mr(s-n[0]-a*h,t-n[1]-l*h,e-n[2]-c*h)-r-(o-r)*h},Bn=(s,t,e,n,i)=>(Mr((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),No=(s,t,e,n,i,r)=>{let o=Math.abs(s-n[0])-i[0]+r,a=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return Mr(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function uc(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,o,a]=i,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=[],u=[],m=[],f=(v,p,g)=>v+r*(p+o*g);for(let v=0;v<a;v++)for(let p=0;p<o;p++)for(let g=0;g<r;g++)l[f(g,p,v)]=s(t[0]+g*n,t[1]+p*n,t[2]+v*n);for(let v=0;v<a-1;v++)for(let p=0;p<o-1;p++)for(let g=0;g<r-1;g++){let y=0,M=0,_=0,S=0,b=0,x=f(g,p,v);for(let I=0;I<8;I++)l[f(g+(I&1),p+(I>>1&1),v+(I>>2))]<0&&(y|=1<<I);if(!y||y===255)continue;for(let I=0;I<8;I++)for(let P=1;P<8;P<<=1){let O=I|P;if(O===I||!((y>>I^y>>O)&1))continue;let H=l[f(g+(I&1),p+(I>>1&1),v+(I>>2))],G=l[f(g+(O&1),p+(O>>1&1),v+(O>>2))],T=H/(H-G);M+=(I&1)+(P===1?T:0),_+=(I>>1&1)+(P===2?T:0),S+=(I>>2)+(P===4?T:0),b++}M=t[0]+(g+M/b)*n,_=t[1]+(p+_/b)*n,S=t[2]+(v+S/b)*n;let w=n*.7,E=s(M+w,_,S)-s(M-w,_,S),A=s(M,_+w,S)-s(M,_-w,S),U=s(M,_,S+w)-s(M,_,S-w),N=Mr(E,A,U)||1;c[x]=h.length/3,h.push(M,_,S),u.push(E/N,A/N,U/N)}let d=[1,r,r*o];for(let v=1;v<a-1;v++)for(let p=1;p<o-1;p++)for(let g=1;g<r-1;g++){let y=f(g,p,v);for(let M=0;M<3;M++){let _=l[y]<0,S=l[y+d[M]]<0;if(_===S)continue;let b=d[(M+1)%3],x=d[(M+2)%3],w=[c[y],c[y-b],c[y-b-x],c[y-x]];w.some(E=>E<0)||(_?m.push(w[0],w[1],w[2],w[0],w[2],w[3]):m.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:u,I:m}}var Ds=.095,c1=.41,h1=.4063,_r=.29,Do=.265,jn=[.5,-.866,0],vi=[.185,1.43,0],ii=[vi[0]+_r*jn[0],vi[1]+_r*jn[1],0],Tu=[ii[0]+Do*jn[0],ii[1]+Do*jn[1],0],Uo=[0,.115,.03],re={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},Au=17,Nn=(s,t)=>[s[0]*t,s[1],s[2]],Ln={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function u1(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),o=Bn(s,t,e,[0,.955,.008],[.172,.135,.135]);o=ln(o,En(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=ln(o,En(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=ln(o,En(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=ln(o,Bn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=ln(o,Bn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*xi((t-.845)/.008,0,1));let a=En(r,t,e,[Ds,.93,0],[.098,.52,-.006],.103,.074);a=ln(a,En(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=ln(a,En(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=ln(o,a,.045);let l=En(r,t,e,vi,ii,.076,.062);return l=ln(l,En(r,t,e,ii,[ii[0]+.235*jn[0],ii[1]+.235*jn[1],0],.062,.05),.025),o=ln(o,l,.035),t<.8?Math.max(o,n*xi((.8-t)/.06,0,1)-r):o}var d1=(s,t,e,n)=>{let i=No(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=ln(i,En(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=ln(i,En(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),ln(i,En(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function f1(s,t,e){let n=t-.1,i=No(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=ln(i,En(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=ln(i,Bn(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])i=Math.min(i,No(s,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,No(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function dc(s=1){let t=[],e=[],n=[],i=[],r=[],o=[],a=(y,M,_,S)=>{let b=t.length/3;for(let x=0;x<y.P.length;x+=3){let w=[y.P[x],y.P[x+1],y.P[x+2]],E=[y.Q[x],y.Q[x+1],y.Q[x+2]];if(S&&(w=S(w,1),E=S(E,0)),t.push(...w),e.push(...E),n.push(M),typeof _=="function"){let A=_(w);i.push(...A[0]),r.push(...A[1])}else i.push(_,0,0,0),r.push(1,0,0,0)}for(let x of y.I)o.push(x+b)},l=[[re.pelvis,[0,.9,0],[0,.98,0],.13],[re.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((y,M)=>[[re.th[M],Nn([Ds,.9,0],y),Nn([.098,.53,0],y),.085],[re.sh[M],Nn([.098,.51,0],y),Nn([.1,.2,.03],y),.08],[re.ua[M],Nn([vi[0]+.02,vi[1]-.02,0],y),Nn(ii,y),.07],[re.fa[M],Nn(ii,y),Nn(Tu,y),.055]])],c=([y,M,_])=>{let S=l.map(([E,A,U,N])=>E!==re.pelvis&&E!==re.chest&&Math.sign(A[0])!==Math.sign(y)&&Math.abs(y)>.012?[E,9]:[E,En(y,M,_,A,U,N,N)]).sort((E,A)=>E[1]-A[1]),b=S[0][1],x=S.slice(0,4).map(E=>Math.max(0,1-(E[1]-b)/.085)**2),w=x.reduce((E,A)=>E+A);return[S.slice(0,4).map(E=>E[0]),x.map(E=>E/w)]};a(uc((y,M,_)=>u1(y,M,_,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),Ln.cloth,c);let h=s>2.5,u=h?3:s>1.5?1.7:1,m=.0095*u,f=(y,M,_,S,b=m)=>a(uc(y,M,_,b),S,re.head);f((y,M,_)=>{let S=Bn(y,M,_,[0,1.655,-.004],[.076,.108,.094]);return S=ln(S,Bn(y,M,_,[0,1.595,-.028],[.052,.045,.06]),.03),S=ln(S,En(y,M,_,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),S},[-.1,1.5,-.15],[.1,1.79,.12],Ln.skin),f((y,M,_)=>{let S=En(y,M,_*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return S=ln(S,Bn(y,M,_,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(S,M-1.634-_*.1)},[-.11,1.4,-.14],[.11,1.66,.12],Ln.gaiter),f((y,M,_)=>{let S=Math.abs(y),b=Bn(y,M,_,[0,1.695,.012],[.114,.118,.139]);b=ln(b,Bn(S,M,_,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*xi((_+.1)/.1,0,1)-(_>-.02?.11*xi((_+.02)/.05,0,1):0);if(b=Math.max(b,x-M),s<1.5)for(let w of[0,.042])b=Math.max(b,-No(S,M,_,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return b},[-.13,1.53,-.14],[.13,1.83,.17],Ln.helmet);let d=(y,M,_,S)=>{let b=Mr(y*.92,_+.012);return Math.max(Math.abs(b-.102)-S,Math.abs(M-1.676-.004*Math.cos(y*40))-.037+.1*Math.max(0,.018-Math.abs(y))*(M<1.66?1:0)*8,_+.022+Math.abs(y)*.1)};h||f((y,M,_)=>d(y,M,_,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],Ln.strap,.0085*u),f((y,M,_)=>{let S=Mr(y*.92,_+.012);return Math.max(S-.1175-(h?.012:0),(h?.075:.1)-S,Math.abs(M-1.677)-.029+(M<1.665?Math.max(0,.02-Math.abs(y))*.7:0),_+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],Ln.lens,.0075*u),h||f((y,M,_)=>Math.max(Math.abs(Bn(y,M,_,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(M-1.69-_*.16)-.016,-_-.045),[-.14,1.6,-.1],[.14,1.78,.18],Ln.strap,.01*u),h||f((y,M,_)=>{let S=.035+.012*Math.sin(M*28);return En(y,M,_,[0,1.6,.085],[0,1.36,.125],S,.016)},[-.08,1.32,.02],[.08,1.67,.18],Ln.hair,.013*u),f((y,M,_)=>{let S=.0022*Math.sin(Math.atan2(_,y)*26),b=Bn(y,M,_,[0,1.7,.01],[.109,.122,.131]),x=Math.max(Bn(y,M,_,[0,1.7,.01],[.117,.13,.139]),Math.abs(M-1.735+_*.12)-.026),w=1.712-(_>0?.05*xi(_/.06,0,1):0);return Math.min(Math.max(ln(b-S,x-S,.012),w-M),Bn(y,M,_,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(y*260)*Math.sin(M*260)*Math.sin(_*260))},[-.13,1.62,-.14],[.13,1.89,.17],Ln.beanie);let v=Vt(...jn);[-1,1].forEach((y,M)=>{let _=new se().compose(Vt(...Nn(Tu,y)),new Le().setFromUnitVectors(Vt(0,-1,0),Vt(jn[0]*y,jn[1],0)),Vt(1,1,1)),S=(I,P)=>{let O=Vt(...I);return P?O.applyMatrix4(_):O.transformDirection(_),O.toArray()};a(uc(h?(I,P,O)=>Bn(I,P,O,[0,-.045,-.01],[.045,.062,.045]):(I,P,O)=>d1(I,P,O,y),[-.08,-.14,-.08],[.08,.1,.07],.0085*u),Ln.glove,re.fa[M],S),a(uc(f1,[-.1,.02,-.22],[.1,.41,.14],.0125*u),Ln.boot,I=>{let P=xi((I[1]-.1)/.12,0,1),O=P*P*(3-2*P);return[[re.foot[M],re.sh[M],0,0],[1-O,O,0,0]]},(I,P)=>P?[I[0]+y*.1,I[1],I[2]]:I);let b=1.74,x=h?8:s>1.5?16:30,w={P:[],Q:[],I:[]},E=(I,P,O,H)=>{let G=w.P.length/3,T=Vt(...P).sub(Vt(...I)),z=Vt(...O).sub(Vt(...I)),D=T.cross(z).normalize().toArray();for(let Z of[I,P,O,H])w.P.push(...Z),w.Q.push(...D);w.I.push(G,G+1,G+2,G,G+2,G+3)},A=null;for(let I=0;I<=x;I++){let P=I/x,O=-(.47-P)*b,H=Math.abs(P-.5)*2,G=P<.1?Math.sqrt(Math.max(.02,1-((.1-P)/.1)**2)):P>.975?.8:1,T=(.044+.019*H*H)*G,z=P<.14?((.14-P)/.14)**2*.105:P>.94?((P-.94)/.06)**2*.022:0,D=.006+.009*(1-H),Z=[[-T,z,O],[T,z,O],[T,z+.004,O],[T*.82,z+D,O],[-T*.82,z+D,O],[-T,z+.004,O]];if(A)for(let j=0;j<6;j++)E(A[j],Z[j],Z[(j+1)%6],A[(j+1)%6]);A=Z}let U=(I,P)=>{let[O,H,G]=I,[T,z,D]=P,Z=(j,K,W)=>[O+T*j,H+z*K,G+D*W];E(Z(-1,1,1),Z(1,1,1),Z(1,1,-1),Z(-1,1,-1)),E(Z(-1,-1,1),Z(1,-1,1),Z(1,1,1),Z(-1,1,1)),E(Z(1,-1,-1),Z(-1,-1,-1),Z(-1,1,-1),Z(1,1,-1)),E(Z(1,-1,1),Z(1,-1,-1),Z(1,1,-1),Z(1,1,1)),E(Z(-1,-1,-1),Z(-1,-1,1),Z(-1,1,1),Z(-1,1,-1))};a(w,Ln.ski,re.ski[M]),w.P=[],w.Q=[],w.I=[],U([0,.027,-.2],[.027,.014,.05]),U([0,.052,-.205],[.026,.016,.026]),U([0,.027,.115],[.027,.014,.06]),U([0,.062,.125],[.024,.026,.022]),U([0,.02,.125],[.066,.004,.012]),a(w,Ln.strap,re.ski[M]);let N=(I,P,O,H)=>{let G=h?3:7;for(let T=0;T<G;T++){let z=(D,Z,j)=>[Math.cos(D/G*6.2832)*j,Z,Math.sin(D/G*6.2832)*j];E(z(T,I,O),z(T,P,H),z(T+1,P,H),z(T+1,I,O))}};w.P=[],w.Q=[],w.I=[],N(-1.08,-.05,.0055,.008),a(w,Ln.pole,re.pole[M]),w.P=[],w.Q=[],w.I=[],N(-.07,.06,.014,.015),N(.06,.068,.015,.003),N(-1,-.985,.046,.02),N(-.985,-.98,.02,.005),a(w,Ln.strap,re.pole[M])});let p=new Te,g=(y,M)=>new Qt(y,M);return p.setAttribute("position",g(t,3)),p.setAttribute("normal",g(e,3)),p.setAttribute("aMat",g(n,1)),p.setAttribute("aSk",g(i,4)),p.setAttribute("aSw",g(r,4)),p.setIndex(o),p}var yp=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${Au}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Eu=s=>{let t=new Me;return t.setStyle(s),t},ds=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],xp,vp,yr,Mp=!1,Sp=s=>{Mp=s};function pc(){return Mp?(yr||=dc(3.1),[yr,yr,yr]):(xp||=dc(1),vp||=dc(1.9),yr||=dc(3.1),[xp,vp,yr])}var Zi=new Le,p1=Vt(1,1,1),en=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new Le().setFromRotationMatrix(new se().makeBasis(Vt().crossVectors(e,n),e,n))},m1=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Ds,.93,0],[.098,.52,0],[.1,0,0],vi,ii,[0,0,0],[0,0,0]].flatMap(s=>[Nn(s,-1),s])],g1=[[re.pelvis,[0,.95,0]],[re.chest,[0,1.42,0]],[re.head,[0,1.7,-.01]],...[[re.chest,vi],[re.ua,ii],[re.fa,Tu],[re.pelvis,[Ds,.93,0]],[re.th,[.098,.52,0]],[re.foot,[.1,Uo[1],Uo[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,Nn(t,e)]))],x1=Array(11).fill("#888"),mc=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],gc=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],xc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],v1=0,y1=s=>{let t=v1++;return{c:[s[0],s[1],s[2],s[3],s[1],xc[t%6],mc[(t*5+1)%6],gc[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var yi=class{constructor(t,e,n={}){this.root=new Xe;let i=n.outfit||ds[0];this.m=Array.from({length:Au},()=>new se),this.set=Vt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:x1.map(Eu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new xe({glslVersion:Re,uniforms:r,vertexShader:yp("skin"),fragmentShader:_p("skin"),side:ge});let[o,a]=pc();this.mesh=new ce(n.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...y1(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new xe({glslVersion:Re,uniforms:{uB:r.uB,uSet:{value:Vt(1,0,0)}},side:ge,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${Au}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new ce(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Vt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(Eu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let o=Vt().subVectors(e,t),a=o.length();a>(n+i)*.999&&(e.copy(t).addScaledVector(o,(n+i)*.999/a),a=(n+i)*.999),o.normalize();let l=(n*n+a*a-i*i)/(2*a),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),c)}update(t,e,n,i){let r=this.pose,o=Math.min(1,n*9),a=(J,it)=>(r[J]=(r[J]||0)+(it-(r[J]||0))*o,r[J]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",u=[-1,1],m=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),f=a("g",t.air&&e.grab?1:0),d=0,v=a("w",t.air||l||i?0:t.wedge||0),p=a("a",t.air?1:0),g=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),y=a("e",t.edge||0),M=a("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let _=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),S=-(t.lean||0)*(1-p),b=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let x=i?0:Math.sin(Math.PI*r.dip)**2,w=l?pp(t.walk||0,t.walkV||0,t.walkTurn||0):null,E=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,U=t.skating?1:0,N=a("sk1",U),I=Math.sin(r.sk),P=l||M>.9?Math.sin(Math.PI*xi((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,O=u.map(J=>Vt(J*(.115+.05*p+.04*Math.abs(y)),0,-J*y*.13+0)),H=S*.95-g*.42,G=u.map((J,it)=>new sn(f*-.3+p*.06,J*(.3*v-.34*N),H+f*J*.12+J*.1*v));v>.01&&O.forEach((J,it)=>{J.x+=u[it]*.13*v}),N>.01&&O.forEach((J,it)=>{let ct=u[it]*I,Et=Math.max(0,ct),_t=Math.max(0,-ct);J.x+=u[it]*(.05+.3*Et*Et)*N,J.z+=(.24*Et*Et-.1*_t)*N,J.y+=.07*Math.max(0,Math.cos(r.sk)*-u[it])*(1-Et)*N});let T=t.soft?.046:.022;l&&O.forEach((J,it)=>{let[ct,Et,_t]=fp((t.walk||0)+it*.5,t.walkV||0,t.walkTurn||0),Zt=c,Xt=Math.abs(t.walkV||0)>2.6?.065:.095;J.set(u[it]*((.115+.01*E*u[it])*(1-Zt)+Xt*Zt),ct*Zt,Et*Zt+u[it]*.035*(1-Zt)),G[it].set(_t*Zt,-u[it]*(.16-.09*Zt),0),J.y-=.036*Math.cos(_t*Zt)+T,J.z-=.036*Math.sin(_t*Zt)});let z=[0,0];if(l&&t.under){let J=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,it=Math.cos(J),ct=Math.sin(J);O.forEach((Et,_t)=>{let Zt=xi((t.under(this.root.position.x+(Et.x*it+Et.z*ct)*this.scale,this.root.position.z+(Et.z*it-Et.x*ct)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+_t]=(r["g"+_t]||0)+(Zt-(r["g"+_t]||0))*Math.min(1,n*16),z[_t]=r["g"+_t],Et.y+=z[_t]})}i&&O.forEach((J,it)=>{let ct=h?0:Math.sin(r.time*1.25+it*1.9);J.set(u[it]*.125,h?0:.06+.008*ct,h?-.44:-.47+.035*ct),G[it].set(h?0:.1+.07*ct,-u[it]*.04,0)}),d>.02&&O.forEach((J,it)=>{J.x+=u[it]*.2*d,J.y+=.14*d*it,G[it].y+=(it?-.7:.5)*d,G[it].z+=(it?.3:-.2)*d});let D=i?0:Math.max(.34,t.leg-.085-.05*(1-M)*(l?0:1)-m*.03),Z=Vt(-Math.sin(S)*D*.96,D*Math.cos(S),.03+(.98-Math.min(.98,t.leg))*.42+m*.06);i&&Z.set(0,h?.565:.56,h?.02:-.03),d>.01&&Z.lerp(Vt(.05,.26,.1),d),l&&Z.set(w.sway*c+.028*E*A,.906-T-.01*A*Math.abs(E)+(w.bob-w.drop)*c+Math.min(z[0],z[1])*.85,.012-.03*w.run*c),N>.01&&(Z.x-=.13*I*N,Z.y-=.03*N),Z.y-=.27*x,Z.z+=.1*x,M&&!l&&(Z.x+=.02*E*M);let j=i?h?-.1:.04:l?w.pitch*c-.035*A-.75*x+xi((t.walkUp||0)*-.35,-.22,.16)*c:-.75*x-N*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*M+m*.82+t.crouch*.35+f*.5+d*.4-p*.1),K=S*-.42,W=l?w.chest*c:-y*.3+g*.75,Y=new Le().setFromEuler(l?new sn(j*.5,w.yaw*c,w.tilt*c-.035*E*A,"YXZ"):new sn(j*.42,W*.3,S*.5,"YXZ")),st=new Le().setFromEuler(new sn(j,W,l?w.tilt*-.35*c+.02*E*A:S+K-I*.1*N,"YXZ")),gt=Vt(0,1,0),ht=(...J)=>this.bone(...J),wt=Zi;ht(re.pelvis,[0,.95,0],wt,Z,Y);let jt=Vt(0,.04,0).applyQuaternion(Y).add(Z);jt.y+=b,ht(re.chest,[0,.99,0],wt,jt,st);let xt=(J,it,ct)=>Vt(J,it-.99,ct).applyQuaternion(st).add(jt),Wt=xt(0,1.497,.004),te=new sn(j*.1+(M?Math.sin(r.time*.31)*.1*M:0)+(l?.02:.03),W*(l?.08:.45)-y*.22+(l?(t.walkTurn||0)*-.3:0)+(M||i||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?A:M):0),S*.18,"YXZ");ht(re.head,[0,1.52,0],wt,Wt,new Le().setFromEuler(te)),this.eye.set(0,.16,-.13).applyEuler(te).add(Wt),u.forEach((J,it)=>{let ct=new Le().setFromEuler(G[it]),Et=Vt(...Uo).applyQuaternion(ct).add(O[it]),_t=Vt(J*Ds,-.02,0).applyQuaternion(Y).add(Z),Zt=Vt(0,0,-1).applyQuaternion(ct),Xt=Vt(J*(i?.04:.1)-S*.35,.15,-1),fe=this.joint(_t,Et,c1,h1,Xt),ue=Et.clone().sub(Vt(...Uo).applyQuaternion(ct));ht(re.foot[it],[J*.1,0,0],wt,ue,ct),ht(re.ski[it],[0,0,0],wt,ue,ct);let ve=Vt().subVectors(fe,_t),X=Vt().subVectors(Et,fe),He=Vt(J*.003,-.41,-0),pe=Vt(J*.002,-.405,.03),Ee=Vt(0,0,-1);ht(re.th[it],[J*Ds,.93,0],en(He,Ee),_t,en(ve,Xt.clone().lerp(Vt(0,1,0).applyQuaternion(Y),ve.y>-.15?.9:0))),ht(re.sh[it],[J*.098,.52,0],en(pe,Ee),fe,en(X,Zt));let bt=xt(J*vi[0],vi[1],0),Ne=Vt(J*(.15+.22*p+.05*Math.abs(y)),-.25+.12*p+.03*M,-.36+.1*M),Ut=Ne.lerp(Vt(-J*.07,-.1,-.42),m);{let ft=Math.sin(r.sk*2);Ut.z+=(.1-.3*ft)*N,Ut.y+=(.1*ft-.04)*N}Ut.y+=Math.max(0,y*J)*.06,Ut.z+=Math.max(0,-y*J)*.06;{let ft=_*(r.sg===J?1:0);Ut.z-=.12*ft,Ut.y-=.05*ft}if(Ut.applyEuler(new sn(j*.3,W*.6,0)).add(bt),l){let ft=w.swing[it]*c+.06*Math.sin(r.time*.9+it)*A,at=w.bend[it]*c+.34*A,lt=J*(.24-.1*w.run*c);Ut.set(lt*_r+J*.02*A-J*.1*w.run*c,-Math.cos(ft)*_r-Math.cos(ft+at)*Do,-Math.sin(ft)*_r-Math.sin(ft+at)*Do).multiplyScalar(.985).applyEuler(new sn(j*.55,W*.7,0)).add(bt)}x>.01&&Ut.lerp(O[it].clone().add(Vt(J*.09,.3,-.02)),x*.9),P>.01&&it===1&&!i&&Ut.lerp(xt(.075,1.6,-.215),Math.min(1,P*1.15)),h?Ut.set(J*.14+Math.sin(r.time*.7+it)*.015,.86+(it?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Ut.set(J*.17,.66,-.26),f>.01&&it===1&&Ut.lerp(O[1].clone().add(Vt(.1,.14,.12)),f),d>.01&&Ut.lerp(Vt(J*.6,.34+.22*J,-.25),d);let ie=l?Vt(J*(.3+.5*(it?P:0)),-.35,.85):Vt(J*.75,-.55,.45),F=this.joint(bt,Ut,_r,Do,ie),C=Vt(J*jn[0],jn[1],0),Q=F.clone().sub(bt.clone().add(Ut).multiplyScalar(.5));Q.length()<.02&&Q.copy(ie),Q.normalize().negate(),ht(re.ua[it],Nn(vi,J),en(C,Ee),bt,en(Vt().subVectors(F,bt),Q));let pt=Vt().subVectors(Ut,F).normalize();ht(re.fa[it],Nn(ii,J),en(C,Ee),F,en(pt,Q));let ut=Ut.clone().addScaledVector(pt,.065),Rt=i?Vt(J*.06,-.25,-1):Vt(J*(.15-.1*m),-.8+m*.5+.1*M,.52+m*.4-.35*M-(r.sg===J?.62*_:0));ht(re.pole[it],[0,0,0],wt,ut,new Le().setFromUnitVectors(gt,Rt.normalize().negate()))})}bone(t,e,n,i,r){let o=r.clone().multiply(n.clone().invert());this.m[t].compose(i,o,p1).multiply(new se().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let b=x=>new se().multiplyMatrices(r.matrixWorld,this.m[x]);this.rag=new hc(g1.map(([x,w])=>Vt(...w).applyMatrix4(b(x))),t,i??t.hard??6,n,this.scale,re.ski.map(b)),this.rise=0}let f=this.rag;f.step(e),r.quaternion.identity();let d=1/this.scale,v=f.p.map(b=>b.clone().sub(r.position).multiplyScalar(d)),p=Vt().subVectors(v[1],v[0]).normalize(),g=f.front(9,10),y=f.front(3,4),M=p.clone().negate();this.bone(re.pelvis,[0,.95,0],Zi,v[0],en(M,g)),this.bone(re.chest,[0,1.42,0],Zi,v[1],en(M,y));let _=Vt().subVectors(v[1],v[2]).normalize().lerp(M,.35),S=Vt(0,.078,0).applyQuaternion(en(M,y)).add(v[1]);this.bone(re.head,[0,1.52,0],Zi,S,en(_,y)),this.eye.copy(v[2]),[-1,1].forEach((b,x)=>{let w=Vt().subVectors(v[11+x],v[9+x]),E=Vt().subVectors(v[13+x],v[11+x]),A=g.clone().addScaledVector(p,.4),U=E.clone().normalize(),N=g.clone().addScaledVector(U,-g.dot(U));N.lengthSq()<.02&&N.copy(p),N.normalize(),this.bone(re.th[x],[b*Ds,.93,0],en(Vt(b*.003,-.41,0),Vt(0,0,-1)),v[9+x],en(w,A)),this.bone(re.sh[x],[b*.098,.52,0],en(Vt(b*.002,-.405,.03),Vt(0,0,-1)),v[11+x],en(E,N));let I=en(U.clone().addScaledVector(N,-.16),N),P=v[13+x].clone().sub(Vt(...Uo).applyQuaternion(I));this.bone(re.foot[x],[b*.1,0,0],Zi,P,I);let O=Vt().subVectors(v[5+x],v[3+x]),H=Vt().subVectors(v[7+x],v[5+x]),G=Vt(b*jn[0],jn[1],0),T=v[3+x].clone().add(v[7+x]).multiplyScalar(.5).sub(v[5+x]);T.lengthSq()<.001&&T.copy(y),this.bone(re.ua[x],Nn(vi,b),en(G,Vt(0,0,-1)),v[3+x],en(O,T)),this.bone(re.fa[x],Nn(ii,b),en(G,Vt(0,0,-1)),v[5+x],en(H,T));let z=v[7+x].clone().addScaledVector(H.clone().normalize(),.065),D=f.tips[x].p.clone().sub(r.position).multiplyScalar(d).sub(z).normalize();this.bone(re.pole[x],[0,0,0],Zi,z,new Le().setFromUnitVectors(Vt(0,-1,0),D));let Z=f.skis[x];if(f.t<Z.at)this.bone(re.ski[x],[0,0,0],Zi,P,I);else{let j=Vt().subVectors(Z.p[0],Z.p[1]).normalize(),K=en(Z.up.clone().negate(),j),W=Z.p[1].clone().addScaledVector(j,.9*this.scale).sub(r.position).multiplyScalar(d);W.addScaledVector(Z.up,-.02);let Y=Vt().crossVectors(j,Z.up).normalize(),st=Vt().crossVectors(Y,j);K.setFromRotationMatrix(new se().makeBasis(Y,st,j.clone().negate())),this.bone(re.ski[x],[0,0,0],Zi,W,K)}}),r.updateMatrixWorld(!0),this.from=this.m.map(b=>new se().multiplyMatrices(r.matrixWorld,b)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=Vt(),c=Vt(),h=Vt(),u=new Le,m=new Le;this.m.forEach((f,d)=>{let v=m1[d],p=new se().multiplyMatrices(o,this.from[d]),g=Vt(...v).applyMatrix4(p),y=Vt(...v).applyMatrix4(f);p.decompose(l,u,h),f.decompose(c,m,h),this.bone(d,v,Zi,y.lerp(g,a),m.slerp(u,a))})}planted(){this.set.x=3;let t=(e,n,i,r,o,a)=>this.m[e].compose(Vt(n,i,r),new Le().setFromEuler(new sn(o,0,a)),Vt(1,1,1));t(re.ski[0],-.08,.7,.05,1.42,.02),t(re.ski[1],.09,.72,.02,1.44,-.03),t(re.pole[0],.42,.92,0,.05,.02),t(re.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new Te,i=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=Vt(),u=Vt(),m=Vt();for(let f=0;f<i.count;f++){u.set(0,0,0),m.set(0,0,0);for(let d=0;d<4;d++){let v=a[f*4+d];if(!v)continue;let p=this.m[o[f*4+d]];u.addScaledVector(h.fromBufferAttribute(i,f).applyMatrix4(p),v),m.addScaledVector(h.fromBufferAttribute(r,f).transformDirection(p),v)}l.set([u.x,u.y,u.z],f*3),m.normalize(),c.set([m.x,m.y,m.z],f*3)}if(n.setAttribute("position",new Je(l,3)),n.setAttribute("normal",new Je(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let f=[],d=t.index.array,v=t.attributes.aMat.array;for(let p=0;p<d.length;p+=3){let g=v[d[p]];g!==7&&g!==8&&!(g===9&&i.getY(d[p])<.2)&&f.push(d[p],d[p+1],d[p+2])}n.setIndex(f)}return n}},fc=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),o=a=>new xn(new Float32Array(i*a),a).setUsage(mi);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new Wi(r,new xe({glslVersion:Re,side:ge,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:yp("inst"),fragmentShader:_p("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=ds.map(a=>a.map(Eu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var kn=(s,t,e)=>Math.min(e,Math.max(t,s)),vc=s=>Math.atan2(Math.sin(s),Math.cos(s)),yc=1/60,_1=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],Cu=class{constructor(t,e,n=e%4){this.w=t,this.s=new gr(t),this.seed=e*7919+13,this.level=n,this.k=_1[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=gi(e),i=0,r=0,o=1e9,a=0,l=0;for(let c=0;c<n;c+=8,r++){let h=qe(e,c),u=this.w.base(...h),m=!1;this.w.eachTree(h[0],h[1],5,f=>{Math.hypot(this.w.tx[f]-h[0],this.w.tz[f]-h[1])<4.5&&(m=!0)}),m||i++,o-u<.35?l+=8:l=0,o=Math.min(o,u),a=Math.max(a,u-o,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=gi(n),this.run=t,this.at=e;let i=this.r(-4,4),r=qe(n,e),o=qe(n,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=i,this.park=null;let c=this.level&&this.w.parks.find(u=>u.run===t.name);if(c&&this.r()<.6){let u=c.lines.length;this.park={from:c.at,to:c.to+40,off:c.lines[Math.min(u-1,this.level-1)].off}}this.s.reset(r[0]-(o[1]-r[1])/a*i,r[1]+(o[0]-r[0])/a*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let h=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*h,this.s.vz=-Math.cos(l)*h,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),o=-Math.cos(n),a=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let u=t+r*h,m=e+o*h,f=!1;if(a.eachTree(u,m,1.7,d=>{Math.hypot(a.tx[d]-u,a.tz[d]-m)<1.9&&(f=!0)}),f||a.ropes&&a.ropes.cross(l,c,u,m)||a.liftHit&&a.liftHit(u,m,1.1)||a.slow&&a.slow.near(u,m)||a.postHit(u,m,.8))return h;l=u,c=m}return i+1}step(t){let e=this.s,n=yc,i=1e9,r=this.at;for(let H=this.at-6;H<this.at+24;H+=6){let G=qe(this.line,kn(H,0,this.L)),T=Math.hypot(G[0]-e.x,G[1]-e.z);T<i&&(i=T,r=kn(H,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,c=qe(this.line,Math.min(this.L,r+9+l*1.2)),h=qe(this.line,Math.min(this.L,r+14+l*1.2)),u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,m=c[0]-(h[1]-c[1])/u*a,f=c[1]+(h[0]-c[0])/u*a,d=Math.atan2(m-e.x,-(f-e.z)),v=this.w.slope(e.x,e.z,6),p=Math.hypot(...v);this.ph+=l/this.turn*Math.PI*n*(1+.25*Math.min(1,p));let g=this.max*(p>.5?.8:1),y=kn((l-g)/(this.max*.35),-1,1),M=kn((o?.16:this.swing)*(1+.55*y)*kn(.35+p*2.2,.3,1.15),.12,1.25)*kn(l/4,0,1),_=Math.sin(this.ph),S=d+(_+.16*Math.sin(this.ph*3))*M,b=kn(6+l*1.7,8,32),x=this.clear(e.x,e.z,S,b);if(x<=b){let H=S,G=x-0;for(let T of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let z=this.clear(e.x,e.z,S+T,b),D=z-Math.abs(T)*2.5-Math.abs(vc(S+T-d))*2;D>G&&(G=D,H=S+T,x=z)}S=H}let w=Math.sin(e.yaw),E=-Math.cos(e.yaw),A=0;for(let H of t){if(H===e)continue;let G=H.x-e.x,T=H.z-e.z,z=Math.hypot(G,T),D=G*w+T*E,Z=-G*E+T*w,j=5+l*.8;z<j&&D>0&&(S-=Math.sign(Z||1)*(1-z/j)*.9*kn(1.6-Math.abs(Z)/3,0,1),Math.abs(Z)<1.6&&z<3+l*.4&&(A=1))}this.next-=n,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let U=this.stop>0||!!A&&l>2;this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?S=this.out??=e.clearWay():this.out=void 0;let N=vc(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let I=U&&l<1.2||e.air&&e.airT>.3?0:kn(vc(S-e.yaw)*1.5-N*.16,-1,1);this.steer+=kn(I-this.steer,-this.k.hands*n,this.k.hands*n);let P=x<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:U||P||l>g*1.4&&!this.k.wedge,tuck:!U&&l<2.4};let O=this.k.wedge?kn(.55+(l-this.max)*.4,.35,1)*kn((l-1.6)/1.6,0,1):0;if(e.wedge+=(O-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let H=Math.exp(-n*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=H,e.vy*=H,e.vz*=H}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(H=>H.type==="crash").length}},M1=new se,bp=new k,wp=new k,Fo=new k,Oo=new k,_c=class{constructor(t,e,n,i,r){this.w=t,this.group=new Xe,this.list=[],this.acc=0;for(let m=0;m<r;m++){let f=new Cu(t,m+1,[1,2,3,0,2,1,3][m%7]),d=new yi(e,n,{outfit:ds[(m+1)%ds.length],low:!0,scale:.9+m*13%9*.018});d.up=new k(0,1,0),d.root.visible=!1,this.group.add(d.root),i.add(d.shadow),this.list.push({r:f,h:d,p:{}})}let[,o,a]=pc(),l=(m,f,d,v=!0)=>{let p=new yi(e,n,{});return p.pose.time=2,p.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:f},{},1,m),p.bake(d,v)},c=(m,f)=>{let d=new fc(e,n,m,f);return this.group.add(d.mesh),d},h=l(!0,!1,a),u=l(!1,!1,a);this.sit=[c(l(!0,!1,o),8),c(h,90)],this.stand=[c(l(!1,!1,o),6),c(u,60)],this.dim=[c(h,24),c(u,24)],this.work=c(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(m=>m.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(m=>m.begin()),add:(m,f,d)=>{d<60&&this.dim[0].add(m,f),(d<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(m,f)},end:()=>[...this.sit,this.dim[0]].forEach(m=>m.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[i.r(0,r.length)|0],l=a.line[i.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(a)||(a.L||=gi(a.line))<120)continue;let h=i.r(0,a.L-60),u=a.line;this.w.base(...u[0])<this.w.base(...u.at(-1))&&(u=[...u].reverse());let m=qe(u,h),f=Math.hypot(m[0]-e.x,m[1]-e.z);if(!(f<22||f>330)&&(Oo.set(m[0],this.w.base(...m)+1,m[1]),!(!this.first&&f<130&&n.containsPoint(Oo))&&!(this.w.nearestLodge&&this.w.nearestLodge(...m))&&!this.list.some(d=>d!==t&&d.r.live&&Math.hypot(d.r.s.x-m[0],d.r.s.z-m[1])<14))){i.start(a,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),...this.friends||[],e];for(;this.acc>=yc;){this.acc-=yc;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(i);let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l);if(c<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-o.vx,e.vz-o.vz),u=c?a/c:1,m=c?l/c:0;e.x+=u*(.76-c),e.z+=m*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),o.crash("",h),o.vx-=u*2,o.vz-=m*2)}}}}update(t,e,n,i,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,i),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/yc,c=o.p,h=o.h,u=c.x+(a.x-c.x)*l,m=c.y+(a.y-c.y)*l,f=c.z+(a.z-c.z)*l,d=c.yaw+vc(a.yaw-c.yaw)*l,v=Math.hypot(u-n.x,m-n.y,f-n.z);Oo.set(u,m+.9,f);let p=i.intersectsSphere(new qn(Oo.clone(),2));if(h.root.visible=p||v<40,!h.root.visible){h.sync();continue}if(wp.set(...a.air?[0,1,0]:a.n),h.up.lerp(wp,1-Math.exp(-t*(a.air?2:12))).normalize(),Fo.set(Math.sin(d),0,-Math.cos(d)),Fo.addScaledVector(h.up,-Fo.dot(h.up)).normalize(),bp.crossVectors(Fo,h.up),h.root.quaternion.setFromRotationMatrix(M1.makeBasis(bp,h.up,Oo.copy(Fo).negate())),h.root.position.set(u,m+.02,f),(v<260||a.down>0)&&(h.update(a,o.r.inp,t),h.tumble(a,t,this.w)),r&&v<70&&!a.air){let g=a.speed,y=(a.down>0?g*.35:(a.slip*1.5+a.carve*3*kn((g-5)/9,0,1))*kn(g/6,0,1))*t*22,M=Math.cos(d),_=Math.sin(d),S=a.slip>.8?Math.sign(a.vx*M+a.vz*_):-Math.sign(a.edge);for(let b=0;b<y+Math.random()-.5;b++){let x=(Math.random()-.7)*1.4;r.add(u+M*S*.2+_*x,m+.05,f+_*S*.2-M*x,a.vx*.45+M*S*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+_*S*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=pc()[v<9?0:v<55?1:2],h.mesh.visible=p,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new se,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,c],h)=>{if(h%10===3)return;let u=Math.hypot(o-e.x,a-e.z);u>260||(i.makeRotationY(l).setPosition(o,n.y(o,a)+.02,a),u<60&&this.dim[1].add(i,h*5+1),(u<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],c=l[0]-o.dz*4.45,h=l[1]+o.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new se().makeRotationY(o.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(o=>o.end()),this.work.end()}};var Ji=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],S1=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],Mc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",xc[0],mc[1],gc[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},Ru=[["Jacket",0,Ji],["Second colour",1,Ji],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,Ji],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,Ji],["Goggles",5,xc],["Neck warmer",4,Ji],["Gloves",10,Ji],["Boots",9,Ji],["Skis",8,Ji],["Skin",6,mc],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,gc],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function Sr(s){let t={...Mc,c:[...Mc.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of Ru)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function Tp(s=Math.random){let t={...Mc,c:[...Mc.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of Ru)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function Ap(s,t,e){s.replaceChildren();let n=[];for(let[r,o,a]of Ru){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),a.forEach((u,m)=>{let f=document.createElement("button"),d=Array.isArray(u)?u[1]:u;f.type="button",Array.isArray(u)?f.textContent=u[0]:(f.className="sw",f.style.background=u,f.setAttribute("aria-label",`${r}: ${a===Ji?S1[m]:"choice "+(m+1)}`)),f.onclick=()=>{typeof o=="string"?t[o]=d:t.c[o]=d,i(),e(t)},n.push(()=>f.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===d))),h.append(f)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var zo=On.lodges,si=2.4,Qn=2.6,Iu=.4,Pu=class{constructor(t,e){this.w=t,this.real=e.name,this.name=zo[e.name];let n=e.p,i=0;for(let f=0;f<n.length;f++){let d=n[(f+1)%n.length];i+=n[f][0]*d[1]-d[0]*n[f][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,o=r.length,a=r.map(f=>f[0]),l=r.map(f=>f[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((f,d)=>f+d)/o,l.reduce((f,d)=>f+d)/o];let c=-1e9;for(let f=this.box[0]-1;f<=this.box[2]+1;f++)for(let d=this.box[1]-1;d<=this.box[3]+1;d++)Ps(f,d,r)&&(c=Math.max(c,t.y(f,d)));for(let f of r)c=Math.max(c,t.y(...f));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((f,d)=>{let v=r[(d+1)%o],p=Math.hypot(v[0]-f[0],v[1]-f[1]),g=(v[0]-f[0])/p,y=(v[1]-f[1])/p;return{a:f,l:p,dx:g,dz:y,ox:y,oz:-g}});let h=null;for(let f of this.edges)if(!(f.l<4.5))for(let d of[.5,.3,.7]){let v=f.l*d;if(v<2||f.l-v<2)continue;let p=0;for(let g=1;g<9;g+=1){let y=this.fy-t.y(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g);p+=y<0?-y*9:y,(this.w.info.buildings.some(M=>M!==e&&Ps(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g,M.p))||Ps(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g,r))&&(p+=50)}(!h||p<h.bad)&&(h={e:f,u:v,bad:p})}let u=h.e,m=h.u;this.door={e:u,u:m,x:u.a[0]+u.dx*m,z:u.a[1]+u.dz*m},this.rampEnd=Qn;for(let f=Qn;f<26&&(this.rampEnd=f,!(this.fy-(f-Qn)*Iu<=t.y(this.door.x+u.ox*f,this.door.z+u.oz*f)+.02));f+=.25);this.solid=[],this.segs=[];for(let f of this.edges)f===u?this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*(m-si/2),f.a[1]+f.dz*(m-si/2)],[f.a[0]+f.dx*(m+si/2),f.a[1]+f.dz*(m+si/2),f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]):this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]);this.furnish()}in(t,e){return Ps(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<Qn?this.fy:this.fy-(i-Qn)*Iu}furnish(){let t=[...this.edges].sort((v,p)=>p.l-v.l),e=this.door.e,n=(v,p,g)=>[v.a[0]+v.dx*p-v.ox*g,v.a[1]+v.dz*p-v.oz*g],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],o=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let a=(v,p,g,y,M,_,S)=>{this.items.push({kind:v,x:p,z:g,ry:y,w:M,d:_,...S}),this.solid.push([p,g,Math.cos(y),-Math.sin(y),M/2,_/2])},l=n(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],i(r),2.6,1.1);let c=Math.min(6,o.l*(r===o?.38:.6)),h=n(o,o.l*(r===o?.72:.5),1.75);this.bar=[h[0],h[1]],a("bar",h[0],h[1],i(o),c,.75),this.seats=[];let u=i(t[0]),m=t[0].dx,f=t[0].dz,d=60;for(let v=-d;v<=d;v+=3.5)for(let p=-d;p<=d;p+=3.1){let g=this.c[0]+m*v-f*p,y=this.c[1]+f*v+m*p;if(!this.in(g,y))continue;let M=this.edges.every(b=>{let x=(g-b.a[0])*b.dx+(y-b.a[1])*b.dz,w=Math.abs((g-b.a[0])*b.ox+(y-b.a[1])*b.oz);return x<-1||x>b.l+1||w>1.7}),[_,S]=this.local(g,y);if(Math.abs(_)<2.2&&S>-4&&(M=!1),(Math.hypot(g-l[0],y-l[1])<2.9||Math.abs((g-h[0])*o.dx+(y-h[1])*o.dz)<c/2+1&&Math.abs((g-h[0])*o.ox+(y-h[1])*o.oz)<2.4)&&(M=!1),!(!M||this.items.length>44)){a("table",g,y,u,1.9,1.75);for(let b of[-1,1])for(let x of[-.45,.45])this.seats.push([g+m*x-f*b*.72,y+f*x+m*b*.72,Math.atan2(f*b,m*b)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,o,a,l]of this.segs){let c=a-r,h=l-o,u=Math.min(1,Math.max(0,((t-r)*c+(e-o)*h)/(c*c+h*h))),m=t-r-c*u,f=e-o-h*u,d=Math.hypot(m,f),v=n+.16;d<v&&d>1e-6&&(t+=m/d*(v-d),e+=f/d*(v-d))}for(let[r,o,a,l,c,h]of this.solid){let u=t-r,m=e-o,f=u*a+m*l,d=-u*l+m*a,v=c+n-Math.abs(f),p=h+n-Math.abs(d);if(v>0&&p>0)if(v<p){let g=Math.sign(f||1)*v;t+=a*g,e+=l*g}else{let g=Math.sign(d||1)*p;t-=l*g,e+=a*g}}}return[t,e]}},b1=(s,t)=>new Ct(s,t),w1={leg:.5,lean:0,edge:0,crouch:0,down:0},Sc=class{constructor(t,e,n){this.group=new Xe,this.list=t.info.buildings.filter(y=>zo[y.name]).map(y=>new Pu(t,y)),this.fireU={value:new k(0,-1e4,0)},this.casters=[];let i=Tn(e,n,{side:ge}),r=this.inner(e,n),o=[],a=[],l=[],c="#352a21",h="#7d7a74",u="#b08d66",m="#86694c",f="#f3f6fb",d="#26282b";for(let y of this.list){let M=ic[y.real]||mu,_=M.wall,S=M.trim,b=M.deck||"#8a6644",x=y.fy,w=x+y.H,E=(D,Z,j,K)=>Ot(D.a[0]+D.dx*Z+D.ox*j,K,D.a[1]+D.dz*Z+D.oz*j,0,Math.atan2(-D.dz,D.dx));for(let D of y.edges){let Z=[];D===y.door.e&&Z.push([y.door.u-si/2,y.door.u+si/2,0,2.5]);let j=Math.floor((D.l-1)/3.1);for(let Y=0;Y<j;Y++){let st=(Y+.5)*D.l/j;Z.some(gt=>st+1.3>gt[0]&&st-1.3<gt[1])||Z.push([st-1.05,st+1.05,.95,2.75])}Z.sort((Y,st)=>Y[0]-st[0]);let K=(Y,st,gt,ht)=>{if(st-Y<.01||ht-gt<.01)return;let wt=(Y+st)/2,jt=(gt+ht)/2;o.push([dt(st-Y,ht-gt,.14),_,E(D,wt,.08,jt)]),a.push([dt(st-Y,ht-gt,.12),u,E(D,wt,-.06,jt)])},W=0;for(let Y of Z){K(W,Y[0],x,w),K(Y[0],Y[1],x,x+Y[2]),K(Y[0],Y[1],x+Y[3],w),W=Y[1];let st=Y[1]-Y[0],gt=(Y[0]+Y[1])/2;if(Y[2]){l.push([new fi(st,Y[3]-Y[2]),"#ffffff",E(D,gt,.05,x+(Y[2]+Y[3])/2)]);for(let ht of[-1,0,1])o.push([dt(.09,Y[3]-Y[2],.26),S,E(D,gt+ht*st/2,.03,x+(Y[2]+Y[3])/2)]);for(let ht of[Y[2],Y[3]])o.push([dt(st+.2,.1,.34),S,E(D,gt,.05,x+ht)])}else for(let ht of[-1,1])o.push([dt(.18,2.6,.36),S,E(D,gt+ht*(st/2+.05),.02,x+1.25)]),o.push([dt(1.1,2.4,.07),M.doors||"#8b3a22",E(D,gt+ht*(st/2+.12),.72,x+1.2).multiply(Ot(0,0,0,0,ht*1.45))])}K(W,D.l,x,w),o.push([dt(D.l+.3,6,.3),h,E(D,D.l/2,.02,x-3)]),o.push([dt(D.l+.2,.3,.3),S,E(D,D.l/2,.1,w)]);for(let Y=x+.95+.24;Y<w-.2;Y+=.24){let st=0;for(let gt of[...Z,[D.l,D.l,0,9]])!(Y>x+gt[2]&&Y<x+gt[3])&&gt[0]<D.l||(gt[0]-st>.05&&o.push([dt(gt[0]-st,.025,.05),S,E(D,(st+gt[0])/2,.16,Y)]),st=gt[1])}{let Y=D===y.door.e?[[0,y.door.u-si/2-.2],[y.door.u+si/2+.2,D.l]]:[[0,D.l]];for(let[st,gt]of Y)if(M.skirt){o.push([dt(gt-st,.92,.1),M.skirt,E(D,(st+gt)/2,.17,x+.46)]);for(let ht=st+.1;ht<gt;ht+=.2)o.push([dt(.06,.92,.05),"#7f807c",E(D,ht,.24,x+.46)])}if(M.stone&&D===y.door.e)for(let st of[-1,1])o.push([dt(1.3,2.9,.7),"#a58a68",E(D,y.door.u+st*(si/2+.85),.3,x+1.45)],...[0,1,2,3,4,5,6].map(gt=>[dt(.34+gt*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][gt%3],E(D,y.door.u+st*(si/2+.5+gt*5%4*.22),.68,x+.3+gt*.37)]));M.stone&&D===y.door.e&&o.push([dt(si+3.6,.22,1.9),S,E(D,y.door.u,.8,x+3)],[dt(si+3.4,.16,1.8),f,E(D,y.door.u,.8,x+3.2)])}if(y.roofY-w>.5&&(o.push([dt(D.l+.1,y.roofY-w,.2),_,E(D,D.l/2,.05,(y.roofY+w)/2)]),y.roofY-w>2.4))for(let Y=2;Y<D.l-1;Y+=3.1)o.push([dt(1.7,1.3,.1),"#2c3f54",E(D,Y,.13,w+1.6)]);for(let Y=.3;Y<D.l;Y+=1.6)o.push([dt(.18,.2,1),S,E(D,Y,.5,y.roofY-.12)])}let A=Dn.triangulateShape(y.pts.map(D=>b1(D[0],D[1])),[]),U=(D,Z,j,K,W)=>{let Y=[],st=[];for(let ht of A)for(let wt of ht){let jt=y.pts[wt],xt=Math.hypot(jt[0]-y.c[0],jt[1]-y.c[1]);Y.push(jt[0]+(jt[0]-y.c[0])/xt*Z,D,jt[1]+(jt[1]-y.c[1])/xt*Z),st.push(0,W,0)}let gt=new Te;gt.setAttribute("position",new Qt(Y,3)),gt.setAttribute("normal",new Qt(st,3)),j.push([gt,K])};U(x,0,a,m,1),U(w,0,a,"#94775a",-1);let N=sc(y.real,y.pts,y.roofY);if(o.push(...N.out),N.flat&&(U(y.roofY,1,o,c,-1),U(y.roofY+.55,1.05,o,f,1)),N.flat)for(let D=0;D<y.pts.length;D++){let Z=Y=>{let st=Math.hypot(Y[0]-y.c[0],Y[1]-y.c[1]);return[Y[0]+(Y[0]-y.c[0])/st*1.02,Y[1]+(Y[1]-y.c[1])/st*1.02]},j=Z(y.pts[D]),K=Z(y.pts[(D+1)%y.pts.length]),W=Math.hypot(K[0]-j[0],K[1]-j[1]);o.push([dt(W,.56,.1),f,Ot((j[0]+K[0])/2,y.roofY+.28,(j[1]+K[1])/2,0,Math.atan2(-(K[1]-j[1]),K[0]-j[0]))])}let I=[...y.edges].sort((D,Z)=>Z.l-D.l)[0],P=Math.atan2(-I.dz,I.dx);for(let D of y.items)D.kind==="table"&&a.push([Ae(.02,.02,.9,5),d,Ot(D.x,w-.45,D.z)],[Ae(.1,.24,.2,12),"#ffdf9e",Ot(D.x,w-.95,D.z)]);let O=y.door,H=O.e,G=y.rampEnd-Qn,T=(D,Z,j,K,W,Y=0)=>o.push([K,W,E(H,O.u+D,Z,j).multiply(Ot(0,0,0,Y))]);T(0,Qn/2,x-.1,dt(3.8,.2,Qn),b);for(let D of[-1.7,1.7])T(D,Qn-.15,x-1.6,dt(.2,3.1,.2),c);let z=Math.max(1,Math.round(G/.38));for(let D=0;D<z;D++)T(0,Qn+(D+.5)*G/z,x-(D+.5)*G/z*Iu-.1,dt(3.4,.2,G/z+.03),b);for(let D of[-1.85,1.85]){T(D,Qn/2,x+1,dt(.09,.09,Qn),S);for(let Z=.2;Z<=Qn;Z+=1.1)T(D,Z,x+.5,dt(.09,1,.09),S)}T(3.4,1.1,y.w.y(O.x+H.dx*3.4+H.ox*1.1,O.z+H.dz*3.4+H.oz*1.1)+1,dt(2.2,.1,.1),c);for(let D=0;D<7;D++)T(2.5+D*.3,1.2,y.w.y(O.x+H.dx*3.4+H.ox*1.1,O.z+H.dz*3.4+H.oz*1.1)+.85,dt(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][D],-.12);for(let D of y.items){let Z=Ot(D.x,x,D.z,0,D.ry),j=(K,W,...Y)=>a.push([K,W,Z.clone().multiply(Ot(...Y))]);if(D.kind==="table"){j(dt(1.9,.07,.82),"#b98550",0,.76,0);for(let K of[-.75,.75])j(dt(.1,.74,.6),c,K,.37,0);for(let K of[-.72,.72]){j(dt(1.8,.06,.32),"#a87342",0,.46,K);for(let W of[-.7,.7])j(dt(.08,.44,.26),c,W,.22,K)}j(Ae(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),j(Ae(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(D.kind==="fire"){j(dt(2.6,1.6,.35),h,0,.8,-1*-.45);for(let W of[-1.02,1.02])j(dt(.56,1.35,.95),h,W,.67,0);j(dt(2.7,.5,1.05),"#837e76",0,1.55,0),j(dt(2.9,.12,1.2),c,0,1.86,0),j(dt(1.9,y.H-1.9,.8),h,0,1.9+(y.H-1.9)/2,0),j(dt(1.5,.1,.9),"#23201e",0,.05,0);for(let W of[-.2,0,.2])j(Ae(.075,.075,.95,8),"#2d1c12",W*.4,.18+Math.abs(W)*.3,W,0,0,Math.PI/2+W);j(dt(3,.02,2),"#7c2620",0,.015,-2)}if(D.kind==="bar"){j(dt(D.w,1.02,.6),"#5c3a22",0,.51,0),j(dt(D.w+.2,.07,.8),"#c08c55",0,1.06,0),j(dt(D.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),j(dt(D.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let K=-D.w*.4;K<D.w*.4;K+=.32)j(Ae(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(K*7))%4],K,1.87,1.55),j(Ae(.06,.05,.11,10),"#f4f1ea",K,2.25,1.55);j(dt(.5,.42,.4),"#b9bec2",D.w*.28,1.3,.1);for(let K of[-.3,-.1,.1])j(Ae(.05,.042,.1,10),"#e9e4d8",K,1.15,-.12);for(let K=-D.w*.4;K<=D.w*.4;K+=.8)j(Ae(.17,.17,.06,12),c,K,.74,-.85),j(Ae(.03,.03,.72,6),d,K,.37,-.85)}}this.sign(y,e),this.flame(y,e)}let v=new ce(Ge(o),i),p=new ce(Ge(a),r);v.frustumCulled=p.frustumCulled=!1,this.group.add(v,p),this.casters.push(v,p);let g=new ce(Ge(l),new xe({glslVersion:Re,side:ge,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));g.frustumCulled=!1,g.renderOrder=3,this.group.add(g),this.people=[0,1,2,3,4,5].map(y=>{let M=new yi(e,n,{outfit:ds[(y*3+2)%ds.length],tone:(y*.31+.1)%1,hair:y%2,low:!0});return M.gear(!1),M.indoor(1),M.root.visible=!1,this.group.add(M.root),M}),this.at=null}inner(t,e){return new xe({glslVersion:Re,side:ge,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye}${Li} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new Ms(n);r.anisotropy=8;let o=t.door.e,a=new ce(new fi(4.2,.66),new xe({glslVersion:Re,side:ge,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Ye} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new ce(new fi(1.15,.95),new xe({glslVersion:Re,side:ge,transparent:!0,depthWrite:!1,blending:go,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(w1,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let o=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!o,o&&(i.root.position.set(o[0],n.fy,o[1]),i.root.rotation.y=o[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},bc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let o=r.floor(t,e);return r.in(t,e)||o>i?o:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?dp:up);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,o=t.z-Math.cos(this.yaw)*this.v*n,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,d=>{let v=r-this.w.tx[d],p=o-this.w.tz[d],g=Math.hypot(v,p),y=.65;g<y&&g&&(r+=v/g*(y-g),o+=p/g*(y-g))});for(let d of this.w.info.buildings)!zo[d.name]&&Ps(r,o,d.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(ke-12,Math.max(12,r)),t.z=Math.min(ke-12,Math.max(12,o));let u=this.ground(t.x,t.z);this.y+=(u-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(u-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let m=this.ph;this.ph+=wu(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(m*2)&&t.walkAmt>.3,t.under||=(d,v)=>this.ground(d,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let f=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(f-(t.walkAmt||0))*Math.min(1,n*10)}};var wc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new Te;n.setAttribute("position",this.pa=new Je(this.p,3)),n.setAttribute("aL",this.la=new Je(this.l,2)),this.mesh=new Jr(n,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${Ye} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:n,v:i,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},Tc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),o=[];for(let l=0;l<n*2;l++){let c=l*4;o.push(c,c+1,c+2,c+2,c+1,c+3)}let a=this.g=new Te;a.setAttribute("position",this.pa=new Je(i,3).setUsage(mi)),a.setAttribute("aA",this.aa=new Je(r,2).setUsage(mi)),a.setIndex(o),this.mesh=new ce(a,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,side:ge,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ye} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,o,a,l){let c=[e-r*a,n,i-o*a,e+r*a,n,i+o*a],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let u=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],u*12),this.A.set([0,h.str,1,h.str,0,l,1,l],u*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},Ac=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;let u=e.createGain();return u.gain.value=0,c.connect(h).connect(u).connect(this.out),c.start(0,Math.random()*3),{l:h,g:u}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e,n=0){if(!this.c)return;let i=t.speed,r=e?0:1,o=t.air?0:1;this.set(this.wind,Math.min(.6,r*((i/34)**1.7*.55+.015)+n*.3),220+r*i*26+n*260),this.set(this.glide,r*o*Math.min(.13,i*.006)*Math.min(1.6,t.load),700+i*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+i*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,n.currentTime),o.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var Vn=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],T1={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Ep=[.94,.34],Ec=[28,17,28],Bo=class{constructor(t="Sunny"){this.i=Math.max(0,Vn.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=Vn[this.i].slice(2),this.clock=0,this.news=null}get name(){return Vn[this.i][0]}go(t){let e=this.name;this.i=t%Vn.length,this.t=0,this.name!==e&&(this.news=T1[this.name]||null)}skip(){let t=this.i;do t=(t+1)%Vn.length;while(!["Sunny","Snow","Blizzard"].includes(Vn[t][0])||Vn[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}at(t,e){for(t%=Vn.length,e=Math.max(0,e)%3e3;e>Vn[t][1];)e-=Vn[t][1],t=(t+1)%Vn.length;t!==this.i&&this.go(t),this.t=e}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>Vn[this.i][1]&&this.go(this.i+1);let n=Vn[this.i].slice(2),i=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(n[o]-this.now[o])*i;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Bo.CYCLE=Vn;var Cc=class{constructor(t,e){let n=new pi,i=new Float32Array(e*4),r=7;for(let o=0;o<i.length;o++)i[o]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new Qt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new xn(i,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new k},uVel:{value:new k},uRes:{value:new Ct(1,1)}},this.last=new k(1e9,0,0),this.cv=new k,this.wind=new k,this.mesh=new ce(n,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,side:ge,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${Ec.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${Ye} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,i,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!i,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(Ep[0]*l,-1.5-l*.1,Ep[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%Ec[0],c.y%Ec[1],c.z%Ec[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},Cp=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var Rp=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],Ip=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,Pp=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]],br=["Follow me!","Wait for me!","Race you to the bottom!","Let\u2019s take the lift","Lodge break?","Nice one!","Are you okay?","Yes!","No, thanks","That was awesome!","Which way?","Let\u2019s hit a jump","Let\u2019s ski moguls","I\u2019m stuck!","Ha ha ha!","Good run!"];var ko=Rp.filter(s=>Cs==="abasin"?s[0]!=="copper":!Ip.test(JSON.stringify(s))).map(s=>s[0]==="copper"?["any",...s.slice(1)]:s),Lu=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=ko.map((l,c)=>c).filter(l=>t.includes(ko[l][0]));if(!e.length)return null;let n=t.find(l=>["crash","air","fast"].includes(l)),i=e.filter(l=>!n||ko[l][0]===n),r=i.filter(l=>!this.said.includes(l));r.length&&(i=r);let o=i.flatMap(l=>ko[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),ko[a]}answer(t){return t[this.rnd()*t.length|0]}},Lp=s=>2.6+s.length*.06,Rc=class{constructor(t,e,n,i){this.root=t,this.panel=e,this.button=n,this.touch=i,this.mouth=new Lu,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new k,n.onclick=()=>this.key()}bubble(t,e,n,i){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(n?" me":i?" pal":""),i){let l=document.createElement("b");l.textContent=i,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:Lp(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",Pp.map(([e,n])=>[e,this.mouth.answer(n)]),t)}show(t,e,n){this.open={replies:e,who:n,t:14};let i=this.panel;i.replaceChildren();let r=document.createElement("p");r.textContent=t,i.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let c=document.createElement("i");c.textContent=a+1,l.append(c)}l.append(o),l.onclick=()=>this.choose(a),i.append(l)}),i.hidden=!1,n.hold&&n.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[n,i]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,n),!0):(this.bubble(this.me,n,!0),this.next={who:e.who,text:i,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,n){this.event&&(this.event.t-=t)<-4&&(this.event=null);let i=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||i&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=i?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...n,...r.tags,...i?[i]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:Lp(o[1])+5},i&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,n,i){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),c=l.distanceTo(e.position);l.project(e);let h=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&c<60;if(o.el.style.opacity=h?Math.min(1,o.t*3):0,!h)return!0;let u=o.w||=o.el.offsetWidth,m=o.h||=o.el.offsetHeight,f=Math.max(.72,Math.min(1,14/c)),d=Math.min(n-u*f/2-8,Math.max(u*f/2+8,(l.x*.5+.5)*n)),v=Math.min(i-60,Math.max(m*f+58,(-l.y*.5+.5)*i));for(let p of r)Math.abs(p[0]-d)<(p[2]+u*f)/2&&Math.abs(p[1]-v)<(p[3]+m*f)/2+6&&(v=p[1]-p[3]/2-m*f/2-12);return r.push([d,v,u*f,m*f]),o.el.style.transform=`translate(${d|0}px,${v|0}px) translate(-50%,-100%) scale(${f.toFixed(2)})`,!0})}};var Vo=(s,t,e)=>Math.min(e,Math.max(t,s)),Du=s=>Math.atan2(Math.sin(s),Math.cos(s)),A1=.2,Gn={air:1,down:2,onFoot:4,skating:8,tuck:16,brake:32,grab:64,ride:128,away:256},Uu=["x","y","z","yaw","vx","vy","vz","leg","lean","edge","crouch","slip","carve","flip","walk","walkV","walkAmt","hard"],Nu=s=>Math.round((s||0)*1e3)/1e3;function E1(s,t,e,n,i){let r=0;for(let o of["air","onFoot","skating"])s[o]&&(r|=Gn[o]);for(let o of["tuck","brake","grab"])t[o]&&(r|=Gn[o]);return s.down>0&&(r|=Gn.down),n&&(r|=Gn.ride),i&&(r|=Gn.away),[r,Nu(e%9e4),n?n.lift*8+n.k:0,n?Nu(n.s):0,...Uu.map(o=>Nu(o==="walk"?(s.walk||0)%1:o==="yaw"?Du(s.yaw):o==="flip"?Du(s.flip||0):s[o]))]}var Fu=class{constructor(){this.q=[],this.off=null,this.s={n:[0,1,0],wedge:0},this.inp={}}add(t,e){if(!Array.isArray(t)||t.length!==4+Uu.length||!t.every(Number.isFinite))return!1;let n=e-t[1];(this.off===null||Math.abs(n-this.off)>5)&&(this.off=this.use=n,this.q=[]),this.off=n<this.off?n:this.off+(n-this.off)*.02;let i=this.q.at(-1);return i&&t[1]<=i[1]?!1:(this.q.push(t),this.q.length>40&&this.q.shift(),this.heard=e,!0)}at(t){let e=this.q;if(!e.length)return null;let n=Vo(t-(this.saw??t),0,.1)*.08;this.saw=t,this.use+=Vo(this.off-this.use,-n,n);let i=t-this.use-A1;for(;e.length>2&&e[1][1]<=i;)e.shift();let r=e[0],o=e.length>1?e[1]:r,a=this.s,l=o[1]-r[1],c=Math.hypot(o[4]-r[4],o[6]-r[6])>6+45*l,h=o===r?0:c?i>=o[1]?1:0:Vo((i-r[1])/l,0,1),u=h<1?r:o,m=u[0];Uu.forEach((d,v)=>{let p=r[4+v],g=o[4+v];a[d]=d==="yaw"||d==="flip"?p+Du(g-p)*h:d==="walk"?p+(((g-p)%1+1.5)%1-.5)*h:p+(g-p)*h});let f=Vo(i-o[1],0,.35);f&&h===(o===r?0:1)&&!(m&Gn.ride)&&(a.x+=a.vx*f,a.y+=a.vy*f,a.z+=a.vz*f),a.air=!!(m&Gn.air),a.onFoot=!!(m&Gn.onFoot),a.skating=!!(m&Gn.skating),a.down=m&Gn.down?1:0;for(let d of["tuck","brake","grab"])this.inp[d]=!!(m&Gn[d]);return a.speed=t-this.heard>1.5?0:Math.hypot(a.vx,a.vy,a.vz),a.brakeSide=Math.sign(a.edge)||1,this.ride=m&Gn.ride?{lift:u[2]>>3,k:u[2]&7,s:r[2]===o[2]&&r[0]&o[0]&Gn.ride?r[3]+(o[3]-r[3])*h:u[3]}:null,this.away=!!(m&Gn.away)||t-this.heard>4,a}},Ou=class{constructor(t,e,n){Object.assign(this,{url:t,getPass:e,on:n,ws:null,code:null,tries:0})}async open(t){let e=this.turn={};clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null);let n=null;try{n=await this.getPass()}catch{}if(this.turn!==e)return;if(n&&n.noTime)return this.code=null,this.on.stop("No play time left today");let i;try{i=this.ws=new WebSocket(this.url+"/"+(n&&n.pass?"?pass="+encodeURIComponent(n.pass):""))}catch{return this.lost()}let r=setTimeout(()=>i.close(),15e3);i.onopen=()=>{clearTimeout(r),this.say(t())},i.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a.type==="party"&&(this.code=a.code,this.tries=0),a.type==="no"&&(this.code=null,this.close()),a.type==="timeup"&&(this.up=!0),this.on.message(a)},i.onclose=o=>{if(clearTimeout(r),clearInterval(this.fresh),this.ws===i){if(this.ws=null,o.code===4003||this.up)return this.code=null,this.up=!1,this.on.stop("Play time is up for now");this.lost(t)}},n&&n.pass&&(this.fresh=setInterval(async()=>{let o=await this.getPass();o&&o.pass&&this.say({type:"renew",pass:o.pass})},6e5))}lost(t){if(this.code&&this.tries<6){this.on.wait();let e=this.turn;setTimeout(()=>{this.turn===e&&this.code&&this.open(this.again)},800*2**this.tries++)}else this.code=null,this.on.stop(this.tries?"The connection was lost":"Could not connect. Try again in a moment")}say(t){this.ws&&this.ws.readyState===1&&this.ws.bufferedAmount<65536&&this.ws.send(JSON.stringify(t))}close(){this.turn={},this.code=null,clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null)}},nn=(s,t,e)=>{let n=document.createElement(s);return t!==void 0&&(n.textContent=t),e&&(n.className=e),n},Ic=class{constructor(t){this.g=t,this.pals=new Map,this.busy="",this.sent=0,this.said=0,this.now=()=>performance.now()/1e3;let e=this.link=new Ou(t.url,t.getPass,{message:n=>this.hear(n),stop:n=>{this.end(),this.busy=n,t.toast(n),this.show()},wait:()=>{this.busy="Lost the connection. Trying again\u2026",this.show()}});e.again=()=>({type:"join",code:e.code,look:t.look()}),this.up=new k,this.fw=new k,this.rt=new k,this.m=new se,this.v=new k,this.q=new Le,this.show()}get on(){return!!this.link.code}start(){this.link.code=null,this.link.tries=0,this.busy="Starting a party\u2026",this.show(),this.link.open(()=>({type:"make",m:this.g.mountain,look:this.g.look(),wx:this.g.sky.i}))}join(t){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)return this.busy="A code has five letters",this.show();this.link.code=null,this.link.tries=0,this.busy="Joining\u2026",this.show(),this.link.open(()=>({type:"join",code:t,look:this.g.look()}))}leave(){this.link.say({type:"leave"}),this.link.close(),this.end(),this.busy="",this.show()}end(){for(let t of[...this.pals.keys()])this.drop(t);this.wx=null,this.g.lifts.held=null,this.follow=!1}hear(t){let e=this.g;if(t.type==="party"){if(t.m!==e.mountain){let n=t.code;return this.link.close(),e.change(t.m,n)}for(let n of[...this.pals.keys()])this.drop(n);t.who.forEach(n=>this.add(n)),this.wx={i:t.wx.i,at:this.now()-t.wx.t},this.busy="",this.sent=0,this.was||(this.follow=t.who.length>0),this.was=t.code,e.begin(),this.show()}else if(t.type==="no")this.busy=t.why==="full"?"That party is full (8 skiers)":"No party has that code. Check the letters",this.was=null,this.show();else if(t.type==="in")this.drop(t.id),this.add(t),e.toast(t.name+" is here","They joined your party"),this.show();else if(t.type==="wx")this.wx={i:t.i,at:this.now()-t.t};else{let n=this.pals.get(t.id);if(!n)return;t.type==="s"?n.track.add(t.d,this.now()):t.type==="say"&&br[t.i]?e.talk.bubble(n.who,br[t.i],!1,n.name):t.type==="look"?n.h.look(Sr(t.look)):t.type==="out"&&(this.drop(t.id),e.toast(n.name+" left",""),this.show())}}add(t){let e=this.g,n=e.make(Sr(t.look)),i={id:t.id,name:String(t.name).slice(0,20),h:n,track:new Fu,tag:nn("div","","tag"),up:new k(0,1,0)};n.root.visible=!1,e.scene.add(n.root),e.casters.add(n.shadow),e.tags.append(i.tag),i.who={id:"p"+t.id,at:()=>i.here&&this.pals.has(i.id)?[n.root.position.x,n.root.position.y+(i.track.ride?1.7:2.05),n.root.position.z]:null},this.pals.set(t.id,i)}drop(t){let e=this.pals.get(t);e&&(this.g.scene.remove(e.h.root),this.g.casters.remove(e.h.shadow),e.h.mat.dispose(),e.h.dmat.dispose(),e.tag.remove(),this.pals.delete(t))}say(t){!this.on||!br[t]||this.now()-this.said<.7||(this.said=this.now(),this.link.say({type:"say",i:t}),this.g.talk.bubble(this.g.talk.me,br[t],!0))}sky(t){this.on&&(this.wx={i:t,at:this.now()},this.link.say({type:"wx",i:t}))}send(t,e,n,i){if(!this.on)return;let r=this.now(),o=i||!n&&t.speed<.05&&!(t.walkAmt>.02)&&!(t.down>0);r-this.sent<(o?.5:n?.2:1/13)||(this.sent=r,this.link.say({type:"s",d:E1(t,e,r,n,i)}))}step(t,e,n,i,r){let o=this.g,a=this.now(),l=new Set,c=[];this.wx&&o.sky.at(this.wx.i,a-this.wx.at);for(let h of this.pals.values()){let u=h.track.at(a),m=h.h,f=m.root;if(h.here=!!u,f.visible=!!u,!u){m.sync(),h.tag.style.opacity=0;continue}let d=h.track.ride,v=d&&o.lifts.lifts[d.lift];if(d&&!v)continue;if(v){let E=v.total/v.n;if(h.L!==v||Math.abs(o.lifts.chairU(v,h.i)-d.s)>E*.8){let I=1e9;for(let P=0;P<v.n;P++){let O=Math.abs(o.lifts.chairU(v,P)-d.s);O<I&&(I=O,h.i=P)}h.L=v}h.k=Math.min(d.k,v.seats-1),l.add(o.lifts.lifts.indexOf(v)+":"+h.i+":"+h.k);let A=o.lifts.chairU(v,h.i),U=o.lifts.at(v,A,1),N=o.lifts.seat(v,h.i,h.k);u.x=U[0]-v.dz*N,u.z=U[2]+v.dx*N,u.y=U[1]-mr-.02+(1-m.scale)*.43,u.yaw=Math.atan2(v.dx,-v.dz),u.n=[0,1,0],u.lean=u.edge=u.flip=0,u.leg=.9}else h.L=null,!u.air&&!u.onFoot?o.world.normal(u.x,u.z,.5,u.n):u.n=[0,1,0];this.up.set(...u.n),h.up.lerp(this.up,1-Math.exp(-t*(u.air?2:12))).normalize();let p=this.fw.set(Math.sin(u.yaw),0,-Math.cos(u.yaw));p.addScaledVector(h.up,-p.dot(h.up)).normalize(),this.rt.crossVectors(p,h.up),f.quaternion.setFromRotationMatrix(this.m.makeBasis(this.rt,h.up,this.v.copy(p).negate())),f.position.set(u.x,u.y+(u.onFoot?0:.02),u.z),u.flip&&!v&&(this.q.setFromAxisAngle(this.v.set(1,0,0),-u.flip),f.quaternion.multiply(this.q),f.position.addScaledVector(h.up,.85).sub(this.v.set(0,.85,0).applyQuaternion(f.quaternion))),m.gear(!u.onFoot),m.update(u,h.track.inp,t,!!v),m.tumble(u,t,o.world,Math.max(4,u.hard||6)),m.sync();let g=Math.hypot(u.x-r.x,u.z-r.z);h.d=g,m.shadow.visible=g<75,!v&&!h.track.away&&c.push(u);let y=this.v.set(u.x,u.y+2.25,u.z).project(e),M=y.z>1,_=M||Math.abs(y.x)>.94,S=_?(M?-y.x:y.x)>0?n-14:14:(y.x*.5+.5)*n,b=_?i*.42+[...this.pals.keys()].indexOf(h.id)*26:Vo((-y.y*.5+.5)*i,92,i-130),x=o.talk.b.some(E=>E.who===h.who),w=(_&&S<n/2?"\u2039 ":"")+h.name+(h.track.away?" (away)":g>25?" "+(g<1e3?Math.round(g/5)*5+" m":(g/1e3).toFixed(1)+" km"):"")+(_&&S>n/2?" \u203A":"");h.text!==w&&(h.tag.textContent=h.text=w),h.tag.style.opacity=x&&!_?0:1,h.tag.style.transform=`translate(${S|0}px,${b|0}px) translate(${_?S>n/2?"-100%":"0":"-50%"},-100%)`}if(o.lifts.held=l.size?l:null,this.spots=c,this.follow){let h=[...this.pals.values()].find(u=>u.here&&!u.track.away);h&&(this.follow=!1,o.goTo(h))}(this.tick=(this.tick||0)-t)<0&&(this.tick=.7,this.far())}seatBy(t){for(let e of this.pals.values())if(e.here&&e.L===t&&this.g.lifts.chairU(t,e.i)<70){let n=this.free(e);if(n>=0)return{i:e.i,k:n,s:e.track.ride.s}}return null}free(t){let e=this.g.lifts.lifts.indexOf(t.L),n=t.L.seats,i=this.g.lifts.held;for(let r of[t.k+1,t.k-1,t.k+2,t.k-2,t.k+3,t.k-3])if(r>=0&&r<n&&!(i&&i.has(e+":"+t.i+":"+r)))return r;return-1}far(){for(let t of this.pals.values())t.row&&(t.row.textContent=t.here?t.track.away?"Away":t.track.ride?"On the lift":t.track.s.onFoot?"On foot":t.d<25?"Right here":t.d<1e3?Math.round(t.d/10)*10+" m away":(t.d/1e3).toFixed(1)+" km away":"Getting ready")}toggle(t=this.g.panel.hidden){this.g.panel.hidden=!t,t&&this.show()}show(){let t=this.g.panel,e=t.querySelector("input"),n=e?e.value:"",i=[],r=nn("button","\u2715","shut");if(r.setAttribute("aria-label","Close"),r.onclick=()=>this.toggle(!1),this.on){let o=nn("div",void 0,"pals"),a=nn("div",void 0,"says"),l=nn("button","Leave the party","bye");for(let c of this.pals.values()){let h=nn("div"),u=nn("div"),m=nn("button","Go there");u.append(nn("b",c.name),c.row=nn("small")),m.onclick=()=>{c.here&&this.g.goTo(c)},h.append(u,m),o.append(h)}br.forEach((c,h)=>{let u=nn("button");!this.g.touch&&h<9&&u.append(nn("i",h+1)),u.append(c),u.onclick=()=>{this.say(h),this.g.touch&&this.toggle(!1)},a.append(u)}),l.onclick=()=>{this.was=null,this.leave()},i.push(nn("h2","Your party"),nn("div",this.link.code,"code"),nn("p",this.pals.size?"Friends join with this code.":"Tell your friends this code. They press Ski with friends and type it."),o,a,l)}else{let o=nn("button","Start a party","big"),a=nn("div",void 0,"type"),l=nn("input"),c=nn("button","Join");l.maxLength=7,l.placeholder="Code",l.autocomplete="off",l.spellcheck=!1,l.setAttribute("aria-label","Party code"),l.value=n,l.oninput=()=>{l.value=l.value.toUpperCase()},a.append(l,c);let h=()=>{l.blur(),this.was=null,this.join(l.value)};c.onclick=h,l.onkeydown=u=>{u.key==="Enter"&&h()},o.onclick=()=>{this.was=null,this.start()},i.push(nn("h2","Ski together"),nn("p","Start a party and tell your friends the code. Or type the code a friend gave you."),o,a)}this.busy&&i.splice(1,0,nn("p",this.busy,"note")),t.replaceChildren(r,...i),this.far()}};var C1={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function Np(s){let t={zones:[],signs:[]};for(let e of s.info.runs){let n=C1[e.name];if(!n)continue;let i=e.line;if(i.length<2)continue;s.base(...i[0])<s.base(...i.at(-1))&&(i=[...i].reverse());let r=gi(i),o=n[0]*r,a=n[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:i,a:o,b:a});let l=(u,m,f)=>{let d=qe(i,u),v=qe(i,Math.min(r,u+8)),p=Math.hypot(v[0]-d[0],v[1]-d[1])||1,g=(v[0]-d[0])/p,y=(v[1]-d[1])/p;for(let M of[f,f+2.5,f-2.5,f+5]){let _=d[0]-y*M*m,S=d[1]+g*M*m,b=!1;if(s.eachTree(_,S,3,x=>{Math.hypot(s.tx[x]-_,s.tz[x]-S)<2.4&&(b=!0)}),(s.info.lifts.some(x=>[x.line[0],x.line.at(-1)].some(w=>Math.hypot(w[0]-_,w[1]-S)<14))||Math.hypot(...s.slope(_,S,3))>.7||t.signs.some(x=>Math.hypot(x.x-_,x.z-S)<14)||s.nearestLodge&&s.nearestLodge(_,S))&&(b=!0),!b){t.signs.push({x:_,z:S,dx:g,dz:y});return}}},c=Math.min(o+14,a-10);l(c,-1,4.6),l(c+9,1,4.6);let h=-1;for(let u=c+150;u<a-40;u+=150)l(u,h=-h,6.5)}return t.in=(e,n)=>{for(let i of t.zones)for(let r=i.a;r<=i.b;r+=10){let o=qe(i.l,r);if(Math.hypot(o[0]-e,o[1]-n)<16)return i}return null},t.near=(e,n)=>{for(let i of t.signs)if((i.x-e)**2+(i.z-n)**2<4.4)return!0;return!1},t.hit=(e,n,i,r)=>t.signs.find(o=>{let a=(h,u)=>(h-o.x)*o.dx+(u-o.z)*o.dz,l=a(e,n),c=a(i,r);return l*c<=0&&l!==c&&Math.abs(-(i-o.x)*o.dz+(r-o.z)*o.dx)<Pc/2})||null,t}var Pc=2.7;function Dp(s,t,e){let n=new Xe,i=[],r=[];for(let a of s.slow.signs){let l=s.y(a.x,a.z),c=Math.atan2(-a.dx,-a.dz);for(let h of[-1,1]){let u=a.x-a.dz*h*Pc/2,m=a.z+a.dx*h*Pc/2,f=s.y(u,m);i.push([Ae(.022,.028,2.7,7),"#c9a767",Ot(u,f+.85,m)],[Ae(.045,.045,.3,8),"#e4561b",Ot(u,l+2.18,m)])}for(let h of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(c+h)*.03,l+1.42,a.z+Math.cos(c+h)*.03,c+h,Pc])}if(!i.length)return n;let o=new ce(Ge(i),Tn(t,e));return o.frustumCulled=!1,n.add(o,Is(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),n.solid=[o],n}var St=s=>document.getElementById(s),Lc=3.28084,Up=2.23694,Go=(s,t,e)=>Math.min(e,Math.max(t,s)),fs=new URLSearchParams(location.search),Ui=matchMedia("(pointer: coarse)").matches,R1=fs.get("q")==="low",Ki=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,$i={points:0,speed:0,air:0,runs:0},_i=Sr(null),Ho=()=>{},Fp=()=>{Ki&&Promise.resolve(Ki.save({best:$i,look:_i})).catch(()=>{})};Ki&&Ki.load().then(s=>{s&&s.best&&($i={...$i,...s.best}),s&&s.look&&(Object.assign(_i,Sr(s.look)),Ho())}).catch(()=>{});St("blurb").textContent=On.blurb;St("area").textContent=On.name;St("mtns").replaceChildren(...Object.entries(ec).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===Cs),e.onclick=()=>{if(s===Cs)return;let n=new URL(location.href);n.searchParams.set("m",s),location.replace(n)},e}));async function I1(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=fs.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!Ui&&!R1&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Sp(e);let i=new jl({canvas:St("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=_s,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await Yf(L=>{St("bar").style.width=L*85+"%"});await new Promise(L=>setTimeout(L,30));let o=new Cn(62,1,.12,26e3),a=new ns,l=new ns,c=n?2048:1024,h=42,u=new gn(c,c,{depthTexture:new di(c,c,Jn),colorBuffer:!0}),m=new ls(-h,h,h,-h,1,260),f=new se;m.layers.set(1),u.depthTexture.minFilter=u.depthTexture.magFilter=ze;let d=new k(...r.info.sun).normalize(),v={uSun:{value:d},uEye:{value:new k},uTime:{value:0},tShadow:{value:u.depthTexture},uShadowM:{value:f},uShadowOn:{value:1},uWx:{value:new Ve}},p=new lc(i,r,v,n,e),g=p.uniforms.tLight;St("bar").style.width="92%",await new Promise(L=>setTimeout(L,30));let y=new cc(r,v,g,n),M=new ac(r,v,g),_=new yi(v,g,{look:_i,low:e}),S=new Sc(r,v,g),b=new bc(r,S),x=new yi(v,g,{look:_i,low:!0}),w=new _c(r,v,g,l,e?3:n?28:13),E=new wc(v),A=new Tc(v,g),U=new Ac,N=new Bo(fs.get("weather")||"Sunny"),I=new Cc(v,e?700:n?9e3:3500),P=!1;r.ropes=cp(r),r.slow=Np(r),r.liftHit=(L,B)=>M.hit(L,B),M.riders=w.riders,w.first=!0;let O=hp(r,v,g),H=Dp(r,v,g);x.planted(),Ho=()=>{_.look(_i),x.look(_i),x.planted()},e&&(v.uShadowOn.value=0,y.near=y.u.uNear.value=14,y.reach=520),a.add(O,H,w.group,op(v),p.far,p.mesh,A.mesh,Kf(r,v,g,zo),Qf(r,v,g),S.group,x.root,M.group,y.group,_.root,E.mesh,I.mesh),l.add(y.caster,_.shadow),y.caster.layers.set(1),S.casters.forEach(L=>L.layers.enable(1)),x.root.visible=!1;for(let L of[...M.solid,...O.solid,...w.solid,...H.solid||[]])L.layers.enable(1);a.traverse(L=>L.layers.enable(0)),w.shades.forEach(L=>L.layers.set(1));let G=new xe({glslVersion:Re,side:ge,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new gr(r),z={},D=new Set,Z={x:0,on:!1},j={},K="menu",W=0,Y=null,st=null,gt=!1,ht=0,wt=new k,jt=new k(0,0,-1),xt=!0,Wt=0,te=null,J=!1;T.easy=!0;let it=()=>{z.x=T.x,z.y=T.y,z.z=T.z,z.yaw=T.yaw};function ct(L,B,$,rt){T.reset(L,B,$),it(),xt=!0,Y=null,T.onFoot&&ve(),A.lift(),st={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:rt},K="ski",It(!1),St("card").hidden=!0}function Et(L){let B=L.line;r.base(...B[0])<r.base(...B.at(-1))&&(B=[...B].reverse());let $=B[0],rt=B[1];for(let Mt of B)if(Math.hypot(Mt[0]-$[0],Mt[1]-$[1])>14){rt=Mt;break}ct($[0],$[1],Math.atan2(rt[0]-$[0],-(rt[1]-$[1])),L.name)}function _t(L){ct(L.start[0],L.start[1],Math.atan2(L.dir[0],-L.dir[1]),L.name)}function Zt(L){let B=L.door.e,$=L.rampEnd+3.5;ct(L.door.x+B.ox*$,L.door.z+B.oz*$,Math.atan2(-B.ox,B.oz),null),st=null,ue()}function Xt(L){let B=L.line.at(-1),$=null;for(let rt of r.info.runs)if(rt.d==="easy"||rt.d==="intermediate"){let Mt=gi(rt.line);for(let Gt=0;Gt<Mt;Gt+=5){let Dt=qe(rt.line,Gt),yt=Math.hypot(Dt[0]-B[0],Dt[1]-B[1]);if(yt>260||$&&yt>$.d||yt<14)continue;let Yt=r.slope(Dt[0],Dt[1],9),Lt=Math.hypot(...Yt);Lt>.17&&Lt<.5&&($={d:yt,c:Dt,g:Yt})}}$||($={c:[B[0]+L.dx*9-L.dz*6,B[1]+L.dz*9+L.dx*6]},$.g=r.slope($.c[0],$.c[1],14)),ct($.c[0],$.c[1],Math.atan2(-$.g[0],$.g[1]),null)}let fe=0;function ue(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,b.start(T),_.gear(!1);let L=Math.cos(T.yaw),B=Math.sin(T.yaw);x.root.visible=!0,x.root.position.set(T.x+L*.9,T.y,T.z+B*.9),x.root.rotation.y=-T.yaw,A.lift(),xt=!0}function ve(){T.onFoot=!1,T.walkAmt=0,_.gear(!0),x.root.visible=!1,xt=!0}function X(){if(K!=="ski"||Y)return;if(!T.onFoot)return ue();let L=S.near(T.x,T.z,1);if(L&&(L.in(T.x,T.z)||L.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return Ut("Skis go on outside","Walk back out to the snow");let B=T.yaw,$=T.x,rt=T.z;ve(),T.reset($,rt,B),it()}let He=()=>{if(!T.onFoot)return null;let L=S.near(T.x,T.z,1);return L&&L.in(T.x,T.z)&&Math.hypot(L.bar[0]-T.x,L.bar[1]-T.z)<3.8?L:null},pe=()=>{let L=(...Gt)=>Gt.some(Dt=>D.has(Dt))?1:0,B=L("ArrowLeft","KeyA"),$=L("ArrowRight","KeyD"),rt=L("ArrowUp","KeyW")||j.tuck,Mt=L("ArrowDown","KeyS")||j.brake;return{steer:Go($-B+Z.x,-1,1),tuck:!!rt,brake:!!Mt&&!T.air,jump:!!(L("Space")||j.jump),grab:!!(L("ShiftLeft","ShiftRight","KeyG")||j.grab),walk:(rt?1:0)-(Mt?.7:0),flip:T.air?(rt?1:0)-(Mt?1:0):0}},Ee={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},bt=0,Ne=!1,Ut=(L,B="",$)=>{St("toast").innerHTML="";let rt=document.createElement("b"),Mt=document.createElement("span");rt.textContent=L,Mt.textContent=B,St("toast").append(rt,Mt),St("toast").className=$?"on bad":"on",bt=2.4};function ie(){for(let L of T.events){if(L.type==="crash"){Ut(L.why,"",!0),U.hit(.6,90),Wt=.18,st&&st.crashes++,dn.note("crash");for(let B=0;B<40;B++)F(2,.11)}if(L.type==="duck"){let B=r.ropes.inside(T.x,T.z);Ut(B?"Under the rope":"Outside the ski area",B?"":"No ski patrol out here. In real life, use a gate")}if(L.type==="pop"&&U.hit(.15,300),L.type==="land"){U.hit(Math.min(.8,.1+L.hit*.07)),Wt=Math.min(.3,L.hit*.03);for(let Mt=0;Mt<Math.min(60,L.hit*8);Mt++)F(1.4+L.hit*.2,.1);let B=[];L.switch&&B.push("switch"),L.spin>=180&&B.push(L.spin),L.flips&&B.push((L.flips>1?"double ":"")+(L.back?"backflip":"front flip")),L.grab>.25&&B.push("grab");let $=Math.round((L.air*100+L.spin*.9+L.flips*450+(L.grab>.25?80+L.grab*90:0))*(L.clean?1.25:1)*(L.switch?1.1:1)*(Ne?1.1:1)/10)*10,rt=B.join(" ").replace(/^./,Mt=>Mt.toUpperCase());st&&!st.done&&(st.points+=$,st.air=Math.max(st.air,L.air),$>st.trick&&(st.trick=$,st.bestTrick=rt||"Straight air")),$>=220&&dn.note("air"),(L.air>.55||B.length)&&Ut(rt||(L.dist*Lc|0)+" ft air",`${L.air.toFixed(1)} s \xB7 ${L.dist*Lc|0} ft \xB7 +${$}`)}}T.events.length=0}let F=(L,B)=>E.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*L*2,T.vy*.3+Math.random()*L*1.3,T.vz*.35+(Math.random()-.5)*L*2,B);function C(){st.done=!0,Ne=!1;let L=st.y0-T.y,B=st.top*Up;$i={points:Math.max($i.points,st.points),speed:Math.max($i.speed,B),air:Math.max($i.air,st.air),runs:$i.runs+1},Fp(),Ki&&st.points>0&&Promise.resolve(Ki.submitScore(st.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let $=[["Vertical",(L*Lc|0).toLocaleString()+" ft"],["Top speed",B.toFixed(0)+" mph"],["Longest air",st.air.toFixed(1)+" s"],["Best trick",st.bestTrick||"None yet"],["Falls",st.crashes],["Points",st.points.toLocaleString()],["Your best",$i.points.toLocaleString()]];St("rows").replaceChildren(...$.map(([rt,Mt])=>{let Gt=document.createElement("div"),Dt=document.createElement("span"),yt=document.createElement("b");return Dt.textContent=rt,yt.textContent=Mt,Gt.append(Dt,yt),Gt})),St("card").hidden=!1,setTimeout(()=>{St("card").hidden=!0},9e3)}let Q=0;function pt(L){if(bt>0&&(bt-=L)<=0&&(St("toast").className=""),(Q-=L)>0)return;Q=.1,St("mph").textContent=Math.round(T.speed*Up),St("alt").textContent=Math.round(T.y*Lc).toLocaleString()+" ft",St("pts").textContent=st?st.points.toLocaleString():0;let B=r.nearestRun(T.x,T.z),$=B?Ee[B.d]||Ee.intermediate:null;St("run").hidden=!B,B&&(St("rn").textContent=B.name||"Unnamed run",St("ri").textContent=$[0],St("ri").style.color=$[1]);let rt=St("feet");rt.hidden=!!Y||!T.onFoot&&T.speed>2.5||T.air,St("mine2").hidden=rt.hidden,St("pb").textContent=(Ui?"":"P  ")+"Party"+(Ke.on?" "+(Ke.pals.size+1):""),St("pb").classList.toggle("on",Ke.on),rt.textContent=(Ui?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),St("b-tuck").textContent=T.onFoot?"Walk":"Tuck",St("b-brake").textContent=T.onFoot?"Back":"Stop",St("b-jump").hidden=!!T.onFoot,St("b-grab").textContent=T.onFoot?"Run":"Grab";let Mt=S.near(T.x,T.z,14);Mt&&(St("run").hidden=!1,St("rn").textContent=Mt.name,St("ri").textContent="");let Gt=!Y&&!T.onFoot&&K==="ski"&&T.speed<9&&M.near(T.x,T.z,32);St("lift").hidden=!Gt&&!Y,Gt?St("lift").textContent=(Ui?"Tap to ride ":"E  Ride ")+Gt.name:Y&&(St("lift").textContent=(Ui?"Tap: skip to the top":"E  Skip to the top")+" of "+Y.L.name),He()&&!Ne&&(St("lift").hidden=!1,St("lift").textContent=(Ui?"Tap for":"E  Order")+" hot chocolate")}function ut(L,B,$=Ke.seatBy(L)){let rt=$?$.i:M.pickChair(L,B);L.rate=1;let Mt=$?$.k:L.seats/2|0;return $&&$.s!==void 0&&M.bring(L,$.i,$.s),{L,i:rt,k:Mt,s:M.chairU(L,rt)}}function Rt(){if(He()){Ne||(Ne=!0,Ut("Hot chocolate","Warm hands: 10% more points until you finish a run"),U.hit(.06,500));return}if(T.onFoot)return;if(Y)return Y.L.rate=1,Xt(Y.L);if(K!=="ski")return;let L=M.near(T.x,T.z,32);L&&T.speed<9&&(Y=ut(L,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,A.lift())}let ft=On.box,at=900,lt=at*(ft[3]-ft[1])/(ft[2]-ft[0])|0,Tt=L=>(ft[2]-L)/(ft[2]-ft[0])*at,Ht=L=>(ft[3]-L)/(ft[3]-ft[1])*lt;function V(){let L=St("mapc"),B=L.getContext("2d");if(!te){L.width=at,L.height=lt;let $=B.createImageData(at,lt),rt=$.data;for(let yt=0;yt<lt;yt++)for(let Yt=0;Yt<at;Yt++){let Lt=ft[2]-Yt/at*(ft[2]-ft[0]),_e=ft[3]-yt/lt*(ft[3]-ft[1]),Fe=((_e>>1)*Be+(Lt>>1))*4,mn=r.light,[zu,Bu]=r.slope(Lt,_e,4),Op=Go((-zu*d.x+d.y-Bu*d.z)/Math.hypot(zu,1,Bu),0,1),ku=mn[Fe+1]/255,Uc=118+92*Op+45*(mn[Fe+2]/255-.5),Zo=(yt*at+Yt)*4,Fc=mn[Fe+2]<165?.62:1,Oc=r.mask[Fe]/255;rt[Zo]=Uc*(.8+.14*ku)*Fc*(1-.4*Oc),rt[Zo+1]=Uc*(.88+.1*ku)*(Fc<1?.76:1)*(1-.42*Oc),rt[Zo+2]=Uc*1.05*(Fc<1?.7:1)*(1-.45*Oc),rt[Zo+3]=255}B.putImageData($,0,0);let Mt=yt=>{B.beginPath(),yt.forEach((Yt,Lt)=>B[Lt?"lineTo":"moveTo"](Tt(Yt[0]),Ht(Yt[1]))),B.stroke()};B.lineJoin=B.lineCap="round";let Gt={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};B.strokeStyle="rgba(255,214,40,.75)",B.lineWidth=17;for(let yt of r.slow.zones)Mt(Array.from({length:24},(Yt,Lt)=>qe(yt.l,yt.a+(yt.b-yt.a)*Lt/23)));for(let yt of r.info.runs)B.strokeStyle="rgba(255,255,255,.75)",B.lineWidth=4.5,Mt(yt.line),B.strokeStyle=Gt[yt.d],B.lineWidth=2.4,Mt(yt.line);for(let yt of M.lifts)B.strokeStyle="#fff",B.lineWidth=7,Mt(yt.line),B.strokeStyle="#e0471c",B.lineWidth=3.5,Mt(yt.line);let Dt=[];for(let yt of M.lifts){B.font="600 15px system-ui";let Yt=yt.line.at(-1),Lt=B.measureText(yt.name).width,_e=Tt(Yt[0]),Fe=Ht(Yt[1])-28;for(;Dt.some(mn=>Math.abs(mn[0]-_e)<(mn[2]+Lt)/2+13&&Math.abs(mn[1]-Fe)<22);)Fe-=4;Dt.push([_e,Fe,Lt]),B.fillStyle="#e0471c",B.fillRect(_e-Lt/2-6,Fe,Lt+12,21),B.fillStyle="#fff",B.fillText(yt.name,_e-Lt/2,Fe+16)}for(let yt of S.list){B.font="600 14px system-ui";let Yt=Tt(yt.c[0]),Lt=Ht(yt.c[1]),_e=B.measureText(yt.name).width;B.fillStyle="#5b3418",B.beginPath(),B.moveTo(Yt-11,Lt),B.lineTo(Yt,Lt-11),B.lineTo(Yt+11,Lt),B.lineTo(Yt+8,Lt),B.lineTo(Yt+8,Lt+9),B.lineTo(Yt-8,Lt+9),B.lineTo(Yt-8,Lt),B.fill(),B.fillRect(Yt+14,Lt-10,_e+10,20),B.fillStyle="#fff",B.fillText(yt.name,Yt+19,Lt+5)}for(let yt of r.parks){B.strokeStyle="#fff",B.lineWidth=15,Mt(yt.line),B.strokeStyle="#f08a00",B.lineWidth=11,Mt(yt.line),B.font="700 15px system-ui";let Yt=yt.line[yt.line.length>>1],Lt="\u25B2 "+yt.name,_e=B.measureText(Lt).width+14,Fe=Tt(Yt[0])+14,mn=Ht(Yt[1])-12;yt.tag=[Fe,mn,_e,24],B.fillStyle="#f08a00",B.fillRect(Fe,mn,_e,24),B.fillStyle="#14181d",B.fillText(Lt,Fe+7,mn+17)}te=B.getImageData(0,0,at,lt)}B.putImageData(te,0,0),nt&&!nt.lodge&&(B.strokeStyle="#ffcf33",B.lineWidth=7,B.beginPath(),(nt.run||nt.lift||nt.park).line.forEach(($,rt)=>B[rt?"lineTo":"moveTo"](Tt($[0]),Ht($[1]))),B.stroke());for(let $ of Ke.pals.values())if($.here){let rt=Tt($.track.s.x),Mt=Ht($.track.s.z);B.font="700 16px system-ui",B.fillStyle="#2fd07a",B.strokeStyle="#111",B.lineWidth=3,B.beginPath(),B.arc(rt,Mt,8,0,7),B.fill(),B.stroke(),B.strokeStyle="rgba(9,24,48,.85)",B.lineWidth=5,B.strokeText($.name,rt+13,Mt+5),B.fillStyle="#fff",B.fillText($.name,rt+13,Mt+5)}K==="ski"&&(B.fillStyle="#ffcf33",B.strokeStyle="#111",B.lineWidth=3,B.beginPath(),B.arc(Tt(T.x),Ht(T.z),8,0,7),B.fill(),B.stroke())}let nt=null,vt=L=>{let B=St("mapc").getBoundingClientRect(),$=ft[2]-(L.clientX-B.left)/B.width*(ft[2]-ft[0]),rt=ft[3]-(L.clientY-B.top)/B.height*(ft[3]-ft[1]);for(let Gt of r.parks){let Dt=Tt($),yt=Ht(rt),[Yt,Lt,_e,Fe]=Gt.tag;if(Dt>Yt-6&&Dt<Yt+_e+6&&yt>Lt-6&&yt<Lt+Fe+6||Gt.line.some(mn=>Math.hypot(mn[0]-$,mn[1]-rt)<14))return{park:Gt}}for(let Gt of S.list)if(Math.hypot(Gt.c[0]-$,Gt.c[1]-rt)<42)return{lodge:Gt};for(let Gt of M.lifts)if(Math.hypot(Gt.line.at(-1)[0]-$,Gt.line.at(-1)[1]+45-rt)<80)return{lift:Gt};let Mt=r.nearestRun($,rt,45);return Mt?{run:Mt}:null},At=()=>{St("pick").textContent=nt?nt.lodge?nt.lodge.name+": start at the front door":nt.park?`\u25B2  ${nt.park.name} terrain park: ${nt.park.lines.map(L=>L.size).join(", ")} jumps`:nt.lift?"Top of "+nt.lift.name:`${(Ee[nt.run.d]||[""])[0]}  ${nt.run.name||"Unnamed run"}${nt.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};St("mapc").addEventListener("pointermove",L=>{nt=vt(L),At(),V()}),St("mapc").addEventListener("click",L=>{nt=vt(L),nt&&(U.start(),nt.park?_t(nt.park):nt.lodge?Zt(nt.lodge):nt.lift?Xt(nt.lift):Et(nt.run))});function It(L){St("map").hidden=!L,gt=L&&K==="ski",L&&(nt=null,At(),V())}let zt=L=>{if(L==="KeyP"&&K==="ski")Ke.toggle();else if(L==="KeyM")It(St("map").hidden);else if(L==="Escape")dn.close(),Ke.toggle(!1),It(!1);else if(L==="KeyC")W=(W+1)%3,xt=!0;else if(L==="KeyE")Rt();else if(L==="KeyF")X();else if(L==="KeyB")Rr();else if(L==="KeyT"&&K==="ski"&&!gt)dn.key();else if(/^(Digit|Numpad)[1-9]$/.test(L))dn.open||St("party").hidden?dn.choose(+L.slice(-1)-1):Ke.say(+L.slice(-1)-1);else if(L==="KeyN")J=!J,U.mute(J);else if(L==="KeyR"&&K==="ski"&&!Y&&!T.onFoot){let B=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-B[0],B[1])),it(),A.lift()}};addEventListener("keydown",L=>{if(L.target instanceof HTMLInputElement){L.code==="Escape"&&(L.target.blur(),Ke.toggle(!1));return}if(K==="menu"&&!St("party").hidden){L.code==="Escape"&&Ke.toggle(!1);return}if(K!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(L.code)&&L.preventDefault(),L.repeat||K==="dress"){L.code==="Escape"&&Pe(!1);return}if(U.start(),D.add(L.code),K==="menu"&&(L.code==="Enter"||L.code==="Space"))return mt();zt(L.code)}),addEventListener("keyup",L=>D.delete(L.code));let ne=null;St("view").addEventListener("pointerdown",L=>{ne=[L.clientX,L.clientY],St("view").setPointerCapture(L.pointerId)}),St("view").addEventListener("pointermove",L=>{if(ne&&K==="dress"){ye+=(L.clientX-ne[0])*.009,ne=[L.clientX,L.clientY];return}!ne||!T.onFoot||(b.yaw-=(L.clientX-ne[0])*.005,b.pitch=Go(b.pitch+(L.clientY-ne[1])*.004,-1.1,1.1),ne=[L.clientX,L.clientY])}),addEventListener("pointerup",()=>{ne=null}),addEventListener("blur",()=>{D.clear();for(let L in j)j[L]=0;Z.x=0});let mt=()=>{U.start(),St("menu").hidden=!0,Xt(M.lifts.find(L=>L.name.startsWith(On.start))),St("hud").hidden=!1};St("park").onclick=()=>{U.start(),St("menu").hidden=!0,St("hud").hidden=!1,_t(r.parks[0])},St("go").onclick=mt,St("pickrun").onclick=()=>{U.start(),St("menu").hidden=!0,St("hud").hidden=!1,It(!0)},St("lift").onclick=Rt,St("feet").onclick=X,St("mb").onclick=()=>It(St("map").hidden),St("vb").onclick=()=>zt("KeyC"),St("wx").onclick=()=>Rr(),St("mapx").onclick=()=>{K==="menu"?mt():It(!1)},document.body.classList.toggle("touch",Ui),St("pad").addEventListener("pointerdown",L=>{St("pad").setPointerCapture(L.pointerId),Z.on=!0,me(L)});let me=L=>{if(!Z.on)return;let B=St("pad").getBoundingClientRect(),$=(L.clientX-B.left-B.width/2)/(B.width*.4);Z.x=Math.abs($)<.12?0:Go($,-1,1),St("nub").style.transform=`translate(${Z.x*B.width*.32}px,0)`};St("pad").addEventListener("pointermove",me);for(let L of["pointerup","pointercancel"])St("pad").addEventListener(L,()=>{Z.on=!1,Z.x=0,St("nub").style.transform=""});for(let L of["tuck","brake","jump","grab"]){let B=St("b-"+L);B.addEventListener("pointerdown",$=>{$.preventDefault(),B.setPointerCapture($.pointerId),j[L]=1,U.start()});for(let $ of["pointerup","pointercancel"])B.addEventListener($,()=>{j[L]=0})}let qt=e?.34:Math.min(devicePixelRatio,n?2:1.5),Ft=()=>{i.setPixelRatio(qt),i.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,E.mesh.material.uniforms.uPx.value=innerHeight*qt*.8};addEventListener("resize",Ft),Ft();let oe=new k,Ie=new k,_n=new k,wr=new se,ps=new Le,De=new k,Tr=new k(0,1,0),ti=new k,ri=new Xi,Ar=new se;function Wo(L,B,$){let rt=z.x+(T.x-z.x)*L,Mt=z.y+(T.y-z.y)*L,Gt=z.z+(T.z-z.z)*L,Dt=T.yaw-z.yaw;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt));let yt=z.yaw+Dt*L,Yt=1-Math.exp(-B*(T.air?2:14));if(De.set(...T.air?[0,1,0]:T.n),Tr.lerp(De,xt?1:Yt).normalize(),oe.copy(Tr),Ie.set(Math.sin(yt),0,-Math.cos(yt)),T.air&&!T.down){let Lt=Math.hypot(T.vx,T.vz);Ie.y=Go(T.vy/Math.max(Lt,4),-.7,.4)*.55}if(Ie.addScaledVector(oe,-Ie.dot(oe)).normalize(),_n.crossVectors(Ie,oe),wr.makeBasis(_n,oe,De.copy(Ie).negate()),_.root.quaternion.setFromRotationMatrix(wr),_.root.position.set(rt,Mt+.02,Gt),T.flip){ps.setFromAxisAngle(De.set(1,0,0),-T.flip),_.root.quaternion.multiply(ps);let Lt=.85;_.root.position.addScaledVector(oe,Lt).sub(De.set(0,Lt,0).applyQuaternion(_.root.quaternion))}_.update(T,$,B,!!Y),_.tumble(T,B,r),_.sync()}function Xo(L){let B=Math.hypot(T.vx,T.vz),$=_.root.position,rt=W===2&&!(T.down>0)&&!(T.rise>0);if(xt?jt.copy(Ie):(De.set(T.vx,0,T.vz),B>1.5?De.normalize():De.set(Ie.x,0,Ie.z).normalize(),jt.lerp(De,1-Math.exp(-L*(1.6+B*.12)))),jt.y=0,jt.normalize(),T.onFoot){let yt=S.near($.x,$.z,1),Yt=yt&&(yt.in($.x,$.z)||Math.abs(yt.local($.x,$.z)[0])<2&&yt.local($.x,$.z)[1]<1.2&&yt.local($.x,$.z)[1]>-1),Lt=Math.cos(b.pitch);ti.set(Math.sin(T.yaw)*Lt,Math.sin(b.pitch),-Math.cos(T.yaw)*Lt),_.root.visible=!Yt,Yt?(o.position.set($.x,$.y+1.68+(Math.cos(b.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),$.z),ti.multiplyScalar(5).add(o.position)):(De.set($.x-Math.sin(T.yaw)*3.4,$.y+2.1,$.z+Math.cos(T.yaw)*3.4),De.y=Math.max(De.y,r.y(De.x,De.z)+.8),xt?wt.copy(De):wt.lerp(De,1-Math.exp(-L*9)),o.position.copy(wt),ti.multiplyScalar(4).add(De.set($.x,$.y+1.35,$.z))),o.up.set(0,1,0),o.lookAt(ti),o.fov+=((Yt?72:60)-o.fov)*(xt?1:Math.min(1,L*6)),_.firstPerson(!1),jt.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),xt=!1;return}let Mt=r.slope($.x,$.z,8),Gt=Mt[0]*jt.x+Mt[1]*jt.z;if(_.firstPerson(rt),rt){if(o.position.copy(_.eye).applyMatrix4(_.root.matrixWorld.compose(_.root.position,_.root.quaternion,De.set(1,1,1))).addScaledVector(Ie,.02),ti.copy(o.position).addScaledVector(T.flip?Ie:jt,10),ti.y+=Gt*8-1.2,o.up.copy(oe).lerp(De.set(0,1,0),.6).addScaledVector(_n,T.lean*.25),T.flip){o.quaternion.copy(_.root.quaternion);return}}else{let yt=(W?3.6:6.2)+B*.055,Yt=(W?1.75:2.5)+B*.012;De.copy($).addScaledVector(jt,-yt),De.y=$.y-Gt*yt*.75+Yt;let Lt=xt?1:1-Math.exp(-L*11);xt?wt.copy(De):(wt.x+=(De.x-wt.x)*Math.max(Lt,.35),wt.z+=(De.z-wt.z)*Math.max(Lt,.35),wt.y+=(De.y-wt.y)*Lt),wt.y=Math.max(wt.y,r.y(wt.x,wt.z)+1),o.position.copy(wt),ti.copy($).addScaledVector(jt,5+B*.2),ti.y+=1+Gt*(5+B*.2)*.8,o.up.set(0,1,0).addScaledVector(_n,T.lean*.07)}Wt>0&&(Wt-=L,o.position.y+=Math.sin(Wt*70)*Wt*.25),o.lookAt(ti);let Dt=(o.aspect<1?74:60)+Math.min(22,B*.55)+(rt?12:0);o.fov+=(Dt-o.fov)*(xt?1:Math.min(1,L*3)),xt=!1}function Us(L){if(T.air||Y||T.onFoot){A.lift();return}let B=[Math.cos(T.yaw),Math.sin(T.yaw)],$=Math.abs(T.edge),rt=T.speed;if(T.down>0){if(A.lift(),rt>2&&!T.air)for(let yt=0;yt<Math.min(9,rt*.7);yt++)F(rt*.17,.16);return}if(rt>.5)for(let yt of[0,1]){let Yt=yt?.15:-.15,Lt=T.x+B[0]*Yt,_e=T.z+B[1]*Yt;A.add(yt,Lt,r.y(Lt,_e)+.035,_e,B[0],B[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,$+T.slip*.3))}let Mt=(T.slip*1.7+T.carve*5*q(rt))*Math.min(1,rt/6)+Math.max(1-r.surface(T.x,T.z,2),N.fresh*.8)*rt*.05,Gt=Mt*L*26,Dt=T.slip>.8?Math.sign(T.vx*B[0]+T.vz*B[1]):-Math.sign(T.edge);for(let yt=0;yt<Gt+Math.random()-.5;yt++){let Yt=(Math.random()-.7)*1.5,Lt=Dt*.2;E.add(T.x+B[0]*Lt+B[1]*Yt,T.y+.05,T.z+B[1]*Lt-B[0]*Yt,T.vx*.45+B[0]*Dt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+Mt*.18),T.vz*.45+B[1]*Dt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let dn=new Rc(St("bubs"),St("say"),St("talk"),Ui),qo=new k;dn.me={id:"me",at:()=>_.root.visible&&W!==2?[_.root.position.x,_.root.position.y+2.05,_.root.position.z]:qo.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},dn.none=()=>Ut("Nobody close enough","Ski up to someone and try again"),dn.near=()=>Fi().find(L=>L.d<26);function Fi(){let L=[],B=_.root.position,$=(rt,Mt,Gt,Dt,yt,Yt,Lt,_e)=>{let Fe=Math.hypot(Mt-B.x,Gt-B.y-1.9,Dt-B.z);Fe<yt&&L.push({id:rt,d:Fe,tags:Yt,at:Lt,hold:_e})};if(Y){let{L:rt,i:Mt,k:Gt}=Y;for(let Dt=0;Dt<rt.seats;Dt++)if(Dt!==Gt&&M.taken(rt,Mt,Dt)){let yt=()=>{if(!Y||Y.L!==rt||Y.i!==Mt)return null;let Lt=M.at(rt,Y.s,1),_e=M.seat(rt,Mt,Dt);return[Lt[0]-rt.dz*_e,Lt[1]-mr+1.62,Lt[2]+rt.dx*_e]},Yt=yt();$("c"+Mt+Dt,...Yt,9,["lift","any"],yt)}return L}return P?(S.people.forEach((rt,Mt)=>{if(rt.root.visible){let Gt=rt.root.position;$("i"+Mt,Gt.x,Gt.y+1.5,Gt.z,16,["lodge","any"],()=>rt.root.visible&&P?[Gt.x,Gt.y+1.55,Gt.z]:null)}}),L.sort((rt,Mt)=>rt.d-Mt.d)):(w.list.forEach((rt,Mt)=>{let Gt=rt.r;if(!Gt.live||Gt.s.down>0)return;let Dt=Gt.falls,yt=()=>Gt.live?[rt.h.root.position.x,rt.h.root.position.y+2.05*(rt.h.scale||1),rt.h.root.position.z]:null,Yt=yt();$("s"+Mt,...Yt,28,["any","run",...Gt.level===0?["learner"]:Gt.level===3?["expert"]:[]],yt,()=>{T.speed<6&&(Gt.stop=Math.max(Gt.stop,9))})}),M.lines.forEach(([rt,Mt],Gt)=>{if(Gt%10===3||Math.hypot(rt-B.x,Mt-B.z)>16)return;let Dt=r.y(rt,Mt)+2.05;$("q"+Gt,rt,Dt,Mt,16,["lift","any"],()=>[rt,Dt,Mt])}),L.sort((rt,Mt)=>rt.d-Mt.d))}let Nc=/^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(fs.get("server")||"");function Yo(L){let B=L.track.s;if(It(!1),K!=="ski")return;if(L.L){let Mt=Ke.free(L);if(Mt<0)return Ut("Their chair is full","Meet them at the top");T.onFoot&&ve(),T.down=0,T.air=!1,T.vx=T.vy=T.vz=0,Y=ut(L.L,0,{i:L.i,k:Mt,s:L.track.ride.s}),A.lift(),xt=!0;return}let $=S.near(B.x,B.z,1);if($&&($.in(B.x,B.z)||$.floor(B.x,B.z)>r.y(B.x,B.z)+.1))return Zt($);let rt=null;for(let Mt of[2.4,3.6,5])for(let Gt of[Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI]){if(rt)break;let Dt=B.x+Math.sin(B.yaw+Gt)*Mt,yt=B.z-Math.cos(B.yaw+Gt)*Mt,Yt=!(r.ropes&&r.ropes.cross(B.x,B.z,Dt,yt))&&!M.hit(Dt,yt,.6)&&!S.near(Dt,yt,1);r.eachTree(Dt,yt,1.8,Lt=>{Math.hypot(r.tx[Lt]-Dt,r.tz[Lt]-yt)<1.7&&(Yt=!1)}),Yt&&(rt=[Dt,yt])}if(!rt)return Ut("No room there","Too many trees. Try again in a moment");ct(rt[0],rt[1],B.yaw,null),Ut("Here you are","Next to "+L.name)}let Ke=new Ic({url:Nc?fs.get("server"):"wss://above-treeline-server.fly.dev",getPass:async()=>Ki&&Ki.getPass?Ki.getPass("above-treeline"):null,mountain:Cs,look:()=>_i,sky:N,talk:dn,world:r,lifts:M,scene:a,casters:l,make:L=>new yi(v,g,{look:L,low:!0}),panel:St("party"),tags:St("bubs"),toast:Ut,touch:Ui,goTo:Yo,begin:()=>{K==="menu"&&mt()},change:(L,B)=>{let $=new URL(location.href);$.searchParams.set("m",L),$.searchParams.set("party",B),location.replace($)}});St("pb").onclick=()=>Ke.toggle(),St("friends").onclick=()=>{U.start(),Ke.toggle(!0)};let Er=0,Cr=0;function Dc(L){if(K!=="ski")return dn.clear();let B=N.now,$=[N.name==="Blizzard"?"blizzard":B[2]>.1?"snow":B[0]<.3?"sun":"any"];N.fresh>.55&&$[0]!=="blizzard"&&$.push("fresh"),dn.step(L,Fi(),$);let rt=!Y&&!T.onFoot&&r.slow.in(T.x,T.z);St("slow").hidden=!rt,Cr-=L,Er=rt&&T.speed>13.4?Er+L:0,Er>.8&&Cr<0&&(Cr=25,Ut("Slow zone","Keep it under 30 mph here"),dn.note("fast"))}let Rr=()=>{K==="ski"&&!gt&&(N.skip(),Ke.sky(N.i))};function R(L){N.step(L,K==="ski");{let B=S.near(o.position.x,o.position.z,1);P=!!(B&&T.onFoot&&K==="ski"&&B.in(o.position.x,o.position.z))}Cp(N,v.uWx.value,P),T.fresh=N.fresh,K==="menu"&&v.uWx.value.set(0,0,0,0),N.news&&K==="ski"&&bt<=0&&(Ut(...N.news),N.news=null),St("wx").textContent=(Ui?"":"B  ")+N.name}let q=L=>Math.min(1,Math.max(0,(L-5)/12));function ot(L){if(e)return;let B=De.set(L.x+jt.x*22,L.y,L.z+jt.z*22),$=2*h/c;m.position.copy(B).addScaledVector(d,130),m.up.set(0,1,0),m.lookAt(B),m.updateMatrixWorld();let rt=B.clone().applyMatrix4(m.matrixWorldInverse);m.position.addScaledVector(new k(1,0,0).applyQuaternion(m.quaternion),Math.round(rt.x/$)*$-rt.x).addScaledVector(new k(0,1,0).applyQuaternion(m.quaternion),Math.round(rt.y/$)*$-rt.y),m.updateMatrixWorld(),f.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);let Mt=p.mesh;i.setRenderTarget(u),i.clear(),i.render(l,m),a.overrideMaterial=G,i.render(a,m),a.overrideMaterial=null,i.setRenderTarget(null)}function tt(L){o.updateProjectionMatrix(),o.updateMatrixWorld(),v.uEye.value.copy(o.position),v.uTime.value+=L,I.update(L,N,o.position,P||K==="menu",innerWidth*qt,innerHeight*qt),ri.setFromProjectionMatrix(Ar.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),p.update(o.position,K==="menu"?o.position:_.root.position,ri),y.update(o.position);{let B=K==="menu"?o.position:T;K==="menu"&&(w.first=!0),w.update(L,B,o.position,ri,E),w.lines(M,o.position,r),S.live(L)}M.update(o.position,Y),ot(K==="menu"?o.position:_.root.position),i.clear(),i.render(a,o)}function et(L,B){if(T.riding=!!Y,M.step(L),w.step(L,T,$=>{T.crash("Ran into someone",$)}),Y){let $=Y,rt=$.L;if(rt.rate=B.tuck?4:1,$.s=M.chairU(rt,$.i),$.s>rt.len-3||$.s<0)return rt.rate=1,Xt(rt);let Mt=M.at(rt,$.s,1),Gt=M.seat(rt,$.i,$.k);T.x=Mt[0]-rt.dz*Gt,T.z=Mt[2]+rt.dx*Gt,T.y=Mt[1]-mr-.02+(1-_.scale)*.43,T.yaw=Math.atan2(rt.dx,-rt.dz),T.vx=rt.dx*rt.v,T.vz=rt.dz*rt.v,T.vy=0,T.speed=rt.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],it();return}if(T.onFoot){if(b.step(T,B,L),b.stepped){let $=S.near(T.x,T.z,1),rt=Math.abs(b.v);if($&&$.floor(T.x,T.z)>-1e8)U.hit(.05+rt*.01,110);else if(U.hit(.05+rt*.012,700),rt>2.4)for(let Mt=0;Mt<5;Mt++)F(.5,.05)}it();return}for(ht=Math.min(ht+L,.1);ht>=xr;)it(),T.step(B),ht-=xr,T.down<=0&&!T.air&&r.slow.hit(z.x,z.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=z.x,T.z=z.z,T.y=z.y,T.vx*=-.3,T.vz*=-.3)),ie(),st&&!st.done&&(st.t+=xr,T.air||(st.top=Math.max(st.top,T.speed)));st&&!st.done&&st.y0-T.y>60&&M.near(T.x,T.z,42)&&C()}let Nt=0,$t=performance.now(),Pt=0,Bt=0,ee=0,ae=L=>{let B=L*.015-.5,$=On.fly;o.position.set($.x-Math.sin(B)*$.dx,$.y,$.z-Math.cos(B)*$.dz),o.up.set(0,1,0),o.lookAt(...$.at),o.fov=52};function Se(L){Nt>90?setTimeout(()=>requestAnimationFrame(Se),Math.min(400,Nt)):requestAnimationFrame(Se);let B=(L-$t)/1e3;$t=L;let $=Math.min(.05,B);if(document.hidden||(B<.5&&!e&&K==="ski"&&!gt&&(B>1/42?(Pt++,Bt=0):(Pt=Math.max(0,Pt-1),Bt++),Pt>45&&qt>.6&&(qt=Math.max(.6,qt*.85),Pt=0,Ft(),qt<.75&&y.near>60&&(y.near=60,y.cx=1e9)),Bt>900&&qt<Math.min(devicePixelRatio,n?2:1.5)*.99&&(qt*=1.1,Bt=0,Ft())),Ke.send(T,pe(),Y&&{lift:M.lifts.indexOf(Y.L),k:Y.k,s:Y.s},gt||K!=="ski"),K==="menu"&&(ee=B>.3&&!document.hidden?ee+1:ee>2?ee:0),gt))return;let rt=performance.now();if(on($),e){let Mt=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,Mt)}Nt=performance.now()-rt}let Kt="menu",ye=.35,Ze={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function Pe(L){if(L){if(K==="dress"||Y||T.air||T.down>0||K==="ski"&&T.speed>2.5)return;It(!1),Kt=K,K==="menu"&&(St("menu").hidden=!0,Xt(M.lifts.find(B=>B.name.startsWith(On.start)))),K="dress",St("hud").hidden=!0,ye=.35,_.gear(!0),Ue()}else Fp(),Ke.link.say({type:"look",look:_i}),K=Kt,St("menu").hidden=Kt!=="menu",St("hud").hidden=Kt==="menu",Kt==="menu"&&(st=null),_.gear(!T.onFoot),xt=!0,D.clear();St("dress").hidden=!L}let Ue=Ap(St("rowsd"),_i,()=>Ho());St("mine").onclick=St("mine2").onclick=()=>Pe(!0),St("dok").onclick=()=>Pe(!1),St("drand").onclick=()=>{Object.assign(_i,Tp()),Ho(),Ue()};function fn(L){let B=r.slope(T.x,T.z,8),$=Math.atan2(-B[0],B[1]),rt=innerWidth<=innerHeight,Mt=rt?5.4:4.1,Gt=rt?0:.95,Dt=r.y(T.x,T.z);_.firstPerson(!1),_.root.visible=!0,_.root.position.set(T.x,Dt+.03,T.z),oe.set(...r.normal(T.x,T.z,.5,[0,1,0])),_.root.quaternion.setFromUnitVectors(De.set(0,1,0),oe).multiply(ps.setFromAxisAngle(De,-($+ye))),_.update(Ze,{},L),_.sync();let yt=Math.sin($),Yt=-Math.cos($),Lt=rt?.15:.88;o.position.set(T.x+yt*Mt,Math.max(Dt+1.35+B[0]*yt*Mt+B[1]*Yt*Mt*1,r.y(T.x+yt*Mt,T.z+Yt*Mt)+.7),T.z+Yt*Mt),o.up.set(0,1,0),o.lookAt(T.x+Yt*Gt,Dt+Lt,T.z-yt*Gt),o.fov=36}let Jt="";function on(L,B=pe(),$){if((e||ee>2)&&K==="menu"){let rt=innerWidth+"x"+innerHeight;if(Jt===rt)return;Jt=rt}else Jt="";if(K==="dress")fn(L);else if(K==="menu")_.root.visible=!1,ae(v.uTime.value);else{_.root.visible=!0,S.update(T.x,T.z),et(L,B),Wo(Y?1:ht/xr,L,B),Xo(L);{let rt=window.__ski.fixed;rt&&(o.position.set(rt[0],rt[1],rt[2]),o.up.set(0,1,0),o.lookAt(rt[3],rt[4],rt[5]),o.fov=50)}Us(L),pt(L)}Ke.step(L,o,innerWidth,innerHeight,T),w.friends=Ke.spots,Dc(L),E.update(L),R(L),U.update(T,K==="menu"||!!Y,K==="menu"?0:Math.min(1,N.now[3]/17)**2*(.6+.4*N.gust)*(P?.25:1)),$||(tt(L),K==="ski"&&dn.draw(L,o,innerWidth,innerHeight))}window.__ski={riding:()=>Y&&{lift:M.lifts.indexOf(Y.L),k:Y.k,s:Y.s},party:Ke,talk:dn,folk:Fi,sky:N,snowfall:I,spray:E,s:T,world:r,crowd:w,view:()=>W,tick:on,run:L=>{for(let B=0;B<L*60;B++)on(1/60,pe(),!0)},dropIn:ct,startRun:Et,toPark:_t,topOf:Xt,lifts:M,renderer:i,body:_,rideLift:(L,B)=>{let $=M.lifts.find(rt=>rt.name===L);Y=ut($,B),K="ski",xt=!0},toLodge:Zt,lodges:S,walker:b,skisOff:ue,skisOn:ve,dress:Pe,mine:_i,wear:()=>Ho(),soft:e,setView:L=>{W=L,xt=!0},cam:o,terrain:p,trees:y,toggleMap:It,hide:()=>{St("menu").hidden=!0,St("hud").hidden=!1}},St("bar").style.width="100%",St("load").hidden=!0,St("menu").hidden=!1,fs.has("still")?on(.016):requestAnimationFrame(Se),window.__ready=!0,/^[A-Z]{5}$/.test(fs.get("party")||"")&&Ke.join(fs.get("party"))}I1().catch(s=>{console.error(s),St("load").hidden=!1,St("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
