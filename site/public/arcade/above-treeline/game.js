(()=>{var Ju=0,ih=1,$u=2;var ra=1,Ku=2,nr=3,fi=0,rn=1,ge=2,ps=0,ir=1,aa=2,sh=3,rh=4,ju=5;var ms=100,Qu=101,td=102,ed=103,nd=104,id=200,sd=201,rd=202,ad=203,ah=204,oh=205,od=206,ld=207,cd=208,hd=209,ud=210,dd=211,fd=212,pd=213,md=214,go=0,xo=1,vo=2,Ys=3,_o=4,yo=5,Mo=6,So=7,lh=0,gd=1,xd=2,pi=0,ch=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7;var gh=300,Di=301,ji=302,oa=303,la=304,bo=1e3,Pn=1001,wo=1002,Re=1003,jo=1004;var xh=1005;var He=1006,vd=1007;var bn=1008;var We=1009,vh=1010,_h=1011,sr=1012,Qo=1013,Dn=1014,vn=1015,Un=1016,tl=1017,el=1018,gs=1020,yh=35902,Mh=35899,Sh=1021,bh=1022,Ze=1023,hi=1026,mi=1027,rr=1028,nl=1029,Qi=1030,il=1031;var sl=1033,ca=33776,ha=33777,ua=33778,da=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,fa=37490,pl=37491,ml=37808,gl=37809,xl=37810,vl=37811,_l=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,Tl=37818,Al=37819,El=37820,Cl=37821,Rl=36492,Pl=36494,Il=36495,Ll=36283,Nl=36284,pa=36285,Dl=36286;var Ir=2300,To=2301,po=2302,Yc=2303,Zc=2400,Jc=2401,$c=2402;var _d=3200;var wh=0,yd=1,Ui="",mn="srgb",cs="srgb-linear",Lr="linear",Ee="srgb";var mo=7680;var Md=519,Sd=512,bd=513,wd=514,Th=515,Td=516,Ad=517,Ah=518,Eh=519,Ed=35044,ni=35048;var Se="300 es",Vn=2e3,Nr=2001;function np(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function sp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cd(){let s=Dr("canvas");return s.style.display="block",s}var mu={},Zs=null;function Ch(...s){let t="THREE."+s.shift();Zs?Zs("log",t,...s):console.log(t,...s)}function Rd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=Rd(s);let t="THREE."+s.shift();if(Zs)Zs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ne(...s){s=Rd(s);let t="THREE."+s.shift();if(Zs)Zs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ci(...s){let t=s.join(" ");t in mu||(mu[t]=!0,ie(...s))}function Pd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Id={[go]:go,[vo]:Mo,[_o]:_o,[Ys]:yo,[xo]:xo,[Mo]:vo,[So]:So,[yo]:Ys},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Ao=180/Math.PI;function ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function rp(s,t){return(s%t+t)%t}function Sc(s,t,e){return(1-e)*s+e*t}function Ul(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function op(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=r[a+0],f=r[a+1],u=r[a+2],v=r[a+3];if(d!==v||l!==p||c!==f||h!==u){let g=l*p+c*f+h*u+d*v;g<0&&(p=-p,f=-f,u=-u,v=-v,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_,l=l*m+p*o,c=c*m+f*o,h=h*m+u*o,d=d*m+v*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+u*o,d=d*m+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],p=r[a+1],f=r[a+2],u=r[a+3];return t[e]=o*u+h*d+l*f-c*p,t[e+1]=l*u+h*p+c*d-o*f,t[e+2]=c*u+h*f+o*p-l*d,t[e+3]=h*u-o*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),p=l(n/2),f=l(i/2),u=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"YXZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"ZXY":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"ZYX":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"YZX":this._x=p*h*d+c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d-p*f*u;break;case"XZY":this._x=p*h*d-c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d+p*f*u;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new G,gu=new Ce,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],u=n[8],v=i[0],g=i[3],m=i[6],M=i[1],_=i[4],y=i[7],b=i[2],S=i[5],x=i[8];return r[0]=a*v+o*M+l*b,r[3]=a*g+o*_+l*S,r[6]=a*m+o*y+l*x,r[1]=c*v+h*M+d*b,r[4]=c*g+h*_+d*S,r[7]=c*m+h*y+d*x,r[2]=p*v+f*M+u*b,r[5]=p*g+f*_+u*S,r[8]=p*m+f*y+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,f=c*r-a*l,u=e*d+n*p+i*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/u;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=p*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wc=new le,xu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let s={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cs]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),s}var Me=lp();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ls,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=Dr("canvas")),Ls.width=t.width,Ls.height=t.height;let i=Ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,Js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Tc(i[a].image)):r.push(Tc(i[a]))}else r=Tc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var hp=0,Ac=new G,xn=class s extends ui{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=He,a=bn,o=Ze,l=We,c=s.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ar(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=gh;xn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],u=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(u+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,b=(m+1)/2,S=(h+p)/4,x=(d+v)/4,w=(u+g)/4;return _>y&&_>b?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=x/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=w/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=w/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-u)*(g-u)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-u)/M,this.y=(d-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,p,f,u,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,p,f,u,v,g)}set(t,e,n,i,r,a,o,l,c,h,d,p,f,u,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=f,m[7]=u,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*d,u=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+u*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=u+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*d,u=c*h,v=c*d;e[0]=p+v*o,e[4]=u*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-u,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*d,u=c*h,v=c*d;e[0]=p-v*o,e[4]=-a*d,e[8]=u+f*o,e[1]=f+u*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*d,u=o*h,v=o*d;e[0]=l*h,e[4]=u*c-f,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=f*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,u=o*l,v=o*c;e[0]=l*h,e[4]=v-p*d,e[8]=u*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+u,e[10]=p-v*d}else if(t.order==="XZY"){let p=a*l,f=a*c,u=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+v,e[5]=a*h,e[9]=f*d-u,e[2]=u*d-f,e[6]=o*h,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,dp)}lookAt(t,e,n){let i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Vi.crossVectors(n,Cn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Vi.crossVectors(n,Cn)),Vi.normalize(),Oa.crossVectors(Cn,Vi),i[0]=Vi.x,i[4]=Oa.x,i[8]=Cn.x,i[1]=Vi.y,i[5]=Oa.y,i[9]=Cn.y,i[2]=Vi.z,i[6]=Oa.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],u=n[2],v=n[6],g=n[10],m=n[14],M=n[3],_=n[7],y=n[11],b=n[15],S=i[0],x=i[4],w=i[8],R=i[12],A=i[1],D=i[5],U=i[9],P=i[13],F=i[2],B=i[6],z=i[10],T=i[14],L=i[3],O=i[7],Y=i[11],H=i[15];return r[0]=a*S+o*A+l*F+c*L,r[4]=a*x+o*D+l*B+c*O,r[8]=a*w+o*U+l*z+c*Y,r[12]=a*R+o*P+l*T+c*H,r[1]=h*S+d*A+p*F+f*L,r[5]=h*x+d*D+p*B+f*O,r[9]=h*w+d*U+p*z+f*Y,r[13]=h*R+d*P+p*T+f*H,r[2]=u*S+v*A+g*F+m*L,r[6]=u*x+v*D+g*B+m*O,r[10]=u*w+v*U+g*z+m*Y,r[14]=u*R+v*P+g*T+m*H,r[3]=M*S+_*A+y*F+b*L,r[7]=M*x+_*D+y*B+b*O,r[11]=M*w+_*U+y*z+b*Y,r[15]=M*R+_*P+y*T+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],f=t[14],u=t[3],v=t[7],g=t[11],m=t[15],M=l*f-c*p,_=o*f-c*d,y=o*p-l*d,b=a*f-c*h,S=a*p-l*h,x=a*d-o*h;return e*(v*M-g*_+m*y)-n*(u*M-g*b+m*S)+i*(u*_-v*b+m*x)-r*(u*y-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],f=t[11],u=t[12],v=t[13],g=t[14],m=t[15],M=e*o-n*a,_=e*l-i*a,y=e*c-r*a,b=n*l-i*o,S=n*c-r*o,x=i*c-r*l,w=h*v-d*u,R=h*g-p*u,A=h*m-f*u,D=d*g-p*v,U=d*m-f*v,P=p*m-f*g,F=M*P-_*U+y*D+b*A-S*R+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*P-l*U+c*D)*B,t[1]=(i*U-n*P-r*D)*B,t[2]=(v*x-g*S+m*b)*B,t[3]=(p*S-d*x-f*b)*B,t[4]=(l*A-a*P-c*R)*B,t[5]=(e*P-i*A+r*R)*B,t[6]=(g*y-u*x-m*_)*B,t[7]=(h*x-p*y+f*_)*B,t[8]=(a*U-o*A+c*w)*B,t[9]=(n*A-e*U-r*w)*B,t[10]=(u*S-v*y+m*M)*B,t[11]=(d*y-h*S-f*M)*B,t[12]=(o*R-a*D-l*w)*B,t[13]=(e*D-n*R+i*w)*B,t[14]=(v*_-u*b-g*M)*B,t[15]=(h*b-d*_+p*M)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,f=r*h,u=r*d,v=a*h,g=a*d,m=o*d,M=l*c,_=l*h,y=l*d,b=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*b,i[1]=(f+y)*b,i[2]=(u-_)*b,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(p+m))*S,i[6]=(g+M)*S,i[7]=0,i[8]=(u+_)*x,i[9]=(g-M)*x,i[10]=(1-(p+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ns.set(i[0],i[1],i[2]).length(),o=Ns.set(i[4],i[5],i[6]).length(),l=Ns.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),u,v;if(l)u=r/(a-r),v=a*r/(a-r);else if(o===Vn)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Nr)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Vn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),u,v;if(l)u=1/(a-r),v=a/(a-r);else if(o===Vn)u=-2/(a-r),v=-(a+r)/(a-r);else if(o===Nr)u=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new G,Yn=new se,up=new G(0,0,0),dp=new G(1,1,1),Vi=new G,Oa=new G,Cn=new G,_u=new se,yu=new Ce,Ye=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0,Mu=new G,Ds=new Ce,Ti=new se,Ba=new G,Sr=new G,pp=new G,mp=new Ce,Su=new G(1,0,0),bu=new G(0,1,0),wu=new G(0,0,1),Tu={type:"added"},gp={type:"removed"},Us={type:"childadded",child:null},Ec={type:"childremoved",child:null},Cc=!0,Rc=!0,Qn=class s extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new Ye,n=new Ce,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new le}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Cc,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Sr,Ba,this.up):Ti.lookAt(Ba,Sr,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),Ds.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),Us.child=t,this.dispatchEvent(Us),Us.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),f=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};Qn.DEFAULT_UP=new G(0,1,0);var qe=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,u=.005;c.inputState.pinching&&p>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Pc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=rp(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pc(a,r,t+1/3),this.g=Pc(a,r,t),this.b=Pc(a,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Me.workingToColorSpace(ln.copy(this),t),Math.round(_e(ln.r*255,0,255))*65536+Math.round(_e(ln.g*255,0,255))*256+Math.round(_e(ln.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=mn){Me.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,i=ln.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ss),Zn.s===0&&(Zn.h=ss.h),ss.s===0&&(ss.h=Zn.h);let n=Sc(Zn.h,ss.h,e),i=Sc(Zn.s,ss.s,e),r=Sc(Zn.l,ss.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ye;ye.NAMES=Ld;var Xi=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new G,Ai=new G,Ic=new G,Ei=new G,Fs=new G,Os=new G,Au=new G,Lc=new G,Nc=new G,Dc=new G,Uc=new we,Fc=new we,Oc=new we,Or=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Jn.subVectors(i,e),Ai.subVectors(n,e),Ic.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(Ai),l=Jn.dot(Ic),c=Ai.dot(Ai),h=Ai.dot(Ic),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*l-o*h)*p,u=(a*h-o*l)*p;return r.set(1-f-u,u,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),Ai.subVectors(t,e),Jn.cross(Ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Fs.subVectors(i,n),Os.subVectors(r,n),Lc.subVectors(t,n);let l=Fs.dot(Lc),c=Os.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Nc.subVectors(t,i);let h=Fs.dot(Nc),d=Os.dot(Nc);if(h>=0&&d<=h)return e.copy(i);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Fs,a);Dc.subVectors(t,r);let f=Fs.dot(Dc),u=Os.dot(Dc);if(u>=0&&f<=u)return e.copy(r);let v=f*c-l*u;if(v<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Os,o);let g=h*u-f*d;if(g<=0&&d-h>=0&&f-u>=0)return Au.subVectors(r,i),o=(d-h)/(d-h+(f-u)),e.copy(i).addScaledVector(Au,o);let m=1/(g+v+p);return a=v*m,o=p*m,e.copy(n).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),ka.subVectors(this.max,br),Bs.subVectors(t.a,br),zs.subVectors(t.b,br),ks.subVectors(t.c,br),!Bc(vp,Bs,zs,ks,ka)))return!1;Gi.subVectors(zs,Bs),Hi.subVectors(ks,zs),rs.subVectors(Bs,ks);let e=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-rs.z,rs.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,rs.z,0,-rs.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-rs.y,rs.x,0];return Bc(e,Bs,zs,ks,ka)?(Va.crossVectors(Gi,Hi),e=[Va.x,Va.y,Va.z],Bc(e,Bs,zs,ks,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new G,new G,new G,new G,new G,new G,new G,new G],$n=new G,za=new Sn,Bs=new G,zs=new G,ks=new G,Gi=new G,Hi=new G,rs=new G,br=new G,ka=new G,Va=new G,as=new G,vp=[1,0,0,0,1,0,0,0,1];function Bc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){as.fromArray(s,r);let o=i.x*Math.abs(as.x)+i.y*Math.abs(as.y)+i.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new G,Ga=new At,_p=0,Be=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ed,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.array)}};var Br=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=new Sn,wr=new G,zc=new G,In=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(zc)),this.expandByPoint(wr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mp=0,kn=new se,kc=new Qn,Vs=new G,Rn=new Sn,Tr=new Sn,oi=new G,Ha=new G,Wa=new G,be=class s extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,Rn.min),Wa.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ha.addVectors(Rn.min,Tr.min),Wa.addVectors(Rn.max,Tr.max),Rn.expandByPoint(Ha),Rn.expandByPoint(Wa)):(Rn.expandByPoint(Tr.min),Rn.expandByPoint(Tr.max))}Rn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)oi.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),oi.add(Vs)),i=Math.max(i,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new G,l[R]=new G;let h=new G,d=new G,p=new G,f=new At,u=new At,v=new At,g=new G,m=new G;function M(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),p.fromBufferAttribute(n,D),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),d.sub(h),p.sub(h),u.sub(f),v.sub(f);let U=1/(u.x*v.y-v.x*u.y);isFinite(U)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(p,-u.y).multiplyScalar(U),m.copy(p).multiplyScalar(u.x).addScaledVector(d,-v.x).multiplyScalar(U),o[R].add(g),o[A].add(g),o[D].add(g),l[R].add(m),l[A].add(m),l[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,A=_.length;R<A;++R){let D=_[R],U=D.start,P=D.count;for(let F=U,B=Math.min(t.count,U+P);F<B;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new G,b=new G,S=new G,x=new G;function w(R){S.fromBufferAttribute(i,R),x.copy(S);let A=o[R];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),b.crossVectors(x,A);let U=b.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,A=n.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let p=0,f=t.count;p<f;p+=3){let u=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,u),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),f=0,u=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)p[u++]=c[f++]}return new Be(p,h,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vc=new G,Sp=new G,bp=new le,Kn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Vc.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Vc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),i=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wp=0,qi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=ir,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=oh,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new G,Gc=new G,Xa=new G,qa=new G,kr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-a*a),d,p,f,u;if(h>0)if(d=a*l-o,p=a*o-l,u=r*h,d>=0)if(p>=-u)if(p<=u){let v=1/h;d*=v,p*=v,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p<=-u?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=u?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Gc).addScaledVector(Xa,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,f=t.z-a.z,u=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,_=n.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(h),x,w,R,A,D,U,P,F,B,z,T,L;if(y>=b&&y>=S?(R=l,U=d,B=u,L=m,l>=0?(x=c,w=h,A=p,D=f,P=v,F=g,z=M,T=_):(x=h,w=c,A=f,D=p,P=g,F=v,z=_,T=M)):b>=S?(R=c,U=p,B=v,L=M,c>=0?(x=h,w=l,A=f,D=d,P=g,F=u,z=_,T=m):(x=l,w=h,A=d,D=f,P=u,F=g,z=m,T=_)):(R=h,U=f,B=g,L=_,h>=0?(x=l,w=c,A=d,D=p,P=u,F=v,z=m,T=M):(x=c,w=l,A=p,D=d,P=v,F=u,z=M,T=m)),R===0)return null;let O=x/R,Y=w/R,H=1/R,K=A-O*U,ft=D-Y*U,W=P-O*B,it=F-Y*B,vt=z-O*L,kt=T-Y*L,ut=vt*it-kt*W,Pt=K*kt-ft*vt,Jt=W*ft-it*K;if(i){if(ut<0||Pt<0||Jt<0)return null}else if((ut<0||Pt<0||Jt<0)&&(ut>0||Pt>0||Jt>0))return null;let St=ut+Pt+Jt;if(St===0)return null;let Xt=H*(ut*U+Pt*B+Jt*L);return(St>0?Xt<0:Xt>0)?null:this.at(Xt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Po=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eu=new se,os=new kr,Ya=new In,Cu=new G,Za=new G,Ja=new G,$a=new G,Ru=new G,Pu=new G,Iu=new G,Ka=new At,ja=new At,Qa=new At,Hc=new we,to=new we,Lu=new G,eo=new G,ue=class extends Qn{constructor(t=new be,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){to.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Hc.fromBufferAttribute(a[c],e),o?to.addScaledVector(Hc,d):to.addScaledVector(Hc.sub(n),d))}n.add(to)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Ya.containsPoint(os.origin)===!1&&(os.intersectSphere(Ya,Cu)===null||os.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),os.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,v=p.length;u<v;u++){let g=p[u],m=a[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,b=_;y<b;y+=3){let S=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);i=no(this,m,t,n,c,h,d,S,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let u=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=u,m=v;g<m;g+=3){let M=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);i=no(this,a,t,n,c,h,d,M,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,v=p.length;u<v;u++){let g=p[u],m=a[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,b=_;y<b;y+=3){let S=y,x=y+1,w=y+2;i=no(this,m,t,n,c,h,d,S,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let u=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=u,m=v;g<m;g+=3){let M=g,_=g+1,y=g+2;i=no(this,a,t,n,c,h,d,M,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Tp(s,t,e,n,i,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===fi,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Za),s.getVertexAttribute("position",l,Ja),s.getVertexAttribute("position",c,$a);let h=Tp(s,t,e,n,Za,Ja,$a,Lu);if(h){let d=new G;Or.getBarycoord(Lu,Za,Ja,$a,d),i&&(s.getVertexAttribute("uv",o,Ka),s.getVertexAttribute("uv",l,ja),s.getVertexAttribute("uv",c,Qa),h.uv=new At().addScaledVector(Ka,d.x).addScaledVector(ja,d.y).addScaledVector(Qa,d.z)),r&&(s.getVertexAttribute("uv1",o,Ka),s.getVertexAttribute("uv1",l,ja),s.getVertexAttribute("uv1",c,Qa),h.uv1=new At().addScaledVector(Ka,d.x).addScaledVector(ja,d.y).addScaledVector(Qa,d.z)),a&&(s.getVertexAttribute("normal",o,Ru),s.getVertexAttribute("normal",l,Pu),s.getVertexAttribute("normal",c,Iu),h.normal=new G().addScaledVector(Ru,d.x).addScaledVector(Pu,d.y).addScaledVector(Iu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new G,materialIndex:0};Or.getNormal(Za,Ja,$a,p.normal),h.face=p,h.barycoord=d}return h}var Ii=class extends xn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Re,h=Re,d,p){super(null,a,o,l,c,h,i,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new se,Nu=new se,io=[],Du=new Sn,Ap=new se,Ar=new ue,Er=new In,Li=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Du.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Er.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Gs),Nu.multiplyMatrices(n,Gs),Ar.matrixWorld=Nu,Ar.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(i*this.count),i,this.count,rr,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new In,Ep=new At(.5,.5),so=new G,Ni=class{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],f=r[7],u=r[8],v=r[9],g=r[10],m=r[11],M=r[12],_=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-a,f-h,m-u,b-M).normalize(),i[1].setComponents(c+a,f+h,m+u,b+M).normalize(),i[2].setComponents(c+o,f+d,m+v,b+_).normalize(),i[3].setComponents(c-o,f-d,m-v,b-_).normalize(),n)i[4].setComponents(l,p,g,y).normalize(),i[5].setComponents(c-l,f-p,m-g,b-y).normalize();else if(i[4].setComponents(c-l,f-p,m-g,b-y).normalize(),e===Vn)i[5].setComponents(c+l,f+p,m+g,b+y).normalize();else if(e===Nr)i[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Ep.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(so.x=i.normal.x>0?t.max.x:t.min.x,so.y=i.normal.y>0?t.max.y:t.min.y,so.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new se,Io=class s{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ni),n[i].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ni),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Lo=class extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fu=new se,Kc=new kr,ro=new In,ao=new G,Vr=class extends Qn{constructor(t=new be,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Fu.copy(i).invert(),Kc.copy(t.ray).applyMatrix4(Fu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let u=p,v=f;u<v;u++){let g=c.getX(u);ao.fromBufferAttribute(d,g),Ou(ao,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let u=p,v=f;u<v;u++)ao.fromBufferAttribute(d,u),Ou(ao,u,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ou(s,t,e,n,i,r,a){let o=Kc.distanceSqToPoint(s);if(o<e){let l=new G;Kc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends xn{constructor(t=[],e=Di,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends xn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends xn{constructor(t,e,n=Dn,i,r,a,o=Re,l=Re,c,h=hi,d=1){if(h!==hi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends ti{constructor(t,e=Dn,n=Di,i,r,a=Re,o=Re,l,c=hi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yi=class s extends be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,f=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,i,a,2),u("x","z","y",1,-1,t,n,-e,i,a,3),u("x","y","z",1,-1,t,e,n,i,r,4),u("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function u(v,g,m,M,_,y,b,S,x,w,R){let A=y/x,D=b/w,U=y/2,P=b/2,F=S/2,B=x+1,z=w+1,T=0,L=0,O=new G;for(let Y=0;Y<z;Y++){let H=Y*D-P;for(let K=0;K<B;K++){let ft=K*A-U;O[v]=ft*M,O[g]=H*_,O[m]=F,c.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),d.push(K/x),d.push(1-Y/w),T+=1}}for(let Y=0;Y<w;Y++)for(let H=0;H<x;H++){let K=p+H+B*Y,ft=p+H+B*(Y+1),W=p+(H+1)+B*(Y+1),it=p+(H+1)+B*Y;l.push(K,ft,it),l.push(ft,W,it),L+=6}o.addGroup(f,L,R),f+=L,p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var us=class s extends be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],p=[],f=[],u=0,v=[],g=n/2,m=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function M(){let y=new G,b=new G,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let R=[],A=w/r,D=A*(e-t)+t;for(let U=0;U<=i;U++){let P=U/i,F=P*l+o,B=Math.sin(F),z=Math.cos(F);b.x=D*B,b.y=-A*n+g,b.z=D*z,d.push(b.x,b.y,b.z),y.set(B,x,z).normalize(),p.push(y.x,y.y,y.z),f.push(P,1-A),R.push(u++)}v.push(R)}for(let w=0;w<i;w++)for(let R=0;R<r;R++){let A=v[R][w],D=v[R+1][w],U=v[R+1][w+1],P=v[R][w+1];(t>0||R!==0)&&(h.push(A,D,P),S+=3),(e>0||R!==r-1)&&(h.push(D,U,P),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){let b=u,S=new At,x=new G,w=0,R=y===!0?t:e,A=y===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,g*A,0),p.push(0,A,0),f.push(.5,.5),u++;let D=u;for(let U=0;U<=i;U++){let F=U/i*l+o,B=Math.cos(F),z=Math.sin(F);x.x=R*z,x.y=g*A,x.z=R*B,d.push(x.x,x.y,x.z),p.push(0,A,0),S.x=B*.5+.5,S.y=z*.5*A+.5,f.push(S.x,S.y),u++}for(let U=0;U<i;U++){let P=b+U,F=D+U;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(a-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new At:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],r=[],a=[],o=new G,l=new se;for(let f=0;f<=t;f++){let u=f/t;i[f]=this.getTangentAt(u,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(_e(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,u))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(i[u],f*u)),a[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends Ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends Ks{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,f*=h,i(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Bu=new G,zu=new G,Wc=new Ph,Xc=new Ph,qc=new Ph,js=class extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(zu.subVectors(i[0],i[1]).add(i[0]),c=zu);let d=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Bu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),u<1e-4&&(u=v),g<1e-4&&(g=v),Wc.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,u,v,g),Xc.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,u,v,g),qc.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,u,v,g)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Xc.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),qc.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Cp(s,t){let e=1-s;return e*e*t}function Rp(s,t){return 2*(1-s)*s*t}function Pp(s,t){return s*s*t}function Rr(s,t,e,n){return Cp(s,t)+Rp(s,e)+Pp(s,n)}function Ip(s,t){let e=1-s;return e*e*e*t}function Lp(s,t){let e=1-s;return 3*e*e*s*t}function Np(s,t){return 3*(1-s)*s*s*t}function Dp(s,t){return s*s*s*t}function Pr(s,t,e,n,i){return Ip(s,t)+Lp(s,e)+Np(s,n)+Dp(s,i)}var Xr=class extends Ln{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,i.x,r.x,a.x,o.x),Pr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Ln{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,i.x,r.x,a.x,o.x),Pr(t,i.y,r.y,a.y,o.y),Pr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Ln{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Ln{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Ln{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,i.x,r.x,a.x),Rr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Ln{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,i.x,r.x,a.x),Rr(t,i.y,r.y,a.y),Rr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(ku(o,l.x,c.x,h.x,d.x),ku(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new At().fromArray(i))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:js,CubicBezierCurve:Xr,CubicBezierCurve3:Do,EllipseCurve:Ks,LineCurve:qr,LineCurve3:Uo,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:Jr}),Oo=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Fo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},$r=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Yr(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Xr(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ks(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ds=class extends $r{constructor(t){super(t),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new $r().fromJSON(i))}return this}};function Up(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Nd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=kp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let p=e;p<i;p+=e){let f=s[p],u=s[p+1];f<o&&(o=f),u<l&&(l=u),f>h&&(h=f),u>d&&(d=u)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Kr(r,a,e,o,l,c,0),a}function Nd(s,t,e,n,i){let r;if(i===Kp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vu(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vu(a/n|0,s[a],s[a+1],r);return r&&Qs(r,r.next)&&(Qr(r),r=r.next),r}function fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Qs(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Xp(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Op(s,n,i,r):Fp(s)){t.push(l.i,s.i,c.i),Qr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Bp(fs(s),t),Kr(s,t,e,n,i,r,2)):a===2&&zp(s,t,e,n,i,r):Kr(fs(s),t,e,n,i,r,1);break}}}function Fp(s){let t=s.prev,e=s,n=s.next;if(Ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),p=Math.max(i,r,a),f=Math.max(o,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=p&&u.y>=d&&u.y<=f&&Cr(i,o,r,l,a,c,u.x,u.y)&&Ve(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Op(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ve(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,p=a.y,f=Math.min(o,l,c),u=Math.min(h,d,p),v=Math.max(o,l,c),g=Math.max(h,d,p),m=jc(f,u,t,e,n),M=jc(v,g,t,e,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=M;){if(_.x>=f&&_.x<=v&&_.y>=u&&_.y<=g&&_!==i&&_!==a&&Cr(o,h,l,d,c,p,_.x,_.y)&&Ve(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=u&&y.y<=g&&y!==i&&y!==a&&Cr(o,h,l,d,c,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=u&&_.y<=g&&_!==i&&_!==a&&Cr(o,h,l,d,c,p,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=u&&y.y<=g&&y!==i&&y!==a&&Cr(o,h,l,d,c,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Bp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Qs(n,i)&&Ud(n,e,e.next,i)&&jr(n,i)&&jr(i,n)&&(t.push(n.i,e.i,i.i),Qr(e),Qr(e.next),e=s=i),e=e.next}while(e!==s);return fs(e)}function zp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zp(a,o)){let l=Fd(a,o);a=fs(a,a.next),l=fs(l,l.next),Kr(a,t,e,n,i,r,0),Kr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function kp(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Nd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Yp(c))}i.sort(Vp);for(let r=0;r<i.length;r++)e=Gp(i[r],e);return e}function Vp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Gp(s,t){let e=Hp(s,t);if(!e)return t;let n=Fd(e,s);return fs(n,n.next),fs(e,e.next)}function Hp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Qs(s,e))return e;do{if(Qs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);jr(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Wp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Wp(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function Xp(s,t,e,n){let i=s;do i.z===0&&(i.z=jc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qp(i)}function qp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function jc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Yp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Dd(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Cr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Dd(s,t,e,n,i,r,a,o)}function Zp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Jp(s,t)&&(jr(s,t)&&jr(t,s)&&$p(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||Qs(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qs(s,t){return s.x===t.x&&s.y===t.y}function Ud(s,t,e,n){let i=lo(Ve(s,t,e)),r=lo(Ve(s,t,n)),a=lo(Ve(e,n,s)),o=lo(Ve(e,n,t));return!!(i!==r&&a!==o||i===0&&oo(s,e,t)||r===0&&oo(s,n,t)||a===0&&oo(e,s,n)||o===0&&oo(e,t,n))}function oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lo(s){return s>0?1:s<0?-1:0}function Jp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function jr(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function $p(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Fd(s,t){let e=Qc(s.i,s.x,s.y),n=Qc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vu(s,t,e,n){let i=Qc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var th=class{static triangulate(t,e,n=2){return Up(t,e,n)}},jn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Gu(t),Hu(n,t);let a=t.length;e.forEach(Gu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Hu(n,e[l]);let o=th.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Hu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var tr=class s extends be{constructor(t=new ds([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:jp,_,y=!1,b,S,x,w;if(m){_=m.getSpacedPoints(h),y=!0,p=!1;let Z=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,Z),S=new G,x=new G,w=new G}p||(g=0,f=0,u=0,v=0);let R=o.extractPoints(c),A=R.shape,D=R.holes;!jn.isClockWise(A)&&(A=A.reverse());for(let Z=0,tt=D.length;Z<tt;Z++){let lt=D[Z];jn.isClockWise(lt)&&(D[Z]=lt.reverse())}function P(Z){let lt=10000000000000001e-36,Mt=Z[0];for(let mt=1;mt<=Z.length;mt++){let qt=mt%Z.length,Ht=Z[qt],re=Ht.x-Mt.x,ae=Ht.y-Mt.y,fe=re*re+ae*ae,q=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Mt.x),Math.abs(Mt.y)),Le=lt*q*q;if(fe<=Le){Z.splice(qt,1),mt--;continue}Mt=Ht}}P(A),D.forEach(P);let F=D.length,B=A;for(let Z=0;Z<F;Z++){let tt=D[Z];A=A.concat(tt)}function z(Z,tt,lt){return tt||ne("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(tt,lt)}let T=A.length;function L(Z,tt,lt){let Mt,mt,qt,Ht=Z.x-tt.x,re=Z.y-tt.y,ae=lt.x-Z.x,fe=lt.y-Z.y,q=Ht*Ht+re*re,Le=Ht*fe-re*ae;if(Math.abs(Le)>Number.EPSILON){let ce=Math.sqrt(q),xe=Math.sqrt(ae*ae+fe*fe),xt=tt.x-re/ce,Ne=tt.y+Ht/ce,Ft=lt.x-fe/xe,jt=lt.y+ae/xe,N=((Ft-xt)*fe-(jt-Ne)*ae)/(Ht*fe-re*ae);Mt=xt+Ht*N-Z.x,mt=Ne+re*N-Z.y;let E=Mt*Mt+mt*mt;if(E<=2)return new At(Mt,mt);qt=Math.sqrt(E/2)}else{let ce=!1;Ht>Number.EPSILON?ae>Number.EPSILON&&(ce=!0):Ht<-Number.EPSILON?ae<-Number.EPSILON&&(ce=!0):Math.sign(re)===Math.sign(fe)&&(ce=!0),ce?(Mt=-re,mt=Ht,qt=Math.sqrt(q)):(Mt=Ht,mt=re,qt=Math.sqrt(q/2))}return new At(Mt/qt,mt/qt)}let O=[];for(let Z=0,tt=B.length,lt=tt-1,Mt=Z+1;Z<tt;Z++,lt++,Mt++)lt===tt&&(lt=0),Mt===tt&&(Mt=0),O[Z]=L(B[Z],B[lt],B[Mt]);let Y=[],H,K=O.concat();for(let Z=0,tt=F;Z<tt;Z++){let lt=D[Z];H=[];for(let Mt=0,mt=lt.length,qt=mt-1,Ht=Mt+1;Mt<mt;Mt++,qt++,Ht++)qt===mt&&(qt=0),Ht===mt&&(Ht=0),H[Mt]=L(lt[Mt],lt[qt],lt[Ht]);Y.push(H),K=K.concat(H)}let ft;if(g===0)ft=jn.triangulateShape(B,D);else{let Z=[],tt=[];for(let lt=0;lt<g;lt++){let Mt=lt/g,mt=f*Math.cos(Mt*Math.PI/2),qt=u*Math.sin(Mt*Math.PI/2)+v;for(let Ht=0,re=B.length;Ht<re;Ht++){let ae=z(B[Ht],O[Ht],qt);Pt(ae.x,ae.y,-mt),Mt===0&&Z.push(ae)}for(let Ht=0,re=F;Ht<re;Ht++){let ae=D[Ht];H=Y[Ht];let fe=[];for(let q=0,Le=ae.length;q<Le;q++){let ce=z(ae[q],H[q],qt);Pt(ce.x,ce.y,-mt),Mt===0&&fe.push(ce)}Mt===0&&tt.push(fe)}}ft=jn.triangulateShape(Z,tt)}let W=ft.length,it=u+v;for(let Z=0;Z<T;Z++){let tt=p?z(A[Z],K[Z],it):A[Z];y?(x.copy(b.normals[0]).multiplyScalar(tt.x),S.copy(b.binormals[0]).multiplyScalar(tt.y),w.copy(_[0]).add(x).add(S),Pt(w.x,w.y,w.z)):Pt(tt.x,tt.y,0)}for(let Z=1;Z<=h;Z++)for(let tt=0;tt<T;tt++){let lt=p?z(A[tt],K[tt],it):A[tt];y?(x.copy(b.normals[Z]).multiplyScalar(lt.x),S.copy(b.binormals[Z]).multiplyScalar(lt.y),w.copy(_[Z]).add(x).add(S),Pt(w.x,w.y,w.z)):Pt(lt.x,lt.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){let tt=Z/g,lt=f*Math.cos(tt*Math.PI/2),Mt=u*Math.sin(tt*Math.PI/2)+v;for(let mt=0,qt=B.length;mt<qt;mt++){let Ht=z(B[mt],O[mt],Mt);Pt(Ht.x,Ht.y,d+lt)}for(let mt=0,qt=D.length;mt<qt;mt++){let Ht=D[mt];H=Y[mt];for(let re=0,ae=Ht.length;re<ae;re++){let fe=z(Ht[re],H[re],Mt);y?Pt(fe.x,fe.y+_[h-1].y,_[h-1].x+lt):Pt(fe.x,fe.y,d+lt)}}}vt(),kt();function vt(){let Z=i.length/3;if(p){let tt=0,lt=T*tt;for(let Mt=0;Mt<W;Mt++){let mt=ft[Mt];Jt(mt[2]+lt,mt[1]+lt,mt[0]+lt)}tt=h+g*2,lt=T*tt;for(let Mt=0;Mt<W;Mt++){let mt=ft[Mt];Jt(mt[0]+lt,mt[1]+lt,mt[2]+lt)}}else{for(let tt=0;tt<W;tt++){let lt=ft[tt];Jt(lt[2],lt[1],lt[0])}for(let tt=0;tt<W;tt++){let lt=ft[tt];Jt(lt[0]+T*h,lt[1]+T*h,lt[2]+T*h)}}n.addGroup(Z,i.length/3-Z,0)}function kt(){let Z=i.length/3,tt=0;ut(B,tt),tt+=B.length;for(let lt=0,Mt=D.length;lt<Mt;lt++){let mt=D[lt];ut(mt,tt),tt+=mt.length}n.addGroup(Z,i.length/3-Z,1)}function ut(Z,tt){let lt=Z.length;for(;--lt>=0;){let Mt=lt,mt=lt-1;mt<0&&(mt=Z.length-1);for(let qt=0,Ht=h+g*2;qt<Ht;qt++){let re=T*qt,ae=T*(qt+1),fe=tt+Mt+re,q=tt+mt+re,Le=tt+mt+ae,ce=tt+Mt+ae;St(fe,q,Le,ce)}}}function Pt(Z,tt,lt){l.push(Z),l.push(tt),l.push(lt)}function Jt(Z,tt,lt){Xt(Z),Xt(tt),Xt(lt);let Mt=i.length/3,mt=M.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);$t(mt[0]),$t(mt[1]),$t(mt[2])}function St(Z,tt,lt,Mt){Xt(Z),Xt(tt),Xt(Mt),Xt(tt),Xt(lt),Xt(Mt);let mt=i.length/3,qt=M.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);$t(qt[0]),$t(qt[1]),$t(qt[3]),$t(qt[1]),$t(qt[2]),$t(qt[3])}function Xt(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function $t(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fo[i.type]().fromJSON(i)),new s(n,t.options)}},jp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new At(r,a),new At(o,l),new At(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[i*3],f=t[i*3+1],u=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new At(a,1-l),new At(c,1-d),new At(p,1-u),new At(v,1-m)]:[new At(o,1-l),new At(h,1-d),new At(f,1-u),new At(g,1-m)]}};function Qp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ei=class s extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,p=e/l,f=[],u=[],v=[],g=[];for(let m=0;m<h;m++){let M=m*p-a;for(let _=0;_<c;_++){let y=_*d-r;u.push(y,-M,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+c*m,y=M+c*(m+1),b=M+1+c*(m+1),S=M+1+c*m;f.push(_,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ta=class s extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new G,p=new G,f=[],u=[],v=[],g=[];for(let m=0;m<=n;m++){let M=[],_=m/n,y=a+_*o,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=i+R*r;d.x=-S*Math.cos(A),d.y=b,d.z=S*Math.sin(A),u.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(R+x,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let _=h[m][M+1],y=h[m][M],b=h[m+1][M],S=h[m+1][M+1];(m!==0||a>0)&&f.push(_,y,S),(m!==n-1||l<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ea=class s extends be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],p=new G,f=new G,u=new G;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let M=m/i*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),u.subVectors(f,p).normalize(),h.push(u.x,u.y,u.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,M=(i+1)*(v-1)+g-1,_=(i+1)*(v-1)+g,y=(i+1)*v+g;l.push(m,M,y),l.push(M,_,y)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var na=class s extends be{constructor(t=new Zr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new At,h=new G,d=[],p=[],f=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(f,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),m()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],b=a.binormals[_];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,w=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+w*b.x,l.y=R*y.y+w*b.y,l.z=R*y.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=i;y++){let b=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),x=(i+1)*_+y,w=(i+1)*(_-1)+y;u.push(b,S,w),u.push(S,x,w)}}function M(){for(let _=0;_<=e;_++)for(let y=0;y<=i;y++)c.x=_/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Wu(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Wu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function hn(s){let t={};for(let e=0;e<s.length;e++){let n=xs(s[e]);for(let i in n)t[i]=n[i]}return t}function Wu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function tm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ih(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Od={clone:xs,merge:hn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new At().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new se().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zo=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ko=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Zi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Zi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-n;break;case $c:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,l=2*n-e;break;case $c:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,u=(n-e)/(i-e),v=u*u,g=v*u,m=-p*g+2*p*v-p*u,M=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*u+1,_=(-1-f)*g+(1.5+f)*v+.5*u,y=f*g-f*v;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+M*a[c+b]+_*a[l+b]+y*a[d+b];return r}},Go=class extends Zi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Ho=class extends Zi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends Zi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-e)/(i-e),v=1-u;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*u;return r}let p=o*2,f=t-1;for(let u=0;u!==o;++u){let v=a[c+u],g=a[l+u],m=f*p+u*2,M=d[m],_=d[m+1],y=t*p+u*2,b=h[y],S=h[y+1],x=sm(n,e,M,b,i);r[u]=Bd(x,v,_,S,g)}return r}};function Bd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function im(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function sm(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Bd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=im(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),co(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;co(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;co(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&sp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,p=d-n,f=d+n;for(let u=0;u!==n;++u){let v=e[d+u];if(v!==e[p+u]||v!==e[f+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Xu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function qu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=To;var Ji=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ir;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};Xo.prototype.ValueTypeName="color";var qo=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};qo.prototype.ValueTypeName="number";var Yo=class extends Zi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},ia=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Nn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ir;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],u=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new Jo,$o=class{constructor(t){this.manager=t!==void 0?t:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=new G,uo=new Ce,li=new G,sa=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ho,uo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Wi=new G,Yu=new At,Zu=new At,gn=class extends sa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,Zu),e.subVectors(Zu,Yu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ki=class extends sa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var di=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ws=-90,Xs=1,er=class extends Qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Ws,Xs,t,e);i.layers=this.layers,this.add(i);let r=new gn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new gn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new gn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let l=new gn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new gn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ko=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",rm=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",am="[^"+Lh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Nh),lm=/(WCOD+)?/.source.replace("WCOD",am),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),um=new RegExp("^"+om+lm+cm+hm+"$"),dm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],eh=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(e.objectIndex)||fo.includes(i)||fo.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=eh;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Dh(s,t,e,n){let i=fm(n);switch(e){case Sh:return s*t;case rr:return s*t/i.components*i.byteLength;case nl:return s*t/i.components*i.byteLength;case Qi:return s*t*2/i.components*i.byteLength;case il:return s*t*2/i.components*i.byteLength;case bh:return s*t*3/i.components*i.byteLength;case Ze:return s*t*4/i.components*i.byteLength;case sl:return s*t*4/i.components*i.byteLength;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(s,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ul:case fa:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ll:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pa:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(s){switch(s){case We:case vh:return{byteLength:1,components:1};case sr:case _h:case Un:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Dn:case Qo:case vn:return{byteLength:4,components:1};case yh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lf(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mm(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let d=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,d);else{p.sort(i);let f=0;for(let u=1;u<p.length;u++){let v=p[f],g=p[u];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,p[f]=g)}p.length=f+1;for(let u=0,v=p.length;u<v;u++){let g=p[u];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:_m,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Em,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:zm,defaultnormal_vertex:km,displacementmap_pars_vertex:Vm,displacementmap_vertex:Gm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:o0,envmap_vertex:Km,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:b0,map_particle_fragment:w0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:E0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:N0,normal_fragment_maps:D0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:G0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:_g,cube_frag:yg,depth_vert:Mg,depth_frag:Sg,distance_vert:bg,distance_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Eg,linedashed_frag:Cg,meshbasic_vert:Rg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Ng,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:kg,meshtoon_vert:Vg,meshtoon_frag:Gg,points_vert:Hg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Zg},xa=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ps});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=He),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new ue(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(s,t,e){return new xa(s,{minFilter:bn,generateMipmaps:t,type:Un,colorSpace:cs,depthBuffer:e})}function lr(s,t,e){return new de({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:rn,blending:ps,depthTest:!1,depthWrite:!1})}function kd(s){return lr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(s){return lr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jg=256,Gd=256,$g=512,Oh=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ul(6/r),16),Jg),o=Math.min(2*a,Gd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=He);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Di||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ul(i),Gd),$g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},xi={basic:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:hn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:hn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:hn([Bt.points,Bt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:hn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:hn([Bt.common,Bt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:hn([Bt.sprite,Bt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:hn([Bt.common,Bt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:hn([Bt.lights,Bt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};xi.physical={uniforms:hn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Fl={r:0,b:0,g:0},jg=new se,cf=new le;cf.set(-1,0,0,0,1,0,0,0,1);function Qg(s,t,e,n,i,r){let a=new ye(0),o=i===!0?0:1,l,c,h=null,d=0,p=null,f=new WeakMap,u=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Di||x===ji||x===oa||x===la)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(b):S=t.get(S)}return S}function g(b){let S=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new Oh(s)),x.renderTarget=u.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(b){let S=!1,x=v(b);x===null?_(a,o):x&&x.isColor&&(_(x,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(b,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ue(new Yi(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:xs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ee,(h!==x||d!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ue(new ei(2,2),new de({name:"BackgroundMaterial",uniforms:xs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function _(b,S){b.getRGB(Fl,Ih(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,_(a,o)},render:m,addToRenderList:M,dispose:y}}function tx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(D,U,P,F,B){let z=!1,T=d(D,F,P,U);r!==T&&(r=T,c(r.object)),z=f(D,F,P,B),z&&u(D,F,P,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(D,U,P,F),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,U,P,F){let B=F.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let T=D.isInstancedMesh===!0?D.id:0,L=z[T];L===void 0&&(L={},z[T]=L);let O=L[P.id];O===void 0&&(O={},L[P.id]=O);let Y=O[B];return Y===void 0&&(Y=p(l()),O[B]=Y),Y}function p(D){let U=[],P=[],F=[];for(let B=0;B<e;B++)U[B]=0,P[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,U,P,F){let B=r.attributes,z=U.attributes,T=0,L=P.getAttributes();for(let O in L)if(L[O].location>=0){let H=B[O],K=z[O];if(K===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),H===void 0||H.attribute!==K||K&&H.data!==K.data)return!0;T++}return r.attributesNum!==T||r.index!==F}function u(D,U,P,F){let B={},z=U.attributes,T=0,L=P.getAttributes();for(let O in L)if(L[O].location>=0){let H=z[O];H===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(H=D.instanceColor));let K={};K.attribute=H,H&&H.data&&(K.data=H.data),B[O]=K,T++}r.attributes=B,r.attributesNum=T,r.index=F}function v(){let D=r.newAttributes;for(let U=0,P=D.length;U<P;U++)D[U]=0}function g(D){m(D,0)}function m(D,U){let P=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;P[D]=1,F[D]===0&&(s.enableVertexAttribArray(D),F[D]=1),B[D]!==U&&(s.vertexAttribDivisor(D,U),B[D]=U)}function M(){let D=r.newAttributes,U=r.enabledAttributes;for(let P=0,F=U.length;P<F;P++)U[P]!==D[P]&&(s.disableVertexAttribArray(P),U[P]=0)}function _(D,U,P,F,B,z,T){T===!0?s.vertexAttribIPointer(D,U,P,B,z):s.vertexAttribPointer(D,U,P,F,B,z)}function y(D,U,P,F){v();let B=F.attributes,z=P.getAttributes(),T=U.defaultAttributeValues;for(let L in z){let O=z[L];if(O.location>=0){let Y=B[L];if(Y===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let H=Y.normalized,K=Y.itemSize,ft=t.get(Y);if(ft===void 0)continue;let W=ft.buffer,it=ft.type,vt=ft.bytesPerElement,kt=it===s.INT||it===s.UNSIGNED_INT||Y.gpuType===Qo;if(Y.isInterleavedBufferAttribute){let ut=Y.data,Pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Jt=Y.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let St=0;St<O.locationSize;St++)m(O.location+St,ut.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<O.locationSize;St++)g(O.location+St);s.bindBuffer(s.ARRAY_BUFFER,W);for(let St=0;St<O.locationSize;St++)_(O.location+St,K/O.locationSize,it,H,Pt*vt,(Jt+K/O.locationSize*St)*vt,kt)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut,Y.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ut=0;ut<O.locationSize;ut++)_(O.location+ut,K/O.locationSize,it,H,K*vt,K/O.locationSize*ut*vt,kt)}}else if(T!==void 0){let H=T[L];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(O.location,H);break;case 3:s.vertexAttrib3fv(O.location,H);break;case 4:s.vertexAttrib4fv(O.location,H);break;default:s.vertexAttrib1fv(O.location,H)}}}}M()}function b(){R();for(let D in n){let U=n[D];for(let P in U){let F=U[P];for(let B in F){let z=F[B];for(let T in z)h(z[T].object),delete z[T];delete F[B]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let P in U){let F=U[P];for(let B in F){let z=F[B];for(let T in z)h(z[T].object),delete z[T];delete F[B]}}delete n[D.id]}function x(D){for(let U in n){let P=n[U];for(let F in P){let B=P[F];if(B[D.id]===void 0)continue;let z=B[D.id];for(let T in z)h(z[T].object),delete z[T];delete B[D.id]}}}function w(D){for(let U in n){let P=n[U],F=D.isInstancedMesh===!0?D.id:0,B=P[F];if(B!==void 0){for(let z in B){let T=B[z];for(let L in T)h(T[L].object),delete T[L];delete B[z]}delete P[F],Object.keys(P).length===0&&delete n[U]}}}function R(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function ex(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Ze&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==We&&x!==vn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:b,samples:S}}function ix(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Kn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||i;return i=p,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let u=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||u===null||u.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,_=M*4,y=m.clippingState||null;l.value=y,y=h(u,p,_,f);for(let b=0;b!==_;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,f,u){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,u!==!0||g===null){let m=f+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Hd=256,sx=3,rx=20,hf=256,uf=16,ax=3,ox=new G,lx=new ye,kl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(lx));let g=new er(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=u,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,Ul(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===ji?this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-sx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cx(),this._integrationMaterial=hx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-ax)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ux());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function cx(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function hx(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function ux(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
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
	`)}function dx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===oa||f===la)if(t.has(p)){let u=t.get(p).texture;return o(u,p.mapping)}else{let u=p.image;if(u&&u.height>0){let v=new xa(u.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,u=f===oa||f===la,v=f===Di||f===ji;if(u||v){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new kl(s)),g=u?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return u&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new kl(s)),g=u?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,f){return f===oa?p.mapping=Di:f===la&&(p.mapping=ji),p}function l(p){let f=0,u=6;for(let v=0;v<u;v++)p[v]!==void 0&&f++;return f===u}function c(p){let f=p.target;f.removeEventListener("dispose",c);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function fx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ci("WebGLRenderer: "+n+" extension not supported."),i}}}function px(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(u=>delete i[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id],a.unregister(u);let v=r.get(u);v&&(t.remove(v),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(u){let v=u.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(u){let v=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,_=g.count>=65535?zr:Br,y=new _(Math.ceil(M/3)*6,1),b=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,R=0;w<M;w+=3){let A=x[w+0],D=x[w+1],U=x[w+2];b[R++]=A,b[R++]=D,b[R++]=D,b[R++]=U,b[R++]=U,b[R++]=A}}else{m=g.version;for(let x=0,w=0;x<M;x+=3){let R=x+0,A=x+1,D=x+2;b[w++]=R,b[w++]=A,b[w++]=A,b[w++]=D,b[w++]=D,b[w++]=R}}y.version=m;let S=r.get(u);S&&t.remove(S),r.set(u,y)}function p(u){let v=r.get(u);if(v){let g=u.index;g!==null&&v.version<g.version&&d(u)}else d(u);return r.get(u)}function f(){for(let u in i){let v=i[u].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function mx(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,d*a,f),e.update(p,n,f))}function h(d,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=p[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xx(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;f===!0&&(_=1),u===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*d),x=new Ur(S,y,b,d);x.type=vn,x.needsUpdate=!0;let w=_*4;for(let A=0;A<d;A++){let D=g[A],U=m[A],P=M[A],F=y*b*4*A;for(let B=0;B<D.count;B++){let z=B*w;f===!0&&(i.fromBufferAttribute(D,B),S[F+z+0]=i.x,S[F+z+1]=i.y,S[F+z+2]=i.z,S[F+z+3]=0),u===!0&&(i.fromBufferAttribute(U,B),S[F+z+4]=i.x,S[F+z+5]=i.y,S[F+z+6]=i.z,S[F+z+7]=0),v===!0&&(i.fromBufferAttribute(P,B),S[F+z+8]=i.x,S[F+z+9]=i.y,S[F+z+10]=i.z,S[F+z+11]=P.itemSize===4?i.w:1)}}p={count:d,texture:x,size:new At(y,b)},n.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let u=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function vx(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _x={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function yx(s,t,e,n,i,r){let a=new sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ue(h,d),f=new Ki(-1,1,1,-1,0,1),u=null,v=null,g=!1,m,M=null,_=[],y=!1,b=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<_.length;w++){let R=_[w];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,w=a.height;_.length>0&&o===null&&(o=new sn(x,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new sn(x,w,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&_.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ti(x,w),r===!0&&(c.format=mi,c.type=gs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<_.length;A++){let D=_[A];D.setSize&&D.setSize(x,w),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===pi&&_.length===0)return!1;if(M=x,x!==null){let w=x.width,R=x.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let R=a,A=o;for(let D=0;D<_.length;D++){let U=_[D];U.enabled!==!1&&(U.render(S,A,R,w),U.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(u!==S.outputColorSpace||v!==S.toneMapping){u=S.outputColorSpace,v=S.toneMapping,d.defines={},Me.getTransfer(u)===Ee&&(d.defines.SRGB_TRANSFER="");let D=_x[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(M),S.render(p,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var df=new xn,ff=new ti(1,1),pf=new Hr(1),mf=new Ur,gf=new Ro,xf=new Gr,Wd=[],Xd=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function cr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Wd[i];if(r===void 0&&(r=new Float32Array(i),Wd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function tn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function en(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Gl(s,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Mx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2fv(this.addr,t),en(e,t)}}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;s.uniform3fv(this.addr,t),en(e,t)}}function wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4fv(this.addr,t),en(e,t)}}function Tx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Zd.set(n),s.uniformMatrix2fv(this.addr,!1,Zd),en(e,n)}}function Ax(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Yd.set(n),s.uniformMatrix3fv(this.addr,!1,Yd),en(e,n)}}function Ex(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;qd.set(n),s.uniformMatrix4fv(this.addr,!1,qd),en(e,n)}}function Cx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2iv(this.addr,t),en(e,t)}}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3iv(this.addr,t),en(e,t)}}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4iv(this.addr,t),en(e,t)}}function Lx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2uiv(this.addr,t),en(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3uiv(this.addr,t),en(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4uiv(this.addr,t),en(e,t)}}function Hl(s){return s.version===0&&(s.compareFunction=Eh,s.needsUpdate=!0),s}function Fx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Hl(ff):r=df,e.setTexture2D(t||r,i)}function Ox(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gf,i)}function Bx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Hl(pf):r=xf,e.setTextureCube(t||r,i)}function zx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mf,i)}function kx(s){switch(s){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Nx;case 36295:return Dx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}function Vx(s,t){s.uniform1fv(this.addr,t)}function Gx(s,t){let e=cr(t,this.size,2);s.uniform2fv(this.addr,e)}function Hx(s,t){let e=cr(t,this.size,3);s.uniform3fv(this.addr,e)}function Wx(s,t){let e=cr(t,this.size,4);s.uniform4fv(this.addr,e)}function Xx(s,t){let e=cr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function qx(s,t){let e=cr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Yx(s,t){let e=cr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Zx(s,t){s.uniform1iv(this.addr,t)}function Jx(s,t){s.uniform2iv(this.addr,t)}function $x(s,t){s.uniform3iv(this.addr,t)}function Kx(s,t){s.uniform4iv(this.addr,t)}function jx(s,t){s.uniform1uiv(this.addr,t)}function Qx(s,t){s.uniform2uiv(this.addr,t)}function tv(s,t){s.uniform3uiv(this.addr,t)}function ev(s,t){s.uniform4uiv(this.addr,t)}function nv(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Hl(ff):a=df;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function iv(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gf,r[a])}function sv(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Hl(pf):a=xf;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function rv(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mf,r[a])}function av(s){switch(s){case 5126:return Vx;case 35664:return Gx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=av(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Jd(s,t){s.seq.push(t),s.map[t.id]=t}function ov(s,t,e){let n=s.name,i=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Jd(e,c===void 0?new Bh(o,s,t):new zh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new kh(o),Jd(e,d)),e=d}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ov(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function $d(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var lv=37297,cv=0;function hv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kd=new le;function uv(s){Me._getMatrix(Kd,Me.workingColorSpace,s);let t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case Lr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hv(s.getShaderSource(t),o)}else return r}function dv(s,t){let e=uv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fv={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[dh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function pv(s,t){let e=fv[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new G;function mv(){Me.getLuminanceCoefficients(Ol);let s=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function xv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ga(s){return s!==""}function Qd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(s){return s.replace(_v,yv)}function yv(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(s){return s.replace(Mv,Sv)}function Sv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var bv={[ra]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function wv(s){return bv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tv={[ji]:"ENVMAP_MODE_REFRACTION"};function Av(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[lh]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function Cv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[s.combine]||"ENVMAP_BLENDING_NONE"}function Rv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Av(e),d=Cv(e),p=gv(e),f=xv(r),u=i.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(v=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?pe.tonemapping_pars_fragment:"",e.toneMapping!==pi?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=Vh(a),a=Qd(a,e),a=tf(a,e),o=Vh(o),o=Qd(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Se?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Se?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+v+a,_=m+g+o,y=$d(i,i.VERTEX_SHADER,M),b=$d(i,i.FRAGMENT_SHADER,_);i.attachShader(u,y),i.attachShader(u,b),e.index0AttributeName!==void 0?i.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function S(A){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(u)||"",U=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(b)||"",F=D.trim(),B=U.trim(),z=P.trim(),T=!0,L=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(T=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,y,b);else{let O=jd(i,y,"vertex"),Y=jd(i,b,"fragment");ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+O+`
`+Y)}else F!==""?ie("WebGLProgram: Program Info Log:",F):(B===""||z==="")&&(L=!1);L&&(A.diagnostics={runnable:T,programLog:F,vertexShader:{log:B,prefix:v},fragmentShader:{log:z,prefix:g}})}i.deleteShader(y),i.deleteShader(b),x=new or(i,u),w=vv(i,u)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(u,lv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=b,this}var Pv=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hh(t),e.set(t,n)),n}},Hh=class{constructor(t){this.id=Pv++,this.code=t,this.usedTimes=0}};function Iv(s){return s===Qi||s===fa||s===pa}function Lv(s,t,e,n,i,r){let a=new Fr,o=new Gh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,w,R,A,D,U){let P=A.fog,F=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,T=t.get(x.envMap||B,z),L=p[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=Y!==void 0?Y.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let ft,W,it,vt;if(L){let wt=xi[L];ft=wt.vertexShader,W=wt.fragmentShader}else{ft=x.vertexShader,W=x.fragmentShader;let wt=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,wt,he),it=wt.id,vt=he.id}let kt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,Jt=D.isBatchedMesh===!0,St=!!x.map,Xt=!!x.matcap,$t=!!T,Z=$t&&T.isPMREMTexture===!0,tt=!!x.aoMap,lt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,qt=!!x.displacementMap,Ht=!!x.emissiveMap,re=!!x.metalnessMap,ae=!!x.roughnessMap,fe=x.anisotropy>0,q=x.clearcoat>0,Le=x.diffuseRoughness>0,ce=x.dispersion>0,xe=x.retroreflectivity>0,xt=x.iridescence>0,Ne=x.sheen>0,Ft=x.transmission>0,jt=fe&&!!x.anisotropyMap,N=q&&!!x.clearcoatMap,E=q&&!!x.clearcoatNormalMap,$=q&&!!x.clearcoatRoughnessMap,pt=Le&&!!x.diffuseRoughnessMap,nt=xt&&!!x.iridescenceMap,_t=xt&&!!x.iridescenceThicknessMap,gt=Ne&&!!x.sheenColorMap,rt=Ne&&!!x.sheenRoughnessMap,at=!!x.specularMap,Et=!!x.specularColorMap,Ct=!!x.specularIntensityMap,V=Ft&&!!x.transmissionMap,ot=Ft&&!!x.thicknessMap,dt=!!x.gradientMap,yt=!!x.alphaMap,bt=x.alphaTest>0,Dt=!!x.alphaHash,Qt=!!x.extensions,ht=pi;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ht=s.toneMapping);let oe=Z?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,Gt={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:W,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Jt,batchingColor:Jt&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:St,matcap:Xt,envMap:$t,envMapMode:$t&&T.mapping,envMapPMREM:Z,envMapMaxLod:Z?oe.length-1:null,envMapSize:Z?oe[0].width:null,aoMap:tt,lightMap:lt,bumpMap:Mt,normalMap:mt,displacementMap:qt,emissiveMap:Ht,normalMapObjectSpace:mt&&x.normalMapType===yd,normalMapTangentSpace:mt&&x.normalMapType===wh,packedNormalMap:mt&&x.normalMapType===wh&&Iv(x.normalMap.format),metalnessMap:re,roughnessMap:ae,anisotropy:fe,anisotropyMap:jt,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:Le,diffuseRoughnessMap:pt,dispersion:ce,retroreflection:xe,iridescence:xt,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:Ne,sheenColorMap:gt,sheenRoughnessMap:rt,specularMap:at,specularColorMap:Et,specularIntensityMap:Ct,transmission:Ft,transmissionMap:V,thicknessMap:ot,gradientMap:dt,opaque:x.transparent===!1&&x.blending===ir&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:bt,alphaHash:Dt,combine:x.combine,mapUv:St&&f(x.map.channel),aoMapUv:tt&&f(x.aoMap.channel),lightMapUv:lt&&f(x.lightMap.channel),bumpMapUv:Mt&&f(x.bumpMap.channel),normalMapUv:mt&&f(x.normalMap.channel),displacementMapUv:qt&&f(x.displacementMap.channel),emissiveMapUv:Ht&&f(x.emissiveMap.channel),metalnessMapUv:re&&f(x.metalnessMap.channel),roughnessMapUv:ae&&f(x.roughnessMap.channel),anisotropyMapUv:jt&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(x.sheenRoughnessMap.channel),specularMapUv:at&&f(x.specularMap.channel),specularColorMapUv:Et&&f(x.specularColorMap.channel),specularIntensityMapUv:Ct&&f(x.specularIntensityMap.channel),transmissionMapUv:V&&f(x.transmissionMap.channel),thicknessMapUv:ot&&f(x.thicknessMap.channel),alphaMapUv:yt&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(mt||fe),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(St||yt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:K,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:St&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ge,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let w=p[x.type],R;if(w){let A=xi[w];R=Od.clone(A.uniforms)}else R=x.uniforms;return R}function _(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Rv(s,w,x,i),c.push(R),h.set(w,R)),R}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function S(){o.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function Nv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Dv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function sf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,u,v,g,m){let M=s[t];return M===void 0?(M={id:p.id,object:p,geometry:f,material:u,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:g,group:m},s[t]=M):(M.id=p.id,M.object=p,M.geometry=f,M.material=u,M.materialVariant=a(p),M.groupOrder=v,M.renderOrder=p.renderOrder,M.z=g,M.group=m),t++,M}function l(p,f,u,v,g,m,M){M.reversedDepth===!0&&(g=-g);let _=o(p,f,u,v,g,m);u.transmission>0?n.push(_):u.transparent===!0?i.push(_):e.push(_)}function c(p,f,u,v,g,m){let M=o(p,f,u,v,g,m);u.transmission>0?n.unshift(M):u.transparent===!0?i.unshift(M):e.unshift(M)}function h(p,f){e.length>1&&e.sort(p||Dv),n.length>1&&n.sort(f||sf),i.length>1&&i.sort(f||sf)}function d(){for(let p=t,f=s.length;p<f;p++){let u=s[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Uv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new rf,s.set(n,[a])):i>=r.length?(a=new rf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ye};break;case"SpotLight":e={position:new G,direction:new G,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Ov(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Bv=0;function zv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function kv(s){let t=new Fv,e=Ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new se,a=new se;function o(c){let h=0,d=0,p=0,f=0,u=0,v=0,g=0,m=0,M=0,_=0,y=0,b=0,S=0,x=0,w=0,R=0;c.sort(zv);for(let D=0,U=c.length;D<U;D++){let P=c[D],F=P.color,B=P.intensity,z=P.distance,T=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Qi?T=P.shadow.map.texture:T=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*B,d+=F.g*B,p+=F.b*B;else if(P.isSunLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[u]=Y,n.sunShadowMap[u]=T;let H=O.getViewportCount();for(let K=0;K<H;K++)n.sunShadowMatrix[v+K]=O.getMatrix(K),n.sunShadowCascade[v+K]=O._cascadeData[K];v+=H,u++}n.sun[f]=L,f++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=T,n.directionalShadowMatrix[g]=P.shadow.matrix,b++}n.directional[g]=L,g++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(F).multiplyScalar(B),L.distance=z,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[M]=L;let O=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,O.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[M]=O.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=T,x++}M++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(F).multiplyScalar(B),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=L,_++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=T,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=L,m++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(B),L.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[y]=L,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==M||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==u||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=m,n.hemi.length=y,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=M,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=u,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=w,n.version=Bv++)}function l(c,h){let d=0,p=0,f=0,u=0,v=0,g=0,m=h.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let y=c[M];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(y.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function af(s){let t=new kv(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new af(s),t.set(i,[o])):r>=a.length?(o=new af(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`,Wv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Xv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],of=new se,ma=new G,Fh=new G;function qv(s,t,e){let n=new Ni,i=new At,r=new At,a=new we,o=new zo,l=new ko,c={},h=e.maxTextureSize,d={[fi]:rn,[rn]:fi,[ge]:ge},p=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Gv,fragmentShader:Hv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let u=new be;u.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(u,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let m=this.type;this.render=function(S,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ku&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ps),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=S.length;F<B;F++){let z=S[F],T=z.shadow;if(T===void 0){ie("WebGLShadowMap:",z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let L=T.getFrameExtents();i.multiply(L),r.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/L.x),i.x=r.x*L.x,T.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/L.y),i.y=r.y*L.y,T.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(T.camera._reversedDepth=O,T.map===null||P===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===nr){if(z.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new sn(i.x,i.y,{format:Qi,type:Un,minFilter:He,magFilter:He,generateMipmaps:!1}),T.map.texture.name=z.name+".shadowMap",T.map.depthTexture=new ti(i.x,i.y,vn),T.map.depthTexture.name=z.name+".shadowMapDepth",T.map.depthTexture.format=hi,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Re,T.map.depthTexture.magFilter=Re}else z.isPointLight?(T.map=new xa(i.x),T.map.depthTexture=new Hr(i.x,Dn)):(T.map=new sn(i.x,i.y),T.map.depthTexture=new ti(i.x,i.y,Dn)),T.map.depthTexture.name=z.name+".shadowMap",T.map.depthTexture.format=hi,this.type===ra?(T.map.depthTexture.compareFunction=O?Ah:Th,T.map.depthTexture.minFilter=He,T.map.depthTexture.magFilter=He):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Re,T.map.depthTexture.magFilter=Re);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==i.x||T.map.height!==i.y)&&T.map.setSize(i.x,i.y);let Y=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();z.isPointLight!==!0&&T.updateMatrices(z,w);let H=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:w.layers;for(let K=0;K<Y;K++){let ft=T.getCamera(K);if(z.isPointLight){let W=T.camera,it=T.matrix,vt=z.distance||W.far;vt!==W.far&&(W.far=vt,W.updateProjectionMatrix()),ma.setFromMatrixPosition(z.matrixWorld),W.position.copy(ma),Fh.copy(W.position),Fh.add(Wv[K]),W.up.copy(Xv[K]),W.lookAt(Fh),W.updateMatrixWorld(),it.makeTranslation(-ma.x,-ma.y,-ma.z),of.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T._frustum.setFromProjectionMatrix(of,W.coordinateSystem,W.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)s.setRenderTarget(T.map,K),s.clear();else{K===0&&(s.setRenderTarget(T.map),s.clear());let W=T.getViewport(K);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a)}n=T.getFrustum(K),y(x,w,ft,z,H,this.type)}T.isPointLightShadow!==!0&&this.type===nr&&M(T,w),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,D)};function M(S,x){let w=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(i.x,i.y,{format:Qi,type:Un}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,w,p,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,w,f,v,null)}function _(S,x,w,R){let A=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,P=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let B=F[P];B===void 0&&(B=A.clone(),F[P]=B,x.addEventListener("dispose",b)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,R===nr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=w}return A}function y(S,x,w,R,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===nr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let F=t.update(S),B=S.material;if(Array.isArray(B)){let z=F.groups;for(let T=0,L=z.length;T<L;T++){let O=z[T],Y=B[O.materialIndex];if(Y&&Y.visible){let H=_(S,Y,R,D);S.onBeforeShadow(s,S,x,w,F,H,O),s.renderBufferDirect(w,null,F,H,S,O),S.onAfterShadow(s,S,x,w,F,H,O)}}}else if(B.visible){let z=_(S,B,R,D);S.onBeforeShadow(s,S,x,w,F,z,null),s.renderBufferDirect(w,null,F,z,S,null),S.onAfterShadow(s,S,x,w,F,z,null)}}let P=S.children;for(let F=0,B=P.length;F<B;F++)y(P[F],x,w,R,A,D)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let R=c[w],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Yv(s,t){function e(){let V=!1,ot=new we,dt=null,yt=new we(0,0,0,0);return{setMask:function(bt){dt!==bt&&!V&&(s.colorMask(bt,bt,bt,bt),dt=bt)},setLocked:function(bt){V=bt},setClear:function(bt,Dt,Qt,ht,oe){oe===!0&&(bt*=ht,Dt*=ht,Qt*=ht),ot.set(bt,Dt,Qt,ht),yt.equals(ot)===!1&&(s.clearColor(bt,Dt,Qt,ht),yt.copy(ot))},reset:function(){V=!1,dt=null,yt.set(-1,0,0,0)}}}function n(){let V=!1,ot=!1,dt=null,yt=null,bt=null;return{setReversed:function(Dt){if(ot!==Dt){let Qt=t.get("EXT_clip_control");Dt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ot=Dt;let ht=bt;bt=null,this.setClear(ht)}},getReversed:function(){return ot},setTest:function(Dt){Dt?ut(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(Dt){dt!==Dt&&!V&&(s.depthMask(Dt),dt=Dt)},setFunc:function(Dt){if(ot&&(Dt=Id[Dt]),yt!==Dt){switch(Dt){case go:s.depthFunc(s.NEVER);break;case xo:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case Mo:s.depthFunc(s.GREATER);break;case So:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Dt}},setLocked:function(Dt){V=Dt},setClear:function(Dt){bt!==Dt&&(bt=Dt,ot&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){V=!1,dt=null,yt=null,bt=null,ot=!1}}}function i(){let V=!1,ot=null,dt=null,yt=null,bt=null,Dt=null,Qt=null,ht=null,oe=null;return{setTest:function(Gt){V||(Gt?ut(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(Gt){ot!==Gt&&!V&&(s.stencilMask(Gt),ot=Gt)},setFunc:function(Gt,wt,he){(dt!==Gt||yt!==wt||bt!==he)&&(s.stencilFunc(Gt,wt,he),dt=Gt,yt=wt,bt=he)},setOp:function(Gt,wt,he){(Dt!==Gt||Qt!==wt||ht!==he)&&(s.stencilOp(Gt,wt,he),Dt=Gt,Qt=wt,ht=he)},setLocked:function(Gt){V=Gt},setClear:function(Gt){oe!==Gt&&(s.clearStencil(Gt),oe=Gt)},reset:function(){V=!1,ot=null,dt=null,yt=null,bt=null,Dt=null,Qt=null,ht=null,oe=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},p={},f=new WeakMap,u=[],v=null,g=!1,m=null,M=null,_=null,y=null,b=null,S=null,x=null,w=new ye(0,0,0),R=0,A=!1,D=null,U=null,P=null,F=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,L=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(O)[1]),T=L>=1):O.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),T=L>=2);let Y=null,H={},K=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),W=new we().fromArray(K),it=new we().fromArray(ft);function vt(V,ot,dt,yt){let bt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(V,Dt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<dt;Qt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(ot+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return Dt}let kt={};kt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Ys),mt(!1),qt(ih),ut(s.CULL_FACE),lt(ps);function ut(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Pt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Jt(V,ot){return V===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===ot&&p[s.READ_FRAMEBUFFER]===ot?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ot),p[s.DRAW_FRAMEBUFFER]=ot,p[s.READ_FRAMEBUFFER]=ot,!0):p[V]===ot?!1:(s.bindFramebuffer(V,ot),p[V]=ot,!0)}function St(V){return V===s.FRAMEBUFFER&&(V=s.DRAW_FRAMEBUFFER),p[V]||null}function Xt(V,ot){let dt=u,yt=!1;if(V){dt=f.get(ot),dt===void 0&&(dt=[],f.set(ot,dt));let bt=V.textures;if(dt.length!==bt.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,Qt=bt.length;Dt<Qt;Dt++)dt[Dt]=s.COLOR_ATTACHMENT0+Dt;dt.length=bt.length,yt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(dt)}function $t(V){return v!==V?(s.useProgram(V),v=V,!0):!1}let Z={[ms]:s.FUNC_ADD,[Qu]:s.FUNC_SUBTRACT,[td]:s.FUNC_REVERSE_SUBTRACT};Z[ed]=s.MIN,Z[nd]=s.MAX;let tt={[id]:s.ZERO,[sd]:s.ONE,[rd]:s.SRC_COLOR,[ah]:s.SRC_ALPHA,[ud]:s.SRC_ALPHA_SATURATE,[cd]:s.DST_COLOR,[od]:s.DST_ALPHA,[ad]:s.ONE_MINUS_SRC_COLOR,[oh]:s.ONE_MINUS_SRC_ALPHA,[hd]:s.ONE_MINUS_DST_COLOR,[ld]:s.ONE_MINUS_DST_ALPHA,[dd]:s.CONSTANT_COLOR,[fd]:s.ONE_MINUS_CONSTANT_COLOR,[pd]:s.CONSTANT_ALPHA,[md]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(V,ot,dt,yt,bt,Dt,Qt,ht,oe,Gt){if(V===ps){g===!0&&(Pt(s.BLEND),g=!1);return}if(g===!1&&(ut(s.BLEND),g=!0),V!==ju){if(V!==m||Gt!==A){if((M!==ms||b!==ms)&&(s.blendEquation(s.FUNC_ADD),M=ms,b=ms),Gt)switch(V){case ir:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case aa:s.blendFunc(s.ONE,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ne("WebGLState: Invalid blending: ",V);break}else switch(V){case ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case aa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",V);break}_=null,y=null,S=null,x=null,w.set(0,0,0),R=0,m=V,A=Gt}return}bt=bt||ot,Dt=Dt||dt,Qt=Qt||yt,(ot!==M||bt!==b)&&(s.blendEquationSeparate(Z[ot],Z[bt]),M=ot,b=bt),(dt!==_||yt!==y||Dt!==S||Qt!==x)&&(s.blendFuncSeparate(tt[dt],tt[yt],tt[Dt],tt[Qt]),_=dt,y=yt,S=Dt,x=Qt),(ht.equals(w)===!1||oe!==R)&&(s.blendColor(ht.r,ht.g,ht.b,oe),w.copy(ht),R=oe),m=V,A=!1}function Mt(V,ot){V.side===ge?Pt(s.CULL_FACE):ut(s.CULL_FACE);let dt=V.side===rn;ot&&(dt=!dt),mt(dt),V.blending===ir&&V.transparent===!1?lt(ps):lt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let yt=V.stencilWrite;o.setTest(yt),yt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(V){D!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),D=V)}function qt(V){V!==Ju?(ut(s.CULL_FACE),V!==U&&(V===ih?s.cullFace(s.BACK):V===$u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),U=V}function Ht(V){V!==P&&(T&&s.lineWidth(V),P=V)}function re(V,ot,dt){V?(ut(s.POLYGON_OFFSET_FILL),(F!==ot||B!==dt)&&(F=ot,B=dt,a.getReversed()&&(ot=-ot,dt=-dt),s.polygonOffset(ot,dt))):Pt(s.POLYGON_OFFSET_FILL)}function ae(V){V?ut(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function fe(V){V===void 0&&(V=s.TEXTURE0+z-1),Y!==V&&(s.activeTexture(V),Y=V)}function q(V,ot,dt){dt===void 0&&(Y===null?dt=s.TEXTURE0+z-1:dt=Y);let yt=H[dt];yt===void 0&&(yt={type:void 0,texture:void 0},H[dt]=yt),(yt.type!==V||yt.texture!==ot)&&(Y!==dt&&(s.activeTexture(dt),Y=dt),s.bindTexture(V,ot||kt[V]),yt.type=V,yt.texture=ot)}function Le(){let V=H[Y];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ce(){try{s.compressedTexImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function xt(){try{s.texSubImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function N(){try{s.texStorage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function E(){try{s.texStorage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function $(){try{s.texImage2D(...arguments)}catch(V){ne("WebGLState:",V)}}function pt(){try{s.texImage3D(...arguments)}catch(V){ne("WebGLState:",V)}}function nt(V){return d[V]!==void 0?d[V]:s.getParameter(V)}function _t(V,ot){d[V]!==ot&&(s.pixelStorei(V,ot),d[V]=ot)}function gt(V){W.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function rt(V){it.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),it.copy(V))}function at(V,ot){let dt=c.get(ot);dt===void 0&&(dt=new WeakMap,c.set(ot,dt));let yt=dt.get(V);yt===void 0&&(yt=s.getUniformBlockIndex(ot,V.name),s.uniformBlockBinding(ot,yt,yt),dt.set(V,yt))}function Et(V,ot,dt){let bt=c.get(ot).get(V);l[bt]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,dt),l[bt]=dt)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,H={},p={},l={},f=new WeakMap,u=[],v=null,g=!1,m=null,M=null,_=null,y=null,b=null,S=null,x=null,w=new ye(0,0,0),R=0,A=!1,D=null,U=null,P=null,F=null,B=null,W.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Pt,bindFramebuffer:Jt,getBoundFramebuffer:St,drawBuffers:Xt,useProgram:$t,setBlending:lt,setMaterial:Mt,setFlipSided:mt,setCullFace:qt,setLineWidth:Ht,setPolygonOffset:re,setScissorTest:ae,activeTexture:fe,bindTexture:q,unbindTexture:Le,compressedTexImage2D:ce,compressedTexImage3D:xe,texImage2D:$,texImage3D:pt,pixelStorei:_t,getParameter:nt,updateUBOMapping:at,uniformBlockBinding:Et,texStorage2D:N,texStorage3D:E,texSubImage2D:xt,texSubImage3D:Ne,compressedTexSubImage2D:Ft,compressedTexSubImage3D:jt,scissor:gt,viewport:rt,reset:Ct}}function Zv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,d=new Set,p,f=new WeakMap,u=new Set,v=new FinalizationRegistry(N=>u.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return g?new OffscreenCanvas(N,E):Dr("canvas")}function M(N,E,$){let pt=1,nt=jt(N);if((nt.width>$||nt.height>$)&&(pt=$/Math.max(nt.width,nt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(pt*nt.width),gt=Math.floor(pt*nt.height);p===void 0&&(p=m(_t,gt));let rt=E?m(_t,gt):p;return rt.width=_t,rt.height=gt,rt.getContext("2d").drawImage(N,0,0,_t,gt),ie("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+_t+"x"+gt+")."),rt}else return"data"in N&&ie("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),N;return N}function _(N){return N.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,E,$,pt,nt,_t=!1){if(N!==null){if(s[N]!==void 0)return s[N];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt;pt&&(gt=t.get("EXT_texture_norm16"),gt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=E;if(E===s.RED&&($===s.FLOAT&&(rt=s.R32F),$===s.HALF_FLOAT&&(rt=s.R16F),$===s.UNSIGNED_BYTE&&(rt=s.R8),$===s.UNSIGNED_SHORT&&gt&&(rt=gt.R16_EXT),$===s.SHORT&&gt&&(rt=gt.R16_SNORM_EXT)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.R8UI),$===s.UNSIGNED_SHORT&&(rt=s.R16UI),$===s.UNSIGNED_INT&&(rt=s.R32UI),$===s.BYTE&&(rt=s.R8I),$===s.SHORT&&(rt=s.R16I),$===s.INT&&(rt=s.R32I)),E===s.RG&&($===s.FLOAT&&(rt=s.RG32F),$===s.HALF_FLOAT&&(rt=s.RG16F),$===s.UNSIGNED_BYTE&&(rt=s.RG8),$===s.UNSIGNED_SHORT&&gt&&(rt=gt.RG16_EXT),$===s.SHORT&&gt&&(rt=gt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.RG8UI),$===s.UNSIGNED_SHORT&&(rt=s.RG16UI),$===s.UNSIGNED_INT&&(rt=s.RG32UI),$===s.BYTE&&(rt=s.RG8I),$===s.SHORT&&(rt=s.RG16I),$===s.INT&&(rt=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),$===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),$===s.UNSIGNED_INT&&(rt=s.RGB32UI),$===s.BYTE&&(rt=s.RGB8I),$===s.SHORT&&(rt=s.RGB16I),$===s.INT&&(rt=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),$===s.UNSIGNED_INT&&(rt=s.RGBA32UI),$===s.BYTE&&(rt=s.RGBA8I),$===s.SHORT&&(rt=s.RGBA16I),$===s.INT&&(rt=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_SHORT&&gt&&(rt=gt.RGB16_EXT),$===s.SHORT&&gt&&(rt=gt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),E===s.RGBA){let at=_t?Lr:Me.getTransfer(nt);$===s.FLOAT&&(rt=s.RGBA32F),$===s.HALF_FLOAT&&(rt=s.RGBA16F),$===s.UNSIGNED_BYTE&&(rt=at===Ee?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&gt&&(rt=gt.RGBA16_EXT),$===s.SHORT&&gt&&(rt=gt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(N,E){let $;return N?E===null||E===Dn||E===gs?$=s.DEPTH24_STENCIL8:E===vn?$=s.DEPTH32F_STENCIL8:E===sr&&($=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Dn||E===gs?$=s.DEPTH_COMPONENT24:E===vn?$=s.DEPTH_COMPONENT32F:E===sr&&($=s.DEPTH_COMPONENT16),$}function w(N,E){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Re&&N.minFilter!==He?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function R(N){let E=new WeakRef(N);n.get(N).__ref=E,u.add(E),v.register(N,E,E)}function A(N){let E=n.get(N).__ref;E!==void 0&&(u.delete(E),v.unregister(E))}function D(N){P(N.target)}function U(N){F(N.target)}function P(N){N.removeEventListener("dispose",D),A(N),z(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function F(N){N.removeEventListener("dispose",U),A(N),L(N)}function B(){for(let N of u){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):P(E))}u.clear(),d.clear()}function z(N){let E=n.get(N);if(E.__webglInit===void 0)return;let $=N.source,pt=f.get($);if(pt){let nt=pt[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&T(N),Object.keys(pt).length===0&&f.delete($)}n.remove(N)}function T(N){let E=n.get(N);s.deleteTexture(E.__webglTexture);let $=N.source,pt=f.get($);delete pt[E.__cacheKey],a.memory.textures--}function L(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=N.depthTexture;if($&&$.renderTarget===N&&P($),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let _t=0;_t<E.__webglFramebuffer[nt].length;_t++)s.deleteFramebuffer(E.__webglFramebuffer[nt][_t]);else s.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[nt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pt=N.textures;for(let nt=0,_t=pt.length;nt<_t;nt++){let gt=n.get(pt[nt]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(pt[nt])}n.remove(N)}let O=0;function Y(){O=0}function H(){return O}function K(N){O=N}function ft(){let N=O;return N>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,N}function W(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function it(N,E){let $=n.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let pt=N.image;if(pt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{lt($,N,E);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function vt(N,E){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){lt($,N,E);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function kt(N,E){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){lt($,N,E);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function ut(N,E){let $=n.get(N);if(N.version>0&&$.__version!==N.version){Mt($,N,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let Pt={[bo]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},Jt={[Re]:s.NEAREST,[jo]:s.NEAREST_MIPMAP_NEAREST,[xh]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[vd]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},St={[Sd]:s.NEVER,[Eh]:s.ALWAYS,[bd]:s.LESS,[Th]:s.LEQUAL,[wd]:s.EQUAL,[Ah]:s.GEQUAL,[Td]:s.GREATER,[Ad]:s.NOTEQUAL};function Xt(N,E){let $=E.magFilter,pt=E.minFilter;if(E.type===vn&&E.format!==hi&&E.format!==mi&&t.has("OES_texture_float_linear")===!1&&(($!==Re||pt!==Re&&pt!==jo)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Re,pt=pt!==Re&&pt!==He&&E.mipmaps.length>0?jo:Re),s.texParameteri(N,s.TEXTURE_WRAP_S,Pt[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Pt[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Pt[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Jt[$]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Jt[pt]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Re||E.minFilter!==xh&&E.minFilter!==bn||E.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(N,E){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",D),R(E));let pt=E.source,nt=f.get(pt);nt===void 0&&(nt={},f.set(pt,nt));let _t=W(E);if(_t!==N.__cacheKey){nt[_t]===void 0&&(nt[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,$=!0),nt[_t].usedTimes++;let gt=nt[N.__cacheKey];gt!==void 0&&(nt[N.__cacheKey].usedTimes--,gt.usedTimes===0&&T(E)),N.__cacheKey=_t,N.__webglTexture=nt[_t].texture}return $}function Z(N,E,$){return Math.floor(Math.floor(N/$)/E)}function tt(N,E,$,pt){let _t=N.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,pt,E.data);else{_t.sort((Ct,V)=>Ct.start-V.start);let gt=0;for(let Ct=1;Ct<_t.length;Ct++){let V=_t[gt],ot=_t[Ct],dt=V.start+V.count,yt=Z(ot.start,E.width,4),bt=Z(V.start,E.width,4);ot.start<=dt+1&&yt===bt&&Z(ot.start+ot.count-1,E.width,4)===yt?V.count=Math.max(V.count,ot.start+ot.count-V.start):(++gt,_t[gt]=ot)}_t.length=gt+1;let rt=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),Et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ct=0,V=_t.length;Ct<V;Ct++){let ot=_t[Ct],dt=Math.floor(ot.start/4),yt=Math.ceil(ot.count/4),bt=dt%E.width,Dt=Math.floor(dt/E.width),Qt=yt,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,bt,Dt,Qt,ht,$,pt,E.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,rt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function lt(N,E,$){let pt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=s.TEXTURE_3D);let nt=$t(N,E),_t=E.source;e.bindTexture(pt,N.__webglTexture,s.TEXTURE0+$);let gt=n.get(_t);if(_t.version!==gt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ht=Me.getPrimaries(Me.workingColorSpace),oe=E.colorSpace===Ui?null:Me.getPrimaries(E.colorSpace),Gt=E.colorSpace===Ui||ht===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let at=M(E.image,!1,i.maxTextureSize);at=Ft(E,at);let Et=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type),V=S(E.internalFormat,Et,Ct,E.normalized,E.colorSpace,E.isVideoTexture);Xt(pt,E);let ot,dt=E.mipmaps,yt=E.isVideoTexture!==!0,bt=gt.__version===void 0||nt===!0,Dt=_t.dataReady,Qt=w(E,at);if(E.isDepthTexture)V=x(E.format===mi,E.type),bt&&(yt?e.texStorage2D(s.TEXTURE_2D,1,V,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,V,at.width,at.height,0,Et,Ct,null));else if(E.isDataTexture)if(dt.length>0){yt&&bt&&e.texStorage2D(s.TEXTURE_2D,Qt,V,dt[0].width,dt[0].height);for(let ht=0,oe=dt.length;ht<oe;ht++)ot=dt[ht],yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,ot.width,ot.height,Et,Ct,ot.data):e.texImage2D(s.TEXTURE_2D,ht,V,ot.width,ot.height,0,Et,Ct,ot.data);E.generateMipmaps=!1}else yt?(bt&&e.texStorage2D(s.TEXTURE_2D,Qt,V,at.width,at.height),Dt&&tt(E,at,Et,Ct)):e.texImage2D(s.TEXTURE_2D,0,V,at.width,at.height,0,Et,Ct,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,V,dt[0].width,dt[0].height,at.depth);for(let ht=0,oe=dt.length;ht<oe;ht++)if(ot=dt[ht],E.format!==Ze)if(Et!==null)if(yt){if(Dt)if(E.layerUpdates.size>0){let Gt=Dh(ot.width,ot.height,E.format,E.type);for(let wt of E.layerUpdates){let he=ot.data.subarray(wt*Gt/ot.data.BYTES_PER_ELEMENT,(wt+1)*Gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,wt,ot.width,ot.height,1,Et,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,ot.width,ot.height,at.depth,Et,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,V,ot.width,ot.height,at.depth,0,ot.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,ot.width,ot.height,at.depth,Et,Ct,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,V,ot.width,ot.height,at.depth,0,Et,Ct,ot.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{yt&&bt&&e.texStorage2D(s.TEXTURE_2D,Qt,V,dt[0].width,dt[0].height);for(let ht=0,oe=dt.length;ht<oe;ht++)ot=dt[ht],E.format!==Ze?Et!==null?yt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,ot.width,ot.height,Et,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,V,ot.width,ot.height,0,ot.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,ot.width,ot.height,Et,Ct,ot.data):e.texImage2D(s.TEXTURE_2D,ht,V,ot.width,ot.height,0,Et,Ct,ot.data)}else if(E.isDataArrayTexture)if(yt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,V,at.width,at.height,at.depth),Dt)if(E.layerUpdates.size>0){let ht=Dh(at.width,at.height,E.format,E.type);for(let oe of E.layerUpdates){let Gt=at.data.subarray(oe*ht/at.data.BYTES_PER_ELEMENT,(oe+1)*ht/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,oe,at.width,at.height,1,Et,Ct,Gt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ct,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,V,at.width,at.height,at.depth,0,Et,Ct,at.data);else if(E.isData3DTexture)yt?(bt&&e.texStorage3D(s.TEXTURE_3D,Qt,V,at.width,at.height,at.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ct,at.data)):e.texImage3D(s.TEXTURE_3D,0,V,at.width,at.height,at.depth,0,Et,Ct,at.data);else if(E.isFramebufferTexture){if(bt)if(yt)e.texStorage2D(s.TEXTURE_2D,Qt,V,at.width,at.height);else{let ht=at.width,oe=at.height;for(let Gt=0;Gt<Qt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,V,ht,oe,0,Et,Ct,null),ht>>=1,oe>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ht=s.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==ht){ht.appendChild(at),d.add(E),ht.onpaint=he=>{let ke=he.changedElements;for(let fn of d)ke.includes(fn.image)&&(fn.needsUpdate=!0)},ht.requestPaint();return}let oe;try{oe=ht.getElementImageDefaultSize(at)}catch(he){if(he.name!=="InvalidStateError")throw he;ht.requestPaint();return}let Gt=Math.ceil(oe.width),wt=Math.ceil(oe.height);if(Gt===0||wt===0)return;(bt||N.__width!==Gt||N.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Gt,N.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Gt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(yt&&bt){let ht=jt(dt[0]);e.texStorage2D(s.TEXTURE_2D,Qt,V,ht.width,ht.height)}for(let ht=0,oe=dt.length;ht<oe;ht++)ot=dt[ht],yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,Et,Ct,ot):e.texImage2D(s.TEXTURE_2D,ht,V,Et,Ct,ot);E.generateMipmaps=!1}else if(yt){if(bt){let ht=jt(at);e.texStorage2D(s.TEXTURE_2D,Qt,V,ht.width,ht.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Ct,at)}else e.texImage2D(s.TEXTURE_2D,0,V,Et,Ct,at);_(E)&&E.mipmapsAutoUpdate===!0&&y(pt),gt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Mt(N,E,$){if(E.image.length!==6)return;let pt=$t(N,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);let _t=n.get(nt);if(nt.version!==_t.__version||pt===!0){e.activeTexture(s.TEXTURE0+$);let gt=Me.getPrimaries(Me.workingColorSpace),rt=E.colorSpace===Ui?null:Me.getPrimaries(E.colorSpace),at=E.colorSpace===Ui||gt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Et=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,V=[];for(let wt=0;wt<6;wt++)!Et&&!Ct?V[wt]=M(E.image[wt],!0,i.maxCubemapSize):V[wt]=Ct?E.image[wt].image:E.image[wt],V[wt]=Ft(E,V[wt]);let ot=V[0],dt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),bt=S(E.internalFormat,dt,yt,E.normalized,E.colorSpace),Dt=E.isVideoTexture!==!0,Qt=_t.__version===void 0||pt===!0,ht=nt.dataReady,oe=w(E,ot);Xt(s.TEXTURE_CUBE_MAP,E);let Gt;if(E.isDepthTexture){if(bt=x(E.format===mi,E.type),Qt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,ot.width,ot.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,ot.width,ot.height,0,dt,yt,null)}else if(Et){Dt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,oe,bt,ot.width,ot.height);for(let wt=0;wt<6;wt++){Gt=V[wt].mipmaps;for(let he=0;he<Gt.length;he++){let ke=Gt[he];E.format!==Ze?dt!==null?Dt?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,ke.width,ke.height,dt,ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,bt,ke.width,ke.height,0,ke.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,ke.width,ke.height,dt,yt,ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,bt,ke.width,ke.height,0,dt,yt,ke.data)}}}else{if(Gt=E.mipmaps,Dt&&Qt){Gt.length>0&&oe++;let wt=jt(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,oe,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ct){Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,V[wt].width,V[wt].height,dt,yt,V[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,V[wt].width,V[wt].height,0,dt,yt,V[wt].data);for(let he=0;he<Gt.length;he++){let fn=Gt[he].image[wt].image;Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,fn.width,fn.height,dt,yt,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,bt,fn.width,fn.height,0,dt,yt,fn.data)}}else{Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,dt,yt,V[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,dt,yt,V[wt]);for(let he=0;he<Gt.length;he++){let ke=Gt[he];Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,dt,yt,ke.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,bt,dt,yt,ke.image[wt])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),_t.__version=nt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function mt(N,E,$,pt,nt,_t){let gt=r.convert($.format,$.colorSpace),rt=r.convert($.type),at=S($.internalFormat,gt,rt,$.normalized,$.colorSpace),Et=n.get(E),Ct=n.get($);if(Ct.__renderTarget=E,!Et.__hasExternalTextures){let V=Math.max(1,E.width>>_t),ot=Math.max(1,E.height>>_t);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,_t,at,V,ot,E.depth,0,gt,rt,null):e.texImage2D(nt,_t,at,V,ot,0,gt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,nt,Ct.__webglTexture,0,xe(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,nt,Ct.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(N,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){let pt=E.depthTexture,nt=pt&&pt.isDepthTexture?pt.type:null,_t=x(E.stencilBuffer,nt),gt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(E),_t,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(E),_t,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,_t,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,N)}else{let pt=E.textures;for(let nt=0;nt<pt.length;nt++){let _t=pt[nt],gt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),at=S(_t.internalFormat,gt,rt,_t.normalized,_t.colorSpace);xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(E),at,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(E),at,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,at,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(N,E,$){let pt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let _t=pt?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),pt?ut(E.depthTexture,0):it(E.depthTexture,0);let gt=nt.__webglTexture,rt=xe(E),at=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,Et=E.depthTexture.format===mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===hi)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,at,gt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,Et,at,gt,0);else if(E.depthTexture.format===mi)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,at,gt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,Et,at,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(N){let E=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let pt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",nt)};pt.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=pt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)Ht(E.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?Ht(E.__webglFramebuffer[0],N,0):Ht(E.__webglFramebuffer,N,0);else if($){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=s.createRenderbuffer(),qt(E.__webglDepthbuffer[pt],N,!1);else{let nt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,_t)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),qt(E.__webglDepthbuffer,N,!1);else{let nt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(N,E,$){let pt=n.get(N);E!==void 0&&mt(pt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&re(N)}function fe(N){let E=N.texture,$=n.get(N),pt=n.get(E);N.addEventListener("dispose",U),R(N);let nt=N.textures,_t=N.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=E.version,a.memory.textures++),_t){$.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(E.mipmaps.length>0){$.__webglFramebuffer[rt]=[];for(let at=0;at<E.mipmaps.length;at++)$.__webglFramebuffer[rt][at]=s.createFramebuffer()}else $.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let rt=0;rt<E.mipmaps.length;rt++)$.__webglFramebuffer[rt]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(gt)for(let rt=0,at=nt.length;rt<at;rt++){let Et=n.get(nt[rt]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&xt(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let rt=0;rt<nt.length;rt++){let at=nt[rt];$.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[rt]);let Et=r.convert(at.format,at.colorSpace),Ct=r.convert(at.type),V=S(at.internalFormat,Et,Ct,at.normalized,at.colorSpace,N.isXRRenderTarget===!0),ot=xe(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,V,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,$.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),qt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,E);for(let rt=0;rt<6;rt++)if(E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)mt($.__webglFramebuffer[rt][at],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else mt($.__webglFramebuffer[rt],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);_(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let rt=0,at=nt.length;rt<at;rt++){let Et=nt[rt],Ct=n.get(Et),V=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,Ct.__webglTexture),Xt(V,Et),mt($.__webglFramebuffer,N,Et,s.COLOR_ATTACHMENT0+rt,V,0),_(Et)&&y(V)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(rt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,pt.__webglTexture),Xt(rt,E),E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)mt($.__webglFramebuffer[at],N,E,s.COLOR_ATTACHMENT0,rt,at);else mt($.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,rt,0);_(E)?y(rt):E.mipmaps.length>0&&s.texParameteri(rt,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&re(N)}function q(N){let E=N.textures;for(let $=0,pt=E.length;$<pt;$++){let nt=E[$];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let _t=b(N),gt=n.get(nt).__webglTexture;e.bindTexture(_t,gt),y(_t),e.unbindTexture()}}}let Le=[];function ce(N){if(N.samples>0){if(xt(N)===!1){let E=N.textures,$=N.width,pt=N.height,nt=s.COLOR_BUFFER_BIT,_t=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(N),rt=E.length>1;if(rt)for(let Et=0;Et<E.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Et=0;Et<E.length;Et++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);let Ct=n.get(E[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,$,pt,0,0,$,pt,nt,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+Et),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Le.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let Et=0;Et<E.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);let Ct=n.get(E[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function xe(N){return Math.min(i.maxSamples,N.samples)}function xt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ne(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ft(N,E){let $=N.colorSpace,pt=N.format,nt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==cs&&$!==Ui&&(Me.getTransfer($)===Ee?(pt!==Ze||nt!==We)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",$)),E}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=Y,this.getTextureUnits=H,this.setTextureUnits=K,this.setTexture2D=it,this.setTexture2DArray=vt,this.setTexture3D=kt,this.setTextureCube=ut,this.rebindTextures=ae,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xt,this.dispose=B}function Jv(s,t){function e(n,i=Ui){let r,a=Me.getTransfer(i);if(n===We)return s.UNSIGNED_BYTE;if(n===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===el)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return s.BYTE;if(n===_h)return s.SHORT;if(n===sr)return s.UNSIGNED_SHORT;if(n===Qo)return s.INT;if(n===Dn)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Un)return s.HALF_FLOAT;if(n===Sh)return s.ALPHA;if(n===bh)return s.RGB;if(n===Ze)return s.RGBA;if(n===hi)return s.DEPTH_COMPONENT;if(n===mi)return s.DEPTH_STENCIL;if(n===rr)return s.RED;if(n===nl)return s.RED_INTEGER;if(n===Qi)return s.RG;if(n===il)return s.RG_INTEGER;if(n===sl)return s.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===fa||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Nl||n===pa||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:$v,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends ui{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,u=null,v=typeof XRWebGLBinding<"u",g=new Wh,m={},M=e.getContextAttributes(),_=null,y=null,b=[],S=[],x=new At,w=null,R=null,A=new gn;A.viewport=new we;let D=new gn;D.viewport=new we;let U=[A,D],P=new Ko,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=b[W];return it===void 0&&(it=new $s,b[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=b[W];return it===void 0&&(it=new $s,b[W]=it),it.getGripSpace()},this.getHand=function(W){let it=b[W];return it===void 0&&(it=new $s,b[W]=it),it.getHandSpace()};function z(W){let it=S.indexOf(W.inputSource);if(it===-1)return;let vt=b[it];vt!==void 0&&(vt.update(W.inputSource,W.frame,c||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function T(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",L);for(let W=0;W<b.length;W++){let it=S[W];it!==null&&(S[W]=null,b[W].disconnect(it))}F=null,B=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(_),f=null,p=null,d=null,i=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",T),i.addEventListener("inputsourceschange",L),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,kt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?mi:hi,kt=M.stencil?gs:Dn);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Pt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new sn(p.textureWidth,p.textureHeight,{format:Ze,type:We,depthTexture:new ti(p.textureWidth,p.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ze,type:We,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(W){for(let it=0;it<W.removed.length;it++){let vt=W.removed[it],kt=S.indexOf(vt);kt>=0&&(S[kt]=null,b[kt].disconnect(vt))}for(let it=0;it<W.added.length;it++){let vt=W.added[it],kt=S.indexOf(vt);if(kt===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=S.length){S.push(vt),kt=Pt;break}else if(S[Pt]===null){S[Pt]=vt,kt=Pt;break}if(kt===-1)break}let ut=b[kt];ut&&ut.connect(vt)}}function O(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let it=W.near,vt=W.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),P.near=D.near=A.near=it,P.far=D.far=A.far=vt,(F!==P.near||B!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,B=P.far),P.layers.mask=W.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let kt=W.parent,ut=P.cameras;O(P,kt);for(let Pt=0;Pt<ut.length;Pt++)O(ut[Pt],kt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,P,kt)};function Y(W,it,vt){vt===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ao*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(W){return m[W]};let H=null;function K(W,it){if(h=it.getViewerPose(c||a),u=it,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let kt=!1;vt.length!==P.cameras.length&&(P.cameras.length=0,kt=!0);for(let St=0;St<vt.length;St++){let Xt=vt[St],$t=null;if(f!==null)$t=f.getViewport(Xt);else{let tt=d.getViewSubImage(p,Xt);$t=tt.viewport,St===0&&(t.setRenderTargetTextures(y,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(y))}let Z=U[St];Z===void 0&&(Z=new gn,Z.layers.enable(St),Z.viewport=new we,U[St]=Z),Z.matrix.fromArray(Xt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Xt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set($t.x,$t.y,$t.width,$t.height),St===0&&(P.matrix.copy(Z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),kt===!0&&P.cameras.push(Z)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let St=d.getDepthInformation(vt[0]);St&&St.isValid&&St.texture&&g.init(St,i.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let St=0;St<vt.length;St++){let Xt=vt[St].camera;if(Xt){let $t=m[Xt];$t||($t=new Wr,m[Xt]=$t);let Z=d.getCameraImage(Xt);$t.sourceTexture=Z}}}}for(let vt=0;vt<b.length;vt++){let kt=S[vt],ut=b[vt];kt!==null&&ut!==void 0&&ut.update(kt,it,c||a)}H&&H(W,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),u=null}let ft=new lf;ft.setAnimationLoop(K),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}},jv=new se,vf=new le;vf.set(-1,0,0,0,1,0,0,0,1);function Qv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ih(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),_=M.envMap,y=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function t_(s,t,e,n){let i={},r={};function a(M,_){let y=_.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,_){let y=i[M.id];y===void 0&&(u(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(M,b);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let _=s.createBuffer(),y=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(M){let _=i[M.id],y=M.uniforms,b=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],S,R,b);else h(w,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,_,y,b){if(p(M,_,y,b)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let A=x[R],D=v(A,!0);d(A,M.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function d(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function p(M,_,y,b){let S=M.value,x=_+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],R=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(R=!0);return R}return f(S,b,x)}function f(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),!0;{let b=_[y];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return _[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function u(M){let _=M.uniforms,y=0,b=16;for(let x=0,w=_.length;x<w;x++){let R=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,D=R.length;A<D;A++){let U=R[A],P=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(_[x])||Array.isArray(U.value),B=y;for(let T=0,L=P.length;T<L;T++){let O=P[T],Y=v(O,F),H=y%b,K=H%Y.boundary,ft=H+K;y+=K,ft!==0&&b-ft<Y.storage&&(y+=b-ft),T===0&&(B=y),y+=Y.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let S=y%b;return S>0&&(y+=b-S),M.__size=y,M.__cache={},this}function v(M,_){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let _=M.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:m}}var e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function n_(){return gi===null&&(gi=new Ii(e_,16,16,Qi,Un),gi.name="DFG_LUT",gi.minFilter=He,gi.magFilter=He,gi.wrapS=Pn,gi.wrapT=Pn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Vl=class{constructor(t={}){let{canvas:e=Cd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=We}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let v=f,g=new Set([sl,il,nl]),m=new Set([We,Dn,sr,gs,tl,el]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,U=null,P=null,F=null,B=null;this._outputColorSpace=mn;let z=0,T=0,L=null,O=-1,Y=null,H=new we,K=new we,ft=null,W=new ye(0),it=0,vt=e.width,kt=e.height,ut=1,Pt=null,Jt=null,St=new we(0,0,vt,kt),Xt=new we(0,0,vt,kt),$t=!1,Z=new Ni,tt=new Io,lt=!1,Mt=!1,mt=new se,qt=new G,Ht=new we,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function fe(){return L===null?ut:1}let q=n;function Le(C,X){return e.getContext(C,X)}let ce,xe,xt,Ne,Ft,jt,N,E,$,pt,nt,_t,gt,rt,at,Et,Ct,V,ot,dt,yt,bt,Dt;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),q===null){let X="webgl2";if(q=Le(X,C),q===null)throw Le(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(C){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ne("WebGLRenderer: "+C.message),C}function Qt(){ce=new fx(q),ce.init(),yt=new Jv(q,ce),xe=new nx(q,ce,t,yt),xt=new Yv(q,ce),xe.reversedDepthBuffer&&p&&xt.buffers.depth.setReversed(!0),P=q.createFramebuffer(),F=q.createFramebuffer(),B=q.createFramebuffer(),Ne=new gx(q),Ft=new Nv,jt=new Zv(q,ce,xt,Ft,xe,yt,Ne),N=new dx(A),E=new mm(q),bt=new tx(q,E),$=new px(q,E,Ne,bt),pt=new vx(q,$,E,bt,Ne),V=new xx(q,xe,jt),at=new ix(Ft),nt=new Lv(A,N,ce,xe,bt,at),_t=new Qv(A,Ft),gt=new Uv,rt=new Vv(ce),Ct=new Qg(A,N,xt,pt,u,l),Et=new qv(A,pt,xe),Dt=new t_(q,Ne,xe,xt),ot=new ex(q,ce,Ne),dt=new mx(q,ce,Ne),Ne.programs=nt.programs,A.capabilities=xe,A.extensions=ce,A.properties=Ft,A.renderLists=gt,A.shadowMap=Et,A.state=xt,A.info=Ne}v!==We&&(R=new yx(v,e.width,e.height,o,i,r));let ht=new Xh(A,q);this.xr=ht,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(C){C===void 0||C===ut||(ut=C,this.setSize(vt,kt,!1))},this.getSize=function(C){return C.set(vt,kt)},this.setSize=function(C,X,et=!0){if(ht.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=C,kt=X,e.width=Math.floor(C*ut),e.height=Math.floor(X*ut),et===!0&&(e.style.width=C+"px",e.style.height=X+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(vt*ut,kt*ut).floor()},this.setDrawingBufferSize=function(C,X,et){vt=C,kt=X,ut=et,e.width=Math.floor(C*et),e.height=Math.floor(X*et),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(v===We){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(St)},this.setViewport=function(C,X,et,j){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,X,et,j),xt.viewport(H.copy(St).multiplyScalar(fe()).round())},this.getScissor=function(C){return C.copy(Xt)},this.setScissor=function(C,X,et,j){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,X,et,j),xt.scissor(K.copy(Xt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){xt.setScissorTest($t=C)},this.setOpaqueSort=function(C){Pt=C},this.setTransparentSort=function(C){Jt=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,et=!0){let j=0;if(C){let Q=!1;if(L!==null){let It=L.texture.format;Q=g.has(It)}if(Q){let It=L.texture.type,Wt=m.has(It),Rt=Ct.getClearColor(),I=Ct.getClearAlpha(),k=Rt.r,J=Rt.g,st=Rt.b;Wt?(M[0]=k,M[1]=J,M[2]=st,M[3]=I,q.clearBufferuiv(q.COLOR,0,M)):(_[0]=k,_[1]=J,_[2]=st,_[3]=I,q.clearBufferiv(q.COLOR,0,_))}else j|=q.COLOR_BUFFER_BIT}X&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),R!==null&&R.dispose(),Ct.dispose(),gt.dispose(),rt.dispose(),jt.dispose(),Ft.dispose(),N.dispose(),pt.dispose(),$.dispose(),bt.dispose(),Dt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",As),ht.removeEventListener("sessionend",Na),wi.stop()};function oe(C){C.preventDefault(),Ch("WebGLRenderer: Context Lost."),D=!0}function Gt(){Ch("WebGLRenderer: Context Restored."),D=!1;let C=Ne.autoReset,X=Et.enabled,et=Et.autoUpdate,j=Et.needsUpdate,Q=Et.type;Qt(),Ne.autoReset=C,Et.enabled=X,Et.autoUpdate=et,Et.needsUpdate=j,Et.type=Q}function wt(C){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function he(C){let X=C.target;X.removeEventListener("dispose",he),ke(X)}function ke(C){fn(C),Ft.remove(C)}function fn(C){let X=Ft.get(C).programs;X!==void 0&&(X.forEach(function(et){nt.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,et,j,Q,It){X===null&&(X=re);let Wt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Rt=is(C,X,et,j,Q);xt.setMaterial(j,Wt);let I=et.index,k=1;if(j.wireframe===!0){if(I=$.getWireframeAttribute(et),I===void 0)return;k=2}let J=et.drawRange,st=et.attributes.position,ct=J.start*k,Ot=(J.start+J.count)*k;It!==null&&(ct=Math.max(ct,It.start*k),Ot=Math.min(Ot,(It.start+It.count)*k)),I!==null?(ct=Math.max(ct,0),Ot=Math.min(Ot,I.count)):st!=null&&(ct=Math.max(ct,0),Ot=Math.min(Ot,st.count));let te=Ot-ct;if(te<0||te===1/0)return;bt.setup(Q,j,Rt,et,I);let Lt,Vt=ot;if(I!==null&&(Lt=E.get(I),Vt=dt,Vt.setIndex(Lt)),Q.isMesh)j.wireframe===!0?(xt.setLineWidth(j.wireframeLinewidth*fe()),Vt.setMode(q.LINES)):Vt.setMode(q.TRIANGLES);else if(Q.isLine){let Zt=j.linewidth;Zt===void 0&&(Zt=1),xt.setLineWidth(Zt*fe()),Q.isLineSegments?Vt.setMode(q.LINES):Q.isLineLoop?Vt.setMode(q.LINE_LOOP):Vt.setMode(q.LINE_STRIP)}else Q.isPoints?Vt.setMode(q.POINTS):Q.isSprite&&Vt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Vt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Zt=Q._multiDrawStarts,Ut=Q._multiDrawCounts,De=Q._multiDrawCount,me=I?E.get(I).bytesPerElement:1,ri=Ft.get(j).currentProgram.getUniforms();for(let je=0;je<De;je++)ri.setValue(q,"_gl_DrawID",je),Vt.render(Zt[je]/me,Ut[je])}else if(Q.isInstancedMesh)Vt.renderInstances(ct,te,Q.count);else if(et.isInstancedBufferGeometry){let Zt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,Zt);Vt.renderInstances(ct,te,Ut)}else Vt.render(ct,te)};function Te(C,X,et,j){U!==null&&C.isNodeMaterial&&U.setObject(j,C),lt===!0&&at.setState(C,et,!1),C.transparent===!0&&C.side===ge&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,ns(C,X,j),C.side=fi,C.needsUpdate=!0,ns(C,X,j),C.side=ge):ns(C,X,j)}this.compile=function(C,X,et=null){et===null&&(et=C),U!==null&&U.renderStart(C,X,et),S=rt.get(et),S.init(X),w.push(S),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),C!==et&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Mt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,Mt),lt===!0&&at.setGlobalState(this.clippingPlanes,X),U!==null&&Et.render(S.state.shadowsArray,et,X);let j=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let It=Q.material;if(It)if(Array.isArray(It))for(let Wt=0;Wt<It.length;Wt++){let Rt=It[Wt];Te(Rt,et,X,Q),j.add(Rt)}else Te(It,et,X,Q),j.add(It)}),S=w.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(C,X,et=null){let j=this.compile(C,X,et);return new Promise(Q=>{function It(){if(j.forEach(function(Wt){let I=Ft.get(Wt).currentProgram;(I===void 0||I.isReady())&&j.delete(Wt)}),j.size===0){Q(C);return}setTimeout(It,10)}ce.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ts=null;function Wn(C){Ts&&Ts(C)}function As(){wi.stop()}function Na(){wi.start()}let wi=new lf;wi.setAnimationLoop(Wn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(C){Ts=C,ht.setAnimationLoop(C),C===null?wi.stop():wi.start()},ht.addEventListener("sessionstart",As),ht.addEventListener("sessionend",Na),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(C,X);let et=ht.enabled===!0&&ht.isPresenting===!0,j=R!==null&&(L===null||et)&&R.begin(A,L);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(X),X=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,X,L),S=rt.get(C,w.length),S.init(X),S.state.textureUnits=jt.getTextureUnits(),w.push(S),mt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?tt.setFromArrayCamera(X):Z.setFromProjectionMatrix(mt,Vn,X.reversedDepth),Mt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,Mt),b=gt.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Wt=A.xr.getDepthSensingMesh();Wt!==null&&_r(Wt,X,-1/0,A.sortObjects)}_r(C,X,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(Pt,Jt),ae=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ae&&Ct.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),lt===!0&&at.beginShadows();let Q=S.state.shadowsArray;if(Et.render(Q,C,X),lt===!0&&at.endShadows(),(j&&R.hasRenderPass())===!1){let Wt=b.opaque,Rt=b.transmissive;if(S.setupLights(),X.isArrayCamera){let I=X.cameras;if(Rt.length>0)for(let k=0,J=I.length;k<J;k++){let st=I[k];yr(Wt,Rt,C,st)}ae&&Ct.render(C);for(let k=0,J=I.length;k<J;k++){let st=I[k];Da(b,C,st,st.viewport)}}else Rt.length>0&&yr(Wt,Rt,C,X),ae&&Ct.render(C),Da(b,C,X)}L!==null&&T===0&&(jt.updateMultisampleRenderTarget(L),jt.updateRenderTargetMipmap(L)),j&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,X),bt.resetDefaultState(),O=-1,Y=null,w.pop(),w.length>0?(S=w[w.length-1],jt.setTextureUnits(S.state.textureUnits),lt===!0&&at.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function _r(C,X,et,j){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Wt=X.isArrayCamera?tt:Z;if(!C.frustumCulled||C.intersectsFrustum(Wt)){j&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(mt);let Rt=pt.update(C),I=C.material;I.visible&&b.push(C,Rt,I,et,Ht.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Wt=X.isArrayCamera?tt:Z;if(!C.frustumCulled||C.intersectsFrustum(Wt)){let Rt=pt.update(C),I=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ht.copy(Rt.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(mt)),Array.isArray(I)){let k=Rt.groups;for(let J=0,st=k.length;J<st;J++){let ct=k[J],Ot=I[ct.materialIndex];Ot&&Ot.visible&&b.push(C,Rt,Ot,et,Ht.z,ct,X)}}else I.visible&&b.push(C,Rt,I,et,Ht.z,null,X)}}}let It=C.children;for(let Wt=0,Rt=It.length;Wt<Rt;Wt++)_r(It[Wt],X,et,j)}function Da(C,X,et,j){let{opaque:Q,transmissive:It,transparent:Wt}=C;S.setupLightsView(et),lt===!0&&at.setGlobalState(A.clippingPlanes,et),j&&xt.viewport(H.copy(j)),Q.length>0&&Es(Q,X,et),It.length>0&&Es(It,X,et),Wt.length>0&&Es(Wt,X,et),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function yr(C,X,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let ct=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new sn(1,1,{generateMipmaps:!0,type:ct?Un:We,minFilter:bn,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let It=S.state.transmissionRenderTarget[j.id],Wt=j.viewport||H;It.setSize(Wt.z*A.transmissionResolutionScale,Wt.w*A.transmissionResolutionScale);let Rt=A.getRenderTarget(),I=A.getActiveCubeFace(),k=A.getActiveMipmapLevel();A.setRenderTarget(It),A.getClearColor(W),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),ae&&Ct.render(et);let J=A.toneMapping;A.toneMapping=pi;let st=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),lt===!0&&at.setGlobalState(A.clippingPlanes,j),Es(C,et,j),jt.updateMultisampleRenderTarget(It),jt.updateRenderTargetMipmap(It),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ot=0,te=X.length;Ot<te;Ot++){let Lt=X[Ot],{object:Vt,geometry:Zt,material:Ut,group:De}=Lt;if(Ut.side===ge&&Vt.layers.test(j.layers)){let me=Ut.side;Ut.side=rn,Ut.needsUpdate=!0,Ua(Vt,et,j,Zt,Ut,De),Ut.side=me,Ut.needsUpdate=!0,ct=!0}}ct===!0&&(jt.updateMultisampleRenderTarget(It),jt.updateRenderTargetMipmap(It))}A.setRenderTarget(Rt,I,k),A.setClearColor(W,it),st!==void 0&&(j.viewport=st),A.toneMapping=J}function Es(C,X,et){let j=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,It=C.length;Q<It;Q++){let Wt=C[Q],{object:Rt,geometry:I,group:k}=Wt,J=Wt.material;J.allowOverride===!0&&j!==null&&(J=j),Rt.layers.test(et.layers)&&Ua(Rt,X,et,I,J,k)}}function Ua(C,X,et,j,Q,It){U!==null&&Q.isNodeMaterial&&U.setObject(C,Q),C.onBeforeRender(A,X,et,j,Q,It),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(A,X,et,j,C,It),Q.transparent===!0&&Q.side===ge&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,A.renderBufferDirect(et,X,j,Q,C,It),Q.side=fi,Q.needsUpdate=!0,A.renderBufferDirect(et,X,j,Q,C,It),Q.side=ge):A.renderBufferDirect(et,X,j,Q,C,It),C.onAfterRender(A,X,et,j,Q,It)}function Fa(C){let X=0;for(let et of C)et.texture!==null&&X++;return X}function ns(C,X,et){X.isScene!==!0&&(X=re);let j=Ft.get(C),Q=S.state.lights,It=S.state.shadowsArray,Wt=Q.state.version,Rt=nt.getParameters(C,Q.state,It,X,et,S.state.lightProbeGridArray),I=nt.getProgramCacheKey(Rt),k=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let J=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=N.get(C.envMap||j.environment,J),j.envMapRotation=j.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,k===void 0&&(C.addEventListener("dispose",he),k=new Map,j.programs=k,j.programVariants=new Map);let st=k.get(I);if(st!==void 0){if(j.currentProgram===st&&j.lightsStateVersion===Wt)return Mr(C,Rt),st}else Rt.uniforms=nt.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,et,Rt),C.onBeforeCompile(Rt,A),st=nt.acquireProgram(Rt,I),k.set(I,st),j.uniforms=Rt.uniforms;let ct=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ct.clippingPlanes=at.uniform),Mr(C,Rt),j.needsLights=yc(C),j.lightsStateVersion=Wt,j.needsLights&&(ct.ambientLightColor.value=Q.state.ambient,ct.sunLights.value=Q.state.sun,ct.sunLightShadows.value=Q.state.sunShadow,ct.directionalLights.value=Q.state.directional,ct.directionalLightShadows.value=Q.state.directionalShadow,ct.spotLights.value=Q.state.spot,ct.spotLightShadows.value=Q.state.spotShadow,ct.rectAreaLights.value=Q.state.rectArea,ct.ltc_1.value=Q.state.rectAreaLTC1,ct.ltc_2.value=Q.state.rectAreaLTC2,ct.pointLights.value=Q.state.point,ct.pointLightShadows.value=Q.state.pointShadow,ct.hemisphereLights.value=Q.state.hemi,ct.sunShadowMatrix.value=Q.state.sunShadowMatrix,ct.sunShadowCascade.value=Q.state.sunShadowCascade,ct.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ct.spotLightMatrix.value=Q.state.spotLightMatrix,ct.spotLightMap.value=Q.state.spotLightMap,ct.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=Fa(S.state.lightProbeGridArray),j.currentProgram=st,j.uniformsList=null,st}function _c(C,X,et,j,Q){let It=Ft.get(C),Wt=It.currentProgram.id+","+j+","+Q,Rt=It.programVariants.get(Wt);return Rt===void 0?(Rt=ns(C,X,et),It.programVariants.set(Wt,Rt)):(It.currentProgram=Rt,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=Q),Rt}function Cs(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=or.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Mr(C,X){let et=Ft.get(C);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function is(C,X,et,j,Q){X.isScene!==!0&&(X=re),jt.resetTextureUnits();let It=X.fog,Wt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Rt=L===null?A.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Me.workingColorSpace,I=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,k=N.get(j.envMap||Wt,I),J=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,st=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ct=!!et.morphAttributes.position,Ot=!!et.morphAttributes.normal,te=!!et.morphAttributes.color,Lt=pi;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Lt=A.toneMapping);let Vt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Zt=Vt!==void 0?Vt.length:0,Ut=Ft.get(j),De=S.state.lights;if(lt===!0&&(Mt===!0||C!==Y)){let Ue=C===Y&&j.id===O;at.setState(j,C,Ue)}let me=!1,ri=!1;j.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==De.state.version||Q.isBatchedMesh&&Ut.batching===!1||!Q.isBatchedMesh&&Ut.batching===!0||Q.isBatchedMesh&&Ut.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ut.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ut.instancing===!1||!Q.isInstancedMesh&&Ut.instancing===!0||Q.isSkinnedMesh&&Ut.skinning===!1||!Q.isSkinnedMesh&&Ut.skinning===!0||Q.isInstancedMesh&&Ut.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ut.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ut.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ut.instancingMorph===!1&&Q.morphTexture!==null||Ut.envMap!==k||j.fog===!0&&Ut.fog!==It||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==J||Ut.vertexTangents!==st||Ut.morphTargets!==ct||Ut.morphNormals!==Ot||Ut.morphColors!==te||Ut.morphTargetsCount!==Zt||Ut.numLightProbeGrids!==Fa(S.state.lightProbeGridArray)?me=!0:(Ut.outputColorSpace!==Rt||Ut.toneMapping!==Lt)&&(ri=!0):(me=!0,Ut.__version=j.version);let je=Ut.currentProgram;(me===!0||ri===!0)&&(je=ri===!0?_c(j,X,Q,Rt,Lt):ns(j,X,Q),U&&j.isNodeMaterial&&U.onUpdateProgram(j,je,Ut));let Is=!1,Xn=!1,qn=!1,ve=je.getUniforms(),Ge=Ut.uniforms;if(xt.useProgram(je.program)&&(Is=!0,Xn=!0,qn=!0),j.id!==O&&(O=j.id,Xn=!0),Is||Y!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ve.setValue(q,"projectionMatrix",C.projectionMatrix),ve.setValue(q,"viewMatrix",C.matrixWorldInverse);let Qe=ve.map.cameraPosition;Qe!==void 0&&Qe.setValue(q,qt.setFromMatrixPosition(C.matrixWorld)),xe.logarithmicDepthBuffer&&ve.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,Xn=!0,qn=!0)}if(Ut.needsLights&&(De.state.sunShadowMap.length>0&&ve.setValue(q,"sunShadowMap",De.state.sunShadowMap,jt),De.state.directionalShadowMap.length>0&&ve.setValue(q,"directionalShadowMap",De.state.directionalShadowMap,jt),De.state.spotShadowMap.length>0&&ve.setValue(q,"spotShadowMap",De.state.spotShadowMap,jt),De.state.pointShadowMap.length>0&&ve.setValue(q,"pointShadowMap",De.state.pointShadowMap,jt)),Q.isSkinnedMesh){ve.setOptional(q,Q,"bindMatrix"),ve.setOptional(q,Q,"bindMatrixInverse");let Ue=Q.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ve.setValue(q,"boneTexture",Ue.boneTexture,jt))}Q.isBatchedMesh&&(ve.setOptional(q,Q,"batchingTexture"),ve.setValue(q,"batchingTexture",Q._matricesTexture,jt),ve.setOptional(q,Q,"batchingIdTexture"),ve.setValue(q,"batchingIdTexture",Q._indirectTexture,jt),ve.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ve.setValue(q,"batchingColorTexture",Q._colorsTexture,jt));let pn=et.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&V.update(Q,et,je),(Xn||Ut.receiveShadow!==Q.receiveShadow)&&(Ut.receiveShadow=Q.receiveShadow,ve.setValue(q,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(Ge.envMapIntensity.value=X.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=n_()),Xn){if(ve.setValue(q,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&Rs(Ge,qn),It&&j.fog===!0&&_t.refreshFogUniforms(Ge,It),_t.refreshMaterialUniforms(Ge,j,ut,kt,S.state.transmissionRenderTarget[C.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ue=y,Qe=0;for(let ai of S.state.lightProbeGridArray)ai.texture!==null&&(Ue.textures[Qe]=ai.texture,Ue.min[Qe]=ai.boundingBox.min,Ue.max[Qe]=ai.boundingBox.max,Ue.resolution[Qe]=ai.resolution,Ue.intensity[Qe]=ai.intensity,Qe++);for(let ai in Ue)Ue[ai].length=Qe;Ge.probesSH.value=Ue.textures,Ge.probesMin.value=Ue.min,Ge.probesMax.value=Ue.max,Ge.probesResolution.value=Ue.resolution,Ge.probesIntensity.value=Ue.intensity}or.upload(q,Cs(Ut),Ge,jt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(or.upload(q,Cs(Ut),Ge,jt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue(q,"center",Q.center),ve.setValue(q,"modelViewMatrix",Q.modelViewMatrix),ve.setValue(q,"normalMatrix",Q.normalMatrix),ve.setValue(q,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Ue=j.uniformsGroups;for(let Qe=0,ai=Ue.length;Qe<ai;Qe++){let pu=Ue[Qe];Dt.update(pu,je),Dt.bind(pu,je)}}return je}function Rs(C,X){C.ambientLightColor.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function yc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,X,et){let j=Ft.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ft.get(C.texture).__webglTexture=X,Ft.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:et,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let et=Ft.get(C);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,et=0){L=C,z=X,T=et;let j=null,Q=!1,It=!1;if(C){let Rt=Ft.get(C);if(Rt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(q.FRAMEBUFFER,Rt.__webglFramebuffer),H.copy(C.viewport),K.copy(C.scissor),ft=C.scissorTest,xt.viewport(H),xt.scissor(K),xt.setScissorTest(ft),O=-1;return}else if(Rt.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(Rt.__hasExternalTextures)jt.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let J=C.depthTexture;if(Rt.__boundDepthTexture!==J){if(J!==null&&Ft.has(J)&&(C.width!==J.image.width||C.height!==J.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let I=C.texture;(I.isData3DTexture||I.isDataArrayTexture||I.isCompressedArrayTexture)&&(It=!0);let k=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(k[X])?j=k[X][et]:j=k[X],Q=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?j=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(k)?j=k[et]:j=k,H.copy(C.viewport),K.copy(C.scissor),ft=C.scissorTest}else H.copy(St).multiplyScalar(ut).round(),K.copy(Xt).multiplyScalar(ut).round(),ft=$t;if(et!==0&&(j=P),xt.bindFramebuffer(q.FRAMEBUFFER,j)&&xt.drawBuffers(C,j),xt.viewport(H),xt.scissor(K),xt.setScissorTest(ft),Q){let Rt=Ft.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Rt.__webglTexture,et)}else if(It){let Rt=X;for(let I=0;I<C.textures.length;I++){let k=Ft.get(C.textures[I]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+I,k.__webglTexture,et,Rt)}}else if(C!==null&&et!==0){let Rt=Ft.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Rt.__webglTexture,et)}O=-1};function Ps(C){let X=Ft.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=xe.textureFormatReadable(C.format),X.__typeReadable=xe.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,et,j,Q,It,Wt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(I=I[Wt]),Array.isArray(I)&&(I=I[0]),I){let k=xt.getBoundFramebuffer(q.READ_FRAMEBUFFER);xt.bindFramebuffer(q.READ_FRAMEBUFFER,I);try{let J=C.textures[Rt],st=J.format,ct=J.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Rt);let Ot=Ps(J);if(Ot.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-j&&et>=0&&et<=C.height-Q&&q.readPixels(X,et,j,Q,yt.convert(st),yt.convert(ct),It)}finally{xt.bindFramebuffer(q.READ_FRAMEBUFFER,k)}}},this.readRenderTargetPixelsAsync=async function(C,X,et,j,Q,It,Wt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(I=I[Wt]),Array.isArray(I)&&(I=I[0]),I)if(X>=0&&X<=C.width-j&&et>=0&&et<=C.height-Q){let k=xt.getBoundFramebuffer(q.READ_FRAMEBUFFER);xt.bindFramebuffer(q.READ_FRAMEBUFFER,I);let J=C.textures[Rt],st=J.format,ct=J.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Rt);let Ot=Ps(J);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,te),q.bufferData(q.PIXEL_PACK_BUFFER,It.byteLength,q.STREAM_READ),q.readPixels(X,et,j,Q,yt.convert(st),yt.convert(ct),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(q.READ_FRAMEBUFFER,k);let Lt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Pd(q,Lt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,te),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,It),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(te),q.deleteSync(Lt),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,et=0){let j=Math.pow(2,-et),Q=Math.floor(C.image.width*j),It=Math.floor(C.image.height*j),Wt=X!==null?X.x:0,Rt=X!==null?X.y:0;jt.setTexture2D(C,0),xt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,et,0,0,Wt,Rt,Q,It),xt.unbindTexture()},this.copyTextureToTexture=function(C,X,et=null,j=null,Q=0,It=0){let Wt,Rt,I,k,J,st,ct,Ot,te,Lt=C.isCompressedTexture?C.mipmaps[It]:C.image;if(et!==null)Wt=et.max.x-et.min.x,Rt=et.max.y-et.min.y,I=et.isBox3?et.max.z-et.min.z:1,k=et.min.x,J=et.min.y,st=et.isBox3?et.min.z:0;else{let ve=Math.pow(2,-Q);Wt=Math.floor(C.width*ve),Rt=Math.floor(C.height*ve),C.isDataArrayTexture?I=Lt.depth:C.isData3DTexture?I=Math.floor(Lt.depth*ve):I=1,k=0,J=0,st=0}j!==null?(ct=j.x,Ot=j.y,te=j.z):(ct=0,Ot=0,te=0);let Vt=yt.convert(X.format),Zt=yt.convert(X.type),Ut;X.isData3DTexture?(jt.setTexture3D(X,0),Ut=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(jt.setTexture2DArray(X,0),Ut=q.TEXTURE_2D_ARRAY):(jt.setTexture2D(X,0),Ut=q.TEXTURE_2D),xt.activeTexture(q.TEXTURE0),xt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),xt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xt.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let De=xt.getParameter(q.UNPACK_ROW_LENGTH),me=xt.getParameter(q.UNPACK_IMAGE_HEIGHT),ri=xt.getParameter(q.UNPACK_SKIP_PIXELS),je=xt.getParameter(q.UNPACK_SKIP_ROWS),Is=xt.getParameter(q.UNPACK_SKIP_IMAGES);xt.pixelStorei(q.UNPACK_ROW_LENGTH,Lt.width),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Lt.height),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,k),xt.pixelStorei(q.UNPACK_SKIP_ROWS,J),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,st);let Xn=C.isDataArrayTexture||C.isData3DTexture,qn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let ve=Ft.get(C),Ge=Ft.get(X),pn=Ft.get(ve.__renderTarget),Ue=Ft.get(Ge.__renderTarget);xt.bindFramebuffer(q.READ_FRAMEBUFFER,pn.__webglFramebuffer),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Qe=0;Qe<I;Qe++)Xn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.get(C).__webglTexture,Q,st+Qe),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.get(X).__webglTexture,It,te+Qe)),q.blitFramebuffer(k,J,k+Wt,J+Rt,ct,Ot,ct+Wt,Ot+Rt,q.DEPTH_BUFFER_BIT,q.NEAREST);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||Ft.has(C)){let ve=Ft.get(C),Ge=Ft.get(X);xt.bindFramebuffer(q.READ_FRAMEBUFFER,F),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,B);for(let pn=0;pn<I;pn++)Xn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ve.__webglTexture,Q,st+pn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ve.__webglTexture,Q),qn?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ge.__webglTexture,It,te+pn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ge.__webglTexture,It),Q!==0?q.blitFramebuffer(k,J,k+Wt,J+Rt,ct,Ot,ct+Wt,Ot+Rt,q.COLOR_BUFFER_BIT,q.NEAREST):qn?q.copyTexSubImage3D(Ut,It,ct,Ot,te+pn,k,J,Wt,Rt):q.copyTexSubImage2D(Ut,It,ct,Ot,k,J,Wt,Rt);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else qn?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Ut,It,ct,Ot,te,Wt,Rt,I,Vt,Zt,Lt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Ut,It,ct,Ot,te,Lt.width,Lt.height,I,Vt,Lt.data):q.texSubImage3D(Ut,It,ct,Ot,te,Wt,Rt,I,Vt,Zt,Lt):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,It,ct,Ot,Wt,Rt,Vt,Zt,Lt.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,It,ct,Ot,Lt.width,Lt.height,Vt,Lt.data):q.texSubImage2D(q.TEXTURE_2D,It,ct,Ot,Wt,Rt,Vt,Zt,Lt);xt.pixelStorei(q.UNPACK_ROW_LENGTH,De),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,me),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,ri),xt.pixelStorei(q.UNPACK_SKIP_ROWS,je),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,Is),It===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(Ut),xt.unbindTexture()},this.initRenderTarget=function(C){Ft.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){z=0,T=0,L=null,xt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Wl={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},jumps:[["High Noon",[.16,.3,.44,.58,.72]],["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Dercum's Gulch",[.3,.6]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]}},_f=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,Xl=Object.hasOwn(Wl,_f||"")?_f:"abasin",Fn=Wl[Xl];var Pe=Fn.size,Ie=Pe/2;function Zh(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./${Fn.data}/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let a=atob(r),o=new Uint8Array(a.length);for(let l=0;l<o.length;l++)o[l]=a.charCodeAt(l);n.remove(),t(o)},document.head.append(n)})}async function qh(s){let t=new Blob([await Zh(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function yf(s,t,e,n){let i=t*t,r=new Float32Array(i),a=0;for(let o=0;o<t;o++){let l=0;for(let c=0;c<t;c++){let h=o*t+c,d=s[h]|s[h+i]<<8,p=d>>>1^-(d&1);c===0?(a+=p,l=a):l+=p,r[h]=e+l*n}}return r}async function va(s){let t=await createImageBitmap(new Blob([await Zh(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var i_=24;async function Mf(s=()=>{}){let t=0,e=f=>f.then(u=>(s(++t/9),u)),n=await e(Zh("world.json").then(f=>JSON.parse(new TextDecoder().decode(f)))),[i,r,a,o,l,c,h,d]=await Promise.all([e(qh("height.bin")),e(qh("far.bin")),e(qh("trees.bin")),e(va("mask.png")),e(va("light.webp")),e(va("photo.webp")),e(va("paved.png")),e(va("lane.png"))]),p=new Yh(n,yf(i,Ie,n.base,n.q),o.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=d,p.far=yf(r,n.far.n,n.far.base,n.far.q),p.readTrees(a),p.placeJumps(),p}var s_=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Yh=class{constructor(t,e,n){this.info=t,this.height=e,this.mask=n,this.jumps=[],this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=Pe/n,r=this.info.treeq||16,a=this.tx=new Float32Array(e),o=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(n*n+1),d=new Uint32Array(e);for(let u=0;u<e;u++)a[u]=(t[u]|t[u+e]<<8)/r,o[u]=(t[u+2*e]|t[u+3*e]<<8)/r,l[u]=(t[u+4*e]&127)/4,c[u]=t[u+4*e]>>7,d[u]=Math.min(n-1,o[u]/i|0)*n+Math.min(n-1,a[u]/i|0),h[d[u]+1]++;for(let u=0;u<n*n;u++)h[u+1]+=h[u];let p=h.slice(),f=this.tlist=new Uint32Array(e);for(let u=0;u<e;u++)f[p[d[u]]++]=u}eachTree(t,e,n,i){let r=Pe/256,a=Math.max(0,(t-n)/r|0),o=Math.min(255,(t+n)/r|0),l=Math.max(0,(e-n)/r|0),c=Math.min(255,(e+n)/r|0);for(let h=l;h<=c;h++)for(let d=a;d<=o;d++){let p=h*256+d;for(let f=this.tstart[p];f<this.tstart[p+1];f++)i(this.tlist[f])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=this.height,h=(1-o)**3/6,d=(3*o*o*o-6*o*o+4)/6,p=o*o*o/6,f=1-h-d-p,u=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,g=l*l*l/6,m=1-u-v-g,M=w=>w<0?0:w>Ie-1?Ie-1:w,_=M(r-1),y=M(r),b=M(r+1),S=M(r+2),x=w=>(w=M(w)*Ie,c[w+_]*h+c[w+y]*d+c[w+b]*f+c[w+S]*p);return x(a-1)*u+x(a)*v+x(a+1)*m+x(a+2)*g}surface(t,e,n){let i=Math.min(Ie-2,Math.max(0,t/2-.5)),r=Math.min(Ie-2,Math.max(0,e/2-.5)),a=i|0,o=r|0,l=i-a,c=r-o,h=this.mask,d=(o*Ie+a)*4+n;return((h[d]*(1-l)+h[d+4]*l)*(1-c)+(h[d+Ie*4]*(1-l)+h[d+Ie*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));for(let a of this.jumps)n+=r_(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,a=e-i;r=r*r*(3-2*r),a=a*a*(3-2*a);let o=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(o+(l-o)*r+(c-o)*a+(o-l-c+h)*r*a)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,a=Math.floor(r+.5),o=9,l=9;for(let d=a-1;d<=a+1;d++){let p=(d&1)*.5,f=Math.floor(i-p+.5);for(let u=f-1;u<=f+1;u++){let v=u+p+(this.rnd(u,d,0)-.5)*.42,g=d+(this.rnd(u,d,1)-.5)*.42,m=i-v,M=(r-g)*.866,_=Math.sqrt(m*m+M*M);_<o?(l=o,o=_):_<l&&(l=_)}}let c=Math.min(1,(l-o)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,o*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),a=(this.y(t,e-n)-this.y(t,e+n))/(2*n),o=1/Math.sqrt(r*r+a*a+1);return i[0]=r*o,i[1]=o,i[2]=a*o,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let a of this.info.runs){let o=a.box||(a.box=a.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<o[0]-n||t>o[2]+n||e<o[1]-n||e>o[3]+n))for(let l=1;l<a.line.length;l++){let c=a_(t,e,a.line[l-1],a.line[l]);c<r&&(r=c,i=a)}}return i}placeJumps(){let t=Fn.jumps;for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=Fi(i.line);n.forEach((a,o)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=wn(i.line,a*r+c),[d,p]=this.slope(h[0],h[1],8),f=Math.hypot(d,p);if(f<.14||f>.5)continue;let u=-d/f,v=-p/f,g=h[0]+v*7,m=h[1]-u*7,M=!0;for(let y=-20;y<45&&M;y+=6)this.eachTree(g+u*y,m+v*y,5,b=>{Math.hypot(this.tx[b]-g-u*y,this.tz[b]-m-v*y)<5&&(M=!1)});this.jumps.some(y=>Math.hypot(y.x-g,y.z-m)<60)&&(M=!1);let _=this.surface(g,m,2)-Math.abs(f-.3)*2;M&&(!l||_>l.score)&&(l={x:g,z:m,dx:u,dz:v,score:_,run:e})}l&&this.jumps.length<i_&&(l.h=[1.7,2.6,3.4,2.2,4][o%5],l.up=l.h*3.1,l.flat=l.h*2.2,l.down=l.h*5,l.w=4.5+l.h*.6,this.jumps.push(l))})}}};function r_(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,a=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||a>s.w+1.6)return 0;let o;if(r<=0){let l=1+r/s.up;o=s.h*l*l}else if(r<.5)o=s.h*(1-r*.5);else if(r<s.flat)o=s.h*.75;else{let l=(r-s.flat)/s.down;o=s.h*.75*(1-l*l*(3-2*l))}return o*(1-s_(s.w,s.w+1.6,a))}function a_(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=i*i+r*r,o=a?((s-e[0])*i+(t-e[1])*r)/a:0;return o=Math.min(1,Math.max(0,o)),(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var Fi=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function wn(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var vi=9.81,Sf=78,bf=.86,ur=1/120,Jh=.98,wf=.5,Tf=1.16,Tn=(s,t,e)=>Math.min(e,Math.max(t,s)),ts=s=>Math.atan2(Math.sin(s),Math.cos(s)),_a=s=>(s=Tn(s,0,1),s*s*(3-2*s)),Af=.95,o_={},hr=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:Jh,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let a=this.x+Math.sin(e+n)*r,o=this.z-Math.cos(e+n)*r;this.w.eachTree(a,o,1.3,l=>{Math.hypot(this.w.tx[l]-a,this.w.tz[l]-o)<1.3&&(i=!1)})}if(i)return ts(e+n)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),n=this.w;if(this.away=0,e<3||this.air)return t;let i=Math.atan2(this.vx,-this.vz),r=Tn(e*1.7,9,30),a=t*.5,o=c=>{let h=i+c,d=Math.sin(h),p=-Math.cos(h),f=r;return n.eachTree(this.x+d*r/2,this.z+p*r/2,r/2+2,u=>{let v=n.tx[u]-this.x,g=n.tz[u]-this.z,m=v*d+g*p;m>0&&m<f&&Math.abs(v*p-g*d)<1.5&&(f=m)}),f},l=o(a);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let d=o(h)-Math.abs(h-a)*r*.35;d>c&&(c=d,this.away=h)}c<=l?this.away=0:this.away=Tn((this.away-a)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return Tn(t+this.away,-1,1)}step(t,e=ur){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=o_);let a=this.down>0?0:Tn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&(a=this.help(a)),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<9||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=Af,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,a,e):this.ski(t,a,e),this.x=Tn(this.x,12,Pe-12),this.z=Tn(this.z,12,Pe-12),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,a=this.down>0,o=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*o,this.z-this.vz*o,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],d=Math.hypot(l,h,c);l/=d,h/=d,c/=d;let p=h*r[2]-c*r[1],f=c*r[0]-l*r[2],u=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let g=this.vx*l+this.vy*h+this.vz*c,m=this.vx*p+this.vy*f+this.vz*u,M=Math.hypot(g,m),_=i.surface(this.x,this.z,0),y=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*y));let b=t.tuck&&!a,S=t.brake&&!a,x=Math.abs(this.edge),w=15*Math.cos(x*1.02)/(b?.62:1),R=0;if(!a){let Xt=M/w*Math.sign(this.edge)*_a(x/.25),$t=(1.25+.35*y-.5*_)*vi/Math.max(M,2.5),Z=this.edge*(this.easy?3.2/(1+(M/11)**2):2.5/(1+(M/7)**2));if(R=Tn(Xt+Z,-$t-.5,$t+.5),S&&M>.4){let tt=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||ts(this.yaw-tt)||1)>0?1:-1),R=Tn(ts(tt+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=ts(this.yaw+R*n)}let A=vi*r[1],D=this.load,U=-vi*h,P=-vi*f,F=a?.7:b?.2:.52,B=.5*bf*F*M/Sf+(this.easy&&!a?Math.max(0,M-(b?17:11))*.045:0),z=(a?.36+.16*this.downT:.032+.012*(this.fresh||0)+.035*(1-y)+_*.4)*A*D;g+=(U-B*g)*n,m+=(P-B*m)*n,g-=Math.sign(g)*Math.min(Math.abs(g),z*n);let T=(a?.3:S?this.easy?.95:.62:(1.05+.5*y)*(.55+.45*_a(x*1.6)+.35*_a(1-M/4)))*A*Math.max(.15,D),L=Math.abs(m),O=Math.min(L,T*n);if(m-=Math.sign(m)*O,!a&&!S&&(g+=Math.sign(g)*O*.32*Math.min(1,Math.abs(g)/6)),this.slip=L,this.carve=Math.abs(R)*M/vi,this.vx=l*g+p*m,this.vy=h*g+f*m,this.vz=c*g+u*m,this.lean+=(Tn(Math.atan2(R*M,vi),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let Xt=Math.exp(-7*n);this.vx*=Xt,this.vy*=Xt,this.vz*=Xt}this.skating=!!b&&M<4.2&&U<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let Y=this.y,H=Y+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let K=i.y(this.x,this.z),ft=(K-Y)/n,W=t.jump&&!a;this.crouch=Tn(this.crouch+(W?n*3.2:-n*7),0,1);let it=0;this.wasJump&&!W&&!a&&(it=1.7+2.5*this.jumpLoad),W&&(this.jumpLoad=this.crouch),this.wasJump=W;let vt=!a&&this.speed>4&&this.lastG-ft>1.6&&this.lastG>this.vy-1,kt=this.lastG;this.lastG=vt?0:ft;let ut=(a?.3:this.rise>0?.56+(Jh-.56)*_a(1-this.rise/Af):b?.68:Jh)-(W?.28*this.crouch:0),Pt=this.legV,Jt=Tn(95*(ut-this.leg)+15*(ft-Pt)+vi,0,62);Pt+=(Jt-vi)*n;let St=H+Pt*n-K;this.load+=(Jt/vi-this.load)*.2,St<wf&&!a&&(Pt=Math.max(Pt,ft),St=wf),a&&(St=Tn(St,.25,.45),Pt=ft),this.leg=St,this.legV=Pt,this.y=K,!a&&(vt||it||this.rise<=0&&St>Tf||Jt<=0&&St>ut+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=it||vt?Math.max(this.vy,vt?kt:ft*.92)+(it||(W?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(Pt,this.vy+3)),this.y=K+.02,this.jumped=!!it||vt&&!!W,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(St,Tf),(it||vt&&W)&&this.emit("pop"))}fly(t,e,n){let i=.5*bf*(t.tuck?.3:.55)*this.speed/Sf;if(this.vx-=this.vx*i*n,this.vy-=(vi+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let a=this.jumped?1:_a((this.airT-.4)/.3);e*=a,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let o=Tn(t.flip||0,-1,1);this.flipV+=(o*6.6-this.flipV)*Math.min(1,n*(o?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=ts(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*4;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),a=Math.abs(ts(this.yaw-i)),o=!1;a>Math.PI/2&&(a=Math.PI-a,o=!0);let l=Math.abs(ts(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let d=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),f=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",n);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",n);else if(a>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!o&&r>2&&(this.yaw=i),o&&r>1&&(this.yaw=ts(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:d,flips:p,back:f,grab:this.grabT,clean:a<.4&&l<.4,switch:o})}this.spin=this.flip=0,this.spinV=this.flipV=0;let u=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];u<0&&(this.vx-=u*e[0],this.vy-=u*e[1],this.vz-=u*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;if(e.liftHit){let n=e.liftHit(this.x,this.z);if(n&&this.y<e.y(this.x,this.z)+6){let[i,r,a,o]=n,l=o?(this.x-i)/o:1,c=o?(this.z-r)/o:0,h=-(this.vx*l+this.vz*c);this.x=i+l*(a+.02),this.z=r+c*(a+.02),h>0&&(this.vx=(this.vx+l*h*1.25)*.55,this.vz=(this.vz+c*h*1.25)*.55),h>3.5&&!t&&this.crash("Hit a lift tower",h)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],a=this.z-e.tz[n],o=.32+i*.012,l=Math.hypot(r,a);if(l>o+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?a/l:0,d=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(o+.24),this.z=e.tz[n]+h*(o+.24),d>0&&(this.vx=(this.vx+c*d*1.25)*.55,this.vz=(this.vz+h*d*1.25)*.55),d>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",d)});for(let n of e.info.buildings){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!vs(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),a=this.x-i[0],o=this.z-i[1],l=Math.hypot(a,o)||1;a/=l,o/=l,this.x+=a*.4,this.z+=o*.4,this.vx=a*1.5,this.vz=o*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function vs(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var Oe=`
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
`,_i=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,Ef=`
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
float detail(vec2 p){ vec3 m = textureLod(tMask, p/${Pe}., 0.).rgb; float y = 0.; if (m.g > .01) y += m.g*mogul(p);
  y += (1.-m.b)*(1.-m.g)*(.10*rn(p*.23)+.035*rn(p*.9)); return y + jumps(p); }
`;var Cf="out vec4 o; in vec2 vUv;",Rf="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",_s=(s,t,e,n,i,r={})=>{let a=new Ii(s,t,e,n,i);return Object.assign(a,{magFilter:He,minFilter:He,wrapS:Pn,wrapT:Pn},r),a.needsUpdate=!0,a},ya=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),ql=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let a={generateMipmaps:!0,minFilter:bn,anisotropy:8},o={magFilter:Re,minFilter:Re},l=_s(e.height,Ie,Ie,rr,vn,o),c=_s(ya(e.mask),Ie,Ie,Ze,We,a),h=_s(ya(e.light),Ie,Ie,Ze,We,a),d=e.photo,p=_s(ya(d.data),d.w,d.w,Ze,We,a),f=_s(e.rand,256,256,Ze,We,o);this.quadCam=new Ki(-1,1,1,-1,0,1),this.quad=new ue(new ei(2,2)),this.quad.frustumCulled=!1,this.qs=new Xi,this.qs.add(this.quad);let u=(y,b)=>new sn(y,y,{type:Un,format:Ze,depthBuffer:!1,generateMipmaps:!!b,minFilter:b?bn:He,magFilter:He,anisotropy:b?8:1}),v=u(Ie,!0);this.pass(new de({glslVersion:Se,uniforms:{tH:{value:l}},vertexShader:Rf,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${Cf}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Ie-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let g=e.jumps,m=[],M=[];for(let y=0;y<24;y++){let b=g[y];m.push(b?new we(b.x,b.z,b.dx,b.dz):new we),M.push(b?new we(b.h,b.up,b.flat,b.w):new we)}this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([y,b,S])=>({rt:u(y,!0),n:y,size:b,step:S,c:new At(-1e6,0)})),this.dm=new de({glslVersion:Se,uniforms:{tMask:{value:c},tRand:{value:f},uJA:{value:m},uJB:{value:M},uJN:{value:g.length},uC:{value:new At},uS:{value:1},uE:{value:.1}},vertexShader:Rf,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${Ef} uniform vec2 uC; uniform float uS, uE; ${Cf} void main(){ vec2 p = uC+(vUv-.5)*uS; float a = detail(p); o = vec4(a, (detail(p+vec2(uE,0.))-a)/uE, (detail(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:_s(ya(e.paved.data),e.paved.w,e.paved.w,Ze,We,a)},tLane:{value:_s(ya(e.lane.data),Ie,Ie,Ze,We,a)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new G},uD1:{value:new G}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let d=c*i+h;n.push(d,d+i,d+1,d+1,d+i,d+i+1)}let a=new di;a.setAttribute("position",new Kt(e,3)),a.setIndex(n),this.inst=new cn(new Float32Array(3*600),3).setUsage(ni),a.setAttribute("aNode",this.inst);let o=new de({glslVersion:Se,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${Ie-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Oe}${_i} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/${Pe}.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new ue(a,o);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=Ie>>4,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<Ie;r++)for(let a=0;a<Ie;a++){let o=(r>>4)*e+(a>>4),l=t[r*Ie+a];l<n[o]&&(n[o]=l),l>i[o]&&(i[o]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1&&!(e&1);){let r=this.pyr.at(-1),a=e/2,o=new Float32Array(a*a),l=new Float32Array(a*a);for(let c=0;c<a;c++)for(let h=0;h<a;h++){let d=2*c*e+2*h;o[c*a+h]=Math.min(r.lo[d],r.lo[d+1],r.lo[d+e],r.lo[d+e+1]),l[c*a+h]=Math.max(r.hi[d],r.hi[d+1],r.hi[d+e],r.hi[d+e+1])}e=a,this.pyr.push({n:e,lo:o,hi:l})}}update(t,e,n){this.levels.forEach((h,d)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let p=h.size/h.n*8;h.c.set(Math.round(e.x/p)*p,Math.round(e.z/p)*p),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.pass(this.dm,h.rt),this.uniforms["uD"+d].value.set(h.c.x,h.c.y,h.size)});let i=0,r=this.inst.array,a=new Sn,o=(h,d,p)=>{let f=32<<h,u=this.pyr[h],v=p*u.n+d,g=d*f,m=p*f,M=u.lo[v]-4,_=u.hi[v]+4;if(a.min.set(g,M,m),a.max.set(g+f,_,m+f),!n.intersectsBox(a))return;let y=Math.hypot(Math.max(g-t.x,0,t.x-g-f),Math.max(M-t.y,0,t.y-_),Math.max(m-t.z,0,t.z-m-f));if(h&&y<f*1.7){for(let b=0;b<4;b++)o(h-1,2*d+(b&1),2*p+(b>>1));return}i<600&&(r[i*3]=g,r[i*3+1]=m,r[i*3+2]=f,i++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let d=0;d<c;d++)o(l,d,h);this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),a=new Float32Array(i*i*3),o=[],l=(d,p)=>n[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,d))];for(let d=0;d<i;d++)for(let p=0;p<i;p++){let f=(d*i+p)*3,u=2*p,v=2*d;r[f]=t.x+(u+.5)*t.cell,r[f+1]=l(u,v),r[f+2]=t.z+(v+.5)*t.cell;let g=(l(u+1,v)-l(u-1,v))/80,m=(l(u,v+1)-l(u,v-1))/80,M=Math.hypot(g,1,m);a[f]=-g/M,a[f+1]=1/M,a[f+2]=-m/M}for(let d=0;d<i-1;d++)for(let p=0;p<i-1;p++){let f=d*i+p,u=r[f*3],v=r[f*3+2];u>90&&u<Pe-170&&v>90&&v<Pe-170||o.push(f,f+i,f+1,f+1,f+i,f+i+1)}let c=new be;c.setAttribute("position",new Be(r,3)),c.setAttribute("normal",new Be(a,3)),c.setIndex(o);let h=new ue(c,new de({glslVersion:Se,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Oe} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${Pe-8}.&&vP.z>8.&&vP.z<${Pe-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function Pf(s){let t=new ue(new ta(1,48,24),new de({glslVersion:Se,side:rn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${Oe} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function l_(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,a=(d,p)=>{n.strokeStyle=p?"#6d6660":"#3a2c22",n.lineCap="round";for(let u=1022;u>24;u-=8)n.lineWidth=2+11*(u/1024),n.beginPath(),n.moveTo(d,u),n.lineTo(d,u-9),n.stroke();let f=p?34:74;for(let u=0;u<f;u++){let v=u/f,g=14+v*(1024*(p?.8:.93)),m=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let M=0;M<(p?2:7);M++){let _=M%2?1:-1,y=m*(M<2?1:.35+.6*r()),b=y*(p?.1:.34+.2*r()),S=g+(r()-.5)*12;if(p){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(d,S),n.quadraticCurveTo(d+_*y*.5,S-4,d+_*y,S+b),n.stroke();continue}let x=Math.max(3,y/3.2|0);for(let w=0;w<=x;w++){let R=w/x,A=d+_*y*R,D=S+b*R*R,U=11*(1-R*.55)+3,P=18+30*r()*(.5+R*.5);n.strokeStyle=`rgb(${P*.72|0},${P*1.22|0},${P*.88|0})`,n.lineWidth=1.9;for(let F=0;F<3;F++)n.beginPath(),n.moveTo(A,D),n.lineTo(A+_*U*(.3+.5*r()),D+U*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let w=1;w<=x;w++){let R=w/x;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(d+_*y*R,S+b*R*R-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*R,0,7),n.fill())}}}};a(128,!1),a(384,!0);let o=n.getImageData(0,0,512,1024),l=o.data,c=new Uint8Array(l);for(let d=0;d<l.length;d+=4)if(!c[d+3]){let p=d/4%512;l[d]=p<256?38:110,l[d+1]=p<256?56:104,l[d+2]=p<256?48:98,l[d+3]=0}let h=new Ii(new Uint8Array(l.buffer),512,1024,Ze,We);return h.generateMipmaps=!0,h.minFilter=bn,h.magFilter=He,h.anisotropy=4,h.needsUpdate=!0,h}var If=s=>`${Oe}${s?_i:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,Yl=class{constructor(t,e,n,i){this.w=t,this.group=new qe,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:l_()},uNear:{value:this.near},tLight:n},a=t.info.trees,o=this.ty=new Float32Array(a);for(let S=0;S<a;S++)o[S]=t.base(t.tx[S],t.tz[S])-.25;let l=new be;l.setAttribute("position",new Kt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new de({glslVersion:Se,side:ge,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${Pe}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:If(!1)}),h=256,d=Pe/h,p=Array.from({length:d*d},()=>[]);for(let S=0;S<a;S++)p[Math.min(d-1,t.tz[S]/h|0)*d+Math.min(d-1,t.tx[S]/h|0)].push(S);if(this.thin=!i&&a>3e5,this.thin)for(let S of p)S.sort((x,w)=>(Math.imul(x,2654435761)>>>0)-(Math.imul(w,2654435761)>>>0));for(let S of p){if(!S.length)continue;let x=new Float32Array(S.length*4),w=new Float32Array(S.length),R=new Sn;S.forEach((U,P)=>{x.set([t.tx[U],o[U],t.tz[U],t.th[U]],P*4),w[P]=t.tdead[U],R.expandByPoint(new G(t.tx[U],o[U],t.tz[U])),R.expandByPoint(new G(t.tx[U],o[U]+t.th[U],t.tz[U]))});let A=new di;A.index=l.index,A.setAttribute("position",l.attributes.position),A.setAttribute("aT",new cn(x,4)),A.setAttribute("aK",new cn(w,1)),A.instanceCount=S.length,A.boundingSphere=R.getBoundingSphere(new In),A.boundingSphere.radius+=6;let D=new ue(A,c);this.group.add(D),(this.cards||=[]).push(D)}let f=[],u=[],v=[],g=[],m=(S,x,w)=>(f.push(...S),u.push(...x),v.push(...w),f.length/3-1);for(let S=0;S<4;S++){let x=S*Math.PI/4,w=Math.cos(x),R=Math.sin(x),A=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([D,U])=>m([D*w,U,D*R],[(D*.98+.5)*.5,1-U],[D*w*1.8,.5,D*R*1.8]));g.push(A[0],A[1],A[2],A[0],A[2],A[3])}let M=9,_=()=>(M=M*16807%2147483647)/2147483647;for(let S=0;S<64;S++){let x=Math.pow((S+.5)/64,.8),w=S*2.39996,R=.93-.84*x,A=(.06+.44*Math.pow(x,.75))*(.8+.4*_()),D=A*.38,U=.075+.1*x,P=Math.cos(w),F=Math.sin(w),B=.3+.6*_(),z=(O,Y,H)=>[P*O-F*Y,R-H,F*O+P*Y],T=[P*.7,.75,F*.7],L=[m(z(0,-U*.4,0),[.25,B-.05],T),m(z(0,U*.4,0),[.25,B+.05],T),m(z(A*.6,U*.6,D*.4),[.25+.13,B+.05],T),m(z(A*.6,-U*.6,D*.4),[.25+.13,B-.05],T),m(z(A,U*.35,D),[.25+.205,B+.05],T),m(z(A,-U*.35,D),[.25+.205,B-.05],T)];g.push(L[0],L[1],L[2],L[0],L[2],L[3],L[3],L[2],L[4],L[3],L[4],L[5])}for(let S=0;S<=6;S++){let x=S/6*Math.PI*2,w=Math.cos(x),R=Math.sin(x);if(m([w*.035,-.03,R*.035],[.25,.97],[w,.1,R]),m([w*.012,.7,R*.012],[.25,.97],[w,.1,R]),S){let A=f.length/3-4;g.push(A,A+1,A+3,A,A+3,A+2)}}let y=new di;y.setAttribute("position",new Kt(f,3)),y.setAttribute("uv",new Kt(u,2)),y.setAttribute("normal",new Kt(v,3)),y.setIndex(g),this.a=new cn(new Float32Array(this.max*4),4).setUsage(ni),this.k=new cn(new Float32Array(this.max),1).setUsage(ni),y.setAttribute("aT",this.a),y.setAttribute("aK",this.k),y.instanceCount=0;let b=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${Pe}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new ue(y,new de({glslVersion:Se,side:ge,uniforms:r,vertexShader:b+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:If(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new ue(y,new de({glslVersion:Se,side:ge,uniforms:{...r,uTime:e.uTime},vertexShader:b+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let a=r.geometry,o=a.boundingSphere,l=a.attributes.aK.count;a.instanceCount=Math.hypot(o.center.x-t.x,o.center.z-t.z)>1500?l>>1:l}if(this.reach)for(let r of this.cards){let a=r.geometry.boundingSphere;r.visible=Math.hypot(a.center.x-t.x,a.center.z-t.z)<this.reach+a.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let a=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;a<n*n&&i.push([a,r])}),i.length>this.max?(i.sort((r,a)=>r[0]-a[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],a)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],a*4),this.k.array[a]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};function yi(s,t,e={}){return new de({glslVersion:Se,side:e.side??fi,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${Pe}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Oe}${_i} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var c_=(s,t)=>{let e=new ye(t).getRGB({},mn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Be(i,3)),s};function Je(s){let t=[],e=[],n=[],i=[];for(let[a,o,l]of s){a=a.clone(),l&&a.applyMatrix4(l),c_(a,o);let c=t.length/3;t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array),n.push(...a.attributes.color.array);let h=a.attributes.position.count;if(a.index)for(let d of a.index.array)i.push(d+c);else for(let d=0;d<h;d++)i.push(d+c)}let r=new be;return r.setAttribute("position",new Kt(t,3)),r.setAttribute("normal",new Kt(e,3)),r.setAttribute("color",new Kt(n,3)),r.setIndex(i),r}var Yt=(s,t,e,n=0,i=0,r=0)=>new se().compose(new G(s,t,e),new Ce().setFromEuler(new Ye(n,i,r)),new G(1,1,1)),Nt=(s,t,e)=>new Yi(s,t,e),Ae=(s,t,e,n=10)=>new us(s,t,e,n);function Lf(s,t,e,n={}){let i=[],r=[],a=(v,g,m,M)=>{i.push(...v,...g,...m);for(let _=0;_<3;_++)r.push(...M)},o=(v,g,m,M,_)=>{a(v,g,m,_),a(v,m,M,_)},l=[.42,.28,.19],c=[.45,.43,.41],h=[.16,.22,.28],d=[.95,.96,.98];for(let v of s.info.buildings){if(n[v.name])continue;let g=v.p,m=g.length,M=v.y-3,_=v.y+v.h,y=0;for(let A=0;A<m;A++)y+=g[A][0]*g[(A+1)%m][1]-g[(A+1)%m][0]*g[A][1];let b=y<0?g:[...g].reverse();b.forEach((A,D)=>{let U=b[(D+1)%m],P=Math.hypot(U[0]-A[0],U[1]-A[1]),F=(U[0]-A[0])/P,B=(U[1]-A[1])/P,z=B*.06,T=-F*.06,L=(O,Y,H=0)=>[A[0]+F*O+z*H,Y,A[1]+B*O+T*H];o(L(0,M),L(0,v.y+1.1),L(P,v.y+1.1),L(P,M),c),o(L(0,v.y+1.1),L(0,_),L(P,_),L(P,v.y+1.1),l);for(let O=v.y+1.5;O+1.5<_;O+=3)for(let Y=1.2;Y+1.6<P;Y+=2.8)for(let H of[-1,1]){let K=[L(Y,O,H),L(Y,O+1.4,H),L(Y+1.7,O+1.4,H),L(Y+1.7,O,H)];o(...K,h)}});let S=b.reduce((A,D)=>A+D[0],0)/m,x=b.reduce((A,D)=>A+D[1],0)/m,w=b.map(A=>{let D=Math.hypot(A[0]-S,A[1]-x);return[A[0]+(A[0]-S)/D*.9,A[1]+(A[1]-x)/D*.9]}),R=jn.triangulateShape(w.map(A=>new At(A[0],A[1])),[]);for(let A of R)a(...A.map(D=>[w[D][0],_+.5,w[D][1]]),d);w.forEach((A,D)=>{let U=w[(D+1)%m];o([A[0],_-.15,A[1]],[A[0],_+.5,A[1]],[U[0],_+.5,U[1]],[U[0],_-.15,U[1]],d)})}let p=new be;p.setAttribute("position",new Kt(i,3)),p.setAttribute("color",new Kt(r,3)),p.computeVertexNormals();let f=new qe;f.add(new ue(p,yi(t,e,{side:ge}))),f.children[0].frustumCulled=!1;let u=[];for(let v of s.jumps)for(let g of[-1,1])for(let[m,M]of[[0,"#e8581c"],[-v.up,"#1c62e8"]]){let _=v.x+v.dx*m-v.dz*g*(v.w+1.2),y=v.z+v.dz*m+v.dx*g*(v.w+1.2);u.push([Ae(.035,.035,2,6),M,Yt(_,s.y(_,y)+.8,y)])}if(u.length){let v=new ue(Je(u),yi(t,e));v.frustumCulled=!1,f.add(v)}return f}var Mi=.54,jh=3.12,Qh=3.55,ze=2.9,On=3.72,dr=(s,t,e)=>new G(s,t,e),Zl=(s,t,e=14,n=7)=>new na(new js(s.map(i=>dr(...i)),!1,"catmullrom",.35),e,t,n),Ma=(s,t,e,n=.03)=>{let i=new ds,r=s/2-n,a=t/2-n;i.moveTo(-r,-a-n),i.lineTo(r,-a-n),i.quadraticCurveTo(r+n,-a-n,r+n,-a),i.lineTo(r+n,a),i.quadraticCurveTo(r+n,a+n,r,a+n),i.lineTo(-r,a+n),i.quadraticCurveTo(-r-n,a+n,-r-n,a),i.lineTo(-r-n,-a),i.quadraticCurveTo(-r-n,-a-n,-r,-a-n);let o=new tr(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return o.translate(0,0,-(e-n)/2),o},an="#a3abb0",ys="#2a2e32",Jl="#23272c",$h="#e2b117";function h_(s,t){let e=s*Mi,n=e/2+.05,i=-jh,r=[];if(r.push([Nt(.13,.15,t?.62:.34),ys,Yt(0,-.02,0)],[Ae(.05,.05,.3,8),an,Yt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let a of[-.22,.22])r.push([Ae(.07,.07,.05,10),"#111",Yt(.12,.06,a,0,0,Math.PI/2)]);r.push([Zl([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),an]),r.push([Zl([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),an]),r.push([Nt(e+.1,.05,.05),an,Yt(0,i-.1,.12)],[Nt(e+.1,.05,.05),an,Yt(0,i-.1,-.22)],[Nt(e+.06,.05,.04),an,Yt(0,i+.62,.32)]);for(let a=0;a<s;a++){let o=(a-(s-1)/2)*Mi;r.push([Ma(Mi-.05,.09,.46),Jl,Yt(o,i-.045,-.1,.05)],[Ma(Mi-.05,.56,.08),Jl,Yt(o,i+.34,.27,-.16)],[Ma(Mi-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",Yt(o,i+.53,.245,-.16)])}return Je(r)}var u_=s=>{let t=s*Mi,e=-jh;return Je([[Nt(.07,1.8,.07),an,Yt(.12,-.9,.1)],[Nt(t+.1,.05,.05),an,Yt(0,-1.82,.25)],...[-1,1].map(n=>[Nt(.05,1.35,.05),an,Yt(n*(t/2+.05),e+.66,.25)]),[Nt(t,.09,.46),Jl,Yt(0,e-.04,-.1)],[Nt(t,.56,.08),Jl,Yt(0,e+.34,.27,-.16)]])};function d_(s){let t=s*Mi,e=t/2-.02,n=[[Zl([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),ys]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*Mi+Mi/2,a=s===2?0:r;n.push([Zl([[a,-.33,-.6],[a,-.7,-.62],[a,-1,-.6]],.017,8,5),ys],[Ae(.02,.02,s===2?.8:.86,6),ys,Yt(a,-1,-.6,0,0,Math.PI/2)])}return Je(n)}function Nf(s){let t=[[Nt(ze*2+.5,.34,.36),an,Yt(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([Nt(.16,.5,3.2),ys,Yt(e*(ze-.1),-.45,0)]);return Je(t)}for(let e of[-1,1]){let n=e*ze;t.push([Nt(.1,.16,3),"#7d868c",Yt(n-e*.13,-.52,0)],[Nt(.12,.42,.5),an,Yt(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([Nt(.08,.12,1.25),"#6b747a",Yt(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([Ae(.215,.215,.07,18),"#17191b",Yt(n,-.24,r,0,0,Math.PI/2)],[Ae(.15,.15,.09,12),"#9aa3a9",Yt(n,-.24,r,0,0,Math.PI/2)])}t.push([Nt(.42,.03,3.6),"#868f95",Yt(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([Nt(.03,.03,3.6),$h,Yt(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([Nt(.03,.95,.03),$h,Yt(n-e*.73,-.45,i)]);t.push([Nt(.11,1.75,.11),an,Yt(n-e*.95,0,0)],[Nt(.12,.1,.12),$h,Yt(n-e*.3,.86,0)])}return t.push([Nt(ze*2+.6,.13,.13),an,Yt(0,.88,0)],[Ae(.05,.05,.5,8),ys,Yt(0,1.1,0)]),Je(t)}var f_=Je([[new us(.27,.43,1,18,1,!0),an,Yt(0,.5,0)]]),p_=(()=>{let s=[];for(let t of[-.2,.2])s.push([Nt(.035,1,.035),"#79828a",Yt(t,.5,.62)]);for(let t=0;t<4;t++)s.push([Nt(.4,.025,.025),"#79828a",Yt(0,(t+.5)/4,.62)]);return s.push([Nt(.03,.03,.32),"#79828a",Yt(0,.5,.46)]),Je(s)})();function m_(s,t,e,n){let i=new ds;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new tr(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var Kh=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),$l=class{constructor(t,e,n){this.group=new qe,this.lifts=[];let i=yi(e,n,{gloss:.35}),r=yi(e,n,{gloss:.7,side:ge}),a=yi(e,n,{gloss:2.4,side:ge}),o=[],l=[],c=[],h=[],d=[];this.world=t,this.booths=[],this.lines=[];for(let m of t.info.lifts){let M=m.line;t.base(...M[0])>t.base(...M.at(-1))&&(M=[...M].reverse());let _=Fi(M);if(_<60)continue;let y=M[0],b=M.at(-1),S=Math.hypot(b[0]-y[0],b[1]-y[1]),x=(b[0]-y[0])/S,w=(b[1]-y[1])/S,R=Math.atan2(-x,-w),A=!!m.fast,D=A?5:2.4,U=t.info.pylons.map(L=>{let O=(L[0]-y[0])*x+(L[1]-y[1])*w;return Math.abs((L[0]-y[0])*-w+(L[1]-y[1])*x)<9&&O>12&&O<_-12?O:-1}).filter(L=>L>0).sort((L,O)=>L-O);if(U=U.filter((L,O)=>!O||L-U[O-1]>8),U.length<2){let L=Math.round(_/85);U=Array.from({length:L-1},(O,Y)=>(Y+1)*_/L)}let P=L=>{let O=-1e9;for(let Y of[-1,1])for(let H of[-4,0,4])O=Math.max(O,t.base(L[0]-w*Y*ze+x*H,L[1]+x*Y*ze+w*H));return O},F=[{s:0,y:P(y)+On},...U.map(L=>{let O=wn(M,L);return{s:L,y:t.base(...O)+9.6,p:O,tower:!0}}),{s:_,y:P(b)+On}],B={...m,line:M,len:_,dx:x,dz:w,yaw:R,pts:F,gap:ze,v:D,fast:A,arc:Math.PI*ze,rate:1,phase:0};B.total=2*(_+B.arc),this.lifts.push(B);for(let L=0;L<60;L++){let O=0;for(let Y=5;Y<_-5;Y+=4)for(let H of[-1,1]){let K=this.at(B,Y,H),ft=t.y(K[0],K[2])+On+Math.min(2.2,Math.min(Y,_-Y)*.06)-K[1];if(ft<=.01)continue;O++;let W=1;for(;W<F.length-1&&F[W].s<Y;)W++;((Y-F[W-1].s)/(F[W].s-F[W-1].s)>.5||W===1)&&W<F.length-1?F[W].y+=ft*.6:W>1&&(F[W-1].y+=ft*.6)}if(!O)break}let z=L=>{if(!A)return D;let O=(L+B.arc/2)%(B.total/2),Y=Math.abs(O>B.total/4?O-B.total/2:O)-B.arc/2;return .95+(D-.95)*Kh((Y-3)/11)};B.T=[0];for(let L=0;L<B.total;L+=.5)B.T.push(B.T.at(-1)+.5/z(L+.25));B.time=B.T.at(-1),B.n=Math.round(B.time/({6:8.5,4:7.5,2:6.2}[m.seats]||7)),B.gapT=B.time/B.n,B.booth=[],F.forEach((L,O)=>{if(L.tower){let Y=t.base(...L.p)-1.2;h.push({x:L.p[0],z:L.p[1],y:L.y,g:Y,yaw:R}),c.push([String(O),L.p[0]-x*.46,Math.min(L.y-2,Y+5.2),L.p[1]-w*.46,R,.62])}}),[[y,F[0].y,1],[b,F.at(-1).y,-1]].forEach(([L,O,Y])=>{let H=O-On,K=Yt(L[0],O,L[1],0,R),ft=(St,Xt,...$t)=>o.push([St,Xt,K.clone().multiply(Yt(...$t))]),W=-Y;if(A){l.push(["shell",K.clone().multiply(Yt(0,-.32,W*3.4))]),ft(Nt(1.3,On+4,1.6),"#b9c0c4",0,-On/2-2,W*-.6),ft(Nt(.8,On+4,1.1),"#b9c0c4",0,-On/2-2,W*6.6),ft(Nt(5,.25,14.4),"#50585e",0,-.3,W*3.4);for(let St of[-1,1]){ft(Nt(.12,.14,13.4),"#7f888e",St*ze,.22,W*3.4);for(let Xt=0;Xt<16;Xt++)ft(Ae(.16,.16,.1,10),"#16181a",St*ze,.42,W*(3.4+(Xt-7.5)*.8),0,0,Math.PI/2)}ft(Ae(2.7,2.7,.16,36),"#6b7379",0,.1,-W*.2)}else{ft(Ae(ze,ze,.1,40),"#8b9399",0,0,0),ft(new ea(ze-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let St=0;St<6;St++)ft(Nt(ze*1.9,.16,.14),"#666f75",0,.1,0,0,St*Math.PI/6);ft(Ae(.34,.34,.7,14),ys,0,.1,0),ft(Ae(.36,.5,On+4,18),an,0,-On/2-2.1,0),ft(Nt(.5,.42,5.6),an,0,.72,W*1.9),ft(Nt(.6,On+5,.6),an,0,-On/2-1.6,W*4.4),Y>0&&(ft(Ma(1.7,1.25,3,.18),"#2f5d8c",0,1.55,W*1.3),ft(Nt(1.74,.14,3.04),"#e8ecef",0,1.25,W*1.3))}let it=ze+3.1,vt=W*1.5,kt=L[0]-w*it+-x*vt,ut=L[1]+x*it-w*vt,Pt=Math.max(t.base(kt,ut),H-.6)-O,Jt=(St,Xt,$t,Z,tt,...lt)=>ft(St,Xt,it+$t,Pt+Z,vt+tt,...lt);this.booths.push([kt,ut]),B.booth.push([kt,ut]),Jt(Nt(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[St,Xt]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])Jt(Nt(.14,1.4,.14),"#4d3826",St,1.65,Xt);if(Jt(Nt(3.1,.14,3.5),"#3b2c20",0,2.38,0),Jt(Ma(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",Nt(2.16,1.3,2.56),K.clone().multiply(Yt(it,Pt+1.62,vt))]),Jt(Nt(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),Jt(Nt(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),Jt(Ae(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([m.name,L[0]+x*W*(A?-10.55:-.2)*-1*(Y>0,1),O+(A?1:2.75),L[1]+w*W*(A?-10.55:-.2)*-1,Y>0?R+Math.PI:R,3.6,1]),Y>0){let St=Math.min(4,Math.max(2,m.seats/2+1)),Xt=-On+.1;for(let $t=0;$t<=St;$t++)for(let Z=0;Z<5;Z++){let tt=ze+($t-St/2)*1.35,lt=3.5+Z*2.4,Mt=L[0]-w*tt-x*lt,mt=L[1]+x*tt-w*lt,qt=t.y(Mt,mt)-O;if(!this.blocked(kt,ut,Mt,mt)&&(ft(Ae(.028,.028,1.3,7),"#e8641c",tt,qt+.5,lt),Z)){let Ht=L[0]-w*tt-x*(lt-2.4),re=L[1]+x*tt-w*(lt-2.4),ae=t.y(Ht,re)-O,fe=Math.hypot(2.4,qt-ae);ft(Nt(.022,.022,fe),"#1c3f8f",tt,(qt+ae)/2+1,lt-1.2,Math.atan2(-(qt-ae),2.4))}}for(let $t=0;$t<St;$t++)for(let Z=0;Z<4;Z++){let tt=ze+($t+.5-St/2)*1.35,lt=4.2+Z*2+($t*7+Z*3)%5*.1;this.lines.push([L[0]-w*tt-x*lt,L[1]+x*tt-w*lt,R+(($t*5+Z*3)%7-3)*.07,B])}ft(Nt(2.6,.05,.16),"#c81e1e",ze,Xt-.02,1.4)}});let T=[];for(let L=0;L<B.total;){let O=this.loop(B,L);T.push([O[0],O[1]+0,O[2]]),L+=L>_&&L<_+B.arc||L>2*_+B.arc?.6:5}d.push(T)}let p=(m,M,_=!0)=>{let y=new ue(m,M);return y.frustumCulled=!1,this.group.add(y),_&&this.solid.push(y),y};this.solid=[],p(Je(o),i);let f=m_(15.4,6.5,2.35,.85),u=[],v=[];for(let m of l)if(m[0]==="glass")v.push([m[1],"#1d2a33",m[2]]);else{let M=m[1];u.push([f,"#dfe5e9",M]);for(let _ of[-1,1])v.push([Nt(.05,.72,12.6),"#101820",M.clone().multiply(Yt(_*3.4,1.12,0))]),u.push([Nt(.06,.16,13.2),"#b3261e",M.clone().multiply(Yt(_*3.36,.42,0,0,0,_*-.1))]);for(let _ of[-1,1])v.push([Nt(4.6,.85,.05),"#101820",M.clone().multiply(Yt(0,1.2,_*7.7))])}p(Je(u),r),p(Je(v),a);let g=(m,M,_=!0)=>{let y=new Li(m,i,M);return y.frustumCulled=!1,y.count=0,this.group.add(y),_&&this.solid.push(y),y};this.towers=h,this.tube=g(f_,h.length),this.heads=g(Nf(!1),24),this.ladders=g(p_,24),this.headF=g(Nf(!0),h.length,!1),this.kinds={};for(let m of[2,4,6])this.kinds[m]={near:g(h_(m,m===6),14),far:g(u_(m),320,!1),bar:g(d_(m),14)};this.ribbon=tu(d,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(eu(c,e,n)),this.cx=this.cz=1e9,this.m=new se,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],a=t.pts[i],o=Math.min(1,Math.max(0,(e-r.s)/(a.s-r.s))),l=r.y+(a.y-r.y)*o-4*o*(1-o)*(a.s-r.s)*.016,c=wn(t.line,e);return[c[0]-t.dz*n*ze,l,c[1]+t.dx*n*ze]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/ze:(e-2*t.len-t.arc)/ze,r=n?t.line.at(-1):t.line[0],a=(n?t.pts.at(-1):t.pts[0]).y,o=n?1:-1,l=o*ze*Math.cos(i),c=o*ze*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,a,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let a=this.chairU(t,r),o=a>=e?a-e:1e6+e-a;o<i&&(i=o,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*Mi}taken(t,e,n){let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new Ye(0,0,0,"YXZ"),i=new Ce,r=dr(0,0,0),a=dr(1,1,1),o=this.m,l=new se,c={2:[0,0],4:[0,0],6:[0,0]},h=this.riders;h&&h.begin();for(let d of this.lifts){let p=this.kinds[d.seats]||this.kinds[4],f=c[d.seats]||c[4];for(let u=0;u<d.n;u++){let v=this.chairU(d,u),g=this.loop(d,v),m=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(m>1500)continue;let M=e&&e.L===d&&e.i===u,_=M?0:Math.sin(d.phase*1.3+u*2.1)*.018;if(i.setFromEuler(n.set(_,- -g[3],0)),o.compose(r.set(g[0],g[1],g[2]),i,a),m<42&&f[0]<14){p.near.setMatrixAt(f[0],o);let y=v<d.len,b=y?1-Kh((v-14)/8)+Kh((v-d.len+26)/8):1;p.bar.setMatrixAt(f[0]++,l.copy(o).multiply(Yt(0,-jh+.64,.22,b*1.75)))}else f[1]<320&&p.far.setMatrixAt(f[1]++,o);if(h&&m<420&&v>1.5&&v<d.len-2)for(let y=0;y<d.seats;y++)this.taken(d,u,y)&&!(M&&y===e.k)&&h.add(l.copy(o).multiply(Yt(this.seat(d,u,y),-Qh,0)),u*7+y*3+d.seats,m)}}for(let d of[2,4,6]){let p=this.kinds[d];p.near.count=p.bar.count=c[d][0],p.far.count=c[d][1];for(let f of[p.near,p.bar,p.far])f.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let d=0,p=0,f=0;for(let u of this.towers){let v=u.y-.7-u.g,g=Math.hypot(u.x-t.x,u.z-t.z);i.setFromEuler(n.set(0,u.yaw,0)),this.tube.setMatrixAt(f++,o.compose(r.set(u.x,u.g,u.z),i,dr(1,v,1))),g<170&&d<24?(this.ladders.setMatrixAt(d,o),this.heads.setMatrixAt(d++,o.compose(r.set(u.x,u.y,u.z),i,a))):this.headF.setMatrixAt(p++,o.compose(r.set(u.x,u.y,u.z),i,a))}this.tube.count=f,this.heads.count=this.ladders.count=d,this.headF.count=p;for(let u of[this.tube,this.heads,this.ladders,this.headF])u.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let a=r?i.line.at(-1):i.line[0],o=Math.hypot(t-a[0],e-a[1]);if(o<.75+n)return[a[0],a[1],.75+n,o];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function tu(s,t,e,n,i=0){let r=[],a=[],o=[],l=[];for(let p of s)for(let f=0;f<p.length;f++){let u=p[Math.max(0,f-1)],v=p[Math.min(p.length-1,f+1)],g=dr(v[0]-u[0],v[1]-u[1],v[2]-u[2]).normalize(),m=r.length/3;for(let M of[-1,1])r.push(...p[f]),a.push(g.x,g.y,g.z),o.push(M);f&&l.push(m-2,m-1,m,m-1,m+1,m)}let c=new be,h=(p,f)=>new Kt(p,f);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(a,3)),c.setAttribute("aS",h(o,1)),c.setIndex(l);let d=new ue(c,new de({glslVersion:Se,side:ge,uniforms:{...t,uR:{value:e},uCol:{value:dr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Oe} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return d.frustumCulled=!1,d.renderOrder=2,d}function eu(s,t,e,n={}){let i=[...new Set(s.map(b=>b[0]))],r=b=>b.length>3,a=document.createElement("canvas"),o=128,l=[],c=0;for(let b of i)l.push([b,c]),c+=o;let h=Math.ceil(c/2048),d=640;a.width=d*h,a.height=Math.min(2048,c||1);let p=a.getContext("2d"),f={};p.textAlign="center",p.textBaseline="middle";for(let[b,S]of l){let x=Math.floor(S/2048)*d,w=S%2048,R=r(b)?d:128,A=n[b]||{};p.fillStyle=A.bg||(r(b)?"#163a5c":"#f4f4f0"),p.fillRect(x,w,R,o),p.strokeStyle=A.fg||(r(b)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(x+7,w+7,R-14,o-14),p.fillStyle=A.fg||(r(b)?"#fff":"#111");let D=b.split("|");D.forEach((U,P)=>{let F=r(b)?D.length>1?50:66:84;do p.font=`800 ${F}px system-ui,sans-serif`;while(p.measureText(U).width>R-44&&(F-=3)>14);p.fillText(U,x+R/2,w+o*(P+.5)/D.length*(D.length>1?.84:1)+(D.length>1?o*.08:4))}),f[b]=[x/a.width,w/a.height,R/a.width,o/a.height,R/o]}let u=[],v=[],g=[],m=[];for(let[b,S,x,w,R,A]of s){let[D,U,P,F,B]=f[b],z=A/B,T=Math.cos(R),L=Math.sin(R),O=u.length/3;for(let[Y,H]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])u.push(S+T*Y*A,x+H*z,w-L*Y*A),g.push(L,0,T),v.push(D+P*(Y+.5),U+F*(.5-H));m.push(O,O+1,O+2,O,O+2,O+3)}let M=new hs(a);M.flipY=!1,M.anisotropy=8,M.generateMipmaps=!0,M.minFilter=bn;let _=new be;_.setAttribute("position",new Kt(u,3)),_.setAttribute("normal",new Kt(g,3)),_.setAttribute("uv",new Kt(v,2)),_.setIndex(m);let y=new ue(_,new de({glslVersion:Se,side:ge,uniforms:{...t,tLight:e,tS:{value:M}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Oe} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return y.frustumCulled=!1,y}var nu=(s,t)=>(s>>4)*1024+(t>>4);function Uf(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(u,v)=>u>6&&v>6&&u<Pe-6&&v<Pe-6,i=(u,v,g,m)=>g.some(M=>M.some((_,y)=>y&&g_(u,v,M[y-1],_)<m*m)),r=t.lifts.map(u=>u.line),a=t.buildings.map(u=>[...u.p,u.p[0]]),o=(u,v,g)=>{let m={a:u,b:v,kind:g},M=Math.ceil(Math.hypot(v[0]-u[0],v[1]-u[1])/6);for(let _=0;_<=M;_++){let y=nu(u[0]+(v[0]-u[0])*_/M,u[1]+(v[1]-u[1])*_/M),b=e.grid.get(y);b||e.grid.set(y,b=[]),b.includes(m)||b.push(m)}return m},l=(u,v)=>{let g=[];for(let m=1;m<u.length;m++){let M=u[m-1],_=u[m],y=Math.max(1,Math.round(Math.hypot(_[0]-M[0],_[1]-M[1])/v));for(let b=m>1?1:0;b<=y;b++)g.push([M[0]+(_[0]-M[0])*b/y,M[1]+(_[1]-M[1])*b/y])}return g},c=(u,v)=>t.runs.some(g=>g.line.some((m,M)=>{if(!M)return!1;let _=g.line[M-1],y=m[0]-_[0],b=m[1]-_[1],S=v[0]-u[0],x=v[1]-u[1],w=y*x-b*S;if(!w)return!1;let R=((u[0]-_[0])*x-(u[1]-_[1])*S)/w,A=((u[0]-_[0])*b-(u[1]-_[1])*y)/w;return R>=0&&R<=1&&A>-.35&&A<1.35})),h=(u,v,g)=>{let m=null,M=0;for(let[_,y]of l(u,8)){let b=Math.hypot(...s.slope(_,y,3));if(!n(_,y)||b>1.35||i(_,y,a,5)||i(_,y,r,7)||v&&i(_,y,t.roads,12)){m=null;continue}let x=s.y(_,y),w=[_,x,y];if(e.poles.push(w),m&&!c([m[0],m[2]],[_,y])&&(e.spans.push([m,w]),o([m[0],m[2]],[_,y],"rope"),e.m+=Math.hypot(_-m[0],y-m[2]),v&&++M%8===4)){let R=_-m[0],A=y-m[2],D=Math.hypot(R,A),U=(_+m[0])/2,P=(y+m[2])/2,F=-A/D,B=R/D;g(U+F*3,P+B*3)||(F=-F,B=-B),e.signs.push([U,(x+m[1])/2,P,Math.atan2(F,B)])}m=w}},d=t.boundary,p=[...d,d[0]],f=(u,v)=>{let g=!1;for(let m=0,M=d.length-1;m<d.length;M=m++)d[m][1]>v!=d[M][1]>v&&u<(d[M][0]-d[m][0])*(v-d[m][1])/(d[M][1]-d[m][1])+d[m][0]&&(g=!g);return g};e.inside=f,h(p,!0,f);for(let u of t.ropes)h(u,!1);for(let u of t.gates)e.gates.push(u.map(([v,g])=>[v,s.y(v,g),g]));for(let u of t.fences){let v=null;for(let[g,m]of l(u,2.4)){if(!n(g,m)){v=null;continue}let M=[g,s.y(g,m),m];e.posts.push(M),v&&!c([v[0],v[2]],[g,m])&&(e.rails.push([v,M]),o([v[0],v[2]],[g,m],"fence")),v=M}}return e.cross=(u,v,g,m)=>{for(let M of new Set([nu(u,v),nu(g,m)]))for(let _ of e.grid.get(M)||[]){let{a:y,b}=_,S=g-u,x=m-v,w=b[0]-y[0],R=b[1]-y[1],A=S*R-x*w;if(Math.abs(A)<1e-9)continue;let D=((y[0]-u)*R-(y[1]-v)*w)/A,U=((y[0]-u)*x-(y[1]-v)*S)/A;if(D>=0&&D<=1&&U>=0&&U<=1){let P=Math.hypot(w,R),F=-R/P,B=w/P;return F*S+B*x>0&&(F=-F,B=-B),{kind:_.kind,nx:F,nz:B}}}return null},e}function g_(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var Df=1.12;function Ff(s,t,e){let n=s.ropes,i=new qe,r=yi(t,e),a=(b,S)=>{let x=new Li(b,r,Math.max(1,S.length));return x.count=S.length,S.forEach((w,R)=>x.setMatrixAt(R,w)),x.frustumCulled=!1,i.add(x),x},o=Je([[Ae(.017,.021,2.1,6),"#c9a767",Yt(0,.55,0)],[Ae(.024,.024,.22,6),"#e4561b",Yt(0,1.5,0)],...[.2,.6,1].map(b=>[Ae(.024,.024,.02,6),"#8f7340",Yt(0,b,0)])]),l=a(o,n.poles.map((b,S)=>Yt(b[0],b[1],b[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(b,S,x,w,R=5)=>Array.from({length:R+1},(A,D)=>{let U=D/R;return[b[0]+(S[0]-b[0])*U,b[1]+(S[1]-b[1])*U+x-4*U*(1-U)*w,b[2]+(S[2]-b[2])*U]});i.add(tu(n.spans.map(([b,S],x)=>c(b,S,Df,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],d=[];n.spans.forEach(([b,S],x)=>{let w=Math.max(2,Math.round(Math.hypot(b[0]-S[0],b[2]-S[2])/1.6)),R=.16+x*7%5*.025,A=Math.hypot(S[0]-b[0],S[2]-b[2])||1,D=(S[0]-b[0])/A*.05,U=(S[2]-b[2])/A*.05;for(let P=0;P<w;P++){let F=(P+.5)/w,B=b[0]+(S[0]-b[0])*F,z=b[1]+(S[1]-b[1])*F+Df-4*F*(1-F)*R,T=b[2]+(S[2]-b[2])*F,L=.26+P*3%4*.03;for(let[O,Y]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(B+D*O,z-L*Y,T+U*O),d.push(Y,x*3.7+P*1.3)}});let p=new be;p.setAttribute("position",new Kt(h,3)),p.setAttribute("uv",new Kt(d,2));let f=new ue(p,new de({glslVersion:Se,side:ge,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Oe} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));f.frustumCulled=!1,i.add(f);let u=n.signs.map(([b,S,x,w])=>["SKI AREA|BOUNDARY",b+Math.sin(w)*.05,S+1.02,x+Math.cos(w)*.05,w,1.5]),v=[];for(let[b,S]of n.gates){let x=[(b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2],w=Math.hypot(S[0]-b[0],S[2]-b[2]),R=Math.atan2(-(S[2]-b[2]),S[0]-b[0]);for(let A of[b,S])v.push([Ae(.07,.07,3.4,10),"#5b4630",Yt(A[0],A[1]+1.3,A[2])]);v.push([Nt(w+.3,.12,.1),"#5b4630",Yt(x[0],x[1]+2.95,x[2],0,R)]);for(let A of[0,Math.PI])u.push(["OPEN|ACCESS GATE",x[0]+Math.sin(R+A)*.08,x[1]+2.55,x[2]+Math.cos(R+A)*.08,R+A,Math.min(2.6,w*.8)])}if(v.length){let b=new ue(Je(v),r);b.frustumCulled=!1,i.add(b),i.solid2=b}u.length&&i.add(eu(u,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let g=Je([[Nt(.11,1.7,.11),"#6d5a45",Yt(0,.45,0)]]),m=a(g,n.posts.map((b,S)=>Yt(b[0],b[1],b[2],0,S*.3,Math.sin(S*5.1)*.03))),M=Je([.42,.8,1.16].map(b=>[Nt(1,.14,.035),"#8a7459",Yt(0,b,0)])),_=n.rails.map(([b,S])=>{let x=new G(S[0]-b[0],S[1]-b[1],S[2]-b[2]),w=x.length(),R=Math.atan2(-x.z,x.x);return Yt((b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2,0,R,Math.asin(x.y/w)).scale(new G(w+.1,1,1))}),y=a(M,_);return i.solid=[l,m,y,...i.solid2?[i.solid2]:[]],i}var x_=Math.PI*2,su=(s,t,e)=>Math.min(e,Math.max(t,s)),_n=(s,t,e)=>s+(t-s)*e,Sa=s=>(s=su(s,0,1),s*s*(3-2*s)),v_=.105,__=-.17,Of=1.7,Bf=3.7,y_=s=>.72+.3*Math.abs(s),ru=(s,t=0)=>Math.max(Math.abs(s)/y_(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),iu=(s,t)=>{let e=t>0?v_:__;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function zf(s,t,e=0){let n=Math.abs(ru(t,e)),i=Sa((Math.abs(t)-2)/1.4),r=_n(.61,.37,i),a=n?r*Math.abs(t)/n/2:0,o=su(a/.3,0,1),l=.3*o*(1-i*.75),c=-_n(.56,.74,i)*o;if(s-=Math.floor(s),s<r){let _=s/r,y=_<.16?l*(1-Sa(_/.16)):_>.55?c*Sa((_-.55)/.45)**1.3:0;return[...iu(_n(-a,a,_),y),y]}let h=(s-r)/(1-r),d=iu(a,c),p=iu(-a,l),f=n?(1-r)/n*Math.abs(t):0,u=2*h**3-3*h*h+1,v=h**3-2*h*h+h,g=-2*h**3+3*h*h,m=h**3-h*h,M=_n(.055+.035*o,.23,i)*Math.sin(Math.PI*h**_n(.8,.62,i));return[u*d[0]+g*p[0]+M,u*d[1]+g*p[1]+(v+m)*f*.8,h<.72?_n(c,l,Sa(h/.72))-i*.45*Math.sin(Math.PI*su(h/.7,0,1)):l]}function kf(s,t,e=0){let n=Sa((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(a,o)=>Math.cos(x_*a*(s-o));return{run:n,drop:_n(.018*i,.072,n),bob:_n(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-_n(.03,.012,n)*i*r(1,.3),yaw:-_n(.13,.16,n)*i*r(1,.02),tilt:-_n(.05,.06,n)*i*r(1,.3),chest:_n(.15,.24,n)*i*r(1,.04),pitch:-_n(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(a=>a*_n(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(a=>_n(.3+.26*i*Math.max(0,a*r(1,.05)),1.55+.22*a*r(1,.05),n))}}var un=(s=0,t=0,e=0)=>new G(s,t,e),fr=un(),nn=1/120;var Vf=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],Ms=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],Gf=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&un(...s)),S_=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],b_=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],w_=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],Kl=class{constructor(t,e,n,i,r=1,a=null,o=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(f=>f.clone()),this.q=this.p.map(f=>f.clone());let l=un(e.vx,e.vy,e.vz),c=l.length(),h=un(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let d=h.multiplyScalar(-Math.min(8.5,1.4+n*.42+c*.16)).add(un((o()-.5)*2.4,(o()-.5)*6,(o()-.5)*2.4)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((f,u)=>{let v=un().crossVectors(d,fr.copy(f).sub(p)).add(l);u>4&&u<9&&v.add(un(o()-.5,o()*.8,o()-.5).multiplyScalar(2.4)),this.q[u].addScaledVector(v,-nn)}),this.off=n>6||c>7,this.skis=[0,1].map(f=>{let u=a[f],v=un(0,.02,-.8).applyMatrix4(u),g=un(0,.02,.9).applyMatrix4(u),m=un(0,1,0).transformDirection(u),M=()=>(o()-.5)*2,_=l.clone().multiplyScalar(.75+o()*.35).add(un(M(),1+o()*2.2,M())),y=un(M()*2.2,M()*2.5,M()*2.2);return{p:[v,g],q:[v,g].map((b,S)=>b.clone().addScaledVector(_.clone().addScaledVector(y,S?1:-1),-nn)),up:m,len:v.distanceTo(g),at:this.off?.03+f*.16+o()*.12:1e9}}),this.tips=[0,1].map(f=>{let u=this.p[7+f].clone().add(un(0,-.7,.6));return{p:u,q:u.clone().addScaledVector(l,-nn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let a=this.w.normal(t.x,t.z,.4),o=(r+n-t.y)*a[1];t.x+=a[0]*o,t.y+=a[1]*o,t.z+=a[2]*o;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,d=l*a[0]+c*a[1]+h*a[2];l-=d*a[0],c-=d*a[1],h-=d*a[2];let p=Math.hypot(l,c,h),f=p?Math.min(1,i*Math.max(o,9.8*nn*nn)*1.3/p):0;return e.x+=l*f+a[0]*d*.85,e.y+=c*f+a[1]*d*.85,e.z+=h*f+a[2]*d*.85,!0}stick(t,e,n,i,r=1,a=1){let o=fr.subVectors(e,t),l=o.length()||1e-6,c=(l-n)/l*i,h=r+a;t.addScaledVector(o,c*r/h),e.addScaledVector(o,-c*a/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=nn;)this.acc-=nn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=nn;let a=9.81*nn*nn,o=0,l=un(),c=un();t.forEach((u,v)=>{o+=Ms[v],l.addScaledVector(u,Ms[v]),c.addScaledVector(fr.subVectors(u,e[v]),Ms[v])}),l.divideScalar(o),c.divideScalar(o);let h=(n.vx*nn-c.x)*5*nn+(n.x-l.x)*14*nn*nn,d=(n.vz*nn-c.z)*5*nn+(n.z-l.z)*14*nn*nn,p=Math.min(1,this.t/1.2)*.006;t.forEach((u,v)=>{let g=e[v],m=u.x,M=u.y,_=u.z,y=m-g.x,b=M-g.y,S=_-g.z;u.x+=c.x+(y-c.x)*(.997-p)+h,u.y+=c.y+(b-c.y)*(.997-p)-a,u.z+=c.z+(S-c.z)*(.997-p)+d,g.set(m,M,_)});let f=[];i.eachTree(l.x,l.z,2.2,u=>{f.push([i.tx[u],i.tz[u],.16+i.th[u]*.012])});for(let u=0;u<7;u++){if(u<6)for(let[g,m,M]of f){let _=l.x-g,y=l.z-m,b=Math.hypot(_,y)||1;t.forEach((S,x)=>{let w=S.x-g,R=S.z-m,A=Math.hypot(w,R),D=M+Vf[x];A<D&&(S.x+=_/b*(D-A),S.z+=y/b*(D-A))})}for(let[g,m,M]of S_)this.stick(t[g],t[m],Gf[g].distanceTo(Gf[m])*r,M,1/Ms[g],1/Ms[m]);for(let[g,m,M]of b_)this.stick(t[g],t[m],M*r,1,1/Ms[g],1/Ms[m]);for(let[g,m,M]of w_)t[g].distanceTo(t[m])<M*r&&this.stick(t[g],t[m],M*r,.5);let v=this.front(9,10);for(let[g,m,M,_]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let y=fr.copy(t[m]).sub(t[g]).dot(v)-t[M].clone().sub(t[g]).dot(v)*.5;if(y*_<.015){let b=(.015*_-y)*.4;t[m].addScaledVector(v,b),t[g].addScaledVector(v,-b*.3),t[M].addScaledVector(v,-b*.3)}}t.forEach((g,m)=>this.ground(g,e[m],Vf[m]*r,u?0:m>6&&m<9?.3:.42))}for(let u of this.skis)if(!(this.t<u.at)){u.p.forEach((v,g)=>{let m=u.q[g],M=v.x,_=v.y,y=v.z;v.x+=(M-m.x)*.998,v.y+=(_-m.y)*.998-a,v.z+=(y-m.z)*.998,m.set(M,_,y)});for(let v=0;v<3;v++){this.stick(u.p[0],u.p[1],u.len,1);let g=0;if(u.p.forEach((m,M)=>{g+=this.ground(m,u.q[M],.015,v?0:.34)}),g&&!v){let m=i.normal(u.p[0].x,u.p[0].z,.5);u.up.lerp(fr.set(...m),.05*g).normalize()}}}this.tips.forEach((u,v)=>{let g=u.p.x,m=u.p.y,M=u.p.z;u.p.x+=(g-u.q.x)*.996,u.p.y+=(m-u.q.y)*.996-a,u.p.z+=(M-u.q.z)*.996,u.q.set(g,m,M);for(let _=0;_<2;_++)this.stick(t[7+v],u.p,1*r,1,.1,1),this.ground(u.p,u.q,.01,_?0:.3)})}front(t,e){let n=fr.subVectors(this.p[e],this.p[t]).clone();return un().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var zt=(s=0,t=0,e=0)=>new G(s,t,e),ii=(s,t,e)=>Math.min(e,Math.max(t,s)),Ke=(s,t,e)=>{let n=ii(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},gr=Math.hypot,dn=(s,t,e,n,i,r,a)=>{let o=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=ii(((s-n[0])*o+(t-n[1])*l+(e-n[2])*c)/(o*o+l*l+c*c),0,1);return gr(s-n[0]-o*h,t-n[1]-l*h,e-n[2]-c*h)-r-(a-r)*h},An=(s,t,e,n,i)=>(gr((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),ba=(s,t,e,n,i,r)=>{let a=Math.abs(s-n[0])-i[0]+r,o=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return gr(Math.max(a,0),Math.max(o,0),Math.max(l,0))+Math.min(Math.max(a,o,l),0)-r};function jl(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,a,o]=i,l=new Float32Array(r*a*o),c=new Int32Array(r*a*o).fill(-1),h=[],d=[],p=[],f=(v,g,m)=>v+r*(g+a*m);for(let v=0;v<o;v++)for(let g=0;g<a;g++)for(let m=0;m<r;m++)l[f(m,g,v)]=s(t[0]+m*n,t[1]+g*n,t[2]+v*n);for(let v=0;v<o-1;v++)for(let g=0;g<a-1;g++)for(let m=0;m<r-1;m++){let M=0,_=0,y=0,b=0,S=0,x=f(m,g,v);for(let P=0;P<8;P++)l[f(m+(P&1),g+(P>>1&1),v+(P>>2))]<0&&(M|=1<<P);if(!M||M===255)continue;for(let P=0;P<8;P++)for(let F=1;F<8;F<<=1){let B=P|F;if(B===P||!((M>>P^M>>B)&1))continue;let z=l[f(m+(P&1),g+(P>>1&1),v+(P>>2))],T=l[f(m+(B&1),g+(B>>1&1),v+(B>>2))],L=z/(z-T);_+=(P&1)+(F===1?L:0),y+=(P>>1&1)+(F===2?L:0),b+=(P>>2)+(F===4?L:0),S++}_=t[0]+(m+_/S)*n,y=t[1]+(g+y/S)*n,b=t[2]+(v+b/S)*n;let w=n*.7,R=s(_+w,y,b)-s(_-w,y,b),A=s(_,y+w,b)-s(_,y-w,b),D=s(_,y,b+w)-s(_,y,b-w),U=gr(R,A,D)||1;c[x]=h.length/3,h.push(_,y,b),d.push(R/U,A/U,D/U)}let u=[1,r,r*a];for(let v=1;v<o-1;v++)for(let g=1;g<a-1;g++)for(let m=1;m<r-1;m++){let M=f(m,g,v);for(let _=0;_<3;_++){let y=l[M]<0,b=l[M+u[_]]<0;if(y===b)continue;let S=u[(_+1)%3],x=u[(_+2)%3],w=[c[M],c[M-S],c[M-S-x],c[M-x]];w.some(R=>R<0)||(y?p.push(w[0],w[1],w[2],w[0],w[2],w[3]):p.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:d,I:p}}var Ss=.095,T_=.41,A_=.4063,mr=.29,wa=.265,Bn=[.5,-.866,0],si=[.185,1.43,0],Hn=[si[0]+mr*Bn[0],si[1]+mr*Bn[1],0],au=[Hn[0]+wa*Bn[0],Hn[1]+wa*Bn[1],0],Ta=[0,.115,.03],ee={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},ou=17,Mn=(s,t)=>[s[0]*t,s[1],s[2]],yn={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function E_(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),a=An(s,t,e,[0,.955,.008],[.172,.135,.135]);a=Ke(a,dn(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),a=Ke(a,dn(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),a=Ke(a,dn(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),a=Ke(a,An(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),a=Ke(a,An(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(a-=.013*ii((t-.845)/.008,0,1));let o=dn(r,t,e,[Ss,.93,0],[.098,.52,-.006],.103,.074);o=Ke(o,dn(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),o=Ke(o,dn(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),a=Ke(a,o,.045);let l=dn(r,t,e,si,Hn,.076,.062);return l=Ke(l,dn(r,t,e,Hn,[Hn[0]+.235*Bn[0],Hn[1]+.235*Bn[1],0],.062,.05),.025),a=Ke(a,l,.035),t<.8?Math.max(a,n*ii((.8-t)/.06,0,1)-r):a}var C_=(s,t,e,n)=>{let i=ba(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=Ke(i,dn(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=Ke(i,dn(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),Ke(i,dn(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function R_(s,t,e){let n=t-.1,i=ba(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=Ke(i,dn(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=Ke(i,An(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,a]of[[.075,-.1],[.105,-.045]])i=Math.min(i,ba(s,t,e,[.02,r+.025,a],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,ba(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function Ql(s=1){let t=[],e=[],n=[],i=[],r=[],a=[],o=(M,_,y,b)=>{let S=t.length/3;for(let x=0;x<M.P.length;x+=3){let w=[M.P[x],M.P[x+1],M.P[x+2]],R=[M.Q[x],M.Q[x+1],M.Q[x+2]];if(b&&(w=b(w,1),R=b(R,0)),t.push(...w),e.push(...R),n.push(_),typeof y=="function"){let A=y(w);i.push(...A[0]),r.push(...A[1])}else i.push(y,0,0,0),r.push(1,0,0,0)}for(let x of M.I)a.push(x+S)},l=[[ee.pelvis,[0,.9,0],[0,.98,0],.13],[ee.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((M,_)=>[[ee.th[_],Mn([Ss,.9,0],M),Mn([.098,.53,0],M),.085],[ee.sh[_],Mn([.098,.51,0],M),Mn([.1,.2,.03],M),.08],[ee.ua[_],Mn([si[0]+.02,si[1]-.02,0],M),Mn(Hn,M),.07],[ee.fa[_],Mn(Hn,M),Mn(au,M),.055]])],c=([M,_,y])=>{let b=l.map(([R,A,D,U])=>R!==ee.pelvis&&R!==ee.chest&&Math.sign(A[0])!==Math.sign(M)&&Math.abs(M)>.012?[R,9]:[R,dn(M,_,y,A,D,U,U)]).sort((R,A)=>R[1]-A[1]),S=b[0][1],x=b.slice(0,4).map(R=>Math.max(0,1-(R[1]-S)/.085)**2),w=x.reduce((R,A)=>R+A);return[b.slice(0,4).map(R=>R[0]),x.map(R=>R/w)]};o(jl((M,_,y)=>E_(M,_,y,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),yn.cloth,c);let h=s>2.5,d=h?3:s>1.5?1.7:1,p=.0095*d,f=(M,_,y,b,S=p)=>o(jl(M,_,y,S),b,ee.head);f((M,_,y)=>{let b=An(M,_,y,[0,1.655,-.004],[.076,.108,.094]);return b=Ke(b,An(M,_,y,[0,1.595,-.028],[.052,.045,.06]),.03),b=Ke(b,dn(M,_,y,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),b},[-.1,1.5,-.15],[.1,1.79,.12],yn.skin),f((M,_,y)=>{let b=dn(M,_,y*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return b=Ke(b,An(M,_,y,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(b,_-1.634-y*.1)},[-.11,1.4,-.14],[.11,1.66,.12],yn.gaiter),f((M,_,y)=>{let b=Math.abs(M),S=An(M,_,y,[0,1.695,.012],[.114,.118,.139]);S=Ke(S,An(b,_,y,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*ii((y+.1)/.1,0,1)-(y>-.02?.11*ii((y+.02)/.05,0,1):0);if(S=Math.max(S,x-_),s<1.5)for(let w of[0,.042])S=Math.max(S,-ba(b,_,y,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],yn.helmet);let u=(M,_,y,b)=>{let S=gr(M*.92,y+.012);return Math.max(Math.abs(S-.102)-b,Math.abs(_-1.676-.004*Math.cos(M*40))-.037+.1*Math.max(0,.018-Math.abs(M))*(_<1.66?1:0)*8,y+.022+Math.abs(M)*.1)};h||f((M,_,y)=>u(M,_,y,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],yn.strap,.0085*d),f((M,_,y)=>{let b=gr(M*.92,y+.012);return Math.max(b-.1175-(h?.012:0),(h?.075:.1)-b,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(M))*.7:0),y+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],yn.lens,.0075*d),h||f((M,_,y)=>Math.max(Math.abs(An(M,_,y,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-y*.16)-.016,-y-.045),[-.14,1.6,-.1],[.14,1.78,.18],yn.strap,.01*d),h||f((M,_,y)=>{let b=.035+.012*Math.sin(_*28);return dn(M,_,y,[0,1.6,.085],[0,1.36,.125],b,.016)},[-.08,1.32,.02],[.08,1.67,.18],yn.hair,.013*d),f((M,_,y)=>{let b=.0022*Math.sin(Math.atan2(y,M)*26),S=An(M,_,y,[0,1.7,.01],[.109,.122,.131]),x=Math.max(An(M,_,y,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+y*.12)-.026),w=1.712-(y>0?.05*ii(y/.06,0,1):0);return Math.min(Math.max(Ke(S-b,x-b,.012),w-_),An(M,_,y,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(M*260)*Math.sin(_*260)*Math.sin(y*260))},[-.13,1.62,-.14],[.13,1.89,.17],yn.beanie);let v=zt(...Bn);[-1,1].forEach((M,_)=>{let y=new se().compose(zt(...Mn(au,M)),new Ce().setFromUnitVectors(zt(0,-1,0),zt(Bn[0]*M,Bn[1],0)),zt(1,1,1)),b=(P,F)=>{let B=zt(...P);return F?B.applyMatrix4(y):B.transformDirection(y),B.toArray()};o(jl(h?(P,F,B)=>An(P,F,B,[0,-.045,-.01],[.045,.062,.045]):(P,F,B)=>C_(P,F,B,M),[-.08,-.14,-.08],[.08,.1,.07],.0085*d),yn.glove,ee.fa[_],b),o(jl(R_,[-.1,.02,-.22],[.1,.41,.14],.0125*d),yn.boot,P=>{let F=ii((P[1]-.1)/.12,0,1),B=F*F*(3-2*F);return[[ee.foot[_],ee.sh[_],0,0],[1-B,B,0,0]]},(P,F)=>F?[P[0]+M*.1,P[1],P[2]]:P);let S=1.74,x=h?8:s>1.5?16:30,w={P:[],Q:[],I:[]},R=(P,F,B,z)=>{let T=w.P.length/3,L=zt(...F).sub(zt(...P)),O=zt(...B).sub(zt(...P)),Y=L.cross(O).normalize().toArray();for(let H of[P,F,B,z])w.P.push(...H),w.Q.push(...Y);w.I.push(T,T+1,T+2,T,T+2,T+3)},A=null;for(let P=0;P<=x;P++){let F=P/x,B=-(.47-F)*S,z=Math.abs(F-.5)*2,T=F<.1?Math.sqrt(Math.max(.02,1-((.1-F)/.1)**2)):F>.975?.8:1,L=(.044+.019*z*z)*T,O=F<.14?((.14-F)/.14)**2*.105:F>.94?((F-.94)/.06)**2*.022:0,Y=.006+.009*(1-z),H=[[-L,O,B],[L,O,B],[L,O+.004,B],[L*.82,O+Y,B],[-L*.82,O+Y,B],[-L,O+.004,B]];if(A)for(let K=0;K<6;K++)R(A[K],H[K],H[(K+1)%6],A[(K+1)%6]);A=H}let D=(P,F)=>{let[B,z,T]=P,[L,O,Y]=F,H=(K,ft,W)=>[B+L*K,z+O*ft,T+Y*W];R(H(-1,1,1),H(1,1,1),H(1,1,-1),H(-1,1,-1)),R(H(-1,-1,1),H(1,-1,1),H(1,1,1),H(-1,1,1)),R(H(1,-1,-1),H(-1,-1,-1),H(-1,1,-1),H(1,1,-1)),R(H(1,-1,1),H(1,-1,-1),H(1,1,-1),H(1,1,1)),R(H(-1,-1,-1),H(-1,-1,1),H(-1,1,1),H(-1,1,-1))};o(w,yn.ski,ee.ski[_]),w.P=[],w.Q=[],w.I=[],D([0,.027,-.2],[.027,.014,.05]),D([0,.052,-.205],[.026,.016,.026]),D([0,.027,.115],[.027,.014,.06]),D([0,.062,.125],[.024,.026,.022]),D([0,.02,.125],[.066,.004,.012]),o(w,yn.strap,ee.ski[_]);let U=(P,F,B,z)=>{let T=h?3:7;for(let L=0;L<T;L++){let O=(Y,H,K)=>[Math.cos(Y/T*6.2832)*K,H,Math.sin(Y/T*6.2832)*K];R(O(L,P,B),O(L,F,z),O(L+1,F,z),O(L+1,P,B))}};w.P=[],w.Q=[],w.I=[],U(-1.08,-.05,.0055,.008),o(w,yn.pole,ee.pole[_]),w.P=[],w.Q=[],w.I=[],U(-.07,.06,.014,.015),U(.06,.068,.015,.003),U(-1,-.985,.046,.02),U(-.985,-.98,.02,.005),o(w,yn.strap,ee.pole[_])});let g=new be,m=(M,_)=>new Kt(M,_);return g.setAttribute("position",m(t,3)),g.setAttribute("normal",m(e,3)),g.setAttribute("aMat",m(n,1)),g.setAttribute("aSk",m(i,4)),g.setAttribute("aSw",m(r,4)),g.setIndex(a),g}var Xf=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${ou}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${Pe}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,qf=s=>`${Oe}${_i} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var lu=s=>{let t=new ye;return t.setStyle(s),t},es=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],Hf,Wf,pr,Yf=!1,Zf=s=>{Yf=s};function ec(){return Yf?(pr||=Ql(3.1),[pr,pr,pr]):(Hf||=Ql(1),Wf||=Ql(1.9),pr||=Ql(3.1),[Hf,Wf,pr])}var Oi=new Ce,P_=zt(1,1,1),Xe=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new Ce().setFromRotationMatrix(new se().makeBasis(zt().crossVectors(e,n),e,n))},I_=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Ss,.93,0],[.098,.52,0],[.1,0,0],si,Hn,[0,0,0],[0,0,0]].flatMap(s=>[Mn(s,-1),s])],L_=[[ee.pelvis,[0,.95,0]],[ee.chest,[0,1.42,0]],[ee.head,[0,1.7,-.01]],...[[ee.chest,si],[ee.ua,Hn],[ee.fa,au],[ee.pelvis,[Ss,.93,0]],[ee.th,[.098,.52,0]],[ee.foot,[.1,Ta[1],Ta[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,Mn(t,e)]))],N_=Array(11).fill("#888"),nc=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],ic=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],sc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],D_=0,U_=s=>{let t=D_++;return{c:[s[0],s[1],s[2],s[3],s[1],sc[t%6],nc[(t*5+1)%6],ic[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var Si=class{constructor(t,e,n={}){this.root=new qe;let i=n.outfit||es[0];this.m=Array.from({length:ou},()=>new se),this.set=zt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:N_.map(lu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new de({glslVersion:Se,uniforms:r,vertexShader:Xf("skin"),fragmentShader:qf("skin"),side:ge});let[a,o]=ec();this.mesh=new ue(n.low?o:a,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...U_(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new de({glslVersion:Se,uniforms:{uB:r.uB,uSet:{value:zt(1,0,0)}},side:ge,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${ou}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new ue(o,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=zt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(lu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let a=zt().subVectors(e,t),o=a.length();o>(n+i)*.999&&(e.copy(t).addScaledVector(a,(n+i)*.999/o),o=(n+i)*.999),a.normalize();let l=(n*n+o*o-i*i)/(2*o),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(a,l).addScaledVector(r.clone().addScaledVector(a,-r.dot(a)).normalize(),c)}update(t,e,n,i){let r=this.pose,a=Math.min(1,n*9),o=(Z,tt)=>(r[Z]=(r[Z]||0)+(tt-(r[Z]||0))*a,r[Z]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",d=[-1,1],p=o("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),f=o("g",t.air&&e.grab?1:0),u=0,v=o("w",t.air||l||i?0:t.wedge||0),g=o("a",t.air?1:0),m=o("b",e.brake&&!l?1:0)*(t.brakeSide||0),M=o("e",t.edge||0),_=o("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let y=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),b=-(t.lean||0)*(1-g),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let x=i?0:Math.sin(Math.PI*r.dip)**2,w=l?kf(t.walk||0,t.walkV||0,t.walkTurn||0):null,R=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,D=t.skating?1:0,U=o("sk1",D),P=Math.sin(r.sk),F=l||_>.9?Math.sin(Math.PI*ii((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,B=d.map(Z=>zt(Z*(.115+.05*g+.04*Math.abs(M)),0,-Z*M*.13+0)),z=b*.95-m*.42,T=d.map((Z,tt)=>new Ye(f*-.3+g*.06,Z*(.3*v-.34*U),z+f*Z*.12+Z*.1*v));v>.01&&B.forEach((Z,tt)=>{Z.x+=d[tt]*.13*v}),U>.01&&B.forEach((Z,tt)=>{let lt=d[tt]*P,Mt=Math.max(0,lt),mt=Math.max(0,-lt);Z.x+=d[tt]*(.05+.3*Mt*Mt)*U,Z.z+=(.24*Mt*Mt-.1*mt)*U,Z.y+=.07*Math.max(0,Math.cos(r.sk)*-d[tt])*(1-Mt)*U});let L=t.soft?.046:.022;l&&B.forEach((Z,tt)=>{let[lt,Mt,mt]=zf((t.walk||0)+tt*.5,t.walkV||0,t.walkTurn||0),qt=c,Ht=Math.abs(t.walkV||0)>2.6?.065:.095;Z.set(d[tt]*((.115+.01*R*d[tt])*(1-qt)+Ht*qt),lt*qt,Mt*qt+d[tt]*.035*(1-qt)),T[tt].set(mt*qt,-d[tt]*(.16-.09*qt),0),Z.y-=.036*Math.cos(mt*qt)+L,Z.z-=.036*Math.sin(mt*qt)});let O=[0,0];if(l&&t.under){let Z=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,tt=Math.cos(Z),lt=Math.sin(Z);B.forEach((Mt,mt)=>{let qt=ii((t.under(this.root.position.x+(Mt.x*tt+Mt.z*lt)*this.scale,this.root.position.z+(Mt.z*tt-Mt.x*lt)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+mt]=(r["g"+mt]||0)+(qt-(r["g"+mt]||0))*Math.min(1,n*16),O[mt]=r["g"+mt],Mt.y+=O[mt]})}i&&B.forEach((Z,tt)=>{let lt=h?0:Math.sin(r.time*1.25+tt*1.9);Z.set(d[tt]*.125,h?0:.06+.008*lt,h?-.44:-.47+.035*lt),T[tt].set(h?0:.1+.07*lt,-d[tt]*.04,0)}),u>.02&&B.forEach((Z,tt)=>{Z.x+=d[tt]*.2*u,Z.y+=.14*u*tt,T[tt].y+=(tt?-.7:.5)*u,T[tt].z+=(tt?.3:-.2)*u});let Y=i?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),H=zt(-Math.sin(b)*Y*.96,Y*Math.cos(b),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);i&&H.set(0,h?.565:.56,h?.02:-.03),u>.01&&H.lerp(zt(.05,.26,.1),u),l&&H.set(w.sway*c+.028*R*A,.906-L-.01*A*Math.abs(R)+(w.bob-w.drop)*c+Math.min(O[0],O[1])*.85,.012-.03*w.run*c),U>.01&&(H.x-=.13*P*U,H.y-=.03*U),H.y-=.27*x,H.z+=.1*x,_&&!l&&(H.x+=.02*R*_);let K=i?h?-.1:.04:l?w.pitch*c-.035*A-.75*x+ii((t.walkUp||0)*-.35,-.22,.16)*c:-.75*x-U*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+f*.5+u*.4-g*.1),ft=b*-.42,W=l?w.chest*c:-M*.3+m*.75,it=new Ce().setFromEuler(l?new Ye(K*.5,w.yaw*c,w.tilt*c-.035*R*A,"YXZ"):new Ye(K*.42,W*.3,b*.5,"YXZ")),vt=new Ce().setFromEuler(new Ye(K,W,l?w.tilt*-.35*c+.02*R*A:b+ft-P*.1*U,"YXZ")),kt=zt(0,1,0),ut=(...Z)=>this.bone(...Z),Pt=Oi;ut(ee.pelvis,[0,.95,0],Pt,H,it);let Jt=zt(0,.04,0).applyQuaternion(it).add(H);Jt.y+=S,ut(ee.chest,[0,.99,0],Pt,Jt,vt);let St=(Z,tt,lt)=>zt(Z,tt-.99,lt).applyQuaternion(vt).add(Jt),Xt=St(0,1.497,.004),$t=new Ye(K*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),W*(l?.08:.45)-M*.22+(l?(t.walkTurn||0)*-.3:0)+(_||i||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?A:_):0),b*.18,"YXZ");ut(ee.head,[0,1.52,0],Pt,Xt,new Ce().setFromEuler($t)),this.eye.set(0,.16,-.13).applyEuler($t).add(Xt),d.forEach((Z,tt)=>{let lt=new Ce().setFromEuler(T[tt]),Mt=zt(...Ta).applyQuaternion(lt).add(B[tt]),mt=zt(Z*Ss,-.02,0).applyQuaternion(it).add(H),qt=zt(0,0,-1).applyQuaternion(lt),Ht=zt(Z*(i?.04:.1)-b*.35,.15,-1),re=this.joint(mt,Mt,T_,A_,Ht),ae=Mt.clone().sub(zt(...Ta).applyQuaternion(lt));ut(ee.foot[tt],[Z*.1,0,0],Pt,ae,lt),ut(ee.ski[tt],[0,0,0],Pt,ae,lt);let fe=zt().subVectors(re,mt),q=zt().subVectors(Mt,re),Le=zt(Z*.003,-.41,-0),ce=zt(Z*.002,-.405,.03),xe=zt(0,0,-1);ut(ee.th[tt],[Z*Ss,.93,0],Xe(Le,xe),mt,Xe(fe,Ht.clone().lerp(zt(0,1,0).applyQuaternion(it),fe.y>-.15?.9:0))),ut(ee.sh[tt],[Z*.098,.52,0],Xe(ce,xe),re,Xe(q,qt));let xt=St(Z*si[0],si[1],0),Ne=zt(Z*(.15+.22*g+.05*Math.abs(M)),-.25+.12*g+.03*_,-.36+.1*_),Ft=Ne.lerp(zt(-Z*.07,-.1,-.42),p);{let gt=Math.sin(r.sk*2);Ft.z+=(.1-.3*gt)*U,Ft.y+=(.1*gt-.04)*U}Ft.y+=Math.max(0,M*Z)*.06,Ft.z+=Math.max(0,-M*Z)*.06;{let gt=y*(r.sg===Z?1:0);Ft.z-=.12*gt,Ft.y-=.05*gt}if(Ft.applyEuler(new Ye(K*.3,W*.6,0)).add(xt),l){let gt=w.swing[tt]*c+.06*Math.sin(r.time*.9+tt)*A,rt=w.bend[tt]*c+.34*A,at=Z*(.24-.1*w.run*c);Ft.set(at*mr+Z*.02*A-Z*.1*w.run*c,-Math.cos(gt)*mr-Math.cos(gt+rt)*wa,-Math.sin(gt)*mr-Math.sin(gt+rt)*wa).multiplyScalar(.985).applyEuler(new Ye(K*.55,W*.7,0)).add(xt)}x>.01&&Ft.lerp(B[tt].clone().add(zt(Z*.09,.3,-.02)),x*.9),F>.01&&tt===1&&!i&&Ft.lerp(St(.075,1.6,-.215),Math.min(1,F*1.15)),h?Ft.set(Z*.14+Math.sin(r.time*.7+tt)*.015,.86+(tt?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Ft.set(Z*.17,.66,-.26),f>.01&&tt===1&&Ft.lerp(B[1].clone().add(zt(.1,.14,.12)),f),u>.01&&Ft.lerp(zt(Z*.6,.34+.22*Z,-.25),u);let jt=l?zt(Z*(.3+.5*(tt?F:0)),-.35,.85):zt(Z*.75,-.55,.45),N=this.joint(xt,Ft,mr,wa,jt),E=zt(Z*Bn[0],Bn[1],0),$=N.clone().sub(xt.clone().add(Ft).multiplyScalar(.5));$.length()<.02&&$.copy(jt),$.normalize().negate(),ut(ee.ua[tt],Mn(si,Z),Xe(E,xe),xt,Xe(zt().subVectors(N,xt),$));let pt=zt().subVectors(Ft,N).normalize();ut(ee.fa[tt],Mn(Hn,Z),Xe(E,xe),N,Xe(pt,$));let nt=Ft.clone().addScaledVector(pt,.065),_t=i?zt(Z*.06,-.25,-1):zt(Z*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===Z?.62*y:0));ut(ee.pole[tt],[0,0,0],Pt,nt,new Ce().setFromUnitVectors(kt,_t.normalize().negate()))})}bone(t,e,n,i,r){let a=r.clone().multiply(n.clone().invert());this.m[t].compose(i,a,P_).multiply(new se().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=x=>new se().multiplyMatrices(r.matrixWorld,this.m[x]);this.rag=new Kl(L_.map(([x,w])=>zt(...w).applyMatrix4(S(x))),t,i??t.hard??6,n,this.scale,ee.ski.map(S)),this.rise=0}let f=this.rag;f.step(e),r.quaternion.identity();let u=1/this.scale,v=f.p.map(S=>S.clone().sub(r.position).multiplyScalar(u)),g=zt().subVectors(v[1],v[0]).normalize(),m=f.front(9,10),M=f.front(3,4),_=g.clone().negate();this.bone(ee.pelvis,[0,.95,0],Oi,v[0],Xe(_,m)),this.bone(ee.chest,[0,1.42,0],Oi,v[1],Xe(_,M));let y=zt().subVectors(v[1],v[2]).normalize().lerp(_,.35),b=zt(0,.078,0).applyQuaternion(Xe(_,M)).add(v[1]);this.bone(ee.head,[0,1.52,0],Oi,b,Xe(y,M)),this.eye.copy(v[2]),[-1,1].forEach((S,x)=>{let w=zt().subVectors(v[11+x],v[9+x]),R=zt().subVectors(v[13+x],v[11+x]),A=m.clone().addScaledVector(g,.4),D=R.clone().normalize(),U=m.clone().addScaledVector(D,-m.dot(D));U.lengthSq()<.02&&U.copy(g),U.normalize(),this.bone(ee.th[x],[S*Ss,.93,0],Xe(zt(S*.003,-.41,0),zt(0,0,-1)),v[9+x],Xe(w,A)),this.bone(ee.sh[x],[S*.098,.52,0],Xe(zt(S*.002,-.405,.03),zt(0,0,-1)),v[11+x],Xe(R,U));let P=Xe(D.clone().addScaledVector(U,-.16),U),F=v[13+x].clone().sub(zt(...Ta).applyQuaternion(P));this.bone(ee.foot[x],[S*.1,0,0],Oi,F,P);let B=zt().subVectors(v[5+x],v[3+x]),z=zt().subVectors(v[7+x],v[5+x]),T=zt(S*Bn[0],Bn[1],0),L=v[3+x].clone().add(v[7+x]).multiplyScalar(.5).sub(v[5+x]);L.lengthSq()<.001&&L.copy(M),this.bone(ee.ua[x],Mn(si,S),Xe(T,zt(0,0,-1)),v[3+x],Xe(B,L)),this.bone(ee.fa[x],Mn(Hn,S),Xe(T,zt(0,0,-1)),v[5+x],Xe(z,L));let O=v[7+x].clone().addScaledVector(z.clone().normalize(),.065),Y=f.tips[x].p.clone().sub(r.position).multiplyScalar(u).sub(O).normalize();this.bone(ee.pole[x],[0,0,0],Oi,O,new Ce().setFromUnitVectors(zt(0,-1,0),Y));let H=f.skis[x];if(f.t<H.at)this.bone(ee.ski[x],[0,0,0],Oi,F,P);else{let K=zt().subVectors(H.p[0],H.p[1]).normalize(),ft=Xe(H.up.clone().negate(),K),W=H.p[1].clone().addScaledVector(K,.9*this.scale).sub(r.position).multiplyScalar(u);W.addScaledVector(H.up,-.02);let it=zt().crossVectors(K,H.up).normalize(),vt=zt().crossVectors(it,K);ft.setFromRotationMatrix(new se().makeBasis(it,vt,K.clone().negate())),this.bone(ee.ski[x],[0,0,0],Oi,W,ft)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new se().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let a=r.matrixWorld.clone().invert(),o=this.rise*this.rise*(3-2*this.rise),l=zt(),c=zt(),h=zt(),d=new Ce,p=new Ce;this.m.forEach((f,u)=>{let v=I_[u],g=new se().multiplyMatrices(a,this.from[u]),m=zt(...v).applyMatrix4(g),M=zt(...v).applyMatrix4(f);g.decompose(l,d,h),f.decompose(c,p,h),this.bone(u,v,Oi,M.lerp(m,o),p.slerp(d,o))})}planted(){this.set.x=3;let t=(e,n,i,r,a,o)=>this.m[e].compose(zt(n,i,r),new Ce().setFromEuler(new Ye(a,0,o)),zt(1,1,1));t(ee.ski[0],-.08,.7,.05,1.42,.02),t(ee.ski[1],.09,.72,.02,1.44,-.03),t(ee.pole[0],.42,.92,0,.05,.02),t(ee.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new be,i=t.attributes.position,r=t.attributes.normal,a=t.attributes.aSk.array,o=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=zt(),d=zt(),p=zt();for(let f=0;f<i.count;f++){d.set(0,0,0),p.set(0,0,0);for(let u=0;u<4;u++){let v=o[f*4+u];if(!v)continue;let g=this.m[a[f*4+u]];d.addScaledVector(h.fromBufferAttribute(i,f).applyMatrix4(g),v),p.addScaledVector(h.fromBufferAttribute(r,f).transformDirection(g),v)}l.set([d.x,d.y,d.z],f*3),p.normalize(),c.set([p.x,p.y,p.z],f*3)}if(n.setAttribute("position",new Be(l,3)),n.setAttribute("normal",new Be(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let f=[],u=t.index.array,v=t.attributes.aMat.array;for(let g=0;g<u.length;g+=3){let m=v[u[g]];m!==7&&m!==8&&!(m===9&&i.getY(u[g])<.2)&&f.push(u[g],u[g+1],u[g+2])}n.setIndex(f)}return n}},tc=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),a=o=>new cn(new Float32Array(i*o),o).setUsage(ni);r.setAttribute("iA",this.a=a(3)),r.setAttribute("iB",this.b=a(3)),r.setAttribute("iS",this.s=a(1)),this.mesh=new Li(r,new de({glslVersion:Se,side:ge,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:Xf("inst"),fragmentShader:qf("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=es.map(o=>o.map(lu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var En=(s,t,e)=>Math.min(e,Math.max(t,s)),rc=s=>Math.atan2(Math.sin(s),Math.cos(s)),ac=1/60,F_=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],cu=class{constructor(t,e,n=e%4){this.w=t,this.s=new hr(t),this.seed=e*7919+13,this.level=n,this.k=F_[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=Fi(e),i=0,r=0,a=1e9,o=0,l=0;for(let c=0;c<n;c+=8,r++){let h=wn(e,c),d=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,f=>{Math.hypot(this.w.tx[f]-h[0],this.w.tz[f]-h[1])<4.5&&(p=!0)}),p||i++,a-d<.35?l+=8:l=0,a=Math.min(a,d),o=Math.max(o,d-a,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=o}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=Fi(n),this.run=t,this.at=e;let i=this.r(-4,4),r=wn(n,e),a=wn(n,Math.min(this.L,e+12)),o=Math.hypot(a[0]-r[0],a[1]-r[1])||1,l=Math.atan2(a[0]-r[0],-(a[1]-r[1]));this.side=i,this.s.reset(r[0]-(a[1]-r[1])/o*i,r[1]+(a[0]-r[0])/o*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let c=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*c,this.s.vz=-Math.cos(l)*c,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),a=-Math.cos(n),o=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let d=t+r*h,p=e+a*h,f=!1;if(o.eachTree(d,p,1.7,u=>{Math.hypot(o.tx[u]-d,o.tz[u]-p)<1.9&&(f=!0)}),f||o.ropes&&o.ropes.cross(l,c,d,p)||o.liftHit&&o.liftHit(d,p,1.1))return h;l=d,c=p}return i+1}step(t){let e=this.s,n=ac,i=1e9,r=this.at;for(let F=this.at-6;F<this.at+24;F+=6){let B=wn(this.line,En(F,0,this.L)),z=Math.hypot(B[0]-e.x,B[1]-e.z);z<i&&(i=z,r=En(F,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let a=e.speed,o=wn(this.line,Math.min(this.L,r+9+a*1.2)),l=wn(this.line,Math.min(this.L,r+14+a*1.2)),c=Math.hypot(l[0]-o[0],l[1]-o[1])||1,h=o[0]-(l[1]-o[1])/c*this.side,d=o[1]+(l[0]-o[0])/c*this.side,p=Math.atan2(h-e.x,-(d-e.z)),f=this.w.slope(e.x,e.z,6),u=Math.hypot(...f);this.ph+=a/this.turn*Math.PI*n*(1+.25*Math.min(1,u));let v=this.max*(u>.5?.8:1),g=En((a-v)/(this.max*.35),-1,1),m=En(this.swing*(1+.55*g)*En(.35+u*2.2,.3,1.15),.12,1.25)*En(a/4,0,1),M=Math.sin(this.ph),_=p+(M+.16*Math.sin(this.ph*3))*m,y=En(6+a*1.7,8,32),b=this.clear(e.x,e.z,_,y);if(b<=y){let F=_,B=b-0;for(let z of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let T=this.clear(e.x,e.z,_+z,y),L=T-Math.abs(z)*2.5-Math.abs(rc(_+z-p))*2;L>B&&(B=L,F=_+z,b=T)}_=F}let S=Math.sin(e.yaw),x=-Math.cos(e.yaw),w=0;for(let F of t){if(F===e)continue;let B=F.x-e.x,z=F.z-e.z,T=Math.hypot(B,z),L=B*S+z*x,O=-B*x+z*S,Y=5+a*.8;T<Y&&L>0&&(_-=Math.sign(O||1)*(1-T/Y)*.9*En(1.6-Math.abs(O)/3,0,1),Math.abs(O)<1.6&&T<3+a*.4&&(w=1))}this.next-=n,this.next<0&&a>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let R=this.stop>0||!!w&&a>2;this.stuck=a<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?_=this.out??=e.clearWay():this.out=void 0;let A=rc(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let D=R&&a<1.2||e.air&&e.airT>.3?0:En(rc(_-e.yaw)*1.5-A*.16,-1,1);this.steer+=En(D-this.steer,-this.k.hands*n,this.k.hands*n);let U=b<2+a*a/11&&a>3;this.inp={steer:this.steer,brake:R||U||a>v*1.4&&!this.k.wedge,tuck:!R&&a<2.4};let P=this.k.wedge?En(.55+(a-this.max)*.4,.35,1)*En((a-1.6)/1.6,0,1):0;if(e.wedge+=(P-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&a>.5){let F=Math.exp(-n*e.wedge*(.25+Math.max(0,a-this.max)*.9));e.vx*=F,e.vy*=F,e.vz*=F}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(F=>F.type==="crash").length}},O_=new se,Jf=new G,$f=new G,Aa=new G,Ea=new G,oc=class{constructor(t,e,n,i,r){this.w=t,this.group=new qe,this.list=[],this.acc=0;for(let p=0;p<r;p++){let f=new cu(t,p+1,[1,2,3,0,2,1,3][p%7]),u=new Si(e,n,{outfit:es[(p+1)%es.length],low:!0,scale:.9+p*13%9*.018});u.up=new G(0,1,0),u.root.visible=!1,this.group.add(u.root),i.add(u.shadow),this.list.push({r:f,h:u,p:{}})}let[,a,o]=ec(),l=(p,f,u,v=!0)=>{let g=new Si(e,n,{});return g.pose.time=2,g.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:f},{},1,p),g.bake(u,v)},c=(p,f)=>{let u=new tc(e,n,p,f);return this.group.add(u.mesh),u},h=l(!0,!1,o),d=l(!1,!1,o);this.sit=[c(l(!0,!1,a),8),c(h,90)],this.stand=[c(l(!1,!1,a),6),c(d,40)],this.dim=[c(h,24),c(d,24)],this.work=c(l(!1,!0,a,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,f,u)=>{u<60&&this.dim[0].add(p,f),(u<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,f)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let a=0;a<14;a++){let o=r[i.r(0,r.length)|0],l=o.line[i.r(0,o.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(o)||(o.L||=Fi(o.line))<120)continue;let h=i.r(0,o.L-60),d=o.line;this.w.base(...d[0])<this.w.base(...d.at(-1))&&(d=[...d].reverse());let p=wn(d,h),f=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(f<22||f>330)&&(Ea.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&f<130&&n.containsPoint(Ea))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(u=>u!==t&&u.r.live&&Math.hypot(u.r.s.x-p[0],u.r.s.z-p[1])<14))){i.start(o,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),e];for(;this.acc>=ac;){this.acc-=ac;for(let r of this.list){let a=r.r.s;if(!r.r.live)continue;r.p.x=a.x,r.p.y=a.y,r.p.z=a.z,r.p.yaw=a.yaw,r.r.step(i);let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);if(c<.75&&Math.abs(e.y-a.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-a.vx,e.vz-a.vz),d=c?o/c:1,p=c?l/c:0;e.x+=d*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),a.crash("",h),a.vx-=d*2,a.vz-=p*2)}}}}update(t,e,n,i,r){for(let a of this.list){let o=a.r.s;if(!a.r.live||Math.hypot(o.x-e.x,o.z-e.z)>460){if(a.r.live=!1,this.spawn(a,e,i),!a.r.live){a.h.root.visible=!1,a.h.sync();continue}Object.assign(a.p,{x:o.x,y:o.y,z:o.z,yaw:o.yaw})}let l=this.acc/ac,c=a.p,h=a.h,d=c.x+(o.x-c.x)*l,p=c.y+(o.y-c.y)*l,f=c.z+(o.z-c.z)*l,u=c.yaw+rc(o.yaw-c.yaw)*l,v=Math.hypot(d-n.x,p-n.y,f-n.z);Ea.set(d,p+.9,f);let g=i.intersectsSphere(new In(Ea.clone(),2));if(h.root.visible=g||v<40,!h.root.visible){h.sync();continue}if($f.set(...o.air?[0,1,0]:o.n),h.up.lerp($f,1-Math.exp(-t*(o.air?2:12))).normalize(),Aa.set(Math.sin(u),0,-Math.cos(u)),Aa.addScaledVector(h.up,-Aa.dot(h.up)).normalize(),Jf.crossVectors(Aa,h.up),h.root.quaternion.setFromRotationMatrix(O_.makeBasis(Jf,h.up,Ea.copy(Aa).negate())),h.root.position.set(d,p+.02,f),(v<260||o.down>0)&&(h.update(o,a.r.inp,t),h.tumble(o,t,this.w)),r&&v<70&&!o.air){let m=o.speed,M=(o.down>0?m*.35:(o.slip*1.5+o.carve*3*En((m-5)/9,0,1))*En(m/6,0,1))*t*22,_=Math.cos(u),y=Math.sin(u),b=o.slip>.8?Math.sign(o.vx*_+o.vz*y):-Math.sign(o.edge);for(let S=0;S<M+Math.random()-.5;S++){let x=(Math.random()-.7)*1.4;r.add(d+_*b*.2+y*x,p+.05,f+y*b*.2-_*x,o.vx*.45+_*b*(1+Math.random()*2)+Math.random()-.5,o.vy*.4+.7+Math.random()*1.4,o.vz*.45+y*b*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=ec()[v<9?0:v<55?1:2],h.mesh.visible=g,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new se,r=[...this.stand,this.dim[1]];r.forEach(a=>a.begin()),this.work.begin(),t.lines.forEach(([a,o,l,c],h)=>{if(h*7%10<3)return;let d=Math.hypot(a-e.x,o-e.z);d>260||(i.makeRotationY(l).setPosition(a,n.y(a,o)+.02,o),d<60&&this.dim[1].add(i,h*5+1),(d<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let a of t.lifts)for(let o of[0,1]){let l=o?a.line.at(-1):a.line[0],c=l[0]-a.dz*4.45,h=l[1]+a.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new se().makeRotationY(a.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(a=>a.end()),this.work.end()}};var Bi=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],B_=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],lc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",sc[0],nc[1],ic[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},hu=[["Jacket",0,Bi],["Second colour",1,Bi],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,Bi],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,Bi],["Goggles",5,sc],["Neck warmer",4,Bi],["Gloves",10,Bi],["Boots",9,Bi],["Skis",8,Bi],["Skin",6,nc],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,ic],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function uu(s){let t={...lc,c:[...lc.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of hu)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function Kf(s=Math.random){let t={...lc,c:[...lc.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of hu)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function jf(s,t,e){s.replaceChildren();let n=[];for(let[r,a,o]of hu){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),o.forEach((d,p)=>{let f=document.createElement("button"),u=Array.isArray(d)?d[1]:d;f.type="button",Array.isArray(d)?f.textContent=d[0]:(f.className="sw",f.style.background=d,f.setAttribute("aria-label",`${r}: ${o===Bi?B_[p]:"choice "+(p+1)}`)),f.onclick=()=>{typeof a=="string"?t[a]=u:t.c[a]=u,i(),e(t)},n.push(()=>f.setAttribute("aria-pressed",String((typeof a=="string"?t[a]:t.c[a])===u))),h.append(f)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var Ca=Fn.lodges,xr=2.4,zn=2.6,du=.4,fu=class{constructor(t,e){this.w=t,this.name=Ca[e.name];let n=e.p,i=0;for(let f=0;f<n.length;f++){let u=n[(f+1)%n.length];i+=n[f][0]*u[1]-u[0]*n[f][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,a=r.length,o=r.map(f=>f[0]),l=r.map(f=>f[1]);this.box=[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)],this.c=[o.reduce((f,u)=>f+u)/a,l.reduce((f,u)=>f+u)/a];let c=-1e9;for(let f=this.box[0]-1;f<=this.box[2]+1;f++)for(let u=this.box[1]-1;u<=this.box[3]+1;u++)vs(f,u,r)&&(c=Math.max(c,t.y(f,u)));for(let f of r)c=Math.max(c,t.y(...f));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+Math.max(this.H+.3,Math.min(e.h,11)),this.edges=r.map((f,u)=>{let v=r[(u+1)%a],g=Math.hypot(v[0]-f[0],v[1]-f[1]),m=(v[0]-f[0])/g,M=(v[1]-f[1])/g;return{a:f,l:g,dx:m,dz:M,ox:M,oz:-m}});let h=null;for(let f of this.edges)if(!(f.l<4.5))for(let u of[.5,.3,.7]){let v=f.l*u;if(v<2||f.l-v<2)continue;let g=0;for(let m=1;m<9;m+=1){let M=this.fy-t.y(f.a[0]+f.dx*v+f.ox*m,f.a[1]+f.dz*v+f.oz*m);g+=M<0?-M*9:M,(this.w.info.buildings.some(_=>_!==e&&vs(f.a[0]+f.dx*v+f.ox*m,f.a[1]+f.dz*v+f.oz*m,_.p))||vs(f.a[0]+f.dx*v+f.ox*m,f.a[1]+f.dz*v+f.oz*m,r))&&(g+=50)}(!h||g<h.bad)&&(h={e:f,u:v,bad:g})}let d=h.e,p=h.u;this.door={e:d,u:p,x:d.a[0]+d.dx*p,z:d.a[1]+d.dz*p},this.rampEnd=zn;for(let f=zn;f<26&&(this.rampEnd=f,!(this.fy-(f-zn)*du<=t.y(this.door.x+d.ox*f,this.door.z+d.oz*f)+.02));f+=.25);this.solid=[],this.segs=[];for(let f of this.edges)f===d?this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*(p-xr/2),f.a[1]+f.dz*(p-xr/2)],[f.a[0]+f.dx*(p+xr/2),f.a[1]+f.dz*(p+xr/2),f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]):this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]);this.furnish()}in(t,e){return vs(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<zn?this.fy:this.fy-(i-zn)*du}furnish(){let t=[...this.edges].sort((v,g)=>g.l-v.l),e=this.door.e,n=(v,g,m)=>[v.a[0]+v.dx*g-v.ox*m,v.a[1]+v.dz*g-v.oz*m],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],a=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let o=(v,g,m,M,_,y,b)=>{this.items.push({kind:v,x:g,z:m,ry:M,w:_,d:y,...b}),this.solid.push([g,m,Math.cos(M),-Math.sin(M),_/2,y/2])},l=n(r,r.l*(r===a?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],o("fire",l[0],l[1],i(r),2.6,1.1);let c=Math.min(6,a.l*(r===a?.38:.6)),h=n(a,a.l*(r===a?.72:.5),1.75);this.bar=[h[0],h[1]],o("bar",h[0],h[1],i(a),c,.75),this.seats=[];let d=i(t[0]),p=t[0].dx,f=t[0].dz,u=60;for(let v=-u;v<=u;v+=3.5)for(let g=-u;g<=u;g+=3.1){let m=this.c[0]+p*v-f*g,M=this.c[1]+f*v+p*g;if(!this.in(m,M))continue;let _=this.edges.every(S=>{let x=(m-S.a[0])*S.dx+(M-S.a[1])*S.dz,w=Math.abs((m-S.a[0])*S.ox+(M-S.a[1])*S.oz);return x<-1||x>S.l+1||w>1.7}),[y,b]=this.local(m,M);if(Math.abs(y)<2.2&&b>-4&&(_=!1),(Math.hypot(m-l[0],M-l[1])<2.9||Math.abs((m-h[0])*a.dx+(M-h[1])*a.dz)<c/2+1&&Math.abs((m-h[0])*a.ox+(M-h[1])*a.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){o("table",m,M,d,1.9,1.75);for(let S of[-1,1])for(let x of[-.45,.45])this.seats.push([m+p*x-f*S*.72,M+f*x+p*S*.72,Math.atan2(f*S,p*S)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,a,o,l]of this.segs){let c=o-r,h=l-a,d=Math.min(1,Math.max(0,((t-r)*c+(e-a)*h)/(c*c+h*h))),p=t-r-c*d,f=e-a-h*d,u=Math.hypot(p,f),v=n+.16;u<v&&u>1e-6&&(t+=p/u*(v-u),e+=f/u*(v-u))}for(let[r,a,o,l,c,h]of this.solid){let d=t-r,p=e-a,f=d*o+p*l,u=-d*l+p*o,v=c+n-Math.abs(f),g=h+n-Math.abs(u);if(v>0&&g>0)if(v<g){let m=Math.sign(f||1)*v;t+=o*m,e+=l*m}else{let m=Math.sign(u||1)*g;t-=l*m,e+=o*m}}}return[t,e]}},z_=(s,t)=>new At(s,t),k_={leg:.5,lean:0,edge:0,crouch:0,down:0},cc=class{constructor(t,e,n){this.group=new qe,this.list=t.info.buildings.filter(_=>Ca[_.name]).map(_=>new fu(t,_)),this.fireU={value:new G(0,-1e4,0)},this.casters=[];let i=yi(e,n,{side:ge}),r=this.inner(e,n),a=[],o=[],l=[],c="#66523f",h="#352a21",d="#7d7a74",p="#b08d66",f="#86694c",u="#f3f6fb",v="#26282b";for(let _ of this.list){let y=_.fy,b=y+_.H,S=(z,T,L,O)=>Yt(z.a[0]+z.dx*T+z.ox*L,O,z.a[1]+z.dz*T+z.oz*L,0,Math.atan2(-z.dz,z.dx));for(let z of _.edges){let T=[];z===_.door.e&&T.push([_.door.u-xr/2,_.door.u+xr/2,0,2.5]);let L=Math.floor((z.l-1)/3.1);for(let H=0;H<L;H++){let K=(H+.5)*z.l/L;T.some(ft=>K+1.3>ft[0]&&K-1.3<ft[1])||T.push([K-1.05,K+1.05,.95,2.75])}T.sort((H,K)=>H[0]-K[0]);let O=(H,K,ft,W)=>{if(K-H<.01||W-ft<.01)return;let it=(H+K)/2,vt=(ft+W)/2;a.push([Nt(K-H,W-ft,.14),c,S(z,it,.08,vt)]),o.push([Nt(K-H,W-ft,.12),p,S(z,it,-.06,vt)])},Y=0;for(let H of T){O(Y,H[0],y,b),O(H[0],H[1],y,y+H[2]),O(H[0],H[1],y+H[3],b),Y=H[1];let K=H[1]-H[0],ft=(H[0]+H[1])/2;if(H[2]){l.push([new ei(K,H[3]-H[2]),"#ffffff",S(z,ft,.05,y+(H[2]+H[3])/2)]);for(let W of[-1,0,1])a.push([Nt(.09,H[3]-H[2],.26),h,S(z,ft+W*K/2,.03,y+(H[2]+H[3])/2)]);for(let W of[H[2],H[3]])a.push([Nt(K+.2,.1,.34),h,S(z,ft,.05,y+W)])}else for(let W of[-1,1])a.push([Nt(.18,2.6,.36),h,S(z,ft+W*(K/2+.05),.02,y+1.25)]),a.push([Nt(1.1,2.4,.07),"#8b3a22",S(z,ft+W*(K/2+.12),.72,y+1.2).multiply(Yt(0,0,0,0,W*1.45))])}if(O(Y,z.l,y,b),a.push([Nt(z.l+.3,6,.3),d,S(z,z.l/2,.02,y-3)]),a.push([Nt(z.l+.2,.3,.3),h,S(z,z.l/2,.1,b)]),_.roofY-b>.5&&(a.push([Nt(z.l+.1,_.roofY-b,.2),c,S(z,z.l/2,.05,(_.roofY+b)/2)]),_.roofY-b>2.4))for(let H=2;H<z.l-1;H+=3.1)a.push([Nt(1.7,1.3,.1),"#2c3f54",S(z,H,.13,b+1.6)]);for(let H=.3;H<z.l;H+=1.6)a.push([Nt(.18,.2,1),h,S(z,H,.5,_.roofY-.12)])}let x=jn.triangulateShape(_.pts.map(z=>z_(z[0],z[1])),[]),w=(z,T,L,O,Y)=>{let H=[],K=[];for(let W of x)for(let it of W){let vt=_.pts[it],kt=Math.hypot(vt[0]-_.c[0],vt[1]-_.c[1]);H.push(vt[0]+(vt[0]-_.c[0])/kt*T,z,vt[1]+(vt[1]-_.c[1])/kt*T),K.push(0,Y,0)}let ft=new be;ft.setAttribute("position",new Kt(H,3)),ft.setAttribute("normal",new Kt(K,3)),L.push([ft,O])};w(y,0,o,f,1),w(b,0,o,"#94775a",-1),w(_.roofY,1,a,h,-1),w(_.roofY+.55,1.05,a,u,1);for(let z=0;z<_.pts.length;z++){let T=H=>{let K=Math.hypot(H[0]-_.c[0],H[1]-_.c[1]);return[H[0]+(H[0]-_.c[0])/K*1.02,H[1]+(H[1]-_.c[1])/K*1.02]},L=T(_.pts[z]),O=T(_.pts[(z+1)%_.pts.length]),Y=Math.hypot(O[0]-L[0],O[1]-L[1]);a.push([Nt(Y,.56,.1),u,Yt((L[0]+O[0])/2,_.roofY+.28,(L[1]+O[1])/2,0,Math.atan2(-(O[1]-L[1]),O[0]-L[0]))])}let R=[..._.edges].sort((z,T)=>T.l-z.l)[0],A=Math.atan2(-R.dz,R.dx);for(let z of _.items)z.kind==="table"&&o.push([Ae(.02,.02,.9,5),v,Yt(z.x,b-.45,z.z)],[Ae(.1,.24,.2,12),"#ffdf9e",Yt(z.x,b-.95,z.z)]);let D=_.door,U=D.e,P=_.rampEnd-zn,F=(z,T,L,O,Y,H=0)=>a.push([O,Y,S(U,D.u+z,T,L).multiply(Yt(0,0,0,H))]);F(0,zn/2,y-.1,Nt(3.8,.2,zn),"#8a6644");for(let z of[-1.7,1.7])F(z,zn-.15,y-1.6,Nt(.2,3.1,.2),h);let B=Math.max(1,Math.round(P/.38));for(let z=0;z<B;z++)F(0,zn+(z+.5)*P/B,y-(z+.5)*P/B*du-.1,Nt(3.4,.2,P/B+.03),"#8a6644");for(let z of[-1.85,1.85]){F(z,zn/2,y+1,Nt(.09,.09,zn),h);for(let T=.2;T<=zn;T+=1.1)F(z,T,y+.5,Nt(.09,1,.09),h)}F(3.4,1.1,_.w.y(D.x+U.dx*3.4+U.ox*1.1,D.z+U.dz*3.4+U.oz*1.1)+1,Nt(2.2,.1,.1),h);for(let z=0;z<7;z++)F(2.5+z*.3,1.2,_.w.y(D.x+U.dx*3.4+U.ox*1.1,D.z+U.dz*3.4+U.oz*1.1)+.85,Nt(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][z],-.12);for(let z of _.items){let T=Yt(z.x,y,z.z,0,z.ry),L=(O,Y,...H)=>o.push([O,Y,T.clone().multiply(Yt(...H))]);if(z.kind==="table"){L(Nt(1.9,.07,.82),"#b98550",0,.76,0);for(let O of[-.75,.75])L(Nt(.1,.74,.6),h,O,.37,0);for(let O of[-.72,.72]){L(Nt(1.8,.06,.32),"#a87342",0,.46,O);for(let Y of[-.7,.7])L(Nt(.08,.44,.26),h,Y,.22,O)}L(Ae(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),L(Ae(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(z.kind==="fire"){L(Nt(2.6,1.6,.35),d,0,.8,-1*-.45);for(let Y of[-1.02,1.02])L(Nt(.56,1.35,.95),d,Y,.67,0);L(Nt(2.7,.5,1.05),"#837e76",0,1.55,0),L(Nt(2.9,.12,1.2),h,0,1.86,0),L(Nt(1.9,_.H-1.9,.8),d,0,1.9+(_.H-1.9)/2,0),L(Nt(1.5,.1,.9),"#23201e",0,.05,0);for(let Y of[-.2,0,.2])L(Ae(.075,.075,.95,8),"#2d1c12",Y*.4,.18+Math.abs(Y)*.3,Y,0,0,Math.PI/2+Y);L(Nt(3,.02,2),"#7c2620",0,.015,-2)}if(z.kind==="bar"){L(Nt(z.w,1.02,.6),"#5c3a22",0,.51,0),L(Nt(z.w+.2,.07,.8),"#c08c55",0,1.06,0),L(Nt(z.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),L(Nt(z.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let O=-z.w*.4;O<z.w*.4;O+=.32)L(Ae(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(O*7))%4],O,1.87,1.55),L(Ae(.06,.05,.11,10),"#f4f1ea",O,2.25,1.55);L(Nt(.5,.42,.4),"#b9bec2",z.w*.28,1.3,.1);for(let O of[-.3,-.1,.1])L(Ae(.05,.042,.1,10),"#e9e4d8",O,1.15,-.12);for(let O=-z.w*.4;O<=z.w*.4;O+=.8)L(Ae(.17,.17,.06,12),h,O,.74,-.85),L(Ae(.03,.03,.72,6),v,O,.37,-.85)}}this.sign(_,e),this.flame(_,e)}let g=new ue(Je(a),i),m=new ue(Je(o),r);g.frustumCulled=m.frustumCulled=!1,this.group.add(g,m),this.casters.push(g,m);let M=new ue(Je(l),new de({glslVersion:Se,side:ge,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Oe} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));M.frustumCulled=!1,M.renderOrder=3,this.group.add(M),this.people=[0,1,2,3,4,5].map(_=>{let y=new Si(e,n,{outfit:es[(_*3+2)%es.length],tone:(_*.31+.1)%1,hair:_%2,low:!0});return y.gear(!1),y.indoor(1),y.root.visible=!1,this.group.add(y.root),y}),this.at=null}inner(t,e){return new de({glslVersion:Se,side:ge,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Oe}${_i} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new hs(n);r.anisotropy=8;let a=t.door.e,o=new ue(new ei(4.2,.66),new de({glslVersion:Se,side:ge,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Oe} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));o.position.set(t.door.x+a.ox*.32,t.fy+3.05,t.door.z+a.oz*.32),o.rotation.y=Math.atan2(a.ox,a.oz),this.group.add(o)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new ue(new ei(1.15,.95),new de({glslVersion:Se,side:ge,transparent:!0,depthWrite:!1,blending:aa,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Oe} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(k_,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let a=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!a,a&&(i.root.position.set(a[0],n.fy,a[1]),i.root.rotation.y=a[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},hc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let a=r.floor(t,e);return r.in(t,e)||a>i?a:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?Bf:Of);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,a=t.z-Math.cos(this.yaw)*this.v*n,o=this.l.near(r,a,6);o&&([r,a]=o.block(r,a)),this.w.eachTree(r,a,1.4,u=>{let v=r-this.w.tx[u],g=a-this.w.tz[u],m=Math.hypot(v,g),M=.65;m<M&&m&&(r+=v/m*(M-m),a+=g/m*(M-m))});for(let u of this.w.info.buildings)!Ca[u.name]&&vs(r,a,u.p)&&(r=t.x,a=t.z);let l=this.ground(t.x,t.z);this.ground(r,a)-this.y>.9&&o&&!o.in(t.x,t.z)&&o.in(r,a)&&(r=t.x,a=t.z),t.x=Math.min(Pe-12,Math.max(12,r)),t.z=Math.min(Pe-12,Math.max(12,a));let d=this.ground(t.x,t.z);this.y+=(d-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(d-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=ru(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(u,v)=>this.ground(u,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(o&&o.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let f=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(f-(t.walkAmt||0))*Math.min(1,n*10)}};var uc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new be;n.setAttribute("position",this.pa=new Be(this.p,3)),n.setAttribute("aL",this.la=new Be(this.l,2)),this.mesh=new Vr(n,new de({glslVersion:Se,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${Oe} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,a,o){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,a],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=o}update(t,e){let{p:n,v:i,l:r,n:a}=this;for(let o=0;o<a;o++){if(r[o*2]<=0)continue;let l=o*3;r[o*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},dc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),a=[];for(let l=0;l<n*2;l++){let c=l*4;a.push(c,c+1,c+2,c+2,c+1,c+3)}let o=this.g=new be;o.setAttribute("position",this.pa=new Be(i,3).setUsage(ni)),o.setAttribute("aA",this.aa=new Be(r,2).setUsage(ni)),o.setIndex(a),this.mesh=new ue(o,new de({glslVersion:Se,transparent:!0,depthWrite:!1,side:ge,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Oe} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,a,o,l){let c=[e-r*o,n,i-a*o,e+r*o,n,i+a*o],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let d=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],d*12),this.A.set([0,h.str,1,h.str,0,l,1,l],d*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},fc=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(a,o,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=a,h.frequency.value=o,h.Q.value=l;let d=e.createGain();return d.gain.value=0,c.connect(h).connect(d).connect(this.out),c.start(0,Math.random()*3),{l:h,g:d}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e,n=0){if(!this.c)return;let i=t.speed,r=e?0:1,a=t.air?0:1;this.set(this.wind,Math.min(.6,r*((i/34)**1.7*.55+.015)+n*.3),220+r*i*26+n*260),this.set(this.glide,r*a*Math.min(.13,i*.006)*Math.min(1.6,t.load),700+i*55),this.set(this.edge,r*a*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+i*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),a=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,a.gain.setValueAtTime(t,n.currentTime),a.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(a).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var bi=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],V_={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Qf=[.94,.34],pc=[28,17,28],Ra=class{constructor(t="Sunny"){this.i=Math.max(0,bi.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=bi[this.i].slice(2),this.clock=0,this.news=null}get name(){return bi[this.i][0]}go(t){let e=this.name;this.i=t%bi.length,this.t=0,this.name!==e&&(this.news=V_[this.name]||null)}skip(){let t=this.i;do t=(t+1)%bi.length;while(!["Sunny","Snow","Blizzard"].includes(bi[t][0])||bi[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>bi[this.i][1]&&this.go(this.i+1);let n=bi[this.i].slice(2),i=1-Math.exp(-t/5);for(let a=0;a<4;a++)this.now[a]+=(n[a]-this.now[a])*i;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Ra.CYCLE=bi;var mc=class{constructor(t,e){let n=new di,i=new Float32Array(e*4),r=7;for(let a=0;a<i.length;a++)i[a]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new Kt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new cn(i,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new G},uVel:{value:new G},uRes:{value:new At(1,1)}},this.last=new G(1e9,0,0),this.cv=new G,this.wind=new G,this.mesh=new ue(n,new de({glslVersion:Se,transparent:!0,depthWrite:!1,side:ge,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${pc.map(a=>a.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${Oe} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,i,r,a){let o=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=o>.01&&!i,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,o)),this.u.uRes.value.set(r,a),!t)return;this.wind.set(Qf[0]*l,-1.5-l*.1,Qf[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%pc[0],c.y%pc[1],c.z%pc[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},tp=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var Tt=s=>document.getElementById(s),gc=3.28084,ep=2.23694,Pa=(s,t,e)=>Math.min(e,Math.max(t,s)),vc=new URLSearchParams(location.search),bs=matchMedia("(pointer: coarse)").matches,G_=vc.get("q")==="low",vr=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,ki={points:0,speed:0,air:0,runs:0},ws=!0,Ia=()=>{},zi=uu(null),La=()=>{},xc=()=>{vr&&Promise.resolve(vr.save({best:ki,look:zi,easy:ws})).catch(()=>{})};vr&&vr.load().then(s=>{s&&s.best&&(ki={...ki,...s.best}),s&&typeof s.easy=="boolean"&&(ws=s.easy,Ia()),s&&s.look&&(Object.assign(zi,uu(s.look)),La())}).catch(()=>{});Tt("blurb").textContent=Fn.blurb;Tt("area").textContent=Fn.name;Tt("mtns").replaceChildren(...Object.entries(Wl).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===Xl),e.onclick=()=>{if(s===Xl)return;let n=new URL(location.href);n.searchParams.set("m",s),location.replace(n)},e}));async function H_(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=vc.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!bs&&!G_&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Zf(e);let i=new Vl({canvas:Tt("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=cs,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await Mf(I=>{Tt("bar").style.width=I*85+"%"});await new Promise(I=>setTimeout(I,30));let a=new gn(62,1,.12,26e3),o=new Xi,l=new Xi,c=n?2048:1024,h=42,d=new sn(c,c,{depthTexture:new ti(c,c,Dn),colorBuffer:!0}),p=new Ki(-h,h,h,-h,1,260),f=new se;p.layers.set(1),d.depthTexture.minFilter=d.depthTexture.magFilter=Re;let u=new G(...r.info.sun).normalize(),v={uSun:{value:u},uEye:{value:new G},uTime:{value:0},tShadow:{value:d.depthTexture},uShadowM:{value:f},uShadowOn:{value:1},uWx:{value:new we}},g=new ql(i,r,v,n,e),m=g.uniforms.tLight;Tt("bar").style.width="92%",await new Promise(I=>setTimeout(I,30));let M=new Yl(r,v,m,n),_=new $l(r,v,m),y=new Si(v,m,{look:zi,low:e}),b=new cc(r,v,m),S=new hc(r,b),x=new Si(v,m,{look:zi,low:!0}),w=new oc(r,v,m,l,e?3:n?14:7),R=new uc(v),A=new dc(v,m),D=new fc,U=new Ra(vc.get("weather")||"Sunny"),P=new mc(v,e?700:n?9e3:3500),F=!1;r.ropes=Uf(r),r.liftHit=(I,k)=>_.hit(I,k),_.riders=w.riders,w.first=!0;let B=Ff(r,v,m);x.planted(),La=()=>{y.look(zi),x.look(zi),x.planted()},e&&(v.uShadowOn.value=0,M.near=M.u.uNear.value=14,M.reach=520),o.add(B,w.group,Pf(v),g.far,g.mesh,A.mesh,Lf(r,v,m,Ca),b.group,x.root,_.group,M.group,y.root,R.mesh,P.mesh),l.add(M.caster,y.shadow),M.caster.layers.set(1),b.casters.forEach(I=>I.layers.enable(1)),x.root.visible=!1;for(let I of[..._.solid,...B.solid,...w.solid])I.layers.enable(1);o.traverse(I=>I.layers.enable(0)),w.shades.forEach(I=>I.layers.set(1));let z=new de({glslVersion:Se,side:ge,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new hr(r),L={},O=new Set,Y={x:0,on:!1},H={},K="menu",ft=0,W=null,it=null,vt=!1,kt=0,ut=new G,Pt=new G(0,0,-1),Jt=!0,St=0,Xt=null,$t=!1;Ia=()=>{T.easy=ws,Tt("easy").setAttribute("aria-pressed",ws),Tt("real").setAttribute("aria-pressed",!ws)},Ia(),Tt("easy").onclick=()=>{ws=!0,Ia(),xc()},Tt("real").onclick=()=>{ws=!1,Ia(),xc()};let Z=()=>{L.x=T.x,L.y=T.y,L.z=T.z,L.yaw=T.yaw};function tt(I,k,J,st){T.reset(I,k,J),Z(),Jt=!0,W=null,T.onFoot&&re(),A.lift(),it={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:st},K="ski",dt(!1),Tt("card").hidden=!0}function lt(I){let k=I.line;r.base(...k[0])<r.base(...k.at(-1))&&(k=[...k].reverse());let J=k[0],st=k[1];for(let ct of k)if(Math.hypot(ct[0]-J[0],ct[1]-J[1])>14){st=ct;break}tt(J[0],J[1],Math.atan2(st[0]-J[0],-(st[1]-J[1])),I.name)}function Mt(I){let k=I.door.e,J=I.rampEnd+3.5;tt(I.door.x+k.ox*J,I.door.z+k.oz*J,Math.atan2(-k.ox,k.oz),null),it=null,Ht()}function mt(I){let k=I.line.at(-1),J=null;for(let st of r.info.runs)if(st.d==="easy"||st.d==="intermediate"){let ct=Fi(st.line);for(let Ot=0;Ot<ct;Ot+=5){let te=wn(st.line,Ot),Lt=Math.hypot(te[0]-k[0],te[1]-k[1]);if(Lt>260||J&&Lt>J.d||Lt<14)continue;let Vt=r.slope(te[0],te[1],9),Zt=Math.hypot(...Vt);Zt>.17&&Zt<.5&&(J={d:Lt,c:te,g:Vt})}}J||(J={c:[k[0]+I.dx*9-I.dz*6,k[1]+I.dz*9+I.dx*6]},J.g=r.slope(J.c[0],J.c[1],14)),tt(J.c[0],J.c[1],Math.atan2(-J.g[0],J.g[1]),null)}let qt=0;function Ht(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,S.start(T),y.gear(!1);let I=Math.cos(T.yaw),k=Math.sin(T.yaw);x.root.visible=!0,x.root.position.set(T.x+I*.9,T.y,T.z+k*.9),x.root.rotation.y=-T.yaw,A.lift(),Jt=!0}function re(){T.onFoot=!1,T.walkAmt=0,y.gear(!0),x.root.visible=!1,Jt=!0}function ae(){if(K!=="ski"||W)return;if(!T.onFoot)return Ht();let I=b.near(T.x,T.z,1);if(I&&(I.in(T.x,T.z)||I.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return xt("Skis go on outside","Walk back out to the snow");let k=T.yaw,J=T.x,st=T.z;re(),T.reset(J,st,k),Z()}let fe=()=>{if(!T.onFoot)return null;let I=b.near(T.x,T.z,1);return I&&I.in(T.x,T.z)&&Math.hypot(I.bar[0]-T.x,I.bar[1]-T.z)<3.8?I:null},q=()=>{let I=(...Ot)=>Ot.some(te=>O.has(te))?1:0,k=I("ArrowLeft","KeyA"),J=I("ArrowRight","KeyD"),st=I("ArrowUp","KeyW")||H.tuck,ct=I("ArrowDown","KeyS")||H.brake;return{steer:Pa(J-k+Y.x,-1,1),tuck:!!st,brake:!!ct&&!T.air,jump:!!(I("Space")||H.jump),grab:!!(I("ShiftLeft","ShiftRight","KeyG")||H.grab),walk:(st?1:0)-(ct?.7:0),flip:T.air?(st?1:0)-(ct?1:0):0}},Le={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},ce=0,xe=!1,xt=(I,k="",J)=>{Tt("toast").innerHTML="";let st=document.createElement("b"),ct=document.createElement("span");st.textContent=I,ct.textContent=k,Tt("toast").append(st,ct),Tt("toast").className=J?"on bad":"on",ce=2.4};function Ne(){for(let I of T.events){if(I.type==="crash"){xt(I.why,"Hang on\u2026",!0),D.hit(.9,90),St=.5,it&&it.crashes++;for(let k=0;k<90;k++)Ft(3.2,.13)}if(I.type==="duck"){let k=r.ropes.inside(T.x,T.z);xt(k?"Under the rope":"Outside the ski area",k?"":"No ski patrol out here. In real life, use a gate")}if(I.type==="pop"&&D.hit(.15,300),I.type==="land"){D.hit(Math.min(.8,.1+I.hit*.07)),St=Math.min(.3,I.hit*.03);for(let ct=0;ct<Math.min(60,I.hit*8);ct++)Ft(1.4+I.hit*.2,.1);let k=[];I.switch&&k.push("switch"),I.spin>=180&&k.push(I.spin),I.flips&&k.push((I.flips>1?"double ":"")+(I.back?"backflip":"front flip")),I.grab>.25&&k.push("grab");let J=Math.round((I.air*100+I.spin*.9+I.flips*450+(I.grab>.25?80+I.grab*90:0))*(I.clean?1.25:1)*(I.switch?1.1:1)*(xe?1.1:1)/10)*10,st=k.join(" ").replace(/^./,ct=>ct.toUpperCase());it&&!it.done&&(it.points+=J,it.air=Math.max(it.air,I.air),J>it.trick&&(it.trick=J,it.bestTrick=st||"Straight air")),(I.air>.55||k.length)&&xt(st||(I.dist*gc|0)+" ft air",`${I.air.toFixed(1)} s \xB7 ${I.dist*gc|0} ft \xB7 +${J}`)}}T.events.length=0}let Ft=(I,k)=>R.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*I*2,T.vy*.3+Math.random()*I*1.3,T.vz*.35+(Math.random()-.5)*I*2,k);function jt(){it.done=!0,xe=!1;let I=it.y0-T.y,k=it.top*ep;ki={points:Math.max(ki.points,it.points),speed:Math.max(ki.speed,k),air:Math.max(ki.air,it.air),runs:ki.runs+1},xc(),vr&&it.points>0&&Promise.resolve(vr.submitScore(it.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let J=[["Vertical",(I*gc|0).toLocaleString()+" ft"],["Top speed",k.toFixed(0)+" mph"],["Longest air",it.air.toFixed(1)+" s"],["Best trick",it.bestTrick||"None yet"],["Falls",it.crashes],["Points",it.points.toLocaleString()],["Your best",ki.points.toLocaleString()]];Tt("rows").replaceChildren(...J.map(([st,ct])=>{let Ot=document.createElement("div"),te=document.createElement("span"),Lt=document.createElement("b");return te.textContent=st,Lt.textContent=ct,Ot.append(te,Lt),Ot})),Tt("card").hidden=!1,setTimeout(()=>{Tt("card").hidden=!0},9e3)}let N=0;function E(I){if(ce>0&&(ce-=I)<=0&&(Tt("toast").className=""),(N-=I)>0)return;N=.1,Tt("mph").textContent=Math.round(T.speed*ep),Tt("alt").textContent=Math.round(T.y*gc).toLocaleString()+" ft",Tt("pts").textContent=it?it.points.toLocaleString():0;let k=r.nearestRun(T.x,T.z),J=k?Le[k.d]||Le.intermediate:null;Tt("run").hidden=!k,k&&(Tt("rn").textContent=k.name||"Unnamed run",Tt("ri").textContent=J[0],Tt("ri").style.color=J[1]);let st=Tt("feet");st.hidden=!!W||!T.onFoot&&T.speed>2.5||T.air,Tt("mine2").hidden=st.hidden,st.textContent=(bs?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),Tt("b-tuck").textContent=T.onFoot?"Walk":"Tuck",Tt("b-brake").textContent=T.onFoot?"Back":"Stop",Tt("b-jump").hidden=!!T.onFoot,Tt("b-grab").textContent=T.onFoot?"Run":"Grab";let ct=b.near(T.x,T.z,14);ct&&(Tt("run").hidden=!1,Tt("rn").textContent=ct.name,Tt("ri").textContent="");let Ot=!W&&!T.onFoot&&K==="ski"&&T.speed<9&&_.near(T.x,T.z,32);Tt("lift").hidden=!Ot&&!W,Ot?Tt("lift").textContent=(bs?"Tap to ride ":"E  Ride ")+Ot.name:W&&(Tt("lift").textContent=(bs?"Tap: skip to the top":"E  Skip to the top")+" of "+W.L.name),fe()&&!xe&&(Tt("lift").hidden=!1,Tt("lift").textContent=(bs?"Tap for":"E  Order")+" hot chocolate")}function $(I,k){let J=_.pickChair(I,k);I.rate=1;let st=I.seats/2|0;return{L:I,i:J,k:st,s:_.chairU(I,J)}}function pt(){if(fe()){xe||(xe=!0,xt("Hot chocolate","Warm hands: 10% more points until you finish a run"),D.hit(.06,500));return}if(T.onFoot)return;if(W)return W.L.rate=1,mt(W.L);if(K!=="ski")return;let I=_.near(T.x,T.z,32);I&&T.speed<9&&(W=$(I,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,A.lift())}let nt=Fn.box,_t=900,gt=_t*(nt[3]-nt[1])/(nt[2]-nt[0])|0,rt=I=>(nt[2]-I)/(nt[2]-nt[0])*_t,at=I=>(nt[3]-I)/(nt[3]-nt[1])*gt;function Et(){let I=Tt("mapc"),k=I.getContext("2d");if(!Xt){I.width=_t,I.height=gt;let J=k.createImageData(_t,gt),st=J.data;for(let Lt=0;Lt<gt;Lt++)for(let Vt=0;Vt<_t;Vt++){let Zt=nt[2]-Vt/_t*(nt[2]-nt[0]),Ut=nt[3]-Lt/gt*(nt[3]-nt[1]),De=((Ut>>1)*Ie+(Zt>>1))*4,me=r.light,[ri,je]=r.slope(Zt,Ut,4),Is=Pa((-ri*u.x+u.y-je*u.z)/Math.hypot(ri,1,je),0,1),Xn=me[De+1]/255,qn=118+92*Is+45*(me[De+2]/255-.5),ve=(Lt*_t+Vt)*4,Ge=me[De+2]<165?.62:1,pn=r.mask[De]/255;st[ve]=qn*(.8+.14*Xn)*Ge*(1-.4*pn),st[ve+1]=qn*(.88+.1*Xn)*(Ge<1?.76:1)*(1-.42*pn),st[ve+2]=qn*1.05*(Ge<1?.7:1)*(1-.45*pn),st[ve+3]=255}k.putImageData(J,0,0);let ct=Lt=>{k.beginPath(),Lt.forEach((Vt,Zt)=>k[Zt?"lineTo":"moveTo"](rt(Vt[0]),at(Vt[1]))),k.stroke()};k.lineJoin=k.lineCap="round";let Ot={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};for(let Lt of r.info.runs)k.strokeStyle="rgba(255,255,255,.75)",k.lineWidth=4.5,ct(Lt.line),k.strokeStyle=Ot[Lt.d],k.lineWidth=2.4,ct(Lt.line);for(let Lt of _.lifts)k.strokeStyle="#fff",k.lineWidth=7,ct(Lt.line),k.strokeStyle="#e0471c",k.lineWidth=3.5,ct(Lt.line);let te=[];for(let Lt of _.lifts){k.font="600 15px system-ui";let Vt=Lt.line.at(-1),Zt=k.measureText(Lt.name).width,Ut=rt(Vt[0]),De=at(Vt[1])-28;for(;te.some(me=>Math.abs(me[0]-Ut)<(me[2]+Zt)/2+13&&Math.abs(me[1]-De)<22);)De-=4;te.push([Ut,De,Zt]),k.fillStyle="#e0471c",k.fillRect(Ut-Zt/2-6,De,Zt+12,21),k.fillStyle="#fff",k.fillText(Lt.name,Ut-Zt/2,De+16)}for(let Lt of b.list){k.font="600 14px system-ui";let Vt=rt(Lt.c[0]),Zt=at(Lt.c[1]),Ut=k.measureText(Lt.name).width;k.fillStyle="#5b3418",k.beginPath(),k.moveTo(Vt-11,Zt),k.lineTo(Vt,Zt-11),k.lineTo(Vt+11,Zt),k.lineTo(Vt+8,Zt),k.lineTo(Vt+8,Zt+9),k.lineTo(Vt-8,Zt+9),k.lineTo(Vt-8,Zt),k.fill(),k.fillRect(Vt+14,Zt-10,Ut+10,20),k.fillStyle="#fff",k.fillText(Lt.name,Vt+19,Zt+5)}Xt=k.getImageData(0,0,_t,gt)}k.putImageData(Xt,0,0),Ct&&!Ct.lodge&&(k.strokeStyle="#ffcf33",k.lineWidth=7,k.beginPath(),(Ct.run||Ct.lift).line.forEach((J,st)=>k[st?"lineTo":"moveTo"](rt(J[0]),at(J[1]))),k.stroke()),K==="ski"&&(k.fillStyle="#ffcf33",k.strokeStyle="#111",k.lineWidth=3,k.beginPath(),k.arc(rt(T.x),at(T.z),8,0,7),k.fill(),k.stroke())}let Ct=null,V=I=>{let k=Tt("mapc").getBoundingClientRect(),J=nt[2]-(I.clientX-k.left)/k.width*(nt[2]-nt[0]),st=nt[3]-(I.clientY-k.top)/k.height*(nt[3]-nt[1]);for(let Ot of b.list)if(Math.hypot(Ot.c[0]-J,Ot.c[1]-st)<42)return{lodge:Ot};for(let Ot of _.lifts)if(Math.hypot(Ot.line.at(-1)[0]-J,Ot.line.at(-1)[1]+45-st)<80)return{lift:Ot};let ct=r.nearestRun(J,st,45);return ct?{run:ct}:null},ot=()=>{Tt("pick").textContent=Ct?Ct.lodge?Ct.lodge.name+": start at the front door":Ct.lift?"Top of "+Ct.lift.name:`${(Le[Ct.run.d]||[""])[0]}  ${Ct.run.name||"Unnamed run"}${Ct.run.m?"  \xB7  moguls":""}`:"Pick a run or the top of a lift to start there"};Tt("mapc").addEventListener("pointermove",I=>{Ct=V(I),ot(),Et()}),Tt("mapc").addEventListener("click",I=>{Ct=V(I),Ct&&(D.start(),Ct.lodge?Mt(Ct.lodge):Ct.lift?mt(Ct.lift):lt(Ct.run))});function dt(I){Tt("map").hidden=!I,vt=I&&K==="ski",I&&(Ct=null,ot(),Et())}let yt=I=>{if(I==="KeyM")dt(Tt("map").hidden);else if(I==="Escape")dt(!1);else if(I==="KeyC")ft=(ft+1)%3,Jt=!0;else if(I==="KeyE")pt();else if(I==="KeyF")ae();else if(I==="KeyB")yr();else if(I==="KeyN")$t=!$t,D.mute($t);else if(I==="KeyR"&&K==="ski"&&!W&&!T.onFoot){let k=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-k[0],k[1])),Z(),A.lift()}};addEventListener("keydown",I=>{if(K!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(I.code)&&I.preventDefault(),I.repeat||K==="dress"){I.code==="Escape"&&j(!1);return}if(D.start(),O.add(I.code),K==="menu"&&(I.code==="Enter"||I.code==="Space"))return Dt();yt(I.code)}),addEventListener("keyup",I=>O.delete(I.code));let bt=null;Tt("view").addEventListener("pointerdown",I=>{bt=[I.clientX,I.clientY],Tt("view").setPointerCapture(I.pointerId)}),Tt("view").addEventListener("pointermove",I=>{if(bt&&K==="dress"){X+=(I.clientX-bt[0])*.009,bt=[I.clientX,I.clientY];return}!bt||!T.onFoot||(S.yaw-=(I.clientX-bt[0])*.005,S.pitch=Pa(S.pitch+(I.clientY-bt[1])*.004,-1.1,1.1),bt=[I.clientX,I.clientY])}),addEventListener("pointerup",()=>{bt=null}),addEventListener("blur",()=>{O.clear();for(let I in H)H[I]=0;Y.x=0});let Dt=()=>{D.start(),Tt("menu").hidden=!0,mt(_.lifts.find(I=>I.name.startsWith(Fn.start))),Tt("hud").hidden=!1};Tt("go").onclick=Dt,Tt("pickrun").onclick=()=>{D.start(),Tt("menu").hidden=!0,Tt("hud").hidden=!1,dt(!0)},Tt("lift").onclick=pt,Tt("feet").onclick=ae,Tt("mb").onclick=()=>dt(Tt("map").hidden),Tt("vb").onclick=()=>yt("KeyC"),Tt("wx").onclick=()=>yr(),Tt("mapx").onclick=()=>{K==="menu"?Dt():dt(!1)},document.body.classList.toggle("touch",bs),Tt("pad").addEventListener("pointerdown",I=>{Tt("pad").setPointerCapture(I.pointerId),Y.on=!0,Qt(I)});let Qt=I=>{if(!Y.on)return;let k=Tt("pad").getBoundingClientRect(),J=(I.clientX-k.left-k.width/2)/(k.width*.4);Y.x=Math.abs(J)<.12?0:Pa(J,-1,1),Tt("nub").style.transform=`translate(${Y.x*k.width*.32}px,0)`};Tt("pad").addEventListener("pointermove",Qt);for(let I of["pointerup","pointercancel"])Tt("pad").addEventListener(I,()=>{Y.on=!1,Y.x=0,Tt("nub").style.transform=""});for(let I of["tuck","brake","jump","grab"]){let k=Tt("b-"+I);k.addEventListener("pointerdown",J=>{J.preventDefault(),k.setPointerCapture(J.pointerId),H[I]=1,D.start()});for(let J of["pointerup","pointercancel"])k.addEventListener(J,()=>{H[I]=0})}let ht=e?.34:Math.min(devicePixelRatio,n?2:1.5),oe=()=>{i.setPixelRatio(ht),i.setSize(innerWidth,innerHeight,!1),a.aspect=innerWidth/innerHeight,R.mesh.material.uniforms.uPx.value=innerHeight*ht*.8};addEventListener("resize",oe),oe();let Gt=new G,wt=new G,he=new G,ke=new se,fn=new Ce,Te=new G,Ts=new G(0,1,0),Wn=new G,As=new Ni,Na=new se;function wi(I,k,J){let st=L.x+(T.x-L.x)*I,ct=L.y+(T.y-L.y)*I,Ot=L.z+(T.z-L.z)*I,te=T.yaw-L.yaw;te=Math.atan2(Math.sin(te),Math.cos(te));let Lt=L.yaw+te*I,Vt=1-Math.exp(-k*(T.air?2:14));if(Te.set(...T.air?[0,1,0]:T.n),Ts.lerp(Te,Jt?1:Vt).normalize(),Gt.copy(Ts),wt.set(Math.sin(Lt),0,-Math.cos(Lt)),T.air&&!T.down){let Zt=Math.hypot(T.vx,T.vz);wt.y=Pa(T.vy/Math.max(Zt,4),-.7,.4)*.55}if(wt.addScaledVector(Gt,-wt.dot(Gt)).normalize(),he.crossVectors(wt,Gt),ke.makeBasis(he,Gt,Te.copy(wt).negate()),y.root.quaternion.setFromRotationMatrix(ke),y.root.position.set(st,ct+.02,Ot),T.flip){fn.setFromAxisAngle(Te.set(1,0,0),-T.flip),y.root.quaternion.multiply(fn);let Zt=.85;y.root.position.addScaledVector(Gt,Zt).sub(Te.set(0,Zt,0).applyQuaternion(y.root.quaternion))}y.update(T,J,k,!!W),y.tumble(T,k,r),y.sync()}function _r(I){let k=Math.hypot(T.vx,T.vz),J=y.root.position,st=ft===2&&!(T.down>0)&&!(T.rise>0);if(Jt?Pt.copy(wt):(Te.set(T.vx,0,T.vz),k>1.5?Te.normalize():Te.set(wt.x,0,wt.z).normalize(),Pt.lerp(Te,1-Math.exp(-I*(1.6+k*.12)))),Pt.y=0,Pt.normalize(),T.onFoot){let Lt=b.near(J.x,J.z,1),Vt=Lt&&(Lt.in(J.x,J.z)||Math.abs(Lt.local(J.x,J.z)[0])<2&&Lt.local(J.x,J.z)[1]<1.2&&Lt.local(J.x,J.z)[1]>-1),Zt=Math.cos(S.pitch);Wn.set(Math.sin(T.yaw)*Zt,Math.sin(S.pitch),-Math.cos(T.yaw)*Zt),y.root.visible=!Vt,Vt?(a.position.set(J.x,J.y+1.68+(Math.cos(S.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),J.z),Wn.multiplyScalar(5).add(a.position)):(Te.set(J.x-Math.sin(T.yaw)*3.4,J.y+2.1,J.z+Math.cos(T.yaw)*3.4),Te.y=Math.max(Te.y,r.y(Te.x,Te.z)+.8),Jt?ut.copy(Te):ut.lerp(Te,1-Math.exp(-I*9)),a.position.copy(ut),Wn.multiplyScalar(4).add(Te.set(J.x,J.y+1.35,J.z))),a.up.set(0,1,0),a.lookAt(Wn),a.fov+=((Vt?72:60)-a.fov)*(Jt?1:Math.min(1,I*6)),y.firstPerson(!1),Pt.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),Jt=!1;return}let ct=r.slope(J.x,J.z,8),Ot=ct[0]*Pt.x+ct[1]*Pt.z;if(y.firstPerson(st),st){if(a.position.copy(y.eye).applyMatrix4(y.root.matrixWorld.compose(y.root.position,y.root.quaternion,Te.set(1,1,1))).addScaledVector(wt,.02),Wn.copy(a.position).addScaledVector(T.flip?wt:Pt,10),Wn.y+=Ot*8-1.2,a.up.copy(Gt).lerp(Te.set(0,1,0),.6).addScaledVector(he,T.lean*.25),T.flip){a.quaternion.copy(y.root.quaternion);return}}else{let Lt=(ft?3.6:6.2)+k*.055,Vt=(ft?1.75:2.5)+k*.012;Te.copy(J).addScaledVector(Pt,-Lt),Te.y=J.y-Ot*Lt*.75+Vt;let Zt=Jt?1:1-Math.exp(-I*11);Jt?ut.copy(Te):(ut.x+=(Te.x-ut.x)*Math.max(Zt,.35),ut.z+=(Te.z-ut.z)*Math.max(Zt,.35),ut.y+=(Te.y-ut.y)*Zt),ut.y=Math.max(ut.y,r.y(ut.x,ut.z)+1),a.position.copy(ut),Wn.copy(J).addScaledVector(Pt,5+k*.2),Wn.y+=1+Ot*(5+k*.2)*.8,a.up.set(0,1,0).addScaledVector(he,T.lean*.07)}St>0&&(St-=I,a.position.y+=Math.sin(St*70)*St*.25),a.lookAt(Wn);let te=(a.aspect<1?74:60)+Math.min(22,k*.55)+(st?12:0);a.fov+=(te-a.fov)*(Jt?1:Math.min(1,I*3)),Jt=!1}function Da(I){if(T.air||W||T.onFoot){A.lift();return}let k=[Math.cos(T.yaw),Math.sin(T.yaw)],J=Math.abs(T.edge),st=T.speed;if(T.down>0){if(A.lift(),st>2&&!T.air)for(let Lt=0;Lt<Math.min(9,st*.7);Lt++)Ft(st*.17,.16);return}if(st>.5)for(let Lt of[0,1]){let Vt=Lt?.15:-.15,Zt=T.x+k[0]*Vt,Ut=T.z+k[1]*Vt;A.add(Lt,Zt,r.y(Zt,Ut)+.035,Ut,k[0],k[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,J+T.slip*.3))}let ct=(T.slip*1.7+T.carve*5*Ua(st))*Math.min(1,st/6)+Math.max(1-r.surface(T.x,T.z,2),U.fresh*.8)*st*.05,Ot=ct*I*26,te=T.slip>.8?Math.sign(T.vx*k[0]+T.vz*k[1]):-Math.sign(T.edge);for(let Lt=0;Lt<Ot+Math.random()-.5;Lt++){let Vt=(Math.random()-.7)*1.5,Zt=te*.2;R.add(T.x+k[0]*Zt+k[1]*Vt,T.y+.05,T.z+k[1]*Zt-k[0]*Vt,T.vx*.45+k[0]*te*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+ct*.18),T.vz*.45+k[1]*te*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let yr=()=>{K==="ski"&&!vt&&U.skip()};function Es(I){U.step(I,K==="ski");{let k=b.near(a.position.x,a.position.z,1);F=!!(k&&T.onFoot&&K==="ski"&&k.in(a.position.x,a.position.z))}tp(U,v.uWx.value,F),T.fresh=U.fresh,K==="menu"&&v.uWx.value.set(0,0,0,0),U.news&&K==="ski"&&ce<=0&&(xt(...U.news),U.news=null),Tt("wx").textContent=(bs?"":"B  ")+U.name}let Ua=I=>Math.min(1,Math.max(0,(I-5)/12));function Fa(I){if(e)return;let k=Te.set(I.x+Pt.x*22,I.y,I.z+Pt.z*22),J=2*h/c;p.position.copy(k).addScaledVector(u,130),p.up.set(0,1,0),p.lookAt(k),p.updateMatrixWorld();let st=k.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new G(1,0,0).applyQuaternion(p.quaternion),Math.round(st.x/J)*J-st.x).addScaledVector(new G(0,1,0).applyQuaternion(p.quaternion),Math.round(st.y/J)*J-st.y),p.updateMatrixWorld(),f.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let ct=g.mesh;i.setRenderTarget(d),i.clear(),i.render(l,p),o.overrideMaterial=z,i.render(o,p),o.overrideMaterial=null,i.setRenderTarget(null)}function ns(I){a.updateProjectionMatrix(),a.updateMatrixWorld(),v.uEye.value.copy(a.position),v.uTime.value+=I,P.update(I,U,a.position,F||K==="menu",innerWidth*ht,innerHeight*ht),As.setFromProjectionMatrix(Na.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),g.update(a.position,K==="menu"?a.position:y.root.position,As),M.update(a.position);{let k=K==="menu"?a.position:T;K==="menu"&&(w.first=!0),w.update(I,k,a.position,As,R),w.lines(_,a.position,r),b.live(I)}_.update(a.position,W),Fa(K==="menu"?a.position:y.root.position),i.clear(),i.render(o,a)}function _c(I,k){if(T.riding=!!W,_.step(I),w.step(I,T,J=>{T.crash("Ran into someone",J)}),W){let J=W,st=J.L;if(st.rate=k.tuck?4:1,J.s=_.chairU(st,J.i),J.s>st.len-3||J.s<0)return st.rate=1,mt(st);let ct=_.at(st,J.s,1),Ot=_.seat(st,J.i,J.k);T.x=ct[0]-st.dz*Ot,T.z=ct[2]+st.dx*Ot,T.y=ct[1]-Qh-.02+(1-y.scale)*.43,T.yaw=Math.atan2(st.dx,-st.dz),T.vx=st.dx*st.v,T.vz=st.dz*st.v,T.vy=0,T.speed=st.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],Z();return}if(T.onFoot){if(S.step(T,k,I),S.stepped){let J=b.near(T.x,T.z,1),st=Math.abs(S.v);if(J&&J.floor(T.x,T.z)>-1e8)D.hit(.05+st*.01,110);else if(D.hit(.05+st*.012,700),st>2.4)for(let ct=0;ct<5;ct++)Ft(.5,.05)}Z();return}for(kt=Math.min(kt+I,.1);kt>=ur;)Z(),T.step(k),kt-=ur,Ne(),it&&!it.done&&(it.t+=ur,T.air||(it.top=Math.max(it.top,T.speed)));it&&!it.done&&it.y0-T.y>60&&_.near(T.x,T.z,42)&&jt()}let Cs=0,Mr=performance.now(),is=0,Rs=0,yc=I=>{let k=I*.015-.5,J=Fn.fly;a.position.set(J.x-Math.sin(k)*J.dx,J.y,J.z-Math.cos(k)*J.dz),a.up.set(0,1,0),a.lookAt(...J.at),a.fov=52};function Ps(I){Cs>90?setTimeout(()=>requestAnimationFrame(Ps),Math.min(400,Cs)):requestAnimationFrame(Ps);let k=(I-Mr)/1e3;Mr=I;let J=Math.min(.05,k);if(document.hidden||(k<.5&&!e&&K==="ski"&&!vt&&(k>1/42?(is++,Rs=0):(is=Math.max(0,is-1),Rs++),is>45&&ht>.6&&(ht=Math.max(.6,ht*.85),is=0,oe(),ht<.75&&M.near>60&&(M.near=60,M.cx=1e9)),Rs>900&&ht<Math.min(devicePixelRatio,n?2:1.5)*.99&&(ht*=1.1,Rs=0,oe())),vt))return;let st=performance.now();if(Rt(J),e){let ct=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,ct)}Cs=performance.now()-st}let C="menu",X=.35,et={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function j(I){if(I){if(K==="dress"||W||T.air||T.down>0||K==="ski"&&T.speed>2.5)return;dt(!1),C=K,K==="menu"&&(Tt("menu").hidden=!0,mt(_.lifts.find(k=>k.name.startsWith(Fn.start)))),K="dress",Tt("hud").hidden=!0,X=.35,y.gear(!0),Q()}else xc(),K=C,Tt("menu").hidden=C!=="menu",Tt("hud").hidden=C==="menu",C==="menu"&&(it=null),y.gear(!T.onFoot),Jt=!0,O.clear();Tt("dress").hidden=!I}let Q=jf(Tt("rowsd"),zi,()=>La());Tt("mine").onclick=Tt("mine2").onclick=()=>j(!0),Tt("dok").onclick=()=>j(!1),Tt("drand").onclick=()=>{Object.assign(zi,Kf()),La(),Q()};function It(I){let k=r.slope(T.x,T.z,8),J=Math.atan2(-k[0],k[1]),st=innerWidth<=innerHeight,ct=st?5.4:4.1,Ot=st?0:.95,te=r.y(T.x,T.z);y.firstPerson(!1),y.root.visible=!0,y.root.position.set(T.x,te+.03,T.z),Gt.set(...r.normal(T.x,T.z,.5,[0,1,0])),y.root.quaternion.setFromUnitVectors(Te.set(0,1,0),Gt).multiply(fn.setFromAxisAngle(Te,-(J+X))),y.update(et,{},I),y.sync();let Lt=Math.sin(J),Vt=-Math.cos(J),Zt=st?.15:.88;a.position.set(T.x+Lt*ct,Math.max(te+1.35+k[0]*Lt*ct+k[1]*Vt*ct*1,r.y(T.x+Lt*ct,T.z+Vt*ct)+.7),T.z+Vt*ct),a.up.set(0,1,0),a.lookAt(T.x+Vt*Ot,te+Zt,T.z-Lt*Ot),a.fov=36}let Wt="";function Rt(I,k=q(),J){if(e&&K==="menu"){let st=innerWidth+"x"+innerHeight;if(Wt===st)return;Wt=st}else Wt="";if(K==="dress")It(I);else if(K==="menu")y.root.visible=!1,yc(v.uTime.value);else{y.root.visible=!0,b.update(T.x,T.z),_c(I,k),wi(W?1:kt/ur,I,k),_r(I);{let st=window.__ski.fixed;st&&(a.position.set(st[0],st[1],st[2]),a.up.set(0,1,0),a.lookAt(st[3],st[4],st[5]),a.fov=50)}Da(I),E(I)}R.update(I),Es(I),D.update(T,K==="menu"||!!W,K==="menu"?0:Math.min(1,U.now[3]/17)**2*(.6+.4*U.gust)*(F?.25:1)),J||ns(I)}window.__ski={sky:U,snowfall:P,spray:R,s:T,world:r,crowd:w,view:()=>ft,tick:Rt,run:I=>{for(let k=0;k<I*60;k++)Rt(1/60,q(),!0)},dropIn:tt,startRun:lt,topOf:mt,lifts:_,renderer:i,body:y,rideLift:(I,k)=>{let J=_.lifts.find(st=>st.name===I);W=$(J,k),K="ski",Jt=!0},toLodge:Mt,lodges:b,walker:S,skisOff:Ht,skisOn:re,dress:j,mine:zi,wear:()=>La(),soft:e,setView:I=>{ft=I,Jt=!0},cam:a,terrain:g,trees:M,toggleMap:dt,hide:()=>{Tt("menu").hidden=!0,Tt("hud").hidden=!1}},Tt("bar").style.width="100%",Tt("load").hidden=!0,Tt("menu").hidden=!1,vc.has("still")?Rt(.016):requestAnimationFrame(Ps),window.__ready=!0}H_().catch(s=>{console.error(s),Tt("load").hidden=!1,Tt("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
