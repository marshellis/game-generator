(()=>{var dd=0,lu=1,pd=2;var ta=1,md=2,Ur=3,Wn=0,Ri=1,pe=2,$s=0,Fr=1,ea=2,cu=3,hu=4,gd=5;var Zs=100,xd=101,vd=102,yd=103,_d=104,Md=200,bd=201,Sd=202,wd=203,uu=204,fu=205,Td=206,Ad=207,Ed=208,Cd=209,Rd=210,Id=211,Pd=212,Ld=213,Nd=214,gl=0,xl=1,vl=2,Er=3,yl=4,_l=5,Ml=6,bl=7,du=0,Dd=1,Ud=2,qn=0,pu=1,mu=2,gu=3,xu=4,vu=5,yu=6,_u=7;var Mu=300,us=301,Ps=302,ia=303,na=304,Sl=1e3,on=1001,wl=1002,Ye=1003,jl=1004;var bu=1005;var ii=1006,Fd=1007;var Zi=1008;var ci=1009,Su=1010,wu=1011,kr=1012,Ql=1013,hn=1014,Gi=1015,un=1016,tc=1017,ec=1018,Js=1020,Tu=35902,Au=35899,Eu=1021,Cu=1022,gi=1023,Gn=1026,Xn=1027,Ks=1028,ic=1029,Yn=1030,nc=1031;var sc=1033,sa=33776,ra=33777,oa=33778,aa=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37488,dc=37489,la=37490,pc=37491,mc=37808,gc=37809,xc=37810,vc=37811,yc=37812,_c=37813,Mc=37814,bc=37815,Sc=37816,wc=37817,Tc=37818,Ac=37819,Ec=37820,Cc=37821,Rc=36492,Ic=36494,Pc=36495,Lc=36283,Nc=36284,ca=36285,Dc=36286;var Ao=2300,Tl=2301,pl=2302,jh=2303,Qh=2400,tu=2401,eu=2402;var kd=3200;var Ru=0,zd=1,fs="",Ni="srgb",Xs="srgb-linear",Eo="linear",Oe="srgb";var ml=7680;var Od=519,Bd=512,Vd=513,Gd=514,Iu=515,Hd=516,Wd=517,Pu=518,Lu=519,qd=35044,Nn=35048;var Me="300 es",vn=2e3,Co=2001;function Hm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wm.Float16Array=Float16Array);function qm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){let s=Ro("canvas");return s.style.display="block",s}var Nf={},Cr=null;function Nu(...s){let t="THREE."+s.shift();Cr?Cr("log",t,...s):console.log(t,...s)}function Yd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function fe(...s){s=Yd(s);let t="THREE."+s.shift();if(Cr)Cr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ue(...s){s=Yd(s);let t="THREE."+s.shift();if(Cr)Cr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Vn(...s){let t=s.join(" ");t in Nf||(Nf[t]=!0,fe(...s))}function $d(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zd={[gl]:gl,[vl]:Ml,[yl]:yl,[Er]:_l,[xl]:xl,[Ml]:vl,[bl]:bl,[_l]:Er},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ah=Math.PI/180,Al=180/Math.PI;function zr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pi[s&255]+Pi[s>>8&255]+Pi[s>>16&255]+Pi[s>>24&255]+"-"+Pi[t&255]+Pi[t>>8&255]+"-"+Pi[t>>16&15|64]+Pi[t>>24&255]+"-"+Pi[e&63|128]+Pi[e>>8&255]+"-"+Pi[e>>16&255]+Pi[e>>24&255]+Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]).toLowerCase()}function Ie(s,t,e){return Math.max(t,Math.min(e,s))}function Xm(s,t){return(s%t+t)%t}function Eh(s,t,e){return(1-e)*s+e*t}function Uc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Du(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ym(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function $m(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],p=r[o+0],d=r[o+1],f=r[o+2],x=r[o+3];if(u!==x||l!==p||c!==d||h!==f){let m=l*p+c*d+h*f+u*x;m<0&&(p=-p,d=-d,f=-f,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,a=Math.sin(a*v)/_,l=l*g+p*a,c=c*g+d*a,h=h*g+f*a,u=u*g+x*a}else{l=l*g+p*a,c=c*g+d*a,h=h*g+f*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*d-c*p,t[e+1]=l*f+h*p+c*u-a*d,t[e+2]=c*f+h*d+a*p-l*u,t[e+3]=h*f-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),p=l(i/2),d=l(n/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"YZX":this._x=p*h*u+c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u-p*d*f;break;case"XZY":this._x=p*h*u-c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u+p*d*f;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new H,Df=new Ce,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],f=i[8],x=n[0],m=n[3],g=n[6],v=n[1],_=n[4],b=n[7],M=n[2],S=n[5],y=n[8];return r[0]=o*x+a*v+l*M,r[3]=o*m+a*_+l*S,r[6]=o*g+a*b+l*y,r[1]=c*x+h*v+u*M,r[4]=c*m+h*_+u*S,r[7]=c*g+h*b+u*y,r[2]=p*x+d*v+f*M,r[5]=p*m+d*_+f*S,r[8]=p*g+d*b+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,f=e*u+i*p+n*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=p*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new ge,Uf=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let s={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(n.r=rs(n.r),n.g=rs(n.g),n.b=rs(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(n.r=Ar(n.r),n.g=Ar(n.g),n.b=Ar(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fs?Eo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Xs]:{primaries:t,whitePoint:i,transfer:Eo,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}}),s}var Ne=Zm();function rs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Ro("canvas")),fr.width=t.width,fr.height=t.height;let n=fr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ih(n[o].image)):r.push(Ih(n[o]))}else r=Ih(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ih(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?El.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var Km=0,Ph=new H,Bi=class s extends Hn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=on,n=on,r=ii,o=Zi,a=gi,l=ci,c=s.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=zr(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sl:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sl:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bi.DEFAULT_IMAGE=null;Bi.DEFAULT_MAPPING=Mu;Bi.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(d+1)/2,M=(g+1)/2,S=(h+p)/4,y=(u+x)/4,w=(f+m)/4;return _>b&&_>M?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=S/i,r=y/i):b>M?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=w/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=y/r,n=w/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-x)/v,this.z=(p-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Bi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Io=class extends Bi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Bi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,u,p,d,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,p,d,f,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,p,d,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,f=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+f*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=f+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,f=c*h,x=c*u;e[0]=p+x*a,e[4]=f*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-f,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,f=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=f+d*a,e[1]=d+f*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,f=a*h,x=a*u;e[0]=l*h,e[4]=f*c-d,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=d*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=f*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+f,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,d=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=d*u-f,e[2]=f*u-d,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,i){let n=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),_s.crossVectors(i,sn),_s.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),_s.crossVectors(i,sn)),_s.normalize(),za.crossVectors(sn,_s),n[0]=_s.x,n[4]=za.x,n[8]=sn.x,n[1]=_s.y,n[5]=za.y,n[9]=sn.y,n[2]=_s.z,n[6]=za.z,n[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],f=i[2],x=i[6],m=i[10],g=i[14],v=i[3],_=i[7],b=i[11],M=i[15],S=n[0],y=n[4],w=n[8],A=n[12],E=n[1],P=n[5],N=n[9],R=n[13],F=n[2],O=n[6],U=n[10],k=n[14],q=n[3],T=n[7],L=n[11],W=n[15];return r[0]=o*S+a*E+l*F+c*q,r[4]=o*y+a*P+l*O+c*T,r[8]=o*w+a*N+l*U+c*L,r[12]=o*A+a*R+l*k+c*W,r[1]=h*S+u*E+p*F+d*q,r[5]=h*y+u*P+p*O+d*T,r[9]=h*w+u*N+p*U+d*L,r[13]=h*A+u*R+p*k+d*W,r[2]=f*S+x*E+m*F+g*q,r[6]=f*y+x*P+m*O+g*T,r[10]=f*w+x*N+m*U+g*L,r[14]=f*A+x*R+m*k+g*W,r[3]=v*S+_*E+b*F+M*q,r[7]=v*y+_*P+b*O+M*T,r[11]=v*w+_*N+b*U+M*L,r[15]=v*A+_*R+b*k+M*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],f=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*p,_=a*d-c*u,b=a*p-l*u,M=o*d-c*h,S=o*p-l*h,y=o*u-a*h;return e*(x*v-m*_+g*b)-i*(f*v-m*M+g*S)+n*(f*_-x*M+g*y)-r*(f*b-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],f=t[12],x=t[13],m=t[14],g=t[15],v=e*a-i*o,_=e*l-n*o,b=e*c-r*o,M=i*l-n*a,S=i*c-r*a,y=n*c-r*l,w=h*x-u*f,A=h*m-p*f,E=h*g-d*f,P=u*m-p*x,N=u*g-d*x,R=p*g-d*m,F=v*R-_*N+b*P+M*E-S*A+y*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(a*R-l*N+c*P)*O,t[1]=(n*N-i*R-r*P)*O,t[2]=(x*y-m*S+g*M)*O,t[3]=(p*S-u*y-d*M)*O,t[4]=(l*E-o*R-c*A)*O,t[5]=(e*R-n*E+r*A)*O,t[6]=(m*b-f*y-g*_)*O,t[7]=(h*y-p*b+d*_)*O,t[8]=(o*N-a*E+c*w)*O,t[9]=(i*E-e*N-r*w)*O,t[10]=(f*S-x*b+g*v)*O,t[11]=(u*b-h*S-d*v)*O,t[12]=(a*A-o*P-l*w)*O,t[13]=(e*P-i*A+n*w)*O,t[14]=(x*_-f*M-m*v)*O,t[15]=(h*M-u*_+p*v)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,f=r*u,x=o*h,m=o*u,g=a*u,v=l*c,_=l*h,b=l*u,M=i.x,S=i.y,y=i.z;return n[0]=(1-(x+g))*M,n[1]=(d+b)*M,n[2]=(f-_)*M,n[3]=0,n[4]=(d-b)*S,n[5]=(1-(p+g))*S,n[6]=(m+v)*S,n[7]=0,n[8]=(f+_)*y,n[9]=(m-v)*y,n[10]=(1-(p+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=dr.set(n[0],n[1],n[2]).length(),a=dr.set(n[4],n[5],n[6]).length(),l=dr.set(n[8],n[9],n[10]).length();r<0&&(o=-o),wn.copy(this);let c=1/o,h=1/a,u=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),p=(e+t)/(e-t),d=(i+n)/(i-n),f,x;if(l)f=r/(o-r),x=o*r/(o-r);else if(a===vn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),p=-(e+t)/(e-t),d=-(i+n)/(i-n),f,x;if(l)f=1/(o-r),x=o/(o-r);else if(a===vn)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},dr=new H,wn=new Kt,jm=new H(0,0,0),Qm=new H(1,1,1),_s=new H,za=new H,sn=new H,kf=new Kt,zf=new Ce,oi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],p=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,Of=new H,pr=new Ce,ts=new Kt,Oa=new H,xo=new H,e0=new H,i0=new Ce,Bf=new H(1,0,0),Vf=new H(0,1,0),Gf=new H(0,0,1),Hf={type:"added"},n0={type:"removed"},mr={type:"childadded",child:null},Lh={type:"childremoved",child:null},Nh=!0,Dh=!0,Rn=class s extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new oi,i=new Ce,n=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ge}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Nh,this.matrixWorldAutoUpdate=Dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return Of.copy(t).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oa.copy(t):Oa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(xo,Oa,this.up):ts.lookAt(Oa,xo,this.up),this.quaternion.setFromRotationMatrix(ts),n&&(ts.extractRotation(n.matrixWorld),pr.setFromRotationMatrix(ts),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),mr.child=t,this.dispatchEvent(mr),mr.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dh=t}};Rn.DEFAULT_UP=new H(0,1,0);var $e=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;c.inputState.pinching&&p>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Uh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Ne.workingColorSpace){if(t=Xm(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uh(o,r,t+1/3),this.g=Uh(o,r,t),this.b=Uh(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,n),this}setStyle(t,e=Ni){function i(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ni){let i=Jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ni){return Ne.workingToColorSpace(Li.copy(this),t),Math.round(Ie(Li.r*255,0,255))*65536+Math.round(Ie(Li.g*255,0,255))*256+Math.round(Ie(Li.b*255,0,255))}getHexString(t=Ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Li.copy(this),e);let i=Li.r,n=Li.g,r=Li.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Li.copy(this),e),t.r=Li.r,t.g=Li.g,t.b=Li.b,t}getStyle(t=Ni){Ne.workingToColorSpace(Li.copy(this),t);let e=Li.r,i=Li.g,n=Li.b;return t!==Ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Vs),Tn.s===0&&(Tn.h=Vs.h),Vs.s===0&&(Vs.h=Tn.h);let i=Eh(Tn.h,Vs.h,e),n=Eh(Tn.s,Vs.s,e),r=Eh(Tn.l,Vs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new Se;Se.NAMES=Jd;var ws=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new H,es=new H,Fh=new H,is=new H,gr=new H,xr=new H,Wf=new H,kh=new H,zh=new H,Oh=new H,Bh=new Ze,Vh=new Ze,Gh=new Ze,Lo=class s{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),An.subVectors(t,e),n.cross(An);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){An.subVectors(n,e),es.subVectors(i,e),Fh.subVectors(t,e);let o=An.dot(An),a=An.dot(es),l=An.dot(Fh),c=es.dot(es),h=es.dot(Fh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-d-f,f,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Bh.setScalar(0),Vh.setScalar(0),Gh.setScalar(0),Bh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,i),Gh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(t,e,i,n){return An.subVectors(i,e),es.subVectors(t,e),An.cross(es).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),es.subVectors(this.a,this.b),An.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;gr.subVectors(n,i),xr.subVectors(r,i),kh.subVectors(t,i);let l=gr.dot(kh),c=xr.dot(kh);if(l<=0&&c<=0)return e.copy(i);zh.subVectors(t,n);let h=gr.dot(zh),u=xr.dot(zh);if(h>=0&&u<=h)return e.copy(n);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(gr,o);Oh.subVectors(t,r);let d=gr.dot(Oh),f=xr.dot(Oh);if(f>=0&&d<=f)return e.copy(r);let x=d*c-l*f;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(xr,a);let m=h*f-d*u;if(m<=0&&u-h>=0&&d-f>=0)return Wf.subVectors(r,n),a=(u-h)/(u-h+(d-f)),e.copy(n).addScaledVector(Wf,a);let g=1/(m+x+p);return o=x*g,a=p*g,e.copy(i).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vo),Va.subVectors(this.max,vo),vr.subVectors(t.a,vo),yr.subVectors(t.b,vo),_r.subVectors(t.c,vo),!Hh(r0,vr,yr,_r,Va)))return!1;Ms.subVectors(yr,vr),bs.subVectors(_r,yr),Gs.subVectors(vr,_r);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Gs.z,Gs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Gs.z,0,-Gs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Gs.y,Gs.x,0];return Hh(e,vr,yr,_r,Va)?(Ga.crossVectors(Ms,bs),e=[Ga.x,Ga.y,Ga.z],Hh(e,vr,yr,_r,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new H,new H,new H,new H,new H,new H,new H,new H],En=new H,Ba=new $i,vr=new H,yr=new H,_r=new H,Ms=new H,bs=new H,Gs=new H,vo=new H,Va=new H,Ga=new H,Hs=new H,r0=[1,0,0,0,1,0,0,0,1];function Hh(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Hs.fromArray(s,r);let a=n.x*Math.abs(Hs.x)+n.y*Math.abs(Hs.y)+n.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mi=new H,Ha=new Pt,o0=0,ei=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qd,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=t!==void 0?Du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.applyMatrix3(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.applyMatrix4(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.applyNormalMatrix(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mi.fromBufferAttribute(this,e),mi.transformDirection(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ym(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$m(t,this.array)}};var No=class extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Do=class extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}},a0=new $i,yo=new H,Wh=new H,an=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):a0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(yo,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(Wh)),this.expandByPoint(yo.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},l0=0,xn=new Kt,qh=new Rn,Mr=new H,rn=new $i,_o=new $i,On=new H,Wa=new H,qa=new H,Pe=class s extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hm(t)?Do:No)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,rn.min),qa.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Wa.addVectors(rn.min,_o.min),qa.addVectors(rn.max,_o.max),rn.expandByPoint(Wa),rn.expandByPoint(qa)):(rn.expandByPoint(_o.min),rn.expandByPoint(_o.max))}rn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),On.add(Mr)),n=Math.max(n,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new H,l[A]=new H;let h=new H,u=new H,p=new H,d=new Pt,f=new Pt,x=new Pt,m=new H,g=new H;function v(A,E,P){c[A]=c[E]=c[P]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),p.fromBufferAttribute(i,P),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,E),x.fromBufferAttribute(r,P),u.sub(h),p.sub(h),f.sub(d),x.sub(d);let N=1/(f.x*x.y-x.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(p,-f.y).multiplyScalar(N),g.copy(p).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(N),a[A].add(m),a[E].add(m),a[P].add(m),l[A].add(g),l[E].add(g),l[P].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,E=_.length;A<E;++A){let P=_[A],N=P.start,R=P.count;for(let F=N,O=Math.min(t.count,N+R);F<O;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new H,M=new H,S=new H,y=new H;function w(A){S.fromBufferAttribute(n,A),y.copy(S);let E=a[A];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),M.crossVectors(y,E);let N=M.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,N)}for(let A=0,E=i.count;A<E;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let n=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let p=0,d=t.count;p<d;p+=3){let f=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,f=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)p[f++]=c[d++]}return new ei(p,h,u)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new H,c0=new H,h0=new ge,Cn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Xh.subVectors(i,e).cross(c0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Xh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||h0.getNormalMatrix(t),n=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},u0=0,Ts=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Fr,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=fu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new H,Yh=new H,Xa=new H,Ya=new H,Uo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Yh.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=Ya.dot(this.direction),l=-Ya.dot(Xa),c=Ya.lengthSq(),h=Math.abs(1-o*o),u,p,d,f;if(h>0)if(u=o*l-a,p=o*a-l,f=r*h,u>=0)if(p>=-f)if(p<=f){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=f?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Yh).addScaledVector(Xa,p),d}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),n=ss.dot(ss)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,n=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,n=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,d=t.z-o.z,f=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,v=i.y-o.y,_=i.z-o.z,b=Math.abs(l),M=Math.abs(c),S=Math.abs(h),y,w,A,E,P,N,R,F,O,U,k,q;if(b>=M&&b>=S?(A=l,N=u,O=f,q=g,l>=0?(y=c,w=h,E=p,P=d,R=x,F=m,U=v,k=_):(y=h,w=c,E=d,P=p,R=m,F=x,U=_,k=v)):M>=S?(A=c,N=p,O=x,q=v,c>=0?(y=h,w=l,E=d,P=u,R=m,F=f,U=_,k=g):(y=l,w=h,E=u,P=d,R=f,F=m,U=g,k=_)):(A=h,N=d,O=m,q=_,h>=0?(y=l,w=c,E=u,P=p,R=f,F=x,U=g,k=v):(y=c,w=l,E=p,P=u,R=x,F=f,U=v,k=g)),A===0)return null;let T=y/A,L=w/A,W=1/A,$=E-T*N,et=P-L*N,V=R-T*O,K=F-L*O,st=U-T*q,J=k-L*q,ht=st*K-J*V,mt=$*J-et*st,Et=V*et-K*$;if(n){if(ht<0||mt<0||Et<0)return null}else if((ht<0||mt<0||Et<0)&&(ht>0||mt>0||Et>0))return null;let wt=ht+mt+Et;if(wt===0)return null;let bt=W*(ht*N+mt*O+Et*q);return(wt>0?bt<0:bt>0)?null:this.at(bt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Il=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new Kt,Ws=new Uo,$a=new an,Xf=new H,Za=new H,Ja=new H,Ka=new H,Yf=new H,$f=new H,Zf=new H,ja=new Pt,Qa=new Pt,tl=new Pt,$h=new Ze,el=new Ze,Jf=new H,il=new H,le=class extends Rn{constructor(t=new Pe,e=new Il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){el.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&($h.fromBufferAttribute(o[c],e),a?el.addScaledVector($h,u):el.addScaledVector($h.sub(i),u))}i.add(el)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!($a.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere($a,Xf)===null||Ws.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(qf),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let m=p[f],g=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,M=_;b<M;b+=3){let S=a.getX(b),y=a.getX(b+1),w=a.getX(b+2);n=nl(this,g,t,i,c,h,u,S,y,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=f,g=x;m<g;m+=3){let v=a.getX(m),_=a.getX(m+1),b=a.getX(m+2);n=nl(this,o,t,i,c,h,u,v,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let m=p[f],g=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,M=_;b<M;b+=3){let S=b,y=b+1,w=b+2;n=nl(this,g,t,i,c,h,u,S,y,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=f,g=x;m<g;m+=3){let v=m,_=m+1,b=m+2;n=nl(this,o,t,i,c,h,u,v,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function f0(s,t,e,i,n,r,o,a){let l;if(t.side===Ri?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Wn,a),l===null)return null;il.copy(a),il.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:s}}function nl(s,t,e,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,Za),s.getVertexAttribute("position",l,Ja),s.getVertexAttribute("position",c,Ka);let h=f0(s,t,e,i,Za,Ja,Ka,Jf);if(h){let u=new H;Lo.getBarycoord(Jf,Za,Ja,Ka,u),n&&(s.getVertexAttribute("uv",a,ja),s.getVertexAttribute("uv",l,Qa),s.getVertexAttribute("uv",c,tl),h.uv=new Pt().addScaledVector(ja,u.x).addScaledVector(Qa,u.y).addScaledVector(tl,u.z)),r&&(s.getVertexAttribute("uv1",a,ja),s.getVertexAttribute("uv1",l,Qa),s.getVertexAttribute("uv1",c,tl),h.uv1=new Pt().addScaledVector(ja,u.x).addScaledVector(Qa,u.y).addScaledVector(tl,u.z)),o&&(s.getVertexAttribute("normal",a,Yf),s.getVertexAttribute("normal",l,$f),s.getVertexAttribute("normal",c,Zf),h.normal=new H().addScaledVector(Yf,u.x).addScaledVector($f,u.y).addScaledVector(Zf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new H,materialIndex:0};Lo.getNormal(Za,Ja,Ka,p.normal),h.face=p,h.barycoord=u}return h}var os=class extends Bi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ye,h=Ye,u,p){super(null,o,a,l,c,h,n,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends ei{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Kt,Kf=new Kt,sl=[],jf=new $i,d0=new Kt,Mo=new le,bo=new an,yn=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,d0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),jf.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),bo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,br),Kf.multiplyMatrices(i,br),Mo.matrixWorld=Kf,Mo.raycast(t,sl);for(let o=0,a=sl.length;o<a;o++){let l=sl[o];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(n*this.count),n,this.count,Ks,Gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new an,p0=new Pt(.5,.5),rl=new H,as=class{constructor(t=new Cn,e=new Cn,i=new Cn,n=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vn,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],f=r[8],x=r[9],m=r[10],g=r[11],v=r[12],_=r[13],b=r[14],M=r[15];if(n[0].setComponents(c-o,d-h,g-f,M-v).normalize(),n[1].setComponents(c+o,d+h,g+f,M+v).normalize(),n[2].setComponents(c+a,d+u,g+x,M+_).normalize(),n[3].setComponents(c-a,d-u,g-x,M-_).normalize(),i)n[4].setComponents(l,p,m,b).normalize(),n[5].setComponents(c-l,d-p,g-m,M-b).normalize();else if(n[4].setComponents(c-l,d-p,g-m,M-b).normalize(),e===vn)n[5].setComponents(c+l,d+p,g+m,M+b).normalize();else if(e===Co)n[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=p0.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(rl.x=n.normal.x>0?t.max.x:t.min.x,rl.y=n.normal.y>0?t.max.y:t.min.y,rl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Kt,Pl=class s{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new as),i[n].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new as),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ll=class extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},td=new Kt,iu=new Uo,ol=new an,al=new H,Fo=class extends Rn{constructor(t=new Pe,e=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(n),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;td.copy(n).invert(),iu.copy(t.ray).applyMatrix4(td);let a=r/n.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let f=p,x=d;f<x;f++){let m=c.getX(f);al.fromBufferAttribute(u,m),ed(al,m,l,n,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let f=p,x=d;f<x;f++)al.fromBufferAttribute(u,f),ed(al,f,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ed(s,t,e,i,n,r,o){let a=iu.distanceSqToPoint(s);if(a<e){let l=new H;iu.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends Bi{constructor(t=[],e=us,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends Bi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Bi{constructor(t,e,i=hn,n,r,o,a=Ye,l=Ye,c,h=Gn,u=1){if(h!==Gn&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends In{constructor(t,e=hn,i=us,n,r,o=Ye,a=Ye,l,c=Gn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},As=class s extends Pe{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,n,o,2),f("x","z","y",1,-1,t,i,-e,n,o,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function f(x,m,g,v,_,b,M,S,y,w,A){let E=b/y,P=M/w,N=b/2,R=M/2,F=S/2,O=y+1,U=w+1,k=0,q=0,T=new H;for(let L=0;L<U;L++){let W=L*P-R;for(let $=0;$<O;$++){let et=$*E-N;T[x]=et*v,T[m]=W*_,T[g]=F,c.push(T.x,T.y,T.z),T[x]=0,T[m]=0,T[g]=S>0?1:-1,h.push(T.x,T.y,T.z),u.push($/y),u.push(1-L/w),k+=1}}for(let L=0;L<w;L++)for(let W=0;W<y;W++){let $=p+W+O*L,et=p+W+O*(L+1),V=p+(W+1)+O*(L+1),K=p+(W+1)+O*L;l.push($,et,K),l.push(et,V,K),q+=6}a.addGroup(d,q,A),d+=q,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cs=class s extends Pe{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],p=[],d=[],f=0,x=[],m=i/2,g=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(d,2));function v(){let b=new H,M=new H,S=0,y=(e-t)/i;for(let w=0;w<=r;w++){let A=[],E=w/r,P=E*(e-t)+t;for(let N=0;N<=n;N++){let R=N/n,F=R*l+a,O=Math.sin(F),U=Math.cos(F);M.x=P*O,M.y=-E*i+m,M.z=P*U,u.push(M.x,M.y,M.z),b.set(O,y,U).normalize(),p.push(b.x,b.y,b.z),d.push(R,1-E),A.push(f++)}x.push(A)}for(let w=0;w<n;w++)for(let A=0;A<r;A++){let E=x[A][w],P=x[A+1][w],N=x[A+1][w+1],R=x[A][w+1];(t>0||A!==0)&&(h.push(E,P,R),S+=3),(e>0||A!==r-1)&&(h.push(P,N,R),S+=3)}c.addGroup(g,S,0),g+=S}function _(b){let M=f,S=new Pt,y=new H,w=0,A=b===!0?t:e,E=b===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*E,0),p.push(0,E,0),d.push(.5,.5),f++;let P=f;for(let N=0;N<=n;N++){let F=N/n*l+a,O=Math.cos(F),U=Math.sin(F);y.x=A*U,y.y=m*E,y.z=A*O,u.push(y.x,y.y,y.z),p.push(0,E,0),S.x=O*.5+.5,S.y=U*.5*E+.5,d.push(S.x,S.y),f++}for(let N=0;N<n;N++){let R=M+N,F=P+N;b===!0?h.push(F,F+1,R):h.push(F+1,F,R),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],p=i[n+1]-h,d=(o-h)/p;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new H,n=[],r=[],o=[],a=new H,l=new Kt;for(let d=0;d<=t;d++){let f=d/t;n[d]=this.getTangentAt(f,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ie(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,f))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],d*f)),o[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends ln{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Pr{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,n(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var id=new H,nd=new H,Zh=new Uu,Jh=new Uu,Kh=new Uu,Lr=class extends ln{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new H){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(nd.subVectors(n[0],n[1]).add(n[0]),c=nd);let u=n[a%r],p=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(id.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Zh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,f,x,m),Jh.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,f,x,m),Kh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Jh.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Zh.calc(l),Jh.calc(l),Kh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new H().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sd(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function m0(s,t){let e=1-s;return e*e*t}function g0(s,t){return 2*(1-s)*s*t}function x0(s,t){return s*s*t}function wo(s,t,e,i){return m0(s,t)+g0(s,e)+x0(s,i)}function v0(s,t){let e=1-s;return e*e*e*t}function y0(s,t){let e=1-s;return 3*e*e*s*t}function _0(s,t){return 3*(1-s)*s*s*t}function M0(s,t){return s*s*s*t}function To(s,t,e,i,n){return v0(s,t)+y0(s,e)+_0(s,i)+M0(s,n)}var Bo=class extends ln{constructor(t=new Pt,e=new Pt,i=new Pt,n=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Pt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(t,n.x,r.x,o.x,a.x),To(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends ln{constructor(t=new H,e=new H,i=new H,n=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new H){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(To(t,n.x,r.x,o.x,a.x),To(t,n.y,r.y,o.y,a.y),To(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends ln{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends ln{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends ln{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,n.x,r.x,o.x),wo(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ln{constructor(t=new H,e=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new H){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,n.x,r.x,o.x),wo(t,n.y,r.y,o.y),wo(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(sd(a,l.x,c.x,h.x,u.x),sd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Pt().fromArray(n))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Lr,CubicBezierCurve:Bo,CubicBezierCurve3:Dl,EllipseCurve:Pr,LineCurve:Vo,LineCurve3:Ul,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Ho,SplineCurve:Wo}),kl=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Fl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},qo=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Vo(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Go(this.currentPoint.clone(),new Pt(t,e),new Pt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Bo(this.currentPoint.clone(),new Pt(t,e),new Pt(i,n),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Wo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new Pr(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vi=class extends qo{constructor(t){super(t),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new qo().fromJSON(n))}return this}};function b0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Kd(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=E0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let p=e;p<n;p+=e){let d=s[p],f=s[p+1];d<a&&(a=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Xo(r,o,e,a,l,c,0),o}function Kd(s,t,e,i,n){let r;if(n===z0(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=rd(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=rd(o/i|0,s[o],s[o+1],r);return r&&Nr(r,r.next)&&($o(r),r=r.next),r}function Ys(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Nr(e,e.next)||ri(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xo(s,t,e,i,n,r,o){if(!s)return;!o&&r&&L0(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?w0(s,i,n,r):S0(s)){t.push(l.i,s.i,c.i),$o(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=T0(Ys(s),t),Xo(s,t,e,i,n,r,2)):o===2&&A0(s,t,e,i,n,r):Xo(Ys(s),t,e,i,n,r,1);break}}}function S0(s){let t=s.prev,e=s,i=s.next;if(ri(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),p=Math.max(n,r,o),d=Math.max(a,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&So(n,a,r,l,o,c,f.x,f.y)&&ri(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function w0(s,t,e,i){let n=s.prev,r=s,o=s.next;if(ri(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,p=o.y,d=Math.min(a,l,c),f=Math.min(h,u,p),x=Math.max(a,l,c),m=Math.max(h,u,p),g=nu(d,f,t,e,i),v=nu(x,m,t,e,i),_=s.prevZ,b=s.nextZ;for(;_&&_.z>=g&&b&&b.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=f&&_.y<=m&&_!==n&&_!==o&&So(a,h,l,u,c,p,_.x,_.y)&&ri(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=x&&b.y>=f&&b.y<=m&&b!==n&&b!==o&&So(a,h,l,u,c,p,b.x,b.y)&&ri(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=f&&_.y<=m&&_!==n&&_!==o&&So(a,h,l,u,c,p,_.x,_.y)&&ri(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=f&&b.y<=m&&b!==n&&b!==o&&So(a,h,l,u,c,p,b.x,b.y)&&ri(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function T0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Nr(i,n)&&Qd(i,e,e.next,n)&&Yo(i,n)&&Yo(n,i)&&(t.push(i.i,e.i,n.i),$o(e),$o(e.next),e=s=n),e=e.next}while(e!==s);return Ys(e)}function A0(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U0(o,a)){let l=tp(o,a);o=Ys(o,o.next),l=Ys(l,l.next),Xo(o,t,e,i,n,r,0),Xo(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function E0(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=Kd(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(D0(c))}n.sort(C0);for(let r=0;r<n.length;r++)e=R0(n[r],e);return e}function C0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function R0(s,t){let e=I0(s,t);if(!e)return t;let i=tp(e,s);return Ys(i,i.next),Ys(e,e.next)}function I0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Nr(s,e))return e;do{if(Nr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&jd(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Yo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&P0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function P0(s,t){return ri(s.prev,s,t.prev)<0&&ri(t.next,s,s.next)<0}function L0(s,t,e,i){let n=s;do n.z===0&&(n.z=nu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,N0(n)}function N0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function nu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function D0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function jd(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function So(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&jd(s,t,e,i,n,r,o,a)}function U0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!F0(s,t)&&(Yo(s,t)&&Yo(t,s)&&k0(s,t)&&(ri(s.prev,s,t.prev)||ri(s,t.prev,t))||Nr(s,t)&&ri(s.prev,s,s.next)>0&&ri(t.prev,t,t.next)>0)}function ri(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Nr(s,t){return s.x===t.x&&s.y===t.y}function Qd(s,t,e,i){let n=cl(ri(s,t,e)),r=cl(ri(s,t,i)),o=cl(ri(e,i,s)),a=cl(ri(e,i,t));return!!(n!==r&&o!==a||n===0&&ll(s,e,t)||r===0&&ll(s,i,t)||o===0&&ll(e,s,i)||a===0&&ll(e,t,i))}function ll(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function cl(s){return s>0?1:s<0?-1:0}function F0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Qd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Yo(s,t){return ri(s.prev,s,s.next)<0?ri(s,t,s.next)>=0&&ri(s,s.prev,t)>=0:ri(s,t,s.prev)<0||ri(s,s.next,t)<0}function k0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function tp(s,t){let e=su(s.i,s.x,s.y),i=su(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function rd(s,t,e,i){let n=su(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function $o(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function su(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var ru=class{static triangulate(t,e,i=2){return b0(t,e,i)}},Yi=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];od(t),ad(i,t);let o=t.length;e.forEach(od);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,ad(i,e[l]);let a=ru.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function od(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ad(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var hs=class s extends Pe{constructor(t=new Vi([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(n,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:O0,_,b=!1,M,S,y,w;if(g){_=g.getSpacedPoints(h),b=!0,p=!1;let at=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,at),S=new H,y=new H,w=new H}p||(m=0,d=0,f=0,x=0);let A=a.extractPoints(c),E=A.shape,P=A.holes;!Yi.isClockWise(E)&&(E=E.reverse());for(let at=0,xt=P.length;at<xt;at++){let gt=P[at];Yi.isClockWise(gt)&&(P[at]=gt.reverse())}function R(at){let gt=10000000000000001e-36,nt=at[0];for(let ct=1;ct<=at.length;ct++){let Vt=ct%at.length,Rt=at[Vt],Xt=Rt.x-nt.x,oe=Rt.y-nt.y,xe=Xt*Xt+oe*oe,X=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(nt.x),Math.abs(nt.y)),Ke=gt*X*X;if(xe<=Ke){at.splice(Vt,1),ct--;continue}nt=Rt}}R(E),P.forEach(R);let F=P.length,O=E;for(let at=0;at<F;at++){let xt=P[at];E=E.concat(xt)}function U(at,xt,gt){return xt||ue("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(xt,gt)}let k=E.length;function q(at,xt,gt){let nt,ct,Vt,Rt=at.x-xt.x,Xt=at.y-xt.y,oe=gt.x-at.x,xe=gt.y-at.y,X=Rt*Rt+Xt*Xt,Ke=Rt*xe-Xt*oe;if(Math.abs(Ke)>Number.EPSILON){let ye=Math.sqrt(X),Ue=Math.sqrt(oe*oe+xe*xe),It=xt.x-Xt/ye,Ge=xt.y+Rt/ye,jt=gt.x-xe/Ue,Yt=gt.y+oe/Ue,z=((jt-It)*xe-(Yt-Ge)*oe)/(Rt*xe-Xt*oe);nt=It+Rt*z-at.x,ct=Ge+Xt*z-at.y;let C=nt*nt+ct*ct;if(C<=2)return new Pt(nt,ct);Vt=Math.sqrt(C/2)}else{let ye=!1;Rt>Number.EPSILON?oe>Number.EPSILON&&(ye=!0):Rt<-Number.EPSILON?oe<-Number.EPSILON&&(ye=!0):Math.sign(Xt)===Math.sign(xe)&&(ye=!0),ye?(nt=-Xt,ct=Rt,Vt=Math.sqrt(X)):(nt=Rt,ct=Xt,Vt=Math.sqrt(X/2))}return new Pt(nt/Vt,ct/Vt)}let T=[];for(let at=0,xt=O.length,gt=xt-1,nt=at+1;at<xt;at++,gt++,nt++)gt===xt&&(gt=0),nt===xt&&(nt=0),T[at]=q(O[at],O[gt],O[nt]);let L=[],W,$=T.concat();for(let at=0,xt=F;at<xt;at++){let gt=P[at];W=[];for(let nt=0,ct=gt.length,Vt=ct-1,Rt=nt+1;nt<ct;nt++,Vt++,Rt++)Vt===ct&&(Vt=0),Rt===ct&&(Rt=0),W[nt]=q(gt[nt],gt[Vt],gt[Rt]);L.push(W),$=$.concat(W)}let et;if(m===0)et=Yi.triangulateShape(O,P);else{let at=[],xt=[];for(let gt=0;gt<m;gt++){let nt=gt/m,ct=d*Math.cos(nt*Math.PI/2),Vt=f*Math.sin(nt*Math.PI/2)+x;for(let Rt=0,Xt=O.length;Rt<Xt;Rt++){let oe=U(O[Rt],T[Rt],Vt);mt(oe.x,oe.y,-ct),nt===0&&at.push(oe)}for(let Rt=0,Xt=F;Rt<Xt;Rt++){let oe=P[Rt];W=L[Rt];let xe=[];for(let X=0,Ke=oe.length;X<Ke;X++){let ye=U(oe[X],W[X],Vt);mt(ye.x,ye.y,-ct),nt===0&&xe.push(ye)}nt===0&&xt.push(xe)}}et=Yi.triangulateShape(at,xt)}let V=et.length,K=f+x;for(let at=0;at<k;at++){let xt=p?U(E[at],$[at],K):E[at];b?(y.copy(M.normals[0]).multiplyScalar(xt.x),S.copy(M.binormals[0]).multiplyScalar(xt.y),w.copy(_[0]).add(y).add(S),mt(w.x,w.y,w.z)):mt(xt.x,xt.y,0)}for(let at=1;at<=h;at++)for(let xt=0;xt<k;xt++){let gt=p?U(E[xt],$[xt],K):E[xt];b?(y.copy(M.normals[at]).multiplyScalar(gt.x),S.copy(M.binormals[at]).multiplyScalar(gt.y),w.copy(_[at]).add(y).add(S),mt(w.x,w.y,w.z)):mt(gt.x,gt.y,u/h*at)}for(let at=m-1;at>=0;at--){let xt=at/m,gt=d*Math.cos(xt*Math.PI/2),nt=f*Math.sin(xt*Math.PI/2)+x;for(let ct=0,Vt=O.length;ct<Vt;ct++){let Rt=U(O[ct],T[ct],nt);mt(Rt.x,Rt.y,u+gt)}for(let ct=0,Vt=P.length;ct<Vt;ct++){let Rt=P[ct];W=L[ct];for(let Xt=0,oe=Rt.length;Xt<oe;Xt++){let xe=U(Rt[Xt],W[Xt],nt);b?mt(xe.x,xe.y+_[h-1].y,_[h-1].x+gt):mt(xe.x,xe.y,u+gt)}}}st(),J();function st(){let at=n.length/3;if(p){let xt=0,gt=k*xt;for(let nt=0;nt<V;nt++){let ct=et[nt];Et(ct[2]+gt,ct[1]+gt,ct[0]+gt)}xt=h+m*2,gt=k*xt;for(let nt=0;nt<V;nt++){let ct=et[nt];Et(ct[0]+gt,ct[1]+gt,ct[2]+gt)}}else{for(let xt=0;xt<V;xt++){let gt=et[xt];Et(gt[2],gt[1],gt[0])}for(let xt=0;xt<V;xt++){let gt=et[xt];Et(gt[0]+k*h,gt[1]+k*h,gt[2]+k*h)}}i.addGroup(at,n.length/3-at,0)}function J(){let at=n.length/3,xt=0;ht(O,xt),xt+=O.length;for(let gt=0,nt=P.length;gt<nt;gt++){let ct=P[gt];ht(ct,xt),xt+=ct.length}i.addGroup(at,n.length/3-at,1)}function ht(at,xt){let gt=at.length;for(;--gt>=0;){let nt=gt,ct=gt-1;ct<0&&(ct=at.length-1);for(let Vt=0,Rt=h+m*2;Vt<Rt;Vt++){let Xt=k*Vt,oe=k*(Vt+1),xe=xt+nt+Xt,X=xt+ct+Xt,Ke=xt+ct+oe,ye=xt+nt+oe;wt(xe,X,Ke,ye)}}}function mt(at,xt,gt){l.push(at),l.push(xt),l.push(gt)}function Et(at,xt,gt){bt(at),bt(xt),bt(gt);let nt=n.length/3,ct=v.generateTopUV(i,n,nt-3,nt-2,nt-1);Ht(ct[0]),Ht(ct[1]),Ht(ct[2])}function wt(at,xt,gt,nt){bt(at),bt(xt),bt(nt),bt(xt),bt(gt),bt(nt);let ct=n.length/3,Vt=v.generateSideWallUV(i,n,ct-6,ct-3,ct-2,ct-1);Ht(Vt[0]),Ht(Vt[1]),Ht(Vt[3]),Ht(Vt[1]),Ht(Vt[2]),Ht(Vt[3])}function bt(at){n.push(l[at*3+0]),n.push(l[at*3+1]),n.push(l[at*3+2])}function Ht(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return B0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Fl[n.type]().fromJSON(n)),new s(i,t.options)}},O0={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[n*3],d=t[n*3+1],f=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-u),new Pt(p,1-f),new Pt(x,1-g)]:[new Pt(a,1-l),new Pt(h,1-u),new Pt(d,1-f),new Pt(m,1-g)]}};function B0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pn=class s extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,p=e/l,d=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*p-o;for(let _=0;_<c;_++){let b=_*u-r;f.push(b,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let _=v+c*g,b=v+c*(g+1),M=v+1+c*(g+1),S=v+1+c*g;d.push(_,b,S),d.push(b,M,S)}this.setIndex(d),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var _n=class s extends Pe{constructor(t=new Vi([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new te(n,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(h){let u=n.length/3,p=h.extractPoints(e),d=p.shape,f=p.holes;Yi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let v=f[m];Yi.isClockWise(v)===!0&&(f[m]=v.reverse())}let x=Yi.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let v=f[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];n.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],_=v[0]+u,b=v[1]+u,M=v[2]+u;i.push(_,b,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return V0(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let o=e[t.shapes[n]];i.push(o)}return new s(i,t.curveSegments)}};function V0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var Zo=class s extends Pe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,p=new H,d=[],f=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],_=g/i,b=o+_*a,M=t*Math.cos(b),S=Math.sqrt(t*t-M*M),y=0;g===0&&o===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let A=w/e,E=n+A*r;u.x=-S*Math.cos(E),u.y=M,u.z=S*Math.sin(E),f.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(A+y,1-_),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let _=h[g][v+1],b=h[g][v],M=h[g+1][v],S=h[g+1][v+1];(g!==0||o>0)&&d.push(_,b,S),(g!==i-1||l<Math.PI)&&d.push(b,M,S)}this.setIndex(d),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jo=class s extends Pe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],p=new H,d=new H,f=new H;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=n;g++){let v=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),f.subVectors(d,p).normalize(),h.push(f.x,f.y,f.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,_=(n+1)*(x-1)+m,b=(n+1)*x+m;l.push(g,v,b),l.push(v,_,b)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ko=class s extends Pe{constructor(t=new Ho(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Pt,h=new H,u=[],p=[],d=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),g()}function m(_){h=t.getPointAt(_/e,h);let b=o.normals[_],M=o.binormals[_];for(let S=0;S<=n;S++){let y=S/n*Math.PI*2,w=Math.sin(y),A=-Math.cos(y);l.x=A*b.x+w*M.x,l.y=A*b.y+w*M.y,l.z=A*b.z+w*M.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let b=1;b<=n;b++){let M=(n+1)*(_-1)+(b-1),S=(n+1)*_+(b-1),y=(n+1)*_+b,w=(n+1)*(_-1)+b;f.push(M,S,w),f.push(S,y,w)}}function v(){for(let _=0;_<=e;_++)for(let b=0;b<=n;b++)c.x=_/e,c.y=b/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function js(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ld(n))n.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ld(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Di(s){let t={};for(let e=0;e<s.length;e++){let i=js(s[e]);for(let n in i)t[n]=i[n]}return t}function ld(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function G0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var ep={clone:js,merge:Di},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(n.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new H().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ge().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zl=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ol=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Es=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends Es{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-i;break;case eu:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,l=2*i-e;break;case eu:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-e)/(n-e),x=f*f,m=x*f,g=-p*m+2*p*x-p*f,v=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*f+1,_=(-1-d)*m+(1.5+d)*x+.5*f,b=d*m-d*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+v*o[c+M]+_*o[l+M]+b*o[u+M];return r}},Gl=class extends Es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Hl=class extends Es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends Es{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),x=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*f;return r}let p=a*2,d=t-1;for(let f=0;f!==a;++f){let x=o[c+f],m=o[l+f],g=d*p+f*2,v=u[g],_=u[g+1],b=t*p+f*2,M=h[b],S=h[b+1],y=X0(i,e,v,M,n);r[f]=ip(y,x,_,S,m)}return r}};function ip(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function q0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function X0(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=ip(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=q0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var cn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),hl(t.settings)&&(i.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return fe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;hl(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;hl(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&qm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,p=u-i,d=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[p+f]||x!==e[d+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,hl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function hd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Tl;var Cs=class extends cn{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ao;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}};ql.prototype.ValueTypeName="color";var Xl=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}};Xl.prototype.ValueTypeName="number";var Yl=class extends Es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ce.slerpFlat(r,0,o,c-a,o,c,l);return r}},jo=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends cn{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ao;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends cn{constructor(t,e,i,n){super(t,e,i,n)}};$l.prototype.ValueTypeName="vector";var Zl=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],f=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Zl,Jl=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=new H,fl=new Ce,Bn=new H,Qo=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,fl,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ul,fl,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,Bn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ss=new H,ud=new Pt,fd=new Pt,Oi=class extends Qo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(Ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,ud,fd),e.subVectors(fd,ud)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ah*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends Qo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ln=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var wr=-90,Tr=1,Dr=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Oi(wr,Tr,t,e);n.layers=this.layers,this.add(n);let r=new Oi(wr,Tr,t,e);r.layers=this.layers,this.add(r);let o=new Oi(wr,Tr,t,e);o.layers=this.layers,this.add(o);let a=new Oi(wr,Tr,t,e);a.layers=this.layers,this.add(a);let l=new Oi(wr,Tr,t,e);l.layers=this.layers,this.add(l);let c=new Oi(wr,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Kl=class extends Oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",Y0=new RegExp("["+ku+"]","g"),zu="[^"+ku+"]",$0="[^"+ku.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",zu),J0=/(WCOD+)?/.source.replace("WCOD",$0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Q0=new RegExp("^"+Z0+J0+K0+j0+"$"),tg=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],ou=class{constructor(t,e,i){let n=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(t){let e=Q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);tg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(i)||dl.includes(e.objectIndex)||dl.includes(n)||dl.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=ou;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var au=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Ou(s,t,e,i){let n=eg(i);switch(e){case Eu:return s*t;case Ks:return s*t/n.components*n.byteLength;case ic:return s*t/n.components*n.byteLength;case Yn:return s*t*2/n.components*n.byteLength;case nc:return s*t*2/n.components*n.byteLength;case Cu:return s*t*3/n.components*n.byteLength;case gi:return s*t*4/n.components*n.byteLength;case sc:return s*t*4/n.components*n.byteLength;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(s,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(s,8)*Math.max(t,8)/2;case cc:case hc:case fc:case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uc:case la:case pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Ic:case Pc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lc:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ca:case Dc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(s){switch(s){case ci:case Su:return{byteLength:1,components:1};case kr:case wu:case un:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case hn:case Ql:case Gi:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tp(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ng(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,u);else{p.sort(n);let d=0;for(let f=1;f<p.length;f++){let x=p[d],m=p[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,p[d]=m)}p.length=d+1;for(let f=0,x=p.length;f<x;f++){let m=p[f];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ANISOTROPY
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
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
#endif`,ex=`uniform sampler2D dfgLUT;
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
}`,ix=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform float backgroundBlurriness;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,h1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,C1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,I1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,L1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:fg,batching_vertex:dg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:vg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:bg,color_fragment:Sg,color_pars_fragment:wg,color_pars_vertex:Tg,color_vertex:Ag,common:Eg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Rg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Ng,colorspace_pars_fragment:Dg,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:kg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Zg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:Vg,fog_fragment:Gg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:qg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:Yg,lights_pars_begin:$g,lights_toon_fragment:Jg,lights_toon_pars_fragment:Kg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:ix,lights_fragment_maps:nx,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:fx,map_particle_pars_fragment:dx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:vx,morphtarget_pars_vertex:yx,morphtarget_vertex:_x,normal_fragment_begin:Mx,normal_fragment_maps:bx,normal_pars_fragment:Sx,normal_pars_vertex:wx,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Ix,opaque_fragment:Px,packing:Lx,premultiplied_alpha_fragment:Nx,project_vertex:Dx,dithering_fragment:Ux,dithering_pars_fragment:Fx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Bx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Hx,skinning_pars_vertex:Wx,skinning_vertex:qx,skinnormal_vertex:Xx,specularmap_fragment:Yx,specularmap_pars_fragment:$x,tonemapping_fragment:Zx,tonemapping_pars_fragment:Jx,transmission_fragment:Kx,transmission_pars_fragment:jx,uv_pars_fragment:Qx,uv_pars_vertex:t1,uv_vertex:e1,worldpos_vertex:i1,background_vert:n1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:l1,depth_vert:c1,depth_frag:h1,distance_vert:u1,distance_frag:f1,equirect_vert:d1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:x1,meshbasic_frag:v1,meshlambert_vert:y1,meshlambert_frag:_1,meshmatcap_vert:M1,meshmatcap_frag:b1,meshnormal_vert:S1,meshnormal_frag:w1,meshphong_vert:T1,meshphong_frag:A1,meshphysical_vert:E1,meshphysical_frag:C1,meshtoon_vert:R1,meshtoon_frag:I1,points_vert:P1,points_frag:L1,shadow_vert:N1,shadow_frag:D1,sprite_vert:U1,sprite_frag:F1},fa=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ko(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new As(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ri,blending:$s});r.uniforms.tEquirect.value=e;let o=new le(n,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=ii),new Dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},zc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new le(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===us||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(s,t,e){return new fa(s,{minFilter:Zi,generateMipmaps:t,type:un,colorSpace:Xs,depthBuffer:e})}function Br(s,t,e){return new de({name:s,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Ri,blending:$s,depthTest:!1,depthWrite:!1})}function sp(s){return Br(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(s){return Br(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var k1=256,op=256,z1=512,Gu=class{constructor(t){this._cubeMapGenerator=new zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Uc(6/r),16),k1),a=Math.min(2*o,op),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Oc(o,!1,!1),i.texture.minFilter=ii);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=O1());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===us||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uc(n),op),z1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function O1(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Zn={basic:{uniforms:Di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Di([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Di([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Di([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Di([qt.points,qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Di([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Di([qt.common,qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Di([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Di([qt.sprite,qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Di([qt.common,qt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Di([qt.lights,qt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Zn.physical={uniforms:Di([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Fc={r:0,b:0,g:0},B1=new Kt,Ap=new ge;Ap.set(-1,0,0,0,1,0,0,0,1);function V1(s,t,e,i,n,r){let o=new Se(0),a=n===!0?0:1,l,c,h=null,u=0,p=null,d=new WeakMap,f=null;function x(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let y=S.mapping;(y===us||y===Ps||y===ia||y===na)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(M):S=t.get(S)}return S}function m(M){let S=M.background,y=d.get(M);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(M,y));let w=M.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==w){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new Gu(s)),y.renderTarget=f.fromTexture(S,w,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function g(M){let S=!1,y=x(M);y===null?_(o,a):y&&y.isColor&&(_(y,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new le(new As(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:js(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ap),c.material.toneMapped=Ne.getTransfer(y.colorSpace)!==Oe,(h!==y||u!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new le(new Pn(2,2),new de({name:"BackgroundMaterial",uniforms:js(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(y.colorSpace)!==Oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,p=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,S){M.getRGB(Fc,Fu(s)),e.buffers.color.setClear(Fc.r,Fc.g,Fc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,_(o,a)},render:g,addToRenderList:v,dispose:b}}function G1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null),r=n,o=!1;function a(P,N,R,F,O){let U=!1,k=u(P,F,R,N);r!==k&&(r=k,c(r.object)),U=d(P,F,R,O),U&&f(P,F,R,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(P,N,R,F),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,N,R,F){let O=F.wireframe===!0,U=i[N.id];U===void 0&&(U={},i[N.id]=U);let k=P.isInstancedMesh===!0?P.id:0,q=U[k];q===void 0&&(q={},U[k]=q);let T=q[R.id];T===void 0&&(T={},q[R.id]=T);let L=T[O];return L===void 0&&(L=p(l()),T[O]=L),L}function p(P){let N=[],R=[],F=[];for(let O=0;O<e;O++)N[O]=0,R[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:F,object:P,attributes:{},index:null}}function d(P,N,R,F){let O=r.attributes,U=N.attributes,k=0,q=R.getAttributes();for(let T in q)if(q[T].location>=0){let W=O[T],$=U[T];if($===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function f(P,N,R,F){let O={},U=N.attributes,k=0,q=R.getAttributes();for(let T in q)if(q[T].location>=0){let W=U[T];W===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let $={};$.attribute=W,W&&W.data&&($.data=W.data),O[T]=$,k++}r.attributes=O,r.attributesNum=k,r.index=F}function x(){let P=r.newAttributes;for(let N=0,R=P.length;N<R;N++)P[N]=0}function m(P){g(P,0)}function g(P,N){let R=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;R[P]=1,F[P]===0&&(s.enableVertexAttribArray(P),F[P]=1),O[P]!==N&&(s.vertexAttribDivisor(P,N),O[P]=N)}function v(){let P=r.newAttributes,N=r.enabledAttributes;for(let R=0,F=N.length;R<F;R++)N[R]!==P[R]&&(s.disableVertexAttribArray(R),N[R]=0)}function _(P,N,R,F,O,U,k){k===!0?s.vertexAttribIPointer(P,N,R,O,U):s.vertexAttribPointer(P,N,R,F,O,U)}function b(P,N,R,F){x();let O=F.attributes,U=R.getAttributes(),k=N.defaultAttributeValues;for(let q in U){let T=U[q];if(T.location>=0){let L=O[q];if(L===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(L=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(L=P.instanceColor)),L!==void 0){let W=L.normalized,$=L.itemSize,et=t.get(L);if(et===void 0)continue;let V=et.buffer,K=et.type,st=et.bytesPerElement,J=K===s.INT||K===s.UNSIGNED_INT||L.gpuType===Ql;if(L.isInterleavedBufferAttribute){let ht=L.data,mt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Et=L.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let wt=0;wt<T.locationSize;wt++)g(T.location+wt,ht.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let wt=0;wt<T.locationSize;wt++)m(T.location+wt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let wt=0;wt<T.locationSize;wt++)_(T.location+wt,$/T.locationSize,K,W,mt*st,(Et+$/T.locationSize*wt)*st,J)}else{if(L.isInstancedBufferAttribute){for(let ht=0;ht<T.locationSize;ht++)g(T.location+ht,L.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ht=0;ht<T.locationSize;ht++)m(T.location+ht);s.bindBuffer(s.ARRAY_BUFFER,V);for(let ht=0;ht<T.locationSize;ht++)_(T.location+ht,$/T.locationSize,K,W,$*st,$/T.locationSize*ht*st,J)}}else if(k!==void 0){let W=k[q];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(T.location,W);break;case 3:s.vertexAttrib3fv(T.location,W);break;case 4:s.vertexAttrib4fv(T.location,W);break;default:s.vertexAttrib1fv(T.location,W)}}}}v()}function M(){A();for(let P in i){let N=i[P];for(let R in N){let F=N[R];for(let O in F){let U=F[O];for(let k in U)h(U[k].object),delete U[k];delete F[O]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let R in N){let F=N[R];for(let O in F){let U=F[O];for(let k in U)h(U[k].object),delete U[k];delete F[O]}}delete i[P.id]}function y(P){for(let N in i){let R=i[N];for(let F in R){let O=R[F];if(O[P.id]===void 0)continue;let U=O[P.id];for(let k in U)h(U[k].object),delete U[k];delete O[P.id]}}}function w(P){for(let N in i){let R=i[N],F=P.isInstancedMesh===!0?P.id:0,O=R[F];if(O!==void 0){for(let U in O){let k=O[U];for(let q in k)h(k[q].object),delete k[q];delete O[U]}delete R[F],Object.keys(R).length===0&&delete i[N]}}}function A(){E(),o=!0,r!==n&&(r=n,c(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function H1(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];e.update(p,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function W1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(y){return!(y!==gi&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ci&&y!==Gi&&!w&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,maxSamples:M,samples:S}}function q1(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Cn,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||n;return n=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,b=g.clippingState||null;l.value=b,b=h(f,p,_,d);for(let M=0;M!==_;++M)b[M]=e[M];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=d+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=d;_!==x;++_,b+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ap=256,X1=3,Y1=20,Ep=256,Cp=16,$1=3,Z1=new H,J1=new Se,Bc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Z1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(J1));let m=new Dr(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,Uc(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Ps?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),i=Math.log2(t)-X1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K1(),this._integrationMaterial=j1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-$1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function K1(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function j1(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function Q1(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y1}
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
	`)}function tv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===ia||d===na)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let x=new fa(f.height);return x.fromEquirectangularTexture(s,p),t.set(p,x),p.addEventListener("dispose",c),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,f=d===ia||d===na,x=d===us||d===Ps;if(f||x){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new Bc(s)),m=f?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let v=p.image;return f&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Bc(s)),m=f?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,d){return d===ia?p.mapping=us:d===na&&(p.mapping=Ps),p}function l(p){let d=0,f=6;for(let x=0;x<f;x++)p[x]!==void 0&&d++;return d===f}function c(p){let d=p.target;d.removeEventListener("dispose",c);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function ev(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Vn("WebGLRenderer: "+i+" extension not supported."),n}}}function iv(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(f=>delete n[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete n[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,_=m.count>=65535?Do:No,b=new _(Math.ceil(v/3)*6,1),M=b.array;if(x!==null){let y=x.array;g=x.version;for(let w=0,A=0;w<v;w+=3){let E=y[w+0],P=y[w+1],N=y[w+2];M[A++]=E,M[A++]=P,M[A++]=P,M[A++]=N,M[A++]=N,M[A++]=E}}else{g=m.version;for(let y=0,w=0;y<v;y+=3){let A=y+0,E=y+1,P=y+2;M[w++]=A,M[w++]=E,M[w++]=E,M[w++]=P,M[w++]=P,M[w++]=A}}b.version=g;let S=r.get(f);S&&t.remove(S),r.set(f,b)}function p(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&u(f)}else u(f);return r.get(f)}function d(){for(let f in n){let x=n[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function nv(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(i,p,r,u*o),e.update(p,i,1)}function c(u,p,d){d!==0&&(s.drawElementsInstanced(i,p,r,u*o,d),e.update(p,i,d))}function h(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=p[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function rv(s,t,e){let i=new WeakMap,n=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let A=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),x===!0&&(_=3);let b=a.attributes.position.count*_,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*M*4*u),y=new Io(S,b,M,u);y.type=Gi,y.needsUpdate=!0;let w=_*4;for(let E=0;E<u;E++){let P=m[E],N=g[E],R=v[E],F=b*M*4*E;for(let O=0;O<P.count;O++){let U=O*w;d===!0&&(n.fromBufferAttribute(P,O),S[F+U+0]=n.x,S[F+U+1]=n.y,S[F+U+2]=n.z,S[F+U+3]=0),f===!0&&(n.fromBufferAttribute(N,O),S[F+U+4]=n.x,S[F+U+5]=n.y,S[F+U+6]=n.z,S[F+U+7]=0),x===!0&&(n.fromBufferAttribute(R,O),S[F+U+8]=n.x,S[F+U+9]=n.y,S[F+U+10]=n.z,S[F+U+11]=R.itemSize===4?n.w:1)}}p={count:u,texture:y,size:new Pt(b,M)},i.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let f=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function ov(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var av={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[xu]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function lv(s,t,e,i,n,r){let o=new Ei(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pe;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new le(h,u),d=new Is(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,v=null,_=[],b=!1,M=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let w=0;w<_.length;w++){let A=_[w];A.setSize&&A.setSize(S,y)}},this.setEffects=function(S){_=S,b=_.length>0&&_[0].isRenderPass===!0;let y=o.width,w=o.height;_.length>0&&a===null&&(a=new Ei(y,w,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Ei(y,w,{type:un,depthBuffer:!1,stencilBuffer:!1}));let A=n===!0&&_.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new In(y,w),r===!0&&(c.format=Xn,c.type=Js)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<_.length;E++){let P=_[E];P.setSize&&P.setSize(y,w),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===qn&&_.length===0)return!1;if(v=y,y!==null){let w=y.width,A=y.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=qn,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),w=(y-M)/1e3;M=y;let A=o,E=a;for(let P=0;P<_.length;P++){let N=_[P];N.enabled!==!1&&(N.render(S,E,A,w),N.needsSwap!==!1&&(A=E,E=E===a?l:a))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,u.defines={},Ne.getTransfer(f)===Oe&&(u.defines.SRGB_TRANSFER="");let P=av[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(v),S.render(p,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rp=new Bi,Ip=new In(1,1),Pp=new zo(1),Lp=new Io,Np=new Rl,Dp=new ko,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),fp=new Float32Array(4);function Vr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=lp[n];if(r===void 0&&(r=new Float32Array(n),lp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function _i(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Mi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Gc(s,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function cv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_i(e,t))return;s.uniform2fv(this.addr,t),Mi(e,t)}}function uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_i(e,t))return;s.uniform3fv(this.addr,t),Mi(e,t)}}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_i(e,t))return;s.uniform4fv(this.addr,t),Mi(e,t)}}function dv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(_i(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Mi(e,t)}else{if(_i(e,i))return;fp.set(i),s.uniformMatrix2fv(this.addr,!1,fp),Mi(e,i)}}function pv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(_i(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Mi(e,t)}else{if(_i(e,i))return;up.set(i),s.uniformMatrix3fv(this.addr,!1,up),Mi(e,i)}}function mv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(_i(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Mi(e,t)}else{if(_i(e,i))return;hp.set(i),s.uniformMatrix4fv(this.addr,!1,hp),Mi(e,i)}}function gv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_i(e,t))return;s.uniform2iv(this.addr,t),Mi(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_i(e,t))return;s.uniform3iv(this.addr,t),Mi(e,t)}}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_i(e,t))return;s.uniform4iv(this.addr,t),Mi(e,t)}}function _v(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_i(e,t))return;s.uniform2uiv(this.addr,t),Mi(e,t)}}function bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_i(e,t))return;s.uniform3uiv(this.addr,t),Mi(e,t)}}function Sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_i(e,t))return;s.uniform4uiv(this.addr,t),Mi(e,t)}}function Hc(s){return s.version===0&&(s.compareFunction=Lu,s.needsUpdate=!0),s}function wv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Hc(Ip):r=Rp,e.setTexture2D(t||r,n)}function Tv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Np,n)}function Av(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Hc(Pp):r=Dp,e.setTextureCube(t||r,n)}function Ev(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Lp,n)}function Cv(s){switch(s){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return Mv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Ev}}function Rv(s,t){s.uniform1fv(this.addr,t)}function Iv(s,t){let e=Vr(t,this.size,2);s.uniform2fv(this.addr,e)}function Pv(s,t){let e=Vr(t,this.size,3);s.uniform3fv(this.addr,e)}function Lv(s,t){let e=Vr(t,this.size,4);s.uniform4fv(this.addr,e)}function Nv(s,t){let e=Vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dv(s,t){let e=Vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Uv(s,t){let e=Vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fv(s,t){s.uniform1iv(this.addr,t)}function kv(s,t){s.uniform2iv(this.addr,t)}function zv(s,t){s.uniform3iv(this.addr,t)}function Ov(s,t){s.uniform4iv(this.addr,t)}function Bv(s,t){s.uniform1uiv(this.addr,t)}function Vv(s,t){s.uniform2uiv(this.addr,t)}function Gv(s,t){s.uniform3uiv(this.addr,t)}function Hv(s,t){s.uniform4uiv(this.addr,t)}function Wv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);_i(i,r)||(s.uniform1iv(this.addr,r),Mi(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Hc(Ip):o=Rp;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function qv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);_i(i,r)||(s.uniform1iv(this.addr,r),Mi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Np,r[o])}function Xv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);_i(i,r)||(s.uniform1iv(this.addr,r),Mi(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Hc(Pp):o=Dp;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function Yv(s,t,e){let i=this.cache,n=t.length,r=Gc(e,n);_i(i,r)||(s.uniform1iv(this.addr,r),Mi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Lp,r[o])}function $v(s){switch(s){case 5126:return Rv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Nv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return Vv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Yv}}var Hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cv(e.type)}},Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function dp(s,t){s.seq.push(t),s.map[t.id]=t}function Zv(s,t,e){let i=s.name,n=i.length;for(Bu.lastIndex=0;;){let r=Bu.exec(i),o=Bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){dp(e,c===void 0?new Hu(a,s,t):new Wu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new qu(a),dp(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zv(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function pp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Jv=37297,Kv=0;function jv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var mp=new ge;function Qv(s){Ne._getMatrix(mp,Ne.workingColorSpace,s);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(s)){case Eo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jv(s.getShaderSource(t),a)}else return r}function ty(s,t){let e=Qv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[xu]:"ACESFilmic",[yu]:"AgX",[_u]:"Neutral",[vu]:"Custom"};function iy(s,t){let e=ey[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new H;function ny(){Ne.getLuminanceCoefficients(kc);let s=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function ry(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function oy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ua(s){return s!==""}function xp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(s){return s.replace(ay,ly)}function ly(s,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(s){return s.replace(cy,hy)}function hy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function _p(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var uy={[ta]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function fy(s){return uy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[Ps]:"ENVMAP_MODE_REFRACTION"};function py(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[du]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function gy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":my[s.combine]||"ENVMAP_BLENDING_NONE"}function xy(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=py(e),u=gy(e),p=sy(e),d=ry(r),f=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(x=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[_p(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Ae.tonemapping_pars_fragment:"",e.toneMapping!==qn?iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),o=Xu(o),o=xp(o,e),o=vp(o,e),a=Xu(a),a=xp(a,e),a=vp(a,e),o=yp(o),a=yp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Me?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Me?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,_=g+m+a,b=pp(n,n.VERTEX_SHADER,v),M=pp(n,n.FRAGMENT_SHADER,_);n.attachShader(f,b),n.attachShader(f,M),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function S(E){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(f)||"",N=n.getShaderInfoLog(b)||"",R=n.getShaderInfoLog(M)||"",F=P.trim(),O=N.trim(),U=R.trim(),k=!0,q=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,b,M);else{let T=gp(n,b,"vertex"),L=gp(n,M,"fragment");ue("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+T+`
`+L)}else F!==""?fe("WebGLProgram: Program Info Log:",F):(O===""||U==="")&&(q=!1);q&&(E.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:x},fragmentShader:{log:U,prefix:m}})}n.deleteShader(b),n.deleteShader(M),y=new Or(n,f),w=oy(n,f)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(f,Jv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=M,this}var vy=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $u(t),e.set(t,i)),i}},$u=class{constructor(t){this.id=vy++,this.code=t,this.usedTimes=0}};function yy(s){return s===Yn||s===la||s===ca}function _y(s,t,e,i,n,r){let o=new Po,a=new Yu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,w,A,E,P,N){let R=E.fog,F=P.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||O,U),q=p[y.type],T=i.precision;y.precision!==null&&(T=i.getMaxPrecision(y.precision),T!==y.precision&&fe("WebGLProgram.getParameters:",y.precision,"not supported, using",T,"instead."));let L=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=L!==void 0?L.length:0,$=0;F.morphAttributes.position!==void 0&&($=1),F.morphAttributes.normal!==void 0&&($=2),F.morphAttributes.color!==void 0&&($=3);let et,V,K,st;if(q){let Dt=Zn[q];et=Dt.vertexShader,V=Dt.fragmentShader}else{et=y.vertexShader,V=y.fragmentShader;let Dt=a.getVertexShaderStage(y),ve=a.getFragmentShaderStage(y);a.update(y,Dt,ve),K=Dt.id,st=ve.id}let J=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),mt=P.isInstancedMesh===!0,Et=P.isBatchedMesh===!0,wt=!!y.map,bt=!!y.matcap,Ht=!!k,at=Ht&&k.isPMREMTexture===!0,xt=!!y.aoMap,gt=!!y.lightMap,nt=!!y.bumpMap&&y.wireframe===!1,ct=!!y.normalMap,Vt=!!y.displacementMap,Rt=!!y.emissiveMap,Xt=!!y.metalnessMap,oe=!!y.roughnessMap,xe=y.anisotropy>0,X=y.clearcoat>0,Ke=y.diffuseRoughness>0,ye=y.dispersion>0,Ue=y.retroreflectivity>0,It=y.iridescence>0,Ge=y.sheen>0,jt=y.transmission>0,Yt=xe&&!!y.anisotropyMap,z=X&&!!y.clearcoatMap,C=X&&!!y.clearcoatNormalMap,j=X&&!!y.clearcoatRoughnessMap,Mt=Ke&&!!y.diffuseRoughnessMap,pt=It&&!!y.iridescenceMap,At=It&&!!y.iridescenceThicknessMap,Nt=Ge&&!!y.sheenColorMap,ot=Ge&&!!y.sheenRoughnessMap,ut=!!y.specularMap,Tt=!!y.specularColorMap,Lt=!!y.specularIntensityMap,G=jt&&!!y.transmissionMap,ft=jt&&!!y.thicknessMap,dt=!!y.gradientMap,Ct=!!y.alphaMap,Bt=y.alphaTest>0,Ut=!!y.alphaHash,ae=!!y.extensions,yt=qn;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(yt=s.toneMapping);let me=at?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Qt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:et,fragmentShader:V,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:T,batching:Et,batchingColor:Et&&P._colorsTexture!==null,instancing:mt,instancingColor:mt&&P.instanceColor!==null,instancingMorph:mt&&P.morphTexture!==null,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:wt,matcap:bt,envMap:Ht,envMapMode:Ht&&k.mapping,envMapPMREM:at,envMapMaxLod:at?me.length-1:null,envMapSize:at?me[0].width:null,aoMap:xt,lightMap:gt,bumpMap:nt,normalMap:ct,displacementMap:Vt,emissiveMap:Rt,normalMapObjectSpace:ct&&y.normalMapType===zd,normalMapTangentSpace:ct&&y.normalMapType===Ru,packedNormalMap:ct&&y.normalMapType===Ru&&yy(y.normalMap.format),metalnessMap:Xt,roughnessMap:oe,anisotropy:xe,anisotropyMap:Yt,clearcoat:X,clearcoatMap:z,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Ke,diffuseRoughnessMap:Mt,dispersion:ye,retroreflection:Ue,iridescence:It,iridescenceMap:pt,iridescenceThicknessMap:At,sheen:Ge,sheenColorMap:Nt,sheenRoughnessMap:ot,specularMap:ut,specularColorMap:Tt,specularIntensityMap:Lt,transmission:jt,transmissionMap:G,thicknessMap:ft,gradientMap:dt,opaque:y.transparent===!1&&y.blending===Fr&&y.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Bt,alphaHash:Ut,combine:y.combine,mapUv:wt&&d(y.map.channel),aoMapUv:xt&&d(y.aoMap.channel),lightMapUv:gt&&d(y.lightMap.channel),bumpMapUv:nt&&d(y.bumpMap.channel),normalMapUv:ct&&d(y.normalMap.channel),displacementMapUv:Vt&&d(y.displacementMap.channel),emissiveMapUv:Rt&&d(y.emissiveMap.channel),metalnessMapUv:Xt&&d(y.metalnessMap.channel),roughnessMapUv:oe&&d(y.roughnessMap.channel),anisotropyMapUv:Yt&&d(y.anisotropyMap.channel),clearcoatMapUv:z&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:At&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(y.sheenRoughnessMap.channel),specularMapUv:ut&&d(y.specularMap.channel),specularColorMapUv:Tt&&d(y.specularColorMap.channel),specularIntensityMapUv:Lt&&d(y.specularIntensityMap.channel),transmissionMapUv:G&&d(y.transmissionMap.channel),thicknessMapUv:ft&&d(y.thicknessMap.channel),alphaMapUv:Ct&&d(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ct||xe),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(wt||Ct),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&ct===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:$,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:wt&&y.map.isVideoTexture===!0&&Ne.getTransfer(y.map.colorSpace)===Oe,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(y.emissiveMap.colorSpace)===Oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pe,flipSided:y.side===Ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)w.push(A),w.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let w=p[y.type],A;if(w){let E=Zn[w];A=ep.clone(E.uniforms)}else A=y.uniforms;return A}function _(y,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new xy(s,w,y,n),c.push(A),h.set(w,A)),A}function b(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function S(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:S}}function My(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function by(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Mp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,f,x,m,g){let v=s[t];return v===void 0?(v={id:p.id,object:p,geometry:d,material:f,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:m,group:g},s[t]=v):(v.id=p.id,v.object=p,v.geometry=d,v.material=f,v.materialVariant=o(p),v.groupOrder=x,v.renderOrder=p.renderOrder,v.z=m,v.group=g),t++,v}function l(p,d,f,x,m,g,v){v.reversedDepth===!0&&(m=-m);let _=a(p,d,f,x,m,g);f.transmission>0?i.push(_):f.transparent===!0?n.push(_):e.push(_)}function c(p,d,f,x,m,g){let v=a(p,d,f,x,m,g);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):e.unshift(v)}function h(p,d){e.length>1&&e.sort(p||by),i.length>1&&i.sort(d||Mp),n.length>1&&n.sort(d||Mp)}function u(){for(let p=t,d=s.length;p<d;p++){let f=s[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Sy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new bp,s.set(i,[o])):n>=r.length?(o=new bp,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function wy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Se};break;case"SpotLight":e={position:new H,direction:new H,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function Ty(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ay=0;function Ey(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cy(s){let t=new wy,e=Ty(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new H,r=new Kt,o=new Kt;function a(c){let h=0,u=0,p=0,d=0,f=0,x=0,m=0,g=0,v=0,_=0,b=0,M=0,S=0,y=0,w=0,A=0;c.sort(Ey);for(let P=0,N=c.length;P<N;P++){let R=c[P],F=R.color,O=R.intensity,U=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Yn?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*O,u+=F.g*O,p+=F.b*O;else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let T=R.shadow,L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),i.sunShadow[f]=L,i.sunShadowMap[f]=k;let W=T.getViewportCount();for(let $=0;$<W;$++)i.sunShadowMatrix[x+$]=T.getMatrix($),i.sunShadowCascade[x+$]=T._cascadeData[$];x+=W,f++}i.sun[d]=q,d++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let T=R.shadow,L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=R.shadow.matrix,M++}i.directional[m]=q,m++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(F).multiplyScalar(O),q.distance=U,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[v]=q;let T=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,T.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[v]=T.matrix,R.castShadow){let L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=k,y++}v++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(F).multiplyScalar(O),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[_]=q,_++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let T=R.shadow,L=e.get(R);L.shadowIntensity=T.intensity,L.shadowBias=T.bias,L.shadowNormalBias=T.normalBias,L.shadowRadius=T.radius,L.shadowMapSize=T.mapSize,L.shadowCameraNear=T.camera.near,L.shadowCameraFar=T.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=R.shadow.matrix,S++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(O),q.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[b]=q,b++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==_||E.hemiLength!==b||E.numSunShadows!==f||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==y||E.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,E.sunLength=d,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=_,E.hemiLength=b,E.numSunShadows=f,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=y,E.numSpotMaps=w,i.version=Ay++)}function l(c,h){let u=0,p=0,d=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let b=c[v];if(b.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let M=i.directional[p];M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),p++}else if(b.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Sp(s){let t=new Cy(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ry(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Sp(s),t.set(n,[a])):r>=o.length?(a=new Sp(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`,Ly=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ny=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],wp=new Kt,ha=new H,Vu=new H;function Dy(s,t,e){let i=new as,n=new Pt,r=new Pt,o=new Ze,a=new Ol,l=new Bl,c={},h=e.maxTextureSize,u={[Wn]:Ri,[Ri]:Wn,[pe]:pe},p=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Iy,fragmentShader:Py}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new Pe;f.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let g=this.type;this.render=function(S,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===md&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let A=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending($s),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let R=g!==this.type;R&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=S.length;F<O;F++){let U=S[F],k=U.shadow;if(k===void 0){fe("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let q=k.getFrameExtents();n.multiply(q),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,k.mapSize.y=r.y));let T=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=T,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ur){if(U.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ei(n.x,n.y,{format:Yn,type:un,minFilter:ii,magFilter:ii,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new In(n.x,n.y,Gi),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=Gn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ye,k.map.depthTexture.magFilter=Ye}else U.isPointLight?(k.map=new fa(n.x),k.map.depthTexture=new zo(n.x,hn)):(k.map=new Ei(n.x,n.y),k.map.depthTexture=new In(n.x,n.y,hn)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=Gn,this.type===ta?(k.map.depthTexture.compareFunction=T?Pu:Iu,k.map.depthTexture.minFilter=ii,k.map.depthTexture.magFilter=ii):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ye,k.map.depthTexture.magFilter=Ye);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let L=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,w);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let $=0;$<L;$++){let et=k.getCamera($);if(U.isPointLight){let V=k.camera,K=k.matrix,st=U.distance||V.far;st!==V.far&&(V.far=st,V.updateProjectionMatrix()),ha.setFromMatrixPosition(U.matrixWorld),V.position.copy(ha),Vu.copy(V.position),Vu.add(Ly[$]),V.up.copy(Ny[$]),V.lookAt(Vu),V.updateMatrixWorld(),K.makeTranslation(-ha.x,-ha.y,-ha.z),wp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(wp,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,$),s.clear();else{$===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport($);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o)}i=k.getFrustum($),b(y,w,et,U,W,this.type)}k.isPointLightShadow!==!0&&this.type===Ur&&v(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,E,P)};function v(S,y){let w=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ei(n.x,n.y,{format:Yn,type:un}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,w,p,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,w,d,x,null)}function _(S,y,w,A){let E=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=w.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=E.uuid,R=y.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let O=F[R];O===void 0&&(O=E.clone(),F[R]=O,y.addEventListener("dispose",M)),E=O}if(E.visible=y.visible,E.wireframe=y.wireframe,A===Ur?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=s.properties.get(E);N.light=w}return E}function b(S,y,w,A,E,P){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ur)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let F=t.update(S),O=S.material;if(Array.isArray(O)){let U=F.groups;for(let k=0,q=U.length;k<q;k++){let T=U[k],L=O[T.materialIndex];if(L&&L.visible){let W=_(S,L,A,P);S.onBeforeShadow(s,S,y,w,F,W,T),s.renderBufferDirect(w,null,F,W,S,T),S.onAfterShadow(s,S,y,w,F,W,T)}}}else if(O.visible){let U=_(S,O,A,P);S.onBeforeShadow(s,S,y,w,F,U,null),s.renderBufferDirect(w,null,F,U,S,null),S.onAfterShadow(s,S,y,w,F,U,null)}}let R=S.children;for(let F=0,O=R.length;F<O;F++)b(R[F],y,w,A,E,P)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let A=c[w],E=S.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Uy(s,t){function e(){let G=!1,ft=new Ze,dt=null,Ct=new Ze(0,0,0,0);return{setMask:function(Bt){dt!==Bt&&!G&&(s.colorMask(Bt,Bt,Bt,Bt),dt=Bt)},setLocked:function(Bt){G=Bt},setClear:function(Bt,Ut,ae,yt,me){me===!0&&(Bt*=yt,Ut*=yt,ae*=yt),ft.set(Bt,Ut,ae,yt),Ct.equals(ft)===!1&&(s.clearColor(Bt,Ut,ae,yt),Ct.copy(ft))},reset:function(){G=!1,dt=null,Ct.set(-1,0,0,0)}}}function i(){let G=!1,ft=!1,dt=null,Ct=null,Bt=null;return{setReversed:function(Ut){if(ft!==Ut){let ae=t.get("EXT_clip_control");Ut?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),ft=Ut;let yt=Bt;Bt=null,this.setClear(yt)}},getReversed:function(){return ft},setTest:function(Ut){Ut?ht(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(Ut){dt!==Ut&&!G&&(s.depthMask(Ut),dt=Ut)},setFunc:function(Ut){if(ft&&(Ut=Zd[Ut]),Ct!==Ut){switch(Ut){case gl:s.depthFunc(s.NEVER);break;case xl:s.depthFunc(s.ALWAYS);break;case vl:s.depthFunc(s.LESS);break;case Er:s.depthFunc(s.LEQUAL);break;case yl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=Ut}},setLocked:function(Ut){G=Ut},setClear:function(Ut){Bt!==Ut&&(Bt=Ut,ft&&(Ut=1-Ut),s.clearDepth(Ut))},reset:function(){G=!1,dt=null,Ct=null,Bt=null,ft=!1}}}function n(){let G=!1,ft=null,dt=null,Ct=null,Bt=null,Ut=null,ae=null,yt=null,me=null;return{setTest:function(Qt){G||(Qt?ht(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(Qt){ft!==Qt&&!G&&(s.stencilMask(Qt),ft=Qt)},setFunc:function(Qt,Dt,ve){(dt!==Qt||Ct!==Dt||Bt!==ve)&&(s.stencilFunc(Qt,Dt,ve),dt=Qt,Ct=Dt,Bt=ve)},setOp:function(Qt,Dt,ve){(Ut!==Qt||ae!==Dt||yt!==ve)&&(s.stencilOp(Qt,Dt,ve),Ut=Qt,ae=Dt,yt=ve)},setLocked:function(Qt){G=Qt},setClear:function(Qt){me!==Qt&&(s.clearStencil(Qt),me=Qt)},reset:function(){G=!1,ft=null,dt=null,Ct=null,Bt=null,Ut=null,ae=null,yt=null,me=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},p={},d=new WeakMap,f=[],x=null,m=!1,g=null,v=null,_=null,b=null,M=null,S=null,y=null,w=new Se(0,0,0),A=0,E=!1,P=null,N=null,R=null,F=null,O=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,T=s.getParameter(s.VERSION);T.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(T)[1]),k=q>=1):T.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),k=q>=2);let L=null,W={},$=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),V=new Ze().fromArray($),K=new Ze().fromArray(et);function st(G,ft,dt,Ct){let Bt=new Uint8Array(4),Ut=s.createTexture();s.bindTexture(G,Ut),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<dt;ae++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,Bt):s.texImage2D(ft+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Bt);return Ut}let J={};J[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(Er),ct(!1),Vt(lu),ht(s.CULL_FACE),gt($s);function ht(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function mt(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function Et(G,ft){return G===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===ft&&p[s.READ_FRAMEBUFFER]===ft?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ft),p[s.DRAW_FRAMEBUFFER]=ft,p[s.READ_FRAMEBUFFER]=ft,!0):p[G]===ft?!1:(s.bindFramebuffer(G,ft),p[G]=ft,!0)}function wt(G){return G===s.FRAMEBUFFER&&(G=s.DRAW_FRAMEBUFFER),p[G]||null}function bt(G,ft){let dt=f,Ct=!1;if(G){dt=d.get(ft),dt===void 0&&(dt=[],d.set(ft,dt));let Bt=G.textures;if(dt.length!==Bt.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Ut=0,ae=Bt.length;Ut<ae;Ut++)dt[Ut]=s.COLOR_ATTACHMENT0+Ut;dt.length=Bt.length,Ct=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(dt)}function Ht(G){return x!==G?(s.useProgram(G),x=G,!0):!1}let at={[Zs]:s.FUNC_ADD,[xd]:s.FUNC_SUBTRACT,[vd]:s.FUNC_REVERSE_SUBTRACT};at[yd]=s.MIN,at[_d]=s.MAX;let xt={[Md]:s.ZERO,[bd]:s.ONE,[Sd]:s.SRC_COLOR,[uu]:s.SRC_ALPHA,[Rd]:s.SRC_ALPHA_SATURATE,[Ed]:s.DST_COLOR,[Td]:s.DST_ALPHA,[wd]:s.ONE_MINUS_SRC_COLOR,[fu]:s.ONE_MINUS_SRC_ALPHA,[Cd]:s.ONE_MINUS_DST_COLOR,[Ad]:s.ONE_MINUS_DST_ALPHA,[Id]:s.CONSTANT_COLOR,[Pd]:s.ONE_MINUS_CONSTANT_COLOR,[Ld]:s.CONSTANT_ALPHA,[Nd]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(G,ft,dt,Ct,Bt,Ut,ae,yt,me,Qt){if(G===$s){m===!0&&(mt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),G!==gd){if(G!==g||Qt!==E){if((v!==Zs||M!==Zs)&&(s.blendEquation(s.FUNC_ADD),v=Zs,M=Zs),Qt)switch(G){case Fr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ea:s.blendFunc(s.ONE,s.ONE);break;case cu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ue("WebGLState: Invalid blending: ",G);break}else switch(G){case Fr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cu:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",G);break}_=null,b=null,S=null,y=null,w.set(0,0,0),A=0,g=G,E=Qt}return}Bt=Bt||ft,Ut=Ut||dt,ae=ae||Ct,(ft!==v||Bt!==M)&&(s.blendEquationSeparate(at[ft],at[Bt]),v=ft,M=Bt),(dt!==_||Ct!==b||Ut!==S||ae!==y)&&(s.blendFuncSeparate(xt[dt],xt[Ct],xt[Ut],xt[ae]),_=dt,b=Ct,S=Ut,y=ae),(yt.equals(w)===!1||me!==A)&&(s.blendColor(yt.r,yt.g,yt.b,me),w.copy(yt),A=me),g=G,E=!1}function nt(G,ft){G.side===pe?mt(s.CULL_FACE):ht(s.CULL_FACE);let dt=G.side===Ri;ft&&(dt=!dt),ct(dt),G.blending===Fr&&G.transparent===!1?gt($s):gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Xt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(G){P!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),P=G)}function Vt(G){G!==dd?(ht(s.CULL_FACE),G!==N&&(G===lu?s.cullFace(s.BACK):G===pd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),N=G}function Rt(G){G!==R&&(k&&s.lineWidth(G),R=G)}function Xt(G,ft,dt){G?(ht(s.POLYGON_OFFSET_FILL),(F!==ft||O!==dt)&&(F=ft,O=dt,o.getReversed()&&(ft=-ft,dt=-dt),s.polygonOffset(ft,dt))):mt(s.POLYGON_OFFSET_FILL)}function oe(G){G?ht(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function xe(G){G===void 0&&(G=s.TEXTURE0+U-1),L!==G&&(s.activeTexture(G),L=G)}function X(G,ft,dt){dt===void 0&&(L===null?dt=s.TEXTURE0+U-1:dt=L);let Ct=W[dt];Ct===void 0&&(Ct={type:void 0,texture:void 0},W[dt]=Ct),(Ct.type!==G||Ct.texture!==ft)&&(L!==dt&&(s.activeTexture(dt),L=dt),s.bindTexture(G,ft||J[G]),Ct.type=G,Ct.texture=ft)}function Ke(){let G=W[L];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ye(){try{s.compressedTexImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function Ue(){try{s.compressedTexImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function It(){try{s.texSubImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function Ge(){try{s.texSubImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function jt(){try{s.compressedTexSubImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function z(){try{s.texStorage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function C(){try{s.texStorage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function j(){try{s.texImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function Mt(){try{s.texImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function pt(G){return u[G]!==void 0?u[G]:s.getParameter(G)}function At(G,ft){u[G]!==ft&&(s.pixelStorei(G,ft),u[G]=ft)}function Nt(G){V.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function ot(G){K.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function ut(G,ft){let dt=c.get(ft);dt===void 0&&(dt=new WeakMap,c.set(ft,dt));let Ct=dt.get(G);Ct===void 0&&(Ct=s.getUniformBlockIndex(ft,G.name),s.uniformBlockBinding(ft,Ct,Ct),dt.set(G,Ct))}function Tt(G,ft,dt){let Bt=c.get(ft).get(G);l[Bt]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Bt,dt),l[Bt]=dt)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},L=null,W={},p={},l={},d=new WeakMap,f=[],x=null,m=!1,g=null,v=null,_=null,b=null,M=null,S=null,y=null,w=new Se(0,0,0),A=0,E=!1,P=null,N=null,R=null,F=null,O=null,V.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:mt,bindFramebuffer:Et,getBoundFramebuffer:wt,drawBuffers:bt,useProgram:Ht,setBlending:gt,setMaterial:nt,setFlipSided:ct,setCullFace:Vt,setLineWidth:Rt,setPolygonOffset:Xt,setScissorTest:oe,activeTexture:xe,bindTexture:X,unbindTexture:Ke,compressedTexImage2D:ye,compressedTexImage3D:Ue,texImage2D:j,texImage3D:Mt,pixelStorei:At,getParameter:pt,updateUBOMapping:ut,uniformBlockBinding:Tt,texStorage2D:z,texStorage3D:C,texSubImage2D:It,texSubImage3D:Ge,compressedTexSubImage2D:jt,compressedTexSubImage3D:Yt,scissor:Nt,viewport:ot,reset:Lt}}function Fy(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u=new Set,p,d=new WeakMap,f=new Set,x=new FinalizationRegistry(z=>f.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,C){return m?new OffscreenCanvas(z,C):Ro("canvas")}function v(z,C,j){let Mt=1,pt=Yt(z);if((pt.width>j||pt.height>j)&&(Mt=j/Math.max(pt.width,pt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let At=Math.floor(Mt*pt.width),Nt=Math.floor(Mt*pt.height);p===void 0&&(p=g(At,Nt));let ot=C?g(At,Nt):p;return ot.width=At,ot.height=Nt,ot.getContext("2d").drawImage(z,0,0,At,Nt),fe("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+At+"x"+Nt+")."),ot}else return"data"in z&&fe("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),z;return z}function _(z){return z.type===Gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function b(z){s.generateMipmap(z)}function M(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(z,C,j,Mt,pt,At=!1){if(z!==null){if(s[z]!==void 0)return s[z];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Nt;Mt&&(Nt=t.get("EXT_texture_norm16"),Nt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=C;if(C===s.RED&&(j===s.FLOAT&&(ot=s.R32F),j===s.HALF_FLOAT&&(ot=s.R16F),j===s.UNSIGNED_BYTE&&(ot=s.R8),j===s.UNSIGNED_SHORT&&Nt&&(ot=Nt.R16_EXT),j===s.SHORT&&Nt&&(ot=Nt.R16_SNORM_EXT)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.R8UI),j===s.UNSIGNED_SHORT&&(ot=s.R16UI),j===s.UNSIGNED_INT&&(ot=s.R32UI),j===s.BYTE&&(ot=s.R8I),j===s.SHORT&&(ot=s.R16I),j===s.INT&&(ot=s.R32I)),C===s.RG&&(j===s.FLOAT&&(ot=s.RG32F),j===s.HALF_FLOAT&&(ot=s.RG16F),j===s.UNSIGNED_BYTE&&(ot=s.RG8),j===s.UNSIGNED_SHORT&&Nt&&(ot=Nt.RG16_EXT),j===s.SHORT&&Nt&&(ot=Nt.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RG8UI),j===s.UNSIGNED_SHORT&&(ot=s.RG16UI),j===s.UNSIGNED_INT&&(ot=s.RG32UI),j===s.BYTE&&(ot=s.RG8I),j===s.SHORT&&(ot=s.RG16I),j===s.INT&&(ot=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),j===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),j===s.UNSIGNED_INT&&(ot=s.RGB32UI),j===s.BYTE&&(ot=s.RGB8I),j===s.SHORT&&(ot=s.RGB16I),j===s.INT&&(ot=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),j===s.UNSIGNED_INT&&(ot=s.RGBA32UI),j===s.BYTE&&(ot=s.RGBA8I),j===s.SHORT&&(ot=s.RGBA16I),j===s.INT&&(ot=s.RGBA32I)),C===s.RGB&&(j===s.UNSIGNED_SHORT&&Nt&&(ot=Nt.RGB16_EXT),j===s.SHORT&&Nt&&(ot=Nt.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),C===s.RGBA){let ut=At?Eo:Ne.getTransfer(pt);j===s.FLOAT&&(ot=s.RGBA32F),j===s.HALF_FLOAT&&(ot=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ot=ut===Oe?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Nt&&(ot=Nt.RGBA16_EXT),j===s.SHORT&&Nt&&(ot=Nt.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(z,C){let j;return z?C===null||C===hn||C===Js?j=s.DEPTH24_STENCIL8:C===Gi?j=s.DEPTH32F_STENCIL8:C===kr&&(j=s.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===hn||C===Js?j=s.DEPTH_COMPONENT24:C===Gi?j=s.DEPTH_COMPONENT32F:C===kr&&(j=s.DEPTH_COMPONENT16),j}function w(z,C){return _(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ye&&z.minFilter!==ii?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function A(z){let C=new WeakRef(z);i.get(z).__ref=C,f.add(C),x.register(z,C,C)}function E(z){let C=i.get(z).__ref;C!==void 0&&(f.delete(C),x.unregister(C))}function P(z){R(z.target)}function N(z){F(z.target)}function R(z){z.removeEventListener("dispose",P),E(z),U(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function F(z){z.removeEventListener("dispose",N),E(z),q(z)}function O(){for(let z of f){let C=z.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):R(C))}f.clear(),u.clear()}function U(z){let C=i.get(z);if(C.__webglInit===void 0)return;let j=z.source,Mt=d.get(j);if(Mt){let pt=Mt[C.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&k(z),Object.keys(Mt).length===0&&d.delete(j)}i.remove(z)}function k(z){let C=i.get(z);s.deleteTexture(C.__webglTexture);let j=z.source,Mt=d.get(j);delete Mt[C.__cacheKey],o.memory.textures--}function q(z){let C=i.get(z);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=z.depthTexture;if(j&&j.renderTarget===z&&R(j),z.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(C.__webglFramebuffer[pt]))for(let At=0;At<C.__webglFramebuffer[pt].length;At++)s.deleteFramebuffer(C.__webglFramebuffer[pt][At]);else s.deleteFramebuffer(C.__webglFramebuffer[pt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[pt])}else{if(Array.isArray(C.__webglFramebuffer))for(let pt=0;pt<C.__webglFramebuffer.length;pt++)s.deleteFramebuffer(C.__webglFramebuffer[pt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pt=0;pt<C.__webglColorRenderbuffer.length;pt++)C.__webglColorRenderbuffer[pt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[pt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Mt=z.textures;for(let pt=0,At=Mt.length;pt<At;pt++){let Nt=i.get(Mt[pt]);Nt.__webglTexture&&(s.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(Mt[pt])}i.remove(z)}let T=0;function L(){T=0}function W(){return T}function $(z){T=z}function et(){let z=T;return z>=n.maxTextures&&fe("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+n.maxTextures),T+=1,z}function V(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.mipmapsAutoUpdate),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function K(z,C){let j=i.get(z);if(z.isVideoTexture&&Ge(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&j.__version!==z.version){let Mt=z.image;if(Mt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(j,z,C);return}}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function st(z,C){let j=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){gt(j,z,C);return}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function J(z,C){let j=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){gt(j,z,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function ht(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){nt(j,z,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}let mt={[Sl]:s.REPEAT,[on]:s.CLAMP_TO_EDGE,[wl]:s.MIRRORED_REPEAT},Et={[Ye]:s.NEAREST,[jl]:s.NEAREST_MIPMAP_NEAREST,[bu]:s.NEAREST_MIPMAP_LINEAR,[ii]:s.LINEAR,[Fd]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},wt={[Bd]:s.NEVER,[Lu]:s.ALWAYS,[Vd]:s.LESS,[Iu]:s.LEQUAL,[Gd]:s.EQUAL,[Pu]:s.GEQUAL,[Hd]:s.GREATER,[Wd]:s.NOTEQUAL};function bt(z,C){let j=C.magFilter,Mt=C.minFilter;if(C.type===Gi&&C.format!==Gn&&C.format!==Xn&&t.has("OES_texture_float_linear")===!1&&((j!==Ye||Mt!==Ye&&Mt!==jl)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ye,Mt=Mt!==Ye&&Mt!==ii&&C.mipmaps.length>0?jl:Ye),s.texParameteri(z,s.TEXTURE_WRAP_S,mt[C.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,mt[C.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,mt[C.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,Et[j]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,Et[Mt]),C.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,wt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ye||C.minFilter!==bu&&C.minFilter!==Zi||C.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(z,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ht(z,C){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",P),A(C));let Mt=C.source,pt=d.get(Mt);pt===void 0&&(pt={},d.set(Mt,pt));let At=V(C);if(At!==z.__cacheKey){pt[At]===void 0&&(pt[At]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),pt[At].usedTimes++;let Nt=pt[z.__cacheKey];Nt!==void 0&&(pt[z.__cacheKey].usedTimes--,Nt.usedTimes===0&&k(C)),z.__cacheKey=At,z.__webglTexture=pt[At].texture}return j}function at(z,C,j){return Math.floor(Math.floor(z/j)/C)}function xt(z,C,j,Mt){let At=z.updateRanges;if(At.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,j,Mt,C.data);else{At.sort((Lt,G)=>Lt.start-G.start);let Nt=0;for(let Lt=1;Lt<At.length;Lt++){let G=At[Nt],ft=At[Lt],dt=G.start+G.count,Ct=at(ft.start,C.width,4),Bt=at(G.start,C.width,4);ft.start<=dt+1&&Ct===Bt&&at(ft.start+ft.count-1,C.width,4)===Ct?G.count=Math.max(G.count,ft.start+ft.count-G.start):(++Nt,At[Nt]=ft)}At.length=Nt+1;let ot=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Lt=0,G=At.length;Lt<G;Lt++){let ft=At[Lt],dt=Math.floor(ft.start/4),Ct=Math.ceil(ft.count/4),Bt=dt%C.width,Ut=Math.floor(dt/C.width),ae=Ct,yt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,Bt,Ut,ae,yt,j,Mt,C.data)}z.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ot),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function gt(z,C,j){let Mt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Mt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Mt=s.TEXTURE_3D);let pt=Ht(z,C),At=C.source;e.bindTexture(Mt,z.__webglTexture,s.TEXTURE0+j);let Nt=i.get(At);if(At.version!==Nt.__version||pt===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let yt=Ne.getPrimaries(Ne.workingColorSpace),me=C.colorSpace===fs?null:Ne.getPrimaries(C.colorSpace),Qt=C.colorSpace===fs||yt===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let ut=v(C.image,!1,n.maxTextureSize);ut=jt(C,ut);let Tt=r.convert(C.format,C.colorSpace),Lt=r.convert(C.type),G=S(C.internalFormat,Tt,Lt,C.normalized,C.colorSpace,C.isVideoTexture);bt(Mt,C);let ft,dt=C.mipmaps,Ct=C.isVideoTexture!==!0,Bt=Nt.__version===void 0||pt===!0,Ut=At.dataReady,ae=w(C,ut);if(C.isDepthTexture)G=y(C.format===Xn,C.type),Bt&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,G,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,G,ut.width,ut.height,0,Tt,Lt,null));else if(C.isDataTexture)if(dt.length>0){Ct&&Bt&&e.texStorage2D(s.TEXTURE_2D,ae,G,dt[0].width,dt[0].height);for(let yt=0,me=dt.length;yt<me;yt++)ft=dt[yt],Ct?Ut&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,ft.width,ft.height,Tt,Lt,ft.data):e.texImage2D(s.TEXTURE_2D,yt,G,ft.width,ft.height,0,Tt,Lt,ft.data);C.generateMipmaps=!1}else Ct?(Bt&&e.texStorage2D(s.TEXTURE_2D,ae,G,ut.width,ut.height),Ut&&xt(C,ut,Tt,Lt)):e.texImage2D(s.TEXTURE_2D,0,G,ut.width,ut.height,0,Tt,Lt,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ct&&Bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,G,dt[0].width,dt[0].height,ut.depth);for(let yt=0,me=dt.length;yt<me;yt++)if(ft=dt[yt],C.format!==gi)if(Tt!==null)if(Ct){if(Ut)if(C.layerUpdates.size>0){let Qt=Ou(ft.width,ft.height,C.format,C.type);for(let Dt of C.layerUpdates){let ve=ft.data.subarray(Dt*Qt/ft.data.BYTES_PER_ELEMENT,(Dt+1)*Qt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,Dt,ft.width,ft.height,1,Tt,ve)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,ft.width,ft.height,ut.depth,Tt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,G,ft.width,ft.height,ut.depth,0,ft.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,ft.width,ft.height,ut.depth,Tt,Lt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,G,ft.width,ft.height,ut.depth,0,Tt,Lt,ft.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ct&&Bt&&e.texStorage2D(s.TEXTURE_2D,ae,G,dt[0].width,dt[0].height);for(let yt=0,me=dt.length;yt<me;yt++)ft=dt[yt],C.format!==gi?Tt!==null?Ct?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,ft.width,ft.height,Tt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,G,ft.width,ft.height,0,ft.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ut&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,ft.width,ft.height,Tt,Lt,ft.data):e.texImage2D(s.TEXTURE_2D,yt,G,ft.width,ft.height,0,Tt,Lt,ft.data)}else if(C.isDataArrayTexture)if(Ct){if(Bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ae,G,ut.width,ut.height,ut.depth),Ut)if(C.layerUpdates.size>0){let yt=Ou(ut.width,ut.height,C.format,C.type);for(let me of C.layerUpdates){let Qt=ut.data.subarray(me*yt/ut.data.BYTES_PER_ELEMENT,(me+1)*yt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,ut.width,ut.height,1,Tt,Lt,Qt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Lt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,G,ut.width,ut.height,ut.depth,0,Tt,Lt,ut.data);else if(C.isData3DTexture)Ct?(Bt&&e.texStorage3D(s.TEXTURE_3D,ae,G,ut.width,ut.height,ut.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Lt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,G,ut.width,ut.height,ut.depth,0,Tt,Lt,ut.data);else if(C.isFramebufferTexture){if(Bt)if(Ct)e.texStorage2D(s.TEXTURE_2D,ae,G,ut.width,ut.height);else{let yt=ut.width,me=ut.height;for(let Qt=0;Qt<ae;Qt++)e.texImage2D(s.TEXTURE_2D,Qt,G,yt,me,0,Tt,Lt,null),yt>>=1,me>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let yt=s.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==yt){yt.appendChild(ut),u.add(C),yt.onpaint=ve=>{let ze=ve.changedElements;for(let si of u)ze.includes(si.image)&&(si.needsUpdate=!0)},yt.requestPaint();return}let me;try{me=yt.getElementImageDefaultSize(ut)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;yt.requestPaint();return}let Qt=Math.ceil(me.width),Dt=Math.ceil(me.height);if(Qt===0||Dt===0)return;(Bt||z.__width!==Qt||z.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Qt,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),z.__width=Qt,z.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ut,{width:Qt,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(Ct&&Bt){let yt=Yt(dt[0]);e.texStorage2D(s.TEXTURE_2D,ae,G,yt.width,yt.height)}for(let yt=0,me=dt.length;yt<me;yt++)ft=dt[yt],Ct?Ut&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Tt,Lt,ft):e.texImage2D(s.TEXTURE_2D,yt,G,Tt,Lt,ft);C.generateMipmaps=!1}else if(Ct){if(Bt){let yt=Yt(ut);e.texStorage2D(s.TEXTURE_2D,ae,G,yt.width,yt.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Lt,ut)}else e.texImage2D(s.TEXTURE_2D,0,G,Tt,Lt,ut);_(C)&&C.mipmapsAutoUpdate===!0&&b(Mt),Nt.__version=At.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function nt(z,C,j){if(C.image.length!==6)return;let Mt=Ht(z,C),pt=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+j);let At=i.get(pt);if(pt.version!==At.__version||Mt===!0){e.activeTexture(s.TEXTURE0+j);let Nt=Ne.getPrimaries(Ne.workingColorSpace),ot=C.colorSpace===fs?null:Ne.getPrimaries(C.colorSpace),ut=C.colorSpace===fs||Nt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Tt=C.isCompressedTexture||C.image[0].isCompressedTexture,Lt=C.image[0]&&C.image[0].isDataTexture,G=[];for(let Dt=0;Dt<6;Dt++)!Tt&&!Lt?G[Dt]=v(C.image[Dt],!0,n.maxCubemapSize):G[Dt]=Lt?C.image[Dt].image:C.image[Dt],G[Dt]=jt(C,G[Dt]);let ft=G[0],dt=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),Bt=S(C.internalFormat,dt,Ct,C.normalized,C.colorSpace),Ut=C.isVideoTexture!==!0,ae=At.__version===void 0||Mt===!0,yt=pt.dataReady,me=w(C,ft);bt(s.TEXTURE_CUBE_MAP,C);let Qt;if(C.isDepthTexture){if(Bt=y(C.format===Xn,C.type),ae)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Bt,ft.width,ft.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Bt,ft.width,ft.height,0,dt,Ct,null)}else if(Tt){Ut&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,me,Bt,ft.width,ft.height);for(let Dt=0;Dt<6;Dt++){Qt=G[Dt].mipmaps;for(let ve=0;ve<Qt.length;ve++){let ze=Qt[ve];C.format!==gi?dt!==null?Ut?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve,0,0,ze.width,ze.height,dt,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve,Bt,ze.width,ze.height,0,ze.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve,0,0,ze.width,ze.height,dt,Ct,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve,Bt,ze.width,ze.height,0,dt,Ct,ze.data)}}}else{if(Qt=C.mipmaps,Ut&&ae){Qt.length>0&&me++;let Dt=Yt(G[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,me,Bt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Lt){Ut?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,G[Dt].width,G[Dt].height,dt,Ct,G[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Bt,G[Dt].width,G[Dt].height,0,dt,Ct,G[Dt].data);for(let ve=0;ve<Qt.length;ve++){let si=Qt[ve].image[Dt].image;Ut?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve+1,0,0,si.width,si.height,dt,Ct,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve+1,Bt,si.width,si.height,0,dt,Ct,si.data)}}else{Ut?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,dt,Ct,G[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Bt,dt,Ct,G[Dt]);for(let ve=0;ve<Qt.length;ve++){let ze=Qt[ve];Ut?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve+1,0,0,dt,Ct,ze.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ve+1,Bt,dt,Ct,ze.image[Dt])}}}_(C)&&C.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),At.__version=pt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function ct(z,C,j,Mt,pt,At){let Nt=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),ut=S(j.internalFormat,Nt,ot,j.normalized,j.colorSpace),Tt=i.get(C),Lt=i.get(j);if(Lt.__renderTarget=C,!Tt.__hasExternalTextures){let G=Math.max(1,C.width>>At),ft=Math.max(1,C.height>>At);pt===s.TEXTURE_3D||pt===s.TEXTURE_2D_ARRAY?e.texImage3D(pt,At,ut,G,ft,C.depth,0,Nt,ot,null):e.texImage2D(pt,At,ut,G,ft,0,Nt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,z),It(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,pt,Lt.__webglTexture,0,Ue(C)):(pt===s.TEXTURE_2D||pt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Mt,pt,Lt.__webglTexture,At),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(z,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,z),C.depthBuffer){let Mt=C.depthTexture,pt=Mt&&Mt.isDepthTexture?Mt.type:null,At=y(C.stencilBuffer,pt),Nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;It(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(C),At,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(C),At,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,At,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,z)}else{let Mt=C.textures;for(let pt=0;pt<Mt.length;pt++){let At=Mt[pt],Nt=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),ut=S(At.internalFormat,Nt,ot,At.normalized,At.colorSpace);It(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(C),ut,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(C),ut,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ut,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(z,C,j){let Mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=i.get(C.depthTexture);pt.__renderTarget=C;let At=Mt?C.depthTexture.image[0]:C.depthTexture.image;(!pt.__webglTexture||At.width!==C.width||At.height!==C.height)&&(At.width=C.width,At.height=C.height,C.depthTexture.needsUpdate=!0),Mt?ht(C.depthTexture,0):K(C.depthTexture,0);let Nt=pt.__webglTexture,ot=Ue(C),ut=Mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Tt=C.depthTexture.format===Xn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Gn)It(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,ut,Nt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,ut,Nt,0);else if(C.depthTexture.format===Xn)It(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,ut,Nt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,ut,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(z){let C=i.get(z),j=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let Mt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Mt){let pt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Mt.removeEventListener("dispose",pt)};Mt.addEventListener("dispose",pt),C.__depthDisposeCallback=pt}C.__boundDepthTexture=Mt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let Mt=0;Mt<6;Mt++)Rt(C.__webglFramebuffer[Mt],z,Mt);else z.texture.mipmaps.length>0?Rt(C.__webglFramebuffer[0],z,0):Rt(C.__webglFramebuffer,z,0);else if(j){C.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[Mt]),C.__webglDepthbuffer[Mt]===void 0)C.__webglDepthbuffer[Mt]=s.createRenderbuffer(),Vt(C.__webglDepthbuffer[Mt],z,!1);else{let pt=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=C.__webglDepthbuffer[Mt];s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,At)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Vt(C.__webglDepthbuffer,z,!1);else{let pt=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,At)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(z,C,j){let Mt=i.get(z);C!==void 0&&ct(Mt.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Xt(z)}function xe(z){let C=z.texture,j=i.get(z),Mt=i.get(C);z.addEventListener("dispose",N),A(z);let pt=z.textures,At=z.isWebGLCubeRenderTarget===!0,Nt=pt.length>1;if(Nt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture()),Mt.__version=C.version,o.memory.textures++),At){j.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(C.mipmaps.length>0){j.__webglFramebuffer[ot]=[];for(let ut=0;ut<C.mipmaps.length;ut++)j.__webglFramebuffer[ot][ut]=s.createFramebuffer()}else j.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let ot=0;ot<C.mipmaps.length;ot++)j.__webglFramebuffer[ot]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let ot=0,ut=pt.length;ot<ut;ot++){let Tt=i.get(pt[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&It(z)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ot=0;ot<pt.length;ot++){let ut=pt[ot];j.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[ot]);let Tt=r.convert(ut.format,ut.colorSpace),Lt=r.convert(ut.type),G=S(ut.internalFormat,Tt,Lt,ut.normalized,ut.colorSpace,z.isXRRenderTarget===!0),ft=Ue(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,G,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,j.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(At){e.bindTexture(s.TEXTURE_CUBE_MAP,Mt.__webglTexture),bt(s.TEXTURE_CUBE_MAP,C);for(let ot=0;ot<6;ot++)if(C.mipmaps.length>0)for(let ut=0;ut<C.mipmaps.length;ut++)ct(j.__webglFramebuffer[ot][ut],z,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else ct(j.__webglFramebuffer[ot],z,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);_(C)?b(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let ot=0,ut=pt.length;ot<ut;ot++){let Tt=pt[ot],Lt=i.get(Tt),G=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(G=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(G,Lt.__webglTexture),bt(G,Tt),ct(j.__webglFramebuffer,z,Tt,s.COLOR_ATTACHMENT0+ot,G,0),_(Tt)&&b(G)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ot=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,Mt.__webglTexture),bt(ot,C),C.mipmaps.length>0)for(let ut=0;ut<C.mipmaps.length;ut++)ct(j.__webglFramebuffer[ut],z,C,s.COLOR_ATTACHMENT0,ot,ut);else ct(j.__webglFramebuffer,z,C,s.COLOR_ATTACHMENT0,ot,0);_(C)?b(ot):C.mipmaps.length>0&&s.texParameteri(ot,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&Xt(z)}function X(z){let C=z.textures;for(let j=0,Mt=C.length;j<Mt;j++){let pt=C[j];if(_(pt)&&pt.mipmapsAutoUpdate===!0){let At=M(z),Nt=i.get(pt).__webglTexture;e.bindTexture(At,Nt),b(At),e.unbindTexture()}}}let Ke=[];function ye(z){if(z.samples>0){if(It(z)===!1){let C=z.textures,j=z.width,Mt=z.height,pt=s.COLOR_BUFFER_BIT,At=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=i.get(z),ot=C.length>1;if(ot)for(let Tt=0;Tt<C.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Tt=0;Tt<C.length;Tt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(pt|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(pt|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Tt]);let Lt=i.get(C[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,j,Mt,0,0,j,Mt,pt,s.NEAREST),l===!0&&(Ke.length=0,Ke.push(s.COLOR_ATTACHMENT0+Tt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Ke.push(At),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<C.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Tt]);let Lt=i.get(C[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let C=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ue(z){return Math.min(n.maxSamples,z.samples)}function It(z){let C=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ge(z){let C=o.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function jt(z,C){let j=z.colorSpace,Mt=z.format,pt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==Xs&&j!==fs&&(Ne.getTransfer(j)===Oe?(Mt!==gi||pt!==ci)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",j)),C}function Yt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=L,this.getTextureUnits=W,this.setTextureUnits=$,this.setTexture2D=K,this.setTexture2DArray=st,this.setTexture3D=J,this.setTextureCube=ht,this.rebindTextures=oe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=It,this.dispose=O}function ky(s,t){function e(i,n=fs){let r,o=Ne.getTransfer(n);if(i===ci)return s.UNSIGNED_BYTE;if(i===tc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return s.BYTE;if(i===wu)return s.SHORT;if(i===kr)return s.UNSIGNED_SHORT;if(i===Ql)return s.INT;if(i===hn)return s.UNSIGNED_INT;if(i===Gi)return s.FLOAT;if(i===un)return s.HALF_FLOAT;if(i===Eu)return s.ALPHA;if(i===Cu)return s.RGB;if(i===gi)return s.RGBA;if(i===Gn)return s.DEPTH_COMPONENT;if(i===Xn)return s.DEPTH_STENCIL;if(i===Ks)return s.RED;if(i===ic)return s.RED_INTEGER;if(i===Yn)return s.RG;if(i===nc)return s.RG_INTEGER;if(i===sc)return s.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===aa)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===oc||i===ac||i===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc||i===fc||i===dc||i===la||i===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===hc)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return r.COMPRESSED_R11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===xc||i===vc||i===yc||i===_c||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_c)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Ic||i===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Nc||i===ca||i===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:zy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Hn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,f=null,x=typeof XRWebGLBinding<"u",m=new Zu,g={},v=e.getContextAttributes(),_=null,b=null,M=[],S=[],y=new Pt,w=null,A=null,E=new Oi;E.viewport=new Ze;let P=new Oi;P.viewport=new Ze;let N=[E,P],R=new Kl,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=M[V];return K===void 0&&(K=new Ir,M[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=M[V];return K===void 0&&(K=new Ir,M[V]=K),K.getGripSpace()},this.getHand=function(V){let K=M[V];return K===void 0&&(K=new Ir,M[V]=K),K.getHandSpace()};function U(V){let K=S.indexOf(V.inputSource);if(K===-1)return;let st=M[K];st!==void 0&&(st.update(V.inputSource,V.frame,c||o),st.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",q);for(let V=0;V<M.length;V++){let K=S[V];K!==null&&(S[V]=null,M[V].disconnect(K))}F=null,O=null,m.reset();for(let V in g)delete g[V];if(t.setRenderTarget(_),d=null,p=null,u=null,n=null,b=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",k),n.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,J=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=v.stencil?Xn:Gn,J=v.stencil?Js:hn);let mt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(mt),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Ei(p.textureWidth,p.textureHeight,{format:gi,type:ci,depthTexture:new In(p.textureWidth,p.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let st={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ei(d.framebufferWidth,d.framebufferHeight,{format:gi,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),et.setContext(n),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(V){for(let K=0;K<V.removed.length;K++){let st=V.removed[K],J=S.indexOf(st);J>=0&&(S[J]=null,M[J].disconnect(st))}for(let K=0;K<V.added.length;K++){let st=V.added[K],J=S.indexOf(st);if(J===-1){for(let mt=0;mt<M.length;mt++)if(mt>=S.length){S.push(st),J=mt;break}else if(S[mt]===null){S[mt]=st,J=mt;break}if(J===-1)break}let ht=M[J];ht&&ht.connect(st)}}function T(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let K=V.near,st=V.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(st=m.depthFar)),R.near=P.near=E.near=K,R.far=P.far=E.far=st,(F!==R.near||O!==R.far)&&(n.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,O=R.far),R.layers.mask=V.layers.mask|6,E.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let J=V.parent,ht=R.cameras;T(R,J);for(let mt=0;mt<ht.length;mt++)T(ht[mt],J);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),L(V,R,J)};function L(V,K,st){st===null?V.matrix.copy(K.matrixWorld):(V.matrix.copy(st.matrixWorld),V.matrix.invert(),V.matrix.multiply(K.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Al*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(V){return g[V]};let W=null;function $(V,K){if(h=K.getViewerPose(c||o),f=K,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let J=!1;st.length!==R.cameras.length&&(R.cameras.length=0,J=!0);for(let wt=0;wt<st.length;wt++){let bt=st[wt],Ht=null;if(d!==null)Ht=d.getViewport(bt);else{let xt=u.getViewSubImage(p,bt);Ht=xt.viewport,wt===0&&(t.setRenderTargetTextures(b,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(b))}let at=N[wt];at===void 0&&(at=new Oi,at.layers.enable(wt),at.viewport=new Ze,N[wt]=at),at.matrix.fromArray(bt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(bt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),wt===0&&(R.matrix.copy(at.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),J===!0&&R.cameras.push(at)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let wt=u.getDepthInformation(st[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,n.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<st.length;wt++){let bt=st[wt].camera;if(bt){let Ht=g[bt];Ht||(Ht=new Oo,g[bt]=Ht);let at=u.getCameraImage(bt);Ht.sourceTexture=at}}}}for(let st=0;st<M.length;st++){let J=S[st],ht=M[st];J!==null&&ht!==void 0&&ht.update(J,K,c||o)}W&&W(V,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),f=null}let et=new Tp;et.setAnimationLoop($),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}},By=new Kt,Up=new ge;Up.set(-1,0,0,0,1,0,0,0,1);function Vy(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Fu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),_=v.envMap,b=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Up),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Gy(s,t,e,i){let n={},r={};function o(v,_){let b=_.program;i.uniformBlockBinding(v,b,n[v.id])}function a(v,_){let b=n[v.id];b===void 0&&(f(v),b=l(v),n[v.id]=b,v.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let _=s.createBuffer(),b=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(v){let _=n[v.id],b=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,y=b.length;S<y;S++){let w=b[S];if(Array.isArray(w))for(let A=0,E=w.length;A<E;A++)h(w[A],S,A,M);else h(w,S,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,b,M){if(p(v,_,b,M)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let A=0;A<y.length;A++){let E=y[A],P=x(E,!0);u(E,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,_,b){typeof v=="number"||typeof v=="boolean"?_[b]=v:v.isMatrix3?(_[b]=v.elements[0],_[b+1]=v.elements[1],_[b+2]=v.elements[2],_[b+3]=0,_[b+4]=v.elements[3],_[b+5]=v.elements[4],_[b+6]=v.elements[5],_[b+7]=0,_[b+8]=v.elements[6],_[b+9]=v.elements[7],_[b+10]=v.elements[8],_[b+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-b),b):v.toArray(_,b)}function p(v,_,b,M){let S=v.value,y=_+"_"+b;if(Array.isArray(S)){M[y]===void 0&&(M[y]=[]);let w=M[y],A=!1;for(let E=0;E<S.length;E++)d(S[E],w,E)===!0&&(A=!0);return A}return d(S,M,y)}function d(v,_,b){if(_[b]===void 0)return typeof v=="number"||typeof v=="boolean"?_[b]=v:ArrayBuffer.isView(v)?_[b]=v.slice():_[b]=v.clone(),!0;{let M=_[b];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return _[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function f(v){let _=v.uniforms,b=0,M=16;for(let y=0,w=_.length;y<w;y++){let A=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,P=A.length;E<P;E++){let N=A[E],R=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(_[y])||Array.isArray(N.value),O=b;for(let k=0,q=R.length;k<q;k++){let T=R[k],L=x(T,F),W=b%M,$=W%L.boundary,et=W+$;b+=$,et!==0&&M-et<L.storage&&(b+=M-et),k===0&&(O=b),b+=L.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((b-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let S=b%M;return S>0&&(b+=M-S),v.__size=b,v.__cache={},this}function x(v,_){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let _=v.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:g}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Wy(){return $n===null&&($n=new os(Hy,16,16,Yn,un),$n.name="DFG_LUT",$n.minFilter=ii,$n.magFilter=ii,$n.wrapS=on,$n.wrapT=on,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Vc=class{constructor(t={}){let{canvas:e=Xd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=ci}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=d,m=new Set([sc,nc,ic]),g=new Set([ci,hn,kr,Js,tc,ec]),v=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,y=[],w=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,N=null,R=null,F=null,O=null;this._outputColorSpace=Ni;let U=0,k=0,q=null,T=-1,L=null,W=new Ze,$=new Ze,et=null,V=new Se(0),K=0,st=e.width,J=e.height,ht=1,mt=null,Et=null,wt=new Ze(0,0,st,J),bt=new Ze(0,0,st,J),Ht=!1,at=new as,xt=new Pl,gt=!1,nt=!1,ct=new Kt,Vt=new H,Rt=new Ze,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function xe(){return q===null?ht:1}let X=i;function Ke(I,Y){return e.getContext(I,Y)}let ye,Ue,It,Ge,jt,Yt,z,C,j,Mt,pt,At,Nt,ot,ut,Tt,Lt,G,ft,dt,Ct,Bt,Ut;try{let I={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),X===null){let Y="webgl2";if(X=Ke(Y,I),X===null)throw Ke(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(I){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ue("WebGLRenderer: "+I.message),I}function ae(){ye=new ev(X),ye.init(),Ct=new ky(X,ye),Ue=new W1(X,ye,t,Ct),It=new Uy(X,ye),Ue.reversedDepthBuffer&&p&&It.buffers.depth.setReversed(!0),R=X.createFramebuffer(),F=X.createFramebuffer(),O=X.createFramebuffer(),Ge=new sv(X),jt=new My,Yt=new Fy(X,ye,It,jt,Ue,Ct,Ge),z=new tv(E),C=new ng(X),Bt=new G1(X,C),j=new iv(X,C,Ge,Bt),Mt=new ov(X,j,C,Bt,Ge),G=new rv(X,Ue,Yt),ut=new q1(jt),pt=new _y(E,z,ye,Ue,Bt,ut),At=new Vy(E,jt),Nt=new Sy,ot=new Ry(ye),Lt=new V1(E,z,It,Mt,f,l),Tt=new Dy(E,Mt,Ue),Ut=new Gy(X,Ge,Ue,It),ft=new H1(X,ye,Ge),dt=new nv(X,ye,Ge),Ge.programs=pt.programs,E.capabilities=Ue,E.extensions=ye,E.properties=jt,E.renderLists=Nt,E.shadowMap=Tt,E.state=It,E.info=Ge}x!==ci&&(A=new lv(x,e.width,e.height,a,n,r));let yt=new Ju(E,X);this.xr=yt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=ye.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ye.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(I){I===void 0||I===ht||(ht=I,this.setSize(st,J,!1))},this.getSize=function(I){return I.set(st,J)},this.setSize=function(I,Y,lt=!0){if(yt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}st=I,J=Y,e.width=Math.floor(I*ht),e.height=Math.floor(Y*ht),lt===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(st*ht,J*ht).floor()},this.setDrawingBufferSize=function(I,Y,lt){st=I,J=Y,ht=lt,e.width=Math.floor(I*lt),e.height=Math.floor(Y*lt),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(x===ci){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(W)},this.getViewport=function(I){return I.copy(wt)},this.setViewport=function(I,Y,lt,tt){I.isVector4?wt.set(I.x,I.y,I.z,I.w):wt.set(I,Y,lt,tt),It.viewport(W.copy(wt).multiplyScalar(xe()).round())},this.getScissor=function(I){return I.copy(bt)},this.setScissor=function(I,Y,lt,tt){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,Y,lt,tt),It.scissor($.copy(bt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(I){It.setScissorTest(Ht=I)},this.setOpaqueSort=function(I){mt=I},this.setTransparentSort=function(I){Et=I},this.getClearColor=function(I){return I.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,lt=!0){let tt=0;if(I){let it=!1;if(q!==null){let zt=q.texture.format;it=m.has(zt)}if(it){let zt=q.texture.type,Zt=g.has(zt),Ot=Lt.getClearColor(),Wt=Lt.getClearAlpha(),ne=Ot.r,re=Ot.g,be=Ot.b;Zt?(v[0]=ne,v[1]=re,v[2]=be,v[3]=Wt,X.clearBufferuiv(X.COLOR,0,v)):(_[0]=ne,_[1]=re,_[2]=be,_[3]=Wt,X.clearBufferiv(X.COLOR,0,_))}else tt|=X.COLOR_BUFFER_BIT}Y&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),N=I},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),A!==null&&A.dispose(),Lt.dispose(),Nt.dispose(),ot.dispose(),Yt.dispose(),jt.dispose(),z.dispose(),Mt.dispose(),j.dispose(),Bt.dispose(),Ut.dispose(),pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ke),yt.removeEventListener("sessionend",fo),Ti.stop()};function me(I){I.preventDefault(),Nu("WebGLRenderer: Context Lost."),P=!0}function Qt(){Nu("WebGLRenderer: Context Restored."),P=!1;let I=Ge.autoReset,Y=Tt.enabled,lt=Tt.autoUpdate,tt=Tt.needsUpdate,it=Tt.type;ae(),Ge.autoReset=I,Tt.enabled=Y,Tt.autoUpdate=lt,Tt.needsUpdate=tt,Tt.type=it}function Dt(I){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ve(I){let Y=I.target;Y.removeEventListener("dispose",ve),ze(Y)}function ze(I){si(I),jt.remove(I)}function si(I){let Y=jt.get(I).programs;Y!==void 0&&(Y.forEach(function(lt){pt.releaseProgram(lt)}),(I.isShaderMaterial||I.isNodeMaterial)&&pt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,lt,tt,it,zt){Y===null&&(Y=Xt);let Zt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Ot=li(I,Y,lt,tt,it);It.setMaterial(tt,Zt);let Wt=lt.index,ne=1;if(tt.wireframe===!0){if(Wt=j.getWireframeAttribute(lt),Wt===void 0)return;ne=2}let re=lt.drawRange,be=lt.attributes.position,$t=re.start*ne,Te=(re.start+re.count)*ne;zt!==null&&($t=Math.max($t,zt.start*ne),Te=Math.min(Te,(zt.start+zt.count)*ne)),Wt!==null?($t=Math.max($t,0),Te=Math.min(Te,Wt.count)):be!=null&&($t=Math.max($t,0),Te=Math.min(Te,be.count));let je=Te-$t;if(je<0||je===1/0)return;Bt.setup(it,tt,Ot,lt,Wt);let Xe,Fe=ft;if(Wt!==null&&(Xe=C.get(Wt),Fe=dt,Fe.setIndex(Xe)),it.isMesh)tt.wireframe===!0?(It.setLineWidth(tt.wireframeLinewidth*xe()),Fe.setMode(X.LINES)):Fe.setMode(X.TRIANGLES);else if(it.isLine){let fi=tt.linewidth;fi===void 0&&(fi=1),It.setLineWidth(fi*xe()),it.isLineSegments?Fe.setMode(X.LINES):it.isLineLoop?Fe.setMode(X.LINE_LOOP):Fe.setMode(X.LINE_STRIP)}else it.isPoints?Fe.setMode(X.POINTS):it.isSprite&&Fe.setMode(X.TRIANGLES);if(it.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Fe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let fi=it._multiDrawStarts,Jt=it._multiDrawCounts,di=it._multiDrawCount,De=Wt?C.get(Wt).bytesPerElement:1,Qn=jt.get(tt).currentProgram.getUniforms();for(let pi=0;pi<di;pi++)Qn.setValue(X,"_gl_DrawID",pi),Fe.render(fi[pi]/De,Jt[pi])}else if(it.isInstancedMesh)Fe.renderInstances($t,je,it.count);else if(lt.isInstancedBufferGeometry){let fi=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Jt=Math.min(lt.instanceCount,fi);Fe.renderInstances($t,je,Jt)}else Fe.render($t,je)};function zs(I,Y,lt,tt){N!==null&&I.isNodeMaterial&&N.setObject(tt,I),gt===!0&&ut.setState(I,lt,!1),I.transparent===!0&&I.side===pe&&I.forceSinglePass===!1?(I.side=Ri,I.needsUpdate=!0,Bs(I,Y,tt),I.side=Wn,I.needsUpdate=!0,Bs(I,Y,tt),I.side=pe):Bs(I,Y,tt)}this.compile=function(I,Y,lt=null){lt===null&&(lt=I),N!==null&&N.renderStart(I,Y,lt),S=ot.get(lt),S.init(Y),w.push(S),lt.traverseVisible(function(it){it.isLight&&it.layers.test(Y.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),I!==lt&&I.traverseVisible(function(it){it.isLight&&it.layers.test(Y.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),nt=this.localClippingEnabled,gt=ut.init(this.clippingPlanes,nt),gt===!0&&ut.setGlobalState(this.clippingPlanes,Y),N!==null&&Tt.render(S.state.shadowsArray,lt,Y);let tt=new Set;return I.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let zt=it.material;if(zt)if(Array.isArray(zt))for(let Zt=0;Zt<zt.length;Zt++){let Ot=zt[Zt];zs(Ot,lt,Y,it),tt.add(Ot)}else zs(zt,lt,Y,it),tt.add(zt)}),S=w.pop(),N!==null&&N.renderEnd(),tt},this.compileAsync=function(I,Y,lt=null){let tt=this.compile(I,Y,lt);return new Promise(it=>{function zt(){if(tt.forEach(function(Zt){let Wt=jt.get(Zt).currentProgram;(Wt===void 0||Wt.isReady())&&tt.delete(Zt)}),tt.size===0){it(I);return}setTimeout(zt,10)}ye.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let cr=null;function uo(I){cr&&cr(I)}function ke(){Ti.stop()}function fo(){Ti.start()}let Ti=new Tp;Ti.setAnimationLoop(uo),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(I){cr=I,yt.setAnimationLoop(I),I===null?Ti.stop():Ti.start()},yt.addEventListener("sessionstart",ke),yt.addEventListener("sessionend",fo),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(I,Y);let lt=yt.enabled===!0&&yt.isPresenting===!0,tt=A!==null&&(q===null||lt)&&A.begin(E,q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Y),Y=yt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,Y,q),S=ot.get(I,w.length),S.init(Y),S.state.textureUnits=Yt.getTextureUnits(),w.push(S),ct.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?xt.setFromArrayCamera(Y):at.setFromProjectionMatrix(ct,vn,Y.reversedDepth),nt=this.localClippingEnabled,gt=ut.init(this.clippingPlanes,nt),M=Nt.get(I,y.length),M.init(),y.push(M),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Zt=E.xr.getDepthSensingMesh();Zt!==null&&Os(Zt,Y,-1/0,E.sortObjects)}Os(I,Y,0,E.sortObjects),M.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(mt,Et),oe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,oe&&Lt.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ut.beginShadows();let it=S.state.shadowsArray;if(Tt.render(it,I,Y),gt===!0&&ut.endShadows(),(tt&&A.hasRenderPass())===!1){let Zt=M.opaque,Ot=M.transmissive;if(S.setupLights(),Y.isArrayCamera){let Wt=Y.cameras;if(Ot.length>0)for(let ne=0,re=Wt.length;ne<re;ne++){let be=Wt[ne];Da(Zt,Ot,I,be)}oe&&Lt.render(I);for(let ne=0,re=Wt.length;ne<re;ne++){let be=Wt[ne];Na(M,I,be,be.viewport)}}else Ot.length>0&&Da(Zt,Ot,I,Y),oe&&Lt.render(I),Na(M,I,Y)}q!==null&&k===0&&(Yt.updateMultisampleRenderTarget(q),Yt.updateRenderTargetMipmap(q)),tt&&A.end(E),I.isScene===!0&&I.onAfterRender(E,I,Y),Bt.resetDefaultState(),T=-1,L=null,w.pop(),w.length>0?(S=w[w.length-1],Yt.setTextureUnits(S.state.textureUnits),gt===!0&&ut.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,N!==null&&N.renderEnd()};function Os(I,Y,lt,tt){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let Zt=Y.isArrayCamera?xt:at;if(!I.frustumCulled||I.intersectsFrustum(Zt)){tt&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ct);let Ot=Mt.update(I),Wt=I.material;Wt.visible&&M.push(I,Ot,Wt,lt,Rt.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let Zt=Y.isArrayCamera?xt:at;if(!I.frustumCulled||I.intersectsFrustum(Zt)){let Ot=Mt.update(I),Wt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Rt.copy(Ot.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(ct)),Array.isArray(Wt)){let ne=Ot.groups;for(let re=0,be=ne.length;re<be;re++){let $t=ne[re],Te=Wt[$t.materialIndex];Te&&Te.visible&&M.push(I,Ot,Te,lt,Rt.z,$t,Y)}}else Wt.visible&&M.push(I,Ot,Wt,lt,Rt.z,null,Y)}}}let zt=I.children;for(let Zt=0,Ot=zt.length;Zt<Ot;Zt++)Os(zt[Zt],Y,lt,tt)}function Na(I,Y,lt,tt){let{opaque:it,transmissive:zt,transparent:Zt}=I;S.setupLightsView(lt),gt===!0&&ut.setGlobalState(E.clippingPlanes,lt),tt&&It.viewport(W.copy(tt)),it.length>0&&hr(it,Y,lt),zt.length>0&&hr(zt,Y,lt),Zt.length>0&&hr(Zt,Y,lt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Da(I,Y,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let $t=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new Ei(1,1,{generateMipmaps:!0,type:$t?un:ci,minFilter:Zi,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let zt=S.state.transmissionRenderTarget[tt.id],Zt=tt.viewport||W;zt.setSize(Zt.z*E.transmissionResolutionScale,Zt.w*E.transmissionResolutionScale);let Ot=E.getRenderTarget(),Wt=E.getActiveCubeFace(),ne=E.getActiveMipmapLevel();E.setRenderTarget(zt),E.getClearColor(V),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),oe&&Lt.render(lt);let re=E.toneMapping;E.toneMapping=qn;let be=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),gt===!0&&ut.setGlobalState(E.clippingPlanes,tt),hr(I,lt,tt),Yt.updateMultisampleRenderTarget(zt),Yt.updateRenderTargetMipmap(zt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Te=0,je=Y.length;Te<je;Te++){let Xe=Y[Te],{object:Fe,geometry:fi,material:Jt,group:di}=Xe;if(Jt.side===pe&&Fe.layers.test(tt.layers)){let De=Jt.side;Jt.side=Ri,Jt.needsUpdate=!0,Ua(Fe,lt,tt,fi,Jt,di),Jt.side=De,Jt.needsUpdate=!0,$t=!0}}$t===!0&&(Yt.updateMultisampleRenderTarget(zt),Yt.updateRenderTargetMipmap(zt))}E.setRenderTarget(Ot,Wt,ne),E.setClearColor(V,K),be!==void 0&&(tt.viewport=be),E.toneMapping=re}function hr(I,Y,lt){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let it=0,zt=I.length;it<zt;it++){let Zt=I[it],{object:Ot,geometry:Wt,group:ne}=Zt,re=Zt.material;re.allowOverride===!0&&tt!==null&&(re=tt),Ot.layers.test(lt.layers)&&Ua(Ot,Y,lt,Wt,re,ne)}}function Ua(I,Y,lt,tt,it,zt){N!==null&&it.isNodeMaterial&&N.setObject(I,it),I.onBeforeRender(E,Y,lt,tt,it,zt),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),it.onBeforeRender(E,Y,lt,tt,I,zt),it.transparent===!0&&it.side===pe&&it.forceSinglePass===!1?(it.side=Ri,it.needsUpdate=!0,E.renderBufferDirect(lt,Y,tt,it,I,zt),it.side=Wn,it.needsUpdate=!0,E.renderBufferDirect(lt,Y,tt,it,I,zt),it.side=pe):E.renderBufferDirect(lt,Y,tt,it,I,zt),I.onAfterRender(E,Y,lt,tt,it,zt)}function vi(I){let Y=0;for(let lt of I)lt.texture!==null&&Y++;return Y}function Bs(I,Y,lt){Y.isScene!==!0&&(Y=Xt);let tt=jt.get(I),it=S.state.lights,zt=S.state.shadowsArray,Zt=it.state.version,Ot=pt.getParameters(I,it.state,zt,Y,lt,S.state.lightProbeGridArray),Wt=pt.getProgramCacheKey(Ot),ne=tt.programs;tt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let re=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;tt.envMap=z.get(I.envMap||tt.environment,re),tt.envMapRotation=tt.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,ne===void 0&&(I.addEventListener("dispose",ve),ne=new Map,tt.programs=ne,tt.programVariants=new Map);let be=ne.get(Wt);if(be!==void 0){if(tt.currentProgram===be&&tt.lightsStateVersion===Zt)return mo(I,Ot),be}else Ot.uniforms=pt.getUniforms(I),N!==null&&I.isNodeMaterial&&N.build(I,lt,Ot),I.onBeforeCompile(Ot,E),be=pt.acquireProgram(Ot,Wt),ne.set(Wt,be),tt.uniforms=Ot.uniforms;let $t=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=ut.uniform),mo(I,Ot),tt.needsLights=go(I),tt.lightsStateVersion=Zt,tt.needsLights&&($t.ambientLightColor.value=it.state.ambient,$t.sunLights.value=it.state.sun,$t.sunLightShadows.value=it.state.sunShadow,$t.directionalLights.value=it.state.directional,$t.directionalLightShadows.value=it.state.directionalShadow,$t.spotLights.value=it.state.spot,$t.spotLightShadows.value=it.state.spotShadow,$t.rectAreaLights.value=it.state.rectArea,$t.ltc_1.value=it.state.rectAreaLTC1,$t.ltc_2.value=it.state.rectAreaLTC2,$t.pointLights.value=it.state.point,$t.pointLightShadows.value=it.state.pointShadow,$t.hemisphereLights.value=it.state.hemi,$t.sunShadowMatrix.value=it.state.sunShadowMatrix,$t.sunShadowCascade.value=it.state.sunShadowCascade,$t.directionalShadowMatrix.value=it.state.directionalShadowMatrix,$t.spotLightMatrix.value=it.state.spotLightMatrix,$t.spotLightMap.value=it.state.spotLightMap,$t.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=vi(S.state.lightProbeGridArray),tt.currentProgram=be,tt.uniformsList=null,be}function po(I,Y,lt,tt,it){let zt=jt.get(I),Zt=zt.currentProgram.id+","+tt+","+it,Ot=zt.programVariants.get(Zt);return Ot===void 0?(Ot=Bs(I,Y,lt),zt.programVariants.set(Zt,Ot)):(zt.currentProgram=Ot,zt.uniformsList=null,zt.outputColorSpace=tt,zt.toneMapping=it),Ot}function Fa(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=Or.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function mo(I,Y){let lt=jt.get(I);lt.outputColorSpace=Y.outputColorSpace,lt.batching=Y.batching,lt.batchingColor=Y.batchingColor,lt.instancing=Y.instancing,lt.instancingColor=Y.instancingColor,lt.instancingMorph=Y.instancingMorph,lt.skinning=Y.skinning,lt.morphTargets=Y.morphTargets,lt.morphNormals=Y.morphNormals,lt.morphColors=Y.morphColors,lt.morphTargetsCount=Y.morphTargetsCount,lt.numClippingPlanes=Y.numClippingPlanes,lt.numIntersection=Y.numClipIntersection,lt.vertexAlphas=Y.vertexAlphas,lt.vertexTangents=Y.vertexTangents,lt.toneMapping=Y.toneMapping}function li(I,Y,lt,tt,it){Y.isScene!==!0&&(Y=Xt),Yt.resetTextureUnits();let zt=Y.fog,Zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,Ot=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ne.workingColorSpace,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ne=z.get(tt.envMap||Zt,Wt),re=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,be=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),$t=!!lt.morphAttributes.position,Te=!!lt.morphAttributes.normal,je=!!lt.morphAttributes.color,Xe=qn;tt.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Xe=E.toneMapping);let Fe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,fi=Fe!==void 0?Fe.length:0,Jt=jt.get(tt),di=S.state.lights;if(gt===!0&&(nt===!0||I!==L)){let vt=I===L&&tt.id===T;ut.setState(tt,I,vt)}let De=!1,Qn=!1;tt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==di.state.version||it.isBatchedMesh&&Jt.batching===!1||!it.isBatchedMesh&&Jt.batching===!0||it.isBatchedMesh&&Jt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Jt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Jt.instancing===!1||!it.isInstancedMesh&&Jt.instancing===!0||it.isSkinnedMesh&&Jt.skinning===!1||!it.isSkinnedMesh&&Jt.skinning===!0||it.isInstancedMesh&&Jt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Jt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Jt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Jt.instancingMorph===!1&&it.morphTexture!==null||Jt.envMap!==ne||tt.fog===!0&&Jt.fog!==zt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ut.numPlanes||Jt.numIntersection!==ut.numIntersection)||Jt.vertexAlphas!==re||Jt.vertexTangents!==be||Jt.morphTargets!==$t||Jt.morphNormals!==Te||Jt.morphColors!==je||Jt.morphTargetsCount!==fi||Jt.numLightProbeGrids!==vi(S.state.lightProbeGridArray)?De=!0:(Jt.outputColorSpace!==Ot||Jt.toneMapping!==Xe)&&(Qn=!0):(De=!0,Jt.__version=tt.version);let pi=Jt.currentProgram;(De===!0||Qn===!0)&&(pi=Qn===!0?po(tt,Y,it,Ot,Xe):Bs(tt,Y,it),N&&tt.isNodeMaterial&&N.onUpdateProgram(tt,pi,Jt));let ys=!1,nn=!1,D=!1,B=pi.getUniforms(),Z=Jt.uniforms;if(It.useProgram(pi.program)&&(ys=!0,nn=!0,D=!0),tt.id!==T&&(T=tt.id,nn=!0),ys||L!==I){It.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),B.setValue(X,"projectionMatrix",I.projectionMatrix),B.setValue(X,"viewMatrix",I.matrixWorldInverse);let Ft=B.map.cameraPosition;Ft!==void 0&&Ft.setValue(X,Vt.setFromMatrixPosition(I.matrixWorld)),Ue.logarithmicDepthBuffer&&B.setValue(X,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&B.setValue(X,"isOrthographic",I.isOrthographicCamera===!0),L!==I&&(L=I,nn=!0,D=!0)}if(Jt.needsLights&&(di.state.sunShadowMap.length>0&&B.setValue(X,"sunShadowMap",di.state.sunShadowMap,Yt),di.state.directionalShadowMap.length>0&&B.setValue(X,"directionalShadowMap",di.state.directionalShadowMap,Yt),di.state.spotShadowMap.length>0&&B.setValue(X,"spotShadowMap",di.state.spotShadowMap,Yt),di.state.pointShadowMap.length>0&&B.setValue(X,"pointShadowMap",di.state.pointShadowMap,Yt)),it.isSkinnedMesh){B.setOptional(X,it,"bindMatrix"),B.setOptional(X,it,"bindMatrixInverse");let vt=it.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),B.setValue(X,"boneTexture",vt.boneTexture,Yt))}it.isBatchedMesh&&(B.setOptional(X,it,"batchingTexture"),B.setValue(X,"batchingTexture",it._matricesTexture,Yt),B.setOptional(X,it,"batchingIdTexture"),B.setValue(X,"batchingIdTexture",it._indirectTexture,Yt),B.setOptional(X,it,"batchingColorTexture"),it._colorsTexture!==null&&B.setValue(X,"batchingColorTexture",it._colorsTexture,Yt));let rt=lt.morphAttributes;if((rt.position!==void 0||rt.normal!==void 0||rt.color!==void 0)&&G.update(it,lt,pi),(nn||Jt.receiveShadow!==it.receiveShadow)&&(Jt.receiveShadow=it.receiveShadow,B.setValue(X,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(Z.envMapIntensity.value=Y.environmentIntensity),Z.dfgLUT!==void 0&&(Z.dfgLUT.value=Wy()),nn){if(B.setValue(X,"toneMappingExposure",E.toneMappingExposure),Jt.needsLights&&qe(Z,D),zt&&tt.fog===!0&&At.refreshFogUniforms(Z,zt),At.refreshMaterialUniforms(Z,tt,ht,J,S.state.transmissionRenderTarget[I.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let vt=b,Ft=0;for(let kt of S.state.lightProbeGridArray)kt.texture!==null&&(vt.textures[Ft]=kt.texture,vt.min[Ft]=kt.boundingBox.min,vt.max[Ft]=kt.boundingBox.max,vt.resolution[Ft]=kt.resolution,vt.intensity[Ft]=kt.intensity,Ft++);for(let kt in vt)vt[kt].length=Ft;Z.probesSH.value=vt.textures,Z.probesMin.value=vt.min,Z.probesMax.value=vt.max,Z.probesResolution.value=vt.resolution,Z.probesIntensity.value=vt.intensity}Or.upload(X,Fa(Jt),Z,Yt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Or.upload(X,Fa(Jt),Z,Yt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&B.setValue(X,"center",it.center),B.setValue(X,"modelViewMatrix",it.modelViewMatrix),B.setValue(X,"normalMatrix",it.normalMatrix),B.setValue(X,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let vt=tt.uniformsGroups;for(let Ft=0,kt=vt.length;Ft<kt;Ft++){let ie=vt[Ft];Ut.update(ie,pi),Ut.bind(ie,pi)}}return pi}function qe(I,Y){I.ambientLightColor.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function go(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,Y,lt){let tt=jt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),jt.get(I.texture).__webglTexture=Y,jt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let lt=jt.get(I);lt.__webglFramebuffer=Y,lt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,lt=0){q=I,U=Y,k=lt;let tt=null,it=!1,zt=!1;if(I){let Ot=jt.get(I);if(Ot.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(X.FRAMEBUFFER,Ot.__webglFramebuffer),W.copy(I.viewport),$.copy(I.scissor),et=I.scissorTest,It.viewport(W),It.scissor($),It.setScissorTest(et),T=-1;return}else if(Ot.__webglFramebuffer===void 0)Yt.setupRenderTarget(I);else if(Ot.__hasExternalTextures)Yt.rebindTextures(I,jt.get(I.texture).__webglTexture,jt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let re=I.depthTexture;if(Ot.__boundDepthTexture!==re){if(re!==null&&jt.has(re)&&(I.width!==re.image.width||I.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(I)}}let Wt=I.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(zt=!0);let ne=jt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ne[Y])?tt=ne[Y][lt]:tt=ne[Y],it=!0):I.samples>0&&Yt.useMultisampledRTT(I)===!1?tt=jt.get(I).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[lt]:tt=ne,W.copy(I.viewport),$.copy(I.scissor),et=I.scissorTest}else W.copy(wt).multiplyScalar(ht).round(),$.copy(bt).multiplyScalar(ht).round(),et=Ht;if(lt!==0&&(tt=R),It.bindFramebuffer(X.FRAMEBUFFER,tt)&&It.drawBuffers(I,tt),It.viewport(W),It.scissor($),It.setScissorTest(et),it){let Ot=jt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ot.__webglTexture,lt)}else if(zt){let Ot=Y;for(let Wt=0;Wt<I.textures.length;Wt++){let ne=jt.get(I.textures[Wt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Wt,ne.__webglTexture,lt,Ot)}}else if(I!==null&&lt!==0){let Ot=jt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ot.__webglTexture,lt)}T=-1};function ur(I){let Y=jt.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=Ue.textureFormatReadable(I.format),Y.__typeReadable=Ue.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,lt,tt,it,zt,Zt,Ot=0){if(!(I&&I.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=jt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Zt!==void 0&&(Wt=Wt[Zt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let ne=It.getBoundFramebuffer(X.READ_FRAMEBUFFER);It.bindFramebuffer(X.READ_FRAMEBUFFER,Wt);try{let re=I.textures[Ot],be=re.format,$t=re.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ot);let Te=ur(re);if(Te.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-tt&&lt>=0&&lt<=I.height-it&&X.readPixels(Y,lt,tt,it,Ct.convert(be),Ct.convert($t),zt)}finally{It.bindFramebuffer(X.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(I,Y,lt,tt,it,zt,Zt,Ot=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=jt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Zt!==void 0&&(Wt=Wt[Zt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(Y>=0&&Y<=I.width-tt&&lt>=0&&lt<=I.height-it){let ne=It.getBoundFramebuffer(X.READ_FRAMEBUFFER);It.bindFramebuffer(X.READ_FRAMEBUFFER,Wt);let re=I.textures[Ot],be=re.format,$t=re.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ot);let Te=ur(re);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.bufferData(X.PIXEL_PACK_BUFFER,zt.byteLength,X.STREAM_READ),X.readPixels(Y,lt,tt,it,Ct.convert(be),Ct.convert($t),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),It.bindFramebuffer(X.READ_FRAMEBUFFER,ne);let Xe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await $d(X,Xe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,zt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(je),X.deleteSync(Xe),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,lt=0){let tt=Math.pow(2,-lt),it=Math.floor(I.image.width*tt),zt=Math.floor(I.image.height*tt),Zt=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;Yt.setTexture2D(I,0),It.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,lt,0,0,Zt,Ot,it,zt),It.unbindTexture()},this.copyTextureToTexture=function(I,Y,lt=null,tt=null,it=0,zt=0){let Zt,Ot,Wt,ne,re,be,$t,Te,je,Xe=I.isCompressedTexture?I.mipmaps[zt]:I.image;if(lt!==null)Zt=lt.max.x-lt.min.x,Ot=lt.max.y-lt.min.y,Wt=lt.isBox3?lt.max.z-lt.min.z:1,ne=lt.min.x,re=lt.min.y,be=lt.isBox3?lt.min.z:0;else{let B=Math.pow(2,-it);Zt=Math.floor(I.width*B),Ot=Math.floor(I.height*B),I.isDataArrayTexture?Wt=Xe.depth:I.isData3DTexture?Wt=Math.floor(Xe.depth*B):Wt=1,ne=0,re=0,be=0}tt!==null?($t=tt.x,Te=tt.y,je=tt.z):($t=0,Te=0,je=0);let Fe=Ct.convert(Y.format),fi=Ct.convert(Y.type),Jt;Y.isData3DTexture?(Yt.setTexture3D(Y,0),Jt=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Yt.setTexture2DArray(Y,0),Jt=X.TEXTURE_2D_ARRAY):(Yt.setTexture2D(Y,0),Jt=X.TEXTURE_2D),It.activeTexture(X.TEXTURE0),It.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),It.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),It.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);let di=It.getParameter(X.UNPACK_ROW_LENGTH),De=It.getParameter(X.UNPACK_IMAGE_HEIGHT),Qn=It.getParameter(X.UNPACK_SKIP_PIXELS),pi=It.getParameter(X.UNPACK_SKIP_ROWS),ys=It.getParameter(X.UNPACK_SKIP_IMAGES);It.pixelStorei(X.UNPACK_ROW_LENGTH,Xe.width),It.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Xe.height),It.pixelStorei(X.UNPACK_SKIP_PIXELS,ne),It.pixelStorei(X.UNPACK_SKIP_ROWS,re),It.pixelStorei(X.UNPACK_SKIP_IMAGES,be);let nn=I.isDataArrayTexture||I.isData3DTexture,D=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let B=jt.get(I),Z=jt.get(Y),rt=jt.get(B.__renderTarget),vt=jt.get(Z.__renderTarget);It.bindFramebuffer(X.READ_FRAMEBUFFER,rt.__webglFramebuffer),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ft=0;Ft<Wt;Ft++)nn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.get(I).__webglTexture,it,be+Ft),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.get(Y).__webglTexture,zt,je+Ft)),X.blitFramebuffer(ne,re,ne+Zt,re+Ot,$t,Te,$t+Zt,Te+Ot,X.DEPTH_BUFFER_BIT,X.NEAREST);It.bindFramebuffer(X.READ_FRAMEBUFFER,null),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(it!==0||I.isRenderTargetTexture||jt.has(I)){let B=jt.get(I),Z=jt.get(Y);It.bindFramebuffer(X.READ_FRAMEBUFFER,F),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let rt=0;rt<Wt;rt++)nn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,B.__webglTexture,it,be+rt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,B.__webglTexture,it),D?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Z.__webglTexture,zt,je+rt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Z.__webglTexture,zt),it!==0?X.blitFramebuffer(ne,re,ne+Zt,re+Ot,$t,Te,$t+Zt,Te+Ot,X.COLOR_BUFFER_BIT,X.NEAREST):D?X.copyTexSubImage3D(Jt,zt,$t,Te,je+rt,ne,re,Zt,Ot):X.copyTexSubImage2D(Jt,zt,$t,Te,ne,re,Zt,Ot);It.bindFramebuffer(X.READ_FRAMEBUFFER,null),It.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else D?I.isDataTexture||I.isData3DTexture?X.texSubImage3D(Jt,zt,$t,Te,je,Zt,Ot,Wt,Fe,fi,Xe.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Jt,zt,$t,Te,je,Xe.width,Xe.height,Wt,Fe,Xe.data):X.texSubImage3D(Jt,zt,$t,Te,je,Zt,Ot,Wt,Fe,fi,Xe):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,zt,$t,Te,Zt,Ot,Fe,fi,Xe.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,zt,$t,Te,Xe.width,Xe.height,Fe,Xe.data):X.texSubImage2D(X.TEXTURE_2D,zt,$t,Te,Zt,Ot,Fe,fi,Xe);It.pixelStorei(X.UNPACK_ROW_LENGTH,di),It.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De),It.pixelStorei(X.UNPACK_SKIP_PIXELS,Qn),It.pixelStorei(X.UNPACK_SKIP_ROWS,pi),It.pixelStorei(X.UNPACK_SKIP_IMAGES,ys),zt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&X.generateMipmap(Jt),It.unbindTexture()},this.initRenderTarget=function(I){jt.get(I).__webglFramebuffer===void 0&&Yt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Yt.setTextureCube(I,0):I.isData3DTexture?Yt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Yt.setTexture2DArray(I,0):Yt.setTexture2D(I,0),It.unbindTexture()},this.resetState=function(){U=0,k=0,q=null,It.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Gr={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]],rails:{off:0,kinds:["box","rail","box","rainbow"]}},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},village:1,lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]],rails:{off:-8,kinds:["box","rail","rainbow","kink"]}}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]},breck:{name:"Breckenridge",short:"Breck",size:6144,data:"breck",start:"Colorado SuperChair",blurb:"Ski the real Breckenridge, built from a laser survey of the mountain. Peaks 6 to 10, with the runs, chairlifts and trees where they stand in Colorado, up to the top of the Imperial.",box:[150,300,6e3,6e3],fly:{x:3300,y:3950,z:700,dx:1100,dz:300,at:[2600,3450,3300]},village:1,lodges:{"Vista House":"Vista Haus","The Overlook":"The Overlook","TenMile Station":"TenMile Station","Pioneer Crossing":"Pioneer Crossing"},parks:[{name:"Freeway",run:"Freeway",d:"intermediate",line:[[3820,3305],[3836,3286],[3928,3169],[3989,3094],[4031,3043],[4040,3031],[4097,2957],[4147,2788],[4167,2698]],from:60,to:640,wide:28,lines:[["medium",-13],["large",13]],rails:{off:0,kinds:["rail","box","rainbow","kink"]}},{name:"Eldorado",run:"Eldorado Park",d:"easy",line:[[5012,3979],[5030,3947],[5144,3836],[5187,3808]],from:34,to:210,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","box","rail"]}}],jumps:[["Cashier",[.3,.6]],["Bonanza",[.35,.65]],["Springmeier",[.3,.6]],["Duke's Run",[.4,.7]],["Crystal",[.3,.6]],["Columbia",[.4,.7]],["Monte Cristo",[.35,.65]],["Pioneer",[.4,.7]],["Wirepatch",[.4]],["Angels Rest",[.4]],["Cimarron",[.4,.7]],["Centennial",[.35,.65]]]},keystone:{name:"Keystone",short:"Keystone",size:8192,data:"keystone",start:"River Run Gondola",blurb:"Ski the real Keystone, built from a laser survey of the mountain. Dercum Mountain, North Peak, the Outback and Bergman Bowl, with two gondolas to ride and the runs, lifts and trees where they stand in Colorado.",box:[1650,150,6650,8050],fly:{x:3500,y:3900,z:700,dx:1100,dz:300,at:[3300,3420,3300]},village:1,lodges:{"Summit House":"Summit House","Timber Ridge Lodge":"The Outpost","Labonte's Smokehouse BBQ":"LaBonte's Smokehouse","Mountain House Lodge":"Mountain House"},parks:[{name:"A51",run:"Park Lane",from:70,to:600,wide:24,lines:[["medium",-12],["large",12]],rails:{off:0,kinds:["rail","kink","box","rainbow"]}},{name:"Easy Street",run:"Easy Street",from:60,to:480,wide:12,lines:[["small",0]],rails:{off:8.8,kinds:["box","rail","box","rainbow"]}}],jumps:[["Paymaster",[.3,.6]],["Frenchman",[.35,.65]],["Wild Irishman",[.3,.6]],["Flying Dutchman",[.35,.65]],["Spring Dipper",[.3,.6]],["Jackwhacker",[.4,.7]],["Mozart",[.35,.65]],["Anticipation",[.4,.7]],["Elk Run",[.3,.6]],["Porcupine",[.45]],["Foxtrot",[.4]],["Wichita",[.4,.7]],["Schoolmarm",[.3]],["Last Alamo",[.5]]]}},Fp=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,ds=Object.hasOwn(Gr,Fp||"")?Fp:"abasin",Si=Gr[ds];var Ku=(s,t,e)=>Math.min(e,Math.max(t,s)),Hr=s=>Math.atan2(Math.sin(s),Math.cos(s));var ju={box:{name:"Box",len:7,wide:.26,bend:[[0,0],[1,0]]},rail:{name:"Rail",len:10,wide:.06,bend:[[0,0],[1,0]]},rainbow:{name:"Rainbow rail",len:9,wide:.06,bend:Array.from({length:13},(s,t)=>[t/12,.75*Math.sin(Math.PI*t/12)])},kink:{name:"Kinked rail",len:12,wide:.06,bend:[[0,0],[.36,-.12],[.64,.3],[1,0]]}};function Ls(s,t){let e=s.k.bend,i=Ku(t/s.len,0,1),n=1;for(;n<e.length-1&&e[n][0]<i;)n++;let[r,o]=e[n-1],[a,l]=e[n],c=(l-o)/(a-r);return[s.y+s.fall*i*s.len+o+c*(i-r),s.fall+c/s.len]}function kp(s,t,e){let i=[],{off:n,kinds:r}=t.rails;for(let o=t.from+12;o<t.to-22;){let a=r[i.length%r.length],l=ju[a],c=e(o,n),h=e(o+l.len,n),u=Math.hypot(h[0]-c[0],h[1]-c[1]),p=(h[0]-c[0])/u,d=(h[1]-c[1])/u,f=(v,_)=>[c[0]+p*v-d*_,c[1]+d*v+p*_],x={x:c[0],z:c[1],dx:p,dz:d,yaw:Math.atan2(p,-d),len:l.len,kind:a,k:l,park:t.name};x.y=s.y(...c)+.55-.02,x.fall=(s.y(...f(l.len,0))+.55-.05-x.y)/l.len;let m=x.fall<-.05&&x.fall>-.45;for(let v=-20;v<=l.len+14&&m;v+=1){for(let M of[-2.7,0,2.7]){let S=f(v,M);v>-4.2-1&&v<l.len+4&&s.jumps.some(y=>{let w=S[0]-y.x,A=S[1]-y.z,E=w*y.dx+A*y.dz,P=Math.abs(A*y.dx-w*y.dz);return E>-y.up-1&&E<y.flat+y.down+1&&P<y.w+1.7})&&(m=!1)}let _=f(v,0),b=s.slope(_[0],_[1],5);(Math.abs(b[0]*d-b[1]*p)>.18||s.surface(_[0],_[1],2)<.7)&&(m=!1),s.eachTree(_[0],_[1],4,M=>{Math.hypot(s.tx[M]-_[0],s.tz[M]-_[1])<4&&(m=!1)})}for(let v=1;v<l.len&&m;v+=.5){let _=Ls(x,v)[0]-s.y(...f(v,0));(_<.25||_>1.6)&&(m=!1)}if(!m){o+=3;continue}let g={x:c[0],z:c[1],dx:p,dz:d,run:t.run,park:t.name,rail:x};s.addJump(g,.55,{up:4.2,flat:.6,w:.9}),x.ramp=g,i.push(x),s.rails.push(x);for(let[v,_]of new Set(Array.from({length:24},(b,M)=>f(-20+M*(l.len+24)/23,0)).flatMap(([b,M])=>[-3,3].flatMap(S=>[-3,3].map(y=>(b+S>>5)*1024+(M+y>>5))))).entries())s.railsAt.has(_)||s.railsAt.set(_,[]),s.railsAt.get(_).push(x);o+=l.len+24}return i}var Qs=(s,t,e)=>{let i=t-s.x,n=e-s.z;return[i*s.dx+n*s.dz,n*s.dx-i*s.dz]};function zp(s){for(let t of s.w.railsNear(s.x,s.z)){let[e,i]=Qs(t,s.x,s.z);if(!(e>-.3||e<-17||Math.abs(i)>2.4||Math.abs(Hr(s.yaw-t.yaw))>.45))return Ku(Hr(t.yaw-Math.atan2(i,5)-s.yaw)*2.2,-.7,.7)}return 0}function Op(s,t,e){for(let i of s.w.railsNear(s.x,s.z)){let[n,r]=Qs(i,s.x,s.z);if(n<0||n>i.len||Math.abs(r)>1.3)continue;let[o,a]=Ls(i,n),l=s.y-o,c=s.vx*i.dx+s.vz*i.dz,h=Math.hypot(s.vx,s.vz),u=n<1.2,p=u?s.easy?1.15:.7:s.easy?.75:.45,d=s.vy<=c*a+.3,f=s.air?l<.12&&l>-.45&&(d||u&&!s.jumped):l>-.25&&l<.35;if(!s.down&&!s.rise&&f&&c>2&&c>h*.75&&Math.abs(r)<p&&n<i.len-.8){qy(s,i,n,r,c);return}let x=i.k.wide+.2;if(Math.abs(r)>x||l>-.12||u)continue;let m=Math.sign(Qs(i,t,e)[1])||1,g=-i.dz*m,v=i.dx*m,_=-(s.vx*g+s.vz*v);s.x+=g*(x+.02-r*m),s.z+=v*(x+.02-r*m),_>0&&(s.vx+=g*_*1.1,s.vz+=v*_*1.1,_>(s.easy?5:4.5)&&!s.down&&s.crash("Caught a rail",_))}}function qy(s,t,e,i,n){if(s.air&&Math.abs(Hr(s.flip))>(s.easy?1.5:.85))return s.crash("Flip not finished",5);s.air&&s.airT>.3&&s.emit("land",{air:s.airT,dist:Math.hypot(s.x-s.tx,s.z-s.tz),hit:2,spin:Math.round(Math.abs(s.spin)/Math.PI)*180,flips:Math.round(Math.abs(s.flip)/(2*Math.PI)),back:s.flip<0,grab:s.grabT,clean:!0,switch:!1});let r=Hr(s.yaw-t.yaw);Math.abs(r)>Math.PI/2&&(r=Hr(r+Math.PI)),s.rail={r:t,u:e,u0:e,t:i,up:s.y-Ls(t,e)[0],v:n*Math.hypot(1,Ls(t,e)[1]),a:r,side:Math.sign(r)||1,far:0,time:0},s.air=!1,s.airT=s.spin=s.flip=s.spinV=s.flipV=0,s.emit("rail",{kind:t.kind})}function Bp(s,t,e,i){let n=s.rail,r=n.r,o=r.kind==="box",[,a]=Ls(r,n.u),l=1/Math.hypot(1,a);n.time+=i,n.v+=(-9.81*a*l-(t.brake?.3:.05)*9.81-(s.easy?Math.max(0,n.v-11)*.045:0)-.004*n.v*n.v)*i,n.u+=n.v*l*i,n.t*=Math.exp(-9*i),n.up*=Math.exp(-14*i),e&&(n.side=Math.sign(e));let c=!e&&n.u>r.len-1.2?0:(o?e:n.side)*1.4;n.a+=(c-n.a)*Math.min(1,i*7),n.far=Math.max(n.far,Math.abs(n.a));let[h,u]=Ls(r,n.u),p=1/Math.hypot(1,u);s.x=r.x+r.dx*n.u-r.dz*n.t,s.z=r.z+r.dz*n.u+r.dx*n.t,s.y=h+n.up,s.vx=r.dx*n.v*p,s.vz=r.dz*n.v*p,s.vy=n.v*p*u,s.n[0]=-u*r.dx*p,s.n[1]=p,s.n[2]=-u*r.dz*p,s.yaw=Hr(r.yaw+n.a),s.edge=s.slip=s.carve=0,s.skating=!1,s.load=1,s.lean*=1-i*6,s.legV=0,s.crouch=Ku(s.crouch+(t.jump?i*3.2:-i*7),0,1),s.leg+=(.86-.28*s.crouch-s.leg)*Math.min(1,i*10);let d=0;s.wasJump&&!t.jump&&(d=1.7+2.5*s.jumpLoad),t.jump&&(s.jumpLoad=s.crouch),s.wasJump=!!t.jump,(d||n.u>=r.len||n.v<.7)&&Qu(s,d,e)}function Qu(s,t=0,e=0){let i=s.rail,n=i.r;if(s.rail=null,s.air=!0,s.airT=0,s.y+=.02,s.vy+=t,s.tx=s.x,s.tz=s.z,s.grabT=0,s.jumped=!!t,s.airYaw=n.yaw,s.spin=i.a,s.square=!0,s.spinV=t?e*2.6:0,s.flip=s.flipV=0,s.wasJump=!1,s.lastG=s.vy,!t&&i.v<.7){let r=i.side;s.x-=n.dz*r*.6,s.z+=n.dx*r*.6,s.vx-=n.dz*r,s.vz+=n.dx*r}t&&s.emit("pop"),s.emit("grind",{kind:n.kind,dist:i.u-i.u0,whole:i.u0<1.2&&i.u>=n.len-1,across:i.far>1,time:i.time})}var se=Si.size,Re=se/2;function nf(s){return new Promise((t,e)=>{let i=document.createElement("script"),n=s.replace(".","-");i.src=`./${Si.data}/${n}.js`,i.onerror=()=>e(new Error(s+" did not arrive")),i.onload=()=>{let r=window.SKI[n];delete window.SKI[n];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);i.remove(),t(a)},document.head.append(i)})}async function tf(s){let t=new Blob([await nf(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function Vp(s,t,e,i,n){let r=t*t,o=new Float32Array(r),a=new Int32Array(t),l=0;for(let c=0;c<t;c++){let h=0;for(let u=0;u<t;u++){let p=c*t+u,d=s[p]|s[p+r]<<8,f=d>>>1^-(d&1);u===0?(l+=f,h=l):h+=n?a[u]+=f:f,o[p]=e+h*i}}return o}async function da(s){let t=await createImageBitmap(new Blob([await nf(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d",{willReadFrequently:!0});return i.drawImage(t,0,0),{w:t.width,data:i.getImageData(0,0,e.width,e.height).data}}var sf={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function Gp(s=()=>{}){let t=0,e=d=>d.then(f=>(s(++t/9),f)),i=await e(nf("world.json").then(d=>JSON.parse(new TextDecoder().decode(d)))),[n,r,o,a,l,c,h,u]=await Promise.all([e(tf("height.bin")),e(tf("far.bin")),e(tf("trees.bin")),e(da("mask.png")),e(da("light.webp")),e(da("photo.webp")),e(da("paved.png")),e(da("lane.png"))]),p=new ef(i,Vp(n,Re,i.base,i.q,i.rows),a.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=u,p.far=Vp(r,i.far.n,i.far.base,i.far.q),p.readTrees(o),p.placeJumps(),p}var Hp=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e));function Xy(s){let t=[],e=s.lifts.flatMap(({line:i})=>[[i[0],i[1]],[i.at(-1),i.at(-2)]].flatMap(([n,r])=>{let o=Math.hypot(r[0]-n[0],r[1]-n[1])||1,a=(r[0]-n[0])/o,l=(r[1]-n[1])/o,c=[];for(let h=-3;h<=13;h+=2)for(let u of[-4,-2,0,2,4])c.push([n[0]+a*h-l*u,n[1]+l*h+a*u]);return c}));return s.buildings=s.buildings.filter(i=>{if(Si.lodges[i.name])return!0;let n=i.p,r=0;n.forEach((h,u)=>{let p=n[(u+1)%n.length];r+=h[0]*p[1]-p[0]*h[1]});let o=n.map(h=>h[0]),a=n.map(h=>h[1]),l=[Math.min(...o),Math.max(...o),Math.min(...a),Math.max(...a)],c=e.some(([h,u])=>{if(h<l[0]||h>l[1]||u<l[2]||u>l[3])return!1;let p=!1;for(let d=0,f=n.length-1;d<n.length;f=d++)n[d][1]>u!=n[f][1]>u&&h<(n[f][0]-n[d][0])*(u-n[d][1])/(n[f][1]-n[d][1])+n[d][0]&&(p=!p);return p});return c&&t.push([i.name,Math.round(Math.abs(r)/2)]),!c}),t}var Yy=[],ef=class{constructor(t,e,i){this.info=t,Xy(t),this.height=e,this.mask=i,this.jumps=[],this.parks=[],this.near=new Map,this.rails=[],this.railsAt=new Map,this.rand=new Uint8Array(256*256*4);let n=12345;for(let r=0;r<this.rand.length;r++)n=Math.imul(n,1103515245)+12345&2147483647,this.rand[r]=n>>>16}readTrees(t){let e=this.info.trees,i=256,n=se/i,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(i*i+1),u=new Uint32Array(e);for(let f=0;f<e;f++)o[f]=(t[f]|t[f+e]<<8)/r,a[f]=(t[f+2*e]|t[f+3*e]<<8)/r,l[f]=(t[f+4*e]&127)/4,c[f]=t[f+4*e]>>7,u[f]=Math.min(i-1,a[f]/n|0)*i+Math.min(i-1,o[f]/n|0),h[u[f]+1]++;for(let f=0;f<i*i;f++)h[f+1]+=h[f];let p=h.slice(),d=this.tlist=new Uint32Array(e);for(let f=0;f<e;f++)d[p[u[f]]++]=f}eachTree(t,e,i,n){let r=se/256,o=Math.max(0,(t-i)/r|0),a=Math.min(255,(t+i)/r|0),l=Math.max(0,(e-i)/r|0),c=Math.min(255,(e+i)/r|0);for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let p=h*256+u;for(let d=this.tstart[p];d<this.tstart[p+1];d++)n(this.tlist[d])}}base(t,e){let i=t/2-.5,n=e/2-.5,r=Math.floor(i),o=Math.floor(n),a=i-r,l=n-o,c=this.height,h=(1-a)**3/6,u=(3*a*a*a-6*a*a+4)/6,p=a*a*a/6,d=1-h-u-p,f=(1-l)**3/6,x=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,g=1-f-x-m,v=w=>w<0?0:w>Re-1?Re-1:w,_=v(r-1),b=v(r),M=v(r+1),S=v(r+2),y=w=>(w=v(w)*Re,c[w+_]*h+c[w+b]*u+c[w+M]*d+c[w+S]*p);return y(o-1)*f+y(o)*x+y(o+1)*g+y(o+2)*m}surface(t,e,i){let n=Math.min(Re-2,Math.max(0,t/2-.5)),r=Math.min(Re-2,Math.max(0,e/2-.5)),o=n|0,a=r|0,l=n-o,c=r-a,h=this.mask,u=(a*Re+o)*4+i;return((h[u]*(1-l)+h[u+4]*l)*(1-c)+(h[u+Re*4]*(1-l)+h[u+Re*4+4]*l)*c)/255}rnd(t,e,i){return this.rand[(((e&255)<<8)+(t&255))*4+i]/255}detail(t,e){let i=0,n=this.surface(t,e,1);n>.01&&(i+=n*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-n);i+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)i+=$y(a,t,e);return i}noise(t,e){let i=Math.floor(t),n=Math.floor(e),r=t-i,o=e-n;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(i,n,2),l=this.rnd(i+1,n,2),c=this.rnd(i,n+1,2),h=this.rnd(i+1,n+1,2);return(a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o)*2-1}mogul(t,e){let n=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let u=o-1;u<=o+1;u++){let p=(u&1)*.5,d=Math.floor(n-p+.5);for(let f=d-1;f<=d+1;f++){let x=f+p+(this.rnd(f,u,0)-.5)*.42,m=u+(this.rnd(f,u,1)-.5)*.42,g=n-x,v=(r-m)*.866,_=Math.sqrt(g*g+v*v);_<a?(l=a,a=_):_<l&&(l=_)}}let c=Math.min(1,(l-a)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,i=.5,n=[0,1,0]){let r=(this.y(t-i,e)-this.y(t+i,e))/(2*i),o=(this.y(t,e-i)-this.y(t,e+i))/(2*i),a=1/Math.sqrt(r*r+o*o+1);return n[0]=r*a,n[1]=a,n[2]=o*a,n}slope(t,e,i=6){return[(this.base(t+i,e)-this.base(t-i,e))/(2*i),(this.base(t,e+i)-this.base(t,e-i))/(2*i)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,i=32){let n=null,r=i*i;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-i||t>a[2]+i||e<a[1]-i||e>a[3]+i))for(let l=1;l<o.line.length;l++){let c=Zy(t,e,o.line[l-1],o.line[l]);c<r&&(r=c,n=o)}}return n}addJump(t,e,i){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,w:4.5+e*.6,...i,down:e*5}),this.jumps.push(t);let n=Math.hypot(Math.max(t.up,t.flat+t.down),t.w+2);for(let r=t.x-n>>5;r<=t.x+n>>5;r++)for(let o=t.z-n>>5;o<=t.z+n>>5;o++){let a=r*1024+o;this.near.has(a)||this.near.set(a,[]),this.near.get(a).push(t)}}placePark(t){t.line&&!this.run(t.run)&&this.info.runs.push({name:t.run,d:t.d,m:0,line:t.line});let e=this.run(t.run);if(!e)return;let i=e.line;this.base(...i[0])<this.base(...i.at(-1))&&(i=[...i].reverse());let n=f=>{let x=Be(i,f-8),m=Be(i,f+8),g=Math.hypot(m[0]-x[0],m[1]-x[1])||1;return[(m[0]-x[0])/g,(m[1]-x[1])/g]},r=(f,x)=>{let m=Be(i,f),g=n(f);return[m[0]-g[1]*x,m[1]+g[0]*x]},o=this.mask,a=t.wide||26;for(let f=Math.max(9,t.from-40);f<t.to+40;f+=1.5)for(let x=-a-4;x<=a+4;x+=1.5){let[m,g]=r(f,x),v=((g>>1)*Re+(m>>1))*4,_=1-Hp(a-2,a+4,Math.abs(x));o[v+2]=Math.max(o[v+2],255*_*(1-o[v]/255)),o[v+1]*=1-_}let l=t.lines.map(([f,x])=>{let{h:m,gap:g}=sf[f],v=[];for(let _=t.from;_<t.to;){let b=m[0]+(m[1]-m[0])*(_-t.from)/(t.to-t.from),[M,S]=r(_,x),y=r(_-b*3.1,x),w=r(_+b*7.2,x),A=Math.hypot(w[0]-y[0],w[1]-y[1]),E=(w[0]-y[0])/A,P=(w[1]-y[1])/A,N=U=>{let k=this.slope(U[0],U[1],6);return-(k[0]*E+k[1]*P)},R=U=>{let k=this.slope(U[0],U[1],6);return Math.abs(k[0]*P-k[1]*E)},F=[M+E*b*5,S+P*b*5],O=N(y)>.08&&N([M,S])>.1&&N([M,S])<.4&&N(F)>.13&&N(F)<.42&&R([M,S])<.16&&R(F)<.16&&this.surface(M,S,2)>.7;for(let U=-b*3.1-14;U<b*7.2+14&&O;U+=4){let k=M+E*U,q=S+P*U,T=6.5+b*.6;this.eachTree(k,q,T,L=>{Math.hypot(this.tx[L]-k,this.tz[L]-q)<T&&(O=!1)})}if(O){let U={x:M,z:S,dx:E,dz:P,run:t.run,park:t.name,size:f};this.addJump(U,b),v.push(U),_+=g}else _+=4}return{size:f,off:x,jumps:v}}).filter(f=>f.jumps.length);if(!l.length)return;let c=Math.max(4,t.from-34),h=Be(i,c),u=n(c),p=f=>[h[0]-u[1]*f,h[1]+u[0]*f],d=[h];for(let f=c+15;f<t.to+30;f+=15)d.push(Be(i,f));this.parks.push({...t,spot:r,lines:l,line:d,at:c,dir:u,posts:[p(-7),p(7)],start:Be(i,Math.max(1,c-14))})}housesNear(t,e){if(!this.houses){this.houses=new Map;for(let i of this.info.buildings){let n=[i.p.reduce((r,o)=>r+o[0],0)/i.p.length,i.p.reduce((r,o)=>r+o[1],0)/i.p.length];for(let r=n[0]-60>>7;r<=n[0]+60>>7;r++)for(let o=n[1]-60>>7;o<=n[1]+60>>7;o++){let a=r*1024+o;this.houses.has(a)||this.houses.set(a,[]),this.houses.get(a).push(i)}}}return this.houses.get((t>>7)*1024+(e>>7))||[]}postHit(t,e,i=0){for(let n of this.parks)for(let r of n.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+i)return[r[0],r[1],.4+i,o]}return null}railsNear(t,e){return this.railsAt.get((t>>5)*1024+(e>>5))||Yy}railHit(t,e,i=0){for(let n of this.railsNear(t,e)){let[r,o]=Qs(n,t,e);if(r>-n.ramp.up&&r<n.len&&Math.abs(o)<n.k.wide+i)return n}return null}placeJumps(){for(let e of Si.parks)this.placePark(e);let t=Si.jumps;for(let[e,i]of t){let n=this.run(e);if(!n)continue;let r=Ji(n.line);i.forEach((o,a)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=Be(n.line,o*r+c),[u,p]=this.slope(h[0],h[1],8),d=Math.hypot(u,p);if(d<.14||d>.5)continue;let f=-u/d,x=-p/d,m=h[0]+x*7,g=h[1]-f*7,v=!0;for(let b=-20;b<45&&v;b+=6)this.eachTree(m+f*b,g+x*b,5,M=>{Math.hypot(this.tx[M]-m-f*b,this.tz[M]-g-x*b)<5&&(v=!1)});this.jumps.some(b=>Math.hypot(b.x-m,b.z-g)<60)&&(v=!1);let _=this.surface(m,g,2)-Math.abs(d-.3)*2;v&&(!l||_>l.score)&&(l={x:m,z:g,dx:f,dz:x,score:_,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}for(let e of this.parks)e.rails&&(e.rails={...e.rails,all:kp(this,e,e.spot)})}};function $y(s,t,e){let i=t-s.x,n=e-s.z,r=i*s.dx+n*s.dz,o=Math.abs(i*-s.dz+n*s.dx);if(r<-s.up||r>s.flat+s.down||o>s.w+1.6)return 0;let a;if(r<=0){let l=1+r/s.up;a=s.h*l*l}else if(r<.5)a=s.h*(1-r*.5);else if(r<s.flat)a=s.h*.75;else{let l=(r-s.flat)/s.down;a=s.h*.75*(1-l*l*(3-2*l))}return a*(1-Hp(s.w,s.w+1.6,o))}function Zy(s,t,e,i){let n=i[0]-e[0],r=i[1]-e[1],o=n*n+r*r,a=o?((s-e[0])*n+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(s-e[0]-n*a)**2+(t-e[1]-r*a)**2}var Ji=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function Be(s,t){for(let e=1;e<s.length;e++){let i=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=i||e===s.length-1){let n=i?Math.min(1,Math.max(0,t/i)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*n,s[e-1][1]+(s[e][1]-s[e-1][1])*n]}t-=i}return s[0]}var We=`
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
`,Jn=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,Wp=`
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
`;var Wr="#f3f6fb",Wc="#22384a",Ns={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Vista House":{wall:"#5f574a",trim:"#3d5f80",roof:"#2b5a88",seam:"#234c75",doors:"#5a4a3c",gableGlass:1,lower:1,parts:[{at:[3,12,-16.8,-2],along:"v",rise:4.1},{at:[6,17.1,-11,-2],along:"u",rise:3.9},{at:[-14.9,-6,-16.8,-3],along:"v",rise:4.1},{at:[-5.5,5.5,5,16.8],along:"v",rise:4.3}]},"Pioneer Crossing":{wall:"#8a4a2c",trim:"#4c2a20",roof:"#54524f",doors:"#7c2f22",stone:1,tight:1,tall:1,parts:[{at:[-23,22.7,-18.8,18.8],hi:"+v",rise:5.2,struts:1},{at:[-28.5,-23,-18.8,5.6],hi:"+u",rise:1.3},{at:[22.7,28.5,-18.8,5.2],hi:"-u",rise:1.3}]},Aerie:{wall:"#c5852f",trim:"#2d2e31",roof:"#3a3b3e",rafter:"#d79a3e",doors:"#a93a24",tight:1,tall:1,lower:1,parts:[{at:[-24,19.6,-17.7,0],hi:"-v",rise:3.2},{at:[-23.2,-6,.2,16.4],hi:"+v",rise:3}]},"The Overlook":{wall:"#6a4c33",trim:"#33402f",roof:"#4d5a50",doors:"#6d2f1c",stone:1,bare:.25,lower:1,parts:[{at:[-16.3,16.3,-14.1,1.7],along:"u",rise:3.7},{at:[-11.3,-4.8,-6,9.6],along:"v",rise:2.4},{at:[-4.8,2.7,-6,14.1],along:"v",rise:3,glass:1},{at:[5,15,-6,8.9],along:"v",rise:3.2}]},"TenMile Station":{wall:"#59402b",trim:"#2a1d14",roof:"#6b4433",doors:"#6d2f1c",stone:1,bare:.3,lower:1,parts:[{at:[-16,16,-14.7,14.7],along:"u",rise:5.4},{at:[1,12,-14.9,14.9],along:"v",rise:4.3,glass:1}]},"Flyer's":{wall:"#6e4d31",trim:"#2f3b30",roof:"#4b5148",pitch:.62,stone:1,bare:.2,doors:"#7a2f1f"},"Koko's Hut":{wall:"#5c4630",trim:"#2b2119",roof:"#5a4a3e",pitch:.46,stone:1,bare:.3,front:1,doors:"#6d2f1c",lower:1},"T-Rex Grill":{wall:"#4f5a43",trim:"#33271d",roof:"#5a4638",pitch:.7,bare:.3,doors:"#b5622a"},"Summit House":{wall:"#6b4b32",trim:"#2c2a22",roof:"#4a5550",doors:"#7a2f1f",stone:1,bare:.2,lower:1,parts:[{at:[-15.8,25.5,3,21.2],along:"u",rise:4.8},{at:[-15.9,-5.4,-12,12],along:"v",rise:3.3},{at:[-25.5,-2.6,-21,-12],along:"u",rise:2.8},{at:[5.8,14.9,-7.1,9],along:"v",rise:3.2,glass:1}]},"Timber Ridge Lodge":{wall:"#7d5230",trim:"#3a2616",roof:"#5b4034",doors:"#274a35",stone:1,bare:.25,lower:1,parts:[{at:[-2.7,33.5,14.2,33.4],along:"u",rise:5.2},{at:[-.7,15.8,-5,17],along:"v",rise:4.2},{at:[-12,11,-20,-5],along:"u",rise:4,glass:1},{at:[-30,-10,-31,-18],along:"u",rise:3.4,glass:1}]},"Labonte's Smokehouse BBQ":{wall:"#7b3324",trim:"#2b211b",roof:"#4c4a48",pitch:.6,stone:1,bare:.25,front:1,doors:"#d9a441"},"Mountain House Lodge":{wall:"#80694c",trim:"#33291f",roof:"#48584f",doors:"#6d2f1c",stone:1,bare:.2,parts:[{at:[-33.9,33.9,-18.5,0],along:"u",rise:5},{at:[-6.3,6.3,-31.4,-5],along:"v",rise:3.8,glass:1},{at:[-17.5,-9.2,7,31.4],along:"v",rise:2.6}]},"Union Creek":{wall:"#8b7455",trim:"#3d3024",roof:"#56604f",pitch:.4,stone:1,cross:1,bare:.2,doors:"#6d2f1c",lower:1},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},qr={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45},qp=[["#6b4a30","#33261b","#4e5a50"],["#8a6b48","#3b2c20","#5b5753"],["#59493a","#2c2520","#6a4433"],["#7d3f2b","#33241c","#4f4d4b"],["#6f7466","#38352c","#4d5358"],["#a08a68","#4a3827","#5b5f58"]].map(([s,t,e])=>({...qr,wall:s,trim:t,roof:e,town:1,pitch:.7})),Jy=(s,t,e)=>{let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++)s[n][1]>e!=s[r][1]>e&&t<(s[r][0]-s[n][0])*(e-s[n][1])/(s[r][1]-s[n][1])+s[n][0]&&(i=!i);return i};function Ky(s){let t=0,e=1,i=0;s.forEach((d,f)=>{let x=s[(f+1)%s.length],m=Math.hypot(x[0]-d[0],x[1]-d[1]);m>t&&(t=m,e=(x[0]-d[0])/m,i=(x[1]-d[1])/m)});let n=s.map(d=>d[0]*e+d[1]*i),r=s.map(d=>-d[0]*i+d[1]*e),o=[Math.min(...n),Math.max(...n)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],c=a[1]-a[0],h=(o[0]+o[1])/2,u=(a[0]+a[1])/2,p=[h*e-u*i,h*i+u*e];return c>l&&([l,c]=[c,l],[e,i]=[-i,e]),{c:p,dx:e,dz:i,l,w:c}}var Xp=(s,t)=>{let e=new Vi;return e.moveTo(-s/2,0),e.lineTo(s/2,0),e.lineTo(0,t),e.closePath(),new _n(e)};function pa(s,t,e,i,n={}){let r=[],o=_t(s.c[0],t,s.c[1],0,Math.atan2(-s.dz,s.dx)),a=(x,m,...g)=>r.push([x,m,o.clone().multiply(_t(...g))]),l=n.over??.9,c=s.w/2,h=Math.atan2(e,c),u=Math.hypot(c,e)+l,p=s.l+(n.end??1)*2,d=u/2,f=i.bare??.12;for(let x of[-1,1]){let m=(g,v,_,b,M=0)=>a(g,v,M,e-Math.sin(h)*_+Math.cos(h)*b,x*(Math.cos(h)*_+Math.sin(h)*b),x*h,0,0);m(Q(p,.16,u),i.roof,d,.08),m(Q(p+.1,.26,.14),i.trim,u,.02);for(let g of[-1,1])m(Q(.12,.34,u),i.trim,d,.02,g*p/2);if(i.seam){for(let g=-p/2+.3;g<p/2;g+=.55)m(Q(.05,.08,u),i.seam,d,.18,g);m(Q(p*.5,.12,u*.2),Wr,u*.88,.2,x*p*.16)}else if(n.metal){for(let g=-p/2+.5;g<p/2;g+=.62)m(Q(.05,.07,u),"#8f979d",d,.18,g);m(Q(p*.96,.16,u*.16),Wr,u*.09,.22),m(Q(p*.5,.13,u*.3),Wr,u*.82,.2,x*p*.18);for(let g=-p/2+4;g<p/2-3;g+=4.4)m(Q(1.5,.9,1.5),"#6f777d",u*.62,.35,g),m(Q(1.15,.1,1),Wc,u*.62,.83,g)}else if(m(Q(p*.98,.26,u*(1-f)),Wr,u*(1-f)/2,.26),f>.2)for(let g=0;g<3;g++)m(Q(p*.16,.2,u*f*.8),Wr,u*(1-f*.55),.24,(g-1+(x>0?.25:-.2))*p*.3)}for(let x of[-1,1]){let m=x*(s.l/2+.02),g=Xp(s.w,e);a(g,i.wall,m,0,0,0,Math.PI/2,0);let v=Math.max(2,Math.floor(e/.42));for(let _=1;_<v;_++){let b=s.w*(1-_/v);a(Q(.05,.035,b),i.trim,m+x*.02,e*_/v,0)}if(n.glass||i.gableGlass){let _=s.w*.62,b=e*.72;a(Xp(_,b),Wc,m+x*.07,e*.08,0,0,Math.PI/2,0);for(let M=-2;M<=2;M++){let S=M*_/5,y=b*(1-Math.abs(S)/(_/2));y>.2&&a(Q(.1,y,.1),i.trim,m+x*.1,e*.08+y/2,S)}a(Q(.1,.12,_),i.trim,m+x*.1,e*.08,0),a(Q(.1,.1,_*.55),i.trim,m+x*.1,e*.08+b*.45,0)}else e>1.7&&(a(Q(.08,.8,1.1),Wc,m+x*.05,e*.34,0),a(Q(.06,1,1.3),i.trim,m+x*.02,e*.34,0))}return r}function jy(s,t,{at:[e,i,n,r],hi:o,rise:a,struts:l},c){let h=[],u={"+v":[s.dx,s.dz],"-v":[-s.dx,-s.dz],"+u":[s.dz,-s.dx],"-u":[-s.dz,s.dx]}[o],p=(e+i)/2,d=(n+r)/2,f=o[1]==="v",x=f?i-e:r-n,m=f?r-n:i-e,g=_t(s.c[0]+p*s.dx-d*s.dz,t,s.c[1]+p*s.dz+d*s.dx,0,Math.atan2(-u[1],u[0])),v=(A,E,...P)=>h.push([A,E,g.clone().multiply(_t(...P))]),_=Math.atan2(a,m),b=l?3:a>2?1.6:.5,M=.8,S=Math.hypot(m,a)+b+M,y=(A,E,P,N=0,R=0)=>{let F=(b-M)/2+N;v(A,E,R,a/2+Math.sin(_)*F+Math.cos(_)*P,Math.cos(_)*F-Math.sin(_)*P,-_)},w=c.rafter||c.trim;y(Q(x+1.6,.2,S),c.roof,.3),y(Q(x+1.4,.26,S-.5),Wr,.5,-.2),y(Q(x+1.7,.5,.16),c.trim,.22,S/2);for(let A of[-1,1])y(Q(.16,.5,S),c.trim,.22,0,A*(x/2+.8));if(v(Q(x,a,.16),c.wall,0,a/2,m/2),a>2){let A=Math.max(2,Math.round(x/3.2)),E=x/A;for(let P=0;P<A;P++){let N=-x/2+(P+.5)*E;v(Q(E-.7,a-.75,.1),Wc,N,a/2-.05,m/2+.1);for(let R of[-.5,0,.5])v(Q(.1,a-.75,.14),c.trim,N+R*(E-.7),a/2-.05,m/2+.14);for(let R of[.33,a/2,a-.43])v(Q(E-.6,.1,.14),c.trim,N,R,m/2+.14)}for(let P=0;P<=A;P++){let N=-x/2+P*E;if(y(Q(.2,.3,b+1.2),w,.02,S/2-(b+1.2)/2,N),l){let R=b-.7,F=a+R*Math.tan(_)-.1,O=F+2.4;v(Q(.26,Math.hypot(O,R),.26),c.trim,N,F-O/2,m/2+.1+R/2,Math.atan2(R,O))}}}for(let A of[-1,1]){let E=new Vi;E.moveTo(-m/2,0),E.lineTo(m/2,0),E.lineTo(m/2,a),E.closePath(),v(new _n(E),c.wall,A*x/2,0,0,0,-Math.PI/2);for(let P=.4;P<a;P+=.42){let N=-m/2+m*P/a;v(Q(.05,.035,m/2-N),c.trim,A*(x/2+.02),P,(N+m/2)/2)}}return h}function Qy(s,t,e,i,n){let r=t>0?1:-1;s.forEach((o,a)=>{let l=s[(a+1)%s.length],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<13)return;let h=(l[0]-o[0])/c,u=(l[1]-o[1])/c,p=u*r,d=-h*r,f=Math.max(1,Math.round(c/24)),x=Math.min(14,c/f*.62),m=8;for(let g=0;g<f;g++){let v=(g+.5)*c/f,_=o[0]+h*v,b=o[1]+u*v;Jy(s,_-p*(m+1),b-d*(m+1))&&n.push(...pa({c:[_-p*(m/2-.3),b-d*(m/2-.3)],dx:p,dz:d,l:m,w:x},e,x/2*.95,i,{over:.6,end:.5}))}})}var t_=(s,t,e,i)=>{if(e.hi)return jy(s,t,e,i);let[n,r,o,a]=e.at,l=(n+r)/2,c=(o+a)/2,h=[s.c[0]+l*s.dx-c*s.dz,s.c[1]+l*s.dz+c*s.dx],u=e.along==="v";return pa({c:h,dx:u?-s.dz:s.dx,dz:u?s.dx:s.dz,l:u?a-o:r-n,w:u?r-n:a-o},t,e.rise,i,{glass:e.glass,over:.8,end:.9})};function qc(s,t,e){let i=!Ns[s]&&Si.village,n=Ns[s]||(i?qp[Math.abs(Math.round(t[0][0]*7+t[0][1]*13))%qp.length]:qr),r=Ky(t),o=[];if(n.parts){for(let c of n.parts)o.push(...t_(r,e,c,n));return{k:n,f:r,out:o,flat:!0}}if(n.aframe){let c=n.aframe,h=c.to[0]-c.from[0],u=c.to[1]-c.from[1],p=Math.hypot(h,u),d=h/p,f=u/p,x=p+c.back,m=(p-c.back)/2,g=[c.from[0]+d*m-f*-c.wide/2*1,c.from[1]+f*m+d*-c.wide/2*1];return o.push(...pa({c:g,dx:d,dz:f,l:x,w:c.wide},e-.1,c.rise,n,{metal:1,glass:1,over:.5,end:.7})),{k:n,f:r,out:o,flat:!0}}if(!Ns[s]){let c=0;if(t.forEach((h,u)=>{let p=t[(u+1)%t.length];c+=h[0]*p[1]-p[0]*h[1]}),Math.abs(c)/2<r.l*r.w*.8||r.w>22)return i&&Qy(t,c,e,n,o),{k:n,f:r,out:o,flat:!0,plain:!0}}let a=r.w/2*n.pitch;o.push(...pa(r,e,a,n));let l=_t(r.c[0],e,r.c[1],0,Math.atan2(-r.dz,r.dx));if(n.cross||n.middle||n.front){let c=n.front?r.l*.34:n.cross?r.l*.42:6.4,h=Math.min(a*.95,c/2*(n.front?.42:.8)),u={c:r.c,dx:-r.dz,dz:r.dx,l:r.w+1.6,w:c};o.push(...pa(u,e,h,{...n,wall:n.middle||n.wall,bare:.1},{over:.6,end:.9}))}return{k:n,f:r,out:o,flat:!1,rise:a,R:l}}function Ui(s,t,e={}){return new de({glslVersion:Me,side:e.side??Wn,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${se}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${We}${Jn} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var e_=(s,t)=>{let e=new Se(t).getRGB({},Ni),i=s.attributes.position.count,n=new Float32Array(i*3);for(let r=0;r<i;r++)n.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new ei(n,3)),s};function Ve(s){let t=[],e=[],i=[],n=[];for(let[o,a,l]of s){o=o.clone(),l&&o.applyMatrix4(l),e_(o,a);let c=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),i.push(...o.attributes.color.array);let h=o.attributes.position.count;if(o.index)for(let u of o.index.array)n.push(u+c);else for(let u=0;u<h;u++)n.push(u+c)}let r=new Pe;return r.setAttribute("position",new te(t,3)),r.setAttribute("normal",new te(e,3)),r.setAttribute("color",new te(i,3)),r.setIndex(n),r}var _t=(s,t,e,i=0,n=0,r=0)=>new Kt().compose(new H(s,t,e),new Ce().setFromEuler(new oi(i,n,r)),new H(1,1,1)),Q=(s,t,e)=>new As(s,t,e),we=(s,t,e,i=10)=>new cs(s,t,e,i);function Yp(s,t,e,i={}){let r=new Set;for(let v of[...s.info.runs,...s.info.lifts])for(let _=1;_<v.line.length;_++){let b=v.line[_-1],M=v.line[_],S=Math.ceil(Math.hypot(M[0]-b[0],M[1]-b[1])/60)||1;for(let y=0;y<=S;y++){let w=(b[0]+(M[0]-b[0])*y/S)/60|0,A=(b[1]+(M[1]-b[1])*y/S)/60|0;for(let E=-1;E<=1;E++)for(let P=-1;P<=1;P++)r.add((w+E)*1e3+A+P)}}let o=[],a=[],l=(v,_,b,M)=>{o.push(...v,..._,...b);for(let S=0;S<3;S++)a.push(...M)},c=(v,_,b,M,S)=>{l(v,_,b,S),l(v,b,M,S)},h=[.45,.43,.41],u=[.16,.22,.28],p=v=>new Se(v).getRGB({},Ni),d=v=>{let _=p(v);return[_.r,_.g,_.b]},f=[];for(let v of s.info.buildings){if(i[v.name])continue;let _=v.p,b=_.length,M=v.y-3,S=v.y+v.h,y=0;for(let N=0;N<b;N++)y+=_[N][0]*_[(N+1)%b][1]-_[(N+1)%b][0]*_[N][1];let w=y<0?_:[..._].reverse(),A=Ns[v.name]||_.some(N=>r.has((N[0]/60|0)*1e3+(N[1]/60|0))),E=A?qc(v.name,_,S):{k:qr,out:[],plain:!0},P=d(E.k.wall);if(f.push(...E.out),E.plain){let N=w.reduce((k,q)=>k+q[0],0)/b,R=w.reduce((k,q)=>k+q[1],0)/b,F=w.map(k=>{let q=Math.hypot(k[0]-N,k[1]-R);return[k[0]+(k[0]-N)/q*.9,k[1]+(k[1]-R)/q*.9]}),O=[.95,.96,.98],U=Yi.triangulateShape(F.map(k=>new Pt(k[0],k[1])),[]);for(let k of U)l(...k.map(q=>[F[q][0],S+.5,F[q][1]]),O);F.forEach((k,q)=>{let T=F[(q+1)%b];c([k[0],S-.15,k[1]],[k[0],S+.5,k[1]],[T[0],S+.5,T[1]],[T[0],S-.15,T[1]],O)})}w.forEach((N,R)=>{let F=w[(R+1)%b],O=Math.hypot(F[0]-N[0],F[1]-N[1]),U=(F[0]-N[0])/O,k=(F[1]-N[1])/O,q=k*.16,T=-U*.16,L=E.k.town&&v.h>9?4.2:1.1,W=($,et,V=0)=>[N[0]+U*$+q*V,et,N[1]+k*$+T*V];if(c(W(0,M),W(0,v.y+L),W(O,v.y+L),W(O,M),E.k.town?[.52,.46,.38]:h),c(W(0,v.y+L),W(0,S),W(O,S),W(O,v.y+L),P),E.k.town){let $=Math.atan2(-k,U);for(let et=v.y+L;et<S-1;et+=3)f.push([Q(O,.24,.3),E.k.trim,_t((N[0]+F[0])/2,et,(N[1]+F[1])/2,0,$)])}for(let $=v.y+1.5;$+1.5<S;$+=3)for(let et=1.2;et+1.6<O;et+=2.8)for(let V of[-1,1]){let K=[W(et,$,V),W(et,$+1.4,V),W(et+1.7,$+1.4,V),W(et+1.7,$,V)];c(...K,u);let st=et+.85,J=N[0]+U*st+q*V,ht=N[1]+k*st+T*V,mt=Math.atan2(-k,U);if(V>0&&A)for(let[Et,wt,bt,Ht]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])f.push([Q(Et,wt,.14),E.k.trim,_t(J+U*bt,$+Ht,ht+k*bt,0,mt)])}if(A&&f.push([Q(.22,S-v.y+.4,.22),E.k.trim,_t(N[0],(S+v.y)/2,N[1])]),E.k.middle&&O>15){let $=O/2,et=Math.atan2(-k,U),V=(K,st)=>_t(N[0]+U*$+k*.06*K,st,N[1]+k*$-U*.06*K,0,et);for(let K of[-1,1]){f.push([Q(6.2,S-v.y,.3),E.k.middle,V(K*3,(S+v.y)/2)],[Q(4.4,S-v.y-2.2,.36),"#22384a",V(K*3.4,(S+v.y)/2+.6)]);for(let st of[-1.5,0,1.5])f.push([Q(.16,S-v.y-2.2,.46),E.k.trim,V(K*3.4,(S+v.y)/2+.6).multiply(_t(st,0,0))])}}if(E.k.porch&&O>14){let $=O/2,et=Math.atan2(-k,U),V=(K,st,J)=>_t(N[0]+U*($+K)-k*-st,J,N[1]+k*($+K)+U*-st,0,et);for(let K of[-1,1]){for(let st of[-5,-1.7,1.7,5])f.push([Q(.34,3.1,.34),E.k.porch,V(st,K*2.2,v.y+1.55)]);f.push([Q(11,.3,2.6),E.k.porch,V(0,K*1.1,v.y+3.2)],[Q(11.4,.22,2.9),"#f3f6fb",V(0,K*1.15,v.y+3.46)],[Q(10.6,.12,.12),E.k.porch,V(0,K*2.2,v.y+1.05)])}}})}let x=new Pe;x.setAttribute("position",new te(o,3)),x.setAttribute("color",new te(a,3)),x.computeVertexNormals();let m=new $e;if(m.add(new le(x,Ui(t,e,{side:pe}))),m.children[0].frustumCulled=!1,f.length){let v=new le(Ve(f),Ui(t,e,{side:pe}));v.frustumCulled=!1,m.add(v)}let g=[];for(let v of s.jumps)for(let _ of[-1,1])for(let[b,M]of[[0,"#e8581c"],[-v.up,"#1c62e8"]]){let S=v.x+v.dx*b-v.dz*_*(v.w+1.2),y=v.z+v.dz*b+v.dx*_*(v.w+1.2);g.push([we(.035,.035,2,6),M,_t(S,s.y(S,y)+.8,y)])}if(g.length){let v=new le(Ve(g),Ui(t,e));v.frustumCulled=!1,m.add(v)}return m}var Dn=.54,Xr=3.12,Jr=3.55,ni=2.9,fn=3.72,Yr=(s,t,e)=>new H(s,t,e),ga=(s,t,e=14,i=7)=>new Ko(new Lr(s.map(n=>Yr(...n)),!1,"catmullrom",.35),e,t,i),$r=(s,t,e,i=.03)=>{let n=new Vi,r=s/2-i,o=t/2-i;n.moveTo(-r,-o-i),n.lineTo(r,-o-i),n.quadraticCurveTo(r+i,-o-i,r+i,-o),n.lineTo(r+i,o),n.quadraticCurveTo(r+i,o+i,r,o+i),n.lineTo(-r,o+i),n.quadraticCurveTo(-r-i,o+i,-r-i,o),n.lineTo(-r-i,-o),n.quadraticCurveTo(-r-i,-o-i,-r,-o-i);let a=new hs(n,{depth:e-i,bevelEnabled:!0,bevelSize:i*.5,bevelThickness:i*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-i)/2),a},Je="#a3abb0",Kn="#2a2e32",Zr="#23272c",rf="#e2b117";function i_(s,t){let e=s*Dn,i=e/2+.05,n=-Xr,r=[];if(r.push([Q(.13,.15,t?.62:.34),Kn,_t(0,-.02,0)],[we(.05,.05,.3,8),Je,_t(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([we(.07,.07,.05,10),"#111",_t(.12,.06,o,0,0,Math.PI/2)]);r.push([ga([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),Je]),r.push([ga([[-i,n+.02,-.12],[-i,n+.05,.2],[-i,n+.55,.28],[-i,-2,.27],[-i+.14,-1.82,.25],[0,-1.8,.24],[i-.14,-1.82,.25],[i,-2,.27],[i,n+.55,.28],[i,n+.05,.2],[i,n+.02,-.12]],.032,60,7),Je]),r.push([Q(e+.1,.05,.05),Je,_t(0,n-.1,.12)],[Q(e+.1,.05,.05),Je,_t(0,n-.1,-.22)],[Q(e+.06,.05,.04),Je,_t(0,n+.62,.32)]);for(let o=0;o<s;o++){let a=(o-(s-1)/2)*Dn;r.push([$r(Dn-.05,.09,.46),Zr,_t(a,n-.045,-.1,.05)],[$r(Dn-.05,.56,.08),Zr,_t(a,n+.34,.27,-.16)],[$r(Dn-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",_t(a,n+.53,.245,-.16)])}return Ve(r)}var n_=s=>{let t=s*Dn,e=-Xr;return Ve([[Q(.07,1.8,.07),Je,_t(.12,-.9,.1)],[Q(t+.1,.05,.05),Je,_t(0,-1.82,.25)],...[-1,1].map(i=>[Q(.05,1.35,.05),Je,_t(i*(t/2+.05),e+.66,.25)]),[Q(t,.09,.46),Zr,_t(0,e-.04,-.1)],[Q(t,.56,.08),Zr,_t(0,e+.34,.27,-.16)]])},af={w:4*Dn+.22,z0:-1.86,z1:.52,y0:-3.66,y1:-1.46},ma="#1f4a78";function $p(s){let{w:t,z0:e,z1:i,y0:n,y1:r}=af,o=i-e,a=(e+i)/2,l=t/2,c=n+.84,h=[[ga([[.12,-.06,0],[.3,-.22,0],[.33,-.7,-.1],[.2,-1.1,a*.7],[0,r+.05,a]],.05,18,8),Je],[Q(.13,.15,.62),Kn,_t(0,-.02,0)]];if(h.push([$r(t+.06,.2,o+.06,.09),"#dfe5e9",_t(0,r+.04,a)],[Q(t,.1,o),Kn,_t(0,n+.05,a)]),s)return h.push([Q(t,c-n,o),ma,_t(0,(n+c)/2,a)],[Q(t-.05,r-c,o-.05),"#16222c",_t(0,(r+c)/2,a)]),Ve(h);let u=(n+c)/2,p=c-n;for(let f of[e,i])h.push([Q(t,p,.05),ma,_t(0,u,f)],[Q(t,.05,.07),Je,_t(0,c,f)]);h.push([Q(.05,p,o),ma,_t(-l,u,a)],[Q(.07,.05,o),Je,_t(-l,c,a)]);let d=(o-tr)/2;for(let f of[-1,1]){let x=a+f*(tr+d)/2;h.push([Q(.05,p,d),ma,_t(l,u,x)],[Q(.07,.05,d),Je,_t(l,c,x)],[Q(.07,r-n,.07),Je,_t(l,(n+r)/2,a+f*tr/2)]);for(let m of[-l,l])h.push([Q(.08,r-n,.08),Je,_t(m,(n+r)/2,a+f*o/2)])}for(let[f,x]of[[-.1,1],[a*2+.1,-1]])h.push([Q(t-.12,.09,.46),Zr,_t(0,-Xr-.045,f)],[Q(t-.12,.5,.07),Zr,_t(0,-Xr+.3,f+x*.36,x*-.12)],[Q(t-.12,.4,.05),"#59636b",_t(0,-Xr-.28,f+x*.16)]);for(let f of[n+.25,c+.1])h.push([Q(.16,.05,.62),Kn,_t(-l-.1,f,a)]);for(let[f,x]of["#d9431e","#2a75c9","#f1b62c","#3aa06b"].entries())h.push([Q(.03,1.75,.09),x,_t(-l-.12,n+1.05,a-.24+f*.16)]);return Ve(h)}var tr=.92,s_=()=>{let{w:s,z0:t,z1:e,y0:i,y1:n}=af,r=(t+e)/2,o=s/2+.05;return Ve([[Q(.04,.82,tr),ma,_t(o,i+.42,r)],[Q(.05,.06,tr),Je,_t(o,n-.05,r)],...[-1,1].map(a=>[Q(.05,n-i-.06,.06),Je,_t(o,(i+n)/2,r+a*(tr/2-.03))])])},r_=()=>{let{w:s,z0:t,z1:e,y0:i,y1:n}=af,r=i+.84,o=n-r,a=(r+n)/2,l=(t+e)/2;return Ve([[Q(s,o,.01),"#fff",_t(0,a,t)],[Q(s,o,.01),"#fff",_t(0,a,e)],[Q(.01,o,e-t),"#fff",_t(-s/2,a,l)],[Q(.01,o,e-t),"#fff",_t(s/2,a,l)]])},Zp=s=>s.kind==="gondola"?"g":[2,4,6].includes(s.seats)?s.seats:4;function o_(s){let t=s*Dn,e=t/2-.02,i=[[ga([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),Kn]];for(let n=0;n<s;n+=2){let r=(n-(s-1)/2)*Dn+Dn/2,o=s===2?0:r;i.push([ga([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),Kn],[we(.02,.02,s===2?.8:.86,6),Kn,_t(o,-1,-.6,0,0,Math.PI/2)])}return Ve(i)}function Jp(s){let t=[[Q(ni*2+.5,.34,.36),Je,_t(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([Q(.16,.5,3.2),Kn,_t(e*(ni-.1),-.45,0)]);return Ve(t)}for(let e of[-1,1]){let i=e*ni;t.push([Q(.1,.16,3),"#7d868c",_t(i-e*.13,-.52,0)],[Q(.12,.42,.5),Je,_t(i-e*.13,-.7,0)]);for(let n of[-1,1])t.push([Q(.08,.12,1.25),"#6b747a",_t(i-e*.11,-.36,n*.82)]);for(let n=0;n<6;n++){let r=(n-2.5)*.53;t.push([we(.215,.215,.07,18),"#17191b",_t(i,-.24,r,0,0,Math.PI/2)],[we(.15,.15,.09,12),"#9aa3a9",_t(i,-.24,r,0,0,Math.PI/2)])}t.push([Q(.42,.03,3.6),"#868f95",_t(i-e*.52,-.92,0)]);for(let n of[-.45,0])t.push([Q(.03,.03,3.6),rf,_t(i-e*.73,n,0)]);for(let n of[-1.78,0,1.78])t.push([Q(.03,.95,.03),rf,_t(i-e*.73,-.45,n)]);t.push([Q(.11,1.75,.11),Je,_t(i-e*.95,0,0)],[Q(.12,.1,.12),rf,_t(i-e*.3,.86,0)])}return t.push([Q(ni*2+.6,.13,.13),Je,_t(0,.88,0)],[we(.05,.05,.5,8),Kn,_t(0,1.1,0)]),Ve(t)}var a_=Ve([[new cs(.27,.43,1,18,1,!0),Je,_t(0,.5,0)]]),l_=(()=>{let s=[];for(let t of[-.2,.2])s.push([Q(.035,1,.035),"#79828a",_t(t,.5,.62)]);for(let t=0;t<4;t++)s.push([Q(.4,.025,.025),"#79828a",_t(0,(t+.5)/4,.62)]);return s.push([Q(.03,.03,.32),"#79828a",_t(0,.5,.46)]),Ve(s)})();function c_(s,t,e,i){let n=new Vi;n.moveTo(-t/2,0),n.lineTo(t/2,0),n.lineTo(t/2+.16,e*.45),n.absarc(t/2-i,e-i,i,0,Math.PI/2,!1),n.absarc(-t/2+i,e-i,i,Math.PI/2,Math.PI,!1),n.lineTo(-t/2-.16,e*.45),n.lineTo(-t/2,0);let r=new hs(n,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var of=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Xc=class{constructor(t,e,i){this.group=new $e,this.lifts=[];let n=Ui(e,i,{gloss:.35}),r=Ui(e,i,{gloss:.7,side:pe}),o=Ui(e,i,{gloss:2.4,side:pe}),a=[],l=[],c=[],h=[],u=[];this.world=t,this.booths=[],this.lines=[];for(let v of t.info.lifts){let _=v.line;!v.oneway&&t.base(..._[0])>t.base(..._.at(-1))&&(_=[..._].reverse());let b=Ji(_);if(b<60)continue;let M=_[0],S=_.at(-1),y=Math.hypot(S[0]-M[0],S[1]-M[1]),w=(S[0]-M[0])/y,A=(S[1]-M[1])/y,E=Math.atan2(-w,-A),P=!!v.fast,N=P?5:2.4,R=t.info.pylons.map(T=>{let L=(T[0]-M[0])*w+(T[1]-M[1])*A;return Math.abs((T[0]-M[0])*-A+(T[1]-M[1])*w)<9&&L>12&&L<b-12?L:-1}).filter(T=>T>0).sort((T,L)=>T-L);if(R=R.filter((T,L)=>!L||T-R[L-1]>8),R.length<2){let T=Math.round(b/85);R=Array.from({length:T-1},(L,W)=>(W+1)*b/T)}let F=T=>{let L=-1e9;for(let W of[-1,1])for(let $ of[-4,0,4])L=Math.max(L,t.base(T[0]-A*W*ni+w*$,T[1]+w*W*ni+A*$));return L},O=[{s:0,y:F(M)+fn},...R.map(T=>{let L=Be(_,T);return{s:T,y:t.base(...L)+9.6,p:L,tower:!0}}),{s:b,y:F(S)+fn}],U={...v,line:_,len:b,dx:w,dz:A,yaw:E,pts:O,gap:ni,v:N,fast:P,arc:Math.PI*ni,rate:1,phase:0};U.total=2*(b+U.arc),this.lifts.push(U);for(let T=0;T<60;T++){let L=0;for(let W=5;W<b-5;W+=4)for(let $ of[-1,1]){let et=this.at(U,W,$),V=t.y(et[0],et[2])+fn+Math.min(2.2,Math.min(W,b-W)*.06)-et[1];if(V<=.01)continue;L++;let K=1;for(;K<O.length-1&&O[K].s<W;)K++;((W-O[K-1].s)/(O[K].s-O[K-1].s)>.5||K===1)&&K<O.length-1?O[K].y+=V*.6:K>1&&(O[K-1].y+=V*.6)}if(!L)break}let k=T=>{if(!P)return N;let L=(T+U.arc/2)%(U.total/2),W=Math.abs(L>U.total/4?L-U.total/2:L)-U.arc/2;return .95+(N-.95)*of((W-3)/11)};U.T=[0];for(let T=0;T<U.total;T+=.5)U.T.push(U.T.at(-1)+.5/k(T+.25));U.time=U.T.at(-1),U.n=Math.round(U.time/(v.kind==="gondola"?12:{6:8.5,4:7.5,2:6.2}[v.seats]||7)),U.gapT=U.time/U.n,U.booth=[],O.forEach((T,L)=>{if(T.tower){let W=t.base(...T.p)-1.2;h.push({x:T.p[0],z:T.p[1],y:T.y,g:W,yaw:E}),c.push([String(L),T.p[0]-w*.46,Math.min(T.y-2,W+5.2),T.p[1]-A*.46,E,.62])}}),[[M,O[0].y,1],[S,O.at(-1).y,-1]].forEach(([T,L,W])=>{let $=L-fn,et=_t(T[0],L,T[1],0,E),V=(bt,Ht,...at)=>a.push([bt,Ht,et.clone().multiply(_t(...at))]),K=-W;if(P){l.push(["shell",et.clone().multiply(_t(0,-.32,K*3.4))]),V(Q(1.3,fn+4,1.6),"#b9c0c4",0,-fn/2-2,K*-.6),V(Q(.8,fn+4,1.1),"#b9c0c4",0,-fn/2-2,K*6.6),V(Q(5,.25,14.4),"#50585e",0,-.3,K*3.4);for(let bt of[-1,1]){V(Q(.12,.14,13.4),"#7f888e",bt*ni,.22,K*3.4);for(let Ht=0;Ht<16;Ht++)V(we(.16,.16,.1,10),"#16181a",bt*ni,.42,K*(3.4+(Ht-7.5)*.8),0,0,Math.PI/2)}V(we(2.7,2.7,.16,36),"#6b7379",0,.1,-K*.2)}else{V(we(ni,ni,.1,40),"#8b9399",0,0,0),V(new Jo(ni-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let bt=0;bt<6;bt++)V(Q(ni*1.9,.16,.14),"#666f75",0,.1,0,0,bt*Math.PI/6);V(we(.34,.34,.7,14),Kn,0,.1,0),V(we(.36,.5,fn+4,18),Je,0,-fn/2-2.1,0),V(Q(.5,.42,5.6),Je,0,.72,K*1.9),V(Q(.6,fn+5,.6),Je,0,-fn/2-1.6,K*4.4);for(let bt of[-1.5,1.5])V(Q(.1,2.5,.1),Je,bt,1.9,-K*.13);V(Q(3.1,.1,.1),Je,0,.72,-K*.13),V(Q(3.62,.74,.05),"#3a4046",0,2.75,-K*.165),W>0&&(V($r(1.7,1.25,3,.18),"#2f5d8c",0,1.55,K*1.3),V(Q(1.74,.14,3.04),"#e8ecef",0,1.25,K*1.3))}let st=ni+3.1,J=K*1.5,ht=T[0]-A*st+-w*J,mt=T[1]+w*st-A*J,Et=Math.max(t.base(ht,mt),$-.6)-L,wt=(bt,Ht,at,xt,gt,...nt)=>V(bt,Ht,st+at,Et+xt,J+gt,...nt);this.booths.push([ht,mt]),U.booth.push([ht,mt]),wt(Q(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[bt,Ht]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])wt(Q(.14,1.4,.14),"#4d3826",bt,1.65,Ht);if(wt(Q(3.1,.14,3.5),"#3b2c20",0,2.38,0),wt($r(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",Q(2.16,1.3,2.56),et.clone().multiply(_t(st,Et+1.62,J))]),wt(Q(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),wt(Q(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),wt(we(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([v.name,T[0]+w*K*(P?-4.36:-.2)*-1*(W>0,1),L+(P?.95:2.75),T[1]+A*K*(P?-4.36:-.2)*-1,W>0?E+Math.PI:E,3.6,1]),W>0){let bt=Math.min(4,Math.max(2,v.seats/2+1)),Ht=-fn+.1;for(let at=0;at<=bt;at++)for(let xt=0;xt<5;xt++){let gt=ni+(at-bt/2)*1.35,nt=3.5+xt*2.4,ct=T[0]-A*gt-w*nt,Vt=T[1]+w*gt-A*nt,Rt=t.y(ct,Vt)-L;if(!this.blocked(ht,mt,ct,Vt)&&(V(we(.028,.028,1.3,7),"#e8641c",gt,Rt+.5,nt),xt)){let Xt=T[0]-A*gt-w*(nt-2.4),oe=T[1]+w*gt-A*(nt-2.4),xe=t.y(Xt,oe)-L,X=Math.hypot(2.4,Rt-xe);V(Q(.022,.022,X),"#1c3f8f",gt,(Rt+xe)/2+1,nt-1.2,Math.atan2(-(Rt-xe),2.4))}}for(let at=0;at<bt;at++)for(let xt=0;xt<4;xt++){let gt=ni+(at+.5-bt/2)*1.35,nt=4.2+xt*2+(at*7+xt*3)%5*.1;this.lines.push([T[0]-A*gt-w*nt,T[1]+w*gt-A*nt,E+((at*5+xt*3)%7-3)*.07,U])}V(Q(2.6,.05,.16),"#c81e1e",ni,Ht-.02,1.4)}});let q=[];for(let T=0;T<U.total;){let L=this.loop(U,T);q.push([L[0],L[1]+0,L[2]]),T+=T>b&&T<b+U.arc||T>2*b+U.arc?.6:5}u.push(q)}let p=(v,_,b=!0)=>{let M=new le(v,_);return M.frustumCulled=!1,this.group.add(M),b&&this.solid.push(M),M};this.solid=[],p(Ve(a),n);let d=c_(15.4,6.5,2.35,.85),f=[],x=[];for(let v of l)if(v[0]==="glass")x.push([v[1],"#1d2a33",v[2]]);else{let _=v[1];f.push([d,"#dfe5e9",_]);for(let b of[-1,1])x.push([Q(.05,.72,12.6),"#101820",_.clone().multiply(_t(b*3.4,1.12,0))]),f.push([Q(.06,.16,13.2),"#b3261e",_.clone().multiply(_t(b*3.36,.42,0,0,0,b*-.1))]);for(let b of[-1,1])x.push([Q(4.6,.85,.05),"#101820",_.clone().multiply(_t(0,1.2,b*7.7))])}p(Ve(f),r),p(Ve(x),o);let m=(v,_,b=!0)=>{let M=new yn(v,n,_);return M.frustumCulled=!1,M.count=0,this.group.add(M),b&&this.solid.push(M),M};this.towers=h,this.tube=m(a_,h.length),this.heads=m(Jp(!1),24),this.ladders=m(l_,24),this.headF=m(Jp(!0),h.length,!1),this.kinds={};let g=new Set(this.lifts.map(Zp));for(let v of[2,4,6])this.kinds[v]={near:m(i_(v,v===6),14),far:m(n_(v),320,!1),bar:m(o_(v),14)};if(g.has("g")){this.kinds.g={near:m($p(!1),14),far:m($p(!0),320),bar:m(s_(),14)};let v=new de({glslVersion:Me,side:pe,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP; void main(){ vec4 p = modelMatrix*instanceMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${We} in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(SKYC*.22,vP)),.26); }`}),_=this.kinds.g.glass=new yn(r_(),v,14);_.frustumCulled=!1,_.count=0,_.renderOrder=3,this.group.add(_)}this.ribbon=lf(u,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(er(c,e,i)),this.cx=this.cz=1e9,this.m=new Kt,this.riders=null}blocked(t,e,i,n){return Math.hypot(t-i,e-n)<1.9}at(t,e,i){let n=1;for(;n<t.pts.length-1&&t.pts[n].s<e;)n++;let r=t.pts[n-1],o=t.pts[n],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,c=Be(t.line,e);return[c[0]-t.dz*i*ni,l,c[1]+t.dx*i*ni]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let i=e<t.len+t.arc;if(!i&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let n=i?(e-t.len)/ni:(e-2*t.len-t.arc)/ni,r=i?t.line.at(-1):t.line[0],o=(i?t.pts.at(-1):t.pts[0]).y,a=i?1:-1,l=a*ni*Math.cos(n),c=a*ni*Math.sin(n);return[r[0]-t.dz*l+t.dx*c,o,r[1]+t.dx*l+t.dz*c,t.yaw+n+(i?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let i=0,n=t.T.length-1;for(;n-i>1;){let r=i+n>>1;t.T[r]<=e?i=r:n=r}return Math.min(t.total,(i+(e-t.T[i])/(t.T[n]-t.T[i]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}bring(t,e,i){let n=Math.min(t.T.length-2,Math.max(0,i/.5)),r=n|0,o=t.T[r]+(t.T[r+1]-t.T[r])*(n-r)-e*t.gapT;t.phase=(o%t.time+t.time)%t.time}pickChair(t,e){let i=0,n=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<n&&(n=a,i=r)}return i}seat(t,e,i){return(i-(t.seats-1)/2)*Dn}taken(t,e,i){if(t.kind==="gondola"||this.held&&this.held.has(this.lifts.indexOf(t)+":"+e+":"+i))return!1;let n=Math.imul(e*31+i*7+t.seats*101+(t.len|0),2654435761)>>>0;return n=(n^n>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&n<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let i=new oi(0,0,0,"YXZ"),n=new Ce,r=Yr(0,0,0),o=Yr(1,1,1),a=this.m,l=new Kt,c={2:[0,0],4:[0,0],6:[0,0],g:[0,0]},h=this.riders;h&&h.begin();for(let u of this.lifts){let p=Zp(u),d=this.kinds[p],f=c[p];for(let x=0;x<u.n;x++){let m=this.chairU(u,x),g=this.loop(u,m),v=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(v>1500)continue;let _=e&&e.L===u&&e.i===x,b=_?0:Math.sin(u.phase*1.3+x*2.1)*.018;if(n.setFromEuler(i.set(b,- -g[3],0)),a.compose(r.set(g[0],g[1],g[2]),n,o),v<42&&f[0]<14){d.near.setMatrixAt(f[0],a);let M=m<u.len,S=M?1-of((m-14)/8)+of((m-u.len+26)/8):1;d.glass&&d.glass.setMatrixAt(f[0],a),d.bar.setMatrixAt(f[0]++,l.copy(a).multiply(d.glass?_t(0,0,S*tr*.9):_t(0,-Xr+.64,.22,S*1.75)))}else f[1]<320&&d.far.setMatrixAt(f[1]++,a);if(h&&v<420&&m>1.5&&m<u.len-2)for(let M=0;M<u.seats;M++)this.taken(u,x,M)&&!(_&&M===e.k)&&h.add(l.copy(a).multiply(_t(this.seat(u,x,M),-Jr,0)),x*7+M*3+u.seats,v)}}for(let u in this.kinds){let p=this.kinds[u],d=[p.near,p.bar,p.far];p.glass&&(p.glass.count=c[u][0],d.push(p.glass)),p.near.count=p.bar.count=c[u][0],p.far.count=c[u][1];for(let f of d)f.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let u=0,p=0,d=0;for(let f of this.towers){let x=f.y-.7-f.g,m=Math.hypot(f.x-t.x,f.z-t.z);n.setFromEuler(i.set(0,f.yaw,0)),this.tube.setMatrixAt(d++,a.compose(r.set(f.x,f.g,f.z),n,Yr(1,x,1))),m<170&&u<24?(this.ladders.setMatrixAt(u,a),this.heads.setMatrixAt(u++,a.compose(r.set(f.x,f.y,f.z),n,o))):this.headF.setMatrixAt(p++,a.compose(r.set(f.x,f.y,f.z),n,o))}this.tube.count=d,this.heads.count=this.ladders.count=u,this.headF.count=p;for(let f of[this.tube,this.heads,this.ladders,this.headF])f.instanceMatrix.needsUpdate=!0}}near(t,e,i=24){return this.lifts.find(n=>Math.hypot(n.line[0][0]-t,n.line[0][1]-e)<i)}hit(t,e,i=.3){for(let n of this.towers){let r=Math.hypot(t-n.x,e-n.z);if(r<.43+i)return[n.x,n.z,.43+i,r]}for(let n of this.lifts)for(let r of[0,1]){let o=r?n.line.at(-1):n.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+i)return[o[0],o[1],.75+i,a];let l=n.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+i)return[l[0],l[1],1.5+i,c]}return null}};function lf(s,t,e,i,n=0){let r=[],o=[],a=[],l=[];for(let p of s)for(let d=0;d<p.length;d++){let f=p[Math.max(0,d-1)],x=p[Math.min(p.length-1,d+1)],m=Yr(x[0]-f[0],x[1]-f[1],x[2]-f[2]).normalize(),g=r.length/3;for(let v of[-1,1])r.push(...p[d]),o.push(m.x,m.y,m.z),a.push(v);d&&l.push(g-2,g-1,g,g-1,g+1,g)}let c=new Pe,h=(p,d)=>new te(p,d);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(o,3)),c.setAttribute("aS",h(a,1)),c.setIndex(l);let u=new le(c,new de({glslVersion:Me,side:pe,uniforms:{...t,uR:{value:e},uCol:{value:Yr(...i)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${We} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${n.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return u.frustumCulled=!1,u.renderOrder=2,u}function er(s,t,e,i={}){let n=[...new Set(s.map(M=>M[0]))],r=M=>M.length>3,o=document.createElement("canvas"),a=128,l=[],c=0;for(let M of n)l.push([M,c]),c+=a;let h=Math.ceil(c/2048),u=640;o.width=u*h,o.height=Math.min(2048,c||1);let p=o.getContext("2d"),d={};p.textAlign="center",p.textBaseline="middle";for(let[M,S]of l){let y=Math.floor(S/2048)*u,w=S%2048,A=i[M]||{},E=A.w||(r(M)?u:128);p.fillStyle=A.bg||(r(M)?"#163a5c":"#f4f4f0"),p.fillRect(y,w,E,a),p.strokeStyle=A.fg||(r(M)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(y+7,w+7,E-14,a-14),p.fillStyle=A.fg||(r(M)?"#fff":"#111");let P=M.split("|");P.forEach((N,R)=>{let F=A.f||(r(M)?P.length>1?50:66:84);do p.font=`800 ${F}px system-ui,sans-serif`;while(p.measureText(N).width>E-44&&(F-=3)>14);p.fillText(N,y+E/2,w+a*(R+.5)/P.length*(P.length>1?.84:1)+(P.length>1?a*.08:4))}),d[M]=[y/o.width,w/o.height,E/o.width,a/o.height,E/a]}let f=[],x=[],m=[],g=[];for(let[M,S,y,w,A,E]of s){let[P,N,R,F,O]=d[M],U=E/O,k=Math.cos(A),q=Math.sin(A),T=f.length/3;for(let[L,W]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])f.push(S+k*L*E,y+W*U,w-q*L*E),m.push(q,0,k),x.push(P+R*(L+.5),N+F*(.5-W));g.push(T,T+1,T+2,T,T+2,T+3)}let v=new ls(o);v.flipY=!1,v.anisotropy=8,v.generateMipmaps=!0,v.minFilter=Zi;let _=new Pe;_.setAttribute("position",new te(f,3)),_.setAttribute("normal",new te(m,3)),_.setAttribute("uv",new te(x,2)),_.setIndex(g);let b=new le(_,new de({glslVersion:Me,side:pe,uniforms:{...t,tLight:e,tS:{value:v}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${We} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return b.frustumCulled=!1,b}var h_="#2a63d8",Kp=["#e8731a","#f2c21b","#d9342b","#2f9e5b"],u_="#2b3036";function f_(s,t,e,i){let n=(h,u,p=0)=>new H(s.x+s.dx*h-s.dz*p,u,s.z+s.dz*h+s.dx*p),r=h=>Ls(s,h)[0],o=Kp[t%Kp.length],a=s.k.bend.map(([h])=>h*s.len),l=(h,u,p,d,f,x=0)=>{let m=n(...h),g=n(...u),v=m.clone().sub(g),_=v.length();v.normalize();let b=new H(-s.dz,0,s.dx),M=new H().crossVectors(v,b).normalize(),S=new Kt().makeBasis(b,M,v).setPosition(m.add(g).multiplyScalar(.5).addScaledVector(M,x));return y=>i.push([y||Q(p,d,_+.02),f,S])};for(let h=1;h<a.length;h++){let u=[a[h-1],r(a[h-1])],p=[a[h],r(a[h])],d=Math.hypot(p[0]-u[0],p[1]-u[1]);if(s.kind==="box"){l(u,p,.5,.05,"#eef2f5",-.025)(),l(u,p,.54,.16,o,-.13)();for(let f of[-.26,.26])l([...u,f],[...p,f],.035,.05,"#9aa4ac",-.02)()}else l(u,p,0,0,o,-.06)(we(.06,.06,d+.04,12).rotateX(Math.PI/2))}for(let h of[0,s.len]){let u=h?.28:-.28;s.kind!=="box"&&l([h,r(h)],[h+u,r(h)-.42],0,0,o,-.05)(we(.055,.055,.55,10).rotateX(Math.PI/2))}let c=Math.round(s.len/2.4);for(let h=0;h<=c;h++){let u=.35+(s.len-.7)*h/c,p=r(u)-.08,d=e.y(s.x+s.dx*u,s.z+s.dz*u)-.5;for(let f of s.kind==="box"?[-.2,.2]:[0]){let x=n(u,(p+d)/2,f);i.push([we(.035,.035,p-d,8),u_,_t(x.x,x.y,x.z)])}}}function jp(s,t,e){let i=new $e,n=[],r=[],o={},a=d=>Math.atan2(-d[0],-d[1]);for(let d of s.parks){let[f,x]=d.posts,m=[(f[0]+x[0])/2,(f[1]+x[1])/2],g=a(d.dir),v=Math.max(s.y(...f),s.y(...x))+4.6,_=`${d.name.toUpperCase()}|TERRAIN PARK`;o[_]={bg:"#e0471c",fg:"#fff"};for(let[M,S]of[f,x]){let y=s.y(M,S),w=v-y+.9;n.push([we(.16,.19,w,12),"#20262d",_t(M,y+w/2-.5,S)])}let b=Math.hypot(f[0]-x[0],f[1]-x[1]);for(let M of[-.85,.85])n.push([Q(b,.12,.12),"#20262d",_t(m[0],v-.6+M,m[1],0,g)]);for(let M of[0,Math.PI])r.push([_,m[0]+Math.sin(g+M)*.07,v-.6,m[1]+Math.cos(g+M)*.07,g+M,7.6]);for(let M of d.lines){let S=M.jumps[0],y=sf[M.size],w=[S.dx,S.dz],A=`${y.name.toUpperCase()}|JUMPS`,E=S.x-S.dx*(S.up+9)-S.dz*(S.w+2.2),P=S.z-S.dz*(S.up+9)+S.dx*(S.w+2.2),N=s.y(E,P);o[A]={bg:y.bg,fg:"#fff"},n.push([we(.05,.05,2.6,8),"#20262d",_t(E,N+1,P)]);for(let R of[0,Math.PI])r.push([A,E+Math.sin(a(w)+R)*.07,N+2.1,P+Math.cos(a(w)+R)*.07,a(w)+R,2.3])}d.rails?.all.forEach((M,S)=>{if(f_(M,S,s,n),S)return;let y=M.x-M.dx*7-M.dz*2.6,w=M.z-M.dz*7+M.dx*2.6,A=s.y(y,w),E="RAILS|& BOXES",P=a([M.dx,M.dz]);o[E]={bg:"#7a3cc2",fg:"#fff"},n.push([we(.05,.05,2.6,8),"#20262d",_t(y,A+1,w)]);for(let N of[0,Math.PI])r.push([E,y+Math.sin(P+N)*.07,A+2.1,w+Math.cos(P+N)*.07,P+N,2.3])})}if(n.length){let d=new le(Ve(n),Ui(t,e));d.frustumCulled=!1,i.add(d),i.solid=[d],i.add(er(r,t,e,o))}let l=[],c=[],h=new Se(h_),u=(d,f,x)=>{let m=d.x+d.dx*f-d.dz*x,g=d.z+d.dz*f+d.dx*x;return[m,s.y(m,g)+.045,g]},p=(d,f,x,m,g,v,_)=>{for(let b=0;b<v;b++)for(let M=0;M<_;M++){let S=A=>f+(x-f)*A/v,y=A=>m+(g-m)*A/_,w=[u(d,S(b),y(M)),u(d,S(b+1),y(M)),u(d,S(b+1),y(M+1)),u(d,S(b),y(M+1))];for(let A of[0,1,2,0,2,3])l.push(...w[A]),c.push(h.r,h.g,h.b)}};for(let d of s.jumps)if(d.park){p(d,-.38,-.04,-d.w+.1,d.w-.1,1,10);for(let f of[-1,1])p(d,-d.up*.8,-.38,f*(d.w-.1),f*(d.w-.32),8,1)}if(l.length){let d=new Pe;d.setAttribute("position",new te(l,3)),d.setAttribute("color",new te(c,3)),d.computeVertexNormals();let f=new le(d,Ui(t,e,{side:pe,gloss:0}));f.frustumCulled=!1,i.add(f)}return i}var jn=9.81,Qp=78,tm=.86,jr=1/120,cf=.98,em=.5,im=1.16,Ki=(s,t,e)=>Math.min(e,Math.max(t,s)),Ds=s=>Math.atan2(Math.sin(s),Math.cos(s)),xa=s=>(s=Ki(s,0,1),s*s*(3-2*s)),nm=.95,d_={},Kr=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,i){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:i,edge:0,air:!1,airT:0,leg:cf,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:i,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1,rail:null,square:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.rail&&Qu(this),this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let i of[0,.5,-.5,1,-1,1.45,-1.45]){let n=!0;for(let r=1.5;r<14&&n;r+=1.5){let o=this.x+Math.sin(e+i)*r,a=this.z-Math.cos(e+i)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(n=!1)})}if(n)return Ds(e+i)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),i=this.w;if(this.away=0,e<3||this.air)return t;let n=Math.atan2(this.vx,-this.vz),r=Ki(e*1.7,9,30),o=t*.5,a=c=>{let h=n+c,u=Math.sin(h),p=-Math.cos(h),d=r;return i.eachTree(this.x+u*r/2,this.z+p*r/2,r/2+2,f=>{let x=i.tx[f]-this.x,m=i.tz[f]-this.z,g=x*u+m*p;g>0&&g<d&&Math.abs(x*p-m*u)<1.5&&(d=g)}),d},l=a(o);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let u=a(h)-Math.abs(h-o)*r*.35;u>c&&(c=u,this.away=h)}c<=l?this.away=0:this.away=Ki((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return Ki(t+this.away,-1,1)}step(t,e=jr){let i=this.x,n=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=d_);let o=this.down>0?0:Ki(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&!this.rail&&(o=this.help(o||r.rails.length&&zp(this))),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=nm,this.edge=this.lean=0,this.emit("up")))),this.rail?Bp(this,t,o,e):(this.air?this.fly(t,o,e):this.ski(t,o,e),r.rails.length&&Op(this,i,n)),this.x=Ki(this.x,12,se-12),this.z=Ki(this.z,12,se-12),r.ropes&&this.hitRopes(i,n),this.hitTrees(this.down>0)}ski(t,e,i){let n=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));n.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],u=Math.hypot(l,h,c);l/=u,h/=u,c/=u;let p=h*r[2]-c*r[1],d=c*r[0]-l*r[2],f=l*r[1]-h*r[0],x=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=x*r[0],this.vy-=x*r[1],this.vz-=x*r[2];let m=this.vx*l+this.vy*h+this.vz*c,g=this.vx*p+this.vy*d+this.vz*f,v=Math.hypot(m,g),_=n.surface(this.x,this.z,0),b=n.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,i*(5+2*b));let M=t.tuck&&!o,S=t.brake&&!o,y=Math.abs(this.edge),w=15*Math.cos(y*1.02)/(M?.62:1),A=0;if(!o){let bt=v/w*Math.sign(this.edge)*xa(y/.25),Ht=(1.25+.35*b-.5*_)*jn/Math.max(v,2.5),at=this.edge*(this.easy?3.2/(1+(v/11)**2):2.5/(1+(v/7)**2));if(A=Ki(bt+at,-Ht-.5,Ht+.5),S&&v>.4){let xt=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||Ds(this.yaw-xt)||1)>0?1:-1),A=Ki(Ds(xt+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=Ds(this.yaw+A*i)}let E=jn*r[1],P=this.load,N=-jn*h,R=-jn*d,F=o?.7:M?.2:.52,O=.5*tm*F*v/Qp+(this.easy&&!o?Math.max(0,v-(M?17:11))*.045:0),U=(o?.45:.032+.012*(this.fresh||0)+.035*(1-b)+_*.4)*E*P;m+=(N-O*m)*i,g+=(R-O*g)*i,m-=Math.sign(m)*Math.min(Math.abs(m),U*i);let k=(o?.3:S?this.easy?.95:.62:(1.05+.5*b)*(.55+.45*xa(y*1.6)+.35*xa(1-v/4)))*E*Math.max(.15,P),q=Math.abs(g),T=Math.min(q,k*i);if(g-=Math.sign(g)*T,!o&&!S&&(m+=Math.sign(m)*T*.32*Math.min(1,Math.abs(m)/6)),this.slip=q,this.carve=Math.abs(A)*v/jn,o){let bt=Math.hypot(m,g),Ht=Math.max(0,Math.min(bt,v)-(3.5+1.1*v)*i),at=bt?Ht/bt:0;m*=at,g*=at}if(this.vx=l*m+p*g,this.vy=h*m+d*g,this.vz=c*m+f*g,this.lean+=(Ki(Math.atan2(A*v,jn),-1.05,1.05)-this.lean)*Math.min(1,i*9),this.rise>0){let bt=Math.exp(-7*i);this.vx*=bt,this.vy*=bt,this.vz*=bt}this.skating=!!M&&v<4.2&&N<1.2,this.skating&&(this.vx+=l*2.6*i,this.vy+=h*2.6*i,this.vz+=c*2.6*i);let L=this.y,W=L+this.leg;this.x+=this.vx*i,this.z+=this.vz*i;let $=n.y(this.x,this.z),et=($-L)/i,V=t.jump&&!o;this.crouch=Ki(this.crouch+(V?i*3.2:-i*7),0,1);let K=0;this.wasJump&&!V&&!o&&(K=1.7+2.5*this.jumpLoad),V&&(this.jumpLoad=this.crouch),this.wasJump=V;let st=!o&&this.speed>4&&this.lastG-et>1.6&&this.lastG>this.vy-1,J=this.lastG;this.lastG=st?0:et;let ht=(o?.3:this.rise>0?.56+(cf-.56)*xa(1-this.rise/nm):M?.68:cf)-(V?.28*this.crouch:0),mt=this.legV,Et=Ki(95*(ht-this.leg)+15*(et-mt)+jn,0,62);mt+=(Et-jn)*i;let wt=W+mt*i-$;this.load+=(Et/jn-this.load)*.2,wt<em&&!o&&(mt=Math.max(mt,et),wt=em),o&&(wt=Ki(wt,.25,.45),mt=et),this.leg=wt,this.legV=mt,this.y=$,!o&&(st||K||this.rise<=0&&wt>im||Et<=0&&wt>ht+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=K||st?Math.max(this.vy,st?J:et*.92)+(K||(V?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(mt,this.vy+3)),this.y=$+.02,this.square=!1,this.jumped=!!K||st&&!!V,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(wt,im),(K||st&&V)&&this.emit("pop"))}fly(t,e,i){let n=.5*tm*(t.tuck?.3:.55)*this.speed/Qp;if(this.vx-=this.vx*n*i,this.vy-=(jn+this.vy*n)*i,this.vz-=this.vz*n*i,this.x+=this.vx*i,this.y+=this.vy*i,this.z+=this.vz*i,this.airT+=i,this.down<=0){let o=this.jumped?1:xa((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,i*(e?3.2:5));let a=Ki(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,i*(a?4:6)),this.spin+=this.spinV*i,this.flip+=this.flipV*i,e?this.square=!1:this.square&&(this.spin*=1-Math.min(1,i*11)),this.yaw=Ds(this.airYaw+this.spin),t.grab&&(this.grabT+=i)}else this.flip+=i*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*i*6,this.lean*=1-i*3,this.edge*=1-i*4,this.crouch=Math.max(0,this.crouch-i*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let i=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),n=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(Ds(this.yaw-n)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(Ds(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let u=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),d=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(i>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",i);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",i);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",i);else{let x=1-Math.max(0,i-5)*.018;this.vx*=x,this.vz*=x,this.easy&&!a&&r>2&&(this.yaw=n),a&&r>1&&(this.yaw=Ds(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:i,spin:u,flips:p,back:d,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let f=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];f<0&&(this.vx-=f*e[0],this.vy-=f*e[1],this.vz-=f*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let i=this.w.ropes.cross(t,e,this.x,this.z);if(!i)return;let n=this.speed;if(i.kind==="rope"&&n<5&&this.down<=0){this.emit("duck");return}this.x=t+i.nx*.06,this.z=e+i.nz*.06;let r=-(this.vx*i.nx+this.vz*i.nz);r>0&&(this.vx=(this.vx+i.nx*r*1.2)*.45,this.vz=(this.vz+i.nz*r*1.2)*.45),n>5&&r>2&&this.down<=0&&this.crash(i.kind==="rope"?"Caught the rope":"Hit the fence",n*.6)}hitTrees(t){let e=this.w;{let i=e.postHit(this.x,this.z),n=i||e.liftHit&&e.liftHit(this.x,this.z);if(n&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=n,c=l?(this.x-r)/l:1,h=l?(this.z-o)/l:0,u=-(this.vx*c+this.vz*h);this.x=r+c*(a+.02),this.z=o+h*(a+.02),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>3.5&&!t&&this.crash(i?"Hit the park sign":"Hit a lift tower",u)}}e.eachTree(this.x,this.z,1.2,i=>{let n=e.th[i],r=this.x-e.tx[i],o=this.z-e.tz[i],a=.32+n*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[i],e.tz[i])+n*.85)return;let c=l?r/l:1,h=l?o/l:0,u=-(this.vx*c+this.vz*h);this.x=e.tx[i]+c*(a+.24),this.z=e.tz[i]+h*(a+.24),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",u)});for(let i of e.housesNear(this.x,this.z)){let n=i.c||(i.c=[i.p.reduce((c,h)=>c+h[0],0)/i.p.length,i.p.reduce((c,h)=>c+h[1],0)/i.p.length]);if(Math.abs(this.x-n[0])>60||Math.abs(this.z-n[1])>60||this.y>i.y+i.h||!ir(this.x,this.z,i.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-n[0],a=this.z-n[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function ir(s,t,e){let i=!1;for(let n=0,r=e.length-1;n<e.length;r=n++)e[n][1]>t!=e[r][1]>t&&s<(e[r][0]-e[n][0])*(t-e[n][1])/(e[r][1]-e[n][1])+e[n][0]&&(i=!i);return i}var sm="out vec4 o; in vec2 vUv;",p_="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",nr=(s,t,e,i,n,r={})=>{let o=new os(s,t,e,i,n);return Object.assign(o,{magFilter:ii,minFilter:ii,wrapS:on,wrapT:on},r),o.needsUpdate=!0,o},Yc=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),$c=class{constructor(t,e,i,n,r){this.r=t,this.w=e,this.shared=i;let o={generateMipmaps:!0,minFilter:Zi,anisotropy:8},a={magFilter:Ye,minFilter:Ye},l=nr(e.height,Re,Re,Ks,Gi,a),c=nr(Yc(e.mask),Re,Re,gi,ci,o),h=nr(Yc(e.light),Re,Re,gi,ci,o),u=e.photo,p=nr(Yc(u.data),u.w,u.w,gi,ci,o),d=nr(e.rand,256,256,gi,ci,a);this.quadCam=new Is(-1,1,1,-1,0,1),this.quad=new le(new Pn(2,2)),this.quad.frustumCulled=!1,this.qs=new ws,this.qs.add(this.quad);let f=(M,S,y=gi)=>new Ei(M,M,{type:un,format:y,depthBuffer:!1,generateMipmaps:!!S,minFilter:S?Zi:ii,magFilter:ii,anisotropy:S?8:1}),x=f(Re,!0,Yn);this.pass(new de({glslVersion:Me,uniforms:{tH:{value:l}},vertexShader:p_,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${sm}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Re-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),x);let m=new Ln,g=[null,...e.jumps],v=M=>new Ci(new Float32Array(g.flatMap(S=>S?M(S):[0,0,0,0])),4);m.setAttribute("position",new te([0,0,0,1,0,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aJA",v(M=>[M.x,M.z,M.dx,M.dz])),m.setAttribute("aJB",v(M=>[M.h,M.up,M.flat,M.w])),m.instanceCount=g.length,this.plain=this.quad.geometry,this.patches=m,this.levels=[[n?1024:512,200,14],[n?2048:1024,1400,160]].map(([M,S,y])=>({rt:f(M,!0),n:M,size:S,step:y,c:new Pt(-1e6,0)})),this.dm=new de({glslVersion:Me,uniforms:{tMask:{value:c},tRand:{value:d},uC:{value:new Pt},uS:{value:1},uE:{value:.1}},side:pe,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${Wp} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${sm} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=new Uint8Array(Re*Re);for(let M=0;M<_.length;M++)_[M]=e.lane.data[M*4];e.lane=null;let b=this.uniforms={...i,tH:{value:l},tG:{value:x.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:nr(Yc(e.paved.data),e.paved.w,e.paved.w,gi,ci,o)},tLane:{value:nr(_,Re,Re,Ks,ci,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new H},uD1:{value:new H}};this.mesh=this.build(n?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let i=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(i)}build(t){let e=[],i=[],n=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<n;c++)for(let h=0;h<n;h++)e.push(r(h),h===0||c===0||h===n-1||c===n-1?1:0,r(c));for(let c=0;c<n-1;c++)for(let h=0;h<n-1;h++){let u=c*n+h;i.push(u,u+n,u+1,u+1,u+n,u+n+1)}let o=new Ln;o.setAttribute("position",new te(e,3)),o.setIndex(i),this.inst=new Ci(new Float32Array(3*600),3).setUsage(Nn),o.setAttribute("aNode",this.inst);let a=new de({glslVersion:Me,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Re-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${We}${Jn} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/${se}.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new le(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Re>>4,i=new Float32Array(e*e).fill(1e9),n=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Re;r++)for(let o=0;o<Re;o++){let a=(r>>4)*e+(o>>4),l=t[r*Re+o];l<i[a]&&(i[a]=l),l>n[a]&&(n[a]=l)}for(this.pyr=[{n:e,lo:i,hi:n}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let c=0;c<o;c++)for(let h=0;h<o;h++){let u=2*c*e+2*h;a[c*o+h]=Math.min(r.lo[u],r.lo[u+1],r.lo[u+e],r.lo[u+e+1]),l[c*o+h]=Math.max(r.hi[u],r.hi[u+1],r.hi[u+e],r.hi[u+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,i){this.levels.forEach((h,u)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let p=h.size/h.n*8;h.c.set(Math.round(e.x/p)*p,Math.round(e.z/p)*p),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.quad.geometry=this.patches,this.pass(this.dm,h.rt),this.quad.geometry=this.plain,this.uniforms["uD"+u].value.set(h.c.x,h.c.y,h.size)});let n=0,r=this.inst.array,o=new $i,a=(h,u,p)=>{let d=32<<h,f=this.pyr[h],x=p*f.n+u,m=u*d,g=p*d,v=f.lo[x]-4,_=f.hi[x]+4;if(o.min.set(m,v,g),o.max.set(m+d,_,g+d),!i.intersectsBox(o))return;let b=Math.hypot(Math.max(m-t.x,0,t.x-m-d),Math.max(v-t.y,0,t.y-_),Math.max(g-t.z,0,t.z-g-d));if(h&&b<d*1.7){for(let M=0;M<4;M++)a(h-1,2*u+(M&1),2*p+(M>>1));return}n<600&&(r[n*3]=m,r[n*3+1]=g,r[n*3+2]=d,n++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let u=0;u<c;u++)a(l,u,h);this.mesh.geometry.instanceCount=n,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,i=this.w.far,n=e/2,r=new Float32Array(n*n*3),o=new Float32Array(n*n*3),a=[],l=(u,p)=>i[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,u))];for(let u=0;u<n;u++)for(let p=0;p<n;p++){let d=(u*n+p)*3,f=2*p,x=2*u;r[d]=t.x+(f+.5)*t.cell,r[d+1]=l(f,x),r[d+2]=t.z+(x+.5)*t.cell;let m=(l(f+1,x)-l(f-1,x))/80,g=(l(f,x+1)-l(f,x-1))/80,v=Math.hypot(m,1,g);o[d]=-m/v,o[d+1]=1/v,o[d+2]=-g/v}for(let u=0;u<n-1;u++)for(let p=0;p<n-1;p++){let d=u*n+p,f=r[d*3],x=r[d*3+2];f>90&&f<se-170&&x>90&&x<se-170||a.push(d,d+n,d+1,d+1,d+n,d+n+1)}let c=new Pe;c.setAttribute("position",new ei(r,3)),c.setAttribute("normal",new ei(o,3)),c.setIndex(a);let h=new le(c,new de({glslVersion:Me,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${We} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${se-8}.&&vP.z>8.&&vP.z<${se-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function rm(s){let t=new le(new Zo(1,48,24),new de({glslVersion:Me,side:Ri,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${We} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function m_(){let e=document.createElement("canvas");e.width=512,e.height=1024;let i=e.getContext("2d"),n=5,r=()=>(n=n*16807%2147483647)/2147483647,o=(u,p)=>{i.strokeStyle=p?"#6d6660":"#3a2c22",i.lineCap="round";for(let f=1022;f>24;f-=8)i.lineWidth=2+11*(f/1024),i.beginPath(),i.moveTo(u,f),i.lineTo(u,f-9),i.stroke();let d=p?34:74;for(let f=0;f<d;f++){let x=f/d,m=14+x*(1024*(p?.8:.93)),g=(p?60*r():6+104*Math.pow(x,.72)*(.72+.38*r()))+3;for(let v=0;v<(p?2:7);v++){let _=v%2?1:-1,b=g*(v<2?1:.35+.6*r()),M=b*(p?.1:.34+.2*r()),S=m+(r()-.5)*12;if(p){i.lineWidth=2.2,i.strokeStyle="#77706a",i.beginPath(),i.moveTo(u,S),i.quadraticCurveTo(u+_*b*.5,S-4,u+_*b,S+M),i.stroke();continue}let y=Math.max(3,b/3.2|0);for(let w=0;w<=y;w++){let A=w/y,E=u+_*b*A,P=S+M*A*A,N=11*(1-A*.55)+3,R=18+30*r()*(.5+A*.5);i.strokeStyle=`rgb(${R*.72|0},${R*1.22|0},${R*.88|0})`,i.lineWidth=1.9;for(let F=0;F<3;F++)i.beginPath(),i.moveTo(E,P),i.lineTo(E+_*N*(.3+.5*r()),P+N*(r()*1.25-.15)),i.stroke()}if(r()<.3)for(let w=1;w<=y;w++){let A=w/y;r()<.45||(i.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,i.beginPath(),i.ellipse(u+_*b*A,S+M*A*A-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*A,0,7),i.fill())}}}};o(128,!1),o(384,!0);let a=i.getImageData(0,0,512,1024),l=a.data,c=new Uint8Array(l);for(let u=0;u<l.length;u+=4)if(!c[u+3]){let p=u/4%512;l[u]=p<256?38:110,l[u+1]=p<256?56:104,l[u+2]=p<256?48:98,l[u+3]=0}let h=new os(new Uint8Array(l.buffer),512,1024,gi,ci);return h.generateMipmaps=!0,h.minFilter=Zi,h.magFilter=ii,h.anisotropy=4,h.needsUpdate=!0,h}var om=s=>`${We}${s?Jn:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,Zc=class{constructor(t,e,i,n){this.w=t,this.group=new $e,this.near=n?120:75,this.max=n?2600:1100;let r=this.u={...e,tTree:{value:m_()},uNear:{value:this.near},tLight:i},o=t.info.trees,a=this.ty=new Float32Array(o);for(let y=0;y<o;y++)a[y]=t.base(t.tx[y],t.tz[y])-.25;let l=new Pe;l.setAttribute("position",new te([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new de({glslVersion:Me,side:pe,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${se}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:om(!1)}),h=256,u=se/h,p=Array.from({length:u*u},()=>[]);for(let y=0;y<o;y++)p[Math.min(u-1,t.tz[y]/h|0)*u+Math.min(u-1,t.tx[y]/h|0)].push(y);let d=o>7e5;if(this.keep=n?[[2200,.5]]:d?[[2600,.25],[1100,.5]]:[[1500,.5]],this.thin=d||!n&&o>3e5,this.thin)for(let y of p)y.sort((w,A)=>(Math.imul(w,2654435761)>>>0)-(Math.imul(A,2654435761)>>>0));for(let y of p){if(!y.length)continue;let w=new Float32Array(y.length*4),A=new Float32Array(y.length),E=new $i;y.forEach((R,F)=>{w.set([t.tx[R],a[R],t.tz[R],t.th[R]],F*4),A[F]=t.tdead[R],E.expandByPoint(new H(t.tx[R],a[R],t.tz[R])),E.expandByPoint(new H(t.tx[R],a[R]+t.th[R],t.tz[R]))});let P=new Ln;P.index=l.index,P.setAttribute("position",l.attributes.position),P.setAttribute("aT",new Ci(w,4)),P.setAttribute("aK",new Ci(A,1)),P.instanceCount=y.length,P.boundingSphere=E.getBoundingSphere(new an),P.boundingSphere.radius+=6;let N=new le(P,c);this.group.add(N),(this.cards||=[]).push(N)}let f=[],x=[],m=[],g=[],v=(y,w,A)=>(f.push(...y),x.push(...w),m.push(...A),f.length/3-1);for(let y=0;y<4;y++){let w=y*Math.PI/4,A=Math.cos(w),E=Math.sin(w),P=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([N,R])=>v([N*A,R,N*E],[(N*.98+.5)*.5,1-R],[N*A*1.8,.5,N*E*1.8]));g.push(P[0],P[1],P[2],P[0],P[2],P[3])}let _=9,b=()=>(_=_*16807%2147483647)/2147483647;for(let y=0;y<64;y++){let w=Math.pow((y+.5)/64,.8),A=y*2.39996,E=.93-.84*w,P=(.06+.44*Math.pow(w,.75))*(.8+.4*b()),N=P*.38,R=.075+.1*w,F=Math.cos(A),O=Math.sin(A),U=.3+.6*b(),k=(L,W,$)=>[F*L-O*W,E-$,O*L+F*W],q=[F*.7,.75,O*.7],T=[v(k(0,-R*.4,0),[.25,U-.05],q),v(k(0,R*.4,0),[.25,U+.05],q),v(k(P*.6,R*.6,N*.4),[.25+.13,U+.05],q),v(k(P*.6,-R*.6,N*.4),[.25+.13,U-.05],q),v(k(P,R*.35,N),[.25+.205,U+.05],q),v(k(P,-R*.35,N),[.25+.205,U-.05],q)];g.push(T[0],T[1],T[2],T[0],T[2],T[3],T[3],T[2],T[4],T[3],T[4],T[5])}for(let y=0;y<=6;y++){let w=y/6*Math.PI*2,A=Math.cos(w),E=Math.sin(w);if(v([A*.035,-.03,E*.035],[.25,.97],[A,.1,E]),v([A*.012,.7,E*.012],[.25,.97],[A,.1,E]),y){let P=f.length/3-4;g.push(P,P+1,P+3,P,P+3,P+2)}}let M=new Ln;M.setAttribute("position",new te(f,3)),M.setAttribute("uv",new te(x,2)),M.setAttribute("normal",new te(m,3)),M.setIndex(g),this.a=new Ci(new Float32Array(this.max*4),4).setUsage(Nn),this.k=new Ci(new Float32Array(this.max),1).setUsage(Nn),M.setAttribute("aT",this.a),M.setAttribute("aK",this.k),M.instanceCount=0;let S=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${se}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new le(M,new de({glslVersion:Me,side:pe,uniforms:r,vertexShader:S+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:om(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new le(M,new de({glslVersion:Me,side:pe,uniforms:{...r,uTime:e.uTime},vertexShader:S+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count,c=Math.hypot(a.center.x-t.x,a.center.z-t.z),h=this.keep.find(u=>c>u[0]);o.instanceCount=h?Math.ceil(l*h[1]):l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,i=this.near+9,n=[];e.eachTree(t.x,t.z,i,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<i*i&&n.push([o,r])}),n.length>this.max?(n.sort((r,o)=>r[0]-o[0]),n.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(n.at(-1)[0])-9)):this.u.uNear.value=this.near,n.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=n.length}};var hf=(s,t)=>(s>>4)*1024+(t>>4);function lm(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},i=(f,x)=>f>6&&x>6&&f<se-6&&x<se-6,n=(f,x,m,g)=>m.some(v=>v.some((_,b)=>b&&g_(f,x,v[b-1],_)<g*g)),r=t.lifts.map(f=>f.line),o=t.buildings.map(f=>[...f.p,f.p[0]]),a=(f,x,m)=>{let g={a:f,b:x,kind:m},v=Math.ceil(Math.hypot(x[0]-f[0],x[1]-f[1])/6);for(let _=0;_<=v;_++){let b=hf(f[0]+(x[0]-f[0])*_/v,f[1]+(x[1]-f[1])*_/v),M=e.grid.get(b);M||e.grid.set(b,M=[]),M.includes(g)||M.push(g)}return g},l=(f,x)=>{let m=[];for(let g=1;g<f.length;g++){let v=f[g-1],_=f[g],b=Math.max(1,Math.round(Math.hypot(_[0]-v[0],_[1]-v[1])/x));for(let M=g>1?1:0;M<=b;M++)m.push([v[0]+(_[0]-v[0])*M/b,v[1]+(_[1]-v[1])*M/b])}return m},c=(f,x)=>t.runs.some(m=>m.line.some((g,v)=>{if(!v)return!1;let _=m.line[v-1],b=g[0]-_[0],M=g[1]-_[1],S=x[0]-f[0],y=x[1]-f[1],w=b*y-M*S;if(!w)return!1;let A=((f[0]-_[0])*y-(f[1]-_[1])*S)/w,E=((f[0]-_[0])*M-(f[1]-_[1])*b)/w;return A>=0&&A<=1&&E>-.35&&E<1.35})),h=(f,x,m)=>{let g=null,v=0;for(let[_,b]of l(f,8)){if(g&&Math.hypot(_-g[0],b-g[2])<.05)continue;let M=Math.hypot(...s.slope(_,b,3));if(!i(_,b)||M>1.35||n(_,b,o,5)||n(_,b,r,7)||x&&n(_,b,t.roads,12)){g=null;continue}let y=s.y(_,b),w=[_,y,b];if(e.poles.push(w),g&&!c([g[0],g[2]],[_,b])&&(e.spans.push([g,w]),a([g[0],g[2]],[_,b],"rope"),e.m+=Math.hypot(_-g[0],b-g[2]),x&&++v%8===4)){let A=_-g[0],E=b-g[2],P=Math.hypot(A,E),N=(_+g[0])/2,R=(b+g[2])/2,F=-E/P,O=A/P;m(N+F*3,R+O*3)||(F=-F,O=-O),e.signs.push([N,(y+g[1])/2,R,Math.atan2(F,O)])}g=w}},u=t.boundary,p=[...u,u[0]],d=(f,x)=>{let m=!1;for(let g=0,v=u.length-1;g<u.length;v=g++)u[g][1]>x!=u[v][1]>x&&f<(u[v][0]-u[g][0])*(x-u[g][1])/(u[v][1]-u[g][1])+u[g][0]&&(m=!m);return m};e.inside=d,h(p,!0,d);for(let f of t.ropes)h(f,!1);for(let f of t.gates)e.gates.push(f.map(([x,m])=>[x,s.y(x,m),m]));for(let f of t.fences){let x=null;for(let[m,g]of l(f,2.4)){if(!i(m,g)){x=null;continue}let v=[m,s.y(m,g),g];e.posts.push(v),x&&!c([x[0],x[2]],[m,g])&&(e.rails.push([x,v]),a([x[0],x[2]],[m,g],"fence")),x=v}}return e.cross=(f,x,m,g)=>{for(let v of new Set([hf(f,x),hf(m,g)]))for(let _ of e.grid.get(v)||[]){let{a:b,b:M}=_,S=m-f,y=g-x,w=M[0]-b[0],A=M[1]-b[1],E=S*A-y*w;if(Math.abs(E)<1e-9)continue;let P=((b[0]-f)*A-(b[1]-x)*w)/E,N=((b[0]-f)*y-(b[1]-x)*S)/E;if(P>=0&&P<=1&&N>=0&&N<=1){let R=Math.hypot(w,A),F=-A/R,O=w/R;return F*S+O*y>0&&(F=-F,O=-O),{kind:_.kind,nx:F,nz:O}}}return null},e}function g_(s,t,e,i){let n=i[0]-e[0],r=i[1]-e[1],o=Math.min(1,Math.max(0,((s-e[0])*n+(t-e[1])*r)/(n*n+r*r||1)));return(s-e[0]-n*o)**2+(t-e[1]-r*o)**2}var am=1.12;function cm(s,t,e){let i=s.ropes,n=new $e,r=Ui(t,e),o=(M,S)=>{let y=new yn(M,r,Math.max(1,S.length));return y.count=S.length,S.forEach((w,A)=>y.setMatrixAt(A,w)),y.frustumCulled=!1,n.add(y),y},a=Ve([[we(.017,.021,2.1,6),"#c9a767",_t(0,.55,0)],[we(.024,.024,.22,6),"#e4561b",_t(0,1.5,0)],...[.2,.6,1].map(M=>[we(.024,.024,.02,6),"#8f7340",_t(0,M,0)])]),l=o(a,i.poles.map((M,S)=>_t(M[0],M[1],M[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(M,S,y,w,A=5)=>Array.from({length:A+1},(E,P)=>{let N=P/A;return[M[0]+(S[0]-M[0])*N,M[1]+(S[1]-M[1])*N+y-4*N*(1-N)*w,M[2]+(S[2]-M[2])*N]});n.add(lf(i.spans.map(([M,S],y)=>c(M,S,am,.16+y*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],u=[];i.spans.forEach(([M,S],y)=>{let w=Math.max(2,Math.round(Math.hypot(M[0]-S[0],M[2]-S[2])/1.6)),A=.16+y*7%5*.025,E=Math.hypot(S[0]-M[0],S[2]-M[2])||1,P=(S[0]-M[0])/E*.05,N=(S[2]-M[2])/E*.05;for(let R=0;R<w;R++){let F=(R+.5)/w,O=M[0]+(S[0]-M[0])*F,U=M[1]+(S[1]-M[1])*F+am-4*F*(1-F)*A,k=M[2]+(S[2]-M[2])*F,q=.26+R*3%4*.03;for(let[T,L]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(O+P*T,U-q*L,k+N*T),u.push(L,y*3.7+R*1.3)}});let p=new Pe;p.setAttribute("position",new te(h,3)),p.setAttribute("uv",new te(u,2));let d=new le(p,new de({glslVersion:Me,side:pe,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${We} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));d.frustumCulled=!1,n.add(d);let f=i.signs.map(([M,S,y,w])=>["SKI AREA|BOUNDARY",M+Math.sin(w)*.05,S+1.02,y+Math.cos(w)*.05,w,1.5]),x=[];for(let[M,S]of i.gates){let y=[(M[0]+S[0])/2,(M[1]+S[1])/2,(M[2]+S[2])/2],w=Math.hypot(S[0]-M[0],S[2]-M[2]),A=Math.atan2(-(S[2]-M[2]),S[0]-M[0]);for(let E of[M,S])x.push([we(.07,.07,3.4,10),"#5b4630",_t(E[0],E[1]+1.3,E[2])]);x.push([Q(w+.3,.12,.1),"#5b4630",_t(y[0],y[1]+2.95,y[2],0,A)]);for(let E of[0,Math.PI])f.push(["OPEN|ACCESS GATE",y[0]+Math.sin(A+E)*.08,y[1]+2.55,y[2]+Math.cos(A+E)*.08,A+E,Math.min(2.6,w*.8)])}if(x.length){let M=new le(Ve(x),r);M.frustumCulled=!1,n.add(M),n.solid2=M}f.length&&n.add(er(f,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let m=Ve([[Q(.11,1.7,.11),"#6d5a45",_t(0,.45,0)]]),g=o(m,i.posts.map((M,S)=>_t(M[0],M[1],M[2],0,S*.3,Math.sin(S*5.1)*.03))),v=Ve([.42,.8,1.16].map(M=>[Q(1,.14,.035),"#8a7459",_t(0,M,0)])),_=i.rails.map(([M,S])=>{let y=new H(S[0]-M[0],S[1]-M[1],S[2]-M[2]),w=y.length(),A=Math.atan2(-y.z,y.x);return _t((M[0]+S[0])/2,(M[1]+S[1])/2,(M[2]+S[2])/2,0,A,Math.asin(y.y/w)).scale(new H(w+.1,1,1))}),b=o(v,_);return n.solid=[l,g,b,...n.solid2?[n.solid2]:[]],n}var uf=.158,Jc=1.9,Kc=.95,sr=(s=0,t=0,e=0)=>new H(s,t,e),fm=(s,t,e)=>Math.min(e,Math.max(t,s)),Qr=(s,t,e)=>(e=fm((e-s)/(t-s),0,1),e*e*e*(e*(6*e-15)+10)),hm="out vec3 vP, vN; out vec2 vU; void main(){ vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(modelMatrix)*normal); vU = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",va=(s,t,e)=>{let i=new Vi,n=s/2,r=t/2;return i.moveTo(-n+e,-r),i.lineTo(n-e,-r),i.absarc(n-e,-r+e,e,-Math.PI/2,0),i.lineTo(n,r-e),i.absarc(n-e,r-e,e,0,Math.PI/2),i.lineTo(-n+e,r),i.absarc(-n+e,r-e,e,Math.PI/2,Math.PI),i.lineTo(-n,-r+e),i.absarc(-n+e,-r+e,e,Math.PI,Math.PI*1.5),i},to=class{constructor(t,e,i){this.shared=t,this.root=new $e,this.root.matrixAutoUpdate=!1,this.mat=(n,r)=>new de({glslVersion:Me,uniforms:{...t,uC:{value:new H(...n)},uM:{value:r}},vertexShader:hm,fragmentShader:We+"in vec3 vP, vN; uniform vec3 uC; uniform float uM; out vec4 o; void main(){ vec3 n = normalize(vN), v = normalize(uEye - vP), h = normalize(v + uSun); vec3 c = uC*(SUNC*max(dot(n,uSun),0.)*.8 + SKYC*(.55+.45*n.y)) + skyBase(reflect(-v,n))*uM*(.35+.65*pow(1.-max(dot(n,v),0.),3.)) + SUNC*pow(max(dot(n,h),0.),90.)*uM; o = vec4(film(c),1.); }"}),this.glass=new de({glslVersion:Me,uniforms:{...t,tMap:{value:i||null},uOn:{value:1},uHas:{value:i?1:0}},vertexShader:hm,fragmentShader:We+"in vec3 vP, vN; in vec2 vU; uniform sampler2D tMap; uniform float uOn, uHas; out vec4 o; void main(){ vec3 n = normalize(vN), v = normalize(uEye - vP); float f = pow(1.-max(dot(n,v),0.),4.); vec3 s = uHas > .5 ? texture(tMap,vU).rgb : mix(vec3(.10,.30,.70),vec3(.75,.87,1.),vU.y); o = vec4(mix(s*uOn, film(skyBase(reflect(-v,n))), clamp(.03+f*.8,0.,.8)*(1.-uOn*.55)), 1.); }"}),this.shape(.49)}shape(t){if(this.aspect===t)return;this.aspect=t;for(let f of[...this.root.children])f.geometry.dispose(),this.root.remove(f);let e=uf,i=e*t,n=.0125,r=this.mats||=[this.mat([.03,.035,.045],.5),this.mat([.55,.58,.64],.9),this.mat([.01,.01,.014],1)],o=(f,x,m,g=0,v=0)=>{let _=new le(f,x);return _.position.set(g,v,m),_.frustumCulled=!1,_.updateMatrix(),this.root.add(_),_};o(new hs(va(i-.002,e-.002,n-.001),{depth:.006,bevelThickness:.001,bevelSize:.001,bevelSegments:3,curveSegments:8}),r[1],-.0075),o(new _n(va(i-.0012,e-.0012,n),10),r[2],55e-5);let a=.0032,l=new _n(va(i-a*2,e-a*2,n-a),10),c=l.attributes.position,h=l.attributes.uv;for(let f=0;f<c.count;f++)h.setXY(f,c.getX(f)/(i-a*2)+.5,c.getY(f)/(e-a*2)+.5);o(l,this.glass,8e-4);let u=o(new _n(va(i-.003,e-.003,n),10),r[0],-.0087);u.rotation.y=Math.PI,u.updateMatrix();let p=Math.min(i,e)/2-.021,d=e/2-.021;o(new hs(va(.034,.034,.008),{depth:.0012,bevelEnabled:!1}),r[0],-.0102,p,d);for(let[f,x]of[[-.008,.008],[-.008,-.008],[.008,0]]){let m=o(new cs(.0062,.0062,.0014,20),r[2],-.0112,p+f,d+x);m.rotation.x=Math.PI/2,m.updateMatrix()}}},um=new Ce,x_=new Kt,v_=sr(1,1,1);function dm(s,t,e,i,n,r){let o=n?Qr(0,.19,s)*(1-Qr(.23,.4,s)):0,a=Qr(n?.22:.06,.4,s),l=Qr(.49,.84,s),c=Math.sin(Math.PI*fm((s-.39)/.11,0,1)),h=t(.17,1.045-.035*c,-.155),u=t(.3,1.16,-.47),p=t(.045,1.355,-.43),d=1-l,f=sr().addScaledVector(h,d*d).addScaledVector(u,2*d*l).addScaledVector(p,l*l),x=sr().subVectors(i,p).normalize(),m=sr(0,1,0).applyQuaternion(e),g=sr().crossVectors(m,x).normalize();m.crossVectors(x,g);let v=new Ce().setFromRotationMatrix(x_.makeBasis(g,m,x)),_=e.clone().multiply(um.setFromEuler(new oi(.15,.25,.1))),b=_.slerp(v,Qr(.52,.86,s));b.multiply(um.setFromAxisAngle(sr(0,1,0),Math.sin(Math.PI*l)*.9));let M=sr(.006,r?-.08:-.092,r?-.03:-.022).applyQuaternion(b).add(f);return{pass:o,pocket:a,up:l,pos:f,q:b,glove:M,shown:s>.455,look:Qr(.42,.75,s),m:new Kt().compose(f,b,v_)}}var y_=Math.PI*2,df=(s,t,e)=>Math.min(e,Math.max(t,s)),Hi=(s,t,e)=>s+(t-s)*e,ya=s=>(s=df(s,0,1),s*s*(3-2*s)),__=.105,M_=-.17,pm=1.7,mm=3.7,b_=s=>.72+.3*Math.abs(s),pf=(s,t=0)=>Math.max(Math.abs(s)/b_(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),ff=(s,t)=>{let e=t>0?__:M_;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function gm(s,t,e=0){let i=Math.abs(pf(t,e)),n=ya((Math.abs(t)-2)/1.4),r=Hi(.61,.37,n),o=i?r*Math.abs(t)/i/2:0,a=df(o/.3,0,1),l=.3*a*(1-n*.75),c=-Hi(.56,.74,n)*a;if(s-=Math.floor(s),s<r){let _=s/r,b=_<.16?l*(1-ya(_/.16)):_>.55?c*ya((_-.55)/.45)**1.3:0;return[...ff(Hi(-o,o,_),b),b]}let h=(s-r)/(1-r),u=ff(o,c),p=ff(-o,l),d=i?(1-r)/i*Math.abs(t):0,f=2*h**3-3*h*h+1,x=h**3-2*h*h+h,m=-2*h**3+3*h*h,g=h**3-h*h,v=Hi(.055+.035*a,.23,n)*Math.sin(Math.PI*h**Hi(.8,.62,n));return[f*u[0]+m*p[0]+v,f*u[1]+m*p[1]+(x+g)*d*.8,h<.72?Hi(c,l,ya(h/.72))-n*.45*Math.sin(Math.PI*df(h/.7,0,1)):l]}function xm(s,t,e=0){let i=ya((Math.abs(t)-2)/1.4),n=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(y_*o*(s-a));return{run:i,drop:Hi(.018*n,.072,i),bob:Hi(.018*n*r(2,.3),-.042*r(2,.185),i),sway:-Hi(.03,.012,i)*n*r(1,.3),yaw:-Hi(.13,.16,i)*n*r(1,.02),tilt:-Hi(.05,.06,i)*n*r(1,.3),chest:Hi(.15,.24,i)*n*r(1,.04),pitch:-Hi(.05+.02*n,.23,i)-.018*n*r(2,.1),swing:[-1,1].map(o=>o*Hi(.46*n,.78,i)*r(1,.03)),bend:[-1,1].map(o=>Hi(.3+.26*n*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),i))}}var Fi=(s=0,t=0,e=0)=>new H(s,t,e),eo=Fi(),wi=1/120;var vm=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],rr=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],ym=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&Fi(...s)),w_=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],T_=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],A_=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],jc=class{constructor(t,e,i,n,r=1,o=null,a=Math.random){this.w=n,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(d=>d.clone()),this.q=this.p.map(d=>d.clone());let l=Fi(e.vx,e.vy,e.vz),c=l.length(),h=Fi(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let u=h.multiplyScalar(-Math.min(3,.8+i*.1+c*.05)).add(Fi((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((d,f)=>{let x=Fi().crossVectors(u,eo.copy(d).sub(p)).add(l);f>4&&f<9&&x.add(Fi(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[f].addScaledVector(x,-wi)}),this.off=i>8||c>13,this.skis=[0,1].map(d=>{let f=o[d],x=Fi(0,.02,-.8).applyMatrix4(f),m=Fi(0,.02,.9).applyMatrix4(f),g=Fi(0,1,0).transformDirection(f),v=()=>(a()-.5)*2,_=l.clone().multiplyScalar(.75+a()*.35).add(Fi(v()*.4,.3+a()*.5,v()*.4)),b=Fi(v()*.7,v()*.7,v()*.7);return{p:[x,m],q:[x,m].map((M,S)=>M.clone().addScaledVector(_.clone().addScaledVector(b,S?1:-1),-wi)),up:g,len:x.distanceTo(m),at:this.off?.03+d*.16+a()*.12:1e9}}),this.tips=[0,1].map(d=>{let f=this.p[7+d].clone().add(Fi(0,-.7,.6));return{p:f,q:f.clone().addScaledVector(l,-wi)}})}ground(t,e,i,n){let r=this.w.y(t.x,t.z);if(t.y-i>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+i-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,u=l*o[0]+c*o[1]+h*o[2];l-=u*o[0],c-=u*o[1],h-=u*o[2];let p=Math.hypot(l,c,h),d=p?Math.min(1,n*Math.max(a,9.8*wi*wi)*1.3/p):0;return e.x+=l*d+o[0]*u*.85,e.y+=c*d+o[1]*u*.85,e.z+=h*d+o[2]*u*.85,!0}stick(t,e,i,n,r=1,o=1){let a=eo.subVectors(e,t),l=a.length()||1e-6,c=(l-i)/l*n,h=r+o;t.addScaledVector(a,c*r/h),e.addScaledVector(a,-c*o/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=wi;)this.acc-=wi,this.sub()}sub(){let{p:t,q:e,s:i,w:n}=this,r=this.k;this.t+=wi;let o=9.81*wi*wi,a=0,l=Fi(),c=Fi();t.forEach((f,x)=>{a+=rr[x],l.addScaledVector(f,rr[x]),c.addScaledVector(eo.subVectors(f,e[x]),rr[x])}),l.divideScalar(a),c.divideScalar(a);let h=(i.vx*wi-c.x)*10*wi+(i.x-l.x)*30*wi*wi,u=(i.vz*wi-c.z)*10*wi+(i.z-l.z)*30*wi*wi,p=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((f,x)=>{let m=e[x],g=f.x,v=f.y,_=f.z,b=g-m.x,M=v-m.y,S=_-m.z;f.x+=c.x+(b-c.x)*(.997-p)+h,f.y+=c.y+(M-c.y)*(.997-p)-o,f.z+=c.z+(S-c.z)*(.997-p)+u,m.set(g,v,_)});let d=[];n.eachTree(l.x,l.z,2.2,f=>{d.push([n.tx[f],n.tz[f],.16+n.th[f]*.012])});for(let f=0;f<7;f++){if(f<6)for(let[m,g,v]of d){let _=l.x-m,b=l.z-g,M=Math.hypot(_,b)||1;t.forEach((S,y)=>{let w=S.x-m,A=S.z-g,E=Math.hypot(w,A),P=v+vm[y];E<P&&(S.x+=_/M*(P-E),S.z+=b/M*(P-E))})}for(let[m,g,v]of w_)this.stick(t[m],t[g],ym[m].distanceTo(ym[g])*r,v,1/rr[m],1/rr[g]);for(let[m,g,v]of T_)this.stick(t[m],t[g],v*r,1,1/rr[m],1/rr[g]);for(let[m,g,v]of A_)t[m].distanceTo(t[g])<v*r&&this.stick(t[m],t[g],v*r,.5);let x=this.front(9,10);for(let[m,g,v,_]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let b=eo.copy(t[g]).sub(t[m]).dot(x)-t[v].clone().sub(t[m]).dot(x)*.5;if(b*_<.015){let M=(.015*_-b)*.4;t[g].addScaledVector(x,M),t[m].addScaledVector(x,-M*.3),t[v].addScaledVector(x,-M*.3)}}t.forEach((m,g)=>this.ground(m,e[g],vm[g]*r,f?0:g>6&&g<9?.5:.75))}for(let f of this.skis)if(!(this.t<f.at)){f.p.forEach((x,m)=>{let g=f.q[m],v=x.x,_=x.y,b=x.z;x.x+=(v-g.x)*.998,x.y+=(_-g.y)*.998-o,x.z+=(b-g.z)*.998,g.set(v,_,b)});for(let x=0;x<3;x++){this.stick(f.p[0],f.p[1],f.len,1);let m=0;if(f.p.forEach((g,v)=>{m+=this.ground(g,f.q[v],.015,x?0:.7)}),m&&!x){let g=n.normal(f.p[0].x,f.p[0].z,.5);f.up.lerp(eo.set(...g),.05*m).normalize()}}}this.tips.forEach((f,x)=>{let m=f.p.x,g=f.p.y,v=f.p.z;f.p.x+=(m-f.q.x)*.996,f.p.y+=(g-f.q.y)*.996-o,f.p.z+=(v-f.q.z)*.996,f.q.set(m,g,v);for(let _=0;_<2;_++)this.stick(t[7+x],f.p,1*r,1,.1,1),this.ground(f.p,f.q,.01,_?0:.3)})}front(t,e){let i=eo.subVectors(this.p[e],this.p[t]).clone();return Fi().subVectors(this.p[1],this.p[0]).cross(i).normalize()}};var Gt=(s=0,t=0,e=0)=>new H(s,t,e),dn=(s,t,e)=>Math.min(e,Math.max(t,s)),xi=(s,t,e)=>{let i=dn(.5+.5*(t-s)/e,0,1);return t+(s-t)*i-e*i*(1-i)},so=Math.hypot,ki=(s,t,e,i,n,r,o)=>{let a=n[0]-i[0],l=n[1]-i[1],c=n[2]-i[2],h=dn(((s-i[0])*a+(t-i[1])*l+(e-i[2])*c)/(a*a+l*l+c*c),0,1);return so(s-i[0]-a*h,t-i[1]-l*h,e-i[2]-c*h)-r-(o-r)*h},ji=(s,t,e,i,n)=>(so((s-i[0])/n[0],(t-i[1])/n[1],(e-i[2])/n[2])-1)*Math.min(...n),_a=(s,t,e,i,n,r)=>{let o=Math.abs(s-i[0])-n[0]+r,a=Math.abs(t-i[1])-n[1]+r,l=Math.abs(e-i[2])-n[2]+r;return so(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function Qc(s,t,e,i){let n=[0,1,2].map(x=>Math.ceil((e[x]-t[x])/i)+1),[r,o,a]=n,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=[],u=[],p=[],d=(x,m,g)=>x+r*(m+o*g);for(let x=0;x<a;x++)for(let m=0;m<o;m++)for(let g=0;g<r;g++)l[d(g,m,x)]=s(t[0]+g*i,t[1]+m*i,t[2]+x*i);for(let x=0;x<a-1;x++)for(let m=0;m<o-1;m++)for(let g=0;g<r-1;g++){let v=0,_=0,b=0,M=0,S=0,y=d(g,m,x);for(let R=0;R<8;R++)l[d(g+(R&1),m+(R>>1&1),x+(R>>2))]<0&&(v|=1<<R);if(!v||v===255)continue;for(let R=0;R<8;R++)for(let F=1;F<8;F<<=1){let O=R|F;if(O===R||!((v>>R^v>>O)&1))continue;let U=l[d(g+(R&1),m+(R>>1&1),x+(R>>2))],k=l[d(g+(O&1),m+(O>>1&1),x+(O>>2))],q=U/(U-k);_+=(R&1)+(F===1?q:0),b+=(R>>1&1)+(F===2?q:0),M+=(R>>2)+(F===4?q:0),S++}_=t[0]+(g+_/S)*i,b=t[1]+(m+b/S)*i,M=t[2]+(x+M/S)*i;let w=i*.7,A=s(_+w,b,M)-s(_-w,b,M),E=s(_,b+w,M)-s(_,b-w,M),P=s(_,b,M+w)-s(_,b,M-w),N=so(A,E,P)||1;c[y]=h.length/3,h.push(_,b,M),u.push(A/N,E/N,P/N)}let f=[1,r,r*o];for(let x=1;x<a-1;x++)for(let m=1;m<o-1;m++)for(let g=1;g<r-1;g++){let v=d(g,m,x);for(let _=0;_<3;_++){let b=l[v]<0,M=l[v+f[_]]<0;if(b===M)continue;let S=f[(_+1)%3],y=f[(_+2)%3],w=[c[v],c[v-S],c[v-S-y],c[v-y]];w.some(A=>A<0)||(b?p.push(w[0],w[1],w[2],w[0],w[2],w[3]):p.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:u,I:p}}var or=.095,E_=.41,C_=.4063,no=.29,Ma=.265,pn=[.5,-.866,0],Un=[.185,1.43,0],Mn=[Un[0]+no*pn[0],Un[1]+no*pn[1],0],mf=[Mn[0]+Ma*pn[0],Mn[1]+Ma*pn[1],0],ba=[0,.115,.03],he={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},gf=17,qi=(s,t)=>[s[0]*t,s[1],s[2]],Wi={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function R_(s,t,e,i=.012){let n=e/.76,r=Math.abs(s),o=ji(s,t,e,[0,.955,.008],[.172,.135,.135]);o=xi(o,ki(s,t,n,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=xi(o,ki(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=xi(o,ki(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=xi(o,ji(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=xi(o,ji(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*dn((t-.845)/.008,0,1));let a=ki(r,t,e,[or,.93,0],[.098,.52,-.006],.103,.074);a=xi(a,ki(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=xi(a,ki(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=xi(o,a,.045);let l=ki(r,t,e,Un,Mn,.076,.062);return l=xi(l,ki(r,t,e,Mn,[Mn[0]+.235*pn[0],Mn[1]+.235*pn[1],0],.062,.05),.025),o=xi(o,l,.035),t<.8?Math.max(o,i*dn((.8-t)/.06,0,1)-r):o}var I_=(s,t,e,i)=>{let n=_a(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)n=xi(n,ki(s,t,e,[i*-.004,-.036-r*.021,-.036],[i*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return n=xi(n,ki(s,t,e,[i*-.026,-.02,-.02],[i*-.03,-.052,-.046],.015,.013),.01),xi(n,ki(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function P_(s,t,e){let i=t-.1,n=_a(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);n=xi(n,ki(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),n=xi(n,ji(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])n=Math.min(n,_a(s,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])n=Math.min(n,_a(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(n,-(t-.036))}function th(s=1){let t=[],e=[],i=[],n=[],r=[],o=[],a=(v,_,b,M)=>{let S=t.length/3;for(let y=0;y<v.P.length;y+=3){let w=[v.P[y],v.P[y+1],v.P[y+2]],A=[v.Q[y],v.Q[y+1],v.Q[y+2]];if(M&&(w=M(w,1),A=M(A,0)),t.push(...w),e.push(...A),i.push(_),typeof b=="function"){let E=b(w);n.push(...E[0]),r.push(...E[1])}else n.push(b,0,0,0),r.push(1,0,0,0)}for(let y of v.I)o.push(y+S)},l=[[he.pelvis,[0,.9,0],[0,.98,0],.13],[he.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((v,_)=>[[he.th[_],qi([or,.9,0],v),qi([.098,.53,0],v),.085],[he.sh[_],qi([.098,.51,0],v),qi([.1,.2,.03],v),.08],[he.ua[_],qi([Un[0]+.02,Un[1]-.02,0],v),qi(Mn,v),.07],[he.fa[_],qi(Mn,v),qi(mf,v),.055]])],c=([v,_,b])=>{let M=l.map(([A,E,P,N])=>A!==he.pelvis&&A!==he.chest&&Math.sign(E[0])!==Math.sign(v)&&Math.abs(v)>.012?[A,9]:[A,ki(v,_,b,E,P,N,N)]).sort((A,E)=>A[1]-E[1]),S=M[0][1],y=M.slice(0,4).map(A=>Math.max(0,1-(A[1]-S)/.085)**2),w=y.reduce((A,E)=>A+E);return[M.slice(0,4).map(A=>A[0]),y.map(A=>A/w)]};a(Qc((v,_,b)=>R_(v,_,b,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),Wi.cloth,c);let h=s>2.5,u=h?3:s>1.5?1.7:1,p=.0095*u,d=(v,_,b,M,S=p)=>a(Qc(v,_,b,S),M,he.head);d((v,_,b)=>{let M=ji(v,_,b,[0,1.655,-.004],[.076,.108,.094]);return M=xi(M,ji(v,_,b,[0,1.595,-.028],[.052,.045,.06]),.03),M=xi(M,ki(v,_,b,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),M},[-.1,1.5,-.15],[.1,1.79,.12],Wi.skin),d((v,_,b)=>{let M=ki(v,_,b*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return M=xi(M,ji(v,_,b,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(M,_-1.634-b*.1)},[-.11,1.4,-.14],[.11,1.66,.12],Wi.gaiter),d((v,_,b)=>{let M=Math.abs(v),S=ji(v,_,b,[0,1.695,.012],[.114,.118,.139]);S=xi(S,ji(M,_,b,[.072,1.655,.02],[.04,.078,.062]),.025);let y=1.722-.02*dn((b+.1)/.1,0,1)-(b>-.02?.11*dn((b+.02)/.05,0,1):0);if(S=Math.max(S,y-_),s<1.5)for(let w of[0,.042])S=Math.max(S,-_a(M,_,b,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],Wi.helmet);let f=(v,_,b,M)=>{let S=so(v*.92,b+.012);return Math.max(Math.abs(S-.102)-M,Math.abs(_-1.676-.004*Math.cos(v*40))-.037+.1*Math.max(0,.018-Math.abs(v))*(_<1.66?1:0)*8,b+.022+Math.abs(v)*.1)};h||d((v,_,b)=>f(v,_,b,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],Wi.strap,.0085*u),d((v,_,b)=>{let M=so(v*.92,b+.012);return Math.max(M-.1175-(h?.012:0),(h?.075:.1)-M,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(v))*.7:0),b+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],Wi.lens,.0075*u),h||d((v,_,b)=>Math.max(Math.abs(ji(v,_,b,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-b*.16)-.016,-b-.045),[-.14,1.6,-.1],[.14,1.78,.18],Wi.strap,.01*u),h||d((v,_,b)=>{let M=.035+.012*Math.sin(_*28);return ki(v,_,b,[0,1.6,.085],[0,1.36,.125],M,.016)},[-.08,1.32,.02],[.08,1.67,.18],Wi.hair,.013*u),d((v,_,b)=>{let M=.0022*Math.sin(Math.atan2(b,v)*26),S=ji(v,_,b,[0,1.7,.01],[.109,.122,.131]),y=Math.max(ji(v,_,b,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+b*.12)-.026),w=1.712-(b>0?.05*dn(b/.06,0,1):0);return Math.min(Math.max(xi(S-M,y-M,.012),w-_),ji(v,_,b,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(v*260)*Math.sin(_*260)*Math.sin(b*260))},[-.13,1.62,-.14],[.13,1.89,.17],Wi.beanie);let x=Gt(...pn);[-1,1].forEach((v,_)=>{let b=new Kt().compose(Gt(...qi(mf,v)),new Ce().setFromUnitVectors(Gt(0,-1,0),Gt(pn[0]*v,pn[1],0)),Gt(1,1,1)),M=(R,F)=>{let O=Gt(...R);return F?O.applyMatrix4(b):O.transformDirection(b),O.toArray()};a(Qc(h?(R,F,O)=>ji(R,F,O,[0,-.045,-.01],[.045,.062,.045]):(R,F,O)=>I_(R,F,O,v),[-.08,-.14,-.08],[.08,.1,.07],.0085*u),Wi.glove,he.fa[_],M),a(Qc(P_,[-.1,.02,-.22],[.1,.41,.14],.0125*u),Wi.boot,R=>{let F=dn((R[1]-.1)/.12,0,1),O=F*F*(3-2*F);return[[he.foot[_],he.sh[_],0,0],[1-O,O,0,0]]},(R,F)=>F?[R[0]+v*.1,R[1],R[2]]:R);let S=1.74,y=h?8:s>1.5?16:30,w={P:[],Q:[],I:[]},A=(R,F,O,U)=>{let k=w.P.length/3,q=Gt(...F).sub(Gt(...R)),T=Gt(...O).sub(Gt(...R)),L=q.cross(T).normalize().toArray();for(let W of[R,F,O,U])w.P.push(...W),w.Q.push(...L);w.I.push(k,k+1,k+2,k,k+2,k+3)},E=null;for(let R=0;R<=y;R++){let F=R/y,O=-(.47-F)*S,U=Math.abs(F-.5)*2,k=F<.1?Math.sqrt(Math.max(.02,1-((.1-F)/.1)**2)):F>.975?.8:1,q=(.044+.019*U*U)*k,T=F<.14?((.14-F)/.14)**2*.105:F>.94?((F-.94)/.06)**2*.022:0,L=.006+.009*(1-U),W=[[-q,T,O],[q,T,O],[q,T+.004,O],[q*.82,T+L,O],[-q*.82,T+L,O],[-q,T+.004,O]];if(E)for(let $=0;$<6;$++)A(E[$],W[$],W[($+1)%6],E[($+1)%6]);E=W}let P=(R,F)=>{let[O,U,k]=R,[q,T,L]=F,W=($,et,V)=>[O+q*$,U+T*et,k+L*V];A(W(-1,1,1),W(1,1,1),W(1,1,-1),W(-1,1,-1)),A(W(-1,-1,1),W(1,-1,1),W(1,1,1),W(-1,1,1)),A(W(1,-1,-1),W(-1,-1,-1),W(-1,1,-1),W(1,1,-1)),A(W(1,-1,1),W(1,-1,-1),W(1,1,-1),W(1,1,1)),A(W(-1,-1,-1),W(-1,-1,1),W(-1,1,1),W(-1,1,-1))};a(w,Wi.ski,he.ski[_]),w.P=[],w.Q=[],w.I=[],P([0,.027,-.2],[.027,.014,.05]),P([0,.052,-.205],[.026,.016,.026]),P([0,.027,.115],[.027,.014,.06]),P([0,.062,.125],[.024,.026,.022]),P([0,.02,.125],[.066,.004,.012]),a(w,Wi.strap,he.ski[_]);let N=(R,F,O,U)=>{let k=h?3:7;for(let q=0;q<k;q++){let T=(L,W,$)=>[Math.cos(L/k*6.2832)*$,W,Math.sin(L/k*6.2832)*$];A(T(q,R,O),T(q,F,U),T(q+1,F,U),T(q+1,R,O))}};w.P=[],w.Q=[],w.I=[],N(-1.08,-.05,.0055,.008),a(w,Wi.pole,he.pole[_]),w.P=[],w.Q=[],w.I=[],N(-.07,.06,.014,.015),N(.06,.068,.015,.003),N(-1,-.985,.046,.02),N(-.985,-.98,.02,.005),a(w,Wi.strap,he.pole[_])});let m=new Pe,g=(v,_)=>new te(v,_);return m.setAttribute("position",g(t,3)),m.setAttribute("normal",g(e,3)),m.setAttribute("aMat",g(i,1)),m.setAttribute("aSk",g(n,4)),m.setAttribute("aSw",g(r,4)),m.setIndex(o),m}var bm=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${gf}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${se}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,Sm=s=>`${We}${Jn} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var xf=s=>{let t=new Se;return t.setStyle(s),t},Us=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],_m,Mm,io,wm=!1,Tm=s=>{wm=s};function ih(){return wm?(io||=th(3.1),[io,io,io]):(_m||=th(1),Mm||=th(1.9),io||=th(3.1),[_m,Mm,io])}var ps=new Ce,L_=Gt(1,1,1),hi=(s,t)=>{let e=s.clone().negate().normalize(),i=t.clone().negate();return i.addScaledVector(e,-i.dot(e)).normalize(),new Ce().setFromRotationMatrix(new Kt().makeBasis(Gt().crossVectors(e,i),e,i))},N_=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[or,.93,0],[.098,.52,0],[.1,0,0],Un,Mn,[0,0,0],[0,0,0]].flatMap(s=>[qi(s,-1),s])],D_=[[he.pelvis,[0,.95,0]],[he.chest,[0,1.42,0]],[he.head,[0,1.7,-.01]],...[[he.chest,Un],[he.ua,Mn],[he.fa,mf],[he.pelvis,[or,.93,0]],[he.th,[.098,.52,0]],[he.foot,[.1,ba[1],ba[2]]]].flatMap(([s,t])=>[-1,1].map((e,i)=>[s.length?s[i]:s,qi(t,e)]))],U_=Array(11).fill("#888"),nh=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],sh=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],rh=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],F_=0,k_=s=>{let t=F_++;return{c:[s[0],s[1],s[2],s[3],s[1],rh[t%6],nh[(t*5+1)%6],sh[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var z_=new Kt().makeRotationZ(Math.PI/2),Fn=class{constructor(t,e,i={}){this.root=new $e;let n=i.outfit||Us[0];this.m=Array.from({length:gf},()=>new Kt),this.set=Gt(1,i.tone??.1,i.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:U_.map(xf)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new de({glslVersion:Me,uniforms:r,vertexShader:bm("skin"),fragmentShader:Sm("skin"),side:pe});let[o,a]=ih();this.mesh=new le(i.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...k_(n),...i.look||{}}),i.scale&&this.root.scale.setScalar(this.scale=i.scale),this.dmat=new de({glslVersion:Me,uniforms:{uB:r.uB,uSet:{value:Gt(1,0,0)}},side:pe,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${gf}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new le(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Gt(),this.on=1}look(t){t.c.forEach((e,i)=>this.u.uPal.value[i].copy(xf(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,i,n,r){let o=Gt().subVectors(e,t),a=o.length();a>(i+n)*.999&&(e.copy(t).addScaledVector(o,(i+n)*.999/a),a=(i+n)*.999),o.normalize();let l=(i*i+a*a-n*n)/(2*a),c=Math.sqrt(Math.max(0,i*i-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),c)}update(t,e,i,n){let r=this.pose,o=Math.min(1,i*9),a=(nt,ct)=>(r[nt]=(r[nt]||0)+(ct-(r[nt]||0))*o,r[nt]),l=!!t.onFoot,c=t.walkAmt||0,h=n==="bench",u=[-1,1],p=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),d=a("g",t.air&&e.grab?1:0),f=0,x=a("w",t.air||l||n?0:t.wedge||0),m=a("a",t.air?1:t.rail?.75:0),g=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),v=a("e",t.edge||0),_=a("i",!l&&!n&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+i*(t.skating?5:0),r.time=(r.time||Math.random()*9)+i,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+i;let b=l||n||t.air||x>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),M=-(t.lean||0)*(1-m),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-i/.95);let y=n?0:Math.sin(Math.PI*r.dip)**2,w=l?xm(t.walk||0,t.walkV||0,t.walkTurn||0):null,A=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),E=l?1-c:0,P=t.skating?1:0,N=a("sk1",P),R=Math.sin(r.sk),F=l||_>.9?Math.sin(Math.PI*dn((r.time%17-13)/2.2,0,1))**.7*(l?E:1):0,O=this.hold||0,U=null,k=u.map(nt=>Gt(nt*(.115+.05*m+.04*Math.abs(v)),0,-nt*v*.13+0)),q=M*.95-g*.42,T=u.map((nt,ct)=>new oi(d*-.3+m*.06,nt*(.3*x-.34*N),q+d*nt*.12+nt*.1*x));x>.01&&k.forEach((nt,ct)=>{nt.x+=u[ct]*.13*x}),N>.01&&k.forEach((nt,ct)=>{let Vt=u[ct]*R,Rt=Math.max(0,Vt),Xt=Math.max(0,-Vt);nt.x+=u[ct]*(.05+.3*Rt*Rt)*N,nt.z+=(.24*Rt*Rt-.1*Xt)*N,nt.y+=.07*Math.max(0,Math.cos(r.sk)*-u[ct])*(1-Rt)*N});let L=t.soft?.046:.022;l&&k.forEach((nt,ct)=>{let[Vt,Rt,Xt]=gm((t.walk||0)+ct*.5,t.walkV||0,t.walkTurn||0),oe=c,xe=Math.abs(t.walkV||0)>2.6?.065:.095;nt.set(u[ct]*((.115+.01*A*u[ct])*(1-oe)+xe*oe),Vt*oe,Rt*oe+u[ct]*.035*(1-oe)),T[ct].set(Xt*oe,-u[ct]*(.16-.09*oe),0),nt.y-=.036*Math.cos(Xt*oe)+L,nt.z-=.036*Math.sin(Xt*oe)});let W=[0,0];if(l&&t.under){let nt=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,ct=Math.cos(nt),Vt=Math.sin(nt);k.forEach((Rt,Xt)=>{let oe=dn((t.under(this.root.position.x+(Rt.x*ct+Rt.z*Vt)*this.scale,this.root.position.z+(Rt.z*ct-Rt.x*Vt)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+Xt]=(r["g"+Xt]||0)+(oe-(r["g"+Xt]||0))*Math.min(1,i*16),W[Xt]=r["g"+Xt],Rt.y+=W[Xt]})}n&&k.forEach((nt,ct)=>{let Vt=h?0:Math.sin(r.time*1.25+ct*1.9);nt.set(u[ct]*.125,h?0:.06+.008*Vt,h?-.44:-.47+.035*Vt),T[ct].set(h?0:.1+.07*Vt,-u[ct]*.04,0)}),f>.02&&k.forEach((nt,ct)=>{nt.x+=u[ct]*.2*f,nt.y+=.14*f*ct,T[ct].y+=(ct?-.7:.5)*f,T[ct].z+=(ct?.3:-.2)*f});let $=n?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),et=Gt(-Math.sin(M)*$*.96,$*Math.cos(M),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);n&&et.set(0,h?.565:.56,h?.02:-.03),f>.01&&et.lerp(Gt(.05,.26,.1),f),l&&et.set(w.sway*c+.028*A*E,.906-L-.01*E*Math.abs(A)+(w.bob-w.drop)*c+Math.min(W[0],W[1])*.85,.012-.03*w.run*c),N>.01&&(et.x-=.13*R*N,et.y-=.03*N),et.y-=.27*y,et.z+=.1*y,_&&!l&&(et.x+=.02*A*_);let V=n?h?-.1:.04:l?w.pitch*c-.035*E-.75*y+dn((t.walkUp||0)*-.35,-.22,.16)*c:-.75*y-N*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+d*.5+f*.4-m*.1),K=M*-.42,st=l?w.chest*c:-v*.3+g*.75,J=new Ce().setFromEuler(l?new oi(V*.5,w.yaw*c,w.tilt*c-.035*A*E,"YXZ"):new oi(V*.42,st*.3,M*.5,"YXZ")),ht=new Ce().setFromEuler(new oi(V,st,l?w.tilt*-.35*c+.02*A*E:M+K-R*.1*N,"YXZ")),mt=Gt(0,1,0),Et=(...nt)=>this.bone(...nt),wt=ps;Et(he.pelvis,[0,.95,0],wt,et,J);let bt=Gt(0,.04,0).applyQuaternion(J).add(et);bt.y+=S,Et(he.chest,[0,.99,0],wt,bt,ht);let Ht=(nt,ct,Vt)=>Gt(nt,ct-.99,Vt).applyQuaternion(ht).add(bt),at=Ht(0,1.497,.004),xt=new oi(V*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),st*(l?.08:.45)-v*.22+(l?(t.walkTurn||0)*-.3:0)+(_||n||E>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(n?1:l?E:_):0),M*.18,"YXZ");if(O){let nt=dn((O-.42)/.3,0,1);xt.x+=(-.5-xt.x)*nt,xt.y*=1-nt}Et(he.head,[0,1.52,0],wt,at,new Ce().setFromEuler(xt)),this.eye.set(0,.16,-.13).applyEuler(xt).add(at);let gt=[];O&&(U=dm(O,Ht,ht,this.eye,this.on&&!(n&&!h),this.wide)),u.forEach((nt,ct)=>{let Vt=new Ce().setFromEuler(T[ct]),Rt=Gt(...ba).applyQuaternion(Vt).add(k[ct]),Xt=Gt(nt*or,-.02,0).applyQuaternion(J).add(et),oe=Gt(0,0,-1).applyQuaternion(Vt),xe=Gt(nt*(n?.04:.1)-M*.35,.15,-1),X=this.joint(Xt,Rt,E_,C_,xe),Ke=Rt.clone().sub(Gt(...ba).applyQuaternion(Vt));Et(he.foot[ct],[nt*.1,0,0],wt,Ke,Vt),Et(he.ski[ct],[0,0,0],wt,Ke,Vt);let ye=Gt().subVectors(X,Xt),Ue=Gt().subVectors(Rt,X),It=Gt(nt*.003,-.41,-0),Ge=Gt(nt*.002,-.405,.03),jt=Gt(0,0,-1);Et(he.th[ct],[nt*or,.93,0],hi(It,jt),Xt,hi(ye,xe.clone().lerp(Gt(0,1,0).applyQuaternion(J),ye.y>-.15?.9:0))),Et(he.sh[ct],[nt*.098,.52,0],hi(Ge,jt),X,hi(Ue,oe));let Yt=Ht(nt*Un[0],Un[1],0),z=Gt(nt*(.15+.22*m+.05*Math.abs(v)),-.25+.12*m+.03*_,-.36+.1*_),C=z.lerp(Gt(-nt*.07,-.1,-.42),p);{let Lt=Math.sin(r.sk*2);C.z+=(.1-.3*Lt)*N,C.y+=(.1*Lt-.04)*N}C.y+=Math.max(0,v*nt)*.06,C.z+=Math.max(0,-v*nt)*.06;{let Lt=b*(r.sg===nt?1:0);C.z-=.12*Lt,C.y-=.05*Lt}if(C.applyEuler(new oi(V*.3,st*.6,0)).add(Yt),l){let Lt=w.swing[ct]*c+.06*Math.sin(r.time*.9+ct)*E,G=w.bend[ct]*c+.34*E,ft=nt*(.24-.1*w.run*c);C.set(ft*no+nt*.02*E-nt*.1*w.run*c,-Math.cos(Lt)*no-Math.cos(Lt+G)*Ma,-Math.sin(Lt)*no-Math.sin(Lt+G)*Ma).multiplyScalar(.985).applyEuler(new oi(V*.55,st*.7,0)).add(Yt)}if(y>.01&&C.lerp(k[ct].clone().add(Gt(nt*.09,.3,-.02)),y*.9),F>.01&&ct===1&&!n&&C.lerp(Ht(.075,1.6,-.215),Math.min(1,F*1.15)),h?C.set(nt*.14+Math.sin(r.time*.7+ct)*.015,.86+(ct?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):n&&C.set(nt*.17,.66,-.26),d>.01&&ct===1&&C.lerp(k[1].clone().add(Gt(.1,.14,.12)),d),f>.01&&C.lerp(Gt(nt*.6,.34+.22*nt,-.25),f),U)if(!ct)C.lerp(Ht(-.07,1.13,-.36),U.pass);else{let Lt=Yt.clone().add(Ht(.1,1.2,.02).sub(Ht(0,1.45,0))),G=Gt().subVectors(U.glove,Lt).normalize().multiplyScalar(.065);U.pass&&C.lerp(gt[0].g.clone().add(Gt(.035,.045,-.01)),Math.min(1,U.pass*1.1)),C.lerp(U.glove.clone().sub(G),U.pocket)}let j=l?Gt(nt*(.3+.5*(ct?F:0)),-.35,.85):Gt(nt*.75,-.55,.45),Mt=this.joint(Yt,C,no,Ma,j),pt=Gt(nt*pn[0],pn[1],0),At=Mt.clone().sub(Yt.clone().add(C).multiplyScalar(.5));At.length()<.02&&At.copy(j),At.normalize().negate(),Et(he.ua[ct],qi(Un,nt),hi(pt,jt),Yt,hi(Gt().subVectors(Mt,Yt),At));let Nt=Gt().subVectors(C,Mt).normalize();Et(he.fa[ct],qi(Mn,nt),hi(pt,jt),Mt,hi(Nt,At));let ot=C.clone().addScaledVector(Nt,.065),ut=n?Gt(nt*.06,-.25,-1):Gt(nt*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===nt?.62*b:0)),Tt=new Ce().setFromUnitVectors(mt,ut.normalize().negate());if(gt[ct]={g:ot,pq:Tt},U&&ct&&O>.19){let Lt=dn((O-.19)/.04,0,1);ot.lerp(gt[0].g.clone().add(Gt(.022,0,-.012)),Lt),Tt.slerp(gt[0].pq.clone().multiply(new Ce().setFromAxisAngle(Gt(0,0,1),.05)),Lt)}Et(he.pole[ct],[0,0,0],wt,ot,Tt)}),this.call=U,U&&!this.phone&&(this.phone=new to(this.u,null),this.root.add(this.phone.root)),this.phone&&(this.phone.root.visible=!!U&&U.shown&&!(t.down>0),U&&(this.phone.root.matrix.copy(U.m),this.wide&&this.phone.root.matrix.multiply(z_)))}bone(t,e,i,n,r){let o=r.clone().multiply(i.clone().invert());this.m[t].compose(n,o,L_).multiply(new Kt().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,i,n){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=y=>new Kt().multiplyMatrices(r.matrixWorld,this.m[y]);this.rag=new jc(D_.map(([y,w])=>Gt(...w).applyMatrix4(S(y))),t,n??t.hard??6,i,this.scale,he.ski.map(S)),this.rise=0}let d=this.rag;d.step(e),r.quaternion.identity();let f=1/this.scale,x=d.p.map(S=>S.clone().sub(r.position).multiplyScalar(f)),m=Gt().subVectors(x[1],x[0]).normalize(),g=d.front(9,10),v=d.front(3,4),_=m.clone().negate();this.bone(he.pelvis,[0,.95,0],ps,x[0],hi(_,g)),this.bone(he.chest,[0,1.42,0],ps,x[1],hi(_,v));let b=Gt().subVectors(x[1],x[2]).normalize().lerp(_,.35),M=Gt(0,.078,0).applyQuaternion(hi(_,v)).add(x[1]);this.bone(he.head,[0,1.52,0],ps,M,hi(b,v)),this.eye.copy(x[2]),[-1,1].forEach((S,y)=>{let w=Gt().subVectors(x[11+y],x[9+y]),A=Gt().subVectors(x[13+y],x[11+y]),E=g.clone().addScaledVector(m,.4),P=A.clone().normalize(),N=g.clone().addScaledVector(P,-g.dot(P));N.lengthSq()<.02&&N.copy(m),N.normalize(),this.bone(he.th[y],[S*or,.93,0],hi(Gt(S*.003,-.41,0),Gt(0,0,-1)),x[9+y],hi(w,E)),this.bone(he.sh[y],[S*.098,.52,0],hi(Gt(S*.002,-.405,.03),Gt(0,0,-1)),x[11+y],hi(A,N));let R=hi(P.clone().addScaledVector(N,-.16),N),F=x[13+y].clone().sub(Gt(...ba).applyQuaternion(R));this.bone(he.foot[y],[S*.1,0,0],ps,F,R);let O=Gt().subVectors(x[5+y],x[3+y]),U=Gt().subVectors(x[7+y],x[5+y]),k=Gt(S*pn[0],pn[1],0),q=x[3+y].clone().add(x[7+y]).multiplyScalar(.5).sub(x[5+y]);q.lengthSq()<.001&&q.copy(v),this.bone(he.ua[y],qi(Un,S),hi(k,Gt(0,0,-1)),x[3+y],hi(O,q)),this.bone(he.fa[y],qi(Mn,S),hi(k,Gt(0,0,-1)),x[5+y],hi(U,q));let T=x[7+y].clone().addScaledVector(U.clone().normalize(),.065),L=d.tips[y].p.clone().sub(r.position).multiplyScalar(f).sub(T).normalize();this.bone(he.pole[y],[0,0,0],ps,T,new Ce().setFromUnitVectors(Gt(0,-1,0),L));let W=d.skis[y];if(d.t<W.at)this.bone(he.ski[y],[0,0,0],ps,F,R);else{let $=Gt().subVectors(W.p[0],W.p[1]).normalize(),et=hi(W.up.clone().negate(),$),V=W.p[1].clone().addScaledVector($,.9*this.scale).sub(r.position).multiplyScalar(f);V.addScaledVector(W.up,-.02);let K=Gt().crossVectors($,W.up).normalize(),st=Gt().crossVectors(K,$);et.setFromRotationMatrix(new Kt().makeBasis(K,st,$.clone().negate())),this.bone(he.ski[y],[0,0,0],ps,V,et)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new Kt().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=Gt(),c=Gt(),h=Gt(),u=new Ce,p=new Ce;this.m.forEach((d,f)=>{let x=N_[f],m=new Kt().multiplyMatrices(o,this.from[f]),g=Gt(...x).applyMatrix4(m),v=Gt(...x).applyMatrix4(d);m.decompose(l,u,h),d.decompose(c,p,h),this.bone(f,x,ps,v.lerp(g,a),p.slerp(u,a))})}planted(){this.set.x=3;let t=(e,i,n,r,o,a)=>this.m[e].compose(Gt(i,n,r),new Ce().setFromEuler(new oi(o,0,a)),Gt(1,1,1));t(he.ski[0],-.08,.7,.05,1.42,.02),t(he.ski[1],.09,.72,.02,1.44,-.03),t(he.pole[0],.42,.92,0,.05,.02),t(he.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let i=new Pe,n=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(n.array.length),c=new Float32Array(l.length),h=Gt(),u=Gt(),p=Gt();for(let d=0;d<n.count;d++){u.set(0,0,0),p.set(0,0,0);for(let f=0;f<4;f++){let x=a[d*4+f];if(!x)continue;let m=this.m[o[d*4+f]];u.addScaledVector(h.fromBufferAttribute(n,d).applyMatrix4(m),x),p.addScaledVector(h.fromBufferAttribute(r,d).transformDirection(m),x)}l.set([u.x,u.y,u.z],d*3),p.normalize(),c.set([p.x,p.y,p.z],d*3)}if(i.setAttribute("position",new ei(l,3)),i.setAttribute("normal",new ei(c,3)),i.setAttribute("aBind",n),i.setAttribute("aMat",t.attributes.aMat),e)i.setIndex(t.index);else{let d=[],f=t.index.array,x=t.attributes.aMat.array;for(let m=0;m<f.length;m+=3){let g=x[f[m]];g!==7&&g!==8&&!(g===9&&n.getY(f[m])<.2)&&d.push(f[m],f[m+1],f[m+2])}i.setIndex(d)}return i}},eh=class{constructor(t,e,i,n){this.max=n;let r=i.clone(),o=a=>new Ci(new Float32Array(n*a),a).setUsage(Nn);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new yn(r,new de({glslVersion:Me,side:pe,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:bm("inst"),fragmentShader:Sm("inst")}),n),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=Us.map(a=>a.map(xf))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let i=this.n++,n=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(i,t),this.a.setXYZ(i,n[0].r,n[0].g,n[0].b),this.b.setXYZ(i,r[1].r,r[1].g,r[1].b),this.s.setX(i,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var Qi=(s,t,e)=>Math.min(e,Math.max(t,s)),ro=s=>Math.atan2(Math.sin(s),Math.cos(s)),oh=1/60,O_=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],vf=class{constructor(t,e,i=e%4){this.w=t,this.s=new Kr(t),this.seed=e*7919+13,this.level=i,this.k=O_[i],this.s.sure=[0,.2,.7,1][i],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let i=Ji(e),n=0,r=0,o=1e9,a=0,l=0;for(let c=0;c<i;c+=8,r++){let h=Be(e,c),u=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,d=>{Math.hypot(this.w.tx[d]-h[0],this.w.tz[d]-h[1])<4.5&&(p=!0)}),p||n++,o-u<.35?l+=8:l=0,o=Math.min(o,u),a=Math.max(a,u-o,l>(t.d==="easy"?90:40)?9:0)}t.open=n/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let i=t.line;this.w.base(...i[0])<this.w.base(...i.at(-1))&&(i=[...i].reverse()),this.line=i,this.L=Ji(i),this.run=t,this.at=e;let n=this.r(-4,4),r=Be(i,e),o=Be(i,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=n,this.gates=this.w.parks.filter(u=>u.run===t.name).map(u=>u.at),this.park=null;let c=this.level&&this.w.parks.find(u=>u.run===t.name);if(c&&this.r()<.6){let u=c.lines.length;this.park={from:c.at,to:c.to+40,off:c.lines[Math.min(u-1,this.level-1)].off},c.rails?.all.length&&this.level>1&&this.r()<.45&&(this.park={...this.park,off:c.rails.off,rails:c.rails.all})}if(!this.park){let u=this.w.parks.find(p=>p.run===t.name&&p.rails?.all.length);u&&(this.park={from:u.at,to:u.to+10,off:u.rails.off+(n<0?-3.8:3.8)})}this.s.reset(r[0]-(o[1]-r[1])/a*n,r[1]+(o[0]-r[0])/a*n,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let h=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*h,this.s.vz=-Math.cos(l)*h,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,i,n){let r=Math.sin(i),o=-Math.cos(i),a=this.w,l=t,c=e;for(let h=2;h<=n;h+=2){let u=t+r*h,p=e+o*h,d=!1;if(a.eachTree(u,p,1.7,f=>{Math.hypot(a.tx[f]-u,a.tz[f]-p)<1.9&&(d=!0)}),d||a.ropes&&a.ropes.cross(l,c,u,p)||a.liftHit&&a.liftHit(u,p,1.1)||a.slow&&a.slow.near(u,p)||a.postHit(u,p,.8)||!this.line2&&a.railHit(u,p,.8))return h;l=u,c=p}return n+1}step(t){let e=this.s,i=oh,n=1e9,r=this.at;for(let U=this.at-6;U<this.at+24;U+=6){let k=Be(this.line,Qi(U,0,this.L)),q=Math.hypot(k[0]-e.x,k[1]-e.z);q<n&&(n=q,r=Qi(U,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,c=Be(this.line,Math.min(this.L,r+9+l*1.2)),h=Be(this.line,Math.min(this.L,r+14+l*1.2)),u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,p=c[0]-(h[1]-c[1])/u*a,d=c[1]+(h[0]-c[0])/u*a,f=this.w.slope(e.x,e.z,6),x=Math.hypot(...f),m=Math.atan2(p-e.x,-(d-e.z));if(this.line2=null,o&&o.rails)for(let U of o.rails){let[k,q]=Qs(U,e.x,e.z);if(!(k>U.len)){e.rail||k>-24&&Math.abs(q)<Math.max(.7,-k*.3)?(this.line2=U,m=ro(U.yaw-Math.atan2(q,6))):k>-8&&(m=ro(U.yaw+Math.atan2((q<0?-3:3)-q,8)));break}}this.ph+=l/this.turn*Math.PI*i*(1+.25*Math.min(1,x));let g=this.max*(x>.5?.8:1),v=Qi((l-g)/(this.max*.35),-1,1),_=Qi((o?.16:this.swing)*(1+.55*v)*Qi(.35+x*2.2,.3,1.15),.12,1.25)*Qi(l/4,0,1)*(this.gates.some(U=>r>U-26&&r<U+6)?.3:1),b=Math.sin(this.ph),M=this.line2?m:m+(b+.16*Math.sin(this.ph*3))*_,S=Qi(6+l*1.7,8,32),y=this.clear(e.x,e.z,M,S);if(y<=S){let U=M,k=y-0;for(let q of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let T=this.clear(e.x,e.z,M+q,S),L=T-Math.abs(q)*2.5-Math.abs(ro(M+q-m))*2;L>k&&(k=L,U=M+q,y=T)}M=U}let w=Math.sin(e.yaw),A=-Math.cos(e.yaw),E=0;for(let U of t){if(U===e)continue;let k=U.x-e.x,q=U.z-e.z,T=Math.hypot(k,q),L=k*w+q*A,W=-k*A+q*w,$=5+l*.8;T<$&&L>0&&(M-=Math.sign(W||1)*(1-T/$)*.9*Qi(1.6-Math.abs(W)/3,0,1),Math.abs(W)<1.6&&T<3+l*.4&&(E=1))}this.next-=i,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=i,this.line2&&(this.stop=Math.min(this.stop,0));let P=this.stop>0||!!E&&l>2;if(this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+i:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-i)>0?M=this.out??=e.clearWay():this.out=void 0,this.stuck>1.8+1.4*(this.pushes||0)&&this.free>0&&!e.air){this.pushes=(this.pushes||0)+1;let U=this.out,k=-1;for(let q of[0,.5,-.5,1,-1]){let T=this.clear(e.x,e.z,this.out+q+(this.pushes>1?.25:0),14)-Math.abs(q)*2;T>k&&(k=T,U=this.out+q+(this.pushes>1?.25:0))}e.vx=Math.sin(U)*2.8,e.vz=-Math.cos(U)*2.8}l>3&&(this.pushes=0);let N=ro(e.yaw-(this.y0??e.yaw))/i;this.y0=e.yaw;let R=P&&l<1.2||e.air&&e.airT>.3?0:Qi(ro(M-e.yaw)*1.5-N*.16,-1,1);this.steer+=Qi(R-this.steer,-this.k.hands*i,this.k.hands*i);let F=y<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:P||F||l>g*1.4&&!this.k.wedge,tuck:!P&&l<2.4};let O=this.k.wedge?Qi(.55+(l-this.max)*.4,.35,1)*Qi((l-1.6)/1.6,0,1):0;if(e.wedge+=(O-e.wedge)*Math.min(1,i*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let U=Math.exp(-i*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=U,e.vy*=U,e.vz*=U}e.step(this.inp,i),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(U=>U.type==="crash").length}},B_=new Kt,Am=new H,Em=new H,Sa=new H,wa=new H,ah=class{constructor(t,e,i,n,r){this.w=t,this.group=new $e,this.list=[],this.acc=0;for(let p=0;p<r;p++){let d=new vf(t,p+1,[1,2,3,0,2,1,3][p%7]),f=new Fn(e,i,{outfit:Us[(p+1)%Us.length],low:!0,scale:.9+p*13%9*.018});f.up=new H(0,1,0),f.root.visible=!1,this.group.add(f.root),n.add(f.shadow),this.list.push({r:d,h:f,p:{}})}let[,o,a]=ih(),l=(p,d,f,x=!0)=>{let m=new Fn(e,i,{});return m.pose.time=2,m.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:d},{},1,p),m.bake(f,x)},c=(p,d)=>{let f=new eh(e,i,p,d);return this.group.add(f.mesh),f},h=l(!0,!1,a),u=l(!1,!1,a);this.sit=[c(l(!0,!1,o),8),c(h,90)],this.stand=[c(l(!1,!1,o),6),c(u,60)],this.dim=[c(h,24),c(u,24)],this.work=c(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,d,f)=>{f<60&&this.dim[0].add(p,d),(f<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,d)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,i){let{r:n}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[n.r(0,r.length)|0],l=a.line[n.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!n.suits(a)||(a.L||=Ji(a.line))<120)continue;let h=n.r(0,a.L-60),u=a.line;this.w.base(...u[0])<this.w.base(...u.at(-1))&&(u=[...u].reverse());let p=Be(u,h),d=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(d<22||d>330)&&(wa.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&d<130&&i.containsPoint(wa))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(f=>f!==t&&f.r.live&&Math.hypot(f.r.s.x-p[0],f.r.s.z-p[1])<14))){n.start(a,h),t.h.up.set(...n.s.n);return}}}step(t,e,i){this.acc=Math.min(this.acc+t,.1);let n=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),...this.friends||[],e];for(;this.acc>=oh;){this.acc-=oh;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(n);let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l);if(c<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-o.vx,e.vz-o.vz),u=c?a/c:1,p=c?l/c:0;e.x+=u*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&i(h),o.crash("",h),o.vx-=u*2,o.vz-=p*2)}}}}update(t,e,i,n,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,n),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/oh,c=o.p,h=o.h,u=c.x+(a.x-c.x)*l,p=c.y+(a.y-c.y)*l,d=c.z+(a.z-c.z)*l,f=c.yaw+ro(a.yaw-c.yaw)*l,x=Math.hypot(u-i.x,p-i.y,d-i.z);wa.set(u,p+.9,d);let m=n.intersectsSphere(new an(wa.clone(),2));if(h.root.visible=m||x<40,!h.root.visible){h.sync();continue}if(Em.set(...a.air?[0,1,0]:a.n),h.up.lerp(Em,1-Math.exp(-t*(a.air?2:12))).normalize(),Sa.set(Math.sin(f),0,-Math.cos(f)),Sa.addScaledVector(h.up,-Sa.dot(h.up)).normalize(),Am.crossVectors(Sa,h.up),h.root.quaternion.setFromRotationMatrix(B_.makeBasis(Am,h.up,wa.copy(Sa).negate())),h.root.position.set(u,p+.02,d),(x<260||a.down>0)&&(h.update(a,o.r.inp,t),h.tumble(a,t,this.w)),r&&x<70&&!a.air){let g=a.speed,v=(a.down>0?g*.35:(a.slip*1.5+a.carve*3*Qi((g-5)/9,0,1))*Qi(g/6,0,1))*t*22,_=Math.cos(f),b=Math.sin(f),M=a.slip>.8?Math.sign(a.vx*_+a.vz*b):-Math.sign(a.edge);for(let S=0;S<v+Math.random()-.5;S++){let y=(Math.random()-.7)*1.4;r.add(u+_*M*.2+b*y,p+.05,d+b*M*.2-_*y,a.vx*.45+_*M*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+b*M*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=ih()[x<9?0:x<55?1:2],h.mesh.visible=m,h.sync(),h.shadow.visible=x<75}this.first=!1}lines(t,e,i){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let n=new Kt,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,c],h)=>{if(h%10===3)return;let u=Math.hypot(o-e.x,a-e.z);u>260||(n.makeRotationY(l).setPosition(o,i.y(o,a)+.02,a),u<60&&this.dim[1].add(n,h*5+1),(u<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(n,h*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],c=l[0]-o.dz*4.45,h=l[1]+o.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(n.copy(new Kt().makeRotationY(o.yaw+Math.PI/2)).setPosition(c,i.y(c,h),h),1)}r.forEach(o=>o.end()),this.work.end()}};var ms=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],V_=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],lh={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",rh[0],nh[1],sh[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},yf=[["Jacket",0,ms],["Second colour",1,ms],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,ms],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,ms],["Goggles",5,rh],["Neck warmer",4,ms],["Gloves",10,ms],["Boots",9,ms],["Skis",8,ms],["Skin",6,nh],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,sh],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function oo(s){let t={...lh,c:[...lh.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,i)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[i]=e)});for(let[,e,i]of yf)typeof e=="string"&&i.some(n=>n[1]===s[e])&&(t[e]=s[e]);return t}function Cm(s=Math.random){let t={...lh,c:[...lh.c]},e=i=>i[s()*i.length|0];for(let[,i,n]of yf)typeof i=="string"?t[i]=e(n)[1]:t.c[i]=e(n);return t}function Rm(s,t,e){s.replaceChildren();let i=[];for(let[r,o,a]of yf){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),a.forEach((u,p)=>{let d=document.createElement("button"),f=Array.isArray(u)?u[1]:u;d.type="button",Array.isArray(u)?d.textContent=u[0]:(d.className="sw",d.style.background=u,d.setAttribute("aria-label",`${r}: ${a===ms?V_[p]:"choice "+(p+1)}`)),d.onclick=()=>{typeof o=="string"?t[o]=f:t.c[o]=f,n(),e(t)},i.push(()=>d.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===f))),h.append(d)}),s.append(l)}let n=()=>i.forEach(r=>r());return n(),n}var Ta=Si.lodges,bn=2.4,mn=2.6,_f=.4,Mf=class{constructor(t,e){this.w=t,this.real=e.name,this.name=Ta[e.name];let i=e.p,n=0;for(let d=0;d<i.length;d++){let f=i[(d+1)%i.length];n+=i[d][0]*f[1]-f[0]*i[d][1]}this.pts=n>0?i:[...i].reverse(),this.area=Math.abs(n)/2;let r=this.pts,o=r.length,a=r.map(d=>d[0]),l=r.map(d=>d[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((d,f)=>d+f)/o,l.reduce((d,f)=>d+f)/o];let c=-1e9;for(let d=this.box[0]-1;d<=this.box[2]+1;d++)for(let f=this.box[1]-1;f<=this.box[3]+1;f++)ir(d,f,r)&&(c=Math.max(c,t.y(d,f)));for(let d of r)c=Math.max(c,t.y(...d));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((d,f)=>{let x=r[(f+1)%o],m=Math.hypot(x[0]-d[0],x[1]-d[1]),g=(x[0]-d[0])/m,v=(x[1]-d[1])/m;return{a:d,l:m,dx:g,dz:v,ox:v,oz:-g}});let h=null;for(let d of this.edges)if(!(d.l<4.5))for(let f of[.5,.3,.7]){let x=d.l*f;if(x<2||d.l-x<2)continue;let m=0;for(let g=1;g<9;g+=1){let v=this.fy-t.y(d.a[0]+d.dx*x+d.ox*g,d.a[1]+d.dz*x+d.oz*g);m+=v<0?-v*9:v,(this.w.info.buildings.some(_=>_!==e&&ir(d.a[0]+d.dx*x+d.ox*g,d.a[1]+d.dz*x+d.oz*g,_.p))||ir(d.a[0]+d.dx*x+d.ox*g,d.a[1]+d.dz*x+d.oz*g,r))&&(m+=50)}(!h||m<h.bad)&&(h={e:d,u:x,bad:m})}let u=h.e,p=h.u;this.door={e:u,u:p,x:u.a[0]+u.dx*p,z:u.a[1]+u.dz*p},this.rampEnd=mn;for(let d=mn;d<26&&(this.rampEnd=d,!(this.fy-(d-mn)*_f<=t.y(this.door.x+u.ox*d,this.door.z+u.oz*d)+.02));d+=.25);this.solid=[],this.segs=[];for(let d of this.edges)d===u?this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*(p-bn/2),d.a[1]+d.dz*(p-bn/2)],[d.a[0]+d.dx*(p+bn/2),d.a[1]+d.dz*(p+bn/2),d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]):this.segs.push([d.a[0],d.a[1],d.a[0]+d.dx*d.l,d.a[1]+d.dz*d.l]);this.furnish()}in(t,e){return ir(t,e,this.pts)}local(t,e){let i=this.door.e,n=t-this.door.x,r=e-this.door.z;return[n*i.dx+r*i.dz,n*i.ox+r*i.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[i,n]=this.local(t,e);return Math.abs(i)>1.9||n<-.4||n>this.rampEnd?-1e9:n<mn?this.fy:this.fy-(n-mn)*_f}furnish(){let t=[...this.edges].sort((x,m)=>m.l-x.l),e=this.door.e,i=(x,m,g)=>[x.a[0]+x.dx*m-x.ox*g,x.a[1]+x.dz*m-x.oz*g],n=x=>Math.atan2(-x.dz,x.dx),r=t.find(x=>x!==e&&x.l>4)||t[0],o=t.find(x=>x!==e&&x!==r&&x.l>4)||r;this.items=[];let a=(x,m,g,v,_,b,M)=>{this.items.push({kind:x,x:m,z:g,ry:v,w:_,d:b,...M}),this.solid.push([m,g,Math.cos(v),-Math.sin(v),_/2,b/2])},l=i(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],n(r)+Math.PI,2.6,1.1);let c=Math.min(6,o.l*(r===o?.38:.6)),h=i(o,o.l*(r===o?.72:.5),1.75);this.bar=[h[0],h[1]],a("bar",h[0],h[1],n(o)+Math.PI,c,.75),this.seats=[];let u=n(t[0]),p=t[0].dx,d=t[0].dz,f=60;for(let x=-f;x<=f;x+=3.5)for(let m=-f;m<=f;m+=3.1){let g=this.c[0]+p*x-d*m,v=this.c[1]+d*x+p*m;if(!this.in(g,v))continue;let _=this.edges.every(S=>{let y=(g-S.a[0])*S.dx+(v-S.a[1])*S.dz,w=Math.abs((g-S.a[0])*S.ox+(v-S.a[1])*S.oz);return y<-1||y>S.l+1||w>1.7}),[b,M]=this.local(g,v);if(Math.abs(b)<2.2&&M>-4&&(_=!1),(Math.hypot(g-l[0],v-l[1])<2.9||Math.abs((g-h[0])*o.dx+(v-h[1])*o.dz)<c/2+1&&Math.abs((g-h[0])*o.ox+(v-h[1])*o.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){a("table",g,v,u,1.9,1.75);for(let S of[-1,1])for(let y of[-.45,.45])this.seats.push([g+p*y-d*S*.72,v+d*y+p*S*.72,Math.atan2(d*S,p*S)])}}}block(t,e,i=.3){for(let n=0;n<2;n++){for(let[r,o,a,l]of this.segs){let c=a-r,h=l-o,u=Math.min(1,Math.max(0,((t-r)*c+(e-o)*h)/(c*c+h*h))),p=t-r-c*u,d=e-o-h*u,f=Math.hypot(p,d),x=i+.16;f<x&&f>1e-6&&(t+=p/f*(x-f),e+=d/f*(x-f))}for(let[r,o,a,l,c,h]of this.solid){let u=t-r,p=e-o,d=u*a+p*l,f=-u*l+p*a,x=c+i-Math.abs(d),m=h+i-Math.abs(f);if(x>0&&m>0)if(x<m){let g=Math.sign(d||1)*x;t+=a*g,e+=l*g}else{let g=Math.sign(f||1)*m;t-=l*g,e+=a*g}}}return[t,e]}},G_=(s,t)=>new Pt(s,t),H_={leg:.5,lean:0,edge:0,crouch:0,down:0},ch=class{constructor(t,e,i){this.group=new $e,this.list=t.info.buildings.filter(v=>Ta[v.name]).map(v=>new Mf(t,v)),this.fireU={value:new H(0,-1e4,0)},this.casters=[];let n=Ui(e,i,{side:pe}),r=this.inner(e,i),o=[],a=[],l=[],c="#352a21",h="#7d7a74",u="#b08d66",p="#86694c",d="#f3f6fb",f="#26282b";for(let v of this.list){let _=Ns[v.real]||qr,b=_.wall,M=_.trim,S=_.deck||"#8a6644",y=v.fy,w=y+v.H,A=(L,W,$,et)=>_t(L.a[0]+L.dx*W+L.ox*$,et,L.a[1]+L.dz*W+L.oz*$,0,Math.atan2(-L.dz,L.dx));for(let L of v.edges){let W=[];L===v.door.e&&W.push([v.door.u-bn/2,v.door.u+bn/2,0,2.5]);let $=Math.floor((L.l-1)/3.1);for(let J=0;J<$;J++){let ht=(J+.5)*L.l/$;W.some(mt=>ht+1.3>mt[0]&&ht-1.3<mt[1])||W.push([ht-(_.tall?1.3:1.05),ht+(_.tall?1.3:1.05),_.tall?.35:.95,_.tall?3.7:2.75])}W.sort((J,ht)=>J[0]-ht[0]);let et=(J,ht,mt,Et)=>{if(ht-J<.01||Et-mt<.01)return;let wt=(J+ht)/2,bt=(mt+Et)/2;o.push([Q(ht-J,Et-mt,.14),b,A(L,wt,.08,bt)]),a.push([Q(ht-J,Et-mt,.12),u,A(L,wt,-.06,bt)])},V=0;for(let J of W){et(V,J[0],y,w),et(J[0],J[1],y,y+J[2]),et(J[0],J[1],y+J[3],w),V=J[1];let ht=J[1]-J[0],mt=(J[0]+J[1])/2;if(J[2]){l.push([new Pn(ht,J[3]-J[2]),"#ffffff",A(L,mt,.05,y+(J[2]+J[3])/2)]);for(let Et of[-1,0,1])o.push([Q(.09,J[3]-J[2],.26),M,A(L,mt+Et*ht/2,.03,y+(J[2]+J[3])/2)]);for(let Et of[J[2],J[3]])o.push([Q(ht+.2,.1,.34),M,A(L,mt,.05,y+Et)])}else for(let Et of[-1,1])o.push([Q(.18,2.6,.36),M,A(L,mt+Et*(ht/2+.05),.02,y+1.25)]),o.push([Q(1.1,2.4,.07),_.doors||"#8b3a22",A(L,mt+Et*(ht/2+.12),.72,y+1.2).multiply(_t(0,0,0,0,Et*1.45))])}et(V,L.l,y,w);let K=J=>y-v.w.y(L.a[0]+L.dx*J+L.ox,L.a[1]+L.dz*J+L.oz),st=6;for(let J=0;J<=L.l;J+=1.5)st=Math.max(st,K(J)+1.2);o.push([Q(L.l+.3,st,.3),h,A(L,L.l/2,.02,y-st/2)]),Si.village&&Ns[v.real]&&this.base(_,L,y,K,A,o),o.push([Q(L.l+.2,.3,.3),M,A(L,L.l/2,.1,w)]);for(let J=y+.95+.24;J<w-.2;J+=.24){let ht=0;for(let mt of[...W,[L.l,L.l,0,9]])!(J>y+mt[2]&&J<y+mt[3])&&mt[0]<L.l||(mt[0]-ht>.05&&o.push([Q(mt[0]-ht,.025,.05),M,A(L,(ht+mt[0])/2,.16,J)]),ht=mt[1])}{let J=L===v.door.e?[[0,v.door.u-bn/2-.2],[v.door.u+bn/2+.2,L.l]]:[[0,L.l]];for(let[ht,mt]of J)if(_.skirt){o.push([Q(mt-ht,.92,.1),_.skirt,A(L,(ht+mt)/2,.17,y+.46)]);for(let Et=ht+.1;Et<mt;Et+=.2)o.push([Q(.06,.92,.05),"#7f807c",A(L,Et,.24,y+.46)])}if(_.stone&&L===v.door.e)for(let ht of[-1,1])o.push([Q(1.3,2.9,.7),"#a58a68",A(L,v.door.u+ht*(bn/2+.85),.3,y+1.45)],...[0,1,2,3,4,5,6].map(mt=>[Q(.34+mt*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][mt%3],A(L,v.door.u+ht*(bn/2+.5+mt*5%4*.22),.68,y+.3+mt*.37)]));_.stone&&L===v.door.e&&o.push([Q(bn+3.6,.22,1.9),M,A(L,v.door.u,.8,y+3)],[Q(bn+3.4,.16,1.8),d,A(L,v.door.u,.8,y+3.2)])}if(v.roofY-w>.5&&(o.push([Q(L.l+.1,v.roofY-w,.2),b,A(L,L.l/2,.05,(v.roofY+w)/2)]),v.roofY-w>2.4))for(let J=2;J<L.l-1;J+=3.1)o.push([Q(1.7,1.3,.1),"#2c3f54",A(L,J,.13,w+1.6)]);if(!_.tight)for(let J=.3;J<L.l;J+=1.6)o.push([Q(.18,.2,1),M,A(L,J,.5,v.roofY-.12)])}let E=Yi.triangulateShape(v.pts.map(L=>G_(L[0],L[1])),[]),P=(L,W,$,et,V)=>{let K=[],st=[];for(let ht of E)for(let mt of ht){let Et=v.pts[mt],wt=Math.hypot(Et[0]-v.c[0],Et[1]-v.c[1]);K.push(Et[0]+(Et[0]-v.c[0])/wt*W,L,Et[1]+(Et[1]-v.c[1])/wt*W),st.push(0,V,0)}let J=new Pe;J.setAttribute("position",new te(K,3)),J.setAttribute("normal",new te(st,3)),$.push([J,et])};P(y,0,a,p,1),P(w,0,a,"#94775a",-1);let N=qc(v.real,v.pts,v.roofY);if(o.push(...N.out),N.flat&&(P(v.roofY,_.tight?.1:1,o,c,-1),P(v.roofY+.55,_.tight?.15:1.05,o,d,1)),N.flat)for(let L=0;L<v.pts.length;L++){let W=K=>{let st=Math.hypot(K[0]-v.c[0],K[1]-v.c[1]);return[K[0]+(K[0]-v.c[0])/st*(_.tight?.12:1.02),K[1]+(K[1]-v.c[1])/st*(_.tight?.12:1.02)]},$=W(v.pts[L]),et=W(v.pts[(L+1)%v.pts.length]),V=Math.hypot(et[0]-$[0],et[1]-$[1]);o.push([Q(V,.56,.1),_.tight?M:d,_t(($[0]+et[0])/2,v.roofY+.28,($[1]+et[1])/2,0,Math.atan2(-(et[1]-$[1]),et[0]-$[0]))])}let R=[...v.edges].sort((L,W)=>W.l-L.l)[0],F=Math.atan2(-R.dz,R.dx);for(let L of v.items)L.kind==="table"&&a.push([we(.02,.02,.9,5),f,_t(L.x,w-.45,L.z)],[we(.1,.24,.2,12),"#ffdf9e",_t(L.x,w-.95,L.z)]);let O=v.door,U=O.e,k=v.rampEnd-mn,q=(L,W,$,et,V,K=0)=>o.push([et,V,A(U,O.u+L,W,$).multiply(_t(0,0,0,K))]);q(0,mn/2,y-.1,Q(3.8,.2,mn),S);for(let L of[-1.7,1.7])q(L,mn-.15,y-1.6,Q(.2,3.1,.2),c);let T=Math.max(1,Math.round(k/.38));for(let L=0;L<T;L++)q(0,mn+(L+.5)*k/T,y-(L+.5)*k/T*_f-.1,Q(3.4,.2,k/T+.03),S);for(let L of[-1.85,1.85]){q(L,mn/2,y+1,Q(.09,.09,mn),M);for(let W=.2;W<=mn;W+=1.1)q(L,W,y+.5,Q(.09,1,.09),M)}q(3.4,1.1,v.w.y(O.x+U.dx*3.4+U.ox*1.1,O.z+U.dz*3.4+U.oz*1.1)+1,Q(2.2,.1,.1),c);for(let L=0;L<7;L++)q(2.5+L*.3,1.2,v.w.y(O.x+U.dx*3.4+U.ox*1.1,O.z+U.dz*3.4+U.oz*1.1)+.85,Q(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][L],-.12);for(let L of v.items){let W=_t(L.x,y,L.z,0,L.ry),$=(et,V,...K)=>a.push([et,V,W.clone().multiply(_t(...K))]);if(L.kind==="table"){$(Q(1.9,.07,.82),"#b98550",0,.76,0);for(let et of[-.75,.75])$(Q(.1,.74,.6),c,et,.37,0);for(let et of[-.72,.72]){$(Q(1.8,.06,.32),"#a87342",0,.46,et);for(let V of[-.7,.7])$(Q(.08,.44,.26),c,V,.22,et)}$(we(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),$(we(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(L.kind==="fire"){$(Q(2.6,1.6,.35),h,0,.8,-1*-.45);for(let V of[-1.02,1.02])$(Q(.56,1.35,.95),h,V,.67,0);$(Q(2.7,.5,1.05),"#837e76",0,1.55,0),$(Q(2.9,.12,1.2),c,0,1.86,0),$(Q(1.9,v.H-1.9,.8),h,0,1.9+(v.H-1.9)/2,0),$(Q(1.5,.1,.9),"#23201e",0,.05,0);for(let V of[-.2,0,.2])$(we(.075,.075,.95,8),"#2d1c12",V*.4,.18+Math.abs(V)*.3,V,0,0,Math.PI/2+V);$(Q(3,.02,2),"#7c2620",0,.015,-2)}if(L.kind==="bar"){$(Q(L.w,1.02,.6),"#5c3a22",0,.51,0),$(Q(L.w+.2,.07,.8),"#c08c55",0,1.06,0),$(Q(L.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),$(Q(L.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let et=-L.w*.4;et<L.w*.4;et+=.32)$(we(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(et*7))%4],et,1.87,1.55),$(we(.06,.05,.11,10),"#f4f1ea",et,2.25,1.55);$(Q(.5,.42,.4),"#b9bec2",L.w*.28,1.3,.1);for(let et of[-.3,-.1,.1])$(we(.05,.042,.1,10),"#e9e4d8",et,1.15,-.12);for(let et=-L.w*.4;et<=L.w*.4;et+=.8)$(we(.17,.17,.06,12),c,et,.74,-.85),$(we(.03,.03,.72,6),f,et,.37,-.85)}}this.sign(v,e),this.flame(v,e)}let x=new le(Ve(o),n),m=new le(Ve(a),r);x.frustumCulled=m.frustumCulled=!1,this.group.add(x,m),this.casters.push(x,m);let g=new le(Ve(l),new de({glslVersion:Me,side:pe,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${We} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));g.frustumCulled=!1,g.renderOrder=3,this.group.add(g),this.people=[0,1,2,3,4,5].map(v=>{let _=new Fn(e,i,{outfit:Us[(v*3+2)%Us.length],tone:(v*.31+.1)%1,hair:v%2,low:!0});return _.gear(!1),_.indoor(1),_.root.visible=!1,this.group.add(_.root),_}),this.at=null}base(t,e,i,n,r,o){let a=Math.max(1,Math.floor((e.l-.6)/3.1)),l=e.l/a;for(let c=0;c<a;c++){let h=(c+.5)*l,u=Math.min(n(h-l/2+.1),n(h),n(h+l/2-.1));if(t.lower&&u>3.1){o.push([Q(l+.02,2.75,.12),t.wall,r(e,h,.2,i-1.45)]);for(let f=.4;f<2.7;f+=.3)o.push([Q(l,.025,.05),t.trim,r(e,h,.27,i-f)]);o.push([Q(1.9,1.35,.08),"#22384a",r(e,h,.27,i-1.45)]);for(let f of[-1,0,1])o.push([Q(.1,1.45,.14),t.trim,r(e,h+f*.95,.3,i-1.45)]);for(let f of[-.7,.7])o.push([Q(2.05,.11,.16),t.trim,r(e,h,.3,i-1.45+f)]);o.push([Q(l+.02,.2,.2),t.trim,r(e,h,.24,i-2.85)])}let p=t.lower&&u>3.1?3:.1,d=Math.max(n(h-l/2),n(h+l/2))+.2;for(let f=p+.2,x=0;f<d;f+=.42,x++)for(let m=x%2*.45;m<l-.3;m+=.95){let g=Math.abs(Math.sin((e.a[0]+h+m)*12.9+x*78.2)*43758.5)%1,v=.5+g*.42;o.push([Q(v,.36,.08),["#8d8069","#a3947a","#6f6759","#93897c","#7b6a55"][g*5|0],r(e,Math.min(e.l-v/2,h-l/2+m+.47),.18+g*.04,i-f)])}}}inner(t,e){return new de({glslVersion:Me,side:pe,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${We}${Jn} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let i=document.createElement("canvas");i.width=1024,i.height=160;let n=i.getContext("2d");n.fillStyle="#33210f",n.fillRect(0,0,1024,160),n.strokeStyle="#d9b27c",n.lineWidth=8,n.strokeRect(10,10,1004,140),n.fillStyle="#f4e3c3",n.font="700 88px Georgia,serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t.name,512,84);let r=new ls(i);r.anisotropy=8;let o=t.door.e,a=new le(new Pn(4.2,.66),new de({glslVersion:Me,side:pe,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${We} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let i=t.items.find(r=>r.kind==="fire"),n=new le(new Pn(1.15,.95),new de({glslVersion:Me,side:pe,transparent:!0,depthWrite:!1,blending:ea,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${We} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));n.position.set(i.x,t.fy+.6,i.z),n.rotation.y=i.ry,n.renderOrder=4,this.group.add(n)}near(t,e,i=22){return this.list.find(n=>t>n.box[0]-i&&t<n.box[2]+i&&e>n.box[1]-i&&e<n.box[3]+i)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(H_,{},t,"bench")}update(t,e){let i=this.near(t,e,60)||null;i!==this.at&&(this.at=i,this.fireU.value.set(...i?i.fire:[0,-1e4,0]),this.people.forEach((n,r)=>{let o=i&&i.seats[(r*5+1)%i.seats.length];n.root.visible=!!o,o&&(n.root.position.set(o[0],i.fy,o[1]),n.root.rotation.y=o[2],n.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},hh=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,i){let n=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return n;let o=r.floor(t,e);return r.in(t,e)||o>n?o:n}step(t,e,i){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,i*12),this.yaw+=this.tv*2.3*i;let n=(e.walk||0)*(e.grab?mm:pm);this.v+=Math.max(-i*6,Math.min(i*(Math.abs(n)>2?4.5:6),n-this.v));let r=t.x+Math.sin(this.yaw)*this.v*i,o=t.z-Math.cos(this.yaw)*this.v*i,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,f=>{let x=r-this.w.tx[f],m=o-this.w.tz[f],g=Math.hypot(x,m),v=.65;g<v&&g&&(r+=x/g*(v-g),o+=m/g*(v-g))});for(let f of this.w.info.buildings)!Ta[f.name]&&ir(r,o,f.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(se-12,Math.max(12,r)),t.z=Math.min(se-12,Math.max(12,o));let u=this.ground(t.x,t.z);this.y+=(u-this.y)*Math.min(1,i*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(u-l)/(Math.abs(this.v)*i):0)-(t.walkUp||0))*Math.min(1,i*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=pf(this.v,this.tv)*i*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(f,x)=>this.ground(f,x),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let d=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(d-(t.walkAmt||0))*Math.min(1,i*10)}};var uh=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let i=new Pe;i.setAttribute("position",this.pa=new ei(this.p,3)),i.setAttribute("aL",this.la=new ei(this.l,2)),this.mesh=new Fo(i,new de({glslVersion:Me,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${We} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,i,n,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,i],l*3),this.v.set([n,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:i,v:n,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let c=1-t*2.4;n[l]=n[l]*c+t*.8,n[l+1]=(n[l+1]-6*t)*c,n[l+2]*=c,i[l]+=n[l]*t,i[l+1]+=n[l+1]*t,i[l+2]+=n[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},fh=class{constructor(t,e,i=1500){this.n=i,this.c=0;let n=this.P=new Float32Array(i*2*4*3),r=this.A=new Float32Array(i*2*4*2),o=[];for(let l=0;l<i*2;l++){let c=l*4;o.push(c,c+1,c+2,c+2,c+1,c+3)}let a=this.g=new Pe;a.setAttribute("position",this.pa=new ei(n,3).setUsage(Nn)),a.setAttribute("aA",this.aa=new ei(r,2).setUsage(Nn)),a.setIndex(o),this.mesh=new le(a,new de({glslVersion:Me,transparent:!0,depthWrite:!1,side:pe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${We} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,i,n,r,o,a,l){let c=[e-r*a,i,n-o*a,e+r*a,i,n+o*a],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-n)<.32)){if(h&&Math.hypot(h.x-e,h.z-n)<3){let u=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],u*12),this.A.set([0,h.str,1,h.str,0,l,1,l],u*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:n,cur:c,str:l}}}},dh=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=i.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;this.b=i,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let c=e.createBufferSource();c.buffer=i,c.loop=!0;let h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;let u=e.createGain();return u.gain.value=0,c.connect(h).connect(u).connect(this.out),c.start(0,Math.random()*3),{l:h,g:u}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,i){let n=this.c.currentTime;t.g.gain.setTargetAtTime(e,n,.06),i&&t.l.frequency.setTargetAtTime(i,n,.1)}update(t,e,i=0){if(!this.c)return;let n=t.speed,r=e?0:1,o=t.air||t.rail?0:1;this.set(this.wind,Math.min(.6,r*((n/34)**1.7*.55+.015)+i*.3),220+r*n*26+i*260),this.set(this.glide,r*o*Math.min(.13,n*.006)*Math.min(1.6,t.load),700+n*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+n*40),t.rail&&r&&(this.set(this.glide,.16,2300+n*70),this.set(this.edge,.07,4200))}hit(t,e=130){if(!this.c)return;let i=this.c,n=i.createBufferSource(),r=i.createBiquadFilter(),o=i.createGain();n.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,i.currentTime),o.gain.exponentialRampToValueAtTime(.001,i.currentTime+.35),n.connect(r).connect(o).connect(this.out),n.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var tn=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],W_={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Im=[.94,.34],ph=[28,17,28],Aa=class{constructor(t="Sunny"){this.i=Math.max(0,tn.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=tn[this.i].slice(2),this.clock=0,this.news=null}get name(){return tn[this.i][0]}go(t){let e=this.name;this.i=t%tn.length,this.t=0,this.name!==e&&(this.news=W_[this.name]||null)}skip(){let t=this.i;do t=(t+1)%tn.length;while(!["Sunny","Snow","Blizzard"].includes(tn[t][0])||tn[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}at(t,e){for(t%=tn.length,e=Math.max(0,e)%3e3;e>tn[t][1];)e-=tn[t][1],t=(t+1)%tn.length;t!==this.i&&this.go(t),this.t=e}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>tn[this.i][1]&&this.go(this.i+1);let i=tn[this.i].slice(2),n=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(i[o]-this.now[o])*n;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Aa.CYCLE=tn;var mh=class{constructor(t,e){let i=new Ln,n=new Float32Array(e*4),r=7;for(let o=0;o<n.length;o++)n[o]=(r=r*16807%2147483647)/2147483647;i.setAttribute("position",new te([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aR",new Ci(n,4)),i.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new H},uVel:{value:new H},uRes:{value:new Pt(1,1)}},this.last=new H(1e9,0,0),this.cv=new H,this.wind=new H,this.mesh=new le(i,new de({glslVersion:Me,transparent:!0,depthWrite:!1,side:pe,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${ph.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${We} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,i,n,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!n,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(Im[0]*l,-1.5-l*.1,Im[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%ph[0],c.y%ph[1],c.z%ph[2]),this.last.distanceTo(i)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(i,this.last).divideScalar(t),.3),this.last.copy(i),this.u.uVel.value.copy(this.wind).sub(this.cv)}},Pm=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var Lm=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["breck","How many peaks have you skied today?",["Just one.","Four more to go!"],["All five!","Your legs must be jelly."],["I lost count.","That\u2019s how you know it\u2019s a good day."]],["breck","Have you been up the Imperial?",["Yes! It\u2019s so high.","I could hardly breathe up there."],["Not yet.","Go when it\u2019s sunny. You can see forever."],["Is it scary?","Only if you look down."]],["breck","Peak 8 or Peak 9?",["Peak 8!","Straight to the park, then."],["Peak 9!","Nice long cruisers. Good pick."],["Peak 10!","Ooh, somebody likes it steep."]],["breck","Did you see the jumps in Freeway?",["I hit one!","And you\u2019re still in one piece!"],["They\u2019re huge.","Start small. Everybody does."],["Just watching.","Best show on the mountain."]],["keystone","Gondola or chairlift?",["Gondola! It\u2019s warm.","And you can take your gloves off to eat a snack."],["Chairlift.","You\u2019re tough. My nose would freeze."],["Whichever has no line.","Smart. Very smart."]],["keystone","Have you skied all three mountains yet?",["Only Dercum so far.","North Peak is next, then. Bring your legs."],["All three!","Even the Outback? That\u2019s a long way back there!"],["There are three?!","One behind the other. Keep going!"]],["keystone","I\u2019m skiing Schoolmarm top to bottom.",["The whole thing?","It goes on for miles. I packed a snack."],["I love that one.","Me too. You can see the whole valley."],["Race you!","No way, I\u2019m enjoying the view."]],["keystone","Did you see the jumps in A51?",["I hit one!","And you landed it? Nice!"],["They\u2019re huge.","Try Easy Street first. Those are small."],["Just watching.","Best show on the mountain."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],Nm=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,Dm=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]],ao=["Follow me!","Wait for me!","Race you to the bottom!","Let\u2019s take the lift","Lodge break?","Nice one!","Are you okay?","Yes!","No, thanks","That was awesome!","Which way?","Let\u2019s hit a jump","Let\u2019s ski moguls","I\u2019m stuck!","Ha ha ha!","Good run!"];var Ea=Lm.filter(s=>s[0]===ds||!Object.hasOwn(Gr,s[0])&&(ds==="abasin"||!Nm.test(JSON.stringify(s)))).map(s=>s[0]===ds?["any",...s.slice(1)]:s),bf=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=Ea.map((l,c)=>c).filter(l=>t.includes(Ea[l][0]));if(!e.length)return null;let i=t.find(l=>["crash","air","fast"].includes(l)),n=e.filter(l=>!i||Ea[l][0]===i),r=n.filter(l=>!this.said.includes(l));r.length&&(n=r);let o=n.flatMap(l=>Ea[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),Ea[a]}answer(t){return t[this.rnd()*t.length|0]}},Um=s=>2.6+s.length*.06,gh=class{constructor(t,e,i,n){this.root=t,this.panel=e,this.button=i,this.touch=n,this.mouth=new bf,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new H,i.onclick=()=>this.key()}bubble(t,e,i,n){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(i?" me":n?" pal":""),n){let l=document.createElement("b");l.textContent=n,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:Um(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",Dm.map(([e,i])=>[e,this.mouth.answer(i)]),t)}show(t,e,i){this.open={replies:e,who:i,t:14};let n=this.panel;n.replaceChildren();let r=document.createElement("p");r.textContent=t,n.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let c=document.createElement("i");c.textContent=a+1,l.append(c)}l.append(o),l.onclick=()=>this.choose(a),n.append(l)}),n.hidden=!1,i.hold&&i.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[i,n]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,i),!0):(this.bubble(this.me,i,!0),this.next={who:e.who,text:n,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,i){this.event&&(this.event.t-=t)<-4&&(this.event=null);let n=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||n&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=n?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...i,...r.tags,...n?[n]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:Um(o[1])+5},n&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,i,n){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),c=l.distanceTo(e.position);l.project(e);let h=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&c<60;if(o.el.style.opacity=h?Math.min(1,o.t*3):0,!h)return!0;let u=o.w||=o.el.offsetWidth,p=o.h||=o.el.offsetHeight,d=Math.max(.72,Math.min(1,14/c)),f=Math.min(i-u*d/2-8,Math.max(u*d/2+8,(l.x*.5+.5)*i)),x=Math.min(n-60,Math.max(p*d+58,(-l.y*.5+.5)*n));for(let m of r)Math.abs(m[0]-f)<(m[2]+u*d)/2&&Math.abs(m[1]-x)<(m[3]+p*d)/2+6&&(x=m[1]-m[3]/2-p*d/2-12);return r.push([f,x,u*d,p*d]),o.el.style.transform=`translate(${f|0}px,${x|0}px) translate(-50%,-100%) scale(${d.toFixed(2)})`,!0})}};var q_=20;var X_={easy:1,intermediate:1.05,advanced:1.35,expert:1.8,extreme:2.6},Fm={advanced:1,expert:1,extreme:1},Y_=(s,t)=>(s>>6)*4096+(t>>6),en=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),xh=class{constructor(t,e){this.w=t,this.lifts=e;let i=this.P=[],n=(o,a,l)=>{let c={i:i.length,x:o,z:a,y:t.base(o,a),go:[],...l};return i.push(c),c};this.grid=new Map;for(let o of t.info.runs){let a=o.line;if(a.length<2)continue;t.base(...a[0])<t.base(...a.at(-1))&&(a=[...a].reverse());let l=Ji(a),c=Math.max(1,Math.round(l/q_)),h=null;for(let u=0;u<=c;u++){let[p,d]=Be(a,l*u/c);if(p<14||d<14||p>t.info.size-14||d>t.info.size-14){h=null;continue}let f=n(p,d,{run:o,end:u===c});h&&this.link(h,f),h=f;let x=Y_(p,d);this.grid.has(x)||this.grid.set(x,[]),this.grid.get(x).push(f)}}let r=i.length;for(let o=0;o<r;o++){let a=i[o];for(let l of this.around(a.x,a.z,a.end?130:34))l.run!==a.run&&l.y<=a.y+(a.end?6:.8)&&this.link(a,l,!0)}for(let o of e){let[a,l]=o.line[0],[c,h]=o.line.at(-1),u=n(a,l,{lift:o}),p=n(c,h,{off:o});u.go.push([p.i,35+o.len/o.v]);for(let d of this.around(a,l,110)){let f=en(d,u);d.y>=u.y-(f<30?3:d.end?6:1)&&this.link(d,u,!0),f<70&&d.y<u.y-.5&&this.link(u,d,!0)}for(let d of this.around(c,h,330))d.y<=p.y+10&&this.link(p,d,!0)}for(let o of e)for(let a of e)if(o!==a){let l=i.find(h=>h.off===o),c=i.find(h=>h.lift===a);en(l,c)<120&&c.y<=l.y+2&&this.link(l,c,!0)}}around(t,e,i){let n=[];for(let r=t-i>>6;r<=t+i>>6;r++)for(let o=e-i>>6;o<=e+i>>6;o++)for(let a of this.grid.get(r*4096+o)||[])Math.hypot(a.x-t,a.z-e)<i&&n.push(a);return n}woods(t,e){let i=en(t,e),n=Math.max(1,Math.round(i/5)),r=this.w,o=0;for(let a=1;a<=n;a++){let l=t.x+(e.x-t.x)*a/n,c=t.z+(e.z-t.z)*a/n,h=!1;r.eachTree(l,c,2,u=>{Math.hypot(r.tx[u]-l,r.tz[u]-c)<2&&(h=!0)}),h&&o++}return o/n}climb(t,e){let i=Math.max(1,Math.ceil(en(t,e)/9)),n=t.y,r=0;for(let o=1;o<=i;o++){let a=this.w.base(t.x+(e.x-t.x)*o/i,t.z+(e.z-t.z)*o/i);r=Math.max(r,a-n),n=Math.min(n,a)}return r}time(t,e,i){let n=i?this.climb(t,e):e.y-t.y;if(i&&n>10)return 0;let r=en(t,e),o=(t.y-e.y)/Math.max(r,1),a=o<0?1.4:o<.04?3:o<.1?6:9,l=r/a*(X_[e.run?.d]||1)+Math.max(0,n-1)*14;if(i){let c=this.woods(t,e);if(c>.75)return 0;l=l*(1+5*c)+4}return l}link(t,e,i){let n=this.time(t,e,i);n&&t.go.push([e.i,n])}find(t,e,{easy:i=!1}={}){let n=this.way(t,e,!1);if(!i||!n)return n;let r=this.way(t,e,!0),o=a=>a.legs.reduce((l,c)=>l+(Fm[c.d]?c.m:0),0);return r&&o(r)<o(n)?r:n}way(t,e,i){let n=this.P,r=n.length,o=new Float64Array(r).fill(1/0),a=new Int32Array(r).fill(-1),l=[],c={x:t.x,z:t.z,y:this.w.base(t.x,t.z)},h={x:e.x,z:e.z,y:this.w.base(e.x,e.z)},u=(M,S)=>{let y=l.length;for(l.push([M,S]);y;){let w=y-1>>1;if(l[w][0]<=M)break;l[y]=l[w],y=w}l[y]=[M,S]},p=()=>{let M=l[0],S=l.pop();if(l.length){let y=0;for(;;){let w=2*y+1;if(w>=l.length||(w+1<l.length&&l[w+1][0]<l[w][0]&&w++,l[w][0]>=S[0]))break;l[y]=l[w],y=w}l[y]=S}return M},d=(M,S)=>{S<o[M]&&(o[M]=S,a[M]=-1,u(S,M))};if(t.lift)d(n.findIndex(M=>M.off===t.lift),t.wait||0);else{let M=0;for(let S of[45,130,320,700]){for(let y of this.around(c.x,c.z,S)){let w=en(c,y);if(y.y>c.y+(w<12?2:.5))continue;let A=this.climb(c,y);A>(w<12?3:S>300?12:4)||(d(y.i,w/6*(1+4*this.woods(c,y))+Math.max(0,A-1)*14),M++)}for(let y of n)y.lift&&en(c,y)<Math.min(S,130)&&y.y<c.y+3&&(d(y.i,en(c,y)/3),M++);if(M)break}}let f=new Map,x=en(c,h),m=!1;for(let M of[30,90,220,500,1200]){for(let S of[...this.around(h.x,h.z,M),...n.filter(y=>(y.lift||y.off)&&en(y,h)<M)]){let y=en(S,h),w=this.climb(S,h);w>(y<30?3:2)?f.set(S.i,y*4+w*30):f.set(S.i,y/5*(1+4*this.woods(S,h))),m=!0}if(m&&[...f.keys()].some(S=>h.y-n[S].y<=3))break}let g=1/0,v=-1;for(;l.length;){let[M,S]=p();if(M>o[S])continue;if(M>=g)break;let y=f.get(S);y!==void 0&&M+y<g&&(g=M+y,v=S);for(let[w,A]of n[S].go){let E=M+(i&&n[w].run&&Fm[n[w].run.d]?A*40:A);E<o[w]&&(o[w]=E,a[w]=S,u(E,w))}}let _=!t.lift&&x<260&&this.climb(c,h)<1.5&&this.woods(c,h)<.15&&x/5<g;if(v<0&&!_){let M=1/0;for(let S of n)if(o[S.i]<1/0){let y=en(S,h)+Math.max(0,h.y-S.y)*3+o[S.i]/60;y<M&&(M=y,v=S.i)}if(v<0||en(n[v],h)>x*.8)return null;g=o[v]}let b=[];if(!_)for(let M=v;M>=0;M=a[M])b.unshift(n[M]);return this.tell(c,b,h,g,t.lift)}tell(t,e,i,n,r){let o=[],a=(p,d,f,x={})=>{let m=o.at(-1);m&&m.kind===p&&m.name===d?m.line.push([f.x,f.z]):o.push({kind:p,name:d,line:[...m?[m.line.at(-1)]:[[t.x,t.z]],[f.x,f.z]],...x})};for(let p=0;p<e.length;p++){let d=e[p],f=p?e[p-1]:t;if(!(d.off&&f.lift===d.off)&&(d.y>f.y+(p?1.5:2.1)||d.run!==f.run&&this.climb(f,d)>(p?2.5:3.1))){a("walk","",d);continue}d.off?(p?e[p-1].lift===d.off:r===d.off)?a("lift",d.off.name,d,{lift:d.off}):a("ski","",d):d.lift?a("to",d.lift.name,d,{lift:d.lift}):a("ski",d.run.name||"",d,{d:d.run.d})}let l=e.at(-1),c=l?en(l,i):0,h=l?this.climb(l,i):0;(!l||c>3)&&a("end","",i,{climb:h>3});for(let p of o)p.m=Ji(p.line);for(let p=1;p<o.length;p++){let d=o[p],f=o[p-1];if(d.kind==="ski"&&f.kind==="ski"&&(d.m<55&&o[p+1]?.kind==="ski"||f.m<45||f.name===d.name)){let x=f.m<45&&f.name!==d.name?d:f;f.line.push(...d.line.slice(1)),f.m+=d.m,f.name=x.name,f.d=x.d,o.splice(p--,1)}}for(let p=o.length-2;p>=0;p--)o[p].kind==="to"&&o[p].m<12&&o[p+1].kind==="lift"&&o.splice(p,1);o.forEach((p,d)=>{let f=o[d-1];if(!f||f.kind==="lift"||p.kind==="lift")return;let x=(v,_)=>Math.atan2(_[0]-v[0],-(_[1]-v[1])),m=Be(p.line,Math.min(p.m,35)),g=x(p.line[0],m)-x(Be(f.line,Math.max(0,f.m-35)),f.line.at(-1));p.turn=Math.atan2(Math.sin(g),Math.cos(g))});let u=o.flatMap((p,d)=>d?p.line.slice(1):p.line);return{legs:o,line:u,seconds:isFinite(n)?n:0,metres:o.reduce((p,d)=>p+d.m,0),goal:[i.x,i.z],left:o.at(-1)?.climb?c:0}}},gs=s=>{let t=s*3.28084;return t<1e3?Math.max(50,Math.round(t/50)*50)+" ft":(t/5280).toFixed(1)+" mi"},$_=s=>s===void 0||Math.abs(s)<.45?"":s>0?"right":"left";function ar(s,t){let e=s.name||(s.kind==="ski"?"the trail":""),i=$_(s.turn);return s.kind==="lift"?`Ride ${e}`:s.kind==="walk"?"Skis off: walk up":s.kind==="to"?`Ski to the ${e} lift`.replace(/ lift$/,/lift|gondola|express|chair/i.test(e)?"":" lift").replace("the ",""):s.kind==="end"?s.climb?"Walk up the last bit":t?"Go straight there":"Leave the run and go straight there":t||!i?`Ski down ${e}`:`Turn ${i} onto ${e}`}var Ca=class{constructor(t,e){this.r=t,this.w=e,this.leg=0,this.at=0,this.lost=0,this.done=!1}step(t,e,i,n){this.y=this.w.base(t,e);let r=this.r,o=r.legs;if(Math.hypot(t-r.goal[0],e-r.goal[1])<24&&!n||!o.length){this.done=!0;return}let a=o[this.leg];if(n){let c=o.findIndex((h,u)=>u>=this.leg&&h.kind==="lift"&&h.lift===n);c>=0?(this.leg=c,this.at=0,this.lost=0):this.lost+=i,this.off=0;return}if(a.kind==="lift"){if(Math.hypot(t-a.line[0][0],e-a.line[0][1])<60){this.lost=0,this.off=0;return}this.leg<o.length-1&&(this.leg++,this.at=0,a=o[this.leg])}let l=null;for(let c=this.leg;c<o.length&&o[c].kind!=="lift"&&(c===this.leg||o[c].kind!=="walk");c++)for(let h=1,u=0;h<o[c].line.length;h++){let p=o[c].line[h-1],d=o[c].line[h],f=d[0]-p[0],x=d[1]-p[1],m=Math.hypot(f,x),g=m?Math.min(1,Math.max(0,((t-p[0])*f+(e-p[1])*x)/m/m)):0,v=Math.hypot(p[0]+f*g-t,p[1]+x*g-e)+(c-this.leg)*6;(!l||v<l.e)&&(l={e:v,i:c,at:u+m*g}),u+=m}l&&(this.off=l.e,l.e<70&&(this.leg=l.i,this.at=l.at)),this.lost=this.off>70?this.lost+i:0;for(let c of[1,2]){let h=o[this.leg+c];if(h&&(h.kind==="lift"||h.kind==="walk")&&Math.hypot(t-h.line[0][0],e-h.line[0][1])<(h.kind==="lift"?30:12)){this.leg+=c,this.at=0;break}}}ahead(t){let e=this.spot(t);for(let i=t+8;i<t+90&&this.w.base(...e)>this.y+1.5;i+=8){let n=this.spot(i);if(n[0]===e[0]&&n[1]===e[1])break;e=n}return e}spot(t){let e=this.r.legs,i=this.at+t;for(let n=this.leg;n<e.length;n++){let r=e[n];if(r.kind==="lift"||r.kind==="walk"&&n>this.leg)return r.line[0];if(i<=r.m)return Be(r.line,i);i-=r.m}return this.r.goal}get left(){let t=this.r.legs[this.leg];return t?Math.max(0,t.m-this.at):0}};var lo=(s,t,e)=>Math.min(e,Math.max(t,s)),wf=s=>Math.atan2(Math.sin(s),Math.cos(s)),Z_=.2,Xi={air:1,down:2,onFoot:4,skating:8,tuck:16,brake:32,grab:64,ride:128,away:256,phone:512},Tf=["x","y","z","yaw","vx","vy","vz","leg","lean","edge","crouch","slip","carve","flip","walk","walkV","walkAmt","hard"],Sf=s=>Math.round((s||0)*1e3)/1e3;function J_(s,t,e,i,n){let r=0;for(let o of["air","onFoot","skating","phone"])s[o]&&(r|=Xi[o]);for(let o of["tuck","brake","grab"])t[o]&&(r|=Xi[o]);return s.down>0&&(r|=Xi.down),i&&(r|=Xi.ride),n&&(r|=Xi.away),[r,Sf(e%9e4),i?i.lift*8+i.k:0,i?Sf(i.s):0,...Tf.map(o=>Sf(o==="walk"?(s.walk||0)%1:o==="yaw"?wf(s.yaw):o==="flip"?wf(s.flip||0):s[o]))]}var Af=class{constructor(){this.q=[],this.off=null,this.s={n:[0,1,0],wedge:0},this.inp={}}add(t,e){if(!Array.isArray(t)||t.length!==4+Tf.length||!t.every(Number.isFinite))return!1;let i=e-t[1];(this.off===null||Math.abs(i-this.off)>5)&&(this.off=this.use=i,this.q=[]),this.off=i<this.off?i:this.off+(i-this.off)*.02;let n=this.q.at(-1);return n&&t[1]<=n[1]?!1:(this.q.push(t),this.q.length>40&&this.q.shift(),this.heard=e,!0)}at(t){let e=this.q;if(!e.length)return null;let i=lo(t-(this.saw??t),0,.1)*.08;this.saw=t,this.use+=lo(this.off-this.use,-i,i);let n=t-this.use-Z_;for(;e.length>2&&e[1][1]<=n;)e.shift();let r=e[0],o=e.length>1?e[1]:r,a=this.s,l=o[1]-r[1],c=Math.hypot(o[4]-r[4],o[6]-r[6])>6+45*l,h=o===r?0:c?n>=o[1]?1:0:lo((n-r[1])/l,0,1),u=h<1?r:o,p=u[0];Tf.forEach((f,x)=>{let m=r[4+x],g=o[4+x];a[f]=f==="yaw"||f==="flip"?m+wf(g-m)*h:f==="walk"?m+(((g-m)%1+1.5)%1-.5)*h:m+(g-m)*h});let d=lo(n-o[1],0,.35);d&&h===(o===r?0:1)&&!(p&Xi.ride)&&(a.x+=a.vx*d,a.y+=a.vy*d,a.z+=a.vz*d),a.air=!!(p&Xi.air),a.onFoot=!!(p&Xi.onFoot),a.skating=!!(p&Xi.skating),a.phone=!!(p&Xi.phone),a.down=p&Xi.down?1:0;for(let f of["tuck","brake","grab"])this.inp[f]=!!(p&Xi[f]);return a.speed=t-this.heard>1.5?0:Math.hypot(a.vx,a.vy,a.vz),a.brakeSide=Math.sign(a.edge)||1,this.ride=p&Xi.ride?{lift:u[2]>>3,k:u[2]&7,s:r[2]===o[2]&&r[0]&o[0]&Xi.ride?r[3]+(o[3]-r[3])*h:u[3]}:null,this.away=!!(p&Xi.away)||t-this.heard>4,a}},Ef=class{constructor(t,e,i){Object.assign(this,{url:t,getPass:e,on:i,ws:null,code:null,tries:0})}async open(t){let e=this.turn={};clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null);let i=null;try{i=await this.getPass()}catch{}if(this.turn!==e)return;if(i&&i.noTime)return this.code=null,this.on.stop("No play time left today");let n;try{n=this.ws=new WebSocket(this.url+"/"+(i&&i.pass?"?pass="+encodeURIComponent(i.pass):""))}catch{return this.lost()}let r=setTimeout(()=>n.close(),15e3);n.onopen=()=>{clearTimeout(r),this.say(t())},n.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a.type==="party"&&(this.code=a.code,this.tries=0),a.type==="no"&&(this.code=null,this.close()),a.type==="timeup"&&(this.up=!0),this.on.message(a)},n.onclose=o=>{if(clearTimeout(r),clearInterval(this.fresh),this.ws===n){if(this.ws=null,o.code===4003||this.up)return this.code=null,this.up=!1,this.on.stop("Play time is up for now");this.lost(t)}},i&&i.pass&&(this.fresh=setInterval(async()=>{let o=await this.getPass();o&&o.pass&&this.say({type:"renew",pass:o.pass})},6e5))}lost(t){if(this.code&&this.tries<6){this.on.wait();let e=this.turn;setTimeout(()=>{this.turn===e&&this.code&&this.open(this.again)},800*2**this.tries++)}else this.code=null,this.on.stop(this.tries?"The connection was lost":"Could not connect. Try again in a moment")}say(t){this.ws&&this.ws.readyState===1&&this.ws.bufferedAmount<65536&&this.ws.send(JSON.stringify(t))}close(){this.turn={},this.code=null,clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null)}},ui=(s,t,e)=>{let i=document.createElement(s);return t!==void 0&&(i.textContent=t),e&&(i.className=e),i},vh=class{constructor(t){this.g=t,this.pals=new Map,this.busy="",this.sent=0,this.said=0,this.now=()=>performance.now()/1e3;let e=this.link=new Ef(t.url,t.getPass,{message:i=>this.hear(i),stop:i=>{this.end(),this.busy=i,t.toast(i),this.show()},wait:()=>{this.busy="Lost the connection. Trying again\u2026",this.show()}});e.again=()=>({type:"join",code:e.code,look:t.look()}),this.up=new H,this.fw=new H,this.rt=new H,this.m=new Kt,this.v=new H,this.q=new Ce,this.show()}get on(){return!!this.link.code}start(){this.link.code=null,this.link.tries=0,this.busy="Starting a party\u2026",this.show(),this.link.open(()=>({type:"make",m:this.g.mountain,look:this.g.look(),wx:this.g.sky.i}))}join(t){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)return this.busy="A code has five letters",this.show();this.link.code=null,this.link.tries=0,this.busy="Joining\u2026",this.show(),this.link.open(()=>({type:"join",code:t,look:this.g.look()}))}leave(){this.link.say({type:"leave"}),this.link.close(),this.end(),this.busy="",this.show()}end(){for(let t of[...this.pals.keys()])this.drop(t);this.wx=null,this.g.lifts.held=null,this.follow=!1}hear(t){let e=this.g;if(t.type==="party"){if(t.m!==e.mountain){let i=t.code;return this.link.close(),e.change(t.m,i)}for(let i of[...this.pals.keys()])this.drop(i);t.who.forEach(i=>this.add(i)),this.wx={i:t.wx.i,at:this.now()-t.wx.t},this.busy="",this.sent=0,this.was||(this.follow=t.who.length>0),this.was=t.code,e.begin(),this.show()}else if(t.type==="no")this.busy=t.why==="full"?"That party is full (8 skiers)":"No party has that code. Check the letters",this.was=null,this.show();else if(t.type==="in")this.drop(t.id),this.add(t),e.toast(t.name+" is here","They joined your party"),this.show();else if(t.type==="wx")this.wx={i:t.i,at:this.now()-t.t};else{let i=this.pals.get(t.id);if(!i)return;t.type==="s"?i.track.add(t.d,this.now()):t.type==="say"&&ao[t.i]?e.talk.bubble(i.who,ao[t.i],!1,i.name):t.type==="look"?i.h.look(oo(t.look)):t.type==="out"&&(this.drop(t.id),e.toast(i.name+" left",""),this.show())}}add(t){let e=this.g,i=e.make(oo(t.look)),n={id:t.id,name:String(t.name).slice(0,20),h:i,track:new Af,tag:ui("div","","tag"),up:new H(0,1,0)};i.root.visible=!1,e.scene.add(i.root),e.casters.add(i.shadow),e.tags.append(n.tag),n.who={id:"p"+t.id,at:()=>n.here&&this.pals.has(n.id)?[i.root.position.x,i.root.position.y+(n.track.ride?1.7:2.05),i.root.position.z]:null},this.pals.set(t.id,n)}drop(t){let e=this.pals.get(t);e&&(this.g.scene.remove(e.h.root),this.g.casters.remove(e.h.shadow),e.h.mat.dispose(),e.h.dmat.dispose(),e.tag.remove(),this.pals.delete(t))}say(t){!this.on||!ao[t]||this.now()-this.said<.7||(this.said=this.now(),this.link.say({type:"say",i:t}),this.g.talk.bubble(this.g.talk.me,ao[t],!0))}sky(t){this.on&&(this.wx={i:t,at:this.now()},this.link.say({type:"wx",i:t}))}send(t,e,i,n){if(!this.on)return;let r=this.now(),o=n||!i&&t.speed<.05&&!(t.walkAmt>.02)&&!(t.down>0);r-this.sent<(o?.5:i?.2:1/13)||(this.sent=r,this.link.say({type:"s",d:J_(t,e,r,i,n)}))}step(t,e,i,n,r){let o=this.g,a=this.now(),l=new Set,c=[];this.wx&&o.sky.at(this.wx.i,a-this.wx.at);for(let h of this.pals.values()){let u=h.track.at(a),p=h.h,d=p.root;if(h.here=!!u,d.visible=!!u,!u){p.sync(),h.tag.style.opacity=0;continue}let f=h.track.ride,x=f&&o.lifts.lifts[f.lift];if(f&&!x)continue;if(x){let A=x.total/x.n;if(h.L!==x||Math.abs(o.lifts.chairU(x,h.i)-f.s)>A*.8){let R=1e9;for(let F=0;F<x.n;F++){let O=Math.abs(o.lifts.chairU(x,F)-f.s);O<R&&(R=O,h.i=F)}h.L=x}h.k=Math.min(f.k,x.seats-1),l.add(o.lifts.lifts.indexOf(x)+":"+h.i+":"+h.k);let E=o.lifts.chairU(x,h.i),P=o.lifts.at(x,E,1),N=o.lifts.seat(x,h.i,h.k);u.x=P[0]-x.dz*N,u.z=P[2]+x.dx*N,u.y=P[1]-Jr-.02+(1-p.scale)*.43,u.yaw=Math.atan2(x.dx,-x.dz),u.n=[0,1,0],u.lean=u.edge=u.flip=0,u.leg=.9}else h.L=null,!u.air&&!u.onFoot?o.world.normal(u.x,u.z,.5,u.n):u.n=[0,1,0];this.up.set(...u.n),h.up.lerp(this.up,1-Math.exp(-t*(u.air?2:12))).normalize();let m=this.fw.set(Math.sin(u.yaw),0,-Math.cos(u.yaw));m.addScaledVector(h.up,-m.dot(h.up)).normalize(),this.rt.crossVectors(m,h.up),d.quaternion.setFromRotationMatrix(this.m.makeBasis(this.rt,h.up,this.v.copy(m).negate())),d.position.set(u.x,u.y+(u.onFoot?0:.02),u.z),u.flip&&!x&&(this.q.setFromAxisAngle(this.v.set(1,0,0),-u.flip),d.quaternion.multiply(this.q),d.position.addScaledVector(h.up,.85).sub(this.v.set(0,.85,0).applyQuaternion(d.quaternion))),p.gear(!u.onFoot&&!(x&&x.kind==="gondola")),p.hold=u.down?0:lo((p.hold||0)+(u.phone?t/Jc:-t/Kc),0,1),p.update(u,h.track.inp,t,!!x),p.tumble(u,t,o.world,Math.max(4,u.hard||6)),p.sync();let g=Math.hypot(u.x-r.x,u.z-r.z);h.d=g,p.shadow.visible=g<75,!x&&!h.track.away&&c.push(u);let v=this.v.set(u.x,u.y+2.25,u.z).project(e),_=v.z>1,b=_||Math.abs(v.x)>.94,M=b?(_?-v.x:v.x)>0?i-14:14:(v.x*.5+.5)*i,S=b?n*.42+[...this.pals.keys()].indexOf(h.id)*26:lo((-v.y*.5+.5)*n,92,n-130),y=o.talk.b.some(A=>A.who===h.who),w=(b&&M<i/2?"\u2039 ":"")+h.name+(h.track.away?" (away)":g>25?" "+(g<1e3?Math.round(g/5)*5+" m":(g/1e3).toFixed(1)+" km"):"")+(b&&M>i/2?" \u203A":"");h.text!==w&&(h.tag.textContent=h.text=w),h.tag.style.opacity=y&&!b?0:1,h.tag.style.transform=`translate(${M|0}px,${S|0}px) translate(${b?M>i/2?"-100%":"0":"-50%"},-100%)`}if(o.lifts.held=l.size?l:null,this.spots=c,this.follow){let h=[...this.pals.values()].find(u=>u.here&&!u.track.away);h&&(this.follow=!1,o.goTo(h))}(this.tick=(this.tick||0)-t)<0&&(this.tick=.7,this.far())}seatBy(t){for(let e of this.pals.values())if(e.here&&e.L===t&&this.g.lifts.chairU(t,e.i)<70){let i=this.free(e);if(i>=0)return{i:e.i,k:i,s:e.track.ride.s}}return null}free(t){let e=this.g.lifts.lifts.indexOf(t.L),i=t.L.seats,n=this.g.lifts.held;for(let r of[t.k+1,t.k-1,t.k+2,t.k-2,t.k+3,t.k-3])if(r>=0&&r<i&&!(n&&n.has(e+":"+t.i+":"+r)))return r;return-1}far(){for(let t of this.pals.values())t.row&&(t.row.textContent=t.here?t.track.away?"Away":t.track.ride?"On the lift":t.track.s.onFoot?"On foot":t.d<25?"Right here":gs(t.d)+" away":"Getting ready")}toggle(t=this.g.panel.hidden){this.g.panel.hidden=!t,t&&this.show()}show(){let t=this.g.panel,e=t.querySelector("input"),i=e?e.value:"",n=[],r=ui("button","\u2715","shut");if(r.setAttribute("aria-label","Close"),r.onclick=()=>this.toggle(!1),this.on){let o=ui("div",void 0,"pals"),a=ui("div",void 0,"says"),l=ui("button","Leave the party","bye");for(let c of this.pals.values()){let h=ui("div"),u=ui("div"),p=ui("button","Go there");u.append(ui("b",c.name),c.row=ui("small")),p.onclick=()=>{c.here&&this.g.goTo(c)},h.append(u,p),o.append(h)}ao.forEach((c,h)=>{let u=ui("button");!this.g.touch&&h<9&&u.append(ui("i",h+1)),u.append(c),u.onclick=()=>{this.say(h),this.g.touch&&!this.inPhone?this.toggle(!1):(u.classList.add("sent"),setTimeout(()=>u.classList.remove("sent"),700))},a.append(u)}),l.onclick=()=>{this.was=null,this.leave()},n.push(ui("h2","Your party"),ui("div",this.link.code,"code"),ui("p",this.pals.size?"Friends join with this code.":"Tell your friends this code. They press Ski with friends, or open Party on their phone, and type it."),o,a,l)}else{let o=ui("button","Start a party","big"),a=ui("div",void 0,"type"),l=ui("input"),c=ui("button","Join");l.maxLength=7,l.placeholder="Code",l.autocomplete="off",l.spellcheck=!1,l.setAttribute("aria-label","Party code"),l.value=i,l.oninput=()=>{l.value=l.value.toUpperCase()},a.append(l,c);let h=()=>{l.blur(),this.was=null,this.join(l.value)};c.onclick=h,l.onkeydown=u=>{u.key==="Enter"&&h()},o.onclick=()=>{this.was=null,this.start()},n.push(ui("h2","Ski together"),ui("p","Start a party and tell your friends the code. Or type the code a friend gave you."),o,a)}this.busy&&n.splice(1,0,ui("p",this.busy,"note")),t.replaceChildren(r,...n),this.far()}};var ai=256,ti=(s,t,e)=>Math.min(e,Math.max(t,s)),Cf=(s,t,e)=>(e=ti((e-s)/(t-s),0,1),e*e*(3-2*e));function K_(s,t,e,i){let n=new Uint8ClampedArray(ai*ai*4),r=s.height,o=s.mask,a=s.light,l=s.photo,c=s.paved,[h,u,p]=s.info.sun,d=se-e*ai*t,f=se-i*ai*t,x=Math.max(1,t>>2),m=t<=2,g=(A,E)=>{A=ti(A,x,Re-1-x),E=ti(E,x,Re-1-x);let P=E*Re+A;return[(r[P+x]-r[P-x])/(4*x),(r[P+x*Re]-r[P-x*Re])/(4*x)]};for(let A=0;A<ai;A++)for(let E=0;E<ai;E++){let P=d-(E+.5)*t,N=f-(A+.5)*t,R=(A*ai+E)*4;if(n[R+3]=255,P<0||N<0||P>=se||N>=se){n[R]=196,n[R+1]=209,n[R+2]=224;continue}let F=P/2-.5,O=N/2-.5,U=Math.floor(F),k=Math.floor(O),q=(ti(k,0,Re-1)*Re+ti(U,0,Re-1))*4,T,L;if(m){let bt=F-U,Ht=O-k,at=g(U,k),xt=g(U+1,k),gt=g(U,k+1),nt=g(U+1,k+1),ct=Vt=>(at[Vt]*(1-bt)+xt[Vt]*bt)*(1-Ht)+(gt[Vt]*(1-bt)+nt[Vt]*bt)*Ht;T=ct(0),L=ct(1)}else[T,L]=g(U,k);let W=o[q+1]/255,$=o[q+2]/255,et=0;m&&W>.1?et=(s.mogul(P,N)-.1)*46*W:m&&(et=(s.rnd(P*1.3|0,N*1.3|0,2)-.5)*11*(1-$)+($>.6&&t===1?(P*.8+N*.6&1)*3:0));let V=ti((-T*h+u-L*p)/Math.sqrt(T*T+L*L+1),0,1),K=V*Cf(.12,.88,a[q]/255),st=ti(K*1.18,0,1)**.85,J=.72+.28*a[q+2]/255,ht=(126+124*st)*J+et,mt=(149+100*st)*J+et,Et=(190+62*st)*J+et,wt=Cf(.32,.56,o[q]/255);if(wt>0){let bt=(ti(N/se*l.w|0,0,l.w-1)*l.w+ti(P/se*l.w|0,0,l.w-1))*4,Ht=.42+.75*K;ht+=(l.data[bt]*Ht-ht)*wt*.9,mt+=(l.data[bt+1]*Ht-mt)*wt*.9,Et+=(l.data[bt+2]*Ht+8-Et)*wt*.9}if(c){let bt=P/se*c.w-.5,Ht=N/se*c.w-.5,at=Math.floor(bt),xt=Math.floor(Ht),gt=(Rt,Xt)=>c.data[(ti(Xt,0,c.w-1)*c.w+ti(Rt,0,c.w-1))*4],nt=bt-at,ct=Ht-xt,Vt=((gt(at,xt)*(1-nt)+gt(at+1,xt)*nt)*(1-ct)+(gt(at,xt+1)*(1-nt)+gt(at+1,xt+1)*nt)*ct)/255;if(Vt>.2){let Rt=Cf(.25,.7,Vt)*.8,Xt=92+60*K;ht+=(Xt-ht)*Rt,mt+=(Xt+3-mt)*Rt,Et+=(Xt+9-Et)*Rt}}n[R]=ht,n[R+1]=mt,n[R+2]=Et}let v=se/256,_=d-ai*t,b=f-ai*t,M=22,S=[];for(let A=Math.max(0,(b-M)/v|0);A<=Math.min(255,(f+M)/v|0);A++)for(let E=Math.max(0,(_-M)/v|0);E<=Math.min(255,(d+M)/v|0);E++)for(let P=s.tstart[A*256+E];P<s.tstart[A*256+E+1];P++)S.push(s.tlist[P]);let y=(A,E,P,N)=>{let R=Math.max(0,Math.floor(A-P)),F=Math.min(ai-1,Math.ceil(A+P)),O=Math.max(0,Math.floor(E-P)),U=Math.min(ai-1,Math.ceil(E+P));for(let k=O;k<=U;k++)for(let q=R;q<=F;q++){let T=(q+.5-A)/P,L=(k+.5-E)/P,W=T*T+L*L;W<1&&N((k*ai+q)*4,T,L,W)}},w=(A,E)=>{n[A]*=E*.94,n[A+1]*=E,n[A+2]*=E+(1-E)*.3};if(t<=4)for(let A of S){let E=(d-s.tx[A])/t,P=(f-s.tz[A])/t,N=s.th[A],R=(.7+N*.13)/t,F=h/u*N*.8/t,O=p/u*N*.8/t,U=t>2?2:4;for(let k=1;k<=U;k++)y(E+F*k/U,P+O*k/U,Math.max(.6,R*(1.1-.75*k/U)),q=>w(q,t>2?.84:.87))}for(let A of S){let E=(d-s.tx[A])/t,P=(f-s.tz[A])/t,N=s.th[A],R=.7+N*.13,F=s.tdead[A],O=s.rnd(A&255,A>>8&255,3);if(t>4){let T=Math.floor(E),L=Math.floor(P);if(T<0||L<0||T>=ai||L>=ai)continue;let W=(L*ai+T)*4,$=Math.min(.82,Math.PI*R*R*1.7/t/t)*(F?.5:1),et=n[W+1]/250;n[W]+=(38*et+8-n[W])*$,n[W+1]+=(58*et+10-n[W+1])*$,n[W+2]+=(50*et+12-n[W+2])*$;continue}let U=Math.max(.75,R/t),k=p,q=h;y(E,P,U,(T,L,W,$)=>{let et=ti(.5-(L*q+W*k)*.75,0,1),V=m&&$<.5&&O>.35?.35:.1,K=.45+.75*et,st=1-$*$*.5,J=(F?104:34+O*14)*K+210*V*et,ht=(F?92:56+O*16)*K+215*V*et,mt=(F?80:42+O*8)*K+222*V*et;n[T]+=(J-n[T])*st,n[T+1]+=(ht-n[T+1])*st,n[T+2]+=(mt-n[T+2])*st})}return n}var km={easy:"#1f9d55",intermediate:"#1f6fe0",advanced:"#15181c",expert:"#15181c",extreme:"#c02626"},Ra=class{constructor(t,e,i){Object.assign(this,{c:t,w:e,o:i,cx:se/2,cz:se/2,s:4,bits:new Map,todo:[],hands:new Map}),this.g=t.getContext("2d"),this.hook()}size(t,e,i){t===this.W&&e===this.Hh&&i===this.dpr||(Object.assign(this,{W:t,Hh:e,dpr:i}),this.c.width=t*i,this.c.height=e*i,this.c.style.width=t+"px",this.c.style.height=e+"px")}px(t,e){return[this.W/2+(this.cx-t)/this.s,this.Hh/2+(this.cz-e)/this.s]}at(t,e){return[this.cx-(t-this.W/2)*this.s,this.cz-(e-this.Hh/2)*this.s]}look(t,e,i=this.s){this.to={x:t,z:e,s:i}}jump(t,e,i){this.to=null,this.cx=t,this.cz=e,i&&(this.s=i)}fit(t,e=1.25,i=0){let n=t.map(u=>u[0]),r=t.map(u=>u[1]),o=Math.min(...n),a=Math.max(...n),l=Math.min(...r),c=Math.max(...r),h=ti(Math.max((a-o)/this.W,(c-l)/Math.max(80,this.Hh-i))*e,.6,40);this.look((o+a)/2,(l+c)/2+i/2*h,h)}zoom(t,e=this.W/2,i=this.Hh/2){let[n,r]=this.at(e,i);this.s=ti(this.s*t,.35,Math.max(8,se/Math.min(this.W,this.Hh))),this.cx=n+(e-this.W/2)*this.s,this.cz=r+(i-this.Hh/2)*this.s,this.hold(),this.to=null}hold(){this.cx=ti(this.cx,0,se),this.cz=ti(this.cz,0,se)}hook(){let t=this.c,e=this.hands,i=r=>{let o=t.getBoundingClientRect();return[(r.clientX-o.left)*this.W/o.width,(r.clientY-o.top)*this.Hh/o.height]},n=0;t.addEventListener("pointerdown",r=>{t.setPointerCapture(r.pointerId),e.set(r.pointerId,i(r)),n=e.size>1?99:0,this.to=null}),t.addEventListener("pointermove",r=>{let o=e.get(r.pointerId);if(!o)return;let a=i(r);if(e.size===2){let l=[...e].find(([u])=>u!==r.pointerId)[1],c=Math.hypot(o[0]-l[0],o[1]-l[1]),h=Math.hypot(a[0]-l[0],a[1]-l[1]);h>8&&this.zoom(c/h,(a[0]+l[0])/2,(a[1]+l[1])/2)}if(n+=Math.hypot(a[0]-o[0],a[1]-o[1]),n>5){let l=this.s/e.size;this.cx+=(a[0]-o[0])*l,this.cz+=(a[1]-o[1])*l,this.hold(),this.free=!0}e.set(r.pointerId,a)});for(let r of["pointerup","pointercancel"])t.addEventListener(r,o=>{let a=e.get(o.pointerId);e.delete(o.pointerId),a&&r==="pointerup"&&n<6&&!e.size&&this.o.tap?.(...this.at(...a),...a)});t.addEventListener("wheel",r=>{r.preventDefault(),this.zoom(Math.exp(ti(r.deltaY,-80,80)*.004),...i(r))},{passive:!1})}piece(t,e,i,n){let r=t+":"+e+":"+i,o=this.bits.get(r);if(o)return this.bits.delete(r),this.bits.set(r,o),o;if(!n)return null;let a=document.createElement("canvas");a.width=a.height=ai;let l=a.getContext("2d");return l.putImageData(new ImageData(K_(this.w,t,e,i),ai,ai),0,0),this.roofs(l,t,e,i),this.bits.set(r,a),this.bits.size>90&&this.bits.delete(this.bits.keys().next().value),a}roofs(t,e,i,n){if(e>8)return;let r=se-i*ai*e,o=se-n*ai*e,a=(u,p=0,d=0)=>{t.beginPath(),u.forEach(([f,x],m)=>t[m?"lineTo":"moveTo"]((r-f)/e+p,(o-x)/e+d)),t.closePath(),t.fill()},[l,c,h]=this.w.info.sun;for(let u of this.w.info.buildings){let[p,d]=u.p[0];if(p>r+90||p<r-ai*e-90||d>o+90||d<o-ai*e-90)continue;let f=Math.min(18,u.h||8)*.8/e;t.fillStyle="rgba(40,60,95,.42)",a(u.p,l/c*f,h/c*f),t.fillStyle="#e9edf2",a(u.p),t.strokeStyle="#7b6450",t.lineWidth=Math.max(.6,1.4/e),t.stroke()}}draw(t,e){if(!this.W)return;let{g:i,W:n,Hh:r,dpr:o}=this;if(this.to){let g=1-Math.exp(-t*6),v=this.to;this.cx+=(v.x-this.cx)*g,this.cz+=(v.z-this.cz)*g,this.s*=(v.s/this.s)**g,Math.hypot(v.x-this.cx,v.z-this.cz)<this.s*.4&&Math.abs(v.s/this.s-1)<.01&&(this.to=null)}i.setTransform(o,0,0,o,0,0),i.fillStyle="#c4d1e0",i.fillRect(0,0,n,r),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high";let a=2**ti(Math.ceil(Math.log2(this.s/o)-.3),0,5),l=performance.now(),c=0;for(let g of[32,a*4,a].filter((v,_,b)=>v<=32&&b.indexOf(v)===_)){let v=ai*g,[_,b]=this.at(0,0),[M,S]=this.at(n,r),y=Math.ceil(se/v)-1;for(let w=ti(Math.floor((se-b)/v),0,y);w<=ti(Math.floor((se-S)/v),0,y);w++)for(let A=ti(Math.floor((se-_)/v),0,y);A<=ti(Math.floor((se-M)/v),0,y);A++){let E=this.piece(g,A,w,performance.now()-l<14||g===32);if(!E){c++;continue}let[P,N]=this.px(se-A*v,se-w*v),R=v/this.s;i.drawImage(E,P,N,R+.6,R+.6)}}this.missing=c,i.lineJoin=i.lineCap="round";let h=(g,v,_,b)=>{i.strokeStyle=v,i.lineWidth=_,i.setLineDash(b||[]),i.beginPath(),g.forEach((M,S)=>{let y=this.px(M[0],M[1]);i[S?"lineTo":"moveTo"](y[0],y[1])}),i.stroke(),i.setLineDash([])},u=ti(5/this.s,1.4,5),p=g=>{let v=g.bx||(g.bx=g.line.reduce((y,w)=>[Math.min(y[0],w[0]),Math.min(y[1],w[1]),Math.max(y[2],w[0]),Math.max(y[3],w[1])],[1e9,1e9,-1e9,-1e9])),[_,b]=this.at(0,0),[M,S]=this.at(n,r);return v[0]<_&&v[2]>M&&v[1]<b&&v[3]>S},d=this.w.info.runs.filter(p);i.globalAlpha=.5;for(let g of d)h(g.line,km[g.d]||"#1f6fe0",u);i.globalAlpha=1;let f=this.o.lifts.filter(p);for(let g of f)h(g.line,"rgba(255,255,255,.9)",4),h(g.line,"#c9391a",2);this.boxes=[];let x=(g,v,_,b={})=>{i.font=`${b.w||650} ${b.px||12}px "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif`;let M=i.measureText(g).width+10,S=(b.px||12)+7,y=b.left?v:v-M/2,w=_-S/2;return!b.must&&(y<-M/2||w<-5||y>n||w>r||this.boxes.some(A=>y<A[0]+A[2]&&y+M>A[0]&&w<A[1]+A[3]&&w+S>A[1]))?!1:(this.boxes.push([y,w,M,S]),b.bg?(i.fillStyle=b.bg,i.beginPath(),i.roundRect(y,w,M,S,5),i.fill()):(i.strokeStyle="rgba(255,255,255,.95)",i.lineWidth=3.5,i.strokeText(g,y+5,w+S-6)),i.fillStyle=b.col||"#14181d",i.fillText(g,y+5,w+S-6),!0)},m=this.o.route?.();if(m){h(m.line,"#fff",9),h(m.line,"#1a73ff",5.5);for(let g of m.legs)g.kind==="lift"&&h(g.line,"#ffcf33",3,[7,7])}for(let g of this.o.marks(e)){let[v,_]=this.px(g.x,g.z);(v<-60||_<-60||v>n+60||_>r+60)&&g.kind!=="friend"||this.mark(g,v,_,x,e)}for(let g of f)if(this.s<14){let v=g.line.at(-1),[_,b]=this.px(v[0],v[1]);x(g.name,_,b-13,{bg:"#c9391a",col:"#fff",px:11})}if(this.s<5){for(let g of d)if(g.name){let v=g.line,_=v.length>>1,[b,M]=this.px((v[_][0]+v[_-1<0?0:_-1][0])/2,(v[_][1]+v[_-1<0?0:_-1][1])/2);x(g.name,b,M,{px:11.5,col:km[g.d]})}}this.scale()}mark(t,e,i,n,r){let{g:o,W:a,Hh:l}=this;if(t.kind==="me"){let c=r%2/2;o.fillStyle=`rgba(26,115,255,${.32*(1-c)})`,o.beginPath(),o.arc(e,i,9+17*c,0,7),o.fill();let h=t.yaw+Math.PI,u=34,p=o.createRadialGradient(e,i,6,e,i,u);p.addColorStop(0,"rgba(26,115,255,.65)"),p.addColorStop(1,"rgba(26,115,255,0)"),o.fillStyle=p,o.beginPath(),o.moveTo(e,i),o.arc(e,i,u,h-Math.PI/2-.5,h-Math.PI/2+.5),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(e,i,9.5,0,7),o.fill(),o.fillStyle="#1a73ff",o.beginPath(),o.arc(e,i,6.5,0,7),o.fill(),this.boxes.push([e-10,i-10,20,20])}else if(t.kind==="friend"){let c=ti(e,20,a-20),h=ti(i,20,l-20),u=c!==e||h!==i;o.fillStyle="rgba(10,25,50,.35)",o.beginPath(),o.arc(c,h+2,17,0,7),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(c,h,17,0,7),o.fill(),o.fillStyle=t.col,o.beginPath(),o.arc(c,h,14,0,7),o.fill(),o.fillStyle="#fff",o.font="750 13px system-ui",o.textAlign="center",o.fillText(t.name.replace(/[^A-Za-z0-9]/g," ").trim().split(/\s+/).map(p=>p[0]).join("").slice(0,2).toUpperCase(),c,h+4.7),o.textAlign="left",this.boxes.push([c-17,h-17,34,34]),u||n(t.name,c,h+28,{must:!0,bg:"rgba(12,26,50,.88)",col:"#fff",px:12.5}),t.at=[c,h]}else if(t.kind==="pin"){let c=Math.max(0,1-(r-t.t)*4),h=i-26*c*c;o.fillStyle="rgba(10,25,50,.35)",o.beginPath(),o.ellipse(e,i,6,3,0,0,7),o.fill(),o.fillStyle="#e0271c",o.strokeStyle="#fff",o.lineWidth=2,o.beginPath(),o.moveTo(e,h),o.bezierCurveTo(e-4,h-11,e-13,h-15,e-13,h-25),o.arc(e,h-25,13,Math.PI,0),o.bezierCurveTo(e+13,h-15,e+4,h-11,e,h),o.fill(),o.stroke(),o.fillStyle="#fff",o.beginPath(),o.arc(e,h-25,4.6,0,7),o.fill(),this.boxes.push([e-14,i-40,28,42])}else{if(this.s>9)return;o.fillStyle=t.kind==="park"?"#f08a00":"#5b3418",o.strokeStyle="#fff",o.lineWidth=2,o.beginPath(),o.roundRect(e-9,i-9,18,18,5),o.fill(),o.stroke(),o.fillStyle="#fff",o.beginPath(),t.kind==="park"?(o.moveTo(e-5,i+4),o.lineTo(e,i-5),o.lineTo(e+5,i+4)):(o.moveTo(e-6,i),o.lineTo(e,i-5.5),o.lineTo(e+6,i),o.lineTo(e+4,i),o.lineTo(e+4,i+5),o.lineTo(e-4,i+5),o.lineTo(e-4,i)),o.fill(),this.boxes.push([e-10,i-10,20,20]),this.s<6&&n(t.name,e,i+18,{bg:"rgba(255,255,255,.92)",px:11.5})}}scale(){let{g:t,Hh:e}=this,i=[50,100,200,500,1e3,2e3,5280,10560].find(a=>a*.3048/this.s>46)||10560,n=i*.3048/this.s,r=e-10;t.strokeStyle="#fff",t.lineWidth=4,t.beginPath(),t.moveTo(10,r),t.lineTo(10+n,r),t.stroke(),t.strokeStyle="#14181d",t.lineWidth=2,t.stroke(),t.font="650 11px system-ui",t.lineWidth=3,t.strokeStyle="#fff";let o=i<5280?i+" ft":i/5280+" mi";t.strokeText(o,11,r-6),t.fillStyle="#14181d",t.fillText(o,11,r-6)}};var j_=(s,t,e)=>Math.min(e,Math.max(t,s));var yh=class{constructor(t=0){this.best=t,this.reset(),this.state="ready"}reset(){this.T=[{x:150,w:130}],this.bits=[],this.n=0,this.row=0,this.t=0,this.cam=0,this.drop=null,this.state="play",this.flash=0,this.record=!1,this.side=1}get w(){return this.T.at(-1).w}get x(){let t=150-this.w/2+14,e=Math.min(3.5,1.35+this.n*.045);return 150+Math.sin(this.t*e+(this.side>0?-1.4:1.4))*Math.min(t,118)}tap(){return this.state!=="play"?(this.reset(),"start"):this.drop?null:(this.drop={x:this.x,y:150,v:60},"drop")}step(t){this.t+=t,this.flash=Math.max(0,this.flash-t*2.4),this.cam+=(Math.max(0,this.n-4)*30-this.cam)*Math.min(1,t*5);for(let i of this.bits)i.v+=900*t,i.y-=i.v*t,i.x+=i.vx*t,i.r+=i.vr*t;if(this.bits=this.bits.filter(i=>i.y>-900),!this.drop)return null;let e=this.drop;return e.v+=1500*t,e.y-=e.v*t,e.y<=0?this.land(e.x):null}land(t){let e=this.T.at(-1),i=t-e.x,n=Math.abs(i);this.drop=null,this.side=-this.side,this.t=0;let r=(this.n+1)*30,o=(c,h,u)=>this.bits.push({x:c,w:h,y:r,v:0,vx:u*40,vr:u*1.6,r:0,n:this.n+1});if(n>=e.w-3)return o(t,e.w,Math.sign(i)),this.state="over",this.record=this.n>this.best,this.best=Math.max(this.best,this.n),"over";if(this.n++,n<Math.max(3.2,e.w*.035))return this.row++,this.flash=1,this.T.push({x:e.x,w:Math.min(130,e.w+(this.row>2?7:0))}),"perfect";this.row=0;let a=e.w-n,l=e.x+i/2;return this.T.push({x:l,w:a}),o(l+Math.sign(i)*e.w/2,n,Math.sign(i)),"floor"}},Rf=s=>`hsl(${(205+s*9)%360} `;function zm(s,t,e,i){let n=Math.min(t/300,e/480),r=t;s.save();let o=e-46*n+i.cam*n,a=j_(i.cam/900,0,1),l=s.createLinearGradient(0,0,0,e),c=(d,f)=>d.map((x,m)=>Math.round(x+(f[m]-x)*a));if(l.addColorStop(0,`rgb(${c([74,144,226],[16,20,58])})`),l.addColorStop(1,`rgb(${c([205,229,250],[214,112,120])})`),s.fillStyle=l,s.fillRect(0,0,t,e),s.translate((r-300*n)/2,0),a>.3){s.fillStyle=`rgba(255,255,255,${a-.3})`;for(let d=0;d<40;d++)s.fillRect(d*97%300*n,d*61%400*n*.8,1.6*n,1.6*n)}let h=(d,f,x)=>{s.fillStyle=x,s.beginPath(),s.moveTo(-400*n,e);for(let m=-400;m<=700;m+=10)s.lineTo(m*n,o-d*n-(Math.abs((m*f+640)%120-60)*.9+Math.sin(m*.09)*5)*n+i.cam*n*-.55);s.lineTo(700*n,e),s.fill()};h(56,1,`rgba(236,243,252,${1-a*.5})`),h(20,1.35,`rgba(178,204,232,${1-a*.5})`),s.fillStyle="#eef4fb",s.fillRect(-400*n,o,1100*n,e);let u=(d,f,x,m)=>{let g=(d-x/2)*n,v=o-(f+30)*n,_=x*n,b=30*n,M=7*n;s.fillStyle=Rf(m)+"58% 40%)",s.beginPath(),s.moveTo(g+_,v),s.lineTo(g+_+M,v-M*.7),s.lineTo(g+_+M,v+b-M*.7),s.lineTo(g+_,v+b),s.fill(),s.fillStyle=Rf(m)+"72% 76%)",s.beginPath(),s.moveTo(g,v),s.lineTo(g+M,v-M*.7),s.lineTo(g+_+M,v-M*.7),s.lineTo(g+_,v),s.fill(),s.fillStyle=Rf(m)+"64% 57%)",s.fillRect(g,v,_,b),s.fillStyle="rgba(0,0,0,.12)",s.fillRect(g,v+b-3*n,_,3*n);let S=Math.floor((x-6)/16);for(let y=0;y<S;y++)s.fillStyle=(m*7+y*5)%4?"#fff3c4":"rgba(20,40,70,.55)",s.fillRect(g+(_-S*16*n)/2+(y*16+4)*n,v+8*n,8*n,12*n)};i.T.forEach((d,f)=>{f*30>i.cam-90&&u(d.x,f*30,d.w,f)});for(let d of i.bits)s.save(),s.translate(d.x*n,o-(d.y+30/2)*n),s.rotate(d.r*.6),s.translate(-d.x*n,-(o-(d.y+30/2)*n)),u(d.x,d.y,d.w,d.n),s.restore();if(i.flash>0){let d=i.T.at(-1);s.strokeStyle=`rgba(255,255,255,${i.flash})`,s.lineWidth=3*n;let f=(1-i.flash)*16;s.strokeRect((d.x-d.w/2-f)*n,o-((i.n+1)*30+f)*n,(d.w+f*2)*n,(30+f*2)*n)}if(i.state==="play"){let d=i.drop,f=d?d.x:i.x,x=(i.n+1)*30+(d?d.y:150),m=o-(x+30)*n;s.strokeStyle="rgba(20,30,50,.75)",s.lineWidth=2*n;let g=i.x;s.beginPath(),s.moveTo(150*n,-20),s.lineTo(g*n,o-((i.n+1)*30+150+30+16)*n),d||(s.lineTo((f-i.w*.35)*n,m),s.moveTo(g*n,o-((i.n+1)*30+150+30+16)*n),s.lineTo((f+i.w*.35)*n,m)),s.stroke(),u(f,x,i.w,i.n+1)}s.textAlign="center";let p=(d,f,x,m="#fff")=>{s.font=`800 ${x*n}px "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif`,s.lineWidth=x*n*.16,s.strokeStyle="rgba(16,28,56,.55)",s.strokeText(d,150*n,f),s.fillStyle=m,s.fillText(d,150*n,f)};i.state==="ready"?(p("One More Floor",e*.2,34),p("Tap to drop each floor",e*.2+30*n,17)):p(i.n,e*.13+30*n,52),i.state==="play"&&i.row>1&&p(`Perfect x${i.row}`,e*.13+54*n,18,"#ffe27a"),i.state==="over"&&(p(i.record?"New best!":"It fell!",e*.13+66*n,30,"#ffe27a"),p(`Best ${i.best}`,e*.13+92*n,18),p("Tap to build again",e*.13+116*n,16)),s.textAlign="left",s.restore()}var lr=(s,t,e)=>Math.min(e,Math.max(t,s)),Fs=(s,t,e)=>(e=lr((e-s)/(t-s),0,1),e*e*(3-2*e)),xs=(s=0,t=0,e=0)=>new H(s,t,e),ee=(s,t,e,i)=>{let n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),i&&(n.onclick=i),n},_h=["#8a3ffc","#d02670","#0f8a5f","#c4561a","#1a6fc4","#a8322d","#5b6b2f"],co={maps:["Maps","#1f9d55","#1673c9","M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z"],find:["Find Friends","#ff9d2e","#f0602a","M8.5 11a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zm7.6.6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 13C5 13 2 15 2 18v2h13v-2c0-3-3-5-6.5-5zm7.6.6c-.6 0-1.1.1-1.6.2 1.4 1.1 2.2 2.6 2.2 4.2v2H22v-1.7c0-2.7-2.7-4.7-5.9-4.7z"],party:["Party","#35c46a","#12954a","M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4.5V17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"],floors:["One More Floor","#5a78f0","#8a3fd6","M7 21h10v-5H7zM8.5 15h9v-5h-9zM6.5 9h9V4h-9z"]},Ia=(s,t=24)=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),i=document.createElementNS("http://www.w3.org/2000/svg","path");return e.setAttribute("viewBox",`0 0 ${t} ${t}`),e.setAttribute("aria-hidden","true"),i.setAttribute("d",s),e.append(i),e},Q_="M12 2l7 8h-4.5v12h-5V10H5z",tM=s=>s<90?"1 min":Math.round(s/60)+" min",eM=s=>Math.atan2(Math.sin(s),Math.cos(s)),Mh=class{constructor(t){this.g=t,this.t=0,this.want=!1,this.app=null,this.fov=60,this.wait=0,this.easy=!1,this.routes=null,this.guide=null,this.game=new yh(t.best());let e=this.root=ee("div");e.id="phone",e.hidden=!0,e.setAttribute("role","dialog"),e.setAttribute("aria-label","Your phone"),this.scr=ee("div","scr"),this.paper=document.createElement("canvas"),this.paper.width=540,this.paper.height=1100,this.paint(),this.paper.className="paper";let i=ee("div","stat");i.append(this.clock=ee("b","",""),ee("span","isle"),this.sig=ee("span","sig")),this.sig.append(Ia("M1 17h3v4H1zM6 13h3v8H6zM11 8h3v13h-3zM16 3h3v18h-3z"),Ia("M2 7h17v10H2zM20 10h2v4h-2z"));let n=this.home=ee("div","home"),r=ee("div","wid");r.append(this.big=ee("div","big"),this.sub=ee("div","sub"));let o=ee("div","grid");this.icons={};for(let[l,[c,h,u,p]]of Object.entries(co)){let d=ee("button","app"),f=ee("span","ic");f.style.background=`linear-gradient(${h},${u})`,f.append(Ia(p)),d.append(f,ee("span","nm",c)),d.onclick=()=>this.open(l),o.append(d),this.icons[l]=d}n.append(r,o),this.views={maps:this.mapsApp(),find:this.findApp(),party:ee("div","pg partyapp"),floors:this.floorsApp()};let a=this.bye=ee("button","bar",void 0,()=>this.back());a.append(ee("i")),a.setAttribute("aria-label","Home, or put the phone away"),this.scr.append(this.paper,n,...Object.values(this.views),i,a);for(let l of Object.values(this.views))l.hidden=!0;e.append(this.scr),document.body.append(e),this.tex=document.createElement("canvas"),this.map=new ls(this.tex),this.map.generateMipmaps=!1,this.map.minFilter=ii,t.body.phone=new to({...t.shared},null,this.map),t.body.root.add(t.body.phone.root),t.body.phone.root.visible=!1;for(let l of t.body.phone.root.children)l.layers.enable(0);this.arrows(),t.nav.append(this.nA=ee("div","arr"),this.nT=ee("div","txt"),this.nX=ee("button","","End",()=>this.end())),this.nA.append(Ia(Q_)),this.nX.setAttribute("aria-label","End directions"),this.nT.append(this.n1=ee("b"),this.n2=ee("span")),addEventListener("pointerdown",l=>{this.t===1&&this.want&&l.target===t.view&&this.shut()}),addEventListener("resize",()=>{this.t>0&&this.fit()})}get on(){return this.want||this.t>0}toggle(){this.want?this.shut():(this.want=!0,this.wait=0,this.told2=!1,this.fit(),this.picture())}shut(){this.want=!1,document.activeElement&&this.root.contains(document.activeElement)&&document.activeElement.blur()}drop(){this.want=!1,this.t=0,this.done()}back(){this.app?this.close():this.shut()}done(){this.root.hidden=!0,this.g.view.style.filter="",document.body.classList.remove("phone","phoneup"),this.app&&this.close(!0)}fit(){let t=innerWidth,e=innerHeight,i=this.wide=t>e&&e<640,n,r;i?(r=e-14,n=Math.min(t-24,r*2.05)):(r=Math.min(e-(t<560?12:40),860),n=Math.min(t-12,r*(t<560?.62:.5))),this.w=Math.round(n),this.h=Math.round(r),this.root.style.width=this.w+"px",this.root.style.height=this.h+"px",this.root.classList.toggle("wide",i),this.root.style.setProperty("--u",Math.min(this.w,this.h)/380),this.g.body.wide=i;let o=i?this.h/this.w:this.w/this.h;this.g.body.phone.shape(o),this.app&&this.sized()}wall(t){let e=this.paper,i=e.getContext("2d"),n=Math.max(e.width/t.width,e.height/t.height),r=e.width/n,o=e.height/n;i.drawImage(t,(t.width-r)*.5,(t.height-o)/2,r,o,0,0,e.width,e.height);let a=i.createLinearGradient(0,0,0,e.height);a.addColorStop(0,"rgba(8,24,52,.42)"),a.addColorStop(.45,"rgba(8,24,52,.08)"),a.addColorStop(1,"rgba(8,24,52,.38)"),i.fillStyle=a,i.fillRect(0,0,e.width,e.height)}paint(){let t=this.paper,e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,t.height);i.addColorStop(0,"#1b4f9e"),i.addColorStop(.6,"#8db9ea"),i.addColorStop(1,"#e8f2fc"),e.fillStyle=i,e.fillRect(0,0,t.width,t.height),[["#b9d2ee",620,210],["#dfeaf7",760,260],["#f6fafe",930,180]].forEach(([n,r,o],a)=>{e.fillStyle=n,e.beginPath(),e.moveTo(0,1100);for(let l=0;l<=540;l+=6)e.lineTo(l,r-o*Math.abs(Math.sin(l*.006*(a+1)+a*2))-14*Math.sin(l*.07+a));e.lineTo(540,1100),e.fill()})}picture(){let t=this.root.hidden;this.root.hidden=!1,this.root.style.visibility="hidden",this.root.style.transform="none",this.tell();let e=2,i=this.scr.clientWidth,n=this.scr.clientHeight,r=this.tex,o=r.getContext("2d");r.width=(this.wide?n:i)*e,r.height=(this.wide?i:n)*e,this.wide?o.setTransform(0,e,-e,0,n*e,0):o.setTransform(e,0,0,e,0,0);let a=this.paper,l=Math.max(i/a.width,n/a.height);o.drawImage(a,(i-a.width*l)/2,(n-a.height*l)/2,a.width*l,a.height*l);let c=this.scr.getBoundingClientRect(),h=p=>{let d=p.getBoundingClientRect();return[d.left-c.left,d.top-c.top,d.width,d.height]},u=p=>{let[d,f,x,m]=h(p),g=getComputedStyle(p);o.font=`${g.fontWeight} ${g.fontSize} ${g.fontFamily}`,o.fillStyle="#fff",o.textBaseline="middle";let v=g.textAlign==="center";o.textAlign=v?"center":"left",o.fillText(p.textContent,v?d+x/2:d,f+m/2+1)};for(let[p,d]of Object.entries(this.icons)){let[f,x,m,g]=h(d.querySelector(".ic")),v=o.createLinearGradient(0,x,0,x+g);v.addColorStop(0,co[p][1]),v.addColorStop(1,co[p][2]),o.fillStyle=v,o.beginPath(),o.roundRect(f,x,m,g,m*.24),o.fill(),o.save(),o.translate(f+m*.2,x+g*.2),o.scale(m*.6/24,m*.6/24),o.fillStyle="#fff",o.fill(new Path2D(co[p][3])),o.restore(),u(d.querySelector(".nm"))}u(this.big),u(this.sub),u(this.clock);{let[p,d,f,x]=h(this.scr.querySelector(".isle"));o.fillStyle="#05070a",o.beginPath(),o.roundRect(p,d,f,x,x/2),o.fill()}this.map.dispose(),this.map.needsUpdate=!0,this.root.style.visibility="",this.root.hidden=t}tell(){let t=new Date,e=t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}).replace(/\s?[AP]M/i,"");this.told!==e&&(this.clock.textContent=this.big.textContent=this.told=e);let i=`${this.g.sky.name} \xB7 ${Math.round(this.g.s.y*3.28084).toLocaleString()} ft`;this.sub.textContent!==i&&(this.sub.textContent=i)}step(t){let e=this.g,i=e.s;if(this.on&&i.down>0&&this.drop(),this.want&&this.t===0)if(e.can())this.wait||(this.wait=0);else return this.wait+=t,this.wait>1.3&&!this.told2&&(this.told2=!0,e.toast("Stopping first","Then your phone comes out")),this.wait>9&&(this.want=!1,e.toast("Still sliding","Find a flatter spot for your phone")),i.phone=!1,e.body.hold=0,this.guiding(t);this.told2=!1,this.dt=t;let n=this.t;n===0&&(this.from=null,this.want&&this.wait&&e.toast(" ","")),this.t=lr(this.t+(this.want?t/Jc:-t/Kc),0,1),i.phone=this.t>0&&this.want,e.body.hold=this.t,n<.46&&this.t>=.46&&e.sound.hit(.05,900),n<.2&&this.t>=.2&&!i.onFoot&&e.sound.hit(.04,1800),this.t>0?document.body.classList.add("phone"):n>0&&this.done(),this.guiding(t)}camera(t){let e=this.g,i=e.cam,n=e.body.call;if(!this.t||!n)return;let r=e.body.root;r.visible=!0,r.updateMatrixWorld(!0);let o=new Kt().multiplyMatrices(r.matrixWorld,n.m),a=xs().setFromMatrixPosition(o),l=Fs(.42,.97,this.t),c=Fs(.04,.66,this.t),h=new Ce().setFromRotationMatrix(new Kt().extractRotation(o)),u=xs(1,0,0).applyQuaternion(h),p=xs(0,1,0).applyQuaternion(h),d=xs(0,0,1).applyQuaternion(h),f=e.body.scale,x=uf*f,m=innerHeight,g=40,v=this.wide?this.w:this.h,_=x/v*m/2/Math.tan(g*Math.PI/360),b=i.position.clone(),M=i.quaternion.clone();this.t<.5&&this.want&&!this.from&&(this.from={p:b.clone().sub(r.position),q:M.clone(),f:i.fov,w:1});let S=this.from;if(S){this.want||(S.w=Math.max(0,S.w-(this.dt||0)*2.2));let T=Fs(0,1,S.w);b.lerp(S.p.clone().add(r.position),T),M.slerp(S.q,T),i.fov+=(S.f-i.fov)*T,this.t===1&&(this.from=null)}let y=t==="eyes",w=(T,L,W)=>xs(T,L,W).applyMatrix4(r.matrixWorld),A=a.clone().addScaledVector(d,_+8e-4*f),E;if(y)E=b.clone().lerp(A,l);else{let T=r.matrixWorld.clone().invert(),L=b.clone().applyMatrix4(T),W=Math.atan2(L.x,-L.z),$=Math.hypot(L.x,L.z),et=.8+(W<-2.6?-2*Math.PI:0),V=W+(et-W)*c,K=$+(.95-$)*c**.8;E=w(Math.sin(V)*K,L.y+(1.62-L.y)*c,-Math.cos(V)*K).lerp(A,l)}let P=a.clone().addScaledVector(p,.16*(1-c)+.06*(1-l)),N=xs(0,1,0).lerp(p,Fs(.2,.95,l)).normalize(),R=new Kt().lookAt(E,l>.999?E.clone().sub(d):P,N),F=new Ce().setFromRotationMatrix(R),O=new Ce().setFromRotationMatrix(new Kt().makeBasis(u,p,d));F.slerp(O,Fs(.8,1,l)),i.position.copy(E),i.quaternion.copy(M).slerp(F,Fs(0,.6,c)),i.fov+=(g-i.fov)*c,e.body.firstPerson(y||E.distanceTo(w(e.body.eye.x,e.body.eye.y,e.body.eye.z+.1))<.34*f),i.updateProjectionMatrix(),i.updateMatrixWorld();let U=Fs(.86,.95,this.t),k=(this.wide?this.w/this.h:this.w/this.h)*(this.wide?x*this.h/this.w:x)/2,q=(this.wide?x*this.h/this.w:x)/2;if(this.root.hidden=U<=0,U>0)if(this.root.style.opacity=U,this.t===1)this.root.style.transform=`translate(${Math.round((innerWidth-this.w)/2)}px,${Math.round((innerHeight-this.h)/2)}px)`;else{let T=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([L,W])=>{let $=a.clone().addScaledVector(u,L*k).addScaledVector(p,W*q).addScaledVector(d,8e-4*f).project(i);return[($.x*.5+.5)*innerWidth,(-$.y*.5+.5)*innerHeight]});this.quad=T,this.root.style.transform=iM(T,this.w,this.h)}if(this.root.style.pointerEvents=this.t>.97&&this.want?"auto":"none",document.body.classList.toggle("phoneup",this.t>.6),!e.soft){let T=Fs(.7,1,this.t)*7;e.view.style.filter=T>.1?`blur(${T.toFixed(1)}px)`:""}}open(t){let e=this.views[t],i=this.icons[t].querySelector(".ic").getBoundingClientRect(),n=this.scr.getBoundingClientRect();if(document.activeElement?.blur?.(),this.app=t,e.hidden=!1,e.style.transformOrigin=`${i.left+i.width/2-n.left}px ${i.top+i.height/2-n.top}px`,this.home.inert=!0,this.root.classList.toggle("light",t!=="floors"),this.root.classList.add("inapp"),e.classList.remove("out","in"),e.offsetWidth,e.classList.add("in"),this.g.sound.hit(.03,1500),t==="party"){let r=this.g.party;e.append(r.g.panel),r.inPhone=!0,r.toggle(!0)}if(t==="find"&&(this.rows=null,this.friends()),t==="maps"&&this.sheet(),this.sized(),t==="maps"||t==="find"){let r=t==="maps"?this.m1:this.m2,o=this.g.s;r.seen||(r.seen=!0,r.jump(o.x,o.z,6),r.look(o.x,o.z,3)),t==="find"?this.around():this.dest||r.look(o.x,o.z)}}close(t){let e=this.app,i=this.views[e];if(!i)return;this.app=null,this.home.inert=!1,this.root.classList.remove("light","inapp");let n=()=>{this.app!==e&&(i.hidden=!0)};if(i.classList.remove("in"),t?n():(i.classList.add("out"),setTimeout(n,240)),e==="party"){let r=this.g.party;r.inPhone=!1,r.toggle(!1);let o=()=>{this.app!=="party"&&document.body.append(r.g.panel)};t?o():setTimeout(o,250)}}sized(){let t=this.scr.clientWidth,e=this.scr.clientHeight,i=Math.min(devicePixelRatio,2);this.m1.size(t,e,i),this.m2.size(t,e,i),this.fc.width=t*i,this.fc.height=e*i}key(t){if(!this.on)return!1;if(t==="KeyP")this.toggle();else if(t==="Escape"||t==="Backspace")this.t<1?this.shut():this.back();else{if(this.t<1||!this.want)return!0;if(this.app==="floors"&&(t==="Space"||t==="Enter"||t==="ArrowDown"))this.tapFloor();else if(/^(Digit|Numpad)[1-9]$/.test(t)){let e=+t.slice(-1)-1;this.app==="party"?this.g.party.say(e):!this.app&&Object.keys(co)[e]&&this.open(Object.keys(co)[e])}else if(this.app==="maps"||this.app==="find"){let e=this.app==="maps"?this.m1:this.m2,i=60*e.s,n={ArrowLeft:[i,0],ArrowRight:[-i,0],ArrowUp:[0,i],ArrowDown:[0,-i]}[t];n?e.look(lr((e.to?.x??e.cx)+n[0],0,se),lr((e.to?.z??e.cz)+n[1],0,se)):t==="Equal"||t==="NumpadAdd"?e.look(e.cx,e.cz,Math.max(.35,e.s/1.6)):(t==="Minus"||t==="NumpadSubtract")&&e.look(e.cx,e.cz,Math.min(16,e.s*1.6))}}return!0}marks(t,e){let i=this.g,n=i.s,r=[];for(let a of i.lodges.list)r.push({kind:"lodge",x:a.c[0],z:a.c[1],name:a.name});for(let a of i.world.parks){let l=a.line[0];r.push({kind:"park",x:l[0],z:l[1],name:a.name})}e&&this.dest&&r.push({kind:"pin",x:this.dest.x,z:this.dest.z,t:this.dest.t}),r.push({kind:"me",x:n.x,z:n.z,yaw:n.yaw});let o=0;for(let a of i.party.pals.values()){let l=_h[o++%_h.length];a.here&&r.push({kind:"friend",x:a.track.s.x,z:a.track.s.z,name:a.name,col:l,p:a})}return r}tools(t){let e=ee("div","tools"),i=(n,r,o)=>{let a=ee("button","",n,o);return a.setAttribute("aria-label",r),e.append(a),a};return i("+","Closer",()=>t().look(t().cx,t().cz,Math.max(.35,t().s/1.8))),i("\u2212","Further away",()=>t().look(t().cx,t().cz,Math.min(16,t().s*1.8))),i("","Where I am",()=>{let n=this.g.s;t().look(n.x,n.z,Math.min(t().s,2.5))}).append(Ia("M12 2l8 19-8-4-8 4z")),e}mapsApp(){let t=ee("div","pg"),e=document.createElement("canvas"),i=this.g;return this.m1=new Ra(e,i.world,{lifts:i.lifts.lifts,route:()=>this.route,marks:n=>this.marks(n,!0),tap:(n,r,o,a)=>this.tap(n,r,o,a)}),this.sh=ee("div","sheet"),t.append(e,this.tools(()=>this.m1),this.sh),t}places(){let t=this.g;return[...t.lodges.list.map(e=>({name:e.name,x:e.door.x+e.door.e.ox*(e.rampEnd+3.5),z:e.door.z+e.door.e.oz*(e.rampEnd+3.5)})),...t.world.parks.map(e=>({name:e.name,x:e.start[0],z:e.start[1]})),...t.lifts.lifts.map(e=>({name:"Top of "+e.name,x:e.line.at(-1)[0],z:e.line.at(-1)[1]}))]}tap(t,e,i,n){let r=this.g;if(t<0||e<0||t>=se||e>=se)return;for(let l of this.marks(0))if(l.kind==="friend"&&l.at===void 0){let[c,h]=this.m1.px(l.x,l.z);if(Math.hypot(c-i,h-n)<20)return this.toFriend(l.p)}let o=null;for(let l of this.places()){let[c,h]=this.m1.px(l.x,l.z),u=Math.hypot(c-i,h-n);u<20&&(!o||u<o.d)&&(o={d:u,p:l})}if(o)return this.go(o.p);let a=r.world.nearestRun(t,e,30);this.go({x:t,z:e,name:a?a.name||"On a trail":"Dropped pin"})}toFriend(t){this.go({x:t.track.s.x,z:t.track.s.z,name:t.name,pal:t.id})}go(t){this.dest={...t,t:performance.now()/1e3},this.route=null,this.busy=!0,this.steps=!1,this.sheet(),this.g.sound.hit(.03,1200),clearTimeout(this.job),this.job=setTimeout(()=>{this.route=this.find(this.dest),this.busy=!1,this.sheet(),this.route&&this.frame()},60)}frame(){this.fitTo(this.m1,this.sh,[...this.route.line,this.route.goal],.8)}fitTo(t,e,i,n){let r=this.g.s,o=this.wide?24:e.offsetHeight+30,a=this.wide?e.offsetWidth+8:0,l=74,c=[[r.x,r.z],...i],h=c.map(g=>g[0]),u=c.map(g=>g[1]),p=Math.min(...h),d=Math.max(...h),f=Math.min(...u),x=Math.max(...u),m=lr(Math.max((d-p)/Math.max(90,t.W-a-130),(x-f)/Math.max(90,t.Hh-o-l-34)),n,16);t.look((p+d)/2+(a-24)/2*m,(f+x)/2+(l-o)/2*m,m)}find(t){let e=this.g,i=e.s,n=e.riding();return this.routes||=new xh(e.world,e.lifts.lifts),this.routes.find(n?{x:i.x,z:i.z,lift:n.L,wait:Math.max(0,(n.L.len-n.s)/n.L.v)}:{x:i.x,z:i.z},t,{easy:this.easy})}sheet(){let t=this.sh,e=this.dest,i=this.route,n=[];if(e){let r=ee("h3","",e.name),o=ee("button","x","\u2715",()=>{this.dest=this.route=null,this.sheet()});if(o.setAttribute("aria-label","Clear this place"),n.push(o,r),this.busy)n.push(ee("p","","Finding the way\u2026"));else if(!i)n.push(ee("p","","There is no way to ski there from here. Try another spot."));else{n.push(ee("p","eta",`${tM(i.seconds)} \xB7 ${gs(i.metres)}`)),i.left>30&&n.push(ee("p","warn",`The last ${gs(i.left)} are uphill: you will have to walk.`));let a=ee("div","row"),l=ee("button","gogo","Start",()=>this.begin()),c=ee("button","tog","Easier runs",()=>{this.easy=!this.easy,this.go(e)});if(c.setAttribute("aria-pressed",this.easy),a.append(l,c),n.push(a),i.legs.length){let h=ee("button","more",this.steps?"Hide the steps":`Show all ${i.legs.length} step${i.legs.length>1?"s":""}`,()=>{this.steps=!this.steps,this.sheet()});if(i.legs.length===1&&!this.steps&&(h.textContent="Show the step"),n.push(h),this.steps){let u=ee("ol");i.legs.forEach((p,d)=>{let f=ee("li",p.kind+" "+(p.kind==="ski"&&p.d||""));f.append(ee("b","",ar(p,d===0)),ee("span","",gs(p.m))),u.append(f)}),n.push(u)}}}}else{let r=ee("div","chips");for(let o of this.places().slice(0,this.g.lodges.list.length+this.g.world.parks.length))r.append(ee("button","",o.name,()=>this.go(o)));n.push(ee("h3","","Where to?"),ee("p","","Tap any spot on the map, or pick a place."),r)}t.replaceChildren(...n)}begin(){this.guide=new Ca(this.route,this.g.world),this.gd=this.dest,this.again=0,this.nT0=0,this.shut(),this.g.nav.hidden=!1,document.body.classList.add("nav")}end(t){this.guide=null,this.g.nav.hidden=!0,document.body.classList.remove("nav"),this.arr.visible=!1,t||(this.dest=this.route=null,this.app==="maps"&&this.sheet())}guiding(t){let e=this.guide,i=this.g,n=i.s;if(!e)return;let r=i.riding();e.step(n.x,n.z,t,r&&r.L),this.again+=t;let o=this.gd.pal!==void 0&&i.party.pals.get(this.gd.pal);if(this.gd.pal!==void 0&&!o)return i.toast("Directions ended","Your friend left the party"),this.end();if(o&&o.here&&(this.gd.x=o.track.s.x,this.gd.z=o.track.s.z,Math.hypot(n.x-this.gd.x,n.z-this.gd.z)<25&&!r&&(e.done=!0)),e.done)return i.toast("You made it",this.gd.name),i.sound.hit(.12,1200),this.end();let a=o&&Math.hypot(e.r.goal[0]-this.gd.x,e.r.goal[1]-this.gd.z)>50;if(!n.air&&(e.lost>4&&this.again>4||a&&this.again>8)){this.again=0;let f=this.find(this.gd);f?(this.guide=new Ca(f,i.world),this.route=f,e.lost>4&&i.toast("New way","You left the route")):e.lost=0;return}let l=!!r,c=e.ahead(26+n.speed*1.2),h=e.r.legs,u=h[e.leg],p=h[e.leg+1];if(!u)return;let d=eM(Math.atan2(c[0]-n.x,-(c[1]-n.z))-n.yaw);if(this.nA.firstChild.style.transform=`rotate(${l?0:d}rad)`,(this.nT0-=t)<0){this.nT0=.12;let f,x;l?(f=p?"Next: "+ar(p,!1):"Almost there",x="when you get off"):u.kind==="lift"?(f=ar(u),x=i.touch?"Tap the ride button":"Press E at the lift"):p&&e.left<170?(f=ar(p,!1),x="in "+gs(e.left)):(f=ar(u,!0),x=`for ${gs(e.left)}${p?", then "+ar(p,!1).replace(/^./,m=>m.toLowerCase()).replace(/^turn (left|right) onto .*/,"turn $1"):""}`),this.n1.textContent!==f&&(this.n1.textContent=f),this.n2.textContent!==x&&(this.n2.textContent=x)}this.chevrons(e,l||u.kind==="lift"||i.inside()||this.t>.5)}arrows(){let t=this.g,e=new Vi;[[0,1],[.95,0],[.95,-.62],[0,.38],[-.95,-.62],[-.95,0]].forEach((n,r)=>e[r?"lineTo":"moveTo"](...n));let i=new _n(e);i.rotateX(-Math.PI/2),this.arr=new yn(i,new de({glslVersion:Me,transparent:!0,depthWrite:!1,side:pe,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uTime:t.shared.uTime},vertexShader:"out float vI; void main(){ vI = float(gl_InstanceID); gl_Position = projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; uniform float uTime; in float vI; out vec4 o; void main(){ float p = fract(uTime*.9 - vI/7.); o = vec4(mix(vec3(.06,.40,1.),vec3(.45,.72,1.),smoothstep(.75,1.,p)), .82*(1.-vI/9.)); }"}),8),this.arr.frustumCulled=!1,this.arr.visible=!1,this.arr.layers.set(0),t.scene.add(this.arr)}chevrons(t,e){if(this.arr.visible=!e,e)return;let i=this.g.world,n=new Kt,r=xs(),o=xs(),a=xs(),l=0,c=7;for(let h=0;h<8;h++){let u=t.ahead(9+h*c),p=t.ahead(11+h*c),d=p[0]-u[0],f=p[1]-u[1],x=Math.hypot(d,f);if(x<.3)break;o.set(...i.normal(u[0],u[1],1.2,[0,1,0])),a.set(-d/x,0,-f/x),a.addScaledVector(o,-a.dot(o)).normalize(),r.crossVectors(o,a),n.makeBasis(r,o,a),n.setPosition(u[0]+o.x*.12,i.y(u[0],u[1])+.14,u[1]+o.z*.12),this.arr.setMatrixAt(l++,n)}this.arr.count=l,this.arr.instanceMatrix.needsUpdate=!0}findApp(){let t=ee("div","pg"),e=document.createElement("canvas"),i=this.g;return this.m2=new Ra(e,i.world,{lifts:i.lifts.lifts,marks:n=>this.marks(n),tap:(n,r,o,a)=>{for(let l of this.marks(0))if(l.kind==="friend"){let[c,h]=this.m2.px(l.x,l.z);Math.hypot(lr(c,20,this.m2.W-20)-o,lr(h,20,this.m2.Hh-20)-a)<22&&this.m2.look(l.x,l.z,1.6)}}}),this.fl=ee("div","sheet"),t.append(e,this.tools(()=>this.m2),this.fl),t}around(){let t=this.g.s,e=[...this.g.party.pals.values()].filter(i=>i.here).map(i=>[i.track.s.x,i.track.s.z]);e.length?this.fitTo(this.m2,this.fl,e,1.2):this.m2.look(t.x,t.z)}friends(){let t=this.g,e=[...t.party.pals.values()],i=t.party.on+e.map(n=>n.id).join();if(this.rows!==i){this.rows=i;let n=[];e.length?(n.push(ee("h3","",e.length===1?"1 friend on the mountain":e.length+" friends on the mountain")),e.forEach((r,o)=>{let a=ee("div","pal"),l=ee("button","who"),c=ee("i");c.style.background=_h[o%_h.length];let h=ee("span");h.append(ee("b","",r.name),r.sub=ee("small")),l.append(c,h),l.onclick=()=>{r.here&&this.m2.look(r.track.s.x,r.track.s.z,1.6)},a.append(l,ee("button","dir","Directions",()=>{r.here&&(this.close(!0),this.open("maps"),this.toFriend(r))}),ee("button","dir","Go there",()=>{r.here&&(this.drop(),t.goTo(r))})),n.push(a)})):n.push(ee("h3","","No friends here yet"),ee("p","",t.party.on?"Tell them your party code. They show up on this map when they join.":"Start a party, or join one, and your friends show up on this map."),ee("button","gogo",t.party.on?"Show the code":"Open Party",()=>{this.close(!0),this.open("party")})),this.fl.replaceChildren(...n)}for(let n of e)if(n.sub){let r=n.here?n.track.away?"Away":`${n.track.ride?"On "+(n.L?n.L.name:"a lift"):n.track.s.onFoot?"On foot":(t.world.nearestRun(n.track.s.x,n.track.s.z)||{}).name||"Off the trails"} \xB7 ${gs(n.d||0)}`:"Getting ready";n.sub.textContent!==r&&(n.sub.textContent=r)}}floorsApp(){let t=ee("div","pg"),e=this.fc=document.createElement("canvas");return e.style.width=e.style.height="100%",t.append(e),t.addEventListener("pointerdown",i=>{i.preventDefault(),this.tapFloor()}),t}tapFloor(){this.game.state==="over"&&performance.now()-this.fell<450||(this.g.sound.start?.(),this.game.tap())}live(t){if(this.root.hidden)return;this.tell();let e=performance.now()/1e3,i=this.app;if(i==="maps"||i==="find"){let n=i==="maps"?this.m1:this.m2;(!this.g.soft||(this.skip=!this.skip))&&n.draw(this.g.soft?t*2:t,e),i==="find"&&(this.fT=(this.fT||0)-t)<0&&(this.fT=.4,this.friends())}if(i==="floors"){let n=this.game,r=this.g.sound;if(this.t===1){let o=n.step(Math.min(t,.04));o==="perfect"?r.hit(.12,700+Math.min(n.row,12)*130):o==="floor"?r.hit(.14,260):o==="over"&&(r.hit(.3,110),this.fell=performance.now(),n.record&&this.g.record(n.best))}zm(this.fc.getContext("2d"),this.fc.width,this.fc.height,n)}}};function iM([[s,t],[e,i],[n,r],[o,a]],l,c){let h=e-n,u=o-n,p=s-e+n-o,d=i-r,f=a-r,x=t-i+r-a,m=h*f-u*d,g=(p*f-u*x)/m,v=(h*x-p*d)/m,_=b=>+b.toPrecision(9);return`matrix3d(${[(e-s+g*e)/l,(i-t+g*i)/l,0,g/l,(o-s+v*o)/c,(a-t+v*a)/c,0,v/c,0,0,1,0,s,t,0,1].map(_).join()})`}var nM={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function Om(s){let t={zones:[],signs:[]};for(let e of s.info.runs){let i=nM[e.name];if(!i)continue;let n=e.line;if(n.length<2)continue;s.base(...n[0])<s.base(...n.at(-1))&&(n=[...n].reverse());let r=Ji(n),o=i[0]*r,a=i[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:n,a:o,b:a});let l=(u,p,d)=>{let f=Be(n,u),x=Be(n,Math.min(r,u+8)),m=Math.hypot(x[0]-f[0],x[1]-f[1])||1,g=(x[0]-f[0])/m,v=(x[1]-f[1])/m;for(let _ of[d,d+2.5,d-2.5,d+5]){let b=f[0]-v*_*p,M=f[1]+g*_*p,S=!1;if(s.eachTree(b,M,3,y=>{Math.hypot(s.tx[y]-b,s.tz[y]-M)<2.4&&(S=!0)}),(s.info.lifts.some(y=>[y.line[0],y.line.at(-1)].some(w=>Math.hypot(w[0]-b,w[1]-M)<14))||Math.hypot(...s.slope(b,M,3))>.7||t.signs.some(y=>Math.hypot(y.x-b,y.z-M)<14)||s.nearestLodge&&s.nearestLodge(b,M))&&(S=!0),!S){t.signs.push({x:b,z:M,dx:g,dz:v});return}}},c=Math.min(o+14,a-10);l(c,-1,4.6),l(c+9,1,4.6);let h=-1;for(let u=c+150;u<a-40;u+=150)l(u,h=-h,6.5)}return t.in=(e,i)=>{for(let n of t.zones)for(let r=n.a;r<=n.b;r+=10){let o=Be(n.l,r);if(Math.hypot(o[0]-e,o[1]-i)<16)return n}return null},t.near=(e,i)=>{for(let n of t.signs)if((n.x-e)**2+(n.z-i)**2<4.4)return!0;return!1},t.hit=(e,i,n,r)=>t.signs.find(o=>{let a=(h,u)=>(h-o.x)*o.dx+(u-o.z)*o.dz,l=a(e,i),c=a(n,r);return l*c<=0&&l!==c&&Math.abs(-(n-o.x)*o.dz+(r-o.z)*o.dx)<bh/2})||null,t}var bh=2.7;function Bm(s,t,e){let i=new $e,n=[],r=[];for(let a of s.slow.signs){let l=s.y(a.x,a.z),c=Math.atan2(-a.dx,-a.dz);for(let h of[-1,1]){let u=a.x-a.dz*h*bh/2,p=a.z+a.dx*h*bh/2,d=s.y(u,p);n.push([we(.022,.028,2.7,7),"#c9a767",_t(u,d+.85,p)],[we(.045,.045,.3,8),"#e4561b",_t(u,l+2.18,p)])}for(let h of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(c+h)*.03,l+1.42,a.z+Math.cos(c+h)*.03,c+h,bh])}if(!n.length)return i;let o=new le(Ve(n),Ui(t,e));return o.frustumCulled=!1,i.add(o,er(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),i.solid=[o],i}var St=s=>document.getElementById(s),Pa=3.28084,Vm=2.23694,ho=(s,t,e)=>Math.min(e,Math.max(t,s)),ks=new URLSearchParams(location.search),kn=matchMedia("(pointer: coarse)").matches,sM=ks.get("q")==="low",vs=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,gn={points:0,speed:0,air:0,runs:0},zn=oo(null),La=()=>{},If=()=>{vs&&Promise.resolve(vs.save({best:gn,look:zn})).catch(()=>{})};vs&&vs.load().then(s=>{s&&s.best&&(gn={...gn,...s.best}),s&&s.look&&(Object.assign(zn,oo(s.look)),La())}).catch(()=>{});St("blurb").textContent=Si.blurb;St("area").textContent=Si.name;St("mtns").replaceChildren(...Object.entries(Gr).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===ds),e.onclick=()=>{if(s===ds)return;let i=new URL(location.href);i.searchParams.set("m",s),location.replace(i)},e}));async function rM(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=ks.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),i=!kn&&!sM&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Tm(e);let n=new Vc({canvas:St("view"),antialias:!e,powerPreference:"high-performance"});if(n.autoClear=!1,n.outputColorSpace=Xs,!n.extensions.get("EXT_color_buffer_float")&&!n.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await Gp(D=>{St("bar").style.width=D*85+"%"});await new Promise(D=>setTimeout(D,30));let o=new Oi(62,1,.12,26e3),a=new ws,l=new ws,c=i?2048:1024,h=42,u=new Ei(c,c,{depthTexture:new In(c,c,hn),colorBuffer:!0}),p=new Is(-h,h,h,-h,1,260),d=new Kt;p.layers.set(1),u.depthTexture.minFilter=u.depthTexture.magFilter=Ye;let f=new H(...r.info.sun).normalize(),x={uSun:{value:f},uEye:{value:new H},uTime:{value:0},tShadow:{value:u.depthTexture},uShadowM:{value:d},uShadowOn:{value:1},uWx:{value:new Ze}},m=new $c(n,r,x,i,e),g=m.uniforms.tLight;St("bar").style.width="92%",await new Promise(D=>setTimeout(D,30));let v=new Zc(r,x,g,i),_=new Xc(r,x,g),b=new Fn(x,g,{look:zn,low:e}),M=jp(r,x,g),S=new ch(r,x,g),y=new hh(r,S),w=new Fn(x,g,{look:zn,low:!0}),A=new ah(r,x,g,l,e?3:i?28:13),E=new uh(x),P=new fh(x,g),N=new dh,R=new Aa(ks.get("weather")||"Sunny"),F=new mh(x,e?700:i?9e3:3500),O=!1;r.ropes=lm(r),r.slow=Om(r),r.liftHit=(D,B)=>_.hit(D,B),_.riders=A.riders,A.first=!0;let U=cm(r,x,g),k=Bm(r,x,g);w.planted(),La=()=>{b.look(zn),w.look(zn),w.planted()},e&&(x.uShadowOn.value=0,v.near=v.u.uNear.value=14,v.reach=520),a.add(U,k,A.group,rm(x),m.far,m.mesh,P.mesh,Yp(r,x,g,Ta),M,S.group,w.root,_.group,v.group,b.root,E.mesh,F.mesh),l.add(v.caster,b.shadow),v.caster.layers.set(1),S.casters.forEach(D=>D.layers.enable(1)),w.root.visible=!1;for(let D of[..._.solid,...U.solid,...A.solid,...k.solid||[],...M.solid||[]])D.layers.enable(1);a.traverse(D=>D.layers.enable(0)),A.shades.forEach(D=>D.layers.set(1));let q=new de({glslVersion:Me,side:pe,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new Kr(r),L={},W=new Set,$={x:0,on:!1},et={},V="menu",K=0,st=null,J=null,ht=!1,mt=0,Et=new H,wt=new H(0,0,-1),bt=!0,Ht=0,at=null,xt=!1;T.easy=!0;let gt=()=>{L.x=T.x,L.y=T.y,L.z=T.z,L.yaw=T.yaw};function nt(D,B,Z,rt){T.reset(D,B,Z),gt(),bt=!0,st=null,b.gear(!0),T.onFoot&&X(),P.lift(),J={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:rt},V="ski",Ut(!1),St("card").hidden=!0}function ct(D){let B=D.line;r.base(...B[0])<r.base(...B.at(-1))&&(B=[...B].reverse());let Z=B[0],rt=B[1];for(let vt of B)if(Math.hypot(vt[0]-Z[0],vt[1]-Z[1])>14){rt=vt;break}nt(Z[0],Z[1],Math.atan2(rt[0]-Z[0],-(rt[1]-Z[1])),D.name)}function Vt(D){nt(D.start[0],D.start[1],Math.atan2(D.dir[0],-D.dir[1]),D.name)}function Rt(D){let B=D.door.e,Z=D.rampEnd+3.5;nt(D.door.x+B.ox*Z,D.door.z+B.oz*Z,Math.atan2(-B.ox,B.oz),null),J=null,xe()}function Xt(D){let B=D.line.at(-1),Z=null;for(let rt of r.info.runs)if(rt.d==="easy"||rt.d==="intermediate"){let vt=Ji(rt.line);for(let Ft=0;Ft<vt;Ft+=5){let kt=Be(rt.line,Ft),ie=Math.hypot(kt[0]-B[0],kt[1]-B[1]);if(ie>260||Z&&ie>Z.d||ie<14)continue;let Ee=r.slope(kt[0],kt[1],9),_e=Math.hypot(...Ee);_e>.17&&_e<.5&&(Z={d:ie,c:kt,g:Ee})}}Z||(Z={c:[B[0]+D.dx*9-D.dz*6,B[1]+D.dz*9+D.dx*6]},Z.g=r.slope(Z.c[0],Z.c[1],14)),nt(Z.c[0],Z.c[1],Math.atan2(-Z.g[0],Z.g[1]),null)}let oe=0;function xe(){if(T.air||T.rail||T.down>0||T.speed>2.5)return;T.onFoot=!0,y.start(T),b.gear(!1);let D=Math.cos(T.yaw),B=Math.sin(T.yaw);w.root.visible=!0,w.root.position.set(T.x+D*.9,T.y,T.z+B*.9),w.root.rotation.y=-T.yaw,P.lift(),bt=!0}function X(){T.onFoot=!1,T.walkAmt=0,b.gear(!0),w.root.visible=!1,bt=!0}function Ke(){if(V!=="ski"||st)return;if(!T.onFoot)return xe();let D=S.near(T.x,T.z,1);if(D&&(D.in(T.x,T.z)||D.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return Yt("Skis go on outside","Walk back out to the snow");let B=T.yaw,Z=T.x,rt=T.z;X(),T.reset(Z,rt,B),gt()}let ye=()=>{if(!T.onFoot)return null;let D=S.near(T.x,T.z,1);return D&&D.in(T.x,T.z)&&Math.hypot(D.bar[0]-T.x,D.bar[1]-T.z)<3.8?D:null},Ue=()=>{if(qe.on)return{steer:0,tuck:!1,brake:!T.air&&!T.onFoot,jump:!1,grab:!1,walk:0,flip:0};let D=(...Ft)=>Ft.some(kt=>W.has(kt))?1:0,B=D("ArrowLeft","KeyA"),Z=D("ArrowRight","KeyD"),rt=D("ArrowUp","KeyW")||et.tuck,vt=D("ArrowDown","KeyS")||et.brake;return{steer:ho(Z-B+$.x,-1,1),tuck:!!rt,brake:!!vt&&!T.air,jump:!!(D("Space")||et.jump),grab:!!(D("ShiftLeft","ShiftRight","KeyG")||et.grab),walk:(rt?1:0)-(vt?.7:0),flip:T.air?(rt?1:0)-(vt?1:0):0}},It={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},Ge=0,jt=!1,Yt=(D,B="",Z)=>{St("toast").innerHTML="";let rt=document.createElement("b"),vt=document.createElement("span");rt.textContent=D,vt.textContent=B,St("toast").append(rt,vt),St("toast").className=Z?"on bad":"on",Ge=D.trim()?2.4:.01};function z(){for(let D of T.events){if(D.type==="crash"){Yt(D.why,"",!0),N.hit(.6,90),Ht=.18,J&&J.crashes++,vi.note("crash");for(let B=0;B<40;B++)C(2,.11)}if(D.type==="duck"){let B=r.ropes.inside(T.x,T.z);Yt(B?"Under the rope":"Outside the ski area",B?"":"No ski patrol out here. In real life, use a gate")}if(D.type==="pop"&&N.hit(.15,300),D.type==="rail"&&N.hit(.3,1500),D.type==="grind"&&D.dist>1.5){let B=Math.round((40+D.dist*14+(D.across&&D.kind==="box"?60:0)+(D.whole?60:0)+{box:0,rail:40,rainbow:80,kink:110}[D.kind])/10)*10,Z=ju[D.kind].name+(D.across?" slide":"");J&&!J.done&&(J.points+=B,B>J.trick&&(J.trick=B,J.bestTrick=Z)),Yt(Z,`${D.dist*Pa|0} ft${D.whole?" \xB7 the whole thing":""} \xB7 +${B}`)}if(D.type==="land"){N.hit(Math.min(.8,.1+D.hit*.07)),Ht=Math.min(.3,D.hit*.03);for(let vt=0;vt<Math.min(60,D.hit*8);vt++)C(1.4+D.hit*.2,.1);let B=[];D.switch&&B.push("switch"),D.spin>=180&&B.push(D.spin),D.flips&&B.push((D.flips>1?"double ":"")+(D.back?"backflip":"front flip")),D.grab>.25&&B.push("grab");let Z=Math.round((D.air*100+D.spin*.9+D.flips*450+(D.grab>.25?80+D.grab*90:0))*(D.clean?1.25:1)*(D.switch?1.1:1)*(jt?1.1:1)/10)*10,rt=B.join(" ").replace(/^./,vt=>vt.toUpperCase());J&&!J.done&&(J.points+=Z,J.air=Math.max(J.air,D.air),Z>J.trick&&(J.trick=Z,J.bestTrick=rt||"Straight air")),Z>=220&&vi.note("air"),(D.air>.55||B.length)&&Yt(rt||(D.dist*Pa|0)+" ft air",`${D.air.toFixed(1)} s \xB7 ${D.dist*Pa|0} ft \xB7 +${Z}`)}}T.events.length=0}let C=(D,B)=>E.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*D*2,T.vy*.3+Math.random()*D*1.3,T.vz*.35+(Math.random()-.5)*D*2,B);function j(){J.done=!0,jt=!1;let D=J.y0-T.y,B=J.top*Vm;gn={...gn,points:Math.max(gn.points,J.points),speed:Math.max(gn.speed,B),air:Math.max(gn.air,J.air),runs:gn.runs+1},If(),vs&&J.points>0&&Promise.resolve(vs.submitScore(J.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let Z=[["Vertical",(D*Pa|0).toLocaleString()+" ft"],["Top speed",B.toFixed(0)+" mph"],["Longest air",J.air.toFixed(1)+" s"],["Best trick",J.bestTrick||"None yet"],["Falls",J.crashes],["Points",J.points.toLocaleString()],["Your best",gn.points.toLocaleString()]];St("rows").replaceChildren(...Z.map(([rt,vt])=>{let Ft=document.createElement("div"),kt=document.createElement("span"),ie=document.createElement("b");return kt.textContent=rt,ie.textContent=vt,Ft.append(kt,ie),Ft})),St("card").hidden=!1,setTimeout(()=>{St("card").hidden=!0},9e3)}let Mt=0;function pt(D){if(Ge>0&&(Ge-=D)<=0&&(St("toast").className=""),(Mt-=D)>0)return;Mt=.1,St("mph").textContent=Math.round(T.speed*Vm),St("alt").textContent=Math.round(T.y*Pa).toLocaleString()+" ft",St("pts").textContent=J?J.points.toLocaleString():0;let B=r.nearestRun(T.x,T.z),Z=B?It[B.d]||It.intermediate:null;St("run").hidden=!B,B&&(St("rn").textContent=B.name||"Unnamed run",St("ri").textContent=Z[0],St("ri").style.color=Z[1]);let rt=St("feet");rt.hidden=!!st||!T.onFoot&&T.speed>2.5||T.air||!!T.rail,St("mine2").hidden=rt.hidden,St("pb").textContent=(kn?"":"P  ")+"Phone"+(li.on?" \xB7 "+(li.pals.size+1):""),St("pb").classList.toggle("on",li.on),rt.textContent=(kn?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),St("b-tuck").textContent=T.onFoot?"Walk":"Tuck",St("b-brake").textContent=T.onFoot?"Back":"Stop",St("b-jump").hidden=!!T.onFoot,St("b-grab").textContent=T.onFoot?"Run":"Grab";let vt=S.near(T.x,T.z,14);vt&&(St("run").hidden=!1,St("rn").textContent=vt.name,St("ri").textContent="");let Ft=!st&&!T.onFoot&&V==="ski"&&T.speed<9&&_.near(T.x,T.z,32);St("lift").hidden=!Ft&&!st,Ft?St("lift").textContent=(kn?"Tap to ride ":"E  Ride ")+Ft.name:st&&(St("lift").textContent=(kn?"Tap: skip to the top":"E  Skip to the top")+" of "+st.L.name),ye()&&!jt&&(St("lift").hidden=!1,St("lift").textContent=(kn?"Tap for":"E  Order")+" hot chocolate")}function At(D,B,Z=li.seatBy(D)){let rt=Z?Z.i:_.pickChair(D,B);D.rate=1,b.gear(D.kind!=="gondola");let vt=Z?Z.k:D.seats/2|0;return Z&&Z.s!==void 0&&_.bring(D,Z.i,Z.s),{L:D,i:rt,k:vt,s:_.chairU(D,rt)}}function Nt(){if(ye()){jt||(jt=!0,Yt("Hot chocolate","Warm hands: 10% more points until you finish a run"),N.hit(.06,500));return}if(T.onFoot)return;if(st)return st.L.rate=1,Xt(st.L);if(V!=="ski")return;let D=_.near(T.x,T.z,32);D&&T.speed<9&&(st=At(D,3),T.vx=T.vy=T.vz=0,T.air=!1,T.rail=null,T.down=0,P.lift())}let ot=Si.box,ut=900,Tt=ut*(ot[3]-ot[1])/(ot[2]-ot[0])|0,Lt=D=>(ot[2]-D)/(ot[2]-ot[0])*ut,G=D=>(ot[3]-D)/(ot[3]-ot[1])*Tt;function ft(){let D=St("mapc"),B=D.getContext("2d");if(!at){D.width=ut,D.height=Tt;let Z=B.createImageData(ut,Tt),rt=Z.data;for(let ce=0;ce<Tt;ce++)for(let Le=0;Le<ut;Le++){let He=ot[2]-Le/ut*(ot[2]-ot[0]),yi=ot[3]-ce/Tt*(ot[3]-ot[1]),Ii=((yi>>1)*Re+(He>>1))*4,Ai=r.light,[zi,Pf]=r.slope(He,yi,4),Gm=ho((-zi*f.x+f.y-Pf*f.z)/Math.hypot(zi,1,Pf),0,1),Lf=Ai[Ii+1]/255,Sh=118+92*Gm+45*(Ai[Ii+2]/255-.5),ka=(ce*ut+Le)*4,wh=Ai[Ii+2]<165?.62:1,Th=r.mask[Ii]/255;rt[ka]=Sh*(.8+.14*Lf)*wh*(1-.4*Th),rt[ka+1]=Sh*(.88+.1*Lf)*(wh<1?.76:1)*(1-.42*Th),rt[ka+2]=Sh*1.05*(wh<1?.7:1)*(1-.45*Th),rt[ka+3]=255}B.putImageData(Z,0,0);let vt=ce=>{B.beginPath(),ce.forEach((Le,He)=>B[He?"lineTo":"moveTo"](Lt(Le[0]),G(Le[1]))),B.stroke()};B.lineJoin=B.lineCap="round";let Ft={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};B.strokeStyle="rgba(255,214,40,.75)",B.lineWidth=17;for(let ce of r.slow.zones)vt(Array.from({length:24},(Le,He)=>Be(ce.l,ce.a+(ce.b-ce.a)*He/23)));for(let ce of r.info.runs)B.strokeStyle="rgba(255,255,255,.75)",B.lineWidth=4.5,vt(ce.line),B.strokeStyle=Ft[ce.d],B.lineWidth=2.4,vt(ce.line);for(let ce of _.lifts)B.strokeStyle="#fff",B.lineWidth=7,vt(ce.line),B.strokeStyle="#e0471c",B.lineWidth=3.5,vt(ce.line);let kt=Math.max(1,Tt/1080),ie=[],Ee=(ce,Le,He,yi,Ii)=>{for(ce=ho(ce,3,ut-He-3);ie.some(Ai=>ce<Ai[0]+Ai[2]+5&&ce+He+5>Ai[0]&&Le<Ai[1]+Ai[3]+1&&Le+yi+1>Ai[1]);)Le+=Ii;return ie.push([ce,Le,He,yi]),[ce,Le]},_e=(ce,Le)=>{B.font=`${ce} ${Math.round(Le*kt)}px system-ui`};_e(600,14);let Sn=S.list.map(ce=>{let Le=Lt(ce.c[0]),He=G(ce.c[1]),yi=B.measureText(ce.name).width+10*kt;return ie.push([Le-11*kt,He-11*kt,22*kt,20*kt]),[ce,Le,He,yi,...Ee(Le+14*kt+yi>ut?Le-14*kt-yi:Le+14*kt,He-10*kt,yi,20*kt,4)]});for(let ce of _.lifts){_e(600,15);let Le=ce.line.at(-1),He=B.measureText(ce.name).width+12*kt,[yi,Ii]=Ee(Lt(Le[0])-He/2,G(Le[1])-34*kt,He,21*kt,-4);B.fillStyle="#e0471c",B.fillRect(yi,Ii,He,21*kt),B.fillStyle="#fff",B.fillText(ce.name,yi+6*kt,Ii+16*kt)}for(let[ce,Le,He,yi,Ii,Ai]of Sn){_e(600,14);let zi=kt;B.fillStyle="#5b3418",B.beginPath(),B.moveTo(Le-11*zi,He),B.lineTo(Le,He-11*zi),B.lineTo(Le+11*zi,He),B.lineTo(Le+8*zi,He),B.lineTo(Le+8*zi,He+9*zi),B.lineTo(Le-8*zi,He+9*zi),B.lineTo(Le-8*zi,He),B.fill(),B.fillRect(Ii,Ai,yi,20*zi),B.fillStyle="#fff",B.fillText(ce.name,Ii+5*zi,Ai+15*zi)}for(let ce of r.parks)B.strokeStyle="#fff",B.lineWidth=15,vt(ce.line),B.strokeStyle="#f08a00",B.lineWidth=11,vt(ce.line);for(let ce of r.parks){_e(700,15);let Le=ce.line[ce.line.length>>1],He="\u25B2 "+ce.name,yi=B.measureText(He).width+14*kt,[Ii,Ai]=Ee(Lt(Le[0])+14,G(Le[1])-12*kt,yi,24*kt,4);ce.tag=[Ii,Ai,yi,24*kt],B.fillStyle="#f08a00",B.fillRect(Ii,Ai,yi,24*kt),B.fillStyle="#14181d",B.fillText(He,Ii+7*kt,Ai+17*kt)}at=B.getImageData(0,0,ut,Tt)}B.putImageData(at,0,0),dt&&!dt.lodge&&(B.strokeStyle="#ffcf33",B.lineWidth=7,B.beginPath(),(dt.run||dt.lift||dt.park).line.forEach((Z,rt)=>B[rt?"lineTo":"moveTo"](Lt(Z[0]),G(Z[1]))),B.stroke());for(let Z of li.pals.values())if(Z.here){let rt=Lt(Z.track.s.x),vt=G(Z.track.s.z);B.font="700 16px system-ui",B.fillStyle="#2fd07a",B.strokeStyle="#111",B.lineWidth=3,B.beginPath(),B.arc(rt,vt,8,0,7),B.fill(),B.stroke(),B.strokeStyle="rgba(9,24,48,.85)",B.lineWidth=5,B.strokeText(Z.name,rt+13,vt+5),B.fillStyle="#fff",B.fillText(Z.name,rt+13,vt+5)}V==="ski"&&(B.fillStyle="#ffcf33",B.strokeStyle="#111",B.lineWidth=3,B.beginPath(),B.arc(Lt(T.x),G(T.z),8,0,7),B.fill(),B.stroke())}let dt=null,Ct=D=>{let B=St("mapc").getBoundingClientRect(),Z=ot[2]-(D.clientX-B.left)/B.width*(ot[2]-ot[0]),rt=ot[3]-(D.clientY-B.top)/B.height*(ot[3]-ot[1]);{let Ft=Lt(Z),kt=G(rt),ie=r.parks.find(({tag:[Ee,_e,Sn,ce]})=>Ft>Ee-2&&Ft<Ee+Sn+2&&kt>_e-2&&kt<_e+ce+2)||r.parks.find(Ee=>Ee.line.some(_e=>Math.hypot(_e[0]-Z,_e[1]-rt)<14));if(ie)return{park:ie}}for(let Ft of S.list)if(Math.hypot(Ft.c[0]-Z,Ft.c[1]-rt)<42)return{lodge:Ft};for(let Ft of _.lifts)if(Math.hypot(Ft.line.at(-1)[0]-Z,Ft.line.at(-1)[1]+45-rt)<80)return{lift:Ft};let vt=r.nearestRun(Z,rt,45);return vt?{run:vt}:null},Bt=()=>{St("pick").textContent=dt?dt.lodge?dt.lodge.name+": start at the front door":dt.park?`\u25B2  ${dt.park.name} terrain park: ${dt.park.lines.map(D=>D.size).join(", ")} jumps${dt.park.rails?.all.length?", rails and boxes":""}`:dt.lift?"Top of "+dt.lift.name:`${(It[dt.run.d]||[""])[0]}  ${dt.run.name||"Unnamed run"}${dt.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};St("mapc").addEventListener("pointermove",D=>{dt=Ct(D),Bt(),ft()}),St("mapc").addEventListener("click",D=>{dt=Ct(D),dt&&(N.start(),dt.park?Vt(dt.park):dt.lodge?Rt(dt.lodge):dt.lift?Xt(dt.lift):ct(dt.run))});function Ut(D){D&&qe.on||(St("map").hidden=!D,ht=D&&V==="ski",D&&(dt=null,Bt(),ft()))}let ae=D=>{if(D==="KeyP"&&V==="ski")go();else if(D==="KeyM")Ut(St("map").hidden);else if(D==="Escape")vi.close(),li.toggle(!1),Ut(!1);else if(D==="KeyC")K=(K+1)%3,bt=!0;else if(D==="KeyE")Nt();else if(D==="KeyF")Ke();else if(D==="KeyB")lt();else if(D==="KeyT"&&V==="ski"&&!ht)vi.key();else if(/^(Digit|Numpad)[1-9]$/.test(D))vi.open||St("party").hidden?vi.choose(+D.slice(-1)-1):li.say(+D.slice(-1)-1);else if(D==="KeyN")xt=!xt,N.mute(xt);else if(D==="KeyR"&&V==="ski"&&!st&&!T.onFoot){let B=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-B[0],B[1])),gt(),P.lift()}};addEventListener("keydown",D=>{if(D.target instanceof HTMLInputElement){D.code==="Escape"&&(D.target.blur(),qe.on||li.toggle(!1));return}if(qe.on&&V==="ski"){!["Tab","Enter"].includes(D.code)&&!(D.code==="Space"&&qe.app!=="floors")&&!D.ctrlKey&&!D.metaKey&&D.preventDefault(),N.start(),(!D.repeat||/Arrow/.test(D.code)&&qe.app!=="floors")&&qe.key(D.code);return}if(V==="menu"&&!St("party").hidden){D.code==="Escape"&&li.toggle(!1);return}if(V!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(D.code)&&D.preventDefault(),D.repeat||V==="dress"){D.code==="Escape"&&di(!1);return}if(N.start(),W.add(D.code),V==="menu"&&(D.code==="Enter"||D.code==="Space"))return me();ae(D.code)}),addEventListener("keyup",D=>W.delete(D.code));let yt=null;St("view").addEventListener("pointerdown",D=>{yt=[D.clientX,D.clientY],St("view").setPointerCapture(D.pointerId)}),St("view").addEventListener("pointermove",D=>{if(yt&&V==="dress"){fi+=(D.clientX-yt[0])*.009,yt=[D.clientX,D.clientY];return}!yt||!T.onFoot||(y.yaw-=(D.clientX-yt[0])*.005,y.pitch=ho(y.pitch+(D.clientY-yt[1])*.004,-1.1,1.1),yt=[D.clientX,D.clientY])}),addEventListener("pointerup",()=>{yt=null}),addEventListener("blur",()=>{W.clear();for(let D in et)et[D]=0;$.x=0});let me=()=>{N.start(),St("menu").hidden=!0,Xt(_.lifts.find(D=>D.name.startsWith(Si.start))),St("hud").hidden=!1};St("park").onclick=()=>{N.start(),St("menu").hidden=!0,St("hud").hidden=!1,Vt(r.parks[0])},St("go").onclick=me,St("pickrun").onclick=()=>{N.start(),St("menu").hidden=!0,St("hud").hidden=!1,Ut(!0)},St("lift").onclick=Nt,St("feet").onclick=Ke,St("mb").onclick=()=>Ut(St("map").hidden),St("vb").onclick=()=>ae("KeyC"),St("wx").onclick=()=>lt(),St("mapx").onclick=()=>{V==="menu"?me():Ut(!1)},document.body.classList.toggle("touch",kn),St("pad").addEventListener("pointerdown",D=>{St("pad").setPointerCapture(D.pointerId),$.on=!0,Qt(D)});let Qt=D=>{if(!$.on)return;let B=St("pad").getBoundingClientRect(),Z=(D.clientX-B.left-B.width/2)/(B.width*.4);$.x=Math.abs(Z)<.12?0:ho(Z,-1,1),St("nub").style.transform=`translate(${$.x*B.width*.32}px,0)`};St("pad").addEventListener("pointermove",Qt);for(let D of["pointerup","pointercancel"])St("pad").addEventListener(D,()=>{$.on=!1,$.x=0,St("nub").style.transform=""});for(let D of["tuck","brake","jump","grab"]){let B=St("b-"+D);B.addEventListener("pointerdown",Z=>{Z.preventDefault(),B.setPointerCapture(Z.pointerId),et[D]=1,N.start()});for(let Z of["pointerup","pointercancel"])B.addEventListener(Z,()=>{et[D]=0})}let Dt=e?.34:Math.min(devicePixelRatio,i?2:1.5),ve=()=>{n.setPixelRatio(Dt),n.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,E.mesh.material.uniforms.uPx.value=innerHeight*Dt*.8};addEventListener("resize",ve),ve();let ze=new H,si=new H,zs=new H,cr=new Kt,uo=new Ce,ke=new H,fo=new H(0,1,0),Ti=new H,Os=new as,Na=new Kt;function Da(D,B,Z){let rt=L.x+(T.x-L.x)*D,vt=L.y+(T.y-L.y)*D,Ft=L.z+(T.z-L.z)*D,kt=T.yaw-L.yaw;kt=Math.atan2(Math.sin(kt),Math.cos(kt));let ie=L.yaw+kt*D,Ee=1-Math.exp(-B*(T.air?2:14));if(ke.set(...T.air?[0,1,0]:T.n),fo.lerp(ke,bt?1:Ee).normalize(),ze.copy(fo),si.set(Math.sin(ie),0,-Math.cos(ie)),T.air&&!T.down){let _e=Math.hypot(T.vx,T.vz);si.y=ho(T.vy/Math.max(_e,4),-.7,.4)*.55}if(si.addScaledVector(ze,-si.dot(ze)).normalize(),zs.crossVectors(si,ze),cr.makeBasis(zs,ze,ke.copy(si).negate()),b.root.quaternion.setFromRotationMatrix(cr),b.root.position.set(rt,vt+.02,Ft),T.flip){uo.setFromAxisAngle(ke.set(1,0,0),-T.flip),b.root.quaternion.multiply(uo);let _e=.85;b.root.position.addScaledVector(ze,_e).sub(ke.set(0,_e,0).applyQuaternion(b.root.quaternion))}b.update(T,Z,B,!!st),b.tumble(T,B,r),b.sync()}function hr(D){let B=Math.hypot(T.vx,T.vz),Z=b.root.position,rt=K===2&&!(T.down>0)&&!(T.rise>0);if(bt?wt.copy(si):(ke.set(T.vx,0,T.vz),B>1.5?ke.normalize():ke.set(si.x,0,si.z).normalize(),wt.lerp(ke,1-Math.exp(-D*(1.6+B*.12)))),wt.y=0,wt.normalize(),T.onFoot){let ie=S.near(Z.x,Z.z,1),Ee=ie&&(ie.in(Z.x,Z.z)||Math.abs(ie.local(Z.x,Z.z)[0])<2&&ie.local(Z.x,Z.z)[1]<1.2&&ie.local(Z.x,Z.z)[1]>-1),_e=Math.cos(y.pitch);Ti.set(Math.sin(T.yaw)*_e,Math.sin(y.pitch),-Math.cos(T.yaw)*_e),b.root.visible=!Ee,Ee?(o.position.set(Z.x,Z.y+1.68+(Math.cos(y.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),Z.z),Ti.multiplyScalar(5).add(o.position)):(ke.set(Z.x-Math.sin(T.yaw)*3.4,Z.y+2.1,Z.z+Math.cos(T.yaw)*3.4),ke.y=Math.max(ke.y,r.y(ke.x,ke.z)+.8),bt?Et.copy(ke):Et.lerp(ke,1-Math.exp(-D*9)),o.position.copy(Et),Ti.multiplyScalar(4).add(ke.set(Z.x,Z.y+1.35,Z.z))),o.up.set(0,1,0),o.lookAt(Ti),o.fov+=((Ee?72:60)-o.fov)*(bt?1:Math.min(1,D*6)),b.firstPerson(!1),wt.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),bt=!1;return}let vt=r.slope(Z.x,Z.z,8),Ft=vt[0]*wt.x+vt[1]*wt.z;if(b.firstPerson(rt),rt){if(o.position.copy(b.eye).applyMatrix4(b.root.matrixWorld.compose(b.root.position,b.root.quaternion,ke.set(1,1,1))).addScaledVector(si,.02),Ti.copy(o.position).addScaledVector(T.flip?si:wt,10),Ti.y+=Ft*8-1.2,o.up.copy(ze).lerp(ke.set(0,1,0),.6).addScaledVector(zs,T.lean*.25),T.flip){o.quaternion.copy(b.root.quaternion);return}}else{let ie=(K?3.6:6.2)+B*.055,Ee=(K?1.75:2.5)+B*.012;ke.copy(Z).addScaledVector(wt,-ie),ke.y=Z.y-Ft*ie*.75+Ee;let _e=bt?1:1-Math.exp(-D*11);bt?Et.copy(ke):(Et.x+=(ke.x-Et.x)*Math.max(_e,.35),Et.z+=(ke.z-Et.z)*Math.max(_e,.35),Et.y+=(ke.y-Et.y)*_e),Et.y=Math.max(Et.y,r.y(Et.x,Et.z)+1),o.position.copy(Et),Ti.copy(Z).addScaledVector(wt,5+B*.2),Ti.y+=1+Ft*(5+B*.2)*.8,o.up.set(0,1,0).addScaledVector(zs,T.lean*.07)}Ht>0&&(Ht-=D,o.position.y+=Math.sin(Ht*70)*Ht*.25),o.lookAt(Ti);let kt=(o.aspect<1?74:60)+Math.min(22,B*.55)+(rt?12:0);o.fov+=(kt-o.fov)*(bt?1:Math.min(1,D*3)),bt=!1}function Ua(D){if(T.air||T.rail||st||T.onFoot){P.lift();return}let B=[Math.cos(T.yaw),Math.sin(T.yaw)],Z=Math.abs(T.edge),rt=T.speed;if(T.down>0){if(P.lift(),rt>2&&!T.air)for(let ie=0;ie<Math.min(9,rt*.7);ie++)C(rt*.17,.16);return}if(rt>.5)for(let ie of[0,1]){let Ee=ie?.15:-.15,_e=T.x+B[0]*Ee,Sn=T.z+B[1]*Ee;P.add(ie,_e,r.y(_e,Sn)+.035,Sn,B[0],B[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,Z+T.slip*.3))}let vt=(T.slip*1.7+T.carve*5*it(rt))*Math.min(1,rt/6)+Math.max(1-r.surface(T.x,T.z,2),R.fresh*.8)*rt*.05,Ft=vt*D*26,kt=T.slip>.8?Math.sign(T.vx*B[0]+T.vz*B[1]):-Math.sign(T.edge);for(let ie=0;ie<Ft+Math.random()-.5;ie++){let Ee=(Math.random()-.7)*1.5,_e=kt*.2;E.add(T.x+B[0]*_e+B[1]*Ee,T.y+.05,T.z+B[1]*_e-B[0]*Ee,T.vx*.45+B[0]*kt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+vt*.18),T.vz*.45+B[1]*kt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let vi=new gh(St("bubs"),St("say"),St("talk"),kn),Bs=new H;vi.me={id:"me",at:()=>b.root.visible&&K!==2?[b.root.position.x,b.root.position.y+2.05,b.root.position.z]:Bs.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},vi.none=()=>Yt("Nobody close enough","Ski up to someone and try again"),vi.near=()=>po().find(D=>D.d<26);function po(){let D=[],B=b.root.position,Z=(rt,vt,Ft,kt,ie,Ee,_e,Sn)=>{let ce=Math.hypot(vt-B.x,Ft-B.y-1.9,kt-B.z);ce<ie&&D.push({id:rt,d:ce,tags:Ee,at:_e,hold:Sn})};if(st){let{L:rt,i:vt,k:Ft}=st;for(let kt=0;kt<rt.seats;kt++)if(kt!==Ft&&_.taken(rt,vt,kt)){let ie=()=>{if(!st||st.L!==rt||st.i!==vt)return null;let _e=_.at(rt,st.s,1),Sn=_.seat(rt,vt,kt);return[_e[0]-rt.dz*Sn,_e[1]-Jr+1.62,_e[2]+rt.dx*Sn]},Ee=ie();Z("c"+vt+kt,...Ee,9,["lift","any"],ie)}return D}return O?(S.people.forEach((rt,vt)=>{if(rt.root.visible){let Ft=rt.root.position;Z("i"+vt,Ft.x,Ft.y+1.5,Ft.z,16,["lodge","any"],()=>rt.root.visible&&O?[Ft.x,Ft.y+1.55,Ft.z]:null)}}),D.sort((rt,vt)=>rt.d-vt.d)):(A.list.forEach((rt,vt)=>{let Ft=rt.r;if(!Ft.live||Ft.s.down>0)return;let kt=Ft.falls,ie=()=>Ft.live?[rt.h.root.position.x,rt.h.root.position.y+2.05*(rt.h.scale||1),rt.h.root.position.z]:null,Ee=ie();Z("s"+vt,...Ee,28,["any","run",...Ft.level===0?["learner"]:Ft.level===3?["expert"]:[]],ie,()=>{T.speed<6&&(Ft.stop=Math.max(Ft.stop,9))})}),_.lines.forEach(([rt,vt],Ft)=>{if(Ft%10===3||Math.hypot(rt-B.x,vt-B.z)>16)return;let kt=r.y(rt,vt)+2.05;Z("q"+Ft,rt,kt,vt,16,["lift","any"],()=>[rt,kt,vt])}),D.sort((rt,vt)=>rt.d-vt.d))}let Fa=/^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(ks.get("server")||"");function mo(D){let B=D.track.s;if(qe.on&&qe.drop(),Ut(!1),V!=="ski")return;if(D.L){let vt=li.free(D);if(vt<0)return Yt("Their chair is full","Meet them at the top");T.onFoot&&X(),T.down=0,T.air=!1,T.rail=null,T.vx=T.vy=T.vz=0,st=At(D.L,0,{i:D.i,k:vt,s:D.track.ride.s}),P.lift(),bt=!0;return}let Z=S.near(B.x,B.z,1);if(Z&&(Z.in(B.x,B.z)||Z.floor(B.x,B.z)>r.y(B.x,B.z)+.1))return Rt(Z);let rt=null;for(let vt of[2.4,3.6,5])for(let Ft of[Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI]){if(rt)break;let kt=B.x+Math.sin(B.yaw+Ft)*vt,ie=B.z-Math.cos(B.yaw+Ft)*vt,Ee=!(r.ropes&&r.ropes.cross(B.x,B.z,kt,ie))&&!_.hit(kt,ie,.6)&&!S.near(kt,ie,1);r.eachTree(kt,ie,1.8,_e=>{Math.hypot(r.tx[_e]-kt,r.tz[_e]-ie)<1.7&&(Ee=!1)}),Ee&&(rt=[kt,ie])}if(!rt)return Yt("No room there","Too many trees. Try again in a moment");nt(rt[0],rt[1],B.yaw,null),Yt("Here you are","Next to "+D.name)}let li=new vh({url:Fa?ks.get("server"):"wss://above-treeline-server.fly.dev",getPass:async()=>vs&&vs.getPass?vs.getPass("above-treeline"):null,mountain:ds,look:()=>zn,sky:R,talk:vi,world:r,lifts:_,scene:a,casters:l,make:D=>new Fn(x,g,{look:D,low:!0}),panel:St("party"),tags:St("bubs"),toast:Yt,touch:kn,goTo:mo,begin:()=>{V==="menu"&&me()},change:(D,B)=>{let Z=new URL(location.href);Z.searchParams.set("m",D),Z.searchParams.set("party",B),location.replace(Z)}}),qe=new Mh({world:r,lifts:_,lodges:S,party:li,s:T,body:b,sky:R,shared:x,sound:N,cam:o,scene:a,view:St("view"),nav:St("nav"),toast:Yt,touch:kn,soft:e,riding:()=>st,goTo:mo,inside:()=>O,best:()=>gn.floors||0,record:D=>{gn={...gn,floors:D},If()},can:()=>!!st||!!T.onFoot||T.speed<.7&&!T.air&&!T.rail&&!(T.down>0)&&!(T.rise>0)});function go(){if(!(V!=="ski"||ht)){vi.close(),qe.on||li.toggle(!1),qe.toggle(),W.clear();for(let D in et)et[D]=0;$.x=0}}St("pb").onclick=()=>{St("pb").blur(),go()},St("friends").onclick=()=>{N.start(),li.toggle(!0)};let ur=0,I=0;function Y(D){if(V!=="ski")return vi.clear();let B=R.now,Z=[R.name==="Blizzard"?"blizzard":B[2]>.1?"snow":B[0]<.3?"sun":"any"];R.fresh>.55&&Z[0]!=="blizzard"&&Z.push("fresh"),vi.step(D,po(),Z);let rt=!st&&!T.onFoot&&r.slow.in(T.x,T.z);St("slow").hidden=!rt,I-=D,ur=rt&&T.speed>13.4?ur+D:0,ur>.8&&I<0&&(I=25,Yt("Slow zone","Keep it under 30 mph here"),vi.note("fast"))}let lt=()=>{V==="ski"&&!ht&&(R.skip(),li.sky(R.i))};function tt(D){R.step(D,V==="ski");{let B=S.near(o.position.x,o.position.z,1);O=!!(B&&T.onFoot&&V==="ski"&&B.in(o.position.x,o.position.z))}Pm(R,x.uWx.value,O),T.fresh=R.fresh,V==="menu"&&x.uWx.value.set(0,0,0,0),R.news&&V==="ski"&&Ge<=0&&(Yt(...R.news),R.news=null),St("wx").textContent=(kn?"":"B  ")+R.name}let it=D=>Math.min(1,Math.max(0,(D-5)/12));function zt(D){if(e)return;let B=ke.set(D.x+wt.x*22,D.y,D.z+wt.z*22),Z=2*h/c;p.position.copy(B).addScaledVector(f,130),p.up.set(0,1,0),p.lookAt(B),p.updateMatrixWorld();let rt=B.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new H(1,0,0).applyQuaternion(p.quaternion),Math.round(rt.x/Z)*Z-rt.x).addScaledVector(new H(0,1,0).applyQuaternion(p.quaternion),Math.round(rt.y/Z)*Z-rt.y),p.updateMatrixWorld(),d.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let vt=m.mesh;n.setRenderTarget(u),n.clear(),n.render(l,p),a.overrideMaterial=q,n.render(a,p),a.overrideMaterial=null,n.setRenderTarget(null)}function Zt(D){o.updateProjectionMatrix(),o.updateMatrixWorld(),x.uEye.value.copy(o.position),x.uTime.value+=D,F.update(D,R,o.position,O||V==="menu",innerWidth*Dt,innerHeight*Dt),Os.setFromProjectionMatrix(Na.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),m.update(o.position,V==="menu"?o.position:b.root.position,Os),v.update(o.position);{let B=V==="menu"?o.position:T;V==="menu"&&(A.first=!0),A.update(D,B,o.position,Os,E),A.lines(_,o.position,r),S.live(D)}_.update(o.position,st),zt(V==="menu"?o.position:b.root.position),n.clear(),n.render(a,o)}function Ot(D,B){if(T.riding=!!st,_.step(D),A.step(D,T,Z=>{T.crash("Ran into someone",Z)}),st){let Z=st,rt=Z.L;if(rt.rate=B.tuck?4:1,Z.s=_.chairU(rt,Z.i),Z.s>rt.len-3||Z.s<0)return rt.rate=1,Xt(rt);let vt=_.at(rt,Z.s,1),Ft=_.seat(rt,Z.i,Z.k);T.x=vt[0]-rt.dz*Ft,T.z=vt[2]+rt.dx*Ft,T.y=vt[1]-Jr-.02+(1-b.scale)*.43,T.yaw=Math.atan2(rt.dx,-rt.dz),T.vx=rt.dx*rt.v,T.vz=rt.dz*rt.v,T.vy=0,T.speed=rt.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],gt();return}if(T.onFoot){if(y.step(T,B,D),y.stepped){let Z=S.near(T.x,T.z,1),rt=Math.abs(y.v);if(Z&&Z.floor(T.x,T.z)>-1e8)N.hit(.05+rt*.01,110);else if(N.hit(.05+rt*.012,700),rt>2.4)for(let vt=0;vt<5;vt++)C(.5,.05)}gt();return}if(qe.t>0&&!(T.down>0)&&!T.air){T.vx=T.vy=T.vz=T.speed=T.slip=0,mt=0,gt();return}for(mt=Math.min(mt+D,.1);mt>=jr;)gt(),T.step(B),mt-=jr,T.down<=0&&!T.air&&r.slow.hit(L.x,L.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=L.x,T.z=L.z,T.y=L.y,T.vx*=-.3,T.vz*=-.3)),z(),J&&!J.done&&(J.t+=jr,T.air||(J.top=Math.max(J.top,T.speed)));J&&!J.done&&J.y0-T.y>60&&_.near(T.x,T.z,42)&&j()}let Wt=0,ne=performance.now(),re=0,be=0,$t=0,Te=D=>{let B=D*.015-.5,Z=Si.fly;o.position.set(Z.x-Math.sin(B)*Z.dx,Z.y,Z.z-Math.cos(B)*Z.dz),o.up.set(0,1,0),o.lookAt(...Z.at),o.fov=52};function je(D){Wt>90?setTimeout(()=>requestAnimationFrame(je),Math.min(400,Wt)):requestAnimationFrame(je);let B=(D-ne)/1e3;ne=D;let Z=Math.min(.05,B);if(document.hidden||(B<.5&&!e&&V==="ski"&&!ht&&(B>1/42?(re++,be=0):(re=Math.max(0,re-1),be++),re>45&&Dt>.6&&(Dt=Math.max(.6,Dt*.85),re=0,ve(),Dt<.75&&v.near>60&&(v.near=60,v.cx=1e9)),be>900&&Dt<Math.min(devicePixelRatio,i?2:1.5)*.99&&(Dt*=1.1,be=0,ve())),li.send(T,Ue(),st&&{lift:_.lifts.indexOf(st.L),k:st.k,s:st.s},ht||V!=="ski"),V==="menu"&&($t=B>.3&&!document.hidden?$t+1:$t>2?$t:0),ht))return;let rt=performance.now();if(nn(Z),e){let vt=new Uint8Array(4);n.getContext().readPixels(0,0,1,1,6408,5121,vt)}Wt=performance.now()-rt}let Xe=0,Fe="menu",fi=.35,Jt={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function di(D){if(D){if(V==="dress"||qe.on||st||T.air||T.rail||T.down>0||V==="ski"&&T.speed>2.5)return;Ut(!1),Fe=V,V==="menu"&&(St("menu").hidden=!0,Xt(_.lifts.find(B=>B.name.startsWith(Si.start)))),V="dress",St("hud").hidden=!0,fi=.35,b.gear(!0),De()}else If(),li.link.say({type:"look",look:zn}),V=Fe,St("menu").hidden=Fe!=="menu",St("hud").hidden=Fe==="menu",Fe==="menu"&&(J=null),b.gear(!T.onFoot),bt=!0,W.clear();St("dress").hidden=!D}let De=Rm(St("rowsd"),zn,()=>La());St("mine").onclick=St("mine2").onclick=()=>di(!0),St("dok").onclick=()=>di(!1),St("drand").onclick=()=>{Object.assign(zn,Cm()),La(),De()};function Qn(D){let B=r.slope(T.x,T.z,8),Z=Math.atan2(-B[0],B[1]),rt=innerWidth<=innerHeight,vt=rt?5.4:4.1,Ft=rt?0:.95,kt=r.y(T.x,T.z);b.firstPerson(!1),b.root.visible=!0,b.root.position.set(T.x,kt+.03,T.z),ze.set(...r.normal(T.x,T.z,.5,[0,1,0])),b.root.quaternion.setFromUnitVectors(ke.set(0,1,0),ze).multiply(uo.setFromAxisAngle(ke,-(Z+fi))),b.update(Jt,{},D),b.sync();let ie=Math.sin(Z),Ee=-Math.cos(Z),_e=rt?.15:.88;o.position.set(T.x+ie*vt,Math.max(kt+1.35+B[0]*ie*vt+B[1]*Ee*vt*1,r.y(T.x+ie*vt,T.z+Ee*vt)+.7),T.z+Ee*vt),o.up.set(0,1,0),o.lookAt(T.x+Ee*Ft,kt+_e,T.z-ie*Ft),o.fov=36}let pi="",ys=0;function nn(D,B=Ue(),Z){if((e||$t>2)&&V==="menu"){let rt=innerWidth+"x"+innerHeight;if(pi===rt)return;pi=rt}else pi="";if(V==="dress")Qn(D);else if(V==="menu")b.root.visible=!1,Te(x.uTime.value);else{b.root.visible=!0,S.update(T.x,T.z),Ot(D,B),qe.step(D),Da(st?1:mt/jr,D,qe.t>0&&B.brake?{...B,brake:T.speed>.5}:B),qe.fov0&&(o.fov=qe.fov0),hr(D),qe.fov0=o.fov,qe.t>0&&qe.camera(O||K===2&&!T.onFoot?"eyes":"");{let rt=window.__ski.fixed;rt&&(o.position.set(rt[0],rt[1],rt[2]),o.up.set(0,1,0),o.lookAt(rt[3],rt[4],rt[5]),o.fov=50)}Ua(D),pt(D)}li.step(D,o,innerWidth,innerHeight,T),A.friends=li.spots,Y(D),E.update(D),tt(D),N.update(T,V==="menu"||!!st,V==="menu"?0:Math.min(1,R.now[3]/17)**2*(.6+.4*R.gust)*(O?.25:1)),Z||((qe.t<1||++Xe%(e?20:4)===0)&&Zt(qe.t<1?D:D*4),V==="menu"&&(ys===0||ys===25)&&qe.wall(n.domElement),V==="menu"&&ys++,qe.t>0&&qe.live(D),V==="ski"&&vi.draw(D,o,innerWidth,innerHeight))}window.__ski={phone:qe,takeOut:go,riding:()=>st&&{lift:_.lifts.indexOf(st.L),k:st.k,s:st.s},party:li,talk:vi,folk:po,sky:R,snowfall:F,spray:E,s:T,world:r,crowd:A,view:()=>K,tick:nn,run:D=>{for(let B=0;B<D*60;B++)nn(1/60,Ue(),!0)},dropIn:nt,startRun:ct,toPark:Vt,topOf:Xt,lifts:_,renderer:n,body:b,rideLift:(D,B)=>{let Z=_.lifts.find(rt=>rt.name===D);st=At(Z,B),V="ski",bt=!0},toLodge:Rt,lodges:S,walker:y,skisOff:xe,skisOn:X,dress:di,mine:zn,wear:()=>La(),soft:e,setView:D=>{K=D,bt=!0},cam:o,terrain:m,trees:v,toggleMap:Ut,hide:()=>{St("menu").hidden=!0,St("hud").hidden=!1}},St("bar").style.width="100%",St("load").hidden=!0,St("menu").hidden=!1,ks.has("still")?nn(.016):requestAnimationFrame(je),window.__ready=!0,/^[A-Z]{5}$/.test(ks.get("party")||"")&&li.join(ks.get("party"))}rM().catch(s=>{console.error(s),St("load").hidden=!1,St("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
