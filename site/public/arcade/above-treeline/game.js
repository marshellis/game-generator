(()=>{var ld=0,ph=1,cd=2;var oo=1,hd=2,tr=3,_i=0,fn=1,me=2,vs=0,er=1,ao=2,mh=3,gh=4,ud=5;var ys=100,dd=101,fd=102,pd=103,md=104,gd=200,xd=201,vd=202,yd=203,xh=204,vh=205,_d=206,Md=207,Sd=208,bd=209,wd=210,Td=211,Ad=212,Ed=213,Cd=214,_a=0,Ma=1,Sa=2,Xs=3,ba=4,wa=5,Ta=6,Aa=7,yh=0,Rd=1,Id=2,Mi=0,_h=1,Mh=2,Sh=3,bh=4,wh=5,Th=6,Ah=7;var Eh=300,ki=301,is=302,lo=303,co=304,Ea=1e3,zn=1001,Ca=1002,Oe=1003,nl=1004;var Ch=1005;var Qe=1006,Pd=1007;var Ln=1008;var tn=1009,Rh=1010,Ih=1011,nr=1012,il=1013,Hn=1014,An=1015,Wn=1016,sl=1017,rl=1018,_s=1020,Ph=35902,Lh=35899,Nh=1021,Dh=1022,sn=1023,xi=1026,Si=1027,ir=1028,ol=1029,ss=1030,al=1031;var ll=1033,ho=33776,uo=33777,fo=33778,po=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,mo=37490,vl=37491,yl=37808,_l=37809,Ml=37810,Sl=37811,bl=37812,wl=37813,Tl=37814,Al=37815,El=37816,Cl=37817,Rl=37818,Il=37819,Pl=37820,Ll=37821,Nl=36492,Dl=36494,Ul=36495,Fl=36283,Ol=36284,go=36285,Bl=36286;var Pr=2300,Ra=2301,va=2302,sh=2303,rh=2400,oh=2401,ah=2402;var Ld=3200;var Uh=0,Nd=1,Vi="",vn="srgb",ps="srgb-linear",Lr="linear",De="srgb";var ya=7680;var Dd=519,Ud=512,Fd=513,Od=514,Fh=515,Bd=516,zd=517,Oh=518,Bh=519,kd=35044,hi=35048;var Re="300 es",Kn=2e3,Nr=2001;function wp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Tp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tp.Float16Array=Float16Array);function Ap(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vd(){let s=Dr("canvas");return s.style.display="block",s}var Cu={},qs=null;function zh(...s){let t="THREE."+s.shift();qs?qs("log",t,...s):console.log(t,...s)}function Gd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ce(...s){s=Gd(s);let t="THREE."+s.shift();if(qs)qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ae(...s){s=Gd(s);let t="THREE."+s.shift();if(qs)qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function gi(...s){let t=s.join(" ");t in Cu||(Cu[t]=!0,ce(...s))}function Hd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wd={[_a]:_a,[Sa]:Ta,[ba]:ba,[Xs]:wa,[Ma]:Ma,[Ta]:Sa,[Aa]:Aa,[wa]:Xs},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,Ia=180/Math.PI;function sr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function Ep(s,t){return(s%t+t)%t}function Nc(s,t,e){return(1-e)*s+e*t}function zl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function kh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Rp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],g=r[o+0],d=r[o+1],u=r[o+2],v=r[o+3];if(f!==v||l!==g||c!==d||h!==u){let p=l*g+c*d+h*u+f*v;p<0&&(g=-g,d=-d,u=-u,v=-v,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,l=l*m+g*a,c=c*m+d*a,h=h*m+u*a,f=f*m+v*a}else{l=l*m+g*a,c=c*m+d*a,h=h*m+u*a,f=f*m+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],g=r[o+1],d=r[o+2],u=r[o+3];return t[e]=a*u+h*f+l*d-c*g,t[e+1]=l*u+h*g+c*f-a*d,t[e+2]=c*u+h*d+a*g-l*f,t[e+3]=h*u-a*f-l*g-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),g=l(n/2),d=l(i/2),u=l(r/2);switch(o){case"XYZ":this._x=g*h*f+c*d*u,this._y=c*d*f-g*h*u,this._z=c*h*u+g*d*f,this._w=c*h*f-g*d*u;break;case"YXZ":this._x=g*h*f+c*d*u,this._y=c*d*f-g*h*u,this._z=c*h*u-g*d*f,this._w=c*h*f+g*d*u;break;case"ZXY":this._x=g*h*f-c*d*u,this._y=c*d*f+g*h*u,this._z=c*h*u+g*d*f,this._w=c*h*f-g*d*u;break;case"ZYX":this._x=g*h*f-c*d*u,this._y=c*d*f+g*h*u,this._z=c*h*u-g*d*f,this._w=c*h*f+g*d*u;break;case"YZX":this._x=g*h*f+c*d*u,this._y=c*d*f+g*h*u,this._z=c*h*u-g*d*f,this._w=c*h*f-g*d*u;break;case"XZY":this._x=g*h*f-c*d*u,this._y=c*d*f-g*h*u,this._z=c*h*u+g*d*f,this._w=c*h*f+g*d*u;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],g=n+a+f;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new V,Ru=new Ue,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],g=n[2],d=n[5],u=n[8],v=i[0],p=i[3],m=i[6],y=i[1],M=i[4],_=i[7],S=i[2],b=i[5],x=i[8];return r[0]=o*v+a*y+l*S,r[3]=o*p+a*M+l*b,r[6]=o*m+a*_+l*x,r[1]=c*v+h*y+f*S,r[4]=c*p+h*M+f*b,r[7]=c*m+h*_+f*x,r[2]=g*v+d*y+u*S,r[5]=g*p+d*M+u*b,r[8]=g*m+d*_+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,g=a*l-h*r,d=c*r-o*l,u=e*f+n*g+i*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return t[0]=f*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=g*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new de,Iu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let s={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ps]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}var Ce=Ip();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Dr("canvas")),Is.width=t.width,Is.height=t.height;let i=Is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pp=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Fc(i[o].image)):r.push(Fc(i[o]))}else r=Fc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Lp=0,Oc=new V,Tn=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=zn,i=zn,r=Qe,o=Ln,a=sn,l=tn,c=s.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=sr(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Eh;Tn.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],g=l[1],d=l[5],u=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-g)<.01&&Math.abs(f-v)<.01&&Math.abs(u-p)<.01){if(Math.abs(h+g)<.1&&Math.abs(f+v)<.1&&Math.abs(u+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,S=(m+1)/2,b=(h+g)/4,x=(f+v)/4,w=(u+p)/4;return M>_&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-u)*(p-u)+(f-v)*(f-v)+(g-h)*(g-h));return Math.abs(y)<.001&&(y=1),this.x=(p-u)/y,this.y=(f-v)/y,this.z=(g-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends La{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,f,g,d,u,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,g,d,u,v,p)}set(t,e,n,i,r,o,a,l,c,h,f,g,d,u,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=g,m[3]=d,m[7]=u,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*h,d=o*f,u=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+u*c,e[5]=g-v*c,e[9]=-a*l,e[2]=v-g*c,e[6]=u+d*c,e[10]=o*l}else if(t.order==="YXZ"){let g=l*h,d=l*f,u=c*h,v=c*f;e[0]=g+v*a,e[4]=u*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-u,e[6]=v+g*a,e[10]=o*l}else if(t.order==="ZXY"){let g=l*h,d=l*f,u=c*h,v=c*f;e[0]=g-v*a,e[4]=-o*f,e[8]=u+d*a,e[1]=d+u*a,e[5]=o*h,e[9]=v-g*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let g=o*h,d=o*f,u=a*h,v=a*f;e[0]=l*h,e[4]=u*c-d,e[8]=g*c+v,e[1]=l*f,e[5]=v*c+g,e[9]=d*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let g=o*l,d=o*c,u=a*l,v=a*c;e[0]=l*h,e[4]=v-g*f,e[8]=u*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+u,e[10]=g-v*f}else if(t.order==="XZY"){let g=o*l,d=o*c,u=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=g*f+v,e[5]=o*h,e[9]=d*f-u,e[2]=u*f-d,e[6]=a*h,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Dp)}lookAt(t,e,n){let i=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),qi.crossVectors(n,On),qi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),qi.crossVectors(n,On)),qi.normalize(),Go.crossVectors(On,qi),i[0]=qi.x,i[4]=Go.x,i[8]=On.x,i[1]=qi.y,i[5]=Go.y,i[9]=On.y,i[2]=qi.z,i[6]=Go.z,i[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],g=n[9],d=n[13],u=n[2],v=n[6],p=n[10],m=n[14],y=n[3],M=n[7],_=n[11],S=n[15],b=i[0],x=i[4],w=i[8],C=i[12],A=i[1],U=i[5],D=i[9],I=i[13],N=i[2],F=i[6],H=i[10],k=i[14],T=i[3],B=i[7],P=i[11],Z=i[15];return r[0]=o*b+a*A+l*N+c*T,r[4]=o*x+a*U+l*F+c*B,r[8]=o*w+a*D+l*H+c*P,r[12]=o*C+a*I+l*k+c*Z,r[1]=h*b+f*A+g*N+d*T,r[5]=h*x+f*U+g*F+d*B,r[9]=h*w+f*D+g*H+d*P,r[13]=h*C+f*I+g*k+d*Z,r[2]=u*b+v*A+p*N+m*T,r[6]=u*x+v*U+p*F+m*B,r[10]=u*w+v*D+p*H+m*P,r[14]=u*C+v*I+p*k+m*Z,r[3]=y*b+M*A+_*N+S*T,r[7]=y*x+M*U+_*F+S*B,r[11]=y*w+M*D+_*H+S*P,r[15]=y*C+M*I+_*k+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],g=t[10],d=t[14],u=t[3],v=t[7],p=t[11],m=t[15],y=l*d-c*g,M=a*d-c*f,_=a*g-l*f,S=o*d-c*h,b=o*g-l*h,x=o*f-a*h;return e*(v*y-p*M+m*_)-n*(u*y-p*S+m*b)+i*(u*M-v*S+m*x)-r*(u*_-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],g=t[10],d=t[11],u=t[12],v=t[13],p=t[14],m=t[15],y=e*a-n*o,M=e*l-i*o,_=e*c-r*o,S=n*l-i*a,b=n*c-r*a,x=i*c-r*l,w=h*v-f*u,C=h*p-g*u,A=h*m-d*u,U=f*p-g*v,D=f*m-d*v,I=g*m-d*p,N=y*I-M*D+_*U+S*A-b*C+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(a*I-l*D+c*U)*F,t[1]=(i*D-n*I-r*U)*F,t[2]=(v*x-p*b+m*S)*F,t[3]=(g*b-f*x-d*S)*F,t[4]=(l*A-o*I-c*C)*F,t[5]=(e*I-i*A+r*C)*F,t[6]=(p*_-u*x-m*M)*F,t[7]=(h*x-g*_+d*M)*F,t[8]=(o*D-a*A+c*w)*F,t[9]=(n*A-e*D-r*w)*F,t[10]=(u*b-v*_+m*y)*F,t[11]=(f*_-h*b-d*y)*F,t[12]=(a*C-o*U-l*w)*F,t[13]=(e*U-n*C+i*w)*F,t[14]=(v*M-u*S-p*y)*F,t[15]=(h*S-f*M+g*y)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,g=r*c,d=r*h,u=r*f,v=o*h,p=o*f,m=a*f,y=l*c,M=l*h,_=l*f,S=n.x,b=n.y,x=n.z;return i[0]=(1-(v+m))*S,i[1]=(d+_)*S,i[2]=(u-M)*S,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(g+m))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(u+M)*x,i[9]=(p-y)*x,i[10]=(1-(g+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ps.set(i[0],i[1],i[2]).length(),a=Ps.set(i[4],i[5],i[6]).length(),l=Ps.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,h=1/a,f=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),g=(e+t)/(e-t),d=(n+i)/(n-i),u,v;if(l)u=r/(o-r),v=o*r/(o-r);else if(a===Kn)u=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Nr)u=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),g=-(e+t)/(e-t),d=-(n+i)/(n-i),u,v;if(l)u=1/(o-r),v=o/(o-r);else if(a===Kn)u=-2/(o-r),v=-(o+r)/(o-r);else if(a===Nr)u=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new V,ei=new he,Np=new V(0,0,0),Dp=new V(1,1,1),qi=new V,Go=new V,On=new V,Lu=new he,Nu=new Ue,nn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],g=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Du=new V,Ls=new Ue,Pi=new he,Ho=new V,Sr=new V,Fp=new V,Op=new Ue,Uu=new V(1,0,0),Fu=new V(0,1,0),Ou=new V(0,0,1),Bu={type:"added"},Bp={type:"removed"},Ns={type:"childadded",child:null},Bc={type:"childremoved",child:null},zc=!0,kc=!0,oi=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new nn,n=new Ue,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new de}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Sr,Ho,this.up):Pi.lookAt(Ho,Sr,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),g=o(t.skeletons),d=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),u.length>0&&(n.nodes=u)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};oi.DEFAULT_UP=new V(0,1,0);var qe=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],g=h.position.distanceTo(f.position),d=.02,u=.005;c.inputState.pinching&&g>d+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=d-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Vc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=Ep(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vc(o,r,t+1/3),this.g=Vc(o,r,t),this.b=Vc(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,i),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Ce.workingToColorSpace(xn.copy(this),t),Math.round(we(xn.r*255,0,255))*65536+Math.round(we(xn.g*255,0,255))*256+Math.round(we(xn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(xn.copy(this),e);let n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=vn){Ce.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,i=xn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(cs),ni.s===0&&(ni.h=cs.h),cs.s===0&&(cs.h=ni.h);let n=Nc(ni.h,cs.h,e),i=Nc(ni.s,cs.s,e),r=Nc(ni.l,cs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new _e;_e.NAMES=Xd;var $i=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new V,Li=new V,Gc=new V,Ni=new V,Ds=new V,Us=new V,zu=new V,Hc=new V,Wc=new V,Xc=new V,qc=new ke,Yc=new ke,Zc=new ke,Or=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ii.subVectors(i,e),Li.subVectors(n,e),Gc.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Li),l=ii.dot(Gc),c=Li.dot(Li),h=Li.dot(Gc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,d=(c*l-a*h)*g,u=(o*h-a*l)*g;return r.set(1-d-u,u,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Li.subVectors(t,e),ii.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ii.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ds.subVectors(i,n),Us.subVectors(r,n),Hc.subVectors(t,n);let l=Ds.dot(Hc),c=Us.dot(Hc);if(l<=0&&c<=0)return e.copy(n);Wc.subVectors(t,i);let h=Ds.dot(Wc),f=Us.dot(Wc);if(h>=0&&f<=h)return e.copy(i);let g=l*f-h*c;if(g<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ds,o);Xc.subVectors(t,r);let d=Ds.dot(Xc),u=Us.dot(Xc);if(u>=0&&d<=u)return e.copy(r);let v=d*c-l*u;if(v<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Us,a);let p=h*u-d*f;if(p<=0&&f-h>=0&&d-u>=0)return zu.subVectors(r,i),a=(f-h)/(f-h+(d-u)),e.copy(i).addScaledVector(zu,a);let m=1/(p+v+g);return o=v*m,a=g*m,e.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Xo.subVectors(this.max,br),Fs.subVectors(t.a,br),Os.subVectors(t.b,br),Bs.subVectors(t.c,br),!Jc(kp,Fs,Os,Bs,Xo)))return!1;Yi.subVectors(Os,Fs),Zi.subVectors(Bs,Os),hs.subVectors(Fs,Bs);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-hs.z,hs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,hs.z,0,-hs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-hs.y,hs.x,0];return Jc(e,Fs,Os,Bs,Xo)?(qo.crossVectors(Yi,Zi),e=[qo.x,qo.y,qo.z],Jc(e,Fs,Os,Bs,Xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new V,new V,new V,new V,new V,new V,new V,new V],si=new V,Wo=new Pn,Fs=new V,Os=new V,Bs=new V,Yi=new V,Zi=new V,hs=new V,br=new V,Xo=new V,qo=new V,us=new V,kp=[1,0,0,0,1,0,0,0,1];function Jc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){us.fromArray(s,r);let a=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rn=new V,Yo=new Et,Vp=0,Je=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kd,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Br=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=new Pn,wr=new V,$c=new V,kn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add($c)),this.expandByPoint(wr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hp=0,$n=new he,Kc=new oi,zs=new V,Bn=new Pn,Tr=new Pn,pi=new V,Zo=new V,Jo=new V,Te=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zo.addVectors(this.boundingBox.min,Bn.min),Jo.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Zo),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zo.addVectors(Bn.min,Tr.min),Jo.addVectors(Bn.max,Tr.max),Bn.expandByPoint(Zo),Bn.expandByPoint(Jo)):(Bn.expandByPoint(Tr.min),Bn.expandByPoint(Tr.max))}Bn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pi.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),pi.add(zs)),i=Math.max(i,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new V,l[C]=new V;let h=new V,f=new V,g=new V,d=new Et,u=new Et,v=new Et,p=new V,m=new V;function y(C,A,U){c[C]=c[A]=c[U]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),g.fromBufferAttribute(n,U),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,A),v.fromBufferAttribute(r,U),f.sub(h),g.sub(h),u.sub(d),v.sub(d);let D=1/(u.x*v.y-v.x*u.y);isFinite(D)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(g,-u.y).multiplyScalar(D),m.copy(g).multiplyScalar(u.x).addScaledVector(f,-v.x).multiplyScalar(D),a[C].add(p),a[A].add(p),a[U].add(p),l[C].add(m),l[A].add(m),l[U].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let U=M[C],D=U.start,I=U.count;for(let N=D,F=Math.min(t.count,D+I);N<F;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new V,S=new V,b=new V,x=new V;function w(C){b.fromBufferAttribute(i,C),x.copy(b);let A=a[C];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,A);let D=S.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,D)}for(let C=0,A=n.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let g=0,d=t.count;g<d;g+=3){let u=t.getX(g+0),v=t.getX(g+1),p=t.getX(g+2);i.fromBufferAttribute(e,u),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let g=0,d=e.count;g<d;g+=3)i.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(g+0,h.x,h.y,h.z),n.setXYZ(g+1,h.x,h.y,h.z),n.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,g=new c.constructor(l.length*h),d=0,u=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)g[u++]=c[d++]}return new Je(g,h,f)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let g=c[h],d=t(g,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,g=c.length;f<g;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let g=0,d=f.length;g<d;g++)h.push(f[g].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new V,Wp=new V,Xp=new de,ri=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=jc.subVectors(n,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(jc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),i=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,Ki=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=er,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new V,Qc=new V,$o=new V,Ko=new V,kr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qc.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=Ko.dot(this.direction),l=-Ko.dot($o),c=Ko.lengthSq(),h=Math.abs(1-o*o),f,g,d,u;if(h>0)if(f=o*l-a,g=o*a-l,u=r*h,f>=0)if(g>=-u)if(g<=u){let v=1/h;f*=v,g*=v,d=f*(f+o*g+2*a)+g*(o*f+g+2*l)+c}else g=r,f=Math.max(0,-(o*g+a)),d=-f*f+g*(g+2*l)+c;else g=-r,f=Math.max(0,-(o*g+a)),d=-f*f+g*(g+2*l)+c;else g<=-u?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+g*(g+2*l)+c):g<=u?(f=0,g=Math.min(Math.max(-r,-l),r),d=g*(g+2*l)+c):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+g*(g+2*l)+c);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),d=-f*f+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Qc).addScaledVector($o,g),d}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,i=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,i=(t.min.x-g.x)*c),h>=0?(r=(t.min.y-g.y)*h,o=(t.max.y-g.y)*h):(r=(t.max.y-g.y)*h,o=(t.min.y-g.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-g.z)*f,l=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,l=(t.min.z-g.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,g=t.y-o.y,d=t.z-o.z,u=e.x-o.x,v=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,w,C,A,U,D,I,N,F,H,k,T;if(_>=S&&_>=b?(C=l,D=f,F=u,T=m,l>=0?(x=c,w=h,A=g,U=d,I=v,N=p,H=y,k=M):(x=h,w=c,A=d,U=g,I=p,N=v,H=M,k=y)):S>=b?(C=c,D=g,F=v,T=y,c>=0?(x=h,w=l,A=d,U=f,I=p,N=u,H=M,k=m):(x=l,w=h,A=f,U=d,I=u,N=p,H=m,k=M)):(C=h,D=d,F=p,T=M,h>=0?(x=l,w=c,A=f,U=g,I=u,N=v,H=m,k=y):(x=c,w=l,A=g,U=f,I=v,N=u,H=y,k=m)),C===0)return null;let B=x/C,P=w/C,Z=1/C,K=A-B*D,Q=U-P*D,W=I-B*F,$=N-P*F,st=H-B*T,xt=k-P*T,ct=st*$-xt*W,St=K*xt-Q*st,Zt=W*Q-$*K;if(i){if(ct<0||St<0||Zt<0)return null}else if((ct<0||St<0||Zt<0)&&(ct>0||St>0||Zt>0))return null;let yt=ct+St+Zt;if(yt===0)return null;let Vt=Z*(ct*D+St*F+Zt*T);return(yt>0?Vt<0:Vt>0)?null:this.at(Vt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Da=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ku=new he,ds=new kr,jo=new kn,Vu=new V,Qo=new V,ta=new V,ea=new V,Gu=new V,Hu=new V,Wu=new V,na=new Et,ia=new Et,sa=new Et,th=new ke,ra=new ke,Xu=new V,oa=new V,le=class extends oi{constructor(t=new Te,e=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ra.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(th.fromBufferAttribute(o[c],e),a?ra.addScaledVector(th,f):ra.addScaledVector(th.sub(n),f))}n.add(ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(jo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(jo,Vu)===null||ds.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),ds.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,g=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,v=g.length;u<v;u++){let p=g[u],m=o[p.materialIndex],y=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,S=M;_<S;_+=3){let b=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);i=aa(this,m,t,n,c,h,f,b,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let u=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=u,m=v;p<m;p+=3){let y=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);i=aa(this,o,t,n,c,h,f,y,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,v=g.length;u<v;u++){let p=g[u],m=o[p.materialIndex],y=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,S=M;_<S;_+=3){let b=_,x=_+1,w=_+2;i=aa(this,m,t,n,c,h,f,b,x,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let u=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=u,m=v;p<m;p+=3){let y=p,M=p+1,_=p+2;i=aa(this,o,t,n,c,h,f,y,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Yp(s,t,e,n,i,r,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===_i,a),l===null)return null;oa.copy(a),oa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:s}}function aa(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Qo),s.getVertexAttribute("position",l,ta),s.getVertexAttribute("position",c,ea);let h=Yp(s,t,e,n,Qo,ta,ea,Xu);if(h){let f=new V;Or.getBarycoord(Xu,Qo,ta,ea,f),i&&(s.getVertexAttribute("uv",a,na),s.getVertexAttribute("uv",l,ia),s.getVertexAttribute("uv",c,sa),h.uv=new Et().addScaledVector(na,f.x).addScaledVector(ia,f.y).addScaledVector(sa,f.z)),r&&(s.getVertexAttribute("uv1",a,na),s.getVertexAttribute("uv1",l,ia),s.getVertexAttribute("uv1",c,sa),h.uv1=new Et().addScaledVector(na,f.x).addScaledVector(ia,f.y).addScaledVector(sa,f.z)),o&&(s.getVertexAttribute("normal",a,Gu),s.getVertexAttribute("normal",l,Hu),s.getVertexAttribute("normal",c,Wu),h.normal=new V().addScaledVector(Gu,f.x).addScaledVector(Hu,f.y).addScaledVector(Wu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let g={a,b:l,c,normal:new V,materialIndex:0};Or.getNormal(Qo,ta,ea,g.normal),h.face=g,h.barycoord=f}return h}var Oi=class extends Tn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Oe,h=Oe,f,g){super(null,o,a,l,c,h,i,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class extends Je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new he,qu=new he,la=[],Yu=new Pn,Zp=new he,Ar=new le,Er=new kn,Bi=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Yu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Er.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ks),qu.multiplyMatrices(n,ks),Ar.matrixWorld=qu,Ar.raycast(t,la);for(let o=0,a=la.length;o<a;o++){let l=la[o];l.instanceId=r,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(i*this.count),i,this.count,ir,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new kn,Jp=new Et(.5,.5),ca=new V,zi=class{constructor(t=new ri,e=new ri,n=new ri,i=new ri,r=new ri,o=new ri){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],g=r[6],d=r[7],u=r[8],v=r[9],p=r[10],m=r[11],y=r[12],M=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-o,d-h,m-u,S-y).normalize(),i[1].setComponents(c+o,d+h,m+u,S+y).normalize(),i[2].setComponents(c+a,d+f,m+v,S+M).normalize(),i[3].setComponents(c-a,d-f,m-v,S-M).normalize(),n)i[4].setComponents(l,g,p,_).normalize(),i[5].setComponents(c-l,d-g,m-p,S-_).normalize();else if(i[4].setComponents(c-l,d-g,m-p,S-_).normalize(),e===Kn)i[5].setComponents(c+l,d+g,m+p,S+_).normalize();else if(e===Nr)i[5].setComponents(l,g,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Jp.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ca.x=i.normal.x>0?t.max.x:t.min.x,ca.y=i.normal.y>0?t.max.y:t.min.y,ca.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new he,Ua=class s{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new zi),n[i].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Fa=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ju=new he,lh=new kr,ha=new kn,ua=new V,Vr=class extends oi{constructor(t=new Te,e=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(i),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;Ju.copy(i).invert(),lh.copy(t.ray).applyMatrix4(Ju);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let g=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let u=g,v=d;u<v;u++){let p=c.getX(u);ua.fromBufferAttribute(f,p),$u(ua,p,l,i,t,e,this)}}else{let g=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let u=g,v=d;u<v;u++)ua.fromBufferAttribute(f,u),$u(ua,u,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(s,t,e,n,i,r,o){let a=lh.distanceSqToPoint(s);if(a<e){let l=new V;lh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends Tn{constructor(t=[],e=ki,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ms=class extends Tn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends Tn{constructor(t,e,n=Hn,i,r,o,a=Oe,l=Oe,c,h=xi,f=1){if(h!==xi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends ai{constructor(t,e=Hn,n=ki,i,r,o=Oe,a=Oe,l,c=xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class s extends Te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],g=0,d=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,i,o,2),u("x","z","y",1,-1,t,n,-e,i,o,3),u("x","y","z",1,-1,t,e,n,i,r,4),u("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function u(v,p,m,y,M,_,S,b,x,w,C){let A=_/x,U=S/w,D=_/2,I=S/2,N=b/2,F=x+1,H=w+1,k=0,T=0,B=new V;for(let P=0;P<H;P++){let Z=P*U-I;for(let K=0;K<F;K++){let Q=K*A-D;B[v]=Q*y,B[p]=Z*M,B[m]=N,c.push(B.x,B.y,B.z),B[v]=0,B[p]=0,B[m]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(K/x),f.push(1-P/w),k+=1}}for(let P=0;P<w;P++)for(let Z=0;Z<x;Z++){let K=g+Z+F*P,Q=g+Z+F*(P+1),W=g+(Z+1)+F*(P+1),$=g+(Z+1)+F*P;l.push(K,Q,$),l.push(Q,W,$),T+=6}a.addGroup(d,T,C),d+=T,g+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gs=class s extends Te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],g=[],d=[],u=0,v=[],p=n/2,m=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(d,2));function y(){let _=new V,S=new V,b=0,x=(e-t)/n;for(let w=0;w<=r;w++){let C=[],A=w/r,U=A*(e-t)+t;for(let D=0;D<=i;D++){let I=D/i,N=I*l+a,F=Math.sin(N),H=Math.cos(N);S.x=U*F,S.y=-A*n+p,S.z=U*H,f.push(S.x,S.y,S.z),_.set(F,x,H).normalize(),g.push(_.x,_.y,_.z),d.push(I,1-A),C.push(u++)}v.push(C)}for(let w=0;w<i;w++)for(let C=0;C<r;C++){let A=v[C][w],U=v[C+1][w],D=v[C+1][w+1],I=v[C][w+1];(t>0||C!==0)&&(h.push(A,U,I),b+=3),(e>0||C!==r-1)&&(h.push(U,D,I),b+=3)}c.addGroup(m,b,0),m+=b}function M(_){let S=u,b=new Et,x=new V,w=0,C=_===!0?t:e,A=_===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,p*A,0),g.push(0,A,0),d.push(.5,.5),u++;let U=u;for(let D=0;D<=i;D++){let N=D/i*l+a,F=Math.cos(N),H=Math.sin(N);x.x=C*H,x.y=p*A,x.z=C*F,f.push(x.x,x.y,x.z),g.push(0,A,0),b.x=F*.5+.5,b.y=H*.5*A+.5,d.push(b.x,b.y),u++}for(let D=0;D<i;D++){let I=S+D,N=U+D;_===!0?h.push(N,N+1,I):h.push(N+1,N,I),w+=3}c.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],g=n[i+1]-h,d=(o-h)/g;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Et:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,i=[],r=[],o=[],a=new V,l=new he;for(let d=0;d<=t;d++){let u=d/t;i[d]=this.getTangentAt(u,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),g=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),g<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(we(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,u))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(i[u],d*u)),o[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends Vn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=l-this.aX,d=c-this.aY;l=g*h-d*f+this.aX,c=g*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oa=class extends Js{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let g=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;g*=h,d*=h,i(o,a,g,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ku=new V,ju=new V,eh=new Vh,nh=new Vh,ih=new Vh,$s=class extends Vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ju.subVectors(i[0],i[1]).add(i[0]),c=ju);let f=i[a%r],g=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ku.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(g),d),p=Math.pow(g.distanceToSquared(h),d);v<1e-4&&(v=1),u<1e-4&&(u=v),p<1e-4&&(p=v),eh.initNonuniformCatmullRom(c.x,f.x,g.x,h.x,u,v,p),nh.initNonuniformCatmullRom(c.y,f.y,g.y,h.y,u,v,p),ih.initNonuniformCatmullRom(c.z,f.z,g.z,h.z,u,v,p)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,f.x,g.x,h.x,this.tension),nh.initCatmullRom(c.y,f.y,g.y,h.y,this.tension),ih.initCatmullRom(c.z,f.z,g.z,h.z,this.tension));return n.set(eh.calc(l),nh.calc(l),ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function $p(s,t){let e=1-s;return e*e*t}function Kp(s,t){return 2*(1-s)*s*t}function jp(s,t){return s*s*t}function Rr(s,t,e,n){return $p(s,t)+Kp(s,e)+jp(s,n)}function Qp(s,t){let e=1-s;return e*e*e*t}function tm(s,t){let e=1-s;return 3*e*e*s*t}function em(s,t){return 3*(1-s)*s*s*t}function nm(s,t){return s*s*s*t}function Ir(s,t,e,n,i){return Qp(s,t)+tm(s,e)+em(s,n)+nm(s,i)}var Xr=class extends Vn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,i.x,r.x,o.x,a.x),Ir(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Vn{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,i.x,r.x,o.x,a.x),Ir(t,i.y,r.y,o.y,a.y),Ir(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Vn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Vn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Vn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Vn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,i.x,r.x,o.x),Rr(t,i.y,r.y,o.y),Rr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Qu(a,l.x,c.x,h.x,f.x),Qu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:$s,CubicBezierCurve:Xr,CubicBezierCurve3:Ba,EllipseCurve:Js,LineCurve:qr,LineCurve3:za,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:Jr}),Va=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ka[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},$r=class extends Va{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Yr(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Xr(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Js(t,e,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yi=class extends $r{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new $r().fromJSON(i))}return this}};function im(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=qd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=lm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,f=l;for(let g=e;g<i;g+=e){let d=s[g],u=s[g+1];d<a&&(a=d),u<l&&(l=u),d>h&&(h=d),u>f&&(f=u)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Kr(r,o,e,a,l,c,0),o}function qd(s,t,e,n,i){let r;if(i===ym(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=td(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=td(o/n|0,s[o],s[o+1],r);return r&&Ks(r,r.next)&&(Qr(r),r=r.next),r}function xs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&fm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?rm(s,n,i,r):sm(s)){t.push(l.i,s.i,c.i),Qr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=om(xs(s),t),Kr(s,t,e,n,i,r,2)):o===2&&am(s,t,e,n,i,r):Kr(xs(s),t,e,n,i,r,1);break}}}function sm(s){let t=s.prev,e=s,n=s.next;if(Ke(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),f=Math.min(a,l,c),g=Math.max(i,r,o),d=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=g&&u.y>=f&&u.y<=d&&Cr(i,a,r,l,o,c,u.x,u.y)&&Ke(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function rm(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ke(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,g=o.y,d=Math.min(a,l,c),u=Math.min(h,f,g),v=Math.max(a,l,c),p=Math.max(h,f,g),m=ch(d,u,t,e,n),y=ch(v,p,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=u&&M.y<=p&&M!==i&&M!==o&&Cr(a,h,l,f,c,g,M.x,M.y)&&Ke(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=u&&_.y<=p&&_!==i&&_!==o&&Cr(a,h,l,f,c,g,_.x,_.y)&&Ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=u&&M.y<=p&&M!==i&&M!==o&&Cr(a,h,l,f,c,g,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=u&&_.y<=p&&_!==i&&_!==o&&Cr(a,h,l,f,c,g,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function om(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ks(n,i)&&Zd(n,e,e.next,i)&&jr(n,i)&&jr(i,n)&&(t.push(n.i,e.i,i.i),Qr(e),Qr(e.next),e=s=i),e=e.next}while(e!==s);return xs(e)}function am(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gm(o,a)){let l=Jd(o,a);o=xs(o,o.next),l=xs(l,l.next),Kr(o,t,e,n,i,r,0),Kr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=qd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(mm(c))}i.sort(cm);for(let r=0;r<i.length;r++)e=hm(i[r],e);return e}function cm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function hm(s,t){let e=um(s,t);if(!e)return t;let n=Jd(e,s);return xs(n,n.next),xs(e,e.next)}function um(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ks(s,e))return e;do{if(Ks(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);jr(e,s)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&dm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function dm(s,t){return Ke(s.prev,s,t.prev)<0&&Ke(t.next,s,s.next)<0}function fm(s,t,e,n){let i=s;do i.z===0&&(i.z=ch(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,pm(i)}function pm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ch(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function mm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Yd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Cr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Yd(s,t,e,n,i,r,o,a)}function gm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!xm(s,t)&&(jr(s,t)&&jr(t,s)&&vm(s,t)&&(Ke(s.prev,s,t.prev)||Ke(s,t.prev,t))||Ks(s,t)&&Ke(s.prev,s,s.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ks(s,t){return s.x===t.x&&s.y===t.y}function Zd(s,t,e,n){let i=fa(Ke(s,t,e)),r=fa(Ke(s,t,n)),o=fa(Ke(e,n,s)),a=fa(Ke(e,n,t));return!!(i!==r&&o!==a||i===0&&da(s,e,t)||r===0&&da(s,n,t)||o===0&&da(e,s,n)||a===0&&da(e,t,n))}function da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fa(s){return s>0?1:s<0?-1:0}function xm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function jr(s,t){return Ke(s.prev,s,s.next)<0?Ke(s,t,s.next)>=0&&Ke(s,s.prev,t)>=0:Ke(s,t,s.prev)<0||Ke(s,s.next,t)<0}function vm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Jd(s,t){let e=hh(s.i,s.x,s.y),n=hh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function td(s,t,e,n){let i=hh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ym(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var uh=class{static triangulate(t,e,n=2){return im(t,e,n)}},In=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ed(t),nd(n,t);let o=t.length;e.forEach(ed);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,nd(n,e[l]);let a=uh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ed(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function nd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var js=class s extends Te{constructor(t=new yi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_m,M,_=!1,S,b,x,w;if(m){M=m.getSpacedPoints(h),_=!0,g=!1;let J=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,J),b=new V,x=new V,w=new V}g||(p=0,d=0,u=0,v=0);let C=a.extractPoints(c),A=C.shape,U=C.holes;!In.isClockWise(A)&&(A=A.reverse());for(let J=0,it=U.length;J<it;J++){let ht=U[J];In.isClockWise(ht)&&(U[J]=ht.reverse())}function I(J){let ht=10000000000000001e-36,At=J[0];for(let _t=1;_t<=J.length;_t++){let Xt=_t%J.length,Gt=J[Xt],fe=Gt.x-At.x,ue=Gt.y-At.y,ve=fe*fe+ue*ue,X=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(At.x),Math.abs(At.y)),We=ht*X*X;if(ve<=We){J.splice(Xt,1),_t--;continue}At=Gt}}I(A),U.forEach(I);let N=U.length,F=A;for(let J=0;J<N;J++){let it=U[J];A=A.concat(it)}function H(J,it,ht){return it||ae("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(it,ht)}let k=A.length;function T(J,it,ht){let At,_t,Xt,Gt=J.x-it.x,fe=J.y-it.y,ue=ht.x-J.x,ve=ht.y-J.y,X=Gt*Gt+fe*fe,We=Gt*ve-fe*ue;if(Math.abs(We)>Number.EPSILON){let ge=Math.sqrt(X),Ee=Math.sqrt(ue*ue+ve*ve),Mt=it.x-fe/ge,Le=it.y+Gt/ge,Ut=ht.x-ve/Ee,ie=ht.y+ue/Ee,L=((Ut-Mt)*ve-(ie-Le)*ue)/(Gt*ve-fe*ue);At=Mt+Gt*L-J.x,_t=Le+fe*L-J.y;let E=At*At+_t*_t;if(E<=2)return new Et(At,_t);Xt=Math.sqrt(E/2)}else{let ge=!1;Gt>Number.EPSILON?ue>Number.EPSILON&&(ge=!0):Gt<-Number.EPSILON?ue<-Number.EPSILON&&(ge=!0):Math.sign(fe)===Math.sign(ve)&&(ge=!0),ge?(At=-fe,_t=Gt,Xt=Math.sqrt(X)):(At=Gt,_t=fe,Xt=Math.sqrt(X/2))}return new Et(At/Xt,_t/Xt)}let B=[];for(let J=0,it=F.length,ht=it-1,At=J+1;J<it;J++,ht++,At++)ht===it&&(ht=0),At===it&&(At=0),B[J]=T(F[J],F[ht],F[At]);let P=[],Z,K=B.concat();for(let J=0,it=N;J<it;J++){let ht=U[J];Z=[];for(let At=0,_t=ht.length,Xt=_t-1,Gt=At+1;At<_t;At++,Xt++,Gt++)Xt===_t&&(Xt=0),Gt===_t&&(Gt=0),Z[At]=T(ht[At],ht[Xt],ht[Gt]);P.push(Z),K=K.concat(Z)}let Q;if(p===0)Q=In.triangulateShape(F,U);else{let J=[],it=[];for(let ht=0;ht<p;ht++){let At=ht/p,_t=d*Math.cos(At*Math.PI/2),Xt=u*Math.sin(At*Math.PI/2)+v;for(let Gt=0,fe=F.length;Gt<fe;Gt++){let ue=H(F[Gt],B[Gt],Xt);St(ue.x,ue.y,-_t),At===0&&J.push(ue)}for(let Gt=0,fe=N;Gt<fe;Gt++){let ue=U[Gt];Z=P[Gt];let ve=[];for(let X=0,We=ue.length;X<We;X++){let ge=H(ue[X],Z[X],Xt);St(ge.x,ge.y,-_t),At===0&&ve.push(ge)}At===0&&it.push(ve)}}Q=In.triangulateShape(J,it)}let W=Q.length,$=u+v;for(let J=0;J<k;J++){let it=g?H(A[J],K[J],$):A[J];_?(x.copy(S.normals[0]).multiplyScalar(it.x),b.copy(S.binormals[0]).multiplyScalar(it.y),w.copy(M[0]).add(x).add(b),St(w.x,w.y,w.z)):St(it.x,it.y,0)}for(let J=1;J<=h;J++)for(let it=0;it<k;it++){let ht=g?H(A[it],K[it],$):A[it];_?(x.copy(S.normals[J]).multiplyScalar(ht.x),b.copy(S.binormals[J]).multiplyScalar(ht.y),w.copy(M[J]).add(x).add(b),St(w.x,w.y,w.z)):St(ht.x,ht.y,f/h*J)}for(let J=p-1;J>=0;J--){let it=J/p,ht=d*Math.cos(it*Math.PI/2),At=u*Math.sin(it*Math.PI/2)+v;for(let _t=0,Xt=F.length;_t<Xt;_t++){let Gt=H(F[_t],B[_t],At);St(Gt.x,Gt.y,f+ht)}for(let _t=0,Xt=U.length;_t<Xt;_t++){let Gt=U[_t];Z=P[_t];for(let fe=0,ue=Gt.length;fe<ue;fe++){let ve=H(Gt[fe],Z[fe],At);_?St(ve.x,ve.y+M[h-1].y,M[h-1].x+ht):St(ve.x,ve.y,f+ht)}}}st(),xt();function st(){let J=i.length/3;if(g){let it=0,ht=k*it;for(let At=0;At<W;At++){let _t=Q[At];Zt(_t[2]+ht,_t[1]+ht,_t[0]+ht)}it=h+p*2,ht=k*it;for(let At=0;At<W;At++){let _t=Q[At];Zt(_t[0]+ht,_t[1]+ht,_t[2]+ht)}}else{for(let it=0;it<W;it++){let ht=Q[it];Zt(ht[2],ht[1],ht[0])}for(let it=0;it<W;it++){let ht=Q[it];Zt(ht[0]+k*h,ht[1]+k*h,ht[2]+k*h)}}n.addGroup(J,i.length/3-J,0)}function xt(){let J=i.length/3,it=0;ct(F,it),it+=F.length;for(let ht=0,At=U.length;ht<At;ht++){let _t=U[ht];ct(_t,it),it+=_t.length}n.addGroup(J,i.length/3-J,1)}function ct(J,it){let ht=J.length;for(;--ht>=0;){let At=ht,_t=ht-1;_t<0&&(_t=J.length-1);for(let Xt=0,Gt=h+p*2;Xt<Gt;Xt++){let fe=k*Xt,ue=k*(Xt+1),ve=it+At+fe,X=it+_t+fe,We=it+_t+ue,ge=it+At+ue;yt(ve,X,We,ge)}}}function St(J,it,ht){l.push(J),l.push(it),l.push(ht)}function Zt(J,it,ht){Vt(J),Vt(it),Vt(ht);let At=i.length/3,_t=y.generateTopUV(n,i,At-3,At-2,At-1);Qt(_t[0]),Qt(_t[1]),Qt(_t[2])}function yt(J,it,ht,At){Vt(J),Vt(it),Vt(At),Vt(it),Vt(ht),Vt(At);let _t=i.length/3,Xt=y.generateSideWallUV(n,i,_t-6,_t-3,_t-2,_t-1);Qt(Xt[0]),Qt(Xt[1]),Qt(Xt[3]),Qt(Xt[1]),Qt(Xt[2]),Qt(Xt[3])}function Vt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function Qt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ka[i.type]().fromJSON(i)),new s(n,t.options)}},_m={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],g=t[i*3],d=t[i*3+1],u=t[i*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-f),new Et(g,1-u),new Et(v,1-m)]:[new Et(a,1-l),new Et(h,1-f),new Et(d,1-u),new Et(p,1-m)]}};function Mm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var li=class s extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,g=e/l,d=[],u=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*g-o;for(let M=0;M<c;M++){let _=M*f-r;u.push(_,-y,0),v.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,_=y+c*(m+1),S=y+1+c*(m+1),b=y+1+c*m;d.push(M,_,b),d.push(_,S,b)}this.setIndex(d),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var to=class s extends Te{constructor(t=new yi([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new jt(i,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let f=i.length/3,g=h.extractPoints(e),d=g.shape,u=g.holes;In.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=u.length;p<m;p++){let y=u[p];In.isClockWise(y)===!0&&(u[p]=y.reverse())}let v=In.triangulateShape(d,u);for(let p=0,m=u.length;p<m;p++){let y=u[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){let y=d[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=v.length;p<m;p++){let y=v[p],M=y[0]+f,_=y[1]+f,S=y[2]+f;n.push(M,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Sm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var eo=class s extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,g=new V,d=[],u=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],M=m/n,_=o+M*a,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=i+C*r;f.x=-b*Math.cos(A),f.y=S,f.z=b*Math.sin(A),u.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),p.push(C+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=h[m][y+1],_=h[m][y],S=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&d.push(M,_,b),(m!==n-1||l<Math.PI)&&d.push(_,S,b)}this.setIndex(d),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var no=class s extends Te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],g=new V,d=new V,u=new V;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=i;m++){let y=m/i*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),g.x=t*Math.cos(y),g.y=t*Math.sin(y),u.subVectors(d,g).normalize(),h.push(u.x,u.y,u.z),f.push(m/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,y=(i+1)*(v-1)+p-1,M=(i+1)*(v-1)+p,_=(i+1)*v+p;l.push(m,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var io=class s extends Te{constructor(t=new Zr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Et,h=new V,f=[],g=[],d=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(d,2));function v(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),y(),m()}function p(M){h=t.getPointAt(M/e,h);let _=o.normals[M],S=o.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,w=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+w*S.x,l.y=C*_.y+w*S.y,l.z=C*_.z+w*S.z,l.normalize(),g.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){let S=(i+1)*(M-1)+(_-1),b=(i+1)*M+(_-1),x=(i+1)*M+_,w=(i+1)*(M-1)+_;u.push(S,b,w),u.push(b,x,w)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)c.x=M/e,c.y=_/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ms(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(id(i))i.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(id(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=Ms(s[e]);for(let i in n)t[i]=n[i]}return t}function id(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function bm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var $d={clone:Ms,merge:yn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(i.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m3":this.uniforms[n].value=new de().fromArray(i.value);break;case"m4":this.uniforms[n].value=new he().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ha=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=t,a=2*e-n;break;case ah:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:o=t,l=2*n-e;break;case ah:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,d=this._weightNext,u=(n-e)/(i-e),v=u*u,p=v*u,m=-g*p+2*g*v-g*u,y=(1+g)*p+(-1.5-2*g)*v+(-.5+g)*u+1,M=(-1-d)*p+(1.5+d)*v+.5*u,_=d*p-d*v;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+M*o[l+S]+_*o[f+S];return r}},qa=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let g=0;g!==a;++g)r[g]=o[c+g]*f+o[l+g]*h;return r}},Ya=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends Qi{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(n-e)/(i-e),v=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*u;return r}let g=a*2,d=t-1;for(let u=0;u!==a;++u){let v=o[c+u],p=o[l+u],m=d*g+u*2,y=f[m],M=f[m+1],_=t*g+u*2,S=h[_],b=h[_+1],x=Em(n,e,y,S,i);r[u]=Kd(x,v,M,b,p)}return r}};function Kd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Am(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Em(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Kd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Am(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pa(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pa(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pa(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ap(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,g=f-n,d=f+n;for(let u=0;u!==n;++u){let v=e[f+u];if(v!==e[g+u]||v!==e[d+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,g=o*n;for(let d=0;d!==n;++d)e[g+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function rd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ra;var ts=class extends Gn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Pr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Ja.prototype.ValueTypeName="color";var $a=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};$a.prototype.ValueTypeName="number";var Ka=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},so=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Gn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Pr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,g=c.length;f<g;f+=2){let d=c[f],u=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new Qa,tl=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=new V,ga=new Ue,mi=new V,ro=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ji=new V,od=new Et,ad=new Et,wn=class extends ro{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,od,ad),e.subVectors(ad,od)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ns=class extends ro{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ci=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gs=-90,Hs=1,Qs=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wn(Gs,Hs,t,e);i.layers=this.layers,this.add(i);let r=new wn(Gs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new wn(Gs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new wn(Gs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new wn(Gs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new wn(Gs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,g,d),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},el=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",Cm=new RegExp("["+Hh+"]","g"),Wh="[^"+Hh+"]",Rm="[^"+Hh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Pm=/(WCOD+)?/.source.replace("WCOD",Rm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Dm=new RegExp("^"+Im+Pm+Lm+Nm+"$"),Um=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let i=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(i)||xa.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=dh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m1=new Float32Array(1);var fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Xh(s,t,e,n){let i=Fm(n);switch(e){case Nh:return s*t;case ir:return s*t/i.components*i.byteLength;case ol:return s*t/i.components*i.byteLength;case ss:return s*t*2/i.components*i.byteLength;case al:return s*t*2/i.components*i.byteLength;case Dh:return s*t*3/i.components*i.byteLength;case sn:return s*t*4/i.components*i.byteLength;case ll:return s*t*4/i.components*i.byteLength;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(s,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(s,8)*Math.max(t,8)/2;case fl:case pl:case gl:case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:case mo:case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Dl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case go:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(s){switch(s){case tn:case Rh:return{byteLength:1,components:1};case nr:case Ih:case Wn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Hn:case il:case An:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bm(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,g=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,h){let f=c.array,g=c.updateRanges;if(s.bindBuffer(h,l),g.length===0)s.bufferSubData(h,0,f);else{g.sort(i);let d=0;for(let u=1;u<g.length;u++){let v=g[d],p=g[u];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,g[d]=p)}g.length=d+1;for(let u=0,v=g.length;u<v;u++){let p=g[u];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ANISOTROPY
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,F0=`uniform sampler2D dfgLUT;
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,xx=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:zm,alphahash_pars_fragment:km,alphamap_fragment:Vm,alphamap_pars_fragment:Gm,alphatest_fragment:Hm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:Jm,beginnormal_vertex:$m,bsdfs:Km,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:t0,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:o0,color_vertex:a0,common:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:b0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:C0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:N0,lights_phong_pars_fragment:D0,lights_physical_fragment:U0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:q0,map_particle_fragment:Y0,map_particle_pars_fragment:Z0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:K0,morphcolor_vertex:j0,morphnormal_vertex:Q0,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:xg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:Mg,shadowmap_vertex:Sg,shadowmask_pars_fragment:bg,skinbase_vertex:wg,skinning_pars_vertex:Tg,skinning_vertex:Ag,skinnormal_vertex:Eg,specularmap_fragment:Cg,specularmap_pars_fragment:Rg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Pg,transmission_fragment:Lg,transmission_pars_fragment:Ng,uv_pars_fragment:Dg,uv_pars_vertex:Ug,uv_vertex:Fg,worldpos_vertex:Og,background_vert:Bg,background_frag:zg,backgroundCube_vert:kg,backgroundCube_frag:Vg,cube_vert:Gg,cube_frag:Hg,depth_vert:Wg,depth_frag:Xg,distance_vert:qg,distance_frag:Yg,equirect_vert:Zg,equirect_frag:Jg,linedashed_vert:$g,linedashed_frag:Kg,meshbasic_vert:jg,meshbasic_frag:Qg,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:xx},yo=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ji(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:vs});r.uniforms.tEquirect.value=e;let o=new le(i,r),a=e.minFilter;return e.minFilter===Ln&&(e.minFilter=Qe),new Qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Gl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new le(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(s,t,e){return new yo(s,{minFilter:Ln,generateMipmaps:t,type:Wn,colorSpace:ps,depthBuffer:e})}function or(s,t,e){return new xe({name:s,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:fn,blending:vs,depthTest:!1,depthWrite:!1})}function Qd(s){return or(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(s){return or(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vx=256,ef=256,yx=512,Zh=class{constructor(t){this._cubeMapGenerator=new Gl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(zl(6/r),16),vx),a=Math.min(2*o,ef),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hl(o,!1,!1),n.texture.minFilter=Qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_x());let g=this._blurMaterial.uniforms;return g.envMap.value=f.texture,g.falloff.value=-.5/(h*h),g.level.value=Math.log2(f.width/a),g.sourceSize.value=a,g.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ki||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zl(i),ef),yx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _x(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},wi={basic:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:yn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:yn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:yn([Bt.points,Bt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:yn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:yn([Bt.common,Bt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:yn([Bt.sprite,Bt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:yn([Bt.common,Bt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:yn([Bt.lights,Bt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var kl={r:0,b:0,g:0},Mx=new he,Sf=new de;Sf.set(-1,0,0,0,1,0,0,0,1);function Sx(s,t,e,n,i,r){let o=new _e(0),a=i===!0?0:1,l,c,h=null,f=0,g=null,d=new WeakMap,u=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ki||x===is||x===lo||x===co)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;u===null&&(u=new Zh(s)),x.renderTarget=u.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let b=!1,x=v(S);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new le(new ji(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Ms(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=Ce.getTransfer(x.colorSpace)!==De,(h!==x||f!==x.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,g=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new le(new li(2,2),new xe({name:"BackgroundMaterial",uniforms:Ms(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||g!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,g=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(kl,Gh(s)),e.buffers.color.setClear(kl.r,kl.g,kl.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:m,addToRenderList:y,dispose:_}}function bx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=g(null),r=i,o=!1;function a(U,D,I,N,F){let H=!1,k=f(U,N,I,D);r!==k&&(r=k,c(r.object)),H=d(U,N,I,F),H&&u(U,N,I,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(U,D,I,N),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function f(U,D,I,N){let F=N.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let k=U.isInstancedMesh===!0?U.id:0,T=H[k];T===void 0&&(T={},H[k]=T);let B=T[I.id];B===void 0&&(B={},T[I.id]=B);let P=B[F];return P===void 0&&(P=g(l()),B[F]=P),P}function g(U){let D=[],I=[],N=[];for(let F=0;F<e;F++)D[F]=0,I[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:N,object:U,attributes:{},index:null}}function d(U,D,I,N){let F=r.attributes,H=D.attributes,k=0,T=I.getAttributes();for(let B in T)if(T[B].location>=0){let Z=F[B],K=H[B];if(K===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),Z===void 0||Z.attribute!==K||K&&Z.data!==K.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function u(U,D,I,N){let F={},H=D.attributes,k=0,T=I.getAttributes();for(let B in T)if(T[B].location>=0){let Z=H[B];Z===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let K={};K.attribute=Z,Z&&Z.data&&(K.data=Z.data),F[B]=K,k++}r.attributes=F,r.attributesNum=k,r.index=N}function v(){let U=r.newAttributes;for(let D=0,I=U.length;D<I;D++)U[D]=0}function p(U){m(U,0)}function m(U,D){let I=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;I[U]=1,N[U]===0&&(s.enableVertexAttribArray(U),N[U]=1),F[U]!==D&&(s.vertexAttribDivisor(U,D),F[U]=D)}function y(){let U=r.newAttributes,D=r.enabledAttributes;for(let I=0,N=D.length;I<N;I++)D[I]!==U[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function M(U,D,I,N,F,H,k){k===!0?s.vertexAttribIPointer(U,D,I,F,H):s.vertexAttribPointer(U,D,I,N,F,H)}function _(U,D,I,N){v();let F=N.attributes,H=I.getAttributes(),k=D.defaultAttributeValues;for(let T in H){let B=H[T];if(B.location>=0){let P=F[T];if(P===void 0&&(T==="instanceMatrix"&&U.instanceMatrix&&(P=U.instanceMatrix),T==="instanceColor"&&U.instanceColor&&(P=U.instanceColor)),P!==void 0){let Z=P.normalized,K=P.itemSize,Q=t.get(P);if(Q===void 0)continue;let W=Q.buffer,$=Q.type,st=Q.bytesPerElement,xt=$===s.INT||$===s.UNSIGNED_INT||P.gpuType===il;if(P.isInterleavedBufferAttribute){let ct=P.data,St=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Zt=P.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let yt=0;yt<B.locationSize;yt++)m(B.location+yt,ct.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let yt=0;yt<B.locationSize;yt++)p(B.location+yt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let yt=0;yt<B.locationSize;yt++)M(B.location+yt,K/B.locationSize,$,Z,St*st,(Zt+K/B.locationSize*yt)*st,xt)}else{if(P.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)m(B.location+ct,P.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ct=0;ct<B.locationSize;ct++)p(B.location+ct);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ct=0;ct<B.locationSize;ct++)M(B.location+ct,K/B.locationSize,$,Z,K*st,K/B.locationSize*ct*st,xt)}}else if(k!==void 0){let Z=k[T];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(B.location,Z);break;case 3:s.vertexAttrib3fv(B.location,Z);break;case 4:s.vertexAttrib4fv(B.location,Z);break;default:s.vertexAttrib1fv(B.location,Z)}}}}y()}function S(){C();for(let U in n){let D=n[U];for(let I in D){let N=D[I];for(let F in N){let H=N[F];for(let k in H)h(H[k].object),delete H[k];delete N[F]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let D=n[U.id];for(let I in D){let N=D[I];for(let F in N){let H=N[F];for(let k in H)h(H[k].object),delete H[k];delete N[F]}}delete n[U.id]}function x(U){for(let D in n){let I=n[D];for(let N in I){let F=I[N];if(F[U.id]===void 0)continue;let H=F[U.id];for(let k in H)h(H[k].object),delete H[k];delete F[U.id]}}}function w(U){for(let D in n){let I=n[D],N=U.isInstancedMesh===!0?U.id:0,F=I[N];if(F!==void 0){for(let H in F){let k=F[H];for(let T in k)h(k[T].object),delete k[T];delete F[H]}delete I[N],Object.keys(I).length===0&&delete n[D]}}}function C(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function wx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let g=0;for(let d=0;d<h;d++)g+=c[d];e.update(g,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==sn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==An&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:b}}function Ax(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ri,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let d=f.length!==0||g||n!==0||i;return i=g,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=h(f,g,0)},this.setState=function(f,g,d){let u=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||u===null||u.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,M=y*4,_=m.clippingState||null;l.value=_,_=h(u,g,M,d);for(let S=0;S!==M;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,g,d,u){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,u!==!0||p===null){let m=d+v*4,y=g.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=d;M!==v;++M,_+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var nf=256,Ex=3,Cx=20,bf=256,wf=16,Rx=3,Ix=new V,Px=new _e,Wl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ix}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,g=l.autoClearColor,d=l.autoClearDepth,u=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Px));let p=new Qs(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=g,l.autoClearDepth=d,l.autoClearStencil=u,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,zl(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===is?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),n=Math.log2(t)-Ex;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lx(),this._integrationMaterial=Nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Rx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(bf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Lx(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function Nx(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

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
	`)}function Dx(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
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
	`)}function Ux(s){let t=new WeakMap,e=new WeakMap,n=null;function i(g,d=!1){return g==null?null:d?o(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===lo||d===co)if(t.has(g)){let u=t.get(g).texture;return a(u,g.mapping)}else{let u=g.image;if(u&&u.height>0){let v=new yo(u.height);return v.fromEquirectangularTexture(s,g),t.set(g,v),g.addEventListener("dispose",c),a(v.texture,g.mapping)}else return null}}return g}function o(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,u=d===lo||d===co,v=d===ki||d===is;if(u||v){let p=e.get(g),m=p!==void 0?p.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==m)return n===null&&(n=new Wl(s)),p=u?n.fromEquirectangular(g,p):n.fromCubemap(g,p),p.texture.pmremVersion=g.pmremVersion,e.set(g,p),p.texture;if(p!==void 0)return p.texture;{let y=g.image;return u&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Wl(s)),p=u?n.fromEquirectangular(g):n.fromCubemap(g),p.texture.pmremVersion=g.pmremVersion,e.set(g,p),g.addEventListener("dispose",h),p.texture):null}}}return g}function a(g,d){return d===lo?g.mapping=ki:d===co&&(g.mapping=is),g}function l(g){let d=0,u=6;for(let v=0;v<u;v++)g[v]!==void 0&&d++;return d===u}function c(g){let d=g.target;d.removeEventListener("dispose",c);let u=t.get(d);u!==void 0&&(t.delete(d),u.dispose())}function h(g){let d=g.target;d.removeEventListener("dispose",h);let u=e.get(d);u!==void 0&&(e.delete(d),u.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Fx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&gi("WebGLRenderer: "+n+" extension not supported."),i}}}function Ox(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(u=>delete i[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete i[u.id],o.unregister(u);let v=r.get(u);v&&(t.remove(v),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(u){let v=u.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function f(u){let v=u.index,p=u.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,M=p.count>=65535?zr:Br,_=new M(Math.ceil(y/3)*6,1),S=_.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,C=0;w<y;w+=3){let A=x[w+0],U=x[w+1],D=x[w+2];S[C++]=A,S[C++]=U,S[C++]=U,S[C++]=D,S[C++]=D,S[C++]=A}}else{m=p.version;for(let x=0,w=0;x<y;x+=3){let C=x+0,A=x+1,U=x+2;S[w++]=C,S[w++]=A,S[w++]=A,S[w++]=U,S[w++]=U,S[w++]=C}}_.version=m;let b=r.get(u);b&&t.remove(b),r.set(u,_)}function g(u){let v=r.get(u);if(v){let p=u.index;p!==null&&v.version<p.version&&f(u)}else f(u);return r.get(u)}function d(){for(let u in i){let v=i[u].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:g,dispose:d}}function Bx(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,g){s.drawElements(n,g,r,f*o),e.update(g,n,1)}function c(f,g,d){d!==0&&(s.drawElementsInstanced(n,g,r,f*o,d),e.update(g,n,d))}function h(f,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=g[p];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function kx(s,t,e){let n=new WeakMap,i=new ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,g=n.get(a);if(g===void 0||g.count!==f){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let d=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),u===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*f),x=new Ur(b,_,S,f);x.type=An,x.needsUpdate=!0;let w=M*4;for(let A=0;A<f;A++){let U=p[A],D=m[A],I=y[A],N=_*S*4*A;for(let F=0;F<U.count;F++){let H=F*w;d===!0&&(i.fromBufferAttribute(U,F),b[N+H+0]=i.x,b[N+H+1]=i.y,b[N+H+2]=i.z,b[N+H+3]=0),u===!0&&(i.fromBufferAttribute(D,F),b[N+H+4]=i.x,b[N+H+5]=i.y,b[N+H+6]=i.z,b[N+H+7]=0),v===!0&&(i.fromBufferAttribute(I,F),b[N+H+8]=i.x,b[N+H+9]=i.y,b[N+H+10]=i.z,b[N+H+11]=I.itemSize===4?i.w:1)}}g={count:f,texture:x,size:new Et(_,S)},n.set(a,g),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let u=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:r}}function Vx(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,g=t.get(c,f);if(r.get(g)!==h&&(t.update(g),r.set(g,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return g}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Gx={[_h]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Hx(s,t,e,n,i,r){let o=new un(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new le(h,f),d=new ns(-1,1,1,-1,0,1),u=null,v=null,p=!1,m,y=null,M=[],_=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let x=o.width,w=o.height;M.length>0&&a===null&&(a=new un(x,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ai(x,w),r===!0&&(c.format=Si,c.type=_s)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let U=M[A];U.setSize&&U.setSize(x,w),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Mi&&M.length===0)return!1;if(y=x,x!==null){let w=x.width,C=x.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Mi,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let C=o,A=a;for(let U=0;U<M.length;U++){let D=M[U];D.enabled!==!1&&(D.render(b,A,C,w),D.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(u!==b.outputColorSpace||v!==b.toneMapping){u=b.outputColorSpace,v=b.toneMapping,f.defines={},Ce.getTransfer(u)===De&&(f.defines.SRGB_TRANSFER="");let U=Gx[v];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(g,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Tf=new Tn,Af=new ai(1,1),Ef=new Hr(1),Cf=new Ur,Rf=new Na,If=new Gr,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=sf[i];if(r===void 0&&(r=new Float32Array(i),sf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function an(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ql(s,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function Yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function Zx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;lf.set(n),s.uniformMatrix2fv(this.addr,!1,lf),ln(e,n)}}function Jx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;af.set(n),s.uniformMatrix3fv(this.addr,!1,af),ln(e,n)}}function $x(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;of.set(n),s.uniformMatrix4fv(this.addr,!1,of),ln(e,n)}}function Kx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function ev(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function Yl(s){return s.version===0&&(s.compareFunction=Bh,s.needsUpdate=!0),s}function rv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Yl(Af):r=Tf,e.setTexture2D(t||r,i)}function ov(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Rf,i)}function av(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Yl(Ef):r=If,e.setTextureCube(t||r,i)}function lv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cf,i)}function cv(s){switch(s){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(s,t){s.uniform1fv(this.addr,t)}function uv(s,t){let e=ar(t,this.size,2);s.uniform2fv(this.addr,e)}function dv(s,t){let e=ar(t,this.size,3);s.uniform3fv(this.addr,e)}function fv(s,t){let e=ar(t,this.size,4);s.uniform4fv(this.addr,e)}function pv(s,t){let e=ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mv(s,t){let e=ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gv(s,t){let e=ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xv(s,t){s.uniform1iv(this.addr,t)}function vv(s,t){s.uniform2iv(this.addr,t)}function yv(s,t){s.uniform3iv(this.addr,t)}function _v(s,t){s.uniform4iv(this.addr,t)}function Mv(s,t){s.uniform1uiv(this.addr,t)}function Sv(s,t){s.uniform2uiv(this.addr,t)}function bv(s,t){s.uniform3uiv(this.addr,t)}function wv(s,t){s.uniform4uiv(this.addr,t)}function Tv(s,t,e){let n=this.cache,i=t.length,r=ql(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Yl(Af):o=Tf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Av(s,t,e){let n=this.cache,i=t.length,r=ql(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Rf,r[o])}function Ev(s,t,e){let n=this.cache,i=t.length,r=ql(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Yl(Ef):o=If;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Cv(s,t,e){let n=this.cache,i=t.length,r=ql(e,i);an(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Cf,r[o])}function Rv(s){switch(s){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Cv}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function cf(s,t){s.seq.push(t),s.map[t.id]=t}function Iv(s,t,e){let n=s.name,i=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cf(e,c===void 0?new Jh(a,s,t):new $h(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Kh(a),cf(e,f)),e=f}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Iv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function hf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Pv=37297,Lv=0;function Nv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var uf=new de;function Dv(s){Ce._getMatrix(uf,Ce.workingColorSpace,s);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(s)){case Lr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function df(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nv(s.getShaderSource(t),a)}else return r}function Uv(s,t){let e=Dv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fv={[_h]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[wh]:"Custom"};function Ov(s,t){let e=Fv[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new V;function Bv(){Ce.getLuminanceCoefficients(Vl);let s=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function kv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function vo(s){return s!==""}function ff(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(s){return s.replace(Gv,Hv)}function Hv(s,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(s){return s.replace(Wv,Xv)}function Xv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var qv={[oo]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function Yv(s){return qv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[is]:"ENVMAP_MODE_REFRACTION"};function Jv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Zv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $v={[yh]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function Kv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":$v[s.combine]||"ENVMAP_BLENDING_NONE"}function jv(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jv(e),f=Kv(e),g=zv(e),d=kv(r),u=i.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(v=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Se.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=jh(o),o=ff(o,e),o=pf(o,e),a=jh(a),a=ff(a,e),a=pf(a,e),o=mf(o),a=mf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Re?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Re?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+o,M=m+p+a,_=hf(i,i.VERTEX_SHADER,y),S=hf(i,i.FRAGMENT_SHADER,M);i.attachShader(u,_),i.attachShader(u,S),e.index0AttributeName!==void 0?i.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function b(A){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(u)||"",D=i.getShaderInfoLog(_)||"",I=i.getShaderInfoLog(S)||"",N=U.trim(),F=D.trim(),H=I.trim(),k=!0,T=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,_,S);else{let B=df(i,_,"vertex"),P=df(i,S,"fragment");ae("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+B+`
`+P)}else N!==""?ce("WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(T=!1);T&&(A.diagnostics={runnable:k,programLog:N,vertexShader:{log:F,prefix:v},fragmentShader:{log:H,prefix:p}})}i.deleteShader(_),i.deleteShader(S),x=new rr(i,u),w=Vv(i,u)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(u,Pv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=S,this}var Qv=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function ty(s){return s===ss||s===mo||s===go}function ey(s,t,e,n,i,r){let o=new Fr,a=new Qh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,w,C,A,U,D){let I=A.fog,N=U.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||F,H),T=g[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&ce("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let P=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=P!==void 0?P.length:0,K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let Q,W,$,st;if(T){let Nt=wi[T];Q=Nt.vertexShader,W=Nt.fragmentShader}else{Q=x.vertexShader,W=x.fragmentShader;let Nt=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,Nt,re),$=Nt.id,st=re.id}let xt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),St=U.isInstancedMesh===!0,Zt=U.isBatchedMesh===!0,yt=!!x.map,Vt=!!x.matcap,Qt=!!k,J=Qt&&k.isPMREMTexture===!0,it=!!x.aoMap,ht=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,Xt=!!x.displacementMap,Gt=!!x.emissiveMap,fe=!!x.metalnessMap,ue=!!x.roughnessMap,ve=x.anisotropy>0,X=x.clearcoat>0,We=x.diffuseRoughness>0,ge=x.dispersion>0,Ee=x.retroreflectivity>0,Mt=x.iridescence>0,Le=x.sheen>0,Ut=x.transmission>0,ie=ve&&!!x.anisotropyMap,L=X&&!!x.clearcoatMap,E=X&&!!x.clearcoatNormalMap,j=X&&!!x.clearcoatRoughnessMap,mt=We&&!!x.diffuseRoughnessMap,ut=Mt&&!!x.iridescenceMap,Ct=Mt&&!!x.iridescenceThicknessMap,ft=Le&&!!x.sheenColorMap,at=Le&&!!x.sheenRoughnessMap,lt=!!x.specularMap,wt=!!x.specularColorMap,kt=!!x.specularIntensityMap,z=Ut&&!!x.transmissionMap,nt=Ut&&!!x.thicknessMap,vt=!!x.gradientMap,bt=!!x.alphaMap,Rt=x.alphaTest>0,Ft=!!x.alphaHash,te=!!x.extensions,gt=Mi;x.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(gt=s.toneMapping);let pe=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Wt={shaderID:T,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:W,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Zt,batchingColor:Zt&&U._colorsTexture!==null,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:Vt,envMap:Qt,envMapMode:Qt&&k.mapping,envMapPMREM:J,envMapMaxLod:J?pe.length-1:null,envMapSize:J?pe[0].width:null,aoMap:it,lightMap:ht,bumpMap:At,normalMap:_t,displacementMap:Xt,emissiveMap:Gt,normalMapObjectSpace:_t&&x.normalMapType===Nd,normalMapTangentSpace:_t&&x.normalMapType===Uh,packedNormalMap:_t&&x.normalMapType===Uh&&ty(x.normalMap.format),metalnessMap:fe,roughnessMap:ue,anisotropy:ve,anisotropyMap:ie,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:We,diffuseRoughnessMap:mt,dispersion:ge,retroreflection:Ee,iridescence:Mt,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:Le,sheenColorMap:ft,sheenRoughnessMap:at,specularMap:lt,specularColorMap:wt,specularIntensityMap:kt,transmission:Ut,transmissionMap:z,thicknessMap:nt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===er&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:Rt,alphaHash:Ft,combine:x.combine,mapUv:yt&&d(x.map.channel),aoMapUv:it&&d(x.aoMap.channel),lightMapUv:ht&&d(x.lightMap.channel),bumpMapUv:At&&d(x.bumpMap.channel),normalMapUv:_t&&d(x.normalMap.channel),displacementMapUv:Xt&&d(x.displacementMap.channel),emissiveMapUv:Gt&&d(x.emissiveMap.channel),metalnessMapUv:fe&&d(x.metalnessMap.channel),roughnessMapUv:ue&&d(x.roughnessMap.channel),anisotropyMapUv:ie&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(x.sheenRoughnessMap.channel),specularMapUv:lt&&d(x.specularMap.channel),specularColorMapUv:wt&&d(x.specularColorMap.channel),specularIntensityMapUv:kt&&d(x.specularIntensityMap.channel),transmissionMapUv:z&&d(x.transmissionMap.channel),thicknessMapUv:nt&&d(x.thicknessMap.channel),alphaMapUv:bt&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||ve),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(yt||bt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:K,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&Ce.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===me,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let w=g[x.type],C;if(w){let A=wi[w];C=$d.clone(A.uniforms)}else C=x.uniforms;return C}function M(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new jv(s,w,x,i),c.push(C),h.set(w,C)),C}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function ny(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function iy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function a(g,d,u,v,p,m){let y=s[t];return y===void 0?(y={id:g.id,object:g,geometry:d,material:u,materialVariant:o(g),groupOrder:v,renderOrder:g.renderOrder,z:p,group:m},s[t]=y):(y.id=g.id,y.object=g,y.geometry=d,y.material=u,y.materialVariant=o(g),y.groupOrder=v,y.renderOrder=g.renderOrder,y.z=p,y.group=m),t++,y}function l(g,d,u,v,p,m,y){y.reversedDepth===!0&&(p=-p);let M=a(g,d,u,v,p,m);u.transmission>0?n.push(M):u.transparent===!0?i.push(M):e.push(M)}function c(g,d,u,v,p,m){let y=a(g,d,u,v,p,m);u.transmission>0?n.unshift(y):u.transparent===!0?i.unshift(y):e.unshift(y)}function h(g,d){e.length>1&&e.sort(g||iy),n.length>1&&n.sort(d||xf),i.length>1&&i.sort(d||xf)}function f(){for(let g=t,d=s.length;g<d;g++){let u=s[g];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function sy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new vf,s.set(n,[o])):i>=r.length?(o=new vf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ry(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new _e};break;case"SpotLight":e={position:new V,direction:new V,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function oy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ay=0;function ly(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cy(s){let t=new ry,e=oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,r=new he,o=new he;function a(c){let h=0,f=0,g=0,d=0,u=0,v=0,p=0,m=0,y=0,M=0,_=0,S=0,b=0,x=0,w=0,C=0;c.sort(ly);for(let U=0,D=c.length;U<D;U++){let I=c[U],N=I.color,F=I.intensity,H=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ss?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*F,f+=N.g*F,g+=N.b*F;else if(I.isSunLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,P=e.get(I);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[u]=P,n.sunShadowMap[u]=k;let Z=B.getViewportCount();for(let K=0;K<Z;K++)n.sunShadowMatrix[v+K]=B.getMatrix(K),n.sunShadowCascade[v+K]=B._cascadeData[K];v+=Z,u++}n.sun[d]=T,d++}else if(I.isDirectionalLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,P=e.get(I);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=T,p++}else if(I.isSpotLight){let T=t.get(I);T.position.setFromMatrixPosition(I.matrixWorld),T.color.copy(N).multiplyScalar(F),T.distance=H,T.coneCos=Math.cos(I.angle),T.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),T.decay=I.decay,n.spot[y]=T;let B=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,B.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=B.matrix,I.castShadow){let P=e.get(I);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,n.spotShadow[y]=P,n.spotShadowMap[y]=k,x++}y++}else if(I.isRectAreaLight){let T=t.get(I);T.color.copy(N).multiplyScalar(F),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=T,M++}else if(I.isPointLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),T.distance=I.distance,T.decay=I.decay,I.castShadow){let B=I.shadow,P=e.get(I);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,P.shadowCameraNear=B.camera.near,P.shadowCameraFar=B.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=T,m++}else if(I.isHemisphereLight){let T=t.get(I);T.skyColor.copy(I.color).multiplyScalar(F),T.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[_]=T,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=g;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==_||A.numSunShadows!==u||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=p,A.pointLength=m,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=_,A.numSunShadows=u,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=w,n.version=ay++)}function l(c,h){let f=0,g=0,d=0,u=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let S=n.directional[g];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),g++}else if(_.isSpotLight){let S=n.spot[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),u++}else if(_.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function yf(s){let t=new cy(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,g)=>f.priority-g.priority||f.id-g.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hy(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new yf(s),t.set(i,[a])):r>=o.length?(a=new yf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`,fy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],py=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],_f=new he,xo=new V,Yh=new V;function my(s,t,e){let n=new zi,i=new Et,r=new Et,o=new ke,a=new Ha,l=new Wa,c={},h=e.maxTextureSize,f={[_i]:fn,[fn]:_i,[me]:me},g=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let u=new Te;u.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(u,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(b,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===hd&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),D=s.state;D.setBlending(vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=b.length;N<F;N++){let H=b[N],k=H.shadow;if(k===void 0){ce("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let T=k.getFrameExtents();i.multiply(T),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/T.x),i.x=r.x*T.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/T.y),i.y=r.y*T.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===tr){if(H.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new un(i.x,i.y,{format:ss,type:Wn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new ai(i.x,i.y,An),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe}else H.isPointLight?(k.map=new yo(i.x),k.map.depthTexture=new Hr(i.x,Hn)):(k.map=new un(i.x,i.y),k.map.depthTexture=new ai(i.x,i.y,Hn)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=xi,this.type===oo?(k.map.depthTexture.compareFunction=B?Oh:Fh,k.map.depthTexture.minFilter=Qe,k.map.depthTexture.magFilter=Qe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let P=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,w);let Z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let K=0;K<P;K++){let Q=k.getCamera(K);if(H.isPointLight){let W=k.camera,$=k.matrix,st=H.distance||W.far;st!==W.far&&(W.far=st,W.updateProjectionMatrix()),xo.setFromMatrixPosition(H.matrixWorld),W.position.copy(xo),Yh.copy(W.position),Yh.add(fy[K]),W.up.copy(py[K]),W.lookAt(Yh),W.updateMatrixWorld(),$.makeTranslation(-xo.x,-xo.y,-xo.z),_f.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(_f,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,K),s.clear();else{K===0&&(s.setRenderTarget(k.map),s.clear());let W=k.getViewport(K);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(o)}n=k.getFrustum(K),_(x,w,Q,H,Z,this.type)}k.isPointLightShadow!==!0&&this.type===tr&&y(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,A,U)};function y(b,x){let w=t.update(v);g.defines.VSM_SAMPLES!==b.blurSamples&&(g.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(i.x,i.y,{format:ss,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),g.uniforms.shadow_pass.value=b.map.depthTexture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,w,g,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,w,d,v,null)}function M(b,x,w,C){let A=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)A=U;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,I=x.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let F=N[I];F===void 0&&(F=A.clone(),N[I]=F,x.addEventListener("dispose",S)),A=F}if(A.visible=x.visible,A.wireframe=x.wireframe,C===tr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=w}return A}function _(b,x,w,C,A,U){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let N=t.update(b),F=b.material;if(Array.isArray(F)){let H=N.groups;for(let k=0,T=H.length;k<T;k++){let B=H[k],P=F[B.materialIndex];if(P&&P.visible){let Z=M(b,P,C,U);b.onBeforeShadow(s,b,x,w,N,Z,B),s.renderBufferDirect(w,null,N,Z,b,B),b.onAfterShadow(s,b,x,w,N,Z,B)}}}else if(F.visible){let H=M(b,F,C,U);b.onBeforeShadow(s,b,x,w,N,H,null),s.renderBufferDirect(w,null,N,H,b,null),b.onAfterShadow(s,b,x,w,N,H,null)}}let I=b.children;for(let N=0,F=I.length;N<F;N++)_(I[N],x,w,C,A,U)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function gy(s,t){function e(){let z=!1,nt=new ke,vt=null,bt=new ke(0,0,0,0);return{setMask:function(Rt){vt!==Rt&&!z&&(s.colorMask(Rt,Rt,Rt,Rt),vt=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,Ft,te,gt,pe){pe===!0&&(Rt*=gt,Ft*=gt,te*=gt),nt.set(Rt,Ft,te,gt),bt.equals(nt)===!1&&(s.clearColor(Rt,Ft,te,gt),bt.copy(nt))},reset:function(){z=!1,vt=null,bt.set(-1,0,0,0)}}}function n(){let z=!1,nt=!1,vt=null,bt=null,Rt=null;return{setReversed:function(Ft){if(nt!==Ft){let te=t.get("EXT_clip_control");Ft?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),nt=Ft;let gt=Rt;Rt=null,this.setClear(gt)}},getReversed:function(){return nt},setTest:function(Ft){Ft?ct(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Ft){vt!==Ft&&!z&&(s.depthMask(Ft),vt=Ft)},setFunc:function(Ft){if(nt&&(Ft=Wd[Ft]),bt!==Ft){switch(Ft){case _a:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case wa:s.depthFunc(s.GEQUAL);break;case Ta:s.depthFunc(s.GREATER);break;case Aa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=Ft}},setLocked:function(Ft){z=Ft},setClear:function(Ft){Rt!==Ft&&(Rt=Ft,nt&&(Ft=1-Ft),s.clearDepth(Ft))},reset:function(){z=!1,vt=null,bt=null,Rt=null,nt=!1}}}function i(){let z=!1,nt=null,vt=null,bt=null,Rt=null,Ft=null,te=null,gt=null,pe=null;return{setTest:function(Wt){z||(Wt?ct(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Wt){nt!==Wt&&!z&&(s.stencilMask(Wt),nt=Wt)},setFunc:function(Wt,Nt,re){(vt!==Wt||bt!==Nt||Rt!==re)&&(s.stencilFunc(Wt,Nt,re),vt=Wt,bt=Nt,Rt=re)},setOp:function(Wt,Nt,re){(Ft!==Wt||te!==Nt||gt!==re)&&(s.stencilOp(Wt,Nt,re),Ft=Wt,te=Nt,gt=re)},setLocked:function(Wt){z=Wt},setClear:function(Wt){pe!==Wt&&(s.clearStencil(Wt),pe=Wt)},reset:function(){z=!1,nt=null,vt=null,bt=null,Rt=null,Ft=null,te=null,gt=null,pe=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},g={},d=new WeakMap,u=[],v=null,p=!1,m=null,y=null,M=null,_=null,S=null,b=null,x=null,w=new _e(0,0,0),C=0,A=!1,U=null,D=null,I=null,N=null,F=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,T=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=T>=1):B.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=T>=2);let P=null,Z={},K=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),W=new ke().fromArray(K),$=new ke().fromArray(Q);function st(z,nt,vt,bt){let Rt=new Uint8Array(4),Ft=s.createTexture();s.bindTexture(z,Ft),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<vt;te++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(nt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return Ft}let xt={};xt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(Xs),_t(!1),Xt(ph),ct(s.CULL_FACE),ht(vs);function ct(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function St(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Zt(z,nt){return z===s.FRAMEBUFFER?g[s.DRAW_FRAMEBUFFER]===nt&&g[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),g[s.DRAW_FRAMEBUFFER]=nt,g[s.READ_FRAMEBUFFER]=nt,!0):g[z]===nt?!1:(s.bindFramebuffer(z,nt),g[z]=nt,!0)}function yt(z){return z===s.FRAMEBUFFER&&(z=s.DRAW_FRAMEBUFFER),g[z]||null}function Vt(z,nt){let vt=u,bt=!1;if(z){vt=d.get(nt),vt===void 0&&(vt=[],d.set(nt,vt));let Rt=z.textures;if(vt.length!==Rt.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let Ft=0,te=Rt.length;Ft<te;Ft++)vt[Ft]=s.COLOR_ATTACHMENT0+Ft;vt.length=Rt.length,bt=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,bt=!0);bt&&s.drawBuffers(vt)}function Qt(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let J={[ys]:s.FUNC_ADD,[dd]:s.FUNC_SUBTRACT,[fd]:s.FUNC_REVERSE_SUBTRACT};J[pd]=s.MIN,J[md]=s.MAX;let it={[gd]:s.ZERO,[xd]:s.ONE,[vd]:s.SRC_COLOR,[xh]:s.SRC_ALPHA,[wd]:s.SRC_ALPHA_SATURATE,[Sd]:s.DST_COLOR,[_d]:s.DST_ALPHA,[yd]:s.ONE_MINUS_SRC_COLOR,[vh]:s.ONE_MINUS_SRC_ALPHA,[bd]:s.ONE_MINUS_DST_COLOR,[Md]:s.ONE_MINUS_DST_ALPHA,[Td]:s.CONSTANT_COLOR,[Ad]:s.ONE_MINUS_CONSTANT_COLOR,[Ed]:s.CONSTANT_ALPHA,[Cd]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(z,nt,vt,bt,Rt,Ft,te,gt,pe,Wt){if(z===vs){p===!0&&(St(s.BLEND),p=!1);return}if(p===!1&&(ct(s.BLEND),p=!0),z!==ud){if(z!==m||Wt!==A){if((y!==ys||S!==ys)&&(s.blendEquation(s.FUNC_ADD),y=ys,S=ys),Wt)switch(z){case er:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ao:s.blendFunc(s.ONE,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ae("WebGLState: Invalid blending: ",z);break}else switch(z){case er:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mh:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",z);break}M=null,_=null,b=null,x=null,w.set(0,0,0),C=0,m=z,A=Wt}return}Rt=Rt||nt,Ft=Ft||vt,te=te||bt,(nt!==y||Rt!==S)&&(s.blendEquationSeparate(J[nt],J[Rt]),y=nt,S=Rt),(vt!==M||bt!==_||Ft!==b||te!==x)&&(s.blendFuncSeparate(it[vt],it[bt],it[Ft],it[te]),M=vt,_=bt,b=Ft,x=te),(gt.equals(w)===!1||pe!==C)&&(s.blendColor(gt.r,gt.g,gt.b,pe),w.copy(gt),C=pe),m=z,A=!1}function At(z,nt){z.side===me?St(s.CULL_FACE):ct(s.CULL_FACE);let vt=z.side===fn;nt&&(vt=!vt),_t(vt),z.blending===er&&z.transparent===!1?ht(vs):ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let bt=z.stencilWrite;a.setTest(bt),bt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(z){U!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),U=z)}function Xt(z){z!==ld?(ct(s.CULL_FACE),z!==D&&(z===ph?s.cullFace(s.BACK):z===cd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),D=z}function Gt(z){z!==I&&(k&&s.lineWidth(z),I=z)}function fe(z,nt,vt){z?(ct(s.POLYGON_OFFSET_FILL),(N!==nt||F!==vt)&&(N=nt,F=vt,o.getReversed()&&(nt=-nt,vt=-vt),s.polygonOffset(nt,vt))):St(s.POLYGON_OFFSET_FILL)}function ue(z){z?ct(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function ve(z){z===void 0&&(z=s.TEXTURE0+H-1),P!==z&&(s.activeTexture(z),P=z)}function X(z,nt,vt){vt===void 0&&(P===null?vt=s.TEXTURE0+H-1:vt=P);let bt=Z[vt];bt===void 0&&(bt={type:void 0,texture:void 0},Z[vt]=bt),(bt.type!==z||bt.texture!==nt)&&(P!==vt&&(s.activeTexture(vt),P=vt),s.bindTexture(z,nt||xt[z]),bt.type=z,bt.texture=nt)}function We(){let z=Z[P];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ge(){try{s.compressedTexImage2D(...arguments)}catch(z){ae("WebGLState:",z)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(z){ae("WebGLState:",z)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(z){ae("WebGLState:",z)}}function Le(){try{s.texSubImage3D(...arguments)}catch(z){ae("WebGLState:",z)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(z){ae("WebGLState:",z)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(z){ae("WebGLState:",z)}}function L(){try{s.texStorage2D(...arguments)}catch(z){ae("WebGLState:",z)}}function E(){try{s.texStorage3D(...arguments)}catch(z){ae("WebGLState:",z)}}function j(){try{s.texImage2D(...arguments)}catch(z){ae("WebGLState:",z)}}function mt(){try{s.texImage3D(...arguments)}catch(z){ae("WebGLState:",z)}}function ut(z){return f[z]!==void 0?f[z]:s.getParameter(z)}function Ct(z,nt){f[z]!==nt&&(s.pixelStorei(z,nt),f[z]=nt)}function ft(z){W.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),W.copy(z))}function at(z){$.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),$.copy(z))}function lt(z,nt){let vt=c.get(nt);vt===void 0&&(vt=new WeakMap,c.set(nt,vt));let bt=vt.get(z);bt===void 0&&(bt=s.getUniformBlockIndex(nt,z.name),s.uniformBlockBinding(nt,bt,bt),vt.set(z,bt))}function wt(z,nt,vt){let Rt=c.get(nt).get(z);l[Rt]!==vt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Rt,vt),l[Rt]=vt)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},P=null,Z={},g={},l={},d=new WeakMap,u=[],v=null,p=!1,m=null,y=null,M=null,_=null,S=null,b=null,x=null,w=new _e(0,0,0),C=0,A=!1,U=null,D=null,I=null,N=null,F=null,W.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:St,bindFramebuffer:Zt,getBoundFramebuffer:yt,drawBuffers:Vt,useProgram:Qt,setBlending:ht,setMaterial:At,setFlipSided:_t,setCullFace:Xt,setLineWidth:Gt,setPolygonOffset:fe,setScissorTest:ue,activeTexture:ve,bindTexture:X,unbindTexture:We,compressedTexImage2D:ge,compressedTexImage3D:Ee,texImage2D:j,texImage3D:mt,pixelStorei:Ct,getParameter:ut,updateUBOMapping:lt,uniformBlockBinding:wt,texStorage2D:L,texStorage3D:E,texSubImage2D:Mt,texSubImage3D:Le,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ie,scissor:ft,viewport:at,reset:kt}}function xy(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,g,d=new WeakMap,u=new Set,v=new FinalizationRegistry(L=>u.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return p?new OffscreenCanvas(L,E):Dr("canvas")}function y(L,E,j){let mt=1,ut=ie(L);if((ut.width>j||ut.height>j)&&(mt=j/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ct=Math.floor(mt*ut.width),ft=Math.floor(mt*ut.height);g===void 0&&(g=m(Ct,ft));let at=E?m(Ct,ft):g;return at.width=Ct,at.height=ft,at.getContext("2d").drawImage(L,0,0,Ct,ft),ce("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Ct+"x"+ft+")."),at}else return"data"in L&&ce("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function M(L){return L.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){s.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(L,E,j,mt,ut,Ct=!1){if(L!==null){if(s[L]!==void 0)return s[L];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft;mt&&(ft=t.get("EXT_texture_norm16"),ft||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===s.RED&&(j===s.FLOAT&&(at=s.R32F),j===s.HALF_FLOAT&&(at=s.R16F),j===s.UNSIGNED_BYTE&&(at=s.R8),j===s.UNSIGNED_SHORT&&ft&&(at=ft.R16_EXT),j===s.SHORT&&ft&&(at=ft.R16_SNORM_EXT)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.R8UI),j===s.UNSIGNED_SHORT&&(at=s.R16UI),j===s.UNSIGNED_INT&&(at=s.R32UI),j===s.BYTE&&(at=s.R8I),j===s.SHORT&&(at=s.R16I),j===s.INT&&(at=s.R32I)),E===s.RG&&(j===s.FLOAT&&(at=s.RG32F),j===s.HALF_FLOAT&&(at=s.RG16F),j===s.UNSIGNED_BYTE&&(at=s.RG8),j===s.UNSIGNED_SHORT&&ft&&(at=ft.RG16_EXT),j===s.SHORT&&ft&&(at=ft.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RG8UI),j===s.UNSIGNED_SHORT&&(at=s.RG16UI),j===s.UNSIGNED_INT&&(at=s.RG32UI),j===s.BYTE&&(at=s.RG8I),j===s.SHORT&&(at=s.RG16I),j===s.INT&&(at=s.RG32I)),E===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RGB8UI),j===s.UNSIGNED_SHORT&&(at=s.RGB16UI),j===s.UNSIGNED_INT&&(at=s.RGB32UI),j===s.BYTE&&(at=s.RGB8I),j===s.SHORT&&(at=s.RGB16I),j===s.INT&&(at=s.RGB32I)),E===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),j===s.UNSIGNED_INT&&(at=s.RGBA32UI),j===s.BYTE&&(at=s.RGBA8I),j===s.SHORT&&(at=s.RGBA16I),j===s.INT&&(at=s.RGBA32I)),E===s.RGB&&(j===s.UNSIGNED_SHORT&&ft&&(at=ft.RGB16_EXT),j===s.SHORT&&ft&&(at=ft.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),E===s.RGBA){let lt=Ct?Lr:Ce.getTransfer(ut);j===s.FLOAT&&(at=s.RGBA32F),j===s.HALF_FLOAT&&(at=s.RGBA16F),j===s.UNSIGNED_BYTE&&(at=lt===De?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&ft&&(at=ft.RGBA16_EXT),j===s.SHORT&&ft&&(at=ft.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(L,E){let j;return L?E===null||E===Hn||E===_s?j=s.DEPTH24_STENCIL8:E===An?j=s.DEPTH32F_STENCIL8:E===nr&&(j=s.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===_s?j=s.DEPTH_COMPONENT24:E===An?j=s.DEPTH_COMPONENT32F:E===nr&&(j=s.DEPTH_COMPONENT16),j}function w(L,E){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Oe&&L.minFilter!==Qe?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function C(L){let E=new WeakRef(L);n.get(L).__ref=E,u.add(E),v.register(L,E,E)}function A(L){let E=n.get(L).__ref;E!==void 0&&(u.delete(E),v.unregister(E))}function U(L){I(L.target)}function D(L){N(L.target)}function I(L){L.removeEventListener("dispose",U),A(L),H(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",D),A(L),T(L)}function F(){for(let L of u){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):I(E))}u.clear(),f.clear()}function H(L){let E=n.get(L);if(E.__webglInit===void 0)return;let j=L.source,mt=d.get(j);if(mt){let ut=mt[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&k(L),Object.keys(mt).length===0&&d.delete(j)}n.remove(L)}function k(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let j=L.source,mt=d.get(j);delete mt[E.__cacheKey],o.memory.textures--}function T(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&I(j),L.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let Ct=0;Ct<E.__webglFramebuffer[ut].length;Ct++)s.deleteFramebuffer(E.__webglFramebuffer[ut][Ct]);else s.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)s.deleteFramebuffer(E.__webglFramebuffer[ut]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let mt=L.textures;for(let ut=0,Ct=mt.length;ut<Ct;ut++){let ft=n.get(mt[ut]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(mt[ut])}n.remove(L)}let B=0;function P(){B=0}function Z(){return B}function K(L){B=L}function Q(){let L=B;return L>=i.maxTextures&&ce("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,L}function W(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function $(L,E){let j=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let mt=L.image;if(mt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(j,L,E);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function st(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ht(j,L,E);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function xt(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ht(j,L,E);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function ct(L,E){let j=n.get(L);if(L.version>0&&j.__version!==L.version){At(j,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}let St={[Ea]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[Ca]:s.MIRRORED_REPEAT},Zt={[Oe]:s.NEAREST,[nl]:s.NEAREST_MIPMAP_NEAREST,[Ch]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[Pd]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},yt={[Ud]:s.NEVER,[Bh]:s.ALWAYS,[Fd]:s.LESS,[Fh]:s.LEQUAL,[Od]:s.EQUAL,[Oh]:s.GEQUAL,[Bd]:s.GREATER,[zd]:s.NOTEQUAL};function Vt(L,E){let j=E.magFilter,mt=E.minFilter;if(E.type===An&&E.format!==xi&&E.format!==Si&&t.has("OES_texture_float_linear")===!1&&((j!==Oe||mt!==Oe&&mt!==nl)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Oe,mt=mt!==Oe&&mt!==Qe&&E.mipmaps.length>0?nl:Oe),s.texParameteri(L,s.TEXTURE_WRAP_S,St[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,St[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,St[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Zt[j]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Zt[mt]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Oe||E.minFilter!==Ch&&E.minFilter!==Ln||E.type===An&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Qt(L,E){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",U),C(E));let mt=E.source,ut=d.get(mt);ut===void 0&&(ut={},d.set(mt,ut));let Ct=W(E);if(Ct!==L.__cacheKey){ut[Ct]===void 0&&(ut[Ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ut[Ct].usedTimes++;let ft=ut[L.__cacheKey];ft!==void 0&&(ut[L.__cacheKey].usedTimes--,ft.usedTimes===0&&k(E)),L.__cacheKey=Ct,L.__webglTexture=ut[Ct].texture}return j}function J(L,E,j){return Math.floor(Math.floor(L/j)/E)}function it(L,E,j,mt){let Ct=L.updateRanges;if(Ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,j,mt,E.data);else{Ct.sort((kt,z)=>kt.start-z.start);let ft=0;for(let kt=1;kt<Ct.length;kt++){let z=Ct[ft],nt=Ct[kt],vt=z.start+z.count,bt=J(nt.start,E.width,4),Rt=J(z.start,E.width,4);nt.start<=vt+1&&bt===Rt&&J(nt.start+nt.count-1,E.width,4)===bt?z.count=Math.max(z.count,nt.start+nt.count-z.start):(++ft,Ct[ft]=nt)}Ct.length=ft+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),lt=e.getParameter(s.UNPACK_SKIP_PIXELS),wt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let kt=0,z=Ct.length;kt<z;kt++){let nt=Ct[kt],vt=Math.floor(nt.start/4),bt=Math.ceil(nt.count/4),Rt=vt%E.width,Ft=Math.floor(vt/E.width),te=bt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(s.TEXTURE_2D,0,Rt,Ft,te,gt,j,mt,E.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function ht(L,E,j){let mt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=s.TEXTURE_3D);let ut=Qt(L,E),Ct=E.source;e.bindTexture(mt,L.__webglTexture,s.TEXTURE0+j);let ft=n.get(Ct);if(Ct.version!==ft.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let gt=Ce.getPrimaries(Ce.workingColorSpace),pe=E.colorSpace===Vi?null:Ce.getPrimaries(E.colorSpace),Wt=E.colorSpace===Vi||gt===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let lt=y(E.image,!1,i.maxTextureSize);lt=Ut(E,lt);let wt=r.convert(E.format,E.colorSpace),kt=r.convert(E.type),z=b(E.internalFormat,wt,kt,E.normalized,E.colorSpace,E.isVideoTexture);Vt(mt,E);let nt,vt=E.mipmaps,bt=E.isVideoTexture!==!0,Rt=ft.__version===void 0||ut===!0,Ft=Ct.dataReady,te=w(E,lt);if(E.isDepthTexture)z=x(E.format===Si,E.type),Rt&&(bt?e.texStorage2D(s.TEXTURE_2D,1,z,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,z,lt.width,lt.height,0,wt,kt,null));else if(E.isDataTexture)if(vt.length>0){bt&&Rt&&e.texStorage2D(s.TEXTURE_2D,te,z,vt[0].width,vt[0].height);for(let gt=0,pe=vt.length;gt<pe;gt++)nt=vt[gt],bt?Ft&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,nt.width,nt.height,wt,kt,nt.data):e.texImage2D(s.TEXTURE_2D,gt,z,nt.width,nt.height,0,wt,kt,nt.data);E.generateMipmaps=!1}else bt?(Rt&&e.texStorage2D(s.TEXTURE_2D,te,z,lt.width,lt.height),Ft&&it(E,lt,wt,kt)):e.texImage2D(s.TEXTURE_2D,0,z,lt.width,lt.height,0,wt,kt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){bt&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,z,vt[0].width,vt[0].height,lt.depth);for(let gt=0,pe=vt.length;gt<pe;gt++)if(nt=vt[gt],E.format!==sn)if(wt!==null)if(bt){if(Ft)if(E.layerUpdates.size>0){let Wt=Xh(nt.width,nt.height,E.format,E.type);for(let Nt of E.layerUpdates){let re=nt.data.subarray(Nt*Wt/nt.data.BYTES_PER_ELEMENT,(Nt+1)*Wt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Nt,nt.width,nt.height,1,wt,re)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,nt.width,nt.height,lt.depth,wt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,z,nt.width,nt.height,lt.depth,0,nt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,nt.width,nt.height,lt.depth,wt,kt,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,z,nt.width,nt.height,lt.depth,0,wt,kt,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{bt&&Rt&&e.texStorage2D(s.TEXTURE_2D,te,z,vt[0].width,vt[0].height);for(let gt=0,pe=vt.length;gt<pe;gt++)nt=vt[gt],E.format!==sn?wt!==null?bt?Ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,nt.width,nt.height,wt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,z,nt.width,nt.height,0,nt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Ft&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,nt.width,nt.height,wt,kt,nt.data):e.texImage2D(s.TEXTURE_2D,gt,z,nt.width,nt.height,0,wt,kt,nt.data)}else if(E.isDataArrayTexture)if(bt){if(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,z,lt.width,lt.height,lt.depth),Ft)if(E.layerUpdates.size>0){let gt=Xh(lt.width,lt.height,E.format,E.type);for(let pe of E.layerUpdates){let Wt=lt.data.subarray(pe*gt/lt.data.BYTES_PER_ELEMENT,(pe+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,lt.width,lt.height,1,wt,kt,Wt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,kt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,z,lt.width,lt.height,lt.depth,0,wt,kt,lt.data);else if(E.isData3DTexture)bt?(Rt&&e.texStorage3D(s.TEXTURE_3D,te,z,lt.width,lt.height,lt.depth),Ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,kt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,z,lt.width,lt.height,lt.depth,0,wt,kt,lt.data);else if(E.isFramebufferTexture){if(Rt)if(bt)e.texStorage2D(s.TEXTURE_2D,te,z,lt.width,lt.height);else{let gt=lt.width,pe=lt.height;for(let Wt=0;Wt<te;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,z,gt,pe,0,wt,kt,null),gt>>=1,pe>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let gt=s.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==gt){gt.appendChild(lt),f.add(E),gt.onpaint=re=>{let Ie=re.changedElements;for(let pn of f)Ie.includes(pn.image)&&(pn.needsUpdate=!0)},gt.requestPaint();return}let pe;try{pe=gt.getElementImageDefaultSize(lt)}catch(re){if(re.name!=="InvalidStateError")throw re;gt.requestPaint();return}let Wt=Math.ceil(pe.width),Nt=Math.ceil(pe.height);if(Wt===0||Nt===0)return;(Rt||L.__width!==Wt||L.__height!==Nt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Wt,Nt,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Wt,L.__height=Nt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,lt,{width:Wt,height:Nt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(bt&&Rt){let gt=ie(vt[0]);e.texStorage2D(s.TEXTURE_2D,te,z,gt.width,gt.height)}for(let gt=0,pe=vt.length;gt<pe;gt++)nt=vt[gt],bt?Ft&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,wt,kt,nt):e.texImage2D(s.TEXTURE_2D,gt,z,wt,kt,nt);E.generateMipmaps=!1}else if(bt){if(Rt){let gt=ie(lt);e.texStorage2D(s.TEXTURE_2D,te,z,gt.width,gt.height)}Ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,kt,lt)}else e.texImage2D(s.TEXTURE_2D,0,z,wt,kt,lt);M(E)&&E.mipmapsAutoUpdate===!0&&_(mt),ft.__version=Ct.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function At(L,E,j){if(E.image.length!==6)return;let mt=Qt(L,E),ut=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let Ct=n.get(ut);if(ut.version!==Ct.__version||mt===!0){e.activeTexture(s.TEXTURE0+j);let ft=Ce.getPrimaries(Ce.workingColorSpace),at=E.colorSpace===Vi?null:Ce.getPrimaries(E.colorSpace),lt=E.colorSpace===Vi||ft===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,kt=E.image[0]&&E.image[0].isDataTexture,z=[];for(let Nt=0;Nt<6;Nt++)!wt&&!kt?z[Nt]=y(E.image[Nt],!0,i.maxCubemapSize):z[Nt]=kt?E.image[Nt].image:E.image[Nt],z[Nt]=Ut(E,z[Nt]);let nt=z[0],vt=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),Rt=b(E.internalFormat,vt,bt,E.normalized,E.colorSpace),Ft=E.isVideoTexture!==!0,te=Ct.__version===void 0||mt===!0,gt=ut.dataReady,pe=w(E,nt);Vt(s.TEXTURE_CUBE_MAP,E);let Wt;if(E.isDepthTexture){if(Rt=x(E.format===Si,E.type),te)if(Ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Rt,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,nt.width,nt.height,0,vt,bt,null)}else if(wt){Ft&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pe,Rt,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){Wt=z[Nt].mipmaps;for(let re=0;re<Wt.length;re++){let Ie=Wt[re];E.format!==sn?vt!==null?Ft?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,0,0,Ie.width,Ie.height,vt,Ie.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,Rt,Ie.width,Ie.height,0,Ie.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,0,0,Ie.width,Ie.height,vt,bt,Ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,Rt,Ie.width,Ie.height,0,vt,bt,Ie.data)}}}else{if(Wt=E.mipmaps,Ft&&te){Wt.length>0&&pe++;let Nt=ie(z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pe,Rt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(kt){Ft?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,z[Nt].width,z[Nt].height,vt,bt,z[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,z[Nt].width,z[Nt].height,0,vt,bt,z[Nt].data);for(let re=0;re<Wt.length;re++){let pn=Wt[re].image[Nt].image;Ft?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,0,0,pn.width,pn.height,vt,bt,pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,Rt,pn.width,pn.height,0,vt,bt,pn.data)}}else{Ft?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,vt,bt,z[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Rt,vt,bt,z[Nt]);for(let re=0;re<Wt.length;re++){let Ie=Wt[re];Ft?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,0,0,vt,bt,Ie.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,Rt,vt,bt,Ie.image[Nt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Ct.__version=ut.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function _t(L,E,j,mt,ut,Ct){let ft=r.convert(j.format,j.colorSpace),at=r.convert(j.type),lt=b(j.internalFormat,ft,at,j.normalized,j.colorSpace),wt=n.get(E),kt=n.get(j);if(kt.__renderTarget=E,!wt.__hasExternalTextures){let z=Math.max(1,E.width>>Ct),nt=Math.max(1,E.height>>Ct);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,Ct,lt,z,nt,E.depth,0,ft,at,null):e.texImage2D(ut,Ct,lt,z,nt,0,ft,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Mt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,ut,kt.__webglTexture,0,Ee(E)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,ut,kt.__webglTexture,Ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(L,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let mt=E.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,Ct=x(E.stencilBuffer,ut),ft=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(E),Ct,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(E),Ct,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,L)}else{let mt=E.textures;for(let ut=0;ut<mt.length;ut++){let Ct=mt[ut],ft=r.convert(Ct.format,Ct.colorSpace),at=r.convert(Ct.type),lt=b(Ct.internalFormat,ft,at,Ct.normalized,Ct.colorSpace);Mt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee(E),lt,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee(E),lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(L,E,j){let mt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(E.depthTexture);ut.__renderTarget=E;let Ct=mt?E.depthTexture.image[0]:E.depthTexture.image;(!ut.__webglTexture||Ct.width!==E.width||Ct.height!==E.height)&&(Ct.width=E.width,Ct.height=E.height,E.depthTexture.needsUpdate=!0),mt?ct(E.depthTexture,0):$(E.depthTexture,0);let ft=ut.__webglTexture,at=Ee(E),lt=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,wt=E.depthTexture.format===Si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===xi)Mt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,lt,ft,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,wt,lt,ft,0);else if(E.depthTexture.format===Si)Mt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,lt,ft,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,wt,lt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(L){let E=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let mt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=mt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let mt=0;mt<6;mt++)Gt(E.__webglFramebuffer[mt],L,mt);else L.texture.mipmaps.length>0?Gt(E.__webglFramebuffer[0],L,0):Gt(E.__webglFramebuffer,L,0);else if(j){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=s.createRenderbuffer(),Xt(E.__webglDepthbuffer[mt],L,!1);else{let ut=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=E.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,Ct)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Xt(E.__webglDepthbuffer,L,!1);else{let ut=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,Ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(L,E,j){let mt=n.get(L);E!==void 0&&_t(mt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&fe(L)}function ve(L){let E=L.texture,j=n.get(L),mt=n.get(E);L.addEventListener("dispose",D),C(L);let ut=L.textures,Ct=L.isWebGLCubeRenderTarget===!0,ft=ut.length>1;if(ft||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=E.version,o.memory.textures++),Ct){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let lt=0;lt<E.mipmaps.length;lt++)j.__webglFramebuffer[at][lt]=s.createFramebuffer()}else j.__webglFramebuffer[at]=s.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)j.__webglFramebuffer[at]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(ft)for(let at=0,lt=ut.length;at<lt;at++){let wt=n.get(ut[at]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Mt(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let lt=ut[at];j.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[at]);let wt=r.convert(lt.format,lt.colorSpace),kt=r.convert(lt.type),z=b(lt.internalFormat,wt,kt,lt.normalized,lt.colorSpace,L.isXRRenderTarget===!0),nt=Ee(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,z,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,j.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)_t(j.__webglFramebuffer[at][lt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else _t(j.__webglFramebuffer[at],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let at=0,lt=ut.length;at<lt;at++){let wt=ut[at],kt=n.get(wt),z=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,kt.__webglTexture),Vt(z,wt),_t(j.__webglFramebuffer,L,wt,s.COLOR_ATTACHMENT0+at,z,0),M(wt)&&_(z)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,mt.__webglTexture),Vt(at,E),E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)_t(j.__webglFramebuffer[lt],L,E,s.COLOR_ATTACHMENT0,at,lt);else _t(j.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,at,0);M(E)?_(at):E.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&fe(L)}function X(L){let E=L.textures;for(let j=0,mt=E.length;j<mt;j++){let ut=E[j];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let Ct=S(L),ft=n.get(ut).__webglTexture;e.bindTexture(Ct,ft),_(Ct),e.unbindTexture()}}}let We=[];function ge(L){if(L.samples>0){if(Mt(L)===!1){let E=L.textures,j=L.width,mt=L.height,ut=s.COLOR_BUFFER_BIT,Ct=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(L),at=E.length>1;if(at)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[wt]);let kt=n.get(E[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,j,mt,0,0,j,mt,ut,s.NEAREST),l===!0&&(We.length=0,We.push(s.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&We.push(Ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,ft.__webglColorRenderbuffer[wt]);let kt=n.get(E[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ee(L){return Math.min(i.maxSamples,L.samples)}function Mt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ut(L,E){let j=L.colorSpace,mt=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ps&&j!==Vi&&(Ce.getTransfer(j)===De?(mt!==sn||ut!==tn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",j)),E}function ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=P,this.getTextureUnits=Z,this.setTextureUnits=K,this.setTexture2D=$,this.setTexture2DArray=st,this.setTexture3D=xt,this.setTextureCube=ct,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Mt,this.dispose=F}function vy(s,t){function e(n,i=Vi){let r,o=Ce.getTransfer(i);if(n===tn)return s.UNSIGNED_BYTE;if(n===sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return s.BYTE;if(n===Ih)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===il)return s.INT;if(n===Hn)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===Wn)return s.HALF_FLOAT;if(n===Nh)return s.ALPHA;if(n===Dh)return s.RGB;if(n===sn)return s.RGBA;if(n===xi)return s.DEPTH_COMPONENT;if(n===Si)return s.DEPTH_STENCIL;if(n===ir)return s.RED;if(n===ol)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===al)return s.RG_INTEGER;if(n===ll)return s.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===mo||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===_l||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===go||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:yy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,g=null,d=null,u=null,v=typeof XRWebGLBinding<"u",p=new eu,m={},y=e.getContextAttributes(),M=null,_=null,S=[],b=[],x=new Et,w=null,C=null,A=new wn;A.viewport=new ke;let U=new wn;U.viewport=new ke;let D=[A,U],I=new el,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=S[W];return $===void 0&&($=new Zs,S[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=S[W];return $===void 0&&($=new Zs,S[W]=$),$.getGripSpace()},this.getHand=function(W){let $=S[W];return $===void 0&&($=new Zs,S[W]=$),$.getHandSpace()};function H(W){let $=b.indexOf(W.inputSource);if($===-1)return;let st=S[$];st!==void 0&&(st.update(W.inputSource,W.frame,c||o),st.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",T);for(let W=0;W<S.length;W++){let $=b[W];$!==null&&(b[W]=null,S[W].disconnect($))}N=null,F=null,p.reset();for(let W in m)delete m[W];if(t.setRenderTarget(M),d=null,g=null,f=null,i=null,_=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",k),i.addEventListener("inputsourceschange",T),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,xt=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?Si:xi,xt=y.stencil?_s:Hn);let St={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),g=f.createProjectionLayer(St),i.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),_=new un(g.textureWidth,g.textureHeight,{format:sn,type:tn,depthTexture:new ai(g.textureWidth,g.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new un(d.framebufferWidth,d.framebufferHeight,{format:sn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function T(W){for(let $=0;$<W.removed.length;$++){let st=W.removed[$],xt=b.indexOf(st);xt>=0&&(b[xt]=null,S[xt].disconnect(st))}for(let $=0;$<W.added.length;$++){let st=W.added[$],xt=b.indexOf(st);if(xt===-1){for(let St=0;St<S.length;St++)if(St>=b.length){b.push(st),xt=St;break}else if(b[St]===null){b[St]=st,xt=St;break}if(xt===-1)break}let ct=S[xt];ct&&ct.connect(st)}}function B(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let $=W.near,st=W.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(st=p.depthFar)),I.near=U.near=A.near=$,I.far=U.far=A.far=st,(N!==I.near||F!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,F=I.far),I.layers.mask=W.layers.mask|6,A.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let xt=W.parent,ct=I.cameras;B(I,xt);for(let St=0;St<ct.length;St++)B(ct[St],xt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),P(W,I,xt)};function P(W,$,st){st===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(st.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ia*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(g===null&&d===null))return l},this.setFoveation=function(W){l=W,g!==null&&(g.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let Z=null;function K(W,$){if(h=$.getViewerPose(c||o),u=$,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let xt=!1;st.length!==I.cameras.length&&(I.cameras.length=0,xt=!0);for(let yt=0;yt<st.length;yt++){let Vt=st[yt],Qt=null;if(d!==null)Qt=d.getViewport(Vt);else{let it=f.getViewSubImage(g,Vt);Qt=it.viewport,yt===0&&(t.setRenderTargetTextures(_,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(_))}let J=D[yt];J===void 0&&(J=new wn,J.layers.enable(yt),J.viewport=new ke,D[yt]=J),J.matrix.fromArray(Vt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Vt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),yt===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xt===!0&&I.cameras.push(J)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let yt=f.getDepthInformation(st[0]);yt&&yt.isValid&&yt.texture&&p.init(yt,i.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<st.length;yt++){let Vt=st[yt].camera;if(Vt){let Qt=m[Vt];Qt||(Qt=new Wr,m[Vt]=Qt);let J=f.getCameraImage(Vt);Qt.sourceTexture=J}}}}for(let st=0;st<S.length;st++){let xt=b[st],ct=S[st];xt!==null&&ct!==void 0&&ct.update(xt,$,c||o)}Z&&Z(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),u=null}let Q=new Mf;Q.setAnimationLoop(K),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},My=new he,Pf=new de;Pf.set(-1,0,0,0,1,0,0,0,1);function Sy(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Gh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),g(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),u(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function g(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function by(s,t,e,n){let i={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,M){let _=i[y.id];_===void 0&&(u(y),_=l(y),i[y.id]=_,y.addEventListener("dispose",p));let S=M.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=s.createBuffer(),_=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=_.length;b<x;b++){let w=_[b];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],b,C,S);else h(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,S){if(g(y,M,_,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let A=x[C],U=v(A,!0);f(A,y.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function f(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function g(y,M,_,S){let b=y.value,x=M+"_"+_;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],C=!1;for(let A=0;A<b.length;A++)d(b[A],w,A)===!0&&(C=!0);return C}return d(b,S,x)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let S=M[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function u(y){let M=y.uniforms,_=0,S=16;for(let x=0,w=M.length;x<w;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,U=C.length;A<U;A++){let D=C[A],I=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(M[x])||Array.isArray(D.value),F=_;for(let k=0,T=I.length;k<T;k++){let B=I[k],P=v(B,N),Z=_%S,K=Z%P.boundary,Q=Z+K;_+=K,Q!==0&&S-Q<P.storage&&(_+=S-Q),k===0&&(F=_),_+=P.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((_-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let M=y.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:m}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Ty(){return bi===null&&(bi=new Oi(wy,16,16,ss,Wn),bi.name="DFG_LUT",bi.minFilter=Qe,bi.magFilter=Qe,bi.wrapS=zn,bi.wrapT=zn,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Xl=class{constructor(t={}){let{canvas:e=Vd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:g=!1,outputBufferType:d=tn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let v=d,p=new Set([ll,al,ol]),m=new Set([tn,Hn,nr,_s,sl,rl]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,D=null,I=null,N=null,F=null;this._outputColorSpace=vn;let H=0,k=0,T=null,B=-1,P=null,Z=new ke,K=new ke,Q=null,W=new _e(0),$=0,st=e.width,xt=e.height,ct=1,St=null,Zt=null,yt=new ke(0,0,st,xt),Vt=new ke(0,0,st,xt),Qt=!1,J=new zi,it=new Ua,ht=!1,At=!1,_t=new he,Xt=new V,Gt=new ke,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ve(){return T===null?ct:1}let X=n;function We(R,q){return e.getContext(R,q)}let ge,Ee,Mt,Le,Ut,ie,L,E,j,mt,ut,Ct,ft,at,lt,wt,kt,z,nt,vt,bt,Rt,Ft;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),X===null){let q="webgl2";if(X=We(q,R),X===null)throw We(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(R){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ae("WebGLRenderer: "+R.message),R}function te(){ge=new Fx(X),ge.init(),bt=new vy(X,ge),Ee=new Tx(X,ge,t,bt),Mt=new gy(X,ge),Ee.reversedDepthBuffer&&g&&Mt.buffers.depth.setReversed(!0),I=X.createFramebuffer(),N=X.createFramebuffer(),F=X.createFramebuffer(),Le=new zx(X),Ut=new ny,ie=new xy(X,ge,Mt,Ut,Ee,bt,Le),L=new Ux(A),E=new Bm(X),Rt=new bx(X,E),j=new Ox(X,E,Le,Rt),mt=new Vx(X,j,E,Rt,Le),z=new kx(X,Ee,ie),lt=new Ax(Ut),ut=new ey(A,L,ge,Ee,Rt,lt),Ct=new Sy(A,Ut),ft=new sy,at=new hy(ge),kt=new Sx(A,L,Mt,mt,u,l),wt=new my(A,mt,Ee),Ft=new by(X,Le,Ee,Mt),nt=new wx(X,ge,Le),vt=new Bx(X,ge,Le),Le.programs=ut.programs,A.capabilities=Ee,A.extensions=ge,A.properties=Ut,A.renderLists=ft,A.shadowMap=wt,A.state=Mt,A.info=Le}v!==tn&&(C=new Hx(v,e.width,e.height,a,i,r));let gt=new nu(A,X);this.xr=gt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(R){R===void 0||R===ct||(ct=R,this.setSize(st,xt,!1))},this.getSize=function(R){return R.set(st,xt)},this.setSize=function(R,q,ot=!0){if(gt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}st=R,xt=q,e.width=Math.floor(R*ct),e.height=Math.floor(q*ct),ot===!0&&(e.style.width=R+"px",e.style.height=q+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(st*ct,xt*ct).floor()},this.setDrawingBufferSize=function(R,q,ot){st=R,xt=q,ct=ot,e.width=Math.floor(R*ot),e.height=Math.floor(q*ot),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(v===tn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,q,ot,tt){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,q,ot,tt),Mt.viewport(Z.copy(yt).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(Vt)},this.setScissor=function(R,q,ot,tt){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,q,ot,tt),Mt.scissor(K.copy(Vt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){Mt.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Zt=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,ot=!0){let tt=0;if(R){let et=!1;if(T!==null){let It=T.texture.format;et=p.has(It)}if(et){let It=T.texture.type,qt=m.has(It),Pt=kt.getClearColor(),Ot=kt.getClearAlpha(),ee=Pt.r,oe=Pt.g,ye=Pt.b;qt?(y[0]=ee,y[1]=oe,y[2]=ye,y[3]=Ot,X.clearBufferuiv(X.COLOR,0,y)):(M[0]=ee,M[1]=oe,M[2]=ye,M[3]=Ot,X.clearBufferiv(X.COLOR,0,M))}else tt|=X.COLOR_BUFFER_BIT}q&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),C!==null&&C.dispose(),kt.dispose(),ft.dispose(),at.dispose(),ie.dispose(),Ut.dispose(),L.dispose(),mt.dispose(),j.dispose(),Rt.dispose(),Ft.dispose(),ut.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",vr),gt.removeEventListener("sessionend",Zn),ti.stop()};function pe(R){R.preventDefault(),zh("WebGLRenderer: Context Lost."),U=!0}function Wt(){zh("WebGLRenderer: Context Restored."),U=!1;let R=Le.autoReset,q=wt.enabled,ot=wt.autoUpdate,tt=wt.needsUpdate,et=wt.type;te(),Le.autoReset=R,wt.enabled=q,wt.autoUpdate=ot,wt.needsUpdate=tt,wt.type=et}function Nt(R){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let q=R.target;q.removeEventListener("dispose",re),Ie(q)}function Ie(R){pn(R),Ut.remove(R)}function pn(R){let q=Ut.get(R).programs;q!==void 0&&(q.forEach(function(ot){ut.releaseProgram(ot)}),(R.isShaderMaterial||R.isNodeMaterial)&&ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,ot,tt,et,It){q===null&&(q=fe);let qt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=zo(R,q,ot,tt,et);Mt.setMaterial(tt,qt);let Ot=ot.index,ee=1;if(tt.wireframe===!0){if(Ot=j.getWireframeAttribute(ot),Ot===void 0)return;ee=2}let oe=ot.drawRange,ye=ot.attributes.position,$t=oe.start*ee,Me=(oe.start+oe.count)*ee;It!==null&&($t=Math.max($t,It.start*ee),Me=Math.min(Me,(It.start+It.count)*ee)),Ot!==null?($t=Math.max($t,0),Me=Math.min(Me,Ot.count)):ye!=null&&($t=Math.max($t,0),Me=Math.min(Me,ye.count));let Ve=Me-$t;if(Ve<0||Ve===1/0)return;Rt.setup(et,tt,Pt,ot,Ot);let Pe,O=nt;if(Ot!==null&&(Pe=E.get(Ot),O=vt,O.setIndex(Pe)),et.isMesh)tt.wireframe===!0?(Mt.setLineWidth(tt.wireframeLinewidth*ve()),O.setMode(X.LINES)):O.setMode(X.TRIANGLES);else if(et.isLine){let G=tt.linewidth;G===void 0&&(G=1),Mt.setLineWidth(G*ve()),et.isLineSegments?O.setMode(X.LINES):et.isLineLoop?O.setMode(X.LINE_LOOP):O.setMode(X.LINE_STRIP)}else et.isPoints?O.setMode(X.POINTS):et.isSprite&&O.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))O.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let G=et._multiDrawStarts,Y=et._multiDrawCounts,rt=et._multiDrawCount,pt=Ot?E.get(Ot).bytesPerElement:1,Ht=Ut.get(tt).currentProgram.getUniforms();for(let Kt=0;Kt<rt;Kt++)Ht.setValue(X,"_gl_DrawID",Kt),O.render(G[Kt]/pt,Y[Kt])}else if(et.isInstancedMesh)O.renderInstances($t,Ve,et.count);else if(ot.isInstancedBufferGeometry){let G=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Y=Math.min(ot.instanceCount,G);O.renderInstances($t,Ve,Y)}else O.render($t,Ve)};function xr(R,q,ot,tt){D!==null&&R.isNodeMaterial&&D.setObject(tt,R),ht===!0&&lt.setState(R,ot,!1),R.transparent===!0&&R.side===me&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Ii(R,q,tt),R.side=_i,R.needsUpdate=!0,Ii(R,q,tt),R.side=me):Ii(R,q,tt)}this.compile=function(R,q,ot=null){ot===null&&(ot=R),D!==null&&D.renderStart(R,q,ot),b=at.get(ot),b.init(q),w.push(b),ot.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),R!==ot&&R.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),At=this.localClippingEnabled,ht=lt.init(this.clippingPlanes,At),ht===!0&&lt.setGlobalState(this.clippingPlanes,q),D!==null&&wt.render(b.state.shadowsArray,ot,q);let tt=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let qt=0;qt<It.length;qt++){let Pt=It[qt];xr(Pt,ot,q,et),tt.add(Pt)}else xr(It,ot,q,et),tt.add(It)}),b=w.pop(),D!==null&&D.renderEnd(),tt},this.compileAsync=function(R,q,ot=null){let tt=this.compile(R,q,ot);return new Promise(et=>{function It(){if(tt.forEach(function(qt){let Ot=Ut.get(qt).currentProgram;(Ot===void 0||Ot.isReady())&&tt.delete(qt)}),tt.size===0){et(R);return}setTimeout(It,10)}ge.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ls=null;function Ne(R){ls&&ls(R)}function vr(){ti.stop()}function Zn(){ti.start()}let ti=new Mf;ti.setAnimationLoop(Ne),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(R){ls=R,gt.setAnimationLoop(R),R===null?ti.stop():ti.start()},gt.addEventListener("sessionstart",vr),gt.addEventListener("sessionend",Zn),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(R,q);let ot=gt.enabled===!0&&gt.isPresenting===!0,tt=C!==null&&(T===null||ot)&&C.begin(A,T);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,q,T),b=at.get(R,w.length),b.init(q),b.state.textureUnits=ie.getTextureUnits(),w.push(b),_t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?it.setFromArrayCamera(q):J.setFromProjectionMatrix(_t,Kn,q.reversedDepth),At=this.localClippingEnabled,ht=lt.init(this.clippingPlanes,At),S=ft.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let qt=A.xr.getDepthSensingMesh();qt!==null&&yr(qt,q,-1/0,A.sortObjects)}yr(R,q,0,A.sortObjects),S.finish(),D!==null&&D.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(St,Zt),ue=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ue&&kt.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),ht===!0&&lt.beginShadows();let et=b.state.shadowsArray;if(wt.render(et,R,q),ht===!0&&lt.endShadows(),(tt&&C.hasRenderPass())===!1){let qt=S.opaque,Pt=S.transmissive;if(b.setupLights(),q.isArrayCamera){let Ot=q.cameras;if(Pt.length>0)for(let ee=0,oe=Ot.length;ee<oe;ee++){let ye=Ot[ee];Fo(qt,Pt,R,ye)}ue&&kt.render(R);for(let ee=0,oe=Ot.length;ee<oe;ee++){let ye=Ot[ee];Uo(S,R,ye,ye.viewport)}}else Pt.length>0&&Fo(qt,Pt,R,q),ue&&kt.render(R),Uo(S,R,q)}T!==null&&k===0&&(ie.updateMultisampleRenderTarget(T),ie.updateRenderTargetMipmap(T)),tt&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,q),Rt.resetDefaultState(),B=-1,P=null,w.pop(),w.length>0?(b=w[w.length-1],ie.setTextureUnits(b.state.textureUnits),ht===!0&&lt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,D!==null&&D.renderEnd()};function yr(R,q,ot,tt){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let qt=q.isArrayCamera?it:J;if(!R.frustumCulled||R.intersectsFrustum(qt)){tt&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);let Pt=mt.update(R),Ot=R.material;Ot.visible&&S.push(R,Pt,Ot,ot,Gt.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let qt=q.isArrayCamera?it:J;if(!R.frustumCulled||R.intersectsFrustum(qt)){let Pt=mt.update(R),Ot=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Gt.copy(Pt.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(Ot)){let ee=Pt.groups;for(let oe=0,ye=ee.length;oe<ye;oe++){let $t=ee[oe],Me=Ot[$t.materialIndex];Me&&Me.visible&&S.push(R,Pt,Me,ot,Gt.z,$t,q)}}else Ot.visible&&S.push(R,Pt,Ot,ot,Gt.z,null,q)}}}let It=R.children;for(let qt=0,Pt=It.length;qt<Pt;qt++)yr(It[qt],q,ot,tt)}function Uo(R,q,ot,tt){let{opaque:et,transmissive:It,transparent:qt}=R;b.setupLightsView(ot),ht===!0&&lt.setGlobalState(A.clippingPlanes,ot),tt&&Mt.viewport(Z.copy(tt)),et.length>0&&Cs(et,q,ot),It.length>0&&Cs(It,q,ot),qt.length>0&&Cs(qt,q,ot),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Fo(R,q,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let $t=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new un(1,1,{generateMipmaps:!0,type:$t?Wn:tn,minFilter:Ln,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let It=b.state.transmissionRenderTarget[tt.id],qt=tt.viewport||Z;It.setSize(qt.z*A.transmissionResolutionScale,qt.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),Ot=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(W),$=A.getClearAlpha(),$<1&&A.setClearColor(16777215,.5),A.clear(),ue&&kt.render(ot);let oe=A.toneMapping;A.toneMapping=Mi;let ye=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),ht===!0&&lt.setGlobalState(A.clippingPlanes,tt),Cs(R,ot,tt),ie.updateMultisampleRenderTarget(It),ie.updateRenderTargetMipmap(It),ge.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Me=0,Ve=q.length;Me<Ve;Me++){let Pe=q[Me],{object:O,geometry:G,material:Y,group:rt}=Pe;if(Y.side===me&&O.layers.test(tt.layers)){let pt=Y.side;Y.side=fn,Y.needsUpdate=!0,mn(O,ot,tt,G,Y,rt),Y.side=pt,Y.needsUpdate=!0,$t=!0}}$t===!0&&(ie.updateMultisampleRenderTarget(It),ie.updateRenderTargetMipmap(It))}A.setRenderTarget(Pt,Ot,ee),A.setClearColor(W,$),ye!==void 0&&(tt.viewport=ye),A.toneMapping=oe}function Cs(R,q,ot){let tt=q.isScene===!0?q.overrideMaterial:null;for(let et=0,It=R.length;et<It;et++){let qt=R[et],{object:Pt,geometry:Ot,group:ee}=qt,oe=qt.material;oe.allowOverride===!0&&tt!==null&&(oe=tt),Pt.layers.test(ot.layers)&&mn(Pt,q,ot,Ot,oe,ee)}}function mn(R,q,ot,tt,et,It){D!==null&&et.isNodeMaterial&&D.setObject(R,et),R.onBeforeRender(A,q,ot,tt,et,It),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(A,q,ot,tt,R,It),et.transparent===!0&&et.side===me&&et.forceSinglePass===!1?(et.side=fn,et.needsUpdate=!0,A.renderBufferDirect(ot,q,tt,et,R,It),et.side=_i,et.needsUpdate=!0,A.renderBufferDirect(ot,q,tt,et,R,It),et.side=me):A.renderBufferDirect(ot,q,tt,et,R,It),R.onAfterRender(A,q,ot,tt,et,It)}function Oo(R){let q=0;for(let ot of R)ot.texture!==null&&q++;return q}function Ii(R,q,ot){q.isScene!==!0&&(q=fe);let tt=Ut.get(R),et=b.state.lights,It=b.state.shadowsArray,qt=et.state.version,Pt=ut.getParameters(R,et.state,It,q,ot,b.state.lightProbeGridArray),Ot=ut.getProgramCacheKey(Pt),ee=tt.programs;tt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;tt.envMap=L.get(R.envMap||tt.environment,oe),tt.envMapRotation=tt.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",re),ee=new Map,tt.programs=ee,tt.programVariants=new Map);let ye=ee.get(Ot);if(ye!==void 0){if(tt.currentProgram===ye&&tt.lightsStateVersion===qt)return Bo(R,Pt),ye}else Pt.uniforms=ut.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,ot,Pt),R.onBeforeCompile(Pt,A),ye=ut.acquireProgram(Pt,Ot),ee.set(Ot,ye),tt.uniforms=Pt.uniforms;let $t=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=lt.uniform),Bo(R,Pt),tt.needsLights=Cc(R),tt.lightsStateVersion=qt,tt.needsLights&&($t.ambientLightColor.value=et.state.ambient,$t.sunLights.value=et.state.sun,$t.sunLightShadows.value=et.state.sunShadow,$t.directionalLights.value=et.state.directional,$t.directionalLightShadows.value=et.state.directionalShadow,$t.spotLights.value=et.state.spot,$t.spotLightShadows.value=et.state.spotShadow,$t.rectAreaLights.value=et.state.rectArea,$t.ltc_1.value=et.state.rectAreaLTC1,$t.ltc_2.value=et.state.rectAreaLTC2,$t.pointLights.value=et.state.point,$t.pointLightShadows.value=et.state.pointShadow,$t.hemisphereLights.value=et.state.hemi,$t.sunShadowMatrix.value=et.state.sunShadowMatrix,$t.sunShadowCascade.value=et.state.sunShadowCascade,$t.directionalShadowMatrix.value=et.state.directionalShadowMatrix,$t.spotLightMatrix.value=et.state.spotLightMatrix,$t.spotLightMap.value=et.state.spotLightMap,$t.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=Oo(b.state.lightProbeGridArray),tt.currentProgram=ye,tt.uniformsList=null,ye}function _r(R,q,ot,tt,et){let It=Ut.get(R),qt=It.currentProgram.id+","+tt+","+et,Pt=It.programVariants.get(qt);return Pt===void 0?(Pt=Ii(R,q,ot),It.programVariants.set(qt,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=et),Pt}function Rs(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=rr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Bo(R,q){let ot=Ut.get(R);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function zo(R,q,ot,tt,et){q.isScene!==!0&&(q=fe),ie.resetTextureUnits();let It=q.fog,qt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Pt=T===null?A.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ce.workingColorSpace,Ot=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ee=L.get(tt.envMap||qt,Ot),oe=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ye=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),$t=!!ot.morphAttributes.position,Me=!!ot.morphAttributes.normal,Ve=!!ot.morphAttributes.color,Pe=Mi;tt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let O=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,G=O!==void 0?O.length:0,Y=Ut.get(tt),rt=b.state.lights;if(ht===!0&&(At===!0||R!==P)){let Fe=R===P&&tt.id===B;lt.setState(tt,R,Fe)}let pt=!1,Ht=!1;tt.version===Y.__version?Y.needsLights&&Y.lightsStateVersion!==rt.state.version||et.isBatchedMesh&&Y.batching===!1||!et.isBatchedMesh&&Y.batching===!0||et.isBatchedMesh&&Y.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Y.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Y.instancing===!1||!et.isInstancedMesh&&Y.instancing===!0||et.isSkinnedMesh&&Y.skinning===!1||!et.isSkinnedMesh&&Y.skinning===!0||et.isInstancedMesh&&Y.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Y.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Y.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Y.instancingMorph===!1&&et.morphTexture!==null||Y.envMap!==ee||tt.fog===!0&&Y.fog!==It||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==lt.numPlanes||Y.numIntersection!==lt.numIntersection)||Y.vertexAlphas!==oe||Y.vertexTangents!==ye||Y.morphTargets!==$t||Y.morphNormals!==Me||Y.morphColors!==Ve||Y.morphTargetsCount!==G||Y.numLightProbeGrids!==Oo(b.state.lightProbeGridArray)?pt=!0:(Y.outputColorSpace!==Pt||Y.toneMapping!==Pe)&&(Ht=!0):(pt=!0,Y.__version=tt.version);let Kt=Y.currentProgram;(pt===!0||Ht===!0)&&(Kt=Ht===!0?_r(tt,q,et,Pt,Pe):Ii(tt,q,et),D&&tt.isNodeMaterial&&D.onUpdateProgram(tt,Kt,Y));let Lt=!1,Jt=!1,Yt=!1,ne=Kt.getUniforms(),be=Y.uniforms;if(Mt.useProgram(Kt.program)&&(Lt=!0,Jt=!0,Yt=!0),tt.id!==B&&(B=tt.id,Jt=!0),Lt||P!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ne.setValue(X,"projectionMatrix",R.projectionMatrix),ne.setValue(X,"viewMatrix",R.matrixWorldInverse);let je=ne.map.cameraPosition;je!==void 0&&je.setValue(X,Xt.setFromMatrixPosition(R.matrixWorld)),Ee.logarithmicDepthBuffer&&ne.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ne.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),P!==R&&(P=R,Jt=!0,Yt=!0)}if(Y.needsLights&&(rt.state.sunShadowMap.length>0&&ne.setValue(X,"sunShadowMap",rt.state.sunShadowMap,ie),rt.state.directionalShadowMap.length>0&&ne.setValue(X,"directionalShadowMap",rt.state.directionalShadowMap,ie),rt.state.spotShadowMap.length>0&&ne.setValue(X,"spotShadowMap",rt.state.spotShadowMap,ie),rt.state.pointShadowMap.length>0&&ne.setValue(X,"pointShadowMap",rt.state.pointShadowMap,ie)),et.isSkinnedMesh){ne.setOptional(X,et,"bindMatrix"),ne.setOptional(X,et,"bindMatrixInverse");let Fe=et.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ne.setValue(X,"boneTexture",Fe.boneTexture,ie))}et.isBatchedMesh&&(ne.setOptional(X,et,"batchingTexture"),ne.setValue(X,"batchingTexture",et._matricesTexture,ie),ne.setOptional(X,et,"batchingIdTexture"),ne.setValue(X,"batchingIdTexture",et._indirectTexture,ie),ne.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&ne.setValue(X,"batchingColorTexture",et._colorsTexture,ie));let Ge=ot.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&z.update(et,ot,Kt),(Jt||Y.receiveShadow!==et.receiveShadow)&&(Y.receiveShadow=et.receiveShadow,ne.setValue(X,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(be.envMapIntensity.value=q.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=Ty()),Jt){if(ne.setValue(X,"toneMappingExposure",A.toneMappingExposure),Y.needsLights&&Ec(be,Yt),It&&tt.fog===!0&&Ct.refreshFogUniforms(be,It),Ct.refreshMaterialUniforms(be,tt,ct,xt,b.state.transmissionRenderTarget[R.id]),Y.needsLights&&Y.numLightProbeGrids>0){let Fe=_,je=0;for(let Jn of b.state.lightProbeGridArray)Jn.texture!==null&&(Fe.textures[je]=Jn.texture,Fe.min[je]=Jn.boundingBox.min,Fe.max[je]=Jn.boundingBox.max,Fe.resolution[je]=Jn.resolution,Fe.intensity[je]=Jn.intensity,je++);for(let Jn in Fe)Fe[Jn].length=je;be.probesSH.value=Fe.textures,be.probesMin.value=Fe.min,be.probesMax.value=Fe.max,be.probesResolution.value=Fe.resolution,be.probesIntensity.value=Fe.intensity}rr.upload(X,Rs(Y),be,ie)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(rr.upload(X,Rs(Y),be,ie),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ne.setValue(X,"center",et.center),ne.setValue(X,"modelViewMatrix",et.modelViewMatrix),ne.setValue(X,"normalMatrix",et.normalMatrix),ne.setValue(X,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Fe=tt.uniformsGroups;for(let je=0,Jn=Fe.length;je<Jn;je++){let Mr=Fe[je];Ft.update(Mr,Kt),Ft.bind(Mr,Kt)}}return Kt}function Ec(R,q){R.ambientLightColor.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Cc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,q,ot){let tt=Ut.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Ut.get(R.texture).__webglTexture=q,Ut.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let ot=Ut.get(R);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,ot=0){T=R,H=q,k=ot;let tt=null,et=!1,It=!1;if(R){let Pt=Ut.get(R);if(Pt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(X.FRAMEBUFFER,Pt.__webglFramebuffer),Z.copy(R.viewport),K.copy(R.scissor),Q=R.scissorTest,Mt.viewport(Z),Mt.scissor(K),Mt.setScissorTest(Q),B=-1;return}else if(Pt.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(Pt.__hasExternalTextures)ie.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(Pt.__boundDepthTexture!==oe){if(oe!==null&&Ut.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let ee=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?tt=ee[q][ot]:tt=ee[q],et=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?tt=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?tt=ee[ot]:tt=ee,Z.copy(R.viewport),K.copy(R.scissor),Q=R.scissorTest}else Z.copy(yt).multiplyScalar(ct).round(),K.copy(Vt).multiplyScalar(ct).round(),Q=Qt;if(ot!==0&&(tt=I),Mt.bindFramebuffer(X.FRAMEBUFFER,tt)&&Mt.drawBuffers(R,tt),Mt.viewport(Z),Mt.scissor(K),Mt.setScissorTest(Q),et){let Pt=Ut.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pt.__webglTexture,ot)}else if(It){let Pt=q;for(let Ot=0;Ot<R.textures.length;Ot++){let ee=Ut.get(R.textures[Ot]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ot,ee.__webglTexture,ot,Pt)}}else if(R!==null&&ot!==0){let Pt=Ut.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,ot)}B=-1};function ko(R){let q=Ut.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=Ee.textureFormatReadable(R.format),q.__typeReadable=Ee.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,ot,tt,et,It,qt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qt!==void 0&&(Ot=Ot[qt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let ee=Mt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Ot);try{let oe=R.textures[Pt],ye=oe.format,$t=oe.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let Me=ko(oe);if(Me.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-tt&&ot>=0&&ot<=R.height-et&&X.readPixels(q,ot,tt,et,bt.convert(ye),bt.convert($t),It)}finally{Mt.bindFramebuffer(X.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(R,q,ot,tt,et,It,qt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qt!==void 0&&(Ot=Ot[qt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(q>=0&&q<=R.width-tt&&ot>=0&&ot<=R.height-et){let ee=Mt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Ot);let oe=R.textures[Pt],ye=oe.format,$t=oe.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Pt);let Me=ko(oe);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ve),X.bufferData(X.PIXEL_PACK_BUFFER,It.byteLength,X.STREAM_READ),X.readPixels(q,ot,tt,et,bt.convert(ye),bt.convert($t),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(X.READ_FRAMEBUFFER,ee);let Pe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Hd(X,Pe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ve),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,It),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ve),X.deleteSync(Pe),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,ot=0){let tt=Math.pow(2,-ot),et=Math.floor(R.image.width*tt),It=Math.floor(R.image.height*tt),qt=q!==null?q.x:0,Pt=q!==null?q.y:0;ie.setTexture2D(R,0),Mt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ot,0,0,qt,Pt,et,It),Mt.unbindTexture()},this.copyTextureToTexture=function(R,q,ot=null,tt=null,et=0,It=0){let qt,Pt,Ot,ee,oe,ye,$t,Me,Ve,Pe=R.isCompressedTexture?R.mipmaps[It]:R.image;if(ot!==null)qt=ot.max.x-ot.min.x,Pt=ot.max.y-ot.min.y,Ot=ot.isBox3?ot.max.z-ot.min.z:1,ee=ot.min.x,oe=ot.min.y,ye=ot.isBox3?ot.min.z:0;else{let ne=Math.pow(2,-et);qt=Math.floor(R.width*ne),Pt=Math.floor(R.height*ne),R.isDataArrayTexture?Ot=Pe.depth:R.isData3DTexture?Ot=Math.floor(Pe.depth*ne):Ot=1,ee=0,oe=0,ye=0}tt!==null?($t=tt.x,Me=tt.y,Ve=tt.z):($t=0,Me=0,Ve=0);let O=bt.convert(q.format),G=bt.convert(q.type),Y;q.isData3DTexture?(ie.setTexture3D(q,0),Y=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ie.setTexture2DArray(q,0),Y=X.TEXTURE_2D_ARRAY):(ie.setTexture2D(q,0),Y=X.TEXTURE_2D),Mt.activeTexture(X.TEXTURE0),Mt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Mt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Mt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let rt=Mt.getParameter(X.UNPACK_ROW_LENGTH),pt=Mt.getParameter(X.UNPACK_IMAGE_HEIGHT),Ht=Mt.getParameter(X.UNPACK_SKIP_PIXELS),Kt=Mt.getParameter(X.UNPACK_SKIP_ROWS),Lt=Mt.getParameter(X.UNPACK_SKIP_IMAGES);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,Pe.width),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pe.height),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,ee),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,oe),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,ye);let Jt=R.isDataArrayTexture||R.isData3DTexture,Yt=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let ne=Ut.get(R),be=Ut.get(q),Ge=Ut.get(ne.__renderTarget),Fe=Ut.get(be.__renderTarget);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let je=0;je<Ot;je++)Jt&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,et,ye+je),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.get(q).__webglTexture,It,Ve+je)),X.blitFramebuffer(ee,oe,ee+qt,oe+Pt,$t,Me,$t+qt,Me+Pt,X.DEPTH_BUFFER_BIT,X.NEAREST);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Ut.has(R)){let ne=Ut.get(R),be=Ut.get(q);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,N),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,F);for(let Ge=0;Ge<Ot;Ge++)Jt?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ne.__webglTexture,et,ye+Ge):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ne.__webglTexture,et),Yt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,be.__webglTexture,It,Ve+Ge):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,be.__webglTexture,It),et!==0?X.blitFramebuffer(ee,oe,ee+qt,oe+Pt,$t,Me,$t+qt,Me+Pt,X.COLOR_BUFFER_BIT,X.NEAREST):Yt?X.copyTexSubImage3D(Y,It,$t,Me,Ve+Ge,ee,oe,qt,Pt):X.copyTexSubImage2D(Y,It,$t,Me,ee,oe,qt,Pt);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Yt?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Y,It,$t,Me,Ve,qt,Pt,Ot,O,G,Pe.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Y,It,$t,Me,Ve,Pe.width,Pe.height,Ot,O,Pe.data):X.texSubImage3D(Y,It,$t,Me,Ve,qt,Pt,Ot,O,G,Pe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,It,$t,Me,qt,Pt,O,G,Pe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,It,$t,Me,Pe.width,Pe.height,O,Pe.data):X.texSubImage2D(X.TEXTURE_2D,It,$t,Me,qt,Pt,O,G,Pe);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,rt),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pt),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ht),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,Kt),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,Lt),It===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Y),Mt.unbindTexture()},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){H=0,k=0,T=null,Mt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Zl={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]]},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]]}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]]}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]}},Lf=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,lr=Object.hasOwn(Zl,Lf||"")?Lf:"abasin",Nn=Zl[lr];var ze=Nn.size,Be=ze/2;function ru(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./${Nn.data}/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);n.remove(),t(a)},document.head.append(n)})}async function iu(s){let t=new Blob([await ru(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function Nf(s,t,e,n){let i=t*t,r=new Float32Array(i),o=0;for(let a=0;a<t;a++){let l=0;for(let c=0;c<t;c++){let h=a*t+c,f=s[h]|s[h+i]<<8,g=f>>>1^-(f&1);c===0?(o+=g,l=o):l+=g,r[h]=e+l*n}}return r}async function _o(s){let t=await createImageBitmap(new Blob([await ru(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var ou={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function Df(s=()=>{}){let t=0,e=d=>d.then(u=>(s(++t/9),u)),n=await e(ru("world.json").then(d=>JSON.parse(new TextDecoder().decode(d)))),[i,r,o,a,l,c,h,f]=await Promise.all([e(iu("height.bin")),e(iu("far.bin")),e(iu("trees.bin")),e(_o("mask.png")),e(_o("light.webp")),e(_o("photo.webp")),e(_o("paved.png")),e(_o("lane.png"))]),g=new su(n,Nf(i,Be,n.base,n.q),a.data);return g.light=l.data,g.photo=c,g.paved=h,g.lane=f,g.far=Nf(r,n.far.n,n.far.base,n.far.q),g.readTrees(o),g.placeJumps(),g}var Uf=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),su=class{constructor(t,e,n){this.info=t,this.height=e,this.mask=n,this.jumps=[],this.parks=[],this.near=new Map,this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=ze/n,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(n*n+1),f=new Uint32Array(e);for(let u=0;u<e;u++)o[u]=(t[u]|t[u+e]<<8)/r,a[u]=(t[u+2*e]|t[u+3*e]<<8)/r,l[u]=(t[u+4*e]&127)/4,c[u]=t[u+4*e]>>7,f[u]=Math.min(n-1,a[u]/i|0)*n+Math.min(n-1,o[u]/i|0),h[f[u]+1]++;for(let u=0;u<n*n;u++)h[u+1]+=h[u];let g=h.slice(),d=this.tlist=new Uint32Array(e);for(let u=0;u<e;u++)d[g[f[u]]++]=u}eachTree(t,e,n,i){let r=ze/256,o=Math.max(0,(t-n)/r|0),a=Math.min(255,(t+n)/r|0),l=Math.max(0,(e-n)/r|0),c=Math.min(255,(e+n)/r|0);for(let h=l;h<=c;h++)for(let f=o;f<=a;f++){let g=h*256+f;for(let d=this.tstart[g];d<this.tstart[g+1];d++)i(this.tlist[d])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=this.height,h=(1-a)**3/6,f=(3*a*a*a-6*a*a+4)/6,g=a*a*a/6,d=1-h-f-g,u=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,p=l*l*l/6,m=1-u-v-p,y=w=>w<0?0:w>Be-1?Be-1:w,M=y(r-1),_=y(r),S=y(r+1),b=y(r+2),x=w=>(w=y(w)*Be,c[w+M]*h+c[w+_]*f+c[w+S]*d+c[w+b]*g);return x(o-1)*u+x(o)*v+x(o+1)*m+x(o+2)*p}surface(t,e,n){let i=Math.min(Be-2,Math.max(0,t/2-.5)),r=Math.min(Be-2,Math.max(0,e/2-.5)),o=i|0,a=r|0,l=i-o,c=r-a,h=this.mask,f=(a*Be+o)*4+n;return((h[f]*(1-l)+h[f+4]*l)*(1-c)+(h[f+Be*4]*(1-l)+h[f+Be*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)n+=Ay(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,o=e-i;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let f=o-1;f<=o+1;f++){let g=(f&1)*.5,d=Math.floor(i-g+.5);for(let u=d-1;u<=d+1;u++){let v=u+g+(this.rnd(u,f,0)-.5)*.42,p=f+(this.rnd(u,f,1)-.5)*.42,m=i-v,y=(r-p)*.866,M=Math.sqrt(m*m+y*y);M<a?(l=a,a=M):M<l&&(l=M)}}let c=Math.min(1,(l-a)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),o=(this.y(t,e-n)-this.y(t,e+n))/(2*n),a=1/Math.sqrt(r*r+o*o+1);return i[0]=r*a,i[1]=a,i[2]=o*a,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-n||t>a[2]+n||e<a[1]-n||e>a[3]+n))for(let l=1;l<o.line.length;l++){let c=Ey(t,e,o.line[l-1],o.line[l]);c<r&&(r=c,i=o)}}return i}addJump(t,e){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,down:e*5,w:4.5+e*.6}),this.jumps.push(t);let n=Math.hypot(t.flat+t.down,t.w+2);for(let i=t.x-n>>5;i<=t.x+n>>5;i++)for(let r=t.z-n>>5;r<=t.z+n>>5;r++){let o=i*1024+r;this.near.has(o)||this.near.set(o,[]),this.near.get(o).push(t)}}placePark(t){let e=this.run(t.run);if(!e)return;let n=e.line;this.base(...n[0])<this.base(...n.at(-1))&&(n=[...n].reverse());let i=u=>{let v=Ye(n,u-8),p=Ye(n,u+8),m=Math.hypot(p[0]-v[0],p[1]-v[1])||1;return[(p[0]-v[0])/m,(p[1]-v[1])/m]},r=(u,v)=>{let p=Ye(n,u),m=i(u);return[p[0]-m[1]*v,p[1]+m[0]*v]},o=this.mask,a=t.wide||26;for(let u=Math.max(9,t.from-40);u<t.to+40;u+=1.5)for(let v=-a-4;v<=a+4;v+=1.5){let[p,m]=r(u,v),y=((m>>1)*Be+(p>>1))*4,M=1-Uf(a-2,a+4,Math.abs(v));o[y+2]=Math.max(o[y+2],255*M*(1-o[y]/255)),o[y+1]*=1-M}let l=t.lines.map(([u,v])=>{let{h:p,gap:m}=ou[u],y=[];for(let M=t.from;M<t.to;){let _=p[0]+(p[1]-p[0])*(M-t.from)/(t.to-t.from),[S,b]=r(M,v),x=r(M-_*3.1,v),w=r(M+_*7.2,v),C=Math.hypot(w[0]-x[0],w[1]-x[1]),A=(w[0]-x[0])/C,U=(w[1]-x[1])/C,D=H=>{let k=this.slope(H[0],H[1],6);return-(k[0]*A+k[1]*U)},I=H=>{let k=this.slope(H[0],H[1],6);return Math.abs(k[0]*U-k[1]*A)},N=[S+A*_*5,b+U*_*5],F=D(x)>.08&&D([S,b])>.1&&D([S,b])<.4&&D(N)>.13&&D(N)<.42&&I([S,b])<.16&&I(N)<.16&&this.surface(S,b,2)>.7;for(let H=-_*3.1-14;H<_*7.2+14&&F;H+=4){let k=S+A*H,T=b+U*H,B=6.5+_*.6;this.eachTree(k,T,B,P=>{Math.hypot(this.tx[P]-k,this.tz[P]-T)<B&&(F=!1)})}if(F){let H={x:S,z:b,dx:A,dz:U,run:t.run,park:t.name,size:u};this.addJump(H,_),y.push(H),M+=m}else M+=4}return{size:u,off:v,jumps:y}}).filter(u=>u.jumps.length);if(!l.length)return;let c=Math.max(4,t.from-34),h=Ye(n,c),f=i(c),g=u=>[h[0]-f[1]*u,h[1]+f[0]*u],d=[h];for(let u=c+15;u<t.to+30;u+=15)d.push(Ye(n,u));this.parks.push({...t,lines:l,line:d,at:c,dir:f,posts:[g(-7),g(7)],start:Ye(n,Math.max(1,c-14))})}postHit(t,e,n=0){for(let i of this.parks)for(let r of i.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+n)return[r[0],r[1],.4+n,o]}return null}placeJumps(){for(let e of Nn.parks)this.placePark(e);let t=Nn.jumps;for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=ui(i.line);n.forEach((o,a)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=Ye(i.line,o*r+c),[f,g]=this.slope(h[0],h[1],8),d=Math.hypot(f,g);if(d<.14||d>.5)continue;let u=-f/d,v=-g/d,p=h[0]+v*7,m=h[1]-u*7,y=!0;for(let _=-20;_<45&&y;_+=6)this.eachTree(p+u*_,m+v*_,5,S=>{Math.hypot(this.tx[S]-p-u*_,this.tz[S]-m-v*_)<5&&(y=!1)});this.jumps.some(_=>Math.hypot(_.x-p,_.z-m)<60)&&(y=!1);let M=this.surface(p,m,2)-Math.abs(d-.3)*2;y&&(!l||M>l.score)&&(l={x:p,z:m,dx:u,dz:v,score:M,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}}};function Ay(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,o=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||o>s.w+1.6)return 0;let a;if(r<=0){let l=1+r/s.up;a=s.h*l*l}else if(r<.5)a=s.h*(1-r*.5);else if(r<s.flat)a=s.h*.75;else{let l=(r-s.flat)/s.down;a=s.h*.75*(1-l*l*(3-2*l))}return a*(1-Uf(s.w,s.w+1.6,o))}function Ey(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=i*i+r*r,a=o?((s-e[0])*i+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var ui=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function Ye(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var Ze=`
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
`,Ti=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,Ff=`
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
float detail(vec2 p){ vec3 m = textureLod(tMask, p/${ze}., 0.).rgb; float y = 0.; if (m.g > .01) y += m.g*mogul(p);
  y += (1.-m.b)*(1.-m.g)*(.10*rn(p*.23)+.035*rn(p*.9)); return y; }
`;var Jl="#f3f6fb",au="#22384a",$l={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},cu={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45};function Cy(s){let t=0,e=1,n=0;s.forEach((d,u)=>{let v=s[(u+1)%s.length],p=Math.hypot(v[0]-d[0],v[1]-d[1]);p>t&&(t=p,e=(v[0]-d[0])/p,n=(v[1]-d[1])/p)});let i=s.map(d=>d[0]*e+d[1]*n),r=s.map(d=>-d[0]*n+d[1]*e),o=[Math.min(...i),Math.max(...i)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],c=a[1]-a[0],h=(o[0]+o[1])/2,f=(a[0]+a[1])/2,g=[h*e-f*n,h*n+f*e];return c>l&&([l,c]=[c,l],[e,n]=[-n,e]),{c:g,dx:e,dz:n,l,w:c}}var Of=(s,t)=>{let e=new yi;return e.moveTo(-s/2,0),e.lineTo(s/2,0),e.lineTo(0,t),e.closePath(),new to(e)};function lu(s,t,e,n,i={}){let r=[],o=Dt(s.c[0],t,s.c[1],0,Math.atan2(-s.dz,s.dx)),a=(v,p,...m)=>r.push([v,p,o.clone().multiply(Dt(...m))]),l=i.over??.9,c=s.w/2,h=Math.atan2(e,c),f=Math.hypot(c,e)+l,g=s.l+(i.end??1)*2,d=f/2,u=n.bare??.12;for(let v of[-1,1]){let p=(m,y,M,_,S=0)=>a(m,y,S,e-Math.sin(h)*M+Math.cos(h)*_,v*(Math.cos(h)*M+Math.sin(h)*_),v*h,0,0);p(dt(g,.16,f),n.roof,d,.08),p(dt(g+.1,.26,.14),n.trim,f,.02);for(let m of[-1,1])p(dt(.12,.34,f),n.trim,d,.02,m*g/2);if(i.metal){for(let m=-g/2+.5;m<g/2;m+=.62)p(dt(.05,.07,f),"#8f979d",d,.18,m);p(dt(g*.96,.16,f*.16),Jl,f*.09,.22),p(dt(g*.5,.13,f*.3),Jl,f*.82,.2,v*g*.18);for(let m=-g/2+4;m<g/2-3;m+=4.4)p(dt(1.5,.9,1.5),"#6f777d",f*.62,.35,m),p(dt(1.15,.1,1),au,f*.62,.83,m)}else if(p(dt(g*.98,.26,f*(1-u)),Jl,f*(1-u)/2,.26),u>.2)for(let m=0;m<3;m++)p(dt(g*.16,.2,f*u*.8),Jl,f*(1-u*.55),.24,(m-1+(v>0?.25:-.2))*g*.3)}for(let v of[-1,1]){let p=v*(s.l/2+.02),m=Of(s.w,e);a(m,n.wall,p,0,0,0,Math.PI/2,0);let y=Math.max(2,Math.floor(e/.42));for(let M=1;M<y;M++){let _=s.w*(1-M/y);a(dt(.05,.035,_),n.trim,p+v*.02,e*M/y,0)}if(i.glass||n.gableGlass){let M=s.w*.62,_=e*.72;a(Of(M,_),au,p+v*.07,e*.08,0,0,Math.PI/2,0);for(let S=-2;S<=2;S++){let b=S*M/5,x=_*(1-Math.abs(b)/(M/2));x>.2&&a(dt(.1,x,.1),n.trim,p+v*.1,e*.08+x/2,b)}a(dt(.1,.12,M),n.trim,p+v*.1,e*.08,0),a(dt(.1,.1,M*.55),n.trim,p+v*.1,e*.08+_*.45,0)}else e>1.7&&(a(dt(.08,.8,1.1),au,p+v*.05,e*.34,0),a(dt(.06,1,1.3),n.trim,p+v*.02,e*.34,0))}return r}function Kl(s,t,e){let n=$l[s]||cu,i=Cy(t),r=[];if(n.aframe){let l=n.aframe,c=l.to[0]-l.from[0],h=l.to[1]-l.from[1],f=Math.hypot(c,h),g=c/f,d=h/f,u=f+l.back,v=(f-l.back)/2,p=[l.from[0]+g*v-d*-l.wide/2*1,l.from[1]+d*v+g*-l.wide/2*1];return r.push(...lu({c:p,dx:g,dz:d,l:u,w:l.wide},e-.1,l.rise,n,{metal:1,glass:1,over:.5,end:.7})),{k:n,f:i,out:r,flat:!0}}if(!$l[s]){let l=0;if(t.forEach((c,h)=>{let f=t[(h+1)%t.length];l+=c[0]*f[1]-f[0]*c[1]}),Math.abs(l)/2<i.l*i.w*.8||i.w>22)return{k:n,f:i,out:r,flat:!0,plain:!0}}let o=i.w/2*n.pitch;r.push(...lu(i,e,o,n));let a=Dt(i.c[0],e,i.c[1],0,Math.atan2(-i.dz,i.dx));if(n.cross||n.middle||n.front){let l=n.front?i.l*.34:n.cross?i.l*.42:6.4,c=Math.min(o*.95,l/2*(n.front?.42:.8)),h={c:i.c,dx:-i.dz,dz:i.dx,l:i.w+1.6,w:l};r.push(...lu(h,e,c,{...n,wall:n.middle||n.wall,bare:.1},{over:.6,end:.9}))}return{k:n,f:i,out:r,flat:!1,rise:o,R:a}}function Mn(s,t,e={}){return new xe({glslVersion:Re,side:e.side??_i,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${ze}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Ze}${Ti} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var Ry=(s,t)=>{let e=new _e(t).getRGB({},vn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Je(i,3)),s};function He(s){let t=[],e=[],n=[],i=[];for(let[o,a,l]of s){o=o.clone(),l&&o.applyMatrix4(l),Ry(o,a);let c=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.color.array);let h=o.attributes.position.count;if(o.index)for(let f of o.index.array)i.push(f+c);else for(let f=0;f<h;f++)i.push(f+c)}let r=new Te;return r.setAttribute("position",new jt(t,3)),r.setAttribute("normal",new jt(e,3)),r.setAttribute("color",new jt(n,3)),r.setIndex(i),r}var Dt=(s,t,e,n=0,i=0,r=0)=>new he().compose(new V(s,t,e),new Ue().setFromEuler(new nn(n,i,r)),new V(1,1,1)),dt=(s,t,e)=>new ji(s,t,e),Ae=(s,t,e,n=10)=>new gs(s,t,e,n);function Bf(s,t,e,n={}){let i=[],r=[],o=(p,m,y,M)=>{i.push(...p,...m,...y);for(let _=0;_<3;_++)r.push(...M)},a=(p,m,y,M,_)=>{o(p,m,y,_),o(p,y,M,_)},l=[.45,.43,.41],c=[.16,.22,.28],h=p=>new _e(p).getRGB({},vn),f=p=>{let m=h(p);return[m.r,m.g,m.b]},g=[];for(let p of s.info.buildings){if(n[p.name])continue;let m=p.p,y=m.length,M=p.y-3,_=p.y+p.h,S=0;for(let C=0;C<y;C++)S+=m[C][0]*m[(C+1)%y][1]-m[(C+1)%y][0]*m[C][1];let b=S<0?m:[...m].reverse(),x=Kl(p.name,m,_),w=f(x.k.wall);if(g.push(...x.out),x.plain){let C=b.reduce((N,F)=>N+F[0],0)/y,A=b.reduce((N,F)=>N+F[1],0)/y,U=b.map(N=>{let F=Math.hypot(N[0]-C,N[1]-A);return[N[0]+(N[0]-C)/F*.9,N[1]+(N[1]-A)/F*.9]}),D=[.95,.96,.98],I=In.triangulateShape(U.map(N=>new Et(N[0],N[1])),[]);for(let N of I)o(...N.map(F=>[U[F][0],_+.5,U[F][1]]),D);U.forEach((N,F)=>{let H=U[(F+1)%y];a([N[0],_-.15,N[1]],[N[0],_+.5,N[1]],[H[0],_+.5,H[1]],[H[0],_-.15,H[1]],D)})}b.forEach((C,A)=>{let U=b[(A+1)%y],D=Math.hypot(U[0]-C[0],U[1]-C[1]),I=(U[0]-C[0])/D,N=(U[1]-C[1])/D,F=N*.06,H=-I*.06,k=(T,B,P=0)=>[C[0]+I*T+F*P,B,C[1]+N*T+H*P];a(k(0,M),k(0,p.y+1.1),k(D,p.y+1.1),k(D,M),l),a(k(0,p.y+1.1),k(0,_),k(D,_),k(D,p.y+1.1),w);for(let T=p.y+1.5;T+1.5<_;T+=3)for(let B=1.2;B+1.6<D;B+=2.8)for(let P of[-1,1]){let Z=[k(B,T,P),k(B,T+1.4,P),k(B+1.7,T+1.4,P),k(B+1.7,T,P)];a(...Z,c);let K=B+.85,Q=C[0]+I*K+F*P*1.3,W=C[1]+N*K+H*P*1.3,$=Math.atan2(-N,I);if(P>0)for(let[st,xt,ct,St]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])g.push([dt(st,xt,.14),x.k.trim,Dt(Q+I*ct,T+St,W+N*ct,0,$)])}if(g.push([dt(.22,_-p.y+.4,.22),x.k.trim,Dt(C[0],(_+p.y)/2,C[1])]),x.k.middle&&D>15){let T=D/2,B=Math.atan2(-N,I),P=(Z,K)=>Dt(C[0]+I*T+F*Z,K,C[1]+N*T+H*Z,0,B);for(let Z of[-1,1]){g.push([dt(6.2,_-p.y,.3),x.k.middle,P(Z*3,(_+p.y)/2)],[dt(4.4,_-p.y-2.2,.36),"#22384a",P(Z*3.4,(_+p.y)/2+.6)]);for(let K of[-1.5,0,1.5])g.push([dt(.16,_-p.y-2.2,.46),x.k.trim,P(Z*3.4,(_+p.y)/2+.6).multiply(Dt(K,0,0))])}}if(x.k.porch&&D>14){let T=D/2,B=Math.atan2(-N,I),P=(Z,K,Q)=>Dt(C[0]+I*(T+Z)-N*-K,Q,C[1]+N*(T+Z)+I*-K,0,B);for(let Z of[-1,1]){for(let K of[-5,-1.7,1.7,5])g.push([dt(.34,3.1,.34),x.k.porch,P(K,Z*2.2,p.y+1.55)]);g.push([dt(11,.3,2.6),x.k.porch,P(0,Z*1.1,p.y+3.2)],[dt(11.4,.22,2.9),"#f3f6fb",P(0,Z*1.15,p.y+3.46)],[dt(10.6,.12,.12),x.k.porch,P(0,Z*2.2,p.y+1.05)])}}})}let d=new Te;d.setAttribute("position",new jt(i,3)),d.setAttribute("color",new jt(r,3)),d.computeVertexNormals();let u=new qe;if(u.add(new le(d,Mn(t,e,{side:me}))),u.children[0].frustumCulled=!1,g.length){let p=new le(He(g),Mn(t,e,{side:me}));p.frustumCulled=!1,u.add(p)}let v=[];for(let p of s.jumps)for(let m of[-1,1])for(let[y,M]of[[0,"#e8581c"],[-p.up,"#1c62e8"]]){let _=p.x+p.dx*y-p.dz*m*(p.w+1.2),S=p.z+p.dz*y+p.dx*m*(p.w+1.2);v.push([Ae(.035,.035,2,6),M,Dt(_,s.y(_,S)+.8,S)])}if(v.length){let p=new le(He(v),Mn(t,e));p.frustumCulled=!1,u.add(p)}return u}var Ai=.54,du=3.12,ec=3.55,$e=2.9,Xn=3.72,cr=(s,t,e)=>new V(s,t,e),jl=(s,t,e=14,n=7)=>new io(new $s(s.map(i=>cr(...i)),!1,"catmullrom",.35),e,t,n),Mo=(s,t,e,n=.03)=>{let i=new yi,r=s/2-n,o=t/2-n;i.moveTo(-r,-o-n),i.lineTo(r,-o-n),i.quadraticCurveTo(r+n,-o-n,r+n,-o),i.lineTo(r+n,o),i.quadraticCurveTo(r+n,o+n,r,o+n),i.lineTo(-r,o+n),i.quadraticCurveTo(-r-n,o+n,-r-n,o),i.lineTo(-r-n,-o),i.quadraticCurveTo(-r-n,-o-n,-r,-o-n);let a=new js(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-n)/2),a},cn="#a3abb0",Ss="#2a2e32",Ql="#23272c",hu="#e2b117";function Iy(s,t){let e=s*Ai,n=e/2+.05,i=-du,r=[];if(r.push([dt(.13,.15,t?.62:.34),Ss,Dt(0,-.02,0)],[Ae(.05,.05,.3,8),cn,Dt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([Ae(.07,.07,.05,10),"#111",Dt(.12,.06,o,0,0,Math.PI/2)]);r.push([jl([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),cn]),r.push([jl([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),cn]),r.push([dt(e+.1,.05,.05),cn,Dt(0,i-.1,.12)],[dt(e+.1,.05,.05),cn,Dt(0,i-.1,-.22)],[dt(e+.06,.05,.04),cn,Dt(0,i+.62,.32)]);for(let o=0;o<s;o++){let a=(o-(s-1)/2)*Ai;r.push([Mo(Ai-.05,.09,.46),Ql,Dt(a,i-.045,-.1,.05)],[Mo(Ai-.05,.56,.08),Ql,Dt(a,i+.34,.27,-.16)],[Mo(Ai-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",Dt(a,i+.53,.245,-.16)])}return He(r)}var Py=s=>{let t=s*Ai,e=-du;return He([[dt(.07,1.8,.07),cn,Dt(.12,-.9,.1)],[dt(t+.1,.05,.05),cn,Dt(0,-1.82,.25)],...[-1,1].map(n=>[dt(.05,1.35,.05),cn,Dt(n*(t/2+.05),e+.66,.25)]),[dt(t,.09,.46),Ql,Dt(0,e-.04,-.1)],[dt(t,.56,.08),Ql,Dt(0,e+.34,.27,-.16)]])};function Ly(s){let t=s*Ai,e=t/2-.02,n=[[jl([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),Ss]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*Ai+Ai/2,o=s===2?0:r;n.push([jl([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),Ss],[Ae(.02,.02,s===2?.8:.86,6),Ss,Dt(o,-1,-.6,0,0,Math.PI/2)])}return He(n)}function zf(s){let t=[[dt($e*2+.5,.34,.36),cn,Dt(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([dt(.16,.5,3.2),Ss,Dt(e*($e-.1),-.45,0)]);return He(t)}for(let e of[-1,1]){let n=e*$e;t.push([dt(.1,.16,3),"#7d868c",Dt(n-e*.13,-.52,0)],[dt(.12,.42,.5),cn,Dt(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([dt(.08,.12,1.25),"#6b747a",Dt(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([Ae(.215,.215,.07,18),"#17191b",Dt(n,-.24,r,0,0,Math.PI/2)],[Ae(.15,.15,.09,12),"#9aa3a9",Dt(n,-.24,r,0,0,Math.PI/2)])}t.push([dt(.42,.03,3.6),"#868f95",Dt(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([dt(.03,.03,3.6),hu,Dt(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([dt(.03,.95,.03),hu,Dt(n-e*.73,-.45,i)]);t.push([dt(.11,1.75,.11),cn,Dt(n-e*.95,0,0)],[dt(.12,.1,.12),hu,Dt(n-e*.3,.86,0)])}return t.push([dt($e*2+.6,.13,.13),cn,Dt(0,.88,0)],[Ae(.05,.05,.5,8),Ss,Dt(0,1.1,0)]),He(t)}var Ny=He([[new gs(.27,.43,1,18,1,!0),cn,Dt(0,.5,0)]]),Dy=(()=>{let s=[];for(let t of[-.2,.2])s.push([dt(.035,1,.035),"#79828a",Dt(t,.5,.62)]);for(let t=0;t<4;t++)s.push([dt(.4,.025,.025),"#79828a",Dt(0,(t+.5)/4,.62)]);return s.push([dt(.03,.03,.32),"#79828a",Dt(0,.5,.46)]),He(s)})();function Uy(s,t,e,n){let i=new yi;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new js(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var uu=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),tc=class{constructor(t,e,n){this.group=new qe,this.lifts=[];let i=Mn(e,n,{gloss:.35}),r=Mn(e,n,{gloss:.7,side:me}),o=Mn(e,n,{gloss:2.4,side:me}),a=[],l=[],c=[],h=[],f=[];this.world=t,this.booths=[],this.lines=[];for(let m of t.info.lifts){let y=m.line;t.base(...y[0])>t.base(...y.at(-1))&&(y=[...y].reverse());let M=ui(y);if(M<60)continue;let _=y[0],S=y.at(-1),b=Math.hypot(S[0]-_[0],S[1]-_[1]),x=(S[0]-_[0])/b,w=(S[1]-_[1])/b,C=Math.atan2(-x,-w),A=!!m.fast,U=A?5:2.4,D=t.info.pylons.map(T=>{let B=(T[0]-_[0])*x+(T[1]-_[1])*w;return Math.abs((T[0]-_[0])*-w+(T[1]-_[1])*x)<9&&B>12&&B<M-12?B:-1}).filter(T=>T>0).sort((T,B)=>T-B);if(D=D.filter((T,B)=>!B||T-D[B-1]>8),D.length<2){let T=Math.round(M/85);D=Array.from({length:T-1},(B,P)=>(P+1)*M/T)}let I=T=>{let B=-1e9;for(let P of[-1,1])for(let Z of[-4,0,4])B=Math.max(B,t.base(T[0]-w*P*$e+x*Z,T[1]+x*P*$e+w*Z));return B},N=[{s:0,y:I(_)+Xn},...D.map(T=>{let B=Ye(y,T);return{s:T,y:t.base(...B)+9.6,p:B,tower:!0}}),{s:M,y:I(S)+Xn}],F={...m,line:y,len:M,dx:x,dz:w,yaw:C,pts:N,gap:$e,v:U,fast:A,arc:Math.PI*$e,rate:1,phase:0};F.total=2*(M+F.arc),this.lifts.push(F);for(let T=0;T<60;T++){let B=0;for(let P=5;P<M-5;P+=4)for(let Z of[-1,1]){let K=this.at(F,P,Z),Q=t.y(K[0],K[2])+Xn+Math.min(2.2,Math.min(P,M-P)*.06)-K[1];if(Q<=.01)continue;B++;let W=1;for(;W<N.length-1&&N[W].s<P;)W++;((P-N[W-1].s)/(N[W].s-N[W-1].s)>.5||W===1)&&W<N.length-1?N[W].y+=Q*.6:W>1&&(N[W-1].y+=Q*.6)}if(!B)break}let H=T=>{if(!A)return U;let B=(T+F.arc/2)%(F.total/2),P=Math.abs(B>F.total/4?B-F.total/2:B)-F.arc/2;return .95+(U-.95)*uu((P-3)/11)};F.T=[0];for(let T=0;T<F.total;T+=.5)F.T.push(F.T.at(-1)+.5/H(T+.25));F.time=F.T.at(-1),F.n=Math.round(F.time/({6:8.5,4:7.5,2:6.2}[m.seats]||7)),F.gapT=F.time/F.n,F.booth=[],N.forEach((T,B)=>{if(T.tower){let P=t.base(...T.p)-1.2;h.push({x:T.p[0],z:T.p[1],y:T.y,g:P,yaw:C}),c.push([String(B),T.p[0]-x*.46,Math.min(T.y-2,P+5.2),T.p[1]-w*.46,C,.62])}}),[[_,N[0].y,1],[S,N.at(-1).y,-1]].forEach(([T,B,P])=>{let Z=B-Xn,K=Dt(T[0],B,T[1],0,C),Q=(yt,Vt,...Qt)=>a.push([yt,Vt,K.clone().multiply(Dt(...Qt))]),W=-P;if(A){l.push(["shell",K.clone().multiply(Dt(0,-.32,W*3.4))]),Q(dt(1.3,Xn+4,1.6),"#b9c0c4",0,-Xn/2-2,W*-.6),Q(dt(.8,Xn+4,1.1),"#b9c0c4",0,-Xn/2-2,W*6.6),Q(dt(5,.25,14.4),"#50585e",0,-.3,W*3.4);for(let yt of[-1,1]){Q(dt(.12,.14,13.4),"#7f888e",yt*$e,.22,W*3.4);for(let Vt=0;Vt<16;Vt++)Q(Ae(.16,.16,.1,10),"#16181a",yt*$e,.42,W*(3.4+(Vt-7.5)*.8),0,0,Math.PI/2)}Q(Ae(2.7,2.7,.16,36),"#6b7379",0,.1,-W*.2)}else{Q(Ae($e,$e,.1,40),"#8b9399",0,0,0),Q(new no($e-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let yt=0;yt<6;yt++)Q(dt($e*1.9,.16,.14),"#666f75",0,.1,0,0,yt*Math.PI/6);Q(Ae(.34,.34,.7,14),Ss,0,.1,0),Q(Ae(.36,.5,Xn+4,18),cn,0,-Xn/2-2.1,0),Q(dt(.5,.42,5.6),cn,0,.72,W*1.9),Q(dt(.6,Xn+5,.6),cn,0,-Xn/2-1.6,W*4.4);for(let yt of[-1.5,1.5])Q(dt(.1,2.5,.1),cn,yt,1.9,-W*.13);Q(dt(3.1,.1,.1),cn,0,.72,-W*.13),Q(dt(3.62,.74,.05),"#3a4046",0,2.75,-W*.165),P>0&&(Q(Mo(1.7,1.25,3,.18),"#2f5d8c",0,1.55,W*1.3),Q(dt(1.74,.14,3.04),"#e8ecef",0,1.25,W*1.3))}let $=$e+3.1,st=W*1.5,xt=T[0]-w*$+-x*st,ct=T[1]+x*$-w*st,St=Math.max(t.base(xt,ct),Z-.6)-B,Zt=(yt,Vt,Qt,J,it,...ht)=>Q(yt,Vt,$+Qt,St+J,st+it,...ht);this.booths.push([xt,ct]),F.booth.push([xt,ct]),Zt(dt(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[yt,Vt]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])Zt(dt(.14,1.4,.14),"#4d3826",yt,1.65,Vt);if(Zt(dt(3.1,.14,3.5),"#3b2c20",0,2.38,0),Zt(Mo(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",dt(2.16,1.3,2.56),K.clone().multiply(Dt($,St+1.62,st))]),Zt(dt(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),Zt(dt(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),Zt(Ae(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([m.name,T[0]+x*W*(A?-4.36:-.2)*-1*(P>0,1),B+(A?.95:2.75),T[1]+w*W*(A?-4.36:-.2)*-1,P>0?C+Math.PI:C,3.6,1]),P>0){let yt=Math.min(4,Math.max(2,m.seats/2+1)),Vt=-Xn+.1;for(let Qt=0;Qt<=yt;Qt++)for(let J=0;J<5;J++){let it=$e+(Qt-yt/2)*1.35,ht=3.5+J*2.4,At=T[0]-w*it-x*ht,_t=T[1]+x*it-w*ht,Xt=t.y(At,_t)-B;if(!this.blocked(xt,ct,At,_t)&&(Q(Ae(.028,.028,1.3,7),"#e8641c",it,Xt+.5,ht),J)){let Gt=T[0]-w*it-x*(ht-2.4),fe=T[1]+x*it-w*(ht-2.4),ue=t.y(Gt,fe)-B,ve=Math.hypot(2.4,Xt-ue);Q(dt(.022,.022,ve),"#1c3f8f",it,(Xt+ue)/2+1,ht-1.2,Math.atan2(-(Xt-ue),2.4))}}for(let Qt=0;Qt<yt;Qt++)for(let J=0;J<4;J++){let it=$e+(Qt+.5-yt/2)*1.35,ht=4.2+J*2+(Qt*7+J*3)%5*.1;this.lines.push([T[0]-w*it-x*ht,T[1]+x*it-w*ht,C+((Qt*5+J*3)%7-3)*.07,F])}Q(dt(2.6,.05,.16),"#c81e1e",$e,Vt-.02,1.4)}});let k=[];for(let T=0;T<F.total;){let B=this.loop(F,T);k.push([B[0],B[1]+0,B[2]]),T+=T>M&&T<M+F.arc||T>2*M+F.arc?.6:5}f.push(k)}let g=(m,y,M=!0)=>{let _=new le(m,y);return _.frustumCulled=!1,this.group.add(_),M&&this.solid.push(_),_};this.solid=[],g(He(a),i);let d=Uy(15.4,6.5,2.35,.85),u=[],v=[];for(let m of l)if(m[0]==="glass")v.push([m[1],"#1d2a33",m[2]]);else{let y=m[1];u.push([d,"#dfe5e9",y]);for(let M of[-1,1])v.push([dt(.05,.72,12.6),"#101820",y.clone().multiply(Dt(M*3.4,1.12,0))]),u.push([dt(.06,.16,13.2),"#b3261e",y.clone().multiply(Dt(M*3.36,.42,0,0,0,M*-.1))]);for(let M of[-1,1])v.push([dt(4.6,.85,.05),"#101820",y.clone().multiply(Dt(0,1.2,M*7.7))])}g(He(u),r),g(He(v),o);let p=(m,y,M=!0)=>{let _=new Bi(m,i,y);return _.frustumCulled=!1,_.count=0,this.group.add(_),M&&this.solid.push(_),_};this.towers=h,this.tube=p(Ny,h.length),this.heads=p(zf(!1),24),this.ladders=p(Dy,24),this.headF=p(zf(!0),h.length,!1),this.kinds={};for(let m of[2,4,6])this.kinds[m]={near:p(Iy(m,m===6),14),far:p(Py(m),320,!1),bar:p(Ly(m),14)};this.ribbon=fu(f,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(bs(c,e,n)),this.cx=this.cz=1e9,this.m=new he,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],o=t.pts[i],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,c=Ye(t.line,e);return[c[0]-t.dz*n*$e,l,c[1]+t.dx*n*$e]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/$e:(e-2*t.len-t.arc)/$e,r=n?t.line.at(-1):t.line[0],o=(n?t.pts.at(-1):t.pts[0]).y,a=n?1:-1,l=a*$e*Math.cos(i),c=a*$e*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,o,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<i&&(i=a,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*Ai}taken(t,e,n){let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new nn(0,0,0,"YXZ"),i=new Ue,r=cr(0,0,0),o=cr(1,1,1),a=this.m,l=new he,c={2:[0,0],4:[0,0],6:[0,0]},h=this.riders;h&&h.begin();for(let f of this.lifts){let g=this.kinds[f.seats]||this.kinds[4],d=c[f.seats]||c[4];for(let u=0;u<f.n;u++){let v=this.chairU(f,u),p=this.loop(f,v),m=Math.hypot(p[0]-t.x,p[1]-t.y,p[2]-t.z);if(m>1500)continue;let y=e&&e.L===f&&e.i===u,M=y?0:Math.sin(f.phase*1.3+u*2.1)*.018;if(i.setFromEuler(n.set(M,- -p[3],0)),a.compose(r.set(p[0],p[1],p[2]),i,o),m<42&&d[0]<14){g.near.setMatrixAt(d[0],a);let _=v<f.len,S=_?1-uu((v-14)/8)+uu((v-f.len+26)/8):1;g.bar.setMatrixAt(d[0]++,l.copy(a).multiply(Dt(0,-du+.64,.22,S*1.75)))}else d[1]<320&&g.far.setMatrixAt(d[1]++,a);if(h&&m<420&&v>1.5&&v<f.len-2)for(let _=0;_<f.seats;_++)this.taken(f,u,_)&&!(y&&_===e.k)&&h.add(l.copy(a).multiply(Dt(this.seat(f,u,_),-ec,0)),u*7+_*3+f.seats,m)}}for(let f of[2,4,6]){let g=this.kinds[f];g.near.count=g.bar.count=c[f][0],g.far.count=c[f][1];for(let d of[g.near,g.bar,g.far])d.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let f=0,g=0,d=0;for(let u of this.towers){let v=u.y-.7-u.g,p=Math.hypot(u.x-t.x,u.z-t.z);i.setFromEuler(n.set(0,u.yaw,0)),this.tube.setMatrixAt(d++,a.compose(r.set(u.x,u.g,u.z),i,cr(1,v,1))),p<170&&f<24?(this.ladders.setMatrixAt(f,a),this.heads.setMatrixAt(f++,a.compose(r.set(u.x,u.y,u.z),i,o))):this.headF.setMatrixAt(g++,a.compose(r.set(u.x,u.y,u.z),i,o))}this.tube.count=d,this.heads.count=this.ladders.count=f,this.headF.count=g;for(let u of[this.tube,this.heads,this.ladders,this.headF])u.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let o=r?i.line.at(-1):i.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+n)return[o[0],o[1],.75+n,a];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function fu(s,t,e,n,i=0){let r=[],o=[],a=[],l=[];for(let g of s)for(let d=0;d<g.length;d++){let u=g[Math.max(0,d-1)],v=g[Math.min(g.length-1,d+1)],p=cr(v[0]-u[0],v[1]-u[1],v[2]-u[2]).normalize(),m=r.length/3;for(let y of[-1,1])r.push(...g[d]),o.push(p.x,p.y,p.z),a.push(y);d&&l.push(m-2,m-1,m,m-1,m+1,m)}let c=new Te,h=(g,d)=>new jt(g,d);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(o,3)),c.setAttribute("aS",h(a,1)),c.setIndex(l);let f=new le(c,new xe({glslVersion:Re,side:me,uniforms:{...t,uR:{value:e},uCol:{value:cr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ze} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return f.frustumCulled=!1,f.renderOrder=2,f}function bs(s,t,e,n={}){let i=[...new Set(s.map(S=>S[0]))],r=S=>S.length>3,o=document.createElement("canvas"),a=128,l=[],c=0;for(let S of i)l.push([S,c]),c+=a;let h=Math.ceil(c/2048),f=640;o.width=f*h,o.height=Math.min(2048,c||1);let g=o.getContext("2d"),d={};g.textAlign="center",g.textBaseline="middle";for(let[S,b]of l){let x=Math.floor(b/2048)*f,w=b%2048,C=n[S]||{},A=C.w||(r(S)?f:128);g.fillStyle=C.bg||(r(S)?"#163a5c":"#f4f4f0"),g.fillRect(x,w,A,a),g.strokeStyle=C.fg||(r(S)?"#ffffff":"#16181b"),g.lineWidth=6,g.strokeRect(x+7,w+7,A-14,a-14),g.fillStyle=C.fg||(r(S)?"#fff":"#111");let U=S.split("|");U.forEach((D,I)=>{let N=C.f||(r(S)?U.length>1?50:66:84);do g.font=`800 ${N}px system-ui,sans-serif`;while(g.measureText(D).width>A-44&&(N-=3)>14);g.fillText(D,x+A/2,w+a*(I+.5)/U.length*(U.length>1?.84:1)+(U.length>1?a*.08:4))}),d[S]=[x/o.width,w/o.height,A/o.width,a/o.height,A/a]}let u=[],v=[],p=[],m=[];for(let[S,b,x,w,C,A]of s){let[U,D,I,N,F]=d[S],H=A/F,k=Math.cos(C),T=Math.sin(C),B=u.length/3;for(let[P,Z]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])u.push(b+k*P*A,x+Z*H,w-T*P*A),p.push(T,0,k),v.push(U+I*(P+.5),D+N*(.5-Z));m.push(B,B+1,B+2,B,B+2,B+3)}let y=new ms(o);y.flipY=!1,y.anisotropy=8,y.generateMipmaps=!0,y.minFilter=Ln;let M=new Te;M.setAttribute("position",new jt(u,3)),M.setAttribute("normal",new jt(p,3)),M.setAttribute("uv",new jt(v,2)),M.setIndex(m);let _=new le(M,new xe({glslVersion:Re,side:me,uniforms:{...t,tLight:e,tS:{value:y}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ze} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return _.frustumCulled=!1,_}var Fy="#2a63d8";function kf(s,t,e){let n=new qe,i=[],r=[],o={},a=d=>Math.atan2(-d[0],-d[1]);for(let d of s.parks){let[u,v]=d.posts,p=[(u[0]+v[0])/2,(u[1]+v[1])/2],m=a(d.dir),y=Math.max(s.y(...u),s.y(...v))+4.6,M=`${d.name.toUpperCase()}|TERRAIN PARK`;o[M]={bg:"#e0471c",fg:"#fff"};for(let[S,b]of[u,v]){let x=s.y(S,b),w=y-x+.9;i.push([Ae(.16,.19,w,12),"#20262d",Dt(S,x+w/2-.5,b)])}let _=Math.hypot(u[0]-v[0],u[1]-v[1]);for(let S of[-.85,.85])i.push([dt(_,.12,.12),"#20262d",Dt(p[0],y-.6+S,p[1],0,m)]);for(let S of[0,Math.PI])r.push([M,p[0]+Math.sin(m+S)*.07,y-.6,p[1]+Math.cos(m+S)*.07,m+S,7.6]);for(let S of d.lines){let b=S.jumps[0],x=ou[S.size],w=[b.dx,b.dz],C=`${x.name.toUpperCase()}|JUMPS`,A=b.x-b.dx*(b.up+9)-b.dz*(b.w+2.2),U=b.z-b.dz*(b.up+9)+b.dx*(b.w+2.2),D=s.y(A,U);o[C]={bg:x.bg,fg:"#fff"},i.push([Ae(.05,.05,2.6,8),"#20262d",Dt(A,D+1,U)]);for(let I of[0,Math.PI])r.push([C,A+Math.sin(a(w)+I)*.07,D+2.1,U+Math.cos(a(w)+I)*.07,a(w)+I,2.3])}}if(i.length){let d=new le(He(i),Mn(t,e));d.frustumCulled=!1,n.add(d),n.solid=[d],n.add(bs(r,t,e,o))}let l=[],c=[],h=new _e(Fy),f=(d,u,v)=>{let p=d.x+d.dx*u-d.dz*v,m=d.z+d.dz*u+d.dx*v;return[p,s.y(p,m)+.045,m]},g=(d,u,v,p,m,y,M)=>{for(let _=0;_<y;_++)for(let S=0;S<M;S++){let b=C=>u+(v-u)*C/y,x=C=>p+(m-p)*C/M,w=[f(d,b(_),x(S)),f(d,b(_+1),x(S)),f(d,b(_+1),x(S+1)),f(d,b(_),x(S+1))];for(let C of[0,1,2,0,2,3])l.push(...w[C]),c.push(h.r,h.g,h.b)}};for(let d of s.jumps)if(d.park){g(d,-.38,-.04,-d.w+.1,d.w-.1,1,10);for(let u of[-1,1])g(d,-d.up*.8,-.38,u*(d.w-.1),u*(d.w-.32),8,1)}if(l.length){let d=new Te;d.setAttribute("position",new jt(l,3)),d.setAttribute("color",new jt(c,3)),d.computeVertexNormals();let u=new le(d,Mn(t,e,{side:me,gloss:0}));u.frustumCulled=!1,n.add(u)}return n}var Ei=9.81,Vf=78,Gf=.86,ur=1/120,pu=.98,Hf=.5,Wf=1.16,Dn=(s,t,e)=>Math.min(e,Math.max(t,s)),rs=s=>Math.atan2(Math.sin(s),Math.cos(s)),So=s=>(s=Dn(s,0,1),s*s*(3-2*s)),Xf=.95,Oy={},hr=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:pu,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let o=this.x+Math.sin(e+n)*r,a=this.z-Math.cos(e+n)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(i=!1)})}if(i)return rs(e+n)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),n=this.w;if(this.away=0,e<3||this.air)return t;let i=Math.atan2(this.vx,-this.vz),r=Dn(e*1.7,9,30),o=t*.5,a=c=>{let h=i+c,f=Math.sin(h),g=-Math.cos(h),d=r;return n.eachTree(this.x+f*r/2,this.z+g*r/2,r/2+2,u=>{let v=n.tx[u]-this.x,p=n.tz[u]-this.z,m=v*f+p*g;m>0&&m<d&&Math.abs(v*g-p*f)<1.5&&(d=m)}),d},l=a(o);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let f=a(h)-Math.abs(h-o)*r*.35;f>c&&(c=f,this.away=h)}c<=l?this.away=0:this.away=Dn((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return Dn(t+this.away,-1,1)}step(t,e=ur){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=Oy);let o=this.down>0?0:Dn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&(o=this.help(o)),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=Xf,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,o,e):this.ski(t,o,e),this.x=Dn(this.x,12,ze-12),this.z=Dn(this.z,12,ze-12),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],f=Math.hypot(l,h,c);l/=f,h/=f,c/=f;let g=h*r[2]-c*r[1],d=c*r[0]-l*r[2],u=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let p=this.vx*l+this.vy*h+this.vz*c,m=this.vx*g+this.vy*d+this.vz*u,y=Math.hypot(p,m),M=i.surface(this.x,this.z,0),_=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*_));let S=t.tuck&&!o,b=t.brake&&!o,x=Math.abs(this.edge),w=15*Math.cos(x*1.02)/(S?.62:1),C=0;if(!o){let Vt=y/w*Math.sign(this.edge)*So(x/.25),Qt=(1.25+.35*_-.5*M)*Ei/Math.max(y,2.5),J=this.edge*(this.easy?3.2/(1+(y/11)**2):2.5/(1+(y/7)**2));if(C=Dn(Vt+J,-Qt-.5,Qt+.5),b&&y>.4){let it=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||rs(this.yaw-it)||1)>0?1:-1),C=Dn(rs(it+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=rs(this.yaw+C*n)}let A=Ei*r[1],U=this.load,D=-Ei*h,I=-Ei*d,N=o?.7:S?.2:.52,F=.5*Gf*N*y/Vf+(this.easy&&!o?Math.max(0,y-(S?17:11))*.045:0),H=(o?.45:.032+.012*(this.fresh||0)+.035*(1-_)+M*.4)*A*U;p+=(D-F*p)*n,m+=(I-F*m)*n,p-=Math.sign(p)*Math.min(Math.abs(p),H*n);let k=(o?.3:b?this.easy?.95:.62:(1.05+.5*_)*(.55+.45*So(x*1.6)+.35*So(1-y/4)))*A*Math.max(.15,U),T=Math.abs(m),B=Math.min(T,k*n);if(m-=Math.sign(m)*B,!o&&!b&&(p+=Math.sign(p)*B*.32*Math.min(1,Math.abs(p)/6)),this.slip=T,this.carve=Math.abs(C)*y/Ei,o){let Vt=Math.hypot(p,m),Qt=Math.max(0,Math.min(Vt,y)-(3.5+1.1*y)*n),J=Vt?Qt/Vt:0;p*=J,m*=J}if(this.vx=l*p+g*m,this.vy=h*p+d*m,this.vz=c*p+u*m,this.lean+=(Dn(Math.atan2(C*y,Ei),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let Vt=Math.exp(-7*n);this.vx*=Vt,this.vy*=Vt,this.vz*=Vt}this.skating=!!S&&y<4.2&&D<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let P=this.y,Z=P+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let K=i.y(this.x,this.z),Q=(K-P)/n,W=t.jump&&!o;this.crouch=Dn(this.crouch+(W?n*3.2:-n*7),0,1);let $=0;this.wasJump&&!W&&!o&&($=1.7+2.5*this.jumpLoad),W&&(this.jumpLoad=this.crouch),this.wasJump=W;let st=!o&&this.speed>4&&this.lastG-Q>1.6&&this.lastG>this.vy-1,xt=this.lastG;this.lastG=st?0:Q;let ct=(o?.3:this.rise>0?.56+(pu-.56)*So(1-this.rise/Xf):S?.68:pu)-(W?.28*this.crouch:0),St=this.legV,Zt=Dn(95*(ct-this.leg)+15*(Q-St)+Ei,0,62);St+=(Zt-Ei)*n;let yt=Z+St*n-K;this.load+=(Zt/Ei-this.load)*.2,yt<Hf&&!o&&(St=Math.max(St,Q),yt=Hf),o&&(yt=Dn(yt,.25,.45),St=Q),this.leg=yt,this.legV=St,this.y=K,!o&&(st||$||this.rise<=0&&yt>Wf||Zt<=0&&yt>ct+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=$||st?Math.max(this.vy,st?xt:Q*.92)+($||(W?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(St,this.vy+3)),this.y=K+.02,this.jumped=!!$||st&&!!W,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(yt,Wf),($||st&&W)&&this.emit("pop"))}fly(t,e,n){let i=.5*Gf*(t.tuck?.3:.55)*this.speed/Vf;if(this.vx-=this.vx*i*n,this.vy-=(Ei+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let o=this.jumped?1:So((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let a=Dn(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,n*(a?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=rs(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(rs(this.yaw-i)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(rs(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let f=Math.round(Math.abs(this.spin)/Math.PI)*180,g=Math.round(Math.abs(this.flip)/(2*Math.PI)),d=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",n);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",n);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!a&&r>2&&(this.yaw=i),a&&r>1&&(this.yaw=rs(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:f,flips:g,back:d,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let u=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];u<0&&(this.vx-=u*e[0],this.vy-=u*e[1],this.vz-=u*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;{let n=e.postHit(this.x,this.z),i=n||e.liftHit&&e.liftHit(this.x,this.z);if(i&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=i,c=l?(this.x-r)/l:1,h=l?(this.z-o)/l:0,f=-(this.vx*c+this.vz*h);this.x=r+c*(a+.02),this.z=o+h*(a+.02),f>0&&(this.vx=(this.vx+c*f*1.25)*.55,this.vz=(this.vz+h*f*1.25)*.55),f>3.5&&!t&&this.crash(n?"Hit the park sign":"Hit a lift tower",f)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],o=this.z-e.tz[n],a=.32+i*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?o/l:0,f=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(a+.24),this.z=e.tz[n]+h*(a+.24),f>0&&(this.vx=(this.vx+c*f*1.25)*.55,this.vz=(this.vz+h*f*1.25)*.55),f>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",f)});for(let n of e.info.buildings){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!ws(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-i[0],a=this.z-i[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function ws(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var qf="out vec4 o; in vec2 vUv;",By="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",Ts=(s,t,e,n,i,r={})=>{let o=new Oi(s,t,e,n,i);return Object.assign(o,{magFilter:Qe,minFilter:Qe,wrapS:zn,wrapT:zn},r),o.needsUpdate=!0,o},bo=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),nc=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let o={generateMipmaps:!0,minFilter:Ln,anisotropy:8},a={magFilter:Oe,minFilter:Oe},l=Ts(e.height,Be,Be,ir,An,a),c=Ts(bo(e.mask),Be,Be,sn,tn,o),h=Ts(bo(e.light),Be,Be,sn,tn,o),f=e.photo,g=Ts(bo(f.data),f.w,f.w,sn,tn,o),d=Ts(e.rand,256,256,sn,tn,a);this.quadCam=new ns(-1,1,1,-1,0,1),this.quad=new le(new li(2,2)),this.quad.frustumCulled=!1,this.qs=new $i,this.qs.add(this.quad);let u=(_,S)=>new un(_,_,{type:Wn,format:sn,depthBuffer:!1,generateMipmaps:!!S,minFilter:S?Ln:Qe,magFilter:Qe,anisotropy:S?8:1}),v=u(Be,!0);this.pass(new xe({glslVersion:Re,uniforms:{tH:{value:l}},vertexShader:By,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${qf}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Be-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let p=new ci,m=[null,...e.jumps],y=_=>new dn(new Float32Array(m.flatMap(S=>S?_(S):[0,0,0,0])),4);p.setAttribute("position",new jt([0,0,0,1,0,0,1,1,0,0,1,0],3)),p.setIndex([0,1,2,0,2,3]),p.setAttribute("aJA",y(_=>[_.x,_.z,_.dx,_.dz])),p.setAttribute("aJB",y(_=>[_.h,_.up,_.flat,_.w])),p.instanceCount=m.length,this.plain=this.quad.geometry,this.patches=p,this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([_,S,b])=>({rt:u(_,!0),n:_,size:S,step:b,c:new Et(-1e6,0)})),this.dm=new xe({glslVersion:Re,uniforms:{tMask:{value:c},tRand:{value:d},uC:{value:new Et},uS:{value:1},uE:{value:.1}},side:me,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${Ff} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${qf} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let M=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:g},tPaved:{value:Ts(bo(e.paved.data),e.paved.w,e.paved.w,sn,tn,o)},tLane:{value:Ts(bo(e.lane.data),Be,Be,sn,tn,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new V},uD1:{value:new V}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let f=c*i+h;n.push(f,f+i,f+1,f+1,f+i,f+i+1)}let o=new ci;o.setAttribute("position",new jt(e,3)),o.setIndex(n),this.inst=new dn(new Float32Array(3*600),3).setUsage(hi),o.setAttribute("aNode",this.inst);let a=new xe({glslVersion:Re,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Be-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Ze}${Ti} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/${ze}.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new le(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Be>>4,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Be;r++)for(let o=0;o<Be;o++){let a=(r>>4)*e+(o>>4),l=t[r*Be+o];l<n[a]&&(n[a]=l),l>i[a]&&(i[a]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let c=0;c<o;c++)for(let h=0;h<o;h++){let f=2*c*e+2*h;a[c*o+h]=Math.min(r.lo[f],r.lo[f+1],r.lo[f+e],r.lo[f+e+1]),l[c*o+h]=Math.max(r.hi[f],r.hi[f+1],r.hi[f+e],r.hi[f+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,n){this.levels.forEach((h,f)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let g=h.size/h.n*8;h.c.set(Math.round(e.x/g)*g,Math.round(e.z/g)*g),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.quad.geometry=this.patches,this.pass(this.dm,h.rt),this.quad.geometry=this.plain,this.uniforms["uD"+f].value.set(h.c.x,h.c.y,h.size)});let i=0,r=this.inst.array,o=new Pn,a=(h,f,g)=>{let d=32<<h,u=this.pyr[h],v=g*u.n+f,p=f*d,m=g*d,y=u.lo[v]-4,M=u.hi[v]+4;if(o.min.set(p,y,m),o.max.set(p+d,M,m+d),!n.intersectsBox(o))return;let _=Math.hypot(Math.max(p-t.x,0,t.x-p-d),Math.max(y-t.y,0,t.y-M),Math.max(m-t.z,0,t.z-m-d));if(h&&_<d*1.7){for(let S=0;S<4;S++)a(h-1,2*f+(S&1),2*g+(S>>1));return}i<600&&(r[i*3]=p,r[i*3+1]=m,r[i*3+2]=d,i++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let f=0;f<c;f++)a(l,f,h);this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),o=new Float32Array(i*i*3),a=[],l=(f,g)=>n[Math.min(e-1,Math.max(0,g))*e+Math.min(e-1,Math.max(0,f))];for(let f=0;f<i;f++)for(let g=0;g<i;g++){let d=(f*i+g)*3,u=2*g,v=2*f;r[d]=t.x+(u+.5)*t.cell,r[d+1]=l(u,v),r[d+2]=t.z+(v+.5)*t.cell;let p=(l(u+1,v)-l(u-1,v))/80,m=(l(u,v+1)-l(u,v-1))/80,y=Math.hypot(p,1,m);o[d]=-p/y,o[d+1]=1/y,o[d+2]=-m/y}for(let f=0;f<i-1;f++)for(let g=0;g<i-1;g++){let d=f*i+g,u=r[d*3],v=r[d*3+2];u>90&&u<ze-170&&v>90&&v<ze-170||a.push(d,d+i,d+1,d+1,d+i,d+i+1)}let c=new Te;c.setAttribute("position",new Je(r,3)),c.setAttribute("normal",new Je(o,3)),c.setIndex(a);let h=new le(c,new xe({glslVersion:Re,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ze} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${ze-8}.&&vP.z>8.&&vP.z<${ze-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function Yf(s){let t=new le(new eo(1,48,24),new xe({glslVersion:Re,side:fn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${Ze} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function zy(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,o=(f,g)=>{n.strokeStyle=g?"#6d6660":"#3a2c22",n.lineCap="round";for(let u=1022;u>24;u-=8)n.lineWidth=2+11*(u/1024),n.beginPath(),n.moveTo(f,u),n.lineTo(f,u-9),n.stroke();let d=g?34:74;for(let u=0;u<d;u++){let v=u/d,p=14+v*(1024*(g?.8:.93)),m=(g?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let y=0;y<(g?2:7);y++){let M=y%2?1:-1,_=m*(y<2?1:.35+.6*r()),S=_*(g?.1:.34+.2*r()),b=p+(r()-.5)*12;if(g){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(f,b),n.quadraticCurveTo(f+M*_*.5,b-4,f+M*_,b+S),n.stroke();continue}let x=Math.max(3,_/3.2|0);for(let w=0;w<=x;w++){let C=w/x,A=f+M*_*C,U=b+S*C*C,D=11*(1-C*.55)+3,I=18+30*r()*(.5+C*.5);n.strokeStyle=`rgb(${I*.72|0},${I*1.22|0},${I*.88|0})`,n.lineWidth=1.9;for(let N=0;N<3;N++)n.beginPath(),n.moveTo(A,U),n.lineTo(A+M*D*(.3+.5*r()),U+D*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let w=1;w<=x;w++){let C=w/x;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(f+M*_*C,b+S*C*C-2,3.4+2.6*r(),1.8+1.7*r(),M*.35*C,0,7),n.fill())}}}};o(128,!1),o(384,!0);let a=n.getImageData(0,0,512,1024),l=a.data,c=new Uint8Array(l);for(let f=0;f<l.length;f+=4)if(!c[f+3]){let g=f/4%512;l[f]=g<256?38:110,l[f+1]=g<256?56:104,l[f+2]=g<256?48:98,l[f+3]=0}let h=new Oi(new Uint8Array(l.buffer),512,1024,sn,tn);return h.generateMipmaps=!0,h.minFilter=Ln,h.magFilter=Qe,h.anisotropy=4,h.needsUpdate=!0,h}var Zf=s=>`${Ze}${s?Ti:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,ic=class{constructor(t,e,n,i){this.w=t,this.group=new qe,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:zy()},uNear:{value:this.near},tLight:n},o=t.info.trees,a=this.ty=new Float32Array(o);for(let b=0;b<o;b++)a[b]=t.base(t.tx[b],t.tz[b])-.25;let l=new Te;l.setAttribute("position",new jt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new xe({glslVersion:Re,side:me,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${ze}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:Zf(!1)}),h=256,f=ze/h,g=Array.from({length:f*f},()=>[]);for(let b=0;b<o;b++)g[Math.min(f-1,t.tz[b]/h|0)*f+Math.min(f-1,t.tx[b]/h|0)].push(b);if(this.thin=!i&&o>3e5,this.thin)for(let b of g)b.sort((x,w)=>(Math.imul(x,2654435761)>>>0)-(Math.imul(w,2654435761)>>>0));for(let b of g){if(!b.length)continue;let x=new Float32Array(b.length*4),w=new Float32Array(b.length),C=new Pn;b.forEach((D,I)=>{x.set([t.tx[D],a[D],t.tz[D],t.th[D]],I*4),w[I]=t.tdead[D],C.expandByPoint(new V(t.tx[D],a[D],t.tz[D])),C.expandByPoint(new V(t.tx[D],a[D]+t.th[D],t.tz[D]))});let A=new ci;A.index=l.index,A.setAttribute("position",l.attributes.position),A.setAttribute("aT",new dn(x,4)),A.setAttribute("aK",new dn(w,1)),A.instanceCount=b.length,A.boundingSphere=C.getBoundingSphere(new kn),A.boundingSphere.radius+=6;let U=new le(A,c);this.group.add(U),(this.cards||=[]).push(U)}let d=[],u=[],v=[],p=[],m=(b,x,w)=>(d.push(...b),u.push(...x),v.push(...w),d.length/3-1);for(let b=0;b<4;b++){let x=b*Math.PI/4,w=Math.cos(x),C=Math.sin(x),A=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([U,D])=>m([U*w,D,U*C],[(U*.98+.5)*.5,1-D],[U*w*1.8,.5,U*C*1.8]));p.push(A[0],A[1],A[2],A[0],A[2],A[3])}let y=9,M=()=>(y=y*16807%2147483647)/2147483647;for(let b=0;b<64;b++){let x=Math.pow((b+.5)/64,.8),w=b*2.39996,C=.93-.84*x,A=(.06+.44*Math.pow(x,.75))*(.8+.4*M()),U=A*.38,D=.075+.1*x,I=Math.cos(w),N=Math.sin(w),F=.3+.6*M(),H=(B,P,Z)=>[I*B-N*P,C-Z,N*B+I*P],k=[I*.7,.75,N*.7],T=[m(H(0,-D*.4,0),[.25,F-.05],k),m(H(0,D*.4,0),[.25,F+.05],k),m(H(A*.6,D*.6,U*.4),[.25+.13,F+.05],k),m(H(A*.6,-D*.6,U*.4),[.25+.13,F-.05],k),m(H(A,D*.35,U),[.25+.205,F+.05],k),m(H(A,-D*.35,U),[.25+.205,F-.05],k)];p.push(T[0],T[1],T[2],T[0],T[2],T[3],T[3],T[2],T[4],T[3],T[4],T[5])}for(let b=0;b<=6;b++){let x=b/6*Math.PI*2,w=Math.cos(x),C=Math.sin(x);if(m([w*.035,-.03,C*.035],[.25,.97],[w,.1,C]),m([w*.012,.7,C*.012],[.25,.97],[w,.1,C]),b){let A=d.length/3-4;p.push(A,A+1,A+3,A,A+3,A+2)}}let _=new ci;_.setAttribute("position",new jt(d,3)),_.setAttribute("uv",new jt(u,2)),_.setAttribute("normal",new jt(v,3)),_.setIndex(p),this.a=new dn(new Float32Array(this.max*4),4).setUsage(hi),this.k=new dn(new Float32Array(this.max),1).setUsage(hi),_.setAttribute("aT",this.a),_.setAttribute("aK",this.k),_.instanceCount=0;let S=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${ze}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new le(_,new xe({glslVersion:Re,side:me,uniforms:r,vertexShader:S+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:Zf(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new le(_,new xe({glslVersion:Re,side:me,uniforms:{...r,uTime:e.uTime},vertexShader:S+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count;o.instanceCount=Math.hypot(a.center.x-t.x,a.center.z-t.z)>1500?l>>1:l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<n*n&&i.push([o,r])}),i.length>this.max?(i.sort((r,o)=>r[0]-o[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};var mu=(s,t)=>(s>>4)*1024+(t>>4);function $f(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(u,v)=>u>6&&v>6&&u<ze-6&&v<ze-6,i=(u,v,p,m)=>p.some(y=>y.some((M,_)=>_&&ky(u,v,y[_-1],M)<m*m)),r=t.lifts.map(u=>u.line),o=t.buildings.map(u=>[...u.p,u.p[0]]),a=(u,v,p)=>{let m={a:u,b:v,kind:p},y=Math.ceil(Math.hypot(v[0]-u[0],v[1]-u[1])/6);for(let M=0;M<=y;M++){let _=mu(u[0]+(v[0]-u[0])*M/y,u[1]+(v[1]-u[1])*M/y),S=e.grid.get(_);S||e.grid.set(_,S=[]),S.includes(m)||S.push(m)}return m},l=(u,v)=>{let p=[];for(let m=1;m<u.length;m++){let y=u[m-1],M=u[m],_=Math.max(1,Math.round(Math.hypot(M[0]-y[0],M[1]-y[1])/v));for(let S=m>1?1:0;S<=_;S++)p.push([y[0]+(M[0]-y[0])*S/_,y[1]+(M[1]-y[1])*S/_])}return p},c=(u,v)=>t.runs.some(p=>p.line.some((m,y)=>{if(!y)return!1;let M=p.line[y-1],_=m[0]-M[0],S=m[1]-M[1],b=v[0]-u[0],x=v[1]-u[1],w=_*x-S*b;if(!w)return!1;let C=((u[0]-M[0])*x-(u[1]-M[1])*b)/w,A=((u[0]-M[0])*S-(u[1]-M[1])*_)/w;return C>=0&&C<=1&&A>-.35&&A<1.35})),h=(u,v,p)=>{let m=null,y=0;for(let[M,_]of l(u,8)){let S=Math.hypot(...s.slope(M,_,3));if(!n(M,_)||S>1.35||i(M,_,o,5)||i(M,_,r,7)||v&&i(M,_,t.roads,12)){m=null;continue}let x=s.y(M,_),w=[M,x,_];if(e.poles.push(w),m&&!c([m[0],m[2]],[M,_])&&(e.spans.push([m,w]),a([m[0],m[2]],[M,_],"rope"),e.m+=Math.hypot(M-m[0],_-m[2]),v&&++y%8===4)){let C=M-m[0],A=_-m[2],U=Math.hypot(C,A),D=(M+m[0])/2,I=(_+m[2])/2,N=-A/U,F=C/U;p(D+N*3,I+F*3)||(N=-N,F=-F),e.signs.push([D,(x+m[1])/2,I,Math.atan2(N,F)])}m=w}},f=t.boundary,g=[...f,f[0]],d=(u,v)=>{let p=!1;for(let m=0,y=f.length-1;m<f.length;y=m++)f[m][1]>v!=f[y][1]>v&&u<(f[y][0]-f[m][0])*(v-f[m][1])/(f[y][1]-f[m][1])+f[m][0]&&(p=!p);return p};e.inside=d,h(g,!0,d);for(let u of t.ropes)h(u,!1);for(let u of t.gates)e.gates.push(u.map(([v,p])=>[v,s.y(v,p),p]));for(let u of t.fences){let v=null;for(let[p,m]of l(u,2.4)){if(!n(p,m)){v=null;continue}let y=[p,s.y(p,m),m];e.posts.push(y),v&&!c([v[0],v[2]],[p,m])&&(e.rails.push([v,y]),a([v[0],v[2]],[p,m],"fence")),v=y}}return e.cross=(u,v,p,m)=>{for(let y of new Set([mu(u,v),mu(p,m)]))for(let M of e.grid.get(y)||[]){let{a:_,b:S}=M,b=p-u,x=m-v,w=S[0]-_[0],C=S[1]-_[1],A=b*C-x*w;if(Math.abs(A)<1e-9)continue;let U=((_[0]-u)*C-(_[1]-v)*w)/A,D=((_[0]-u)*x-(_[1]-v)*b)/A;if(U>=0&&U<=1&&D>=0&&D<=1){let I=Math.hypot(w,C),N=-C/I,F=w/I;return N*b+F*x>0&&(N=-N,F=-F),{kind:M.kind,nx:N,nz:F}}}return null},e}function ky(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var Jf=1.12;function Kf(s,t,e){let n=s.ropes,i=new qe,r=Mn(t,e),o=(S,b)=>{let x=new Bi(S,r,Math.max(1,b.length));return x.count=b.length,b.forEach((w,C)=>x.setMatrixAt(C,w)),x.frustumCulled=!1,i.add(x),x},a=He([[Ae(.017,.021,2.1,6),"#c9a767",Dt(0,.55,0)],[Ae(.024,.024,.22,6),"#e4561b",Dt(0,1.5,0)],...[.2,.6,1].map(S=>[Ae(.024,.024,.02,6),"#8f7340",Dt(0,S,0)])]),l=o(a,n.poles.map((S,b)=>Dt(S[0],S[1],S[2],Math.sin(b*12.9)*.06,b,Math.sin(b*7.7)*.06))),c=(S,b,x,w,C=5)=>Array.from({length:C+1},(A,U)=>{let D=U/C;return[S[0]+(b[0]-S[0])*D,S[1]+(b[1]-S[1])*D+x-4*D*(1-D)*w,S[2]+(b[2]-S[2])*D]});i.add(fu(n.spans.map(([S,b],x)=>c(S,b,Jf,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],f=[];n.spans.forEach(([S,b],x)=>{let w=Math.max(2,Math.round(Math.hypot(S[0]-b[0],S[2]-b[2])/1.6)),C=.16+x*7%5*.025,A=Math.hypot(b[0]-S[0],b[2]-S[2])||1,U=(b[0]-S[0])/A*.05,D=(b[2]-S[2])/A*.05;for(let I=0;I<w;I++){let N=(I+.5)/w,F=S[0]+(b[0]-S[0])*N,H=S[1]+(b[1]-S[1])*N+Jf-4*N*(1-N)*C,k=S[2]+(b[2]-S[2])*N,T=.26+I*3%4*.03;for(let[B,P]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(F+U*B,H-T*P,k+D*B),f.push(P,x*3.7+I*1.3)}});let g=new Te;g.setAttribute("position",new jt(h,3)),g.setAttribute("uv",new jt(f,2));let d=new le(g,new xe({glslVersion:Re,side:me,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Ze} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));d.frustumCulled=!1,i.add(d);let u=n.signs.map(([S,b,x,w])=>["SKI AREA|BOUNDARY",S+Math.sin(w)*.05,b+1.02,x+Math.cos(w)*.05,w,1.5]),v=[];for(let[S,b]of n.gates){let x=[(S[0]+b[0])/2,(S[1]+b[1])/2,(S[2]+b[2])/2],w=Math.hypot(b[0]-S[0],b[2]-S[2]),C=Math.atan2(-(b[2]-S[2]),b[0]-S[0]);for(let A of[S,b])v.push([Ae(.07,.07,3.4,10),"#5b4630",Dt(A[0],A[1]+1.3,A[2])]);v.push([dt(w+.3,.12,.1),"#5b4630",Dt(x[0],x[1]+2.95,x[2],0,C)]);for(let A of[0,Math.PI])u.push(["OPEN|ACCESS GATE",x[0]+Math.sin(C+A)*.08,x[1]+2.55,x[2]+Math.cos(C+A)*.08,C+A,Math.min(2.6,w*.8)])}if(v.length){let S=new le(He(v),r);S.frustumCulled=!1,i.add(S),i.solid2=S}u.length&&i.add(bs(u,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let p=He([[dt(.11,1.7,.11),"#6d5a45",Dt(0,.45,0)]]),m=o(p,n.posts.map((S,b)=>Dt(S[0],S[1],S[2],0,b*.3,Math.sin(b*5.1)*.03))),y=He([.42,.8,1.16].map(S=>[dt(1,.14,.035),"#8a7459",Dt(0,S,0)])),M=n.rails.map(([S,b])=>{let x=new V(b[0]-S[0],b[1]-S[1],b[2]-S[2]),w=x.length(),C=Math.atan2(-x.z,x.x);return Dt((S[0]+b[0])/2,(S[1]+b[1])/2,(S[2]+b[2])/2,0,C,Math.asin(x.y/w)).scale(new V(w+.1,1,1))}),_=o(y,M);return i.solid=[l,m,_,...i.solid2?[i.solid2]:[]],i}var Vy=Math.PI*2,xu=(s,t,e)=>Math.min(e,Math.max(t,s)),En=(s,t,e)=>s+(t-s)*e,wo=s=>(s=xu(s,0,1),s*s*(3-2*s)),Gy=.105,Hy=-.17,jf=1.7,Qf=3.7,Wy=s=>.72+.3*Math.abs(s),vu=(s,t=0)=>Math.max(Math.abs(s)/Wy(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),gu=(s,t)=>{let e=t>0?Gy:Hy;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function tp(s,t,e=0){let n=Math.abs(vu(t,e)),i=wo((Math.abs(t)-2)/1.4),r=En(.61,.37,i),o=n?r*Math.abs(t)/n/2:0,a=xu(o/.3,0,1),l=.3*a*(1-i*.75),c=-En(.56,.74,i)*a;if(s-=Math.floor(s),s<r){let M=s/r,_=M<.16?l*(1-wo(M/.16)):M>.55?c*wo((M-.55)/.45)**1.3:0;return[...gu(En(-o,o,M),_),_]}let h=(s-r)/(1-r),f=gu(o,c),g=gu(-o,l),d=n?(1-r)/n*Math.abs(t):0,u=2*h**3-3*h*h+1,v=h**3-2*h*h+h,p=-2*h**3+3*h*h,m=h**3-h*h,y=En(.055+.035*a,.23,i)*Math.sin(Math.PI*h**En(.8,.62,i));return[u*f[0]+p*g[0]+y,u*f[1]+p*g[1]+(v+m)*d*.8,h<.72?En(c,l,wo(h/.72))-i*.45*Math.sin(Math.PI*xu(h/.7,0,1)):l]}function ep(s,t,e=0){let n=wo((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(Vy*o*(s-a));return{run:n,drop:En(.018*i,.072,n),bob:En(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-En(.03,.012,n)*i*r(1,.3),yaw:-En(.13,.16,n)*i*r(1,.02),tilt:-En(.05,.06,n)*i*r(1,.3),chest:En(.15,.24,n)*i*r(1,.04),pitch:-En(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(o=>o*En(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(o=>En(.3+.26*i*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),n))}}var Sn=(s=0,t=0,e=0)=>new V(s,t,e),dr=Sn(),hn=1/120;var np=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],As=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],ip=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&Sn(...s)),qy=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],Yy=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],Zy=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],sc=class{constructor(t,e,n,i,r=1,o=null,a=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(d=>d.clone()),this.q=this.p.map(d=>d.clone());let l=Sn(e.vx,e.vy,e.vz),c=l.length(),h=Sn(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let f=h.multiplyScalar(-Math.min(3,.8+n*.1+c*.05)).add(Sn((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),g=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((d,u)=>{let v=Sn().crossVectors(f,dr.copy(d).sub(g)).add(l);u>4&&u<9&&v.add(Sn(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[u].addScaledVector(v,-hn)}),this.off=n>8||c>13,this.skis=[0,1].map(d=>{let u=o[d],v=Sn(0,.02,-.8).applyMatrix4(u),p=Sn(0,.02,.9).applyMatrix4(u),m=Sn(0,1,0).transformDirection(u),y=()=>(a()-.5)*2,M=l.clone().multiplyScalar(.75+a()*.35).add(Sn(y()*.4,.3+a()*.5,y()*.4)),_=Sn(y()*.7,y()*.7,y()*.7);return{p:[v,p],q:[v,p].map((S,b)=>S.clone().addScaledVector(M.clone().addScaledVector(_,b?1:-1),-hn)),up:m,len:v.distanceTo(p),at:this.off?.03+d*.16+a()*.12:1e9}}),this.tips=[0,1].map(d=>{let u=this.p[7+d].clone().add(Sn(0,-.7,.6));return{p:u,q:u.clone().addScaledVector(l,-hn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+n-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,f=l*o[0]+c*o[1]+h*o[2];l-=f*o[0],c-=f*o[1],h-=f*o[2];let g=Math.hypot(l,c,h),d=g?Math.min(1,i*Math.max(a,9.8*hn*hn)*1.3/g):0;return e.x+=l*d+o[0]*f*.85,e.y+=c*d+o[1]*f*.85,e.z+=h*d+o[2]*f*.85,!0}stick(t,e,n,i,r=1,o=1){let a=dr.subVectors(e,t),l=a.length()||1e-6,c=(l-n)/l*i,h=r+o;t.addScaledVector(a,c*r/h),e.addScaledVector(a,-c*o/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=hn;)this.acc-=hn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=hn;let o=9.81*hn*hn,a=0,l=Sn(),c=Sn();t.forEach((u,v)=>{a+=As[v],l.addScaledVector(u,As[v]),c.addScaledVector(dr.subVectors(u,e[v]),As[v])}),l.divideScalar(a),c.divideScalar(a);let h=(n.vx*hn-c.x)*10*hn+(n.x-l.x)*30*hn*hn,f=(n.vz*hn-c.z)*10*hn+(n.z-l.z)*30*hn*hn,g=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((u,v)=>{let p=e[v],m=u.x,y=u.y,M=u.z,_=m-p.x,S=y-p.y,b=M-p.z;u.x+=c.x+(_-c.x)*(.997-g)+h,u.y+=c.y+(S-c.y)*(.997-g)-o,u.z+=c.z+(b-c.z)*(.997-g)+f,p.set(m,y,M)});let d=[];i.eachTree(l.x,l.z,2.2,u=>{d.push([i.tx[u],i.tz[u],.16+i.th[u]*.012])});for(let u=0;u<7;u++){if(u<6)for(let[p,m,y]of d){let M=l.x-p,_=l.z-m,S=Math.hypot(M,_)||1;t.forEach((b,x)=>{let w=b.x-p,C=b.z-m,A=Math.hypot(w,C),U=y+np[x];A<U&&(b.x+=M/S*(U-A),b.z+=_/S*(U-A))})}for(let[p,m,y]of qy)this.stick(t[p],t[m],ip[p].distanceTo(ip[m])*r,y,1/As[p],1/As[m]);for(let[p,m,y]of Yy)this.stick(t[p],t[m],y*r,1,1/As[p],1/As[m]);for(let[p,m,y]of Zy)t[p].distanceTo(t[m])<y*r&&this.stick(t[p],t[m],y*r,.5);let v=this.front(9,10);for(let[p,m,y,M]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let _=dr.copy(t[m]).sub(t[p]).dot(v)-t[y].clone().sub(t[p]).dot(v)*.5;if(_*M<.015){let S=(.015*M-_)*.4;t[m].addScaledVector(v,S),t[p].addScaledVector(v,-S*.3),t[y].addScaledVector(v,-S*.3)}}t.forEach((p,m)=>this.ground(p,e[m],np[m]*r,u?0:m>6&&m<9?.5:.75))}for(let u of this.skis)if(!(this.t<u.at)){u.p.forEach((v,p)=>{let m=u.q[p],y=v.x,M=v.y,_=v.z;v.x+=(y-m.x)*.998,v.y+=(M-m.y)*.998-o,v.z+=(_-m.z)*.998,m.set(y,M,_)});for(let v=0;v<3;v++){this.stick(u.p[0],u.p[1],u.len,1);let p=0;if(u.p.forEach((m,y)=>{p+=this.ground(m,u.q[y],.015,v?0:.7)}),p&&!v){let m=i.normal(u.p[0].x,u.p[0].z,.5);u.up.lerp(dr.set(...m),.05*p).normalize()}}}this.tips.forEach((u,v)=>{let p=u.p.x,m=u.p.y,y=u.p.z;u.p.x+=(p-u.q.x)*.996,u.p.y+=(m-u.q.y)*.996-o,u.p.z+=(y-u.q.z)*.996,u.q.set(p,m,y);for(let M=0;M<2;M++)this.stick(t[7+v],u.p,1*r,1,.1,1),this.ground(u.p,u.q,.01,M?0:.3)})}front(t,e){let n=dr.subVectors(this.p[e],this.p[t]).clone();return Sn().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var zt=(s=0,t=0,e=0)=>new V(s,t,e),di=(s,t,e)=>Math.min(e,Math.max(t,s)),on=(s,t,e)=>{let n=di(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},mr=Math.hypot,bn=(s,t,e,n,i,r,o)=>{let a=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=di(((s-n[0])*a+(t-n[1])*l+(e-n[2])*c)/(a*a+l*l+c*c),0,1);return mr(s-n[0]-a*h,t-n[1]-l*h,e-n[2]-c*h)-r-(o-r)*h},Un=(s,t,e,n,i)=>(mr((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),To=(s,t,e,n,i,r)=>{let o=Math.abs(s-n[0])-i[0]+r,a=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return mr(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function rc(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,o,a]=i,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=[],f=[],g=[],d=(v,p,m)=>v+r*(p+o*m);for(let v=0;v<a;v++)for(let p=0;p<o;p++)for(let m=0;m<r;m++)l[d(m,p,v)]=s(t[0]+m*n,t[1]+p*n,t[2]+v*n);for(let v=0;v<a-1;v++)for(let p=0;p<o-1;p++)for(let m=0;m<r-1;m++){let y=0,M=0,_=0,S=0,b=0,x=d(m,p,v);for(let I=0;I<8;I++)l[d(m+(I&1),p+(I>>1&1),v+(I>>2))]<0&&(y|=1<<I);if(!y||y===255)continue;for(let I=0;I<8;I++)for(let N=1;N<8;N<<=1){let F=I|N;if(F===I||!((y>>I^y>>F)&1))continue;let H=l[d(m+(I&1),p+(I>>1&1),v+(I>>2))],k=l[d(m+(F&1),p+(F>>1&1),v+(F>>2))],T=H/(H-k);M+=(I&1)+(N===1?T:0),_+=(I>>1&1)+(N===2?T:0),S+=(I>>2)+(N===4?T:0),b++}M=t[0]+(m+M/b)*n,_=t[1]+(p+_/b)*n,S=t[2]+(v+S/b)*n;let w=n*.7,C=s(M+w,_,S)-s(M-w,_,S),A=s(M,_+w,S)-s(M,_-w,S),U=s(M,_,S+w)-s(M,_,S-w),D=mr(C,A,U)||1;c[x]=h.length/3,h.push(M,_,S),f.push(C/D,A/D,U/D)}let u=[1,r,r*o];for(let v=1;v<a-1;v++)for(let p=1;p<o-1;p++)for(let m=1;m<r-1;m++){let y=d(m,p,v);for(let M=0;M<3;M++){let _=l[y]<0,S=l[y+u[M]]<0;if(_===S)continue;let b=u[(M+1)%3],x=u[(M+2)%3],w=[c[y],c[y-b],c[y-b-x],c[y-x]];w.some(C=>C<0)||(_?g.push(w[0],w[1],w[2],w[0],w[2],w[3]):g.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:f,I:g}}var Es=.095,Jy=.41,$y=.4063,pr=.29,Ao=.265,qn=[.5,-.866,0],fi=[.185,1.43,0],jn=[fi[0]+pr*qn[0],fi[1]+pr*qn[1],0],yu=[jn[0]+Ao*qn[0],jn[1]+Ao*qn[1],0],Eo=[0,.115,.03],se={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},_u=17,Rn=(s,t)=>[s[0]*t,s[1],s[2]],Cn={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function Ky(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),o=Un(s,t,e,[0,.955,.008],[.172,.135,.135]);o=on(o,bn(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=on(o,bn(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=on(o,bn(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=on(o,Un(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=on(o,Un(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*di((t-.845)/.008,0,1));let a=bn(r,t,e,[Es,.93,0],[.098,.52,-.006],.103,.074);a=on(a,bn(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=on(a,bn(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=on(o,a,.045);let l=bn(r,t,e,fi,jn,.076,.062);return l=on(l,bn(r,t,e,jn,[jn[0]+.235*qn[0],jn[1]+.235*qn[1],0],.062,.05),.025),o=on(o,l,.035),t<.8?Math.max(o,n*di((.8-t)/.06,0,1)-r):o}var jy=(s,t,e,n)=>{let i=To(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=on(i,bn(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=on(i,bn(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),on(i,bn(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function Qy(s,t,e){let n=t-.1,i=To(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=on(i,bn(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=on(i,Un(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])i=Math.min(i,To(s,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,To(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function oc(s=1){let t=[],e=[],n=[],i=[],r=[],o=[],a=(y,M,_,S)=>{let b=t.length/3;for(let x=0;x<y.P.length;x+=3){let w=[y.P[x],y.P[x+1],y.P[x+2]],C=[y.Q[x],y.Q[x+1],y.Q[x+2]];if(S&&(w=S(w,1),C=S(C,0)),t.push(...w),e.push(...C),n.push(M),typeof _=="function"){let A=_(w);i.push(...A[0]),r.push(...A[1])}else i.push(_,0,0,0),r.push(1,0,0,0)}for(let x of y.I)o.push(x+b)},l=[[se.pelvis,[0,.9,0],[0,.98,0],.13],[se.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((y,M)=>[[se.th[M],Rn([Es,.9,0],y),Rn([.098,.53,0],y),.085],[se.sh[M],Rn([.098,.51,0],y),Rn([.1,.2,.03],y),.08],[se.ua[M],Rn([fi[0]+.02,fi[1]-.02,0],y),Rn(jn,y),.07],[se.fa[M],Rn(jn,y),Rn(yu,y),.055]])],c=([y,M,_])=>{let S=l.map(([C,A,U,D])=>C!==se.pelvis&&C!==se.chest&&Math.sign(A[0])!==Math.sign(y)&&Math.abs(y)>.012?[C,9]:[C,bn(y,M,_,A,U,D,D)]).sort((C,A)=>C[1]-A[1]),b=S[0][1],x=S.slice(0,4).map(C=>Math.max(0,1-(C[1]-b)/.085)**2),w=x.reduce((C,A)=>C+A);return[S.slice(0,4).map(C=>C[0]),x.map(C=>C/w)]};a(rc((y,M,_)=>Ky(y,M,_,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),Cn.cloth,c);let h=s>2.5,f=h?3:s>1.5?1.7:1,g=.0095*f,d=(y,M,_,S,b=g)=>a(rc(y,M,_,b),S,se.head);d((y,M,_)=>{let S=Un(y,M,_,[0,1.655,-.004],[.076,.108,.094]);return S=on(S,Un(y,M,_,[0,1.595,-.028],[.052,.045,.06]),.03),S=on(S,bn(y,M,_,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),S},[-.1,1.5,-.15],[.1,1.79,.12],Cn.skin),d((y,M,_)=>{let S=bn(y,M,_*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return S=on(S,Un(y,M,_,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(S,M-1.634-_*.1)},[-.11,1.4,-.14],[.11,1.66,.12],Cn.gaiter),d((y,M,_)=>{let S=Math.abs(y),b=Un(y,M,_,[0,1.695,.012],[.114,.118,.139]);b=on(b,Un(S,M,_,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*di((_+.1)/.1,0,1)-(_>-.02?.11*di((_+.02)/.05,0,1):0);if(b=Math.max(b,x-M),s<1.5)for(let w of[0,.042])b=Math.max(b,-To(S,M,_,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return b},[-.13,1.53,-.14],[.13,1.83,.17],Cn.helmet);let u=(y,M,_,S)=>{let b=mr(y*.92,_+.012);return Math.max(Math.abs(b-.102)-S,Math.abs(M-1.676-.004*Math.cos(y*40))-.037+.1*Math.max(0,.018-Math.abs(y))*(M<1.66?1:0)*8,_+.022+Math.abs(y)*.1)};h||d((y,M,_)=>u(y,M,_,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],Cn.strap,.0085*f),d((y,M,_)=>{let S=mr(y*.92,_+.012);return Math.max(S-.1175-(h?.012:0),(h?.075:.1)-S,Math.abs(M-1.677)-.029+(M<1.665?Math.max(0,.02-Math.abs(y))*.7:0),_+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],Cn.lens,.0075*f),h||d((y,M,_)=>Math.max(Math.abs(Un(y,M,_,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(M-1.69-_*.16)-.016,-_-.045),[-.14,1.6,-.1],[.14,1.78,.18],Cn.strap,.01*f),h||d((y,M,_)=>{let S=.035+.012*Math.sin(M*28);return bn(y,M,_,[0,1.6,.085],[0,1.36,.125],S,.016)},[-.08,1.32,.02],[.08,1.67,.18],Cn.hair,.013*f),d((y,M,_)=>{let S=.0022*Math.sin(Math.atan2(_,y)*26),b=Un(y,M,_,[0,1.7,.01],[.109,.122,.131]),x=Math.max(Un(y,M,_,[0,1.7,.01],[.117,.13,.139]),Math.abs(M-1.735+_*.12)-.026),w=1.712-(_>0?.05*di(_/.06,0,1):0);return Math.min(Math.max(on(b-S,x-S,.012),w-M),Un(y,M,_,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(y*260)*Math.sin(M*260)*Math.sin(_*260))},[-.13,1.62,-.14],[.13,1.89,.17],Cn.beanie);let v=zt(...qn);[-1,1].forEach((y,M)=>{let _=new he().compose(zt(...Rn(yu,y)),new Ue().setFromUnitVectors(zt(0,-1,0),zt(qn[0]*y,qn[1],0)),zt(1,1,1)),S=(I,N)=>{let F=zt(...I);return N?F.applyMatrix4(_):F.transformDirection(_),F.toArray()};a(rc(h?(I,N,F)=>Un(I,N,F,[0,-.045,-.01],[.045,.062,.045]):(I,N,F)=>jy(I,N,F,y),[-.08,-.14,-.08],[.08,.1,.07],.0085*f),Cn.glove,se.fa[M],S),a(rc(Qy,[-.1,.02,-.22],[.1,.41,.14],.0125*f),Cn.boot,I=>{let N=di((I[1]-.1)/.12,0,1),F=N*N*(3-2*N);return[[se.foot[M],se.sh[M],0,0],[1-F,F,0,0]]},(I,N)=>N?[I[0]+y*.1,I[1],I[2]]:I);let b=1.74,x=h?8:s>1.5?16:30,w={P:[],Q:[],I:[]},C=(I,N,F,H)=>{let k=w.P.length/3,T=zt(...N).sub(zt(...I)),B=zt(...F).sub(zt(...I)),P=T.cross(B).normalize().toArray();for(let Z of[I,N,F,H])w.P.push(...Z),w.Q.push(...P);w.I.push(k,k+1,k+2,k,k+2,k+3)},A=null;for(let I=0;I<=x;I++){let N=I/x,F=-(.47-N)*b,H=Math.abs(N-.5)*2,k=N<.1?Math.sqrt(Math.max(.02,1-((.1-N)/.1)**2)):N>.975?.8:1,T=(.044+.019*H*H)*k,B=N<.14?((.14-N)/.14)**2*.105:N>.94?((N-.94)/.06)**2*.022:0,P=.006+.009*(1-H),Z=[[-T,B,F],[T,B,F],[T,B+.004,F],[T*.82,B+P,F],[-T*.82,B+P,F],[-T,B+.004,F]];if(A)for(let K=0;K<6;K++)C(A[K],Z[K],Z[(K+1)%6],A[(K+1)%6]);A=Z}let U=(I,N)=>{let[F,H,k]=I,[T,B,P]=N,Z=(K,Q,W)=>[F+T*K,H+B*Q,k+P*W];C(Z(-1,1,1),Z(1,1,1),Z(1,1,-1),Z(-1,1,-1)),C(Z(-1,-1,1),Z(1,-1,1),Z(1,1,1),Z(-1,1,1)),C(Z(1,-1,-1),Z(-1,-1,-1),Z(-1,1,-1),Z(1,1,-1)),C(Z(1,-1,1),Z(1,-1,-1),Z(1,1,-1),Z(1,1,1)),C(Z(-1,-1,-1),Z(-1,-1,1),Z(-1,1,1),Z(-1,1,-1))};a(w,Cn.ski,se.ski[M]),w.P=[],w.Q=[],w.I=[],U([0,.027,-.2],[.027,.014,.05]),U([0,.052,-.205],[.026,.016,.026]),U([0,.027,.115],[.027,.014,.06]),U([0,.062,.125],[.024,.026,.022]),U([0,.02,.125],[.066,.004,.012]),a(w,Cn.strap,se.ski[M]);let D=(I,N,F,H)=>{let k=h?3:7;for(let T=0;T<k;T++){let B=(P,Z,K)=>[Math.cos(P/k*6.2832)*K,Z,Math.sin(P/k*6.2832)*K];C(B(T,I,F),B(T,N,H),B(T+1,N,H),B(T+1,I,F))}};w.P=[],w.Q=[],w.I=[],D(-1.08,-.05,.0055,.008),a(w,Cn.pole,se.pole[M]),w.P=[],w.Q=[],w.I=[],D(-.07,.06,.014,.015),D(.06,.068,.015,.003),D(-1,-.985,.046,.02),D(-.985,-.98,.02,.005),a(w,Cn.strap,se.pole[M])});let p=new Te,m=(y,M)=>new jt(y,M);return p.setAttribute("position",m(t,3)),p.setAttribute("normal",m(e,3)),p.setAttribute("aMat",m(n,1)),p.setAttribute("aSk",m(i,4)),p.setAttribute("aSw",m(r,4)),p.setIndex(o),p}var op=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${_u}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${ze}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,ap=s=>`${Ze}${Ti} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Mu=s=>{let t=new _e;return t.setStyle(s),t},os=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],sp,rp,fr,lp=!1,cp=s=>{lp=s};function lc(){return lp?(fr||=oc(3.1),[fr,fr,fr]):(sp||=oc(1),rp||=oc(1.9),fr||=oc(3.1),[sp,rp,fr])}var Gi=new Ue,t1=zt(1,1,1),en=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new Ue().setFromRotationMatrix(new he().makeBasis(zt().crossVectors(e,n),e,n))},e1=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Es,.93,0],[.098,.52,0],[.1,0,0],fi,jn,[0,0,0],[0,0,0]].flatMap(s=>[Rn(s,-1),s])],n1=[[se.pelvis,[0,.95,0]],[se.chest,[0,1.42,0]],[se.head,[0,1.7,-.01]],...[[se.chest,fi],[se.ua,jn],[se.fa,yu],[se.pelvis,[Es,.93,0]],[se.th,[.098,.52,0]],[se.foot,[.1,Eo[1],Eo[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,Rn(t,e)]))],i1=Array(11).fill("#888"),cc=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],hc=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],uc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],s1=0,r1=s=>{let t=s1++;return{c:[s[0],s[1],s[2],s[3],s[1],uc[t%6],cc[(t*5+1)%6],hc[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var Ci=class{constructor(t,e,n={}){this.root=new qe;let i=n.outfit||os[0];this.m=Array.from({length:_u},()=>new he),this.set=zt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:i1.map(Mu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new xe({glslVersion:Re,uniforms:r,vertexShader:op("skin"),fragmentShader:ap("skin"),side:me});let[o,a]=lc();this.mesh=new le(n.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...r1(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new xe({glslVersion:Re,uniforms:{uB:r.uB,uSet:{value:zt(1,0,0)}},side:me,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${_u}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new le(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=zt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(Mu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let o=zt().subVectors(e,t),a=o.length();a>(n+i)*.999&&(e.copy(t).addScaledVector(o,(n+i)*.999/a),a=(n+i)*.999),o.normalize();let l=(n*n+a*a-i*i)/(2*a),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),c)}update(t,e,n,i){let r=this.pose,o=Math.min(1,n*9),a=(J,it)=>(r[J]=(r[J]||0)+(it-(r[J]||0))*o,r[J]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",f=[-1,1],g=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),d=a("g",t.air&&e.grab?1:0),u=0,v=a("w",t.air||l||i?0:t.wedge||0),p=a("a",t.air?1:0),m=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),y=a("e",t.edge||0),M=a("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let _=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),S=-(t.lean||0)*(1-p),b=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let x=i?0:Math.sin(Math.PI*r.dip)**2,w=l?ep(t.walk||0,t.walkV||0,t.walkTurn||0):null,C=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,U=t.skating?1:0,D=a("sk1",U),I=Math.sin(r.sk),N=l||M>.9?Math.sin(Math.PI*di((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,F=f.map(J=>zt(J*(.115+.05*p+.04*Math.abs(y)),0,-J*y*.13+0)),H=S*.95-m*.42,k=f.map((J,it)=>new nn(d*-.3+p*.06,J*(.3*v-.34*D),H+d*J*.12+J*.1*v));v>.01&&F.forEach((J,it)=>{J.x+=f[it]*.13*v}),D>.01&&F.forEach((J,it)=>{let ht=f[it]*I,At=Math.max(0,ht),_t=Math.max(0,-ht);J.x+=f[it]*(.05+.3*At*At)*D,J.z+=(.24*At*At-.1*_t)*D,J.y+=.07*Math.max(0,Math.cos(r.sk)*-f[it])*(1-At)*D});let T=t.soft?.046:.022;l&&F.forEach((J,it)=>{let[ht,At,_t]=tp((t.walk||0)+it*.5,t.walkV||0,t.walkTurn||0),Xt=c,Gt=Math.abs(t.walkV||0)>2.6?.065:.095;J.set(f[it]*((.115+.01*C*f[it])*(1-Xt)+Gt*Xt),ht*Xt,At*Xt+f[it]*.035*(1-Xt)),k[it].set(_t*Xt,-f[it]*(.16-.09*Xt),0),J.y-=.036*Math.cos(_t*Xt)+T,J.z-=.036*Math.sin(_t*Xt)});let B=[0,0];if(l&&t.under){let J=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,it=Math.cos(J),ht=Math.sin(J);F.forEach((At,_t)=>{let Xt=di((t.under(this.root.position.x+(At.x*it+At.z*ht)*this.scale,this.root.position.z+(At.z*it-At.x*ht)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+_t]=(r["g"+_t]||0)+(Xt-(r["g"+_t]||0))*Math.min(1,n*16),B[_t]=r["g"+_t],At.y+=B[_t]})}i&&F.forEach((J,it)=>{let ht=h?0:Math.sin(r.time*1.25+it*1.9);J.set(f[it]*.125,h?0:.06+.008*ht,h?-.44:-.47+.035*ht),k[it].set(h?0:.1+.07*ht,-f[it]*.04,0)}),u>.02&&F.forEach((J,it)=>{J.x+=f[it]*.2*u,J.y+=.14*u*it,k[it].y+=(it?-.7:.5)*u,k[it].z+=(it?.3:-.2)*u});let P=i?0:Math.max(.34,t.leg-.085-.05*(1-M)*(l?0:1)-g*.03),Z=zt(-Math.sin(S)*P*.96,P*Math.cos(S),.03+(.98-Math.min(.98,t.leg))*.42+g*.06);i&&Z.set(0,h?.565:.56,h?.02:-.03),u>.01&&Z.lerp(zt(.05,.26,.1),u),l&&Z.set(w.sway*c+.028*C*A,.906-T-.01*A*Math.abs(C)+(w.bob-w.drop)*c+Math.min(B[0],B[1])*.85,.012-.03*w.run*c),D>.01&&(Z.x-=.13*I*D,Z.y-=.03*D),Z.y-=.27*x,Z.z+=.1*x,M&&!l&&(Z.x+=.02*C*M);let K=i?h?-.1:.04:l?w.pitch*c-.035*A-.75*x+di((t.walkUp||0)*-.35,-.22,.16)*c:-.75*x-D*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*M+g*.82+t.crouch*.35+d*.5+u*.4-p*.1),Q=S*-.42,W=l?w.chest*c:-y*.3+m*.75,$=new Ue().setFromEuler(l?new nn(K*.5,w.yaw*c,w.tilt*c-.035*C*A,"YXZ"):new nn(K*.42,W*.3,S*.5,"YXZ")),st=new Ue().setFromEuler(new nn(K,W,l?w.tilt*-.35*c+.02*C*A:S+Q-I*.1*D,"YXZ")),xt=zt(0,1,0),ct=(...J)=>this.bone(...J),St=Gi;ct(se.pelvis,[0,.95,0],St,Z,$);let Zt=zt(0,.04,0).applyQuaternion($).add(Z);Zt.y+=b,ct(se.chest,[0,.99,0],St,Zt,st);let yt=(J,it,ht)=>zt(J,it-.99,ht).applyQuaternion(st).add(Zt),Vt=yt(0,1.497,.004),Qt=new nn(K*.1+(M?Math.sin(r.time*.31)*.1*M:0)+(l?.02:.03),W*(l?.08:.45)-y*.22+(l?(t.walkTurn||0)*-.3:0)+(M||i||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?A:M):0),S*.18,"YXZ");ct(se.head,[0,1.52,0],St,Vt,new Ue().setFromEuler(Qt)),this.eye.set(0,.16,-.13).applyEuler(Qt).add(Vt),f.forEach((J,it)=>{let ht=new Ue().setFromEuler(k[it]),At=zt(...Eo).applyQuaternion(ht).add(F[it]),_t=zt(J*Es,-.02,0).applyQuaternion($).add(Z),Xt=zt(0,0,-1).applyQuaternion(ht),Gt=zt(J*(i?.04:.1)-S*.35,.15,-1),fe=this.joint(_t,At,Jy,$y,Gt),ue=At.clone().sub(zt(...Eo).applyQuaternion(ht));ct(se.foot[it],[J*.1,0,0],St,ue,ht),ct(se.ski[it],[0,0,0],St,ue,ht);let ve=zt().subVectors(fe,_t),X=zt().subVectors(At,fe),We=zt(J*.003,-.41,-0),ge=zt(J*.002,-.405,.03),Ee=zt(0,0,-1);ct(se.th[it],[J*Es,.93,0],en(We,Ee),_t,en(ve,Gt.clone().lerp(zt(0,1,0).applyQuaternion($),ve.y>-.15?.9:0))),ct(se.sh[it],[J*.098,.52,0],en(ge,Ee),fe,en(X,Xt));let Mt=yt(J*fi[0],fi[1],0),Le=zt(J*(.15+.22*p+.05*Math.abs(y)),-.25+.12*p+.03*M,-.36+.1*M),Ut=Le.lerp(zt(-J*.07,-.1,-.42),g);{let ft=Math.sin(r.sk*2);Ut.z+=(.1-.3*ft)*D,Ut.y+=(.1*ft-.04)*D}Ut.y+=Math.max(0,y*J)*.06,Ut.z+=Math.max(0,-y*J)*.06;{let ft=_*(r.sg===J?1:0);Ut.z-=.12*ft,Ut.y-=.05*ft}if(Ut.applyEuler(new nn(K*.3,W*.6,0)).add(Mt),l){let ft=w.swing[it]*c+.06*Math.sin(r.time*.9+it)*A,at=w.bend[it]*c+.34*A,lt=J*(.24-.1*w.run*c);Ut.set(lt*pr+J*.02*A-J*.1*w.run*c,-Math.cos(ft)*pr-Math.cos(ft+at)*Ao,-Math.sin(ft)*pr-Math.sin(ft+at)*Ao).multiplyScalar(.985).applyEuler(new nn(K*.55,W*.7,0)).add(Mt)}x>.01&&Ut.lerp(F[it].clone().add(zt(J*.09,.3,-.02)),x*.9),N>.01&&it===1&&!i&&Ut.lerp(yt(.075,1.6,-.215),Math.min(1,N*1.15)),h?Ut.set(J*.14+Math.sin(r.time*.7+it)*.015,.86+(it?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Ut.set(J*.17,.66,-.26),d>.01&&it===1&&Ut.lerp(F[1].clone().add(zt(.1,.14,.12)),d),u>.01&&Ut.lerp(zt(J*.6,.34+.22*J,-.25),u);let ie=l?zt(J*(.3+.5*(it?N:0)),-.35,.85):zt(J*.75,-.55,.45),L=this.joint(Mt,Ut,pr,Ao,ie),E=zt(J*qn[0],qn[1],0),j=L.clone().sub(Mt.clone().add(Ut).multiplyScalar(.5));j.length()<.02&&j.copy(ie),j.normalize().negate(),ct(se.ua[it],Rn(fi,J),en(E,Ee),Mt,en(zt().subVectors(L,Mt),j));let mt=zt().subVectors(Ut,L).normalize();ct(se.fa[it],Rn(jn,J),en(E,Ee),L,en(mt,j));let ut=Ut.clone().addScaledVector(mt,.065),Ct=i?zt(J*.06,-.25,-1):zt(J*(.15-.1*g),-.8+g*.5+.1*M,.52+g*.4-.35*M-(r.sg===J?.62*_:0));ct(se.pole[it],[0,0,0],St,ut,new Ue().setFromUnitVectors(xt,Ct.normalize().negate()))})}bone(t,e,n,i,r){let o=r.clone().multiply(n.clone().invert());this.m[t].compose(i,o,t1).multiply(new he().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let b=x=>new he().multiplyMatrices(r.matrixWorld,this.m[x]);this.rag=new sc(n1.map(([x,w])=>zt(...w).applyMatrix4(b(x))),t,i??t.hard??6,n,this.scale,se.ski.map(b)),this.rise=0}let d=this.rag;d.step(e),r.quaternion.identity();let u=1/this.scale,v=d.p.map(b=>b.clone().sub(r.position).multiplyScalar(u)),p=zt().subVectors(v[1],v[0]).normalize(),m=d.front(9,10),y=d.front(3,4),M=p.clone().negate();this.bone(se.pelvis,[0,.95,0],Gi,v[0],en(M,m)),this.bone(se.chest,[0,1.42,0],Gi,v[1],en(M,y));let _=zt().subVectors(v[1],v[2]).normalize().lerp(M,.35),S=zt(0,.078,0).applyQuaternion(en(M,y)).add(v[1]);this.bone(se.head,[0,1.52,0],Gi,S,en(_,y)),this.eye.copy(v[2]),[-1,1].forEach((b,x)=>{let w=zt().subVectors(v[11+x],v[9+x]),C=zt().subVectors(v[13+x],v[11+x]),A=m.clone().addScaledVector(p,.4),U=C.clone().normalize(),D=m.clone().addScaledVector(U,-m.dot(U));D.lengthSq()<.02&&D.copy(p),D.normalize(),this.bone(se.th[x],[b*Es,.93,0],en(zt(b*.003,-.41,0),zt(0,0,-1)),v[9+x],en(w,A)),this.bone(se.sh[x],[b*.098,.52,0],en(zt(b*.002,-.405,.03),zt(0,0,-1)),v[11+x],en(C,D));let I=en(U.clone().addScaledVector(D,-.16),D),N=v[13+x].clone().sub(zt(...Eo).applyQuaternion(I));this.bone(se.foot[x],[b*.1,0,0],Gi,N,I);let F=zt().subVectors(v[5+x],v[3+x]),H=zt().subVectors(v[7+x],v[5+x]),k=zt(b*qn[0],qn[1],0),T=v[3+x].clone().add(v[7+x]).multiplyScalar(.5).sub(v[5+x]);T.lengthSq()<.001&&T.copy(y),this.bone(se.ua[x],Rn(fi,b),en(k,zt(0,0,-1)),v[3+x],en(F,T)),this.bone(se.fa[x],Rn(jn,b),en(k,zt(0,0,-1)),v[5+x],en(H,T));let B=v[7+x].clone().addScaledVector(H.clone().normalize(),.065),P=d.tips[x].p.clone().sub(r.position).multiplyScalar(u).sub(B).normalize();this.bone(se.pole[x],[0,0,0],Gi,B,new Ue().setFromUnitVectors(zt(0,-1,0),P));let Z=d.skis[x];if(d.t<Z.at)this.bone(se.ski[x],[0,0,0],Gi,N,I);else{let K=zt().subVectors(Z.p[0],Z.p[1]).normalize(),Q=en(Z.up.clone().negate(),K),W=Z.p[1].clone().addScaledVector(K,.9*this.scale).sub(r.position).multiplyScalar(u);W.addScaledVector(Z.up,-.02);let $=zt().crossVectors(K,Z.up).normalize(),st=zt().crossVectors($,K);Q.setFromRotationMatrix(new he().makeBasis($,st,K.clone().negate())),this.bone(se.ski[x],[0,0,0],Gi,W,Q)}}),r.updateMatrixWorld(!0),this.from=this.m.map(b=>new he().multiplyMatrices(r.matrixWorld,b)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=zt(),c=zt(),h=zt(),f=new Ue,g=new Ue;this.m.forEach((d,u)=>{let v=e1[u],p=new he().multiplyMatrices(o,this.from[u]),m=zt(...v).applyMatrix4(p),y=zt(...v).applyMatrix4(d);p.decompose(l,f,h),d.decompose(c,g,h),this.bone(u,v,Gi,y.lerp(m,a),g.slerp(f,a))})}planted(){this.set.x=3;let t=(e,n,i,r,o,a)=>this.m[e].compose(zt(n,i,r),new Ue().setFromEuler(new nn(o,0,a)),zt(1,1,1));t(se.ski[0],-.08,.7,.05,1.42,.02),t(se.ski[1],.09,.72,.02,1.44,-.03),t(se.pole[0],.42,.92,0,.05,.02),t(se.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new Te,i=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=zt(),f=zt(),g=zt();for(let d=0;d<i.count;d++){f.set(0,0,0),g.set(0,0,0);for(let u=0;u<4;u++){let v=a[d*4+u];if(!v)continue;let p=this.m[o[d*4+u]];f.addScaledVector(h.fromBufferAttribute(i,d).applyMatrix4(p),v),g.addScaledVector(h.fromBufferAttribute(r,d).transformDirection(p),v)}l.set([f.x,f.y,f.z],d*3),g.normalize(),c.set([g.x,g.y,g.z],d*3)}if(n.setAttribute("position",new Je(l,3)),n.setAttribute("normal",new Je(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let d=[],u=t.index.array,v=t.attributes.aMat.array;for(let p=0;p<u.length;p+=3){let m=v[u[p]];m!==7&&m!==8&&!(m===9&&i.getY(u[p])<.2)&&d.push(u[p],u[p+1],u[p+2])}n.setIndex(d)}return n}},ac=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),o=a=>new dn(new Float32Array(i*a),a).setUsage(hi);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new Bi(r,new xe({glslVersion:Re,side:me,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:op("inst"),fragmentShader:ap("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=os.map(a=>a.map(Mu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var Fn=(s,t,e)=>Math.min(e,Math.max(t,s)),dc=s=>Math.atan2(Math.sin(s),Math.cos(s)),fc=1/60,o1=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],Su=class{constructor(t,e,n=e%4){this.w=t,this.s=new hr(t),this.seed=e*7919+13,this.level=n,this.k=o1[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=ui(e),i=0,r=0,o=1e9,a=0,l=0;for(let c=0;c<n;c+=8,r++){let h=Ye(e,c),f=this.w.base(...h),g=!1;this.w.eachTree(h[0],h[1],5,d=>{Math.hypot(this.w.tx[d]-h[0],this.w.tz[d]-h[1])<4.5&&(g=!0)}),g||i++,o-f<.35?l+=8:l=0,o=Math.min(o,f),a=Math.max(a,f-o,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=ui(n),this.run=t,this.at=e;let i=this.r(-4,4),r=Ye(n,e),o=Ye(n,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=i,this.park=null;let c=this.level&&this.w.parks.find(f=>f.run===t.name);if(c&&this.r()<.6){let f=c.lines.length;this.park={from:c.at,to:c.to+40,off:c.lines[Math.min(f-1,this.level-1)].off}}this.s.reset(r[0]-(o[1]-r[1])/a*i,r[1]+(o[0]-r[0])/a*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let h=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*h,this.s.vz=-Math.cos(l)*h,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),o=-Math.cos(n),a=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let f=t+r*h,g=e+o*h,d=!1;if(a.eachTree(f,g,1.7,u=>{Math.hypot(a.tx[u]-f,a.tz[u]-g)<1.9&&(d=!0)}),d||a.ropes&&a.ropes.cross(l,c,f,g)||a.liftHit&&a.liftHit(f,g,1.1)||a.slow&&a.slow.near(f,g)||a.postHit(f,g,.8))return h;l=f,c=g}return i+1}step(t){let e=this.s,n=fc,i=1e9,r=this.at;for(let H=this.at-6;H<this.at+24;H+=6){let k=Ye(this.line,Fn(H,0,this.L)),T=Math.hypot(k[0]-e.x,k[1]-e.z);T<i&&(i=T,r=Fn(H,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,c=Ye(this.line,Math.min(this.L,r+9+l*1.2)),h=Ye(this.line,Math.min(this.L,r+14+l*1.2)),f=Math.hypot(h[0]-c[0],h[1]-c[1])||1,g=c[0]-(h[1]-c[1])/f*a,d=c[1]+(h[0]-c[0])/f*a,u=Math.atan2(g-e.x,-(d-e.z)),v=this.w.slope(e.x,e.z,6),p=Math.hypot(...v);this.ph+=l/this.turn*Math.PI*n*(1+.25*Math.min(1,p));let m=this.max*(p>.5?.8:1),y=Fn((l-m)/(this.max*.35),-1,1),M=Fn((o?.16:this.swing)*(1+.55*y)*Fn(.35+p*2.2,.3,1.15),.12,1.25)*Fn(l/4,0,1),_=Math.sin(this.ph),S=u+(_+.16*Math.sin(this.ph*3))*M,b=Fn(6+l*1.7,8,32),x=this.clear(e.x,e.z,S,b);if(x<=b){let H=S,k=x-0;for(let T of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let B=this.clear(e.x,e.z,S+T,b),P=B-Math.abs(T)*2.5-Math.abs(dc(S+T-u))*2;P>k&&(k=P,H=S+T,x=B)}S=H}let w=Math.sin(e.yaw),C=-Math.cos(e.yaw),A=0;for(let H of t){if(H===e)continue;let k=H.x-e.x,T=H.z-e.z,B=Math.hypot(k,T),P=k*w+T*C,Z=-k*C+T*w,K=5+l*.8;B<K&&P>0&&(S-=Math.sign(Z||1)*(1-B/K)*.9*Fn(1.6-Math.abs(Z)/3,0,1),Math.abs(Z)<1.6&&B<3+l*.4&&(A=1))}this.next-=n,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let U=this.stop>0||!!A&&l>2;this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?S=this.out??=e.clearWay():this.out=void 0;let D=dc(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let I=U&&l<1.2||e.air&&e.airT>.3?0:Fn(dc(S-e.yaw)*1.5-D*.16,-1,1);this.steer+=Fn(I-this.steer,-this.k.hands*n,this.k.hands*n);let N=x<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:U||N||l>m*1.4&&!this.k.wedge,tuck:!U&&l<2.4};let F=this.k.wedge?Fn(.55+(l-this.max)*.4,.35,1)*Fn((l-1.6)/1.6,0,1):0;if(e.wedge+=(F-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let H=Math.exp(-n*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=H,e.vy*=H,e.vz*=H}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(H=>H.type==="crash").length}},a1=new he,hp=new V,up=new V,Co=new V,Ro=new V,pc=class{constructor(t,e,n,i,r){this.w=t,this.group=new qe,this.list=[],this.acc=0;for(let g=0;g<r;g++){let d=new Su(t,g+1,[1,2,3,0,2,1,3][g%7]),u=new Ci(e,n,{outfit:os[(g+1)%os.length],low:!0,scale:.9+g*13%9*.018});u.up=new V(0,1,0),u.root.visible=!1,this.group.add(u.root),i.add(u.shadow),this.list.push({r:d,h:u,p:{}})}let[,o,a]=lc(),l=(g,d,u,v=!0)=>{let p=new Ci(e,n,{});return p.pose.time=2,p.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:d},{},1,g),p.bake(u,v)},c=(g,d)=>{let u=new ac(e,n,g,d);return this.group.add(u.mesh),u},h=l(!0,!1,a),f=l(!1,!1,a);this.sit=[c(l(!0,!1,o),8),c(h,90)],this.stand=[c(l(!1,!1,o),6),c(f,60)],this.dim=[c(h,24),c(f,24)],this.work=c(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(g=>g.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(g=>g.begin()),add:(g,d,u)=>{u<60&&this.dim[0].add(g,d),(u<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(g,d)},end:()=>[...this.sit,this.dim[0]].forEach(g=>g.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[i.r(0,r.length)|0],l=a.line[i.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(a)||(a.L||=ui(a.line))<120)continue;let h=i.r(0,a.L-60),f=a.line;this.w.base(...f[0])<this.w.base(...f.at(-1))&&(f=[...f].reverse());let g=Ye(f,h),d=Math.hypot(g[0]-e.x,g[1]-e.z);if(!(d<22||d>330)&&(Ro.set(g[0],this.w.base(...g)+1,g[1]),!(!this.first&&d<130&&n.containsPoint(Ro))&&!(this.w.nearestLodge&&this.w.nearestLodge(...g))&&!this.list.some(u=>u!==t&&u.r.live&&Math.hypot(u.r.s.x-g[0],u.r.s.z-g[1])<14))){i.start(a,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),e];for(;this.acc>=fc;){this.acc-=fc;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(i);let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l);if(c<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-o.vx,e.vz-o.vz),f=c?a/c:1,g=c?l/c:0;e.x+=f*(.76-c),e.z+=g*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),o.crash("",h),o.vx-=f*2,o.vz-=g*2)}}}}update(t,e,n,i,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,i),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/fc,c=o.p,h=o.h,f=c.x+(a.x-c.x)*l,g=c.y+(a.y-c.y)*l,d=c.z+(a.z-c.z)*l,u=c.yaw+dc(a.yaw-c.yaw)*l,v=Math.hypot(f-n.x,g-n.y,d-n.z);Ro.set(f,g+.9,d);let p=i.intersectsSphere(new kn(Ro.clone(),2));if(h.root.visible=p||v<40,!h.root.visible){h.sync();continue}if(up.set(...a.air?[0,1,0]:a.n),h.up.lerp(up,1-Math.exp(-t*(a.air?2:12))).normalize(),Co.set(Math.sin(u),0,-Math.cos(u)),Co.addScaledVector(h.up,-Co.dot(h.up)).normalize(),hp.crossVectors(Co,h.up),h.root.quaternion.setFromRotationMatrix(a1.makeBasis(hp,h.up,Ro.copy(Co).negate())),h.root.position.set(f,g+.02,d),(v<260||a.down>0)&&(h.update(a,o.r.inp,t),h.tumble(a,t,this.w)),r&&v<70&&!a.air){let m=a.speed,y=(a.down>0?m*.35:(a.slip*1.5+a.carve*3*Fn((m-5)/9,0,1))*Fn(m/6,0,1))*t*22,M=Math.cos(u),_=Math.sin(u),S=a.slip>.8?Math.sign(a.vx*M+a.vz*_):-Math.sign(a.edge);for(let b=0;b<y+Math.random()-.5;b++){let x=(Math.random()-.7)*1.4;r.add(f+M*S*.2+_*x,g+.05,d+_*S*.2-M*x,a.vx*.45+M*S*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+_*S*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=lc()[v<9?0:v<55?1:2],h.mesh.visible=p,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new he,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,c],h)=>{if(h%10===3)return;let f=Math.hypot(o-e.x,a-e.z);f>260||(i.makeRotationY(l).setPosition(o,n.y(o,a)+.02,a),f<60&&this.dim[1].add(i,h*5+1),(f<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],c=l[0]-o.dz*4.45,h=l[1]+o.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new he().makeRotationY(o.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(o=>o.end()),this.work.end()}};var Hi=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],l1=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],mc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",uc[0],cc[1],hc[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},bu=[["Jacket",0,Hi],["Second colour",1,Hi],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,Hi],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,Hi],["Goggles",5,uc],["Neck warmer",4,Hi],["Gloves",10,Hi],["Boots",9,Hi],["Skis",8,Hi],["Skin",6,cc],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,hc],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function wu(s){let t={...mc,c:[...mc.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of bu)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function dp(s=Math.random){let t={...mc,c:[...mc.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of bu)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function fp(s,t,e){s.replaceChildren();let n=[];for(let[r,o,a]of bu){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),a.forEach((f,g)=>{let d=document.createElement("button"),u=Array.isArray(f)?f[1]:f;d.type="button",Array.isArray(f)?d.textContent=f[0]:(d.className="sw",d.style.background=f,d.setAttribute("aria-label",`${r}: ${a===Hi?l1[g]:"choice "+(g+1)}`)),d.onclick=()=>{typeof o=="string"?t[o]=u:t.c[o]=u,i(),e(t)},n.push(()=>d.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===u))),h.append(d)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var Io=Nn.lodges,Qn=2.4,Yn=2.6,Tu=.4,Au=class{constructor(t,e){this.w=t,this.real=e.name,this.name=Io[e.name];let n=e.p,i=0;for(let d=0;d<n.length;d++){let u=n[(d+1)%n.length];i+=n[d][0]*u[1]-u[0]*n[d][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,o=r.length,a=r.map(d=>d[0]),l=r.map(d=>d[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((d,u)=>d+u)/o,l.reduce((d,u)=>d+u)/o];let c=-1e9;for(let d=this.box[0]-1;d<=this.box[2]+1;d++)for(let u=this.box[1]-1;u<=this.box[3]+1;u++)ws(d,u,r)&&(c=Math.max(c,t.y(d,u)));for(let d of r)c=Math.max(c,t.y(...d));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((d,u)=>{let v=r[(u+1)%o],p=Math.hypot(v[0]-d[0],v[1]-d[1]),m=(v[0]-d[0])/p,y=(v[1]-d[1])/p;return{a:d,l:p,dx:m,dz:y,ox:y,oz:-m}});let h=null;for(let d of this.edges)if(!(d.l<4.5))for(let u of[.5,.3,.7]){let v=d.l*u;if(v<2||d.l-v<2)continue;let p=0;for(let m=1;m<9;m+=1){let y=this.fy-t.y(d.a[0]+d.dx*v+d.ox*m,d.a[1]+d.dz*v+d.oz*m);p+=y<0?-y*9:y,(this.w.info.buildings.some(M=>M!==e&&ws(d.a[0]+d.dx*v+d.ox*m,d.a[1]+d.dz*v+d.oz*m,M.p))||ws(d.a[0]+d.dx*v+d.ox*m,d.a[1]+d.dz*v+d.oz*m,r))&&(p+=50)}(!h||p<h.bad)&&(h={e:d,u:v,bad:p})}let f=h.e,g=h.u;this.door={e:f,u:g,x:f.a[0]+f.dx*g,z:f.a[1]+f.dz*g},this.rampEnd=Yn;for(let d=Yn;d<26&&(this.rampEnd=d,!(this.fy-(d-Yn)*Tu<=t.y(this.door.x+f.ox*d,this.door.z+f.oz*d)+.02));d+=.25);this.solid=[],this.segs=[];for(let d of this.edges)d===f?this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*(g-Qn/2),d.a[1]+d.dz*(g-Qn/2)],[d.a[0]+d.dx*(g+Qn/2),d.a[1]+d.dz*(g+Qn/2),d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]):this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]);this.furnish()}in(t,e){return ws(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<Yn?this.fy:this.fy-(i-Yn)*Tu}furnish(){let t=[...this.edges].sort((v,p)=>p.l-v.l),e=this.door.e,n=(v,p,m)=>[v.a[0]+v.dx*p-v.ox*m,v.a[1]+v.dz*p-v.oz*m],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],o=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let a=(v,p,m,y,M,_,S)=>{this.items.push({kind:v,x:p,z:m,ry:y,w:M,d:_,...S}),this.solid.push([p,m,Math.cos(y),-Math.sin(y),M/2,_/2])},l=n(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],i(r),2.6,1.1);let c=Math.min(6,o.l*(r===o?.38:.6)),h=n(o,o.l*(r===o?.72:.5),1.75);this.bar=[h[0],h[1]],a("bar",h[0],h[1],i(o),c,.75),this.seats=[];let f=i(t[0]),g=t[0].dx,d=t[0].dz,u=60;for(let v=-u;v<=u;v+=3.5)for(let p=-u;p<=u;p+=3.1){let m=this.c[0]+g*v-d*p,y=this.c[1]+d*v+g*p;if(!this.in(m,y))continue;let M=this.edges.every(b=>{let x=(m-b.a[0])*b.dx+(y-b.a[1])*b.dz,w=Math.abs((m-b.a[0])*b.ox+(y-b.a[1])*b.oz);return x<-1||x>b.l+1||w>1.7}),[_,S]=this.local(m,y);if(Math.abs(_)<2.2&&S>-4&&(M=!1),(Math.hypot(m-l[0],y-l[1])<2.9||Math.abs((m-h[0])*o.dx+(y-h[1])*o.dz)<c/2+1&&Math.abs((m-h[0])*o.ox+(y-h[1])*o.oz)<2.4)&&(M=!1),!(!M||this.items.length>44)){a("table",m,y,f,1.9,1.75);for(let b of[-1,1])for(let x of[-.45,.45])this.seats.push([m+g*x-d*b*.72,y+d*x+g*b*.72,Math.atan2(d*b,g*b)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,o,a,l]of this.segs){let c=a-r,h=l-o,f=Math.min(1,Math.max(0,((t-r)*c+(e-o)*h)/(c*c+h*h))),g=t-r-c*f,d=e-o-h*f,u=Math.hypot(g,d),v=n+.16;u<v&&u>1e-6&&(t+=g/u*(v-u),e+=d/u*(v-u))}for(let[r,o,a,l,c,h]of this.solid){let f=t-r,g=e-o,d=f*a+g*l,u=-f*l+g*a,v=c+n-Math.abs(d),p=h+n-Math.abs(u);if(v>0&&p>0)if(v<p){let m=Math.sign(d||1)*v;t+=a*m,e+=l*m}else{let m=Math.sign(u||1)*p;t-=l*m,e+=a*m}}}return[t,e]}},c1=(s,t)=>new Et(s,t),h1={leg:.5,lean:0,edge:0,crouch:0,down:0},gc=class{constructor(t,e,n){this.group=new qe,this.list=t.info.buildings.filter(y=>Io[y.name]).map(y=>new Au(t,y)),this.fireU={value:new V(0,-1e4,0)},this.casters=[];let i=Mn(e,n,{side:me}),r=this.inner(e,n),o=[],a=[],l=[],c="#352a21",h="#7d7a74",f="#b08d66",g="#86694c",d="#f3f6fb",u="#26282b";for(let y of this.list){let M=$l[y.real]||cu,_=M.wall,S=M.trim,b=M.deck||"#8a6644",x=y.fy,w=x+y.H,C=(P,Z,K,Q)=>Dt(P.a[0]+P.dx*Z+P.ox*K,Q,P.a[1]+P.dz*Z+P.oz*K,0,Math.atan2(-P.dz,P.dx));for(let P of y.edges){let Z=[];P===y.door.e&&Z.push([y.door.u-Qn/2,y.door.u+Qn/2,0,2.5]);let K=Math.floor((P.l-1)/3.1);for(let $=0;$<K;$++){let st=($+.5)*P.l/K;Z.some(xt=>st+1.3>xt[0]&&st-1.3<xt[1])||Z.push([st-1.05,st+1.05,.95,2.75])}Z.sort(($,st)=>$[0]-st[0]);let Q=($,st,xt,ct)=>{if(st-$<.01||ct-xt<.01)return;let St=($+st)/2,Zt=(xt+ct)/2;o.push([dt(st-$,ct-xt,.14),_,C(P,St,.08,Zt)]),a.push([dt(st-$,ct-xt,.12),f,C(P,St,-.06,Zt)])},W=0;for(let $ of Z){Q(W,$[0],x,w),Q($[0],$[1],x,x+$[2]),Q($[0],$[1],x+$[3],w),W=$[1];let st=$[1]-$[0],xt=($[0]+$[1])/2;if($[2]){l.push([new li(st,$[3]-$[2]),"#ffffff",C(P,xt,.05,x+($[2]+$[3])/2)]);for(let ct of[-1,0,1])o.push([dt(.09,$[3]-$[2],.26),S,C(P,xt+ct*st/2,.03,x+($[2]+$[3])/2)]);for(let ct of[$[2],$[3]])o.push([dt(st+.2,.1,.34),S,C(P,xt,.05,x+ct)])}else for(let ct of[-1,1])o.push([dt(.18,2.6,.36),S,C(P,xt+ct*(st/2+.05),.02,x+1.25)]),o.push([dt(1.1,2.4,.07),M.doors||"#8b3a22",C(P,xt+ct*(st/2+.12),.72,x+1.2).multiply(Dt(0,0,0,0,ct*1.45))])}Q(W,P.l,x,w),o.push([dt(P.l+.3,6,.3),h,C(P,P.l/2,.02,x-3)]),o.push([dt(P.l+.2,.3,.3),S,C(P,P.l/2,.1,w)]);for(let $=x+.95+.24;$<w-.2;$+=.24){let st=0;for(let xt of[...Z,[P.l,P.l,0,9]])!($>x+xt[2]&&$<x+xt[3])&&xt[0]<P.l||(xt[0]-st>.05&&o.push([dt(xt[0]-st,.025,.05),S,C(P,(st+xt[0])/2,.16,$)]),st=xt[1])}{let $=P===y.door.e?[[0,y.door.u-Qn/2-.2],[y.door.u+Qn/2+.2,P.l]]:[[0,P.l]];for(let[st,xt]of $)if(M.skirt){o.push([dt(xt-st,.92,.1),M.skirt,C(P,(st+xt)/2,.17,x+.46)]);for(let ct=st+.1;ct<xt;ct+=.2)o.push([dt(.06,.92,.05),"#7f807c",C(P,ct,.24,x+.46)])}if(M.stone&&P===y.door.e)for(let st of[-1,1])o.push([dt(1.3,2.9,.7),"#a58a68",C(P,y.door.u+st*(Qn/2+.85),.3,x+1.45)],...[0,1,2,3,4,5,6].map(xt=>[dt(.34+xt*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][xt%3],C(P,y.door.u+st*(Qn/2+.5+xt*5%4*.22),.68,x+.3+xt*.37)]));M.stone&&P===y.door.e&&o.push([dt(Qn+3.6,.22,1.9),S,C(P,y.door.u,.8,x+3)],[dt(Qn+3.4,.16,1.8),d,C(P,y.door.u,.8,x+3.2)])}if(y.roofY-w>.5&&(o.push([dt(P.l+.1,y.roofY-w,.2),_,C(P,P.l/2,.05,(y.roofY+w)/2)]),y.roofY-w>2.4))for(let $=2;$<P.l-1;$+=3.1)o.push([dt(1.7,1.3,.1),"#2c3f54",C(P,$,.13,w+1.6)]);for(let $=.3;$<P.l;$+=1.6)o.push([dt(.18,.2,1),S,C(P,$,.5,y.roofY-.12)])}let A=In.triangulateShape(y.pts.map(P=>c1(P[0],P[1])),[]),U=(P,Z,K,Q,W)=>{let $=[],st=[];for(let ct of A)for(let St of ct){let Zt=y.pts[St],yt=Math.hypot(Zt[0]-y.c[0],Zt[1]-y.c[1]);$.push(Zt[0]+(Zt[0]-y.c[0])/yt*Z,P,Zt[1]+(Zt[1]-y.c[1])/yt*Z),st.push(0,W,0)}let xt=new Te;xt.setAttribute("position",new jt($,3)),xt.setAttribute("normal",new jt(st,3)),K.push([xt,Q])};U(x,0,a,g,1),U(w,0,a,"#94775a",-1);let D=Kl(y.real,y.pts,y.roofY);if(o.push(...D.out),D.flat&&(U(y.roofY,1,o,c,-1),U(y.roofY+.55,1.05,o,d,1)),D.flat)for(let P=0;P<y.pts.length;P++){let Z=$=>{let st=Math.hypot($[0]-y.c[0],$[1]-y.c[1]);return[$[0]+($[0]-y.c[0])/st*1.02,$[1]+($[1]-y.c[1])/st*1.02]},K=Z(y.pts[P]),Q=Z(y.pts[(P+1)%y.pts.length]),W=Math.hypot(Q[0]-K[0],Q[1]-K[1]);o.push([dt(W,.56,.1),d,Dt((K[0]+Q[0])/2,y.roofY+.28,(K[1]+Q[1])/2,0,Math.atan2(-(Q[1]-K[1]),Q[0]-K[0]))])}let I=[...y.edges].sort((P,Z)=>Z.l-P.l)[0],N=Math.atan2(-I.dz,I.dx);for(let P of y.items)P.kind==="table"&&a.push([Ae(.02,.02,.9,5),u,Dt(P.x,w-.45,P.z)],[Ae(.1,.24,.2,12),"#ffdf9e",Dt(P.x,w-.95,P.z)]);let F=y.door,H=F.e,k=y.rampEnd-Yn,T=(P,Z,K,Q,W,$=0)=>o.push([Q,W,C(H,F.u+P,Z,K).multiply(Dt(0,0,0,$))]);T(0,Yn/2,x-.1,dt(3.8,.2,Yn),b);for(let P of[-1.7,1.7])T(P,Yn-.15,x-1.6,dt(.2,3.1,.2),c);let B=Math.max(1,Math.round(k/.38));for(let P=0;P<B;P++)T(0,Yn+(P+.5)*k/B,x-(P+.5)*k/B*Tu-.1,dt(3.4,.2,k/B+.03),b);for(let P of[-1.85,1.85]){T(P,Yn/2,x+1,dt(.09,.09,Yn),S);for(let Z=.2;Z<=Yn;Z+=1.1)T(P,Z,x+.5,dt(.09,1,.09),S)}T(3.4,1.1,y.w.y(F.x+H.dx*3.4+H.ox*1.1,F.z+H.dz*3.4+H.oz*1.1)+1,dt(2.2,.1,.1),c);for(let P=0;P<7;P++)T(2.5+P*.3,1.2,y.w.y(F.x+H.dx*3.4+H.ox*1.1,F.z+H.dz*3.4+H.oz*1.1)+.85,dt(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][P],-.12);for(let P of y.items){let Z=Dt(P.x,x,P.z,0,P.ry),K=(Q,W,...$)=>a.push([Q,W,Z.clone().multiply(Dt(...$))]);if(P.kind==="table"){K(dt(1.9,.07,.82),"#b98550",0,.76,0);for(let Q of[-.75,.75])K(dt(.1,.74,.6),c,Q,.37,0);for(let Q of[-.72,.72]){K(dt(1.8,.06,.32),"#a87342",0,.46,Q);for(let W of[-.7,.7])K(dt(.08,.44,.26),c,W,.22,Q)}K(Ae(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),K(Ae(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(P.kind==="fire"){K(dt(2.6,1.6,.35),h,0,.8,-1*-.45);for(let W of[-1.02,1.02])K(dt(.56,1.35,.95),h,W,.67,0);K(dt(2.7,.5,1.05),"#837e76",0,1.55,0),K(dt(2.9,.12,1.2),c,0,1.86,0),K(dt(1.9,y.H-1.9,.8),h,0,1.9+(y.H-1.9)/2,0),K(dt(1.5,.1,.9),"#23201e",0,.05,0);for(let W of[-.2,0,.2])K(Ae(.075,.075,.95,8),"#2d1c12",W*.4,.18+Math.abs(W)*.3,W,0,0,Math.PI/2+W);K(dt(3,.02,2),"#7c2620",0,.015,-2)}if(P.kind==="bar"){K(dt(P.w,1.02,.6),"#5c3a22",0,.51,0),K(dt(P.w+.2,.07,.8),"#c08c55",0,1.06,0),K(dt(P.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),K(dt(P.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let Q=-P.w*.4;Q<P.w*.4;Q+=.32)K(Ae(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(Q*7))%4],Q,1.87,1.55),K(Ae(.06,.05,.11,10),"#f4f1ea",Q,2.25,1.55);K(dt(.5,.42,.4),"#b9bec2",P.w*.28,1.3,.1);for(let Q of[-.3,-.1,.1])K(Ae(.05,.042,.1,10),"#e9e4d8",Q,1.15,-.12);for(let Q=-P.w*.4;Q<=P.w*.4;Q+=.8)K(Ae(.17,.17,.06,12),c,Q,.74,-.85),K(Ae(.03,.03,.72,6),u,Q,.37,-.85)}}this.sign(y,e),this.flame(y,e)}let v=new le(He(o),i),p=new le(He(a),r);v.frustumCulled=p.frustumCulled=!1,this.group.add(v,p),this.casters.push(v,p);let m=new le(He(l),new xe({glslVersion:Re,side:me,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ze} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));m.frustumCulled=!1,m.renderOrder=3,this.group.add(m),this.people=[0,1,2,3,4,5].map(y=>{let M=new Ci(e,n,{outfit:os[(y*3+2)%os.length],tone:(y*.31+.1)%1,hair:y%2,low:!0});return M.gear(!1),M.indoor(1),M.root.visible=!1,this.group.add(M.root),M}),this.at=null}inner(t,e){return new xe({glslVersion:Re,side:me,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ze}${Ti} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new ms(n);r.anisotropy=8;let o=t.door.e,a=new le(new li(4.2,.66),new xe({glslVersion:Re,side:me,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Ze} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new le(new li(1.15,.95),new xe({glslVersion:Re,side:me,transparent:!0,depthWrite:!1,blending:ao,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Ze} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(h1,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let o=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!o,o&&(i.root.position.set(o[0],n.fy,o[1]),i.root.rotation.y=o[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},xc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let o=r.floor(t,e);return r.in(t,e)||o>i?o:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?Qf:jf);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,o=t.z-Math.cos(this.yaw)*this.v*n,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,u=>{let v=r-this.w.tx[u],p=o-this.w.tz[u],m=Math.hypot(v,p),y=.65;m<y&&m&&(r+=v/m*(y-m),o+=p/m*(y-m))});for(let u of this.w.info.buildings)!Io[u.name]&&ws(r,o,u.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(ze-12,Math.max(12,r)),t.z=Math.min(ze-12,Math.max(12,o));let f=this.ground(t.x,t.z);this.y+=(f-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(f-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let g=this.ph;this.ph+=vu(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(g*2)&&t.walkAmt>.3,t.under||=(u,v)=>this.ground(u,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let d=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(d-(t.walkAmt||0))*Math.min(1,n*10)}};var vc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new Te;n.setAttribute("position",this.pa=new Je(this.p,3)),n.setAttribute("aL",this.la=new Je(this.l,2)),this.mesh=new Vr(n,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${Ze} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:n,v:i,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},yc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),o=[];for(let l=0;l<n*2;l++){let c=l*4;o.push(c,c+1,c+2,c+2,c+1,c+3)}let a=this.g=new Te;a.setAttribute("position",this.pa=new Je(i,3).setUsage(hi)),a.setAttribute("aA",this.aa=new Je(r,2).setUsage(hi)),a.setIndex(o),this.mesh=new le(a,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,side:me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Ze} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,o,a,l){let c=[e-r*a,n,i-o*a,e+r*a,n,i+o*a],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let f=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],f*12),this.A.set([0,h.str,1,h.str,0,l,1,l],f*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},_c=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;let f=e.createGain();return f.gain.value=0,c.connect(h).connect(f).connect(this.out),c.start(0,Math.random()*3),{l:h,g:f}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e,n=0){if(!this.c)return;let i=t.speed,r=e?0:1,o=t.air?0:1;this.set(this.wind,Math.min(.6,r*((i/34)**1.7*.55+.015)+n*.3),220+r*i*26+n*260),this.set(this.glide,r*o*Math.min(.13,i*.006)*Math.min(1.6,t.load),700+i*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+i*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,n.currentTime),o.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var Ri=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],u1={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},pp=[.94,.34],Mc=[28,17,28],Po=class{constructor(t="Sunny"){this.i=Math.max(0,Ri.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=Ri[this.i].slice(2),this.clock=0,this.news=null}get name(){return Ri[this.i][0]}go(t){let e=this.name;this.i=t%Ri.length,this.t=0,this.name!==e&&(this.news=u1[this.name]||null)}skip(){let t=this.i;do t=(t+1)%Ri.length;while(!["Sunny","Snow","Blizzard"].includes(Ri[t][0])||Ri[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>Ri[this.i][1]&&this.go(this.i+1);let n=Ri[this.i].slice(2),i=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(n[o]-this.now[o])*i;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Po.CYCLE=Ri;var Sc=class{constructor(t,e){let n=new ci,i=new Float32Array(e*4),r=7;for(let o=0;o<i.length;o++)i[o]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new jt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new dn(i,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new V},uVel:{value:new V},uRes:{value:new Et(1,1)}},this.last=new V(1e9,0,0),this.cv=new V,this.wind=new V,this.mesh=new le(n,new xe({glslVersion:Re,transparent:!0,depthWrite:!1,side:me,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${Mc.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${Ze} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,i,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!i,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(pp[0]*l,-1.5-l*.1,pp[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%Mc[0],c.y%Mc[1],c.z%Mc[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},mp=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var gp=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],xp=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,vp=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]];var Lo=gp.filter(s=>lr==="abasin"?s[0]!=="copper":!xp.test(JSON.stringify(s))).map(s=>s[0]==="copper"?["any",...s.slice(1)]:s),Eu=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=Lo.map((l,c)=>c).filter(l=>t.includes(Lo[l][0]));if(!e.length)return null;let n=t.find(l=>["crash","air","fast"].includes(l)),i=e.filter(l=>!n||Lo[l][0]===n),r=i.filter(l=>!this.said.includes(l));r.length&&(i=r);let o=i.flatMap(l=>Lo[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),Lo[a]}answer(t){return t[this.rnd()*t.length|0]}},yp=s=>2.6+s.length*.06,bc=class{constructor(t,e,n,i){this.root=t,this.panel=e,this.button=n,this.touch=i,this.mouth=new Eu,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new V,n.onclick=()=>this.key()}bubble(t,e,n,i){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(n?" me":i?" pal":""),i){let l=document.createElement("b");l.textContent=i,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:yp(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",vp.map(([e,n])=>[e,this.mouth.answer(n)]),t)}show(t,e,n){this.open={replies:e,who:n,t:14};let i=this.panel;i.replaceChildren();let r=document.createElement("p");r.textContent=t,i.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let c=document.createElement("i");c.textContent=a+1,l.append(c)}l.append(o),l.onclick=()=>this.choose(a),i.append(l)}),i.hidden=!1,n.hold&&n.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[n,i]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,n),!0):(this.bubble(this.me,n,!0),this.next={who:e.who,text:i,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,n){this.event&&(this.event.t-=t)<-4&&(this.event=null);let i=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||i&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=i?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...n,...r.tags,...i?[i]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:yp(o[1])+5},i&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,n,i){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),c=l.distanceTo(e.position);l.project(e);let h=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&c<60;if(o.el.style.opacity=h?Math.min(1,o.t*3):0,!h)return!0;let f=o.w||=o.el.offsetWidth,g=o.h||=o.el.offsetHeight,d=Math.max(.72,Math.min(1,14/c)),u=Math.min(n-f*d/2-8,Math.max(f*d/2+8,(l.x*.5+.5)*n)),v=Math.min(i-60,Math.max(g*d+58,(-l.y*.5+.5)*i));for(let p of r)Math.abs(p[0]-u)<(p[2]+f*d)/2&&Math.abs(p[1]-v)<(p[3]+g*d)/2+6&&(v=p[1]-p[3]/2-g*d/2-12);return r.push([u,v,f*d,g*d]),o.el.style.transform=`translate(${u|0}px,${v|0}px) translate(-50%,-100%) scale(${d.toFixed(2)})`,!0})}};var d1={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function _p(s){let t={zones:[],signs:[]};for(let e of s.info.runs){let n=d1[e.name];if(!n)continue;let i=e.line;if(i.length<2)continue;s.base(...i[0])<s.base(...i.at(-1))&&(i=[...i].reverse());let r=ui(i),o=n[0]*r,a=n[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:i,a:o,b:a});let l=(f,g,d)=>{let u=Ye(i,f),v=Ye(i,Math.min(r,f+8)),p=Math.hypot(v[0]-u[0],v[1]-u[1])||1,m=(v[0]-u[0])/p,y=(v[1]-u[1])/p;for(let M of[d,d+2.5,d-2.5,d+5]){let _=u[0]-y*M*g,S=u[1]+m*M*g,b=!1;if(s.eachTree(_,S,3,x=>{Math.hypot(s.tx[x]-_,s.tz[x]-S)<2.4&&(b=!0)}),(s.info.lifts.some(x=>[x.line[0],x.line.at(-1)].some(w=>Math.hypot(w[0]-_,w[1]-S)<14))||Math.hypot(...s.slope(_,S,3))>.7||t.signs.some(x=>Math.hypot(x.x-_,x.z-S)<14)||s.nearestLodge&&s.nearestLodge(_,S))&&(b=!0),!b){t.signs.push({x:_,z:S,dx:m,dz:y});return}}},c=Math.min(o+14,a-10);l(c,-1,4.6),l(c+9,1,4.6);let h=-1;for(let f=c+150;f<a-40;f+=150)l(f,h=-h,6.5)}return t.in=(e,n)=>{for(let i of t.zones)for(let r=i.a;r<=i.b;r+=10){let o=Ye(i.l,r);if(Math.hypot(o[0]-e,o[1]-n)<16)return i}return null},t.near=(e,n)=>{for(let i of t.signs)if((i.x-e)**2+(i.z-n)**2<4.4)return!0;return!1},t.hit=(e,n,i,r)=>t.signs.find(o=>{let a=(h,f)=>(h-o.x)*o.dx+(f-o.z)*o.dz,l=a(e,n),c=a(i,r);return l*c<=0&&l!==c&&Math.abs(-(i-o.x)*o.dz+(r-o.z)*o.dx)<wc/2})||null,t}var wc=2.7;function Mp(s,t,e){let n=new qe,i=[],r=[];for(let a of s.slow.signs){let l=s.y(a.x,a.z),c=Math.atan2(-a.dx,-a.dz);for(let h of[-1,1]){let f=a.x-a.dz*h*wc/2,g=a.z+a.dx*h*wc/2,d=s.y(f,g);i.push([Ae(.022,.028,2.7,7),"#c9a767",Dt(f,d+.85,g)],[Ae(.045,.045,.3,8),"#e4561b",Dt(f,l+2.18,g)])}for(let h of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(c+h)*.03,l+1.42,a.z+Math.cos(c+h)*.03,c+h,wc])}if(!i.length)return n;let o=new le(He(i),Mn(t,e));return o.frustumCulled=!1,n.add(o,bs(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),n.solid=[o],n}var Tt=s=>document.getElementById(s),Tc=3.28084,Sp=2.23694,No=(s,t,e)=>Math.min(e,Math.max(t,s)),Ac=new URLSearchParams(location.search),as=matchMedia("(pointer: coarse)").matches,f1=Ac.get("q")==="low",gr=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,Xi={points:0,speed:0,air:0,runs:0},Wi=wu(null),Do=()=>{},bp=()=>{gr&&Promise.resolve(gr.save({best:Xi,look:Wi})).catch(()=>{})};gr&&gr.load().then(s=>{s&&s.best&&(Xi={...Xi,...s.best}),s&&s.look&&(Object.assign(Wi,wu(s.look)),Do())}).catch(()=>{});Tt("blurb").textContent=Nn.blurb;Tt("area").textContent=Nn.name;Tt("mtns").replaceChildren(...Object.entries(Zl).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===lr),e.onclick=()=>{if(s===lr)return;let n=new URL(location.href);n.searchParams.set("m",s),location.replace(n)},e}));async function p1(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=Ac.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!as&&!f1&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),cp(e);let i=new Xl({canvas:Tt("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=ps,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await Df(O=>{Tt("bar").style.width=O*85+"%"});await new Promise(O=>setTimeout(O,30));let o=new wn(62,1,.12,26e3),a=new $i,l=new $i,c=n?2048:1024,h=42,f=new un(c,c,{depthTexture:new ai(c,c,Hn),colorBuffer:!0}),g=new ns(-h,h,h,-h,1,260),d=new he;g.layers.set(1),f.depthTexture.minFilter=f.depthTexture.magFilter=Oe;let u=new V(...r.info.sun).normalize(),v={uSun:{value:u},uEye:{value:new V},uTime:{value:0},tShadow:{value:f.depthTexture},uShadowM:{value:d},uShadowOn:{value:1},uWx:{value:new ke}},p=new nc(i,r,v,n,e),m=p.uniforms.tLight;Tt("bar").style.width="92%",await new Promise(O=>setTimeout(O,30));let y=new ic(r,v,m,n),M=new tc(r,v,m),_=new Ci(v,m,{look:Wi,low:e}),S=new gc(r,v,m),b=new xc(r,S),x=new Ci(v,m,{look:Wi,low:!0}),w=new pc(r,v,m,l,e?3:n?28:13),C=new vc(v),A=new yc(v,m),U=new _c,D=new Po(Ac.get("weather")||"Sunny"),I=new Sc(v,e?700:n?9e3:3500),N=!1;r.ropes=$f(r),r.slow=_p(r),r.liftHit=(O,G)=>M.hit(O,G),M.riders=w.riders,w.first=!0;let F=Kf(r,v,m),H=Mp(r,v,m);x.planted(),Do=()=>{_.look(Wi),x.look(Wi),x.planted()},e&&(v.uShadowOn.value=0,y.near=y.u.uNear.value=14,y.reach=520),a.add(F,H,w.group,Yf(v),p.far,p.mesh,A.mesh,Bf(r,v,m,Io),kf(r,v,m),S.group,x.root,M.group,y.group,_.root,C.mesh,I.mesh),l.add(y.caster,_.shadow),y.caster.layers.set(1),S.casters.forEach(O=>O.layers.enable(1)),x.root.visible=!1;for(let O of[...M.solid,...F.solid,...w.solid,...H.solid||[]])O.layers.enable(1);a.traverse(O=>O.layers.enable(0)),w.shades.forEach(O=>O.layers.set(1));let k=new xe({glslVersion:Re,side:me,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new hr(r),B={},P=new Set,Z={x:0,on:!1},K={},Q="menu",W=0,$=null,st=null,xt=!1,ct=0,St=new V,Zt=new V(0,0,-1),yt=!0,Vt=0,Qt=null,J=!1;T.easy=!0;let it=()=>{B.x=T.x,B.y=T.y,B.z=T.z,B.yaw=T.yaw};function ht(O,G,Y,rt){T.reset(O,G,Y),it(),yt=!0,$=null,T.onFoot&&ve(),A.lift(),st={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:rt},Q="ski",Rt(!1),Tt("card").hidden=!0}function At(O){let G=O.line;r.base(...G[0])<r.base(...G.at(-1))&&(G=[...G].reverse());let Y=G[0],rt=G[1];for(let pt of G)if(Math.hypot(pt[0]-Y[0],pt[1]-Y[1])>14){rt=pt;break}ht(Y[0],Y[1],Math.atan2(rt[0]-Y[0],-(rt[1]-Y[1])),O.name)}function _t(O){ht(O.start[0],O.start[1],Math.atan2(O.dir[0],-O.dir[1]),O.name)}function Xt(O){let G=O.door.e,Y=O.rampEnd+3.5;ht(O.door.x+G.ox*Y,O.door.z+G.oz*Y,Math.atan2(-G.ox,G.oz),null),st=null,ue()}function Gt(O){let G=O.line.at(-1),Y=null;for(let rt of r.info.runs)if(rt.d==="easy"||rt.d==="intermediate"){let pt=ui(rt.line);for(let Ht=0;Ht<pt;Ht+=5){let Kt=Ye(rt.line,Ht),Lt=Math.hypot(Kt[0]-G[0],Kt[1]-G[1]);if(Lt>260||Y&&Lt>Y.d||Lt<14)continue;let Jt=r.slope(Kt[0],Kt[1],9),Yt=Math.hypot(...Jt);Yt>.17&&Yt<.5&&(Y={d:Lt,c:Kt,g:Jt})}}Y||(Y={c:[G[0]+O.dx*9-O.dz*6,G[1]+O.dz*9+O.dx*6]},Y.g=r.slope(Y.c[0],Y.c[1],14)),ht(Y.c[0],Y.c[1],Math.atan2(-Y.g[0],Y.g[1]),null)}let fe=0;function ue(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,b.start(T),_.gear(!1);let O=Math.cos(T.yaw),G=Math.sin(T.yaw);x.root.visible=!0,x.root.position.set(T.x+O*.9,T.y,T.z+G*.9),x.root.rotation.y=-T.yaw,A.lift(),yt=!0}function ve(){T.onFoot=!1,T.walkAmt=0,_.gear(!0),x.root.visible=!1,yt=!0}function X(){if(Q!=="ski"||$)return;if(!T.onFoot)return ue();let O=S.near(T.x,T.z,1);if(O&&(O.in(T.x,T.z)||O.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return Ut("Skis go on outside","Walk back out to the snow");let G=T.yaw,Y=T.x,rt=T.z;ve(),T.reset(Y,rt,G),it()}let We=()=>{if(!T.onFoot)return null;let O=S.near(T.x,T.z,1);return O&&O.in(T.x,T.z)&&Math.hypot(O.bar[0]-T.x,O.bar[1]-T.z)<3.8?O:null},ge=()=>{let O=(...Ht)=>Ht.some(Kt=>P.has(Kt))?1:0,G=O("ArrowLeft","KeyA"),Y=O("ArrowRight","KeyD"),rt=O("ArrowUp","KeyW")||K.tuck,pt=O("ArrowDown","KeyS")||K.brake;return{steer:No(Y-G+Z.x,-1,1),tuck:!!rt,brake:!!pt&&!T.air,jump:!!(O("Space")||K.jump),grab:!!(O("ShiftLeft","ShiftRight","KeyG")||K.grab),walk:(rt?1:0)-(pt?.7:0),flip:T.air?(rt?1:0)-(pt?1:0):0}},Ee={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},Mt=0,Le=!1,Ut=(O,G="",Y)=>{Tt("toast").innerHTML="";let rt=document.createElement("b"),pt=document.createElement("span");rt.textContent=O,pt.textContent=G,Tt("toast").append(rt,pt),Tt("toast").className=Y?"on bad":"on",Mt=2.4};function ie(){for(let O of T.events){if(O.type==="crash"){Ut(O.why,"",!0),U.hit(.6,90),Vt=.18,st&&st.crashes++,mn.note("crash");for(let G=0;G<40;G++)L(2,.11)}if(O.type==="duck"){let G=r.ropes.inside(T.x,T.z);Ut(G?"Under the rope":"Outside the ski area",G?"":"No ski patrol out here. In real life, use a gate")}if(O.type==="pop"&&U.hit(.15,300),O.type==="land"){U.hit(Math.min(.8,.1+O.hit*.07)),Vt=Math.min(.3,O.hit*.03);for(let pt=0;pt<Math.min(60,O.hit*8);pt++)L(1.4+O.hit*.2,.1);let G=[];O.switch&&G.push("switch"),O.spin>=180&&G.push(O.spin),O.flips&&G.push((O.flips>1?"double ":"")+(O.back?"backflip":"front flip")),O.grab>.25&&G.push("grab");let Y=Math.round((O.air*100+O.spin*.9+O.flips*450+(O.grab>.25?80+O.grab*90:0))*(O.clean?1.25:1)*(O.switch?1.1:1)*(Le?1.1:1)/10)*10,rt=G.join(" ").replace(/^./,pt=>pt.toUpperCase());st&&!st.done&&(st.points+=Y,st.air=Math.max(st.air,O.air),Y>st.trick&&(st.trick=Y,st.bestTrick=rt||"Straight air")),Y>=220&&mn.note("air"),(O.air>.55||G.length)&&Ut(rt||(O.dist*Tc|0)+" ft air",`${O.air.toFixed(1)} s \xB7 ${O.dist*Tc|0} ft \xB7 +${Y}`)}}T.events.length=0}let L=(O,G)=>C.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*O*2,T.vy*.3+Math.random()*O*1.3,T.vz*.35+(Math.random()-.5)*O*2,G);function E(){st.done=!0,Le=!1;let O=st.y0-T.y,G=st.top*Sp;Xi={points:Math.max(Xi.points,st.points),speed:Math.max(Xi.speed,G),air:Math.max(Xi.air,st.air),runs:Xi.runs+1},bp(),gr&&st.points>0&&Promise.resolve(gr.submitScore(st.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let Y=[["Vertical",(O*Tc|0).toLocaleString()+" ft"],["Top speed",G.toFixed(0)+" mph"],["Longest air",st.air.toFixed(1)+" s"],["Best trick",st.bestTrick||"None yet"],["Falls",st.crashes],["Points",st.points.toLocaleString()],["Your best",Xi.points.toLocaleString()]];Tt("rows").replaceChildren(...Y.map(([rt,pt])=>{let Ht=document.createElement("div"),Kt=document.createElement("span"),Lt=document.createElement("b");return Kt.textContent=rt,Lt.textContent=pt,Ht.append(Kt,Lt),Ht})),Tt("card").hidden=!1,setTimeout(()=>{Tt("card").hidden=!0},9e3)}let j=0;function mt(O){if(Mt>0&&(Mt-=O)<=0&&(Tt("toast").className=""),(j-=O)>0)return;j=.1,Tt("mph").textContent=Math.round(T.speed*Sp),Tt("alt").textContent=Math.round(T.y*Tc).toLocaleString()+" ft",Tt("pts").textContent=st?st.points.toLocaleString():0;let G=r.nearestRun(T.x,T.z),Y=G?Ee[G.d]||Ee.intermediate:null;Tt("run").hidden=!G,G&&(Tt("rn").textContent=G.name||"Unnamed run",Tt("ri").textContent=Y[0],Tt("ri").style.color=Y[1]);let rt=Tt("feet");rt.hidden=!!$||!T.onFoot&&T.speed>2.5||T.air,Tt("mine2").hidden=rt.hidden,rt.textContent=(as?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),Tt("b-tuck").textContent=T.onFoot?"Walk":"Tuck",Tt("b-brake").textContent=T.onFoot?"Back":"Stop",Tt("b-jump").hidden=!!T.onFoot,Tt("b-grab").textContent=T.onFoot?"Run":"Grab";let pt=S.near(T.x,T.z,14);pt&&(Tt("run").hidden=!1,Tt("rn").textContent=pt.name,Tt("ri").textContent="");let Ht=!$&&!T.onFoot&&Q==="ski"&&T.speed<9&&M.near(T.x,T.z,32);Tt("lift").hidden=!Ht&&!$,Ht?Tt("lift").textContent=(as?"Tap to ride ":"E  Ride ")+Ht.name:$&&(Tt("lift").textContent=(as?"Tap: skip to the top":"E  Skip to the top")+" of "+$.L.name),We()&&!Le&&(Tt("lift").hidden=!1,Tt("lift").textContent=(as?"Tap for":"E  Order")+" hot chocolate")}function ut(O,G){let Y=M.pickChair(O,G);O.rate=1;let rt=O.seats/2|0;return{L:O,i:Y,k:rt,s:M.chairU(O,Y)}}function Ct(){if(We()){Le||(Le=!0,Ut("Hot chocolate","Warm hands: 10% more points until you finish a run"),U.hit(.06,500));return}if(T.onFoot)return;if($)return $.L.rate=1,Gt($.L);if(Q!=="ski")return;let O=M.near(T.x,T.z,32);O&&T.speed<9&&($=ut(O,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,A.lift())}let ft=Nn.box,at=900,lt=at*(ft[3]-ft[1])/(ft[2]-ft[0])|0,wt=O=>(ft[2]-O)/(ft[2]-ft[0])*at,kt=O=>(ft[3]-O)/(ft[3]-ft[1])*lt;function z(){let O=Tt("mapc"),G=O.getContext("2d");if(!Qt){O.width=at,O.height=lt;let Y=G.createImageData(at,lt),rt=Y.data;for(let Lt=0;Lt<lt;Lt++)for(let Jt=0;Jt<at;Jt++){let Yt=ft[2]-Jt/at*(ft[2]-ft[0]),ne=ft[3]-Lt/lt*(ft[3]-ft[1]),be=((ne>>1)*Be+(Yt>>1))*4,Ge=r.light,[Fe,je]=r.slope(Yt,ne,4),Jn=No((-Fe*u.x+u.y-je*u.z)/Math.hypot(Fe,1,je),0,1),Mr=Ge[be+1]/255,Rc=118+92*Jn+45*(Ge[be+2]/255-.5),Vo=(Lt*at+Jt)*4,Ic=Ge[be+2]<165?.62:1,Pc=r.mask[be]/255;rt[Vo]=Rc*(.8+.14*Mr)*Ic*(1-.4*Pc),rt[Vo+1]=Rc*(.88+.1*Mr)*(Ic<1?.76:1)*(1-.42*Pc),rt[Vo+2]=Rc*1.05*(Ic<1?.7:1)*(1-.45*Pc),rt[Vo+3]=255}G.putImageData(Y,0,0);let pt=Lt=>{G.beginPath(),Lt.forEach((Jt,Yt)=>G[Yt?"lineTo":"moveTo"](wt(Jt[0]),kt(Jt[1]))),G.stroke()};G.lineJoin=G.lineCap="round";let Ht={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};G.strokeStyle="rgba(255,214,40,.75)",G.lineWidth=17;for(let Lt of r.slow.zones)pt(Array.from({length:24},(Jt,Yt)=>Ye(Lt.l,Lt.a+(Lt.b-Lt.a)*Yt/23)));for(let Lt of r.info.runs)G.strokeStyle="rgba(255,255,255,.75)",G.lineWidth=4.5,pt(Lt.line),G.strokeStyle=Ht[Lt.d],G.lineWidth=2.4,pt(Lt.line);for(let Lt of M.lifts)G.strokeStyle="#fff",G.lineWidth=7,pt(Lt.line),G.strokeStyle="#e0471c",G.lineWidth=3.5,pt(Lt.line);let Kt=[];for(let Lt of M.lifts){G.font="600 15px system-ui";let Jt=Lt.line.at(-1),Yt=G.measureText(Lt.name).width,ne=wt(Jt[0]),be=kt(Jt[1])-28;for(;Kt.some(Ge=>Math.abs(Ge[0]-ne)<(Ge[2]+Yt)/2+13&&Math.abs(Ge[1]-be)<22);)be-=4;Kt.push([ne,be,Yt]),G.fillStyle="#e0471c",G.fillRect(ne-Yt/2-6,be,Yt+12,21),G.fillStyle="#fff",G.fillText(Lt.name,ne-Yt/2,be+16)}for(let Lt of S.list){G.font="600 14px system-ui";let Jt=wt(Lt.c[0]),Yt=kt(Lt.c[1]),ne=G.measureText(Lt.name).width;G.fillStyle="#5b3418",G.beginPath(),G.moveTo(Jt-11,Yt),G.lineTo(Jt,Yt-11),G.lineTo(Jt+11,Yt),G.lineTo(Jt+8,Yt),G.lineTo(Jt+8,Yt+9),G.lineTo(Jt-8,Yt+9),G.lineTo(Jt-8,Yt),G.fill(),G.fillRect(Jt+14,Yt-10,ne+10,20),G.fillStyle="#fff",G.fillText(Lt.name,Jt+19,Yt+5)}for(let Lt of r.parks){G.strokeStyle="#fff",G.lineWidth=15,pt(Lt.line),G.strokeStyle="#f08a00",G.lineWidth=11,pt(Lt.line),G.font="700 15px system-ui";let Jt=Lt.line[Lt.line.length>>1],Yt="\u25B2 "+Lt.name,ne=G.measureText(Yt).width+14,be=wt(Jt[0])+14,Ge=kt(Jt[1])-12;Lt.tag=[be,Ge,ne,24],G.fillStyle="#f08a00",G.fillRect(be,Ge,ne,24),G.fillStyle="#14181d",G.fillText(Yt,be+7,Ge+17)}Qt=G.getImageData(0,0,at,lt)}G.putImageData(Qt,0,0),nt&&!nt.lodge&&(G.strokeStyle="#ffcf33",G.lineWidth=7,G.beginPath(),(nt.run||nt.lift||nt.park).line.forEach((Y,rt)=>G[rt?"lineTo":"moveTo"](wt(Y[0]),kt(Y[1]))),G.stroke()),Q==="ski"&&(G.fillStyle="#ffcf33",G.strokeStyle="#111",G.lineWidth=3,G.beginPath(),G.arc(wt(T.x),kt(T.z),8,0,7),G.fill(),G.stroke())}let nt=null,vt=O=>{let G=Tt("mapc").getBoundingClientRect(),Y=ft[2]-(O.clientX-G.left)/G.width*(ft[2]-ft[0]),rt=ft[3]-(O.clientY-G.top)/G.height*(ft[3]-ft[1]);for(let Ht of r.parks){let Kt=wt(Y),Lt=kt(rt),[Jt,Yt,ne,be]=Ht.tag;if(Kt>Jt-6&&Kt<Jt+ne+6&&Lt>Yt-6&&Lt<Yt+be+6||Ht.line.some(Ge=>Math.hypot(Ge[0]-Y,Ge[1]-rt)<14))return{park:Ht}}for(let Ht of S.list)if(Math.hypot(Ht.c[0]-Y,Ht.c[1]-rt)<42)return{lodge:Ht};for(let Ht of M.lifts)if(Math.hypot(Ht.line.at(-1)[0]-Y,Ht.line.at(-1)[1]+45-rt)<80)return{lift:Ht};let pt=r.nearestRun(Y,rt,45);return pt?{run:pt}:null},bt=()=>{Tt("pick").textContent=nt?nt.lodge?nt.lodge.name+": start at the front door":nt.park?`\u25B2  ${nt.park.name} terrain park: ${nt.park.lines.map(O=>O.size).join(", ")} jumps`:nt.lift?"Top of "+nt.lift.name:`${(Ee[nt.run.d]||[""])[0]}  ${nt.run.name||"Unnamed run"}${nt.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};Tt("mapc").addEventListener("pointermove",O=>{nt=vt(O),bt(),z()}),Tt("mapc").addEventListener("click",O=>{nt=vt(O),nt&&(U.start(),nt.park?_t(nt.park):nt.lodge?Xt(nt.lodge):nt.lift?Gt(nt.lift):At(nt.run))});function Rt(O){Tt("map").hidden=!O,xt=O&&Q==="ski",O&&(nt=null,bt(),z())}let Ft=O=>{if(O==="KeyM")Rt(Tt("map").hidden);else if(O==="Escape")mn.close(),Rt(!1);else if(O==="KeyC")W=(W+1)%3,yt=!0;else if(O==="KeyE")Ct();else if(O==="KeyF")X();else if(O==="KeyB")zo();else if(O==="KeyT"&&Q==="ski"&&!xt)mn.key();else if(/^(Digit|Numpad)[1-9]$/.test(O))mn.choose(+O.slice(-1)-1);else if(O==="KeyN")J=!J,U.mute(J);else if(O==="KeyR"&&Q==="ski"&&!$&&!T.onFoot){let G=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-G[0],G[1])),it(),A.lift()}};addEventListener("keydown",O=>{if(Q!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(O.code)&&O.preventDefault(),O.repeat||Q==="dress"){O.code==="Escape"&&ye(!1);return}if(U.start(),P.add(O.code),Q==="menu"&&(O.code==="Enter"||O.code==="Space"))return gt();Ft(O.code)}),addEventListener("keyup",O=>P.delete(O.code));let te=null;Tt("view").addEventListener("pointerdown",O=>{te=[O.clientX,O.clientY],Tt("view").setPointerCapture(O.pointerId)}),Tt("view").addEventListener("pointermove",O=>{if(te&&Q==="dress"){ee+=(O.clientX-te[0])*.009,te=[O.clientX,O.clientY];return}!te||!T.onFoot||(b.yaw-=(O.clientX-te[0])*.005,b.pitch=No(b.pitch+(O.clientY-te[1])*.004,-1.1,1.1),te=[O.clientX,O.clientY])}),addEventListener("pointerup",()=>{te=null}),addEventListener("blur",()=>{P.clear();for(let O in K)K[O]=0;Z.x=0});let gt=()=>{U.start(),Tt("menu").hidden=!0,Gt(M.lifts.find(O=>O.name.startsWith(Nn.start))),Tt("hud").hidden=!1};Tt("park").onclick=()=>{U.start(),Tt("menu").hidden=!0,Tt("hud").hidden=!1,_t(r.parks[0])},Tt("go").onclick=gt,Tt("pickrun").onclick=()=>{U.start(),Tt("menu").hidden=!0,Tt("hud").hidden=!1,Rt(!0)},Tt("lift").onclick=Ct,Tt("feet").onclick=X,Tt("mb").onclick=()=>Rt(Tt("map").hidden),Tt("vb").onclick=()=>Ft("KeyC"),Tt("wx").onclick=()=>zo(),Tt("mapx").onclick=()=>{Q==="menu"?gt():Rt(!1)},document.body.classList.toggle("touch",as),Tt("pad").addEventListener("pointerdown",O=>{Tt("pad").setPointerCapture(O.pointerId),Z.on=!0,pe(O)});let pe=O=>{if(!Z.on)return;let G=Tt("pad").getBoundingClientRect(),Y=(O.clientX-G.left-G.width/2)/(G.width*.4);Z.x=Math.abs(Y)<.12?0:No(Y,-1,1),Tt("nub").style.transform=`translate(${Z.x*G.width*.32}px,0)`};Tt("pad").addEventListener("pointermove",pe);for(let O of["pointerup","pointercancel"])Tt("pad").addEventListener(O,()=>{Z.on=!1,Z.x=0,Tt("nub").style.transform=""});for(let O of["tuck","brake","jump","grab"]){let G=Tt("b-"+O);G.addEventListener("pointerdown",Y=>{Y.preventDefault(),G.setPointerCapture(Y.pointerId),K[O]=1,U.start()});for(let Y of["pointerup","pointercancel"])G.addEventListener(Y,()=>{K[O]=0})}let Wt=e?.34:Math.min(devicePixelRatio,n?2:1.5),Nt=()=>{i.setPixelRatio(Wt),i.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,C.mesh.material.uniforms.uPx.value=innerHeight*Wt*.8};addEventListener("resize",Nt),Nt();let re=new V,Ie=new V,pn=new V,xr=new he,ls=new Ue,Ne=new V,vr=new V(0,1,0),Zn=new V,ti=new zi,yr=new he;function Uo(O,G,Y){let rt=B.x+(T.x-B.x)*O,pt=B.y+(T.y-B.y)*O,Ht=B.z+(T.z-B.z)*O,Kt=T.yaw-B.yaw;Kt=Math.atan2(Math.sin(Kt),Math.cos(Kt));let Lt=B.yaw+Kt*O,Jt=1-Math.exp(-G*(T.air?2:14));if(Ne.set(...T.air?[0,1,0]:T.n),vr.lerp(Ne,yt?1:Jt).normalize(),re.copy(vr),Ie.set(Math.sin(Lt),0,-Math.cos(Lt)),T.air&&!T.down){let Yt=Math.hypot(T.vx,T.vz);Ie.y=No(T.vy/Math.max(Yt,4),-.7,.4)*.55}if(Ie.addScaledVector(re,-Ie.dot(re)).normalize(),pn.crossVectors(Ie,re),xr.makeBasis(pn,re,Ne.copy(Ie).negate()),_.root.quaternion.setFromRotationMatrix(xr),_.root.position.set(rt,pt+.02,Ht),T.flip){ls.setFromAxisAngle(Ne.set(1,0,0),-T.flip),_.root.quaternion.multiply(ls);let Yt=.85;_.root.position.addScaledVector(re,Yt).sub(Ne.set(0,Yt,0).applyQuaternion(_.root.quaternion))}_.update(T,Y,G,!!$),_.tumble(T,G,r),_.sync()}function Fo(O){let G=Math.hypot(T.vx,T.vz),Y=_.root.position,rt=W===2&&!(T.down>0)&&!(T.rise>0);if(yt?Zt.copy(Ie):(Ne.set(T.vx,0,T.vz),G>1.5?Ne.normalize():Ne.set(Ie.x,0,Ie.z).normalize(),Zt.lerp(Ne,1-Math.exp(-O*(1.6+G*.12)))),Zt.y=0,Zt.normalize(),T.onFoot){let Lt=S.near(Y.x,Y.z,1),Jt=Lt&&(Lt.in(Y.x,Y.z)||Math.abs(Lt.local(Y.x,Y.z)[0])<2&&Lt.local(Y.x,Y.z)[1]<1.2&&Lt.local(Y.x,Y.z)[1]>-1),Yt=Math.cos(b.pitch);Zn.set(Math.sin(T.yaw)*Yt,Math.sin(b.pitch),-Math.cos(T.yaw)*Yt),_.root.visible=!Jt,Jt?(o.position.set(Y.x,Y.y+1.68+(Math.cos(b.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),Y.z),Zn.multiplyScalar(5).add(o.position)):(Ne.set(Y.x-Math.sin(T.yaw)*3.4,Y.y+2.1,Y.z+Math.cos(T.yaw)*3.4),Ne.y=Math.max(Ne.y,r.y(Ne.x,Ne.z)+.8),yt?St.copy(Ne):St.lerp(Ne,1-Math.exp(-O*9)),o.position.copy(St),Zn.multiplyScalar(4).add(Ne.set(Y.x,Y.y+1.35,Y.z))),o.up.set(0,1,0),o.lookAt(Zn),o.fov+=((Jt?72:60)-o.fov)*(yt?1:Math.min(1,O*6)),_.firstPerson(!1),Zt.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),yt=!1;return}let pt=r.slope(Y.x,Y.z,8),Ht=pt[0]*Zt.x+pt[1]*Zt.z;if(_.firstPerson(rt),rt){if(o.position.copy(_.eye).applyMatrix4(_.root.matrixWorld.compose(_.root.position,_.root.quaternion,Ne.set(1,1,1))).addScaledVector(Ie,.02),Zn.copy(o.position).addScaledVector(T.flip?Ie:Zt,10),Zn.y+=Ht*8-1.2,o.up.copy(re).lerp(Ne.set(0,1,0),.6).addScaledVector(pn,T.lean*.25),T.flip){o.quaternion.copy(_.root.quaternion);return}}else{let Lt=(W?3.6:6.2)+G*.055,Jt=(W?1.75:2.5)+G*.012;Ne.copy(Y).addScaledVector(Zt,-Lt),Ne.y=Y.y-Ht*Lt*.75+Jt;let Yt=yt?1:1-Math.exp(-O*11);yt?St.copy(Ne):(St.x+=(Ne.x-St.x)*Math.max(Yt,.35),St.z+=(Ne.z-St.z)*Math.max(Yt,.35),St.y+=(Ne.y-St.y)*Yt),St.y=Math.max(St.y,r.y(St.x,St.z)+1),o.position.copy(St),Zn.copy(Y).addScaledVector(Zt,5+G*.2),Zn.y+=1+Ht*(5+G*.2)*.8,o.up.set(0,1,0).addScaledVector(pn,T.lean*.07)}Vt>0&&(Vt-=O,o.position.y+=Math.sin(Vt*70)*Vt*.25),o.lookAt(Zn);let Kt=(o.aspect<1?74:60)+Math.min(22,G*.55)+(rt?12:0);o.fov+=(Kt-o.fov)*(yt?1:Math.min(1,O*3)),yt=!1}function Cs(O){if(T.air||$||T.onFoot){A.lift();return}let G=[Math.cos(T.yaw),Math.sin(T.yaw)],Y=Math.abs(T.edge),rt=T.speed;if(T.down>0){if(A.lift(),rt>2&&!T.air)for(let Lt=0;Lt<Math.min(9,rt*.7);Lt++)L(rt*.17,.16);return}if(rt>.5)for(let Lt of[0,1]){let Jt=Lt?.15:-.15,Yt=T.x+G[0]*Jt,ne=T.z+G[1]*Jt;A.add(Lt,Yt,r.y(Yt,ne)+.035,ne,G[0],G[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,Y+T.slip*.3))}let pt=(T.slip*1.7+T.carve*5*Cc(rt))*Math.min(1,rt/6)+Math.max(1-r.surface(T.x,T.z,2),D.fresh*.8)*rt*.05,Ht=pt*O*26,Kt=T.slip>.8?Math.sign(T.vx*G[0]+T.vz*G[1]):-Math.sign(T.edge);for(let Lt=0;Lt<Ht+Math.random()-.5;Lt++){let Jt=(Math.random()-.7)*1.5,Yt=Kt*.2;C.add(T.x+G[0]*Yt+G[1]*Jt,T.y+.05,T.z+G[1]*Yt-G[0]*Jt,T.vx*.45+G[0]*Kt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+pt*.18),T.vz*.45+G[1]*Kt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let mn=new bc(Tt("bubs"),Tt("say"),Tt("talk"),as),Oo=new V;mn.me={id:"me",at:()=>_.root.visible&&W!==2?[_.root.position.x,_.root.position.y+2.05,_.root.position.z]:Oo.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},mn.none=()=>Ut("Nobody close enough","Ski up to someone and try again"),mn.near=()=>Ii().find(O=>O.d<26);function Ii(){let O=[],G=_.root.position,Y=(rt,pt,Ht,Kt,Lt,Jt,Yt,ne)=>{let be=Math.hypot(pt-G.x,Ht-G.y-1.9,Kt-G.z);be<Lt&&O.push({id:rt,d:be,tags:Jt,at:Yt,hold:ne})};if($){let{L:rt,i:pt,k:Ht}=$;for(let Kt=0;Kt<rt.seats;Kt++)if(Kt!==Ht&&M.taken(rt,pt,Kt)){let Lt=()=>{if(!$||$.L!==rt||$.i!==pt)return null;let Yt=M.at(rt,$.s,1),ne=M.seat(rt,pt,Kt);return[Yt[0]-rt.dz*ne,Yt[1]-ec+1.62,Yt[2]+rt.dx*ne]},Jt=Lt();Y("c"+pt+Kt,...Jt,9,["lift","any"],Lt)}return O}return N?(S.people.forEach((rt,pt)=>{if(rt.root.visible){let Ht=rt.root.position;Y("i"+pt,Ht.x,Ht.y+1.5,Ht.z,16,["lodge","any"],()=>rt.root.visible&&N?[Ht.x,Ht.y+1.55,Ht.z]:null)}}),O.sort((rt,pt)=>rt.d-pt.d)):(w.list.forEach((rt,pt)=>{let Ht=rt.r;if(!Ht.live||Ht.s.down>0)return;let Kt=Ht.falls,Lt=()=>Ht.live?[rt.h.root.position.x,rt.h.root.position.y+2.05*(rt.h.scale||1),rt.h.root.position.z]:null,Jt=Lt();Y("s"+pt,...Jt,28,["any","run",...Ht.level===0?["learner"]:Ht.level===3?["expert"]:[]],Lt,()=>{T.speed<6&&(Ht.stop=Math.max(Ht.stop,9))})}),M.lines.forEach(([rt,pt],Ht)=>{if(Ht%10===3||Math.hypot(rt-G.x,pt-G.z)>16)return;let Kt=r.y(rt,pt)+2.05;Y("q"+Ht,rt,Kt,pt,16,["lift","any"],()=>[rt,Kt,pt])}),O.sort((rt,pt)=>rt.d-pt.d))}let _r=0,Rs=0;function Bo(O){if(Q!=="ski")return mn.clear();let G=D.now,Y=[D.name==="Blizzard"?"blizzard":G[2]>.1?"snow":G[0]<.3?"sun":"any"];D.fresh>.55&&Y[0]!=="blizzard"&&Y.push("fresh"),mn.step(O,Ii(),Y);let rt=!$&&!T.onFoot&&r.slow.in(T.x,T.z);Tt("slow").hidden=!rt,Rs-=O,_r=rt&&T.speed>13.4?_r+O:0,_r>.8&&Rs<0&&(Rs=25,Ut("Slow zone","Keep it under 30 mph here"),mn.note("fast"))}let zo=()=>{Q==="ski"&&!xt&&D.skip()};function Ec(O){D.step(O,Q==="ski");{let G=S.near(o.position.x,o.position.z,1);N=!!(G&&T.onFoot&&Q==="ski"&&G.in(o.position.x,o.position.z))}mp(D,v.uWx.value,N),T.fresh=D.fresh,Q==="menu"&&v.uWx.value.set(0,0,0,0),D.news&&Q==="ski"&&Mt<=0&&(Ut(...D.news),D.news=null),Tt("wx").textContent=(as?"":"B  ")+D.name}let Cc=O=>Math.min(1,Math.max(0,(O-5)/12));function ko(O){if(e)return;let G=Ne.set(O.x+Zt.x*22,O.y,O.z+Zt.z*22),Y=2*h/c;g.position.copy(G).addScaledVector(u,130),g.up.set(0,1,0),g.lookAt(G),g.updateMatrixWorld();let rt=G.clone().applyMatrix4(g.matrixWorldInverse);g.position.addScaledVector(new V(1,0,0).applyQuaternion(g.quaternion),Math.round(rt.x/Y)*Y-rt.x).addScaledVector(new V(0,1,0).applyQuaternion(g.quaternion),Math.round(rt.y/Y)*Y-rt.y),g.updateMatrixWorld(),d.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);let pt=p.mesh;i.setRenderTarget(f),i.clear(),i.render(l,g),a.overrideMaterial=k,i.render(a,g),a.overrideMaterial=null,i.setRenderTarget(null)}function R(O){o.updateProjectionMatrix(),o.updateMatrixWorld(),v.uEye.value.copy(o.position),v.uTime.value+=O,I.update(O,D,o.position,N||Q==="menu",innerWidth*Wt,innerHeight*Wt),ti.setFromProjectionMatrix(yr.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),p.update(o.position,Q==="menu"?o.position:_.root.position,ti),y.update(o.position);{let G=Q==="menu"?o.position:T;Q==="menu"&&(w.first=!0),w.update(O,G,o.position,ti,C),w.lines(M,o.position,r),S.live(O)}M.update(o.position,$),ko(Q==="menu"?o.position:_.root.position),i.clear(),i.render(a,o)}function q(O,G){if(T.riding=!!$,M.step(O),w.step(O,T,Y=>{T.crash("Ran into someone",Y)}),$){let Y=$,rt=Y.L;if(rt.rate=G.tuck?4:1,Y.s=M.chairU(rt,Y.i),Y.s>rt.len-3||Y.s<0)return rt.rate=1,Gt(rt);let pt=M.at(rt,Y.s,1),Ht=M.seat(rt,Y.i,Y.k);T.x=pt[0]-rt.dz*Ht,T.z=pt[2]+rt.dx*Ht,T.y=pt[1]-ec-.02+(1-_.scale)*.43,T.yaw=Math.atan2(rt.dx,-rt.dz),T.vx=rt.dx*rt.v,T.vz=rt.dz*rt.v,T.vy=0,T.speed=rt.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],it();return}if(T.onFoot){if(b.step(T,G,O),b.stepped){let Y=S.near(T.x,T.z,1),rt=Math.abs(b.v);if(Y&&Y.floor(T.x,T.z)>-1e8)U.hit(.05+rt*.01,110);else if(U.hit(.05+rt*.012,700),rt>2.4)for(let pt=0;pt<5;pt++)L(.5,.05)}it();return}for(ct=Math.min(ct+O,.1);ct>=ur;)it(),T.step(G),ct-=ur,T.down<=0&&!T.air&&r.slow.hit(B.x,B.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=B.x,T.z=B.z,T.y=B.y,T.vx*=-.3,T.vz*=-.3)),ie(),st&&!st.done&&(st.t+=ur,T.air||(st.top=Math.max(st.top,T.speed)));st&&!st.done&&st.y0-T.y>60&&M.near(T.x,T.z,42)&&E()}let ot=0,tt=performance.now(),et=0,It=0,qt=O=>{let G=O*.015-.5,Y=Nn.fly;o.position.set(Y.x-Math.sin(G)*Y.dx,Y.y,Y.z-Math.cos(G)*Y.dz),o.up.set(0,1,0),o.lookAt(...Y.at),o.fov=52};function Pt(O){ot>90?setTimeout(()=>requestAnimationFrame(Pt),Math.min(400,ot)):requestAnimationFrame(Pt);let G=(O-tt)/1e3;tt=O;let Y=Math.min(.05,G);if(document.hidden||(G<.5&&!e&&Q==="ski"&&!xt&&(G>1/42?(et++,It=0):(et=Math.max(0,et-1),It++),et>45&&Wt>.6&&(Wt=Math.max(.6,Wt*.85),et=0,Nt(),Wt<.75&&y.near>60&&(y.near=60,y.cx=1e9)),It>900&&Wt<Math.min(devicePixelRatio,n?2:1.5)*.99&&(Wt*=1.1,It=0,Nt())),xt))return;let rt=performance.now();if(Pe(Y),e){let pt=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,pt)}ot=performance.now()-rt}let Ot="menu",ee=.35,oe={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function ye(O){if(O){if(Q==="dress"||$||T.air||T.down>0||Q==="ski"&&T.speed>2.5)return;Rt(!1),Ot=Q,Q==="menu"&&(Tt("menu").hidden=!0,Gt(M.lifts.find(G=>G.name.startsWith(Nn.start)))),Q="dress",Tt("hud").hidden=!0,ee=.35,_.gear(!0),$t()}else bp(),Q=Ot,Tt("menu").hidden=Ot!=="menu",Tt("hud").hidden=Ot==="menu",Ot==="menu"&&(st=null),_.gear(!T.onFoot),yt=!0,P.clear();Tt("dress").hidden=!O}let $t=fp(Tt("rowsd"),Wi,()=>Do());Tt("mine").onclick=Tt("mine2").onclick=()=>ye(!0),Tt("dok").onclick=()=>ye(!1),Tt("drand").onclick=()=>{Object.assign(Wi,dp()),Do(),$t()};function Me(O){let G=r.slope(T.x,T.z,8),Y=Math.atan2(-G[0],G[1]),rt=innerWidth<=innerHeight,pt=rt?5.4:4.1,Ht=rt?0:.95,Kt=r.y(T.x,T.z);_.firstPerson(!1),_.root.visible=!0,_.root.position.set(T.x,Kt+.03,T.z),re.set(...r.normal(T.x,T.z,.5,[0,1,0])),_.root.quaternion.setFromUnitVectors(Ne.set(0,1,0),re).multiply(ls.setFromAxisAngle(Ne,-(Y+ee))),_.update(oe,{},O),_.sync();let Lt=Math.sin(Y),Jt=-Math.cos(Y),Yt=rt?.15:.88;o.position.set(T.x+Lt*pt,Math.max(Kt+1.35+G[0]*Lt*pt+G[1]*Jt*pt*1,r.y(T.x+Lt*pt,T.z+Jt*pt)+.7),T.z+Jt*pt),o.up.set(0,1,0),o.lookAt(T.x+Jt*Ht,Kt+Yt,T.z-Lt*Ht),o.fov=36}let Ve="";function Pe(O,G=ge(),Y){if(e&&Q==="menu"){let rt=innerWidth+"x"+innerHeight;if(Ve===rt)return;Ve=rt}else Ve="";if(Q==="dress")Me(O);else if(Q==="menu")_.root.visible=!1,qt(v.uTime.value);else{_.root.visible=!0,S.update(T.x,T.z),q(O,G),Uo($?1:ct/ur,O,G),Fo(O);{let rt=window.__ski.fixed;rt&&(o.position.set(rt[0],rt[1],rt[2]),o.up.set(0,1,0),o.lookAt(rt[3],rt[4],rt[5]),o.fov=50)}Cs(O),mt(O)}Bo(O),C.update(O),Ec(O),U.update(T,Q==="menu"||!!$,Q==="menu"?0:Math.min(1,D.now[3]/17)**2*(.6+.4*D.gust)*(N?.25:1)),Y||(R(O),Q==="ski"&&mn.draw(O,o,innerWidth,innerHeight))}window.__ski={talk:mn,folk:Ii,sky:D,snowfall:I,spray:C,s:T,world:r,crowd:w,view:()=>W,tick:Pe,run:O=>{for(let G=0;G<O*60;G++)Pe(1/60,ge(),!0)},dropIn:ht,startRun:At,toPark:_t,topOf:Gt,lifts:M,renderer:i,body:_,rideLift:(O,G)=>{let Y=M.lifts.find(rt=>rt.name===O);$=ut(Y,G),Q="ski",yt=!0},toLodge:Xt,lodges:S,walker:b,skisOff:ue,skisOn:ve,dress:ye,mine:Wi,wear:()=>Do(),soft:e,setView:O=>{W=O,yt=!0},cam:o,terrain:p,trees:y,toggleMap:Rt,hide:()=>{Tt("menu").hidden=!0,Tt("hud").hidden=!1}},Tt("bar").style.width="100%",Tt("load").hidden=!0,Tt("menu").hidden=!1,Ac.has("still")?Pe(.016):requestAnimationFrame(Pt),window.__ready=!0}p1().catch(s=>{console.error(s),Tt("load").hidden=!1,Tt("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
