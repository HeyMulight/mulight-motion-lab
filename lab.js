(()=>{var Zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_0=0,Nd=1,x0=2;var $o=1,v0=2,Na=3,$i=0,Tn=1,vn=2,Er=0,Ua=1,Ud=2,Fd=3,Od=4,y0=5;var Ar=100,b0=101,S0=102,M0=103,w0=104,E0=200,A0=201,T0=202,R0=203,kd=204,Bd=205,C0=206,P0=207,I0=208,L0=209,D0=210,N0=211,U0=212,F0=213,O0=214,_c=0,xc=1,vc=2,va=3,yc=4,bc=5,Sc=6,Mc=7,zd=0,k0=1,B0=2,Yi=0,Gd=1,Vd=2,Hd=3,Wd=4,Xd=5,qd=6,$d=7;var Yd=300,ys=301,Qs=302,Yo=303,jo=304,wc=1e3,Vi=1001,Ec=1002,Nt=1003,$c=1004;var jd=1005;var un=1006,z0=1007;var Tr=1008;var Jn=1009,Kd=1010,Zd=1011,Fa=1012,Yc=1013,Ai=1014,ci=1015,Ti=1016,jc=1017,Kc=1018,Rr=1020,Jd=35902,Qd=35899,ef=1021,tf=1022,Ri=1023,Xi=1026,ji=1027,Ko=1028,Zc=1029,er=1030,Jc=1031;var Qc=1033,Zo=33776,Jo=33777,Qo=33778,el=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,ah=37496,oh=37488,lh=37489,tl=37490,ch=37491,hh=37808,uh=37809,dh=37810,fh=37811,ph=37812,mh=37813,gh=37814,_h=37815,xh=37816,vh=37817,yh=37818,bh=37819,Sh=37820,Mh=37821,wh=36492,Eh=36494,Ah=36495,Th=36283,Rh=36284,nl=36285,Ch=36286;var Co=2300,Ac=2301,pc=2302,Rd=2303,Cd=2400,Pd=2401,Id=2402;var G0=3200;var nf=0,V0=1,bs="",wn="srgb",Po="srgb-linear",Io="linear",_t="srgb";var mc=7680;var H0=519,W0=512,X0=513,q0=514,sf=515,$0=516,Y0=517,rf=518,af=519,of=35044;var lf="300 es",oi=2e3,Lo=2001;function my(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var gy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gy.Float16Array=Float16Array);function _y(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ya(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function j0(){let t=ya("canvas");return t.style.display="block",t}var Vm={},ba=null;function Do(...t){let e="THREE."+t.shift();ba?ba("log",e,...t):console.log(e,...t)}function K0(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Be(...t){t=K0(t);let e="THREE."+t.shift();if(ba)ba("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ve(...t){t=K0(t);let e="THREE."+t.shift();if(ba)ba("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Hi(...t){let e=t.join(" ");e in Vm||(Vm[e]=!0,Be(...t))}function Z0(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var J0={[_c]:_c,[vc]:Sc,[yc]:yc,[va]:bc,[xc]:xc,[Sc]:vc,[Mc]:Mc,[bc]:va},Ei=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hm=1234567,To=Math.PI/180,Sa=180/Math.PI;function tr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function cf(t,e){return(t%e+e)%e}function xy(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function vy(t,e,n){return t!==e?(n-t)/(e-t):0}function Ro(t,e,n){return(1-n)*t+n*e}function yy(t,e,n,i){return Ro(t,e,1-Math.exp(-n*i))}function by(t,e=1){return e-Math.abs(cf(t,e*2)-e)}function Sy(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function My(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function wy(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Ey(t,e){return t+Math.random()*(e-t)}function Ay(t){return t*(.5-Math.random())}function Ty(t){t!==void 0&&(Hm=t);let e=Hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ry(t){return t*To}function Cy(t){return t*Sa}function Py(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Iy(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function il(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Ly(t,e,n,i,s){let r=Math.cos,a=Math.sin,l=r(n/2),o=a(n/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":t.set(l*h,o*d,o*u,l*c);break;case"YZY":t.set(o*u,l*h,o*d,l*c);break;case"ZXZ":t.set(o*d,o*u,l*h,l*c);break;case"XZX":t.set(l*h,o*p,o*f,l*c);break;case"YXY":t.set(o*f,l*h,o*p,l*c);break;case"ZYZ":t.set(o*p,o*f,l*h,l*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ph(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Ph(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function uf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Ph(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var df={DEG2RAD:To,RAD2DEG:Sa,generateUUID:tr,clamp:Ze,euclideanModulo:cf,mapLinear:xy,inverseLerp:vy,lerp:Ro,damp:yy,pingpong:by,smoothstep:Sy,smootherstep:My,randInt:wy,randFloat:Ey,randFloatSpread:Ay,seededRandom:Ty,degToRad:Ry,radToDeg:Cy,isPowerOfTwo:Py,ceilPowerOfTwo:Iy,floorPowerOfTwo:il,setQuaternionFromProperEuler:Ly,normalize:uf,denormalize:hf},We=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||o!==u||c!==f||h!==p){let m=o*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,l=Math.sin(l*y)/T,o=o*g+u*l,c=c*g+f*l,h=h*g+p*l,d=d*g+x*l}else{o=o*g+u*l,c=c*g+f*l,h=h*g+p*l,d=d*g+x*l;let y=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=y,c*=y,h*=y,d*=y}}e[n]=o,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[n]=l*p+h*d+o*f-c*u,e[n+1]=o*p+h*u+c*d-l*f,e[n+2]=c*p+h*f+l*u-o*d,e[n+3]=h*p-l*d-o*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),d=l(r/2),u=o(i/2),f=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],l=n[5],o=n[9],c=n[2],h=n[6],d=n[10],u=i+l+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>l&&i>d){let f=2*Math.sqrt(1+i-l-d);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>d){let f=2*Math.sqrt(1+l-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+d-i-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,l=n._x,o=n._y,c=n._z,h=n._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-n;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,n=Math.sin(n*c)/h,this._x=this._x*o+i*n,this._y=this._y*o+s*n,this._z=this._z*o+r*n,this._w=this._w*o+a*n,this._onChangeCallback()}else this._x=this._x*o+i*n,this._y=this._y*o+s*n,this._z=this._z*o+r*n,this._w=this._w*o+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Wm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Wm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),h=2*(l*n-r*s),d=2*(r*i-a*n);return this.x=n+o*c+a*d-l*h,this.y=i+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,l=n.y,o=n.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sd=new z,Wm=new Yn,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,l,o,c)}set(e,n,i,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=n,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],T=s[4],w=s[7],R=s[2],M=s[5],_=s[8];return r[0]=a*x+l*y+o*R,r[3]=a*m+l*T+o*M,r[6]=a*g+l*w+o*_,r[1]=c*x+h*y+d*R,r[4]=c*m+h*T+d*M,r[7]=c*g+h*w+d*_,r[2]=u*x+f*y+p*R,r[5]=u*m+f*T+p*M,r[8]=u*g+f*w+p*_,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return n*a*h-n*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=h*a-l*c,u=l*o-h*r,f=c*r-a*o,p=n*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(l*i-s*a)*x,e[3]=u*x,e[4]=(h*n-s*o)*x,e[5]=(s*r-l*n)*x,e[6]=f*x,e[7]=(i*o-c*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+n,0,0,1),this}scale(e,n){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(e,n)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-e)),this}translate(e,n){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rd=new Xe,Xm=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dy(){let t={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Po]:{primaries:e,whitePoint:i,transfer:Io,toXYZ:Xm,fromXYZ:qm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Xm,fromXYZ:qm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}var st=Dy();function _s(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var sa,Tc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=ya("canvas")),sa.width=e.width,sa.height=e.height;let s=sa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ya("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_s(n[i]/255)*255):n[i]=_s(n[i]);return{data:n,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ny=0,Ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ad(s[a].image)):r.push(ad(s[a]))}else r=ad(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function ad(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Tc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Uy=0,od=new z,An=class t extends Ei{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Vi,s=Vi,r=un,a=Tr,l=Ri,o=Jn,c=t.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=tr(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Be(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Be(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wc:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wc:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Yd;An.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=Ze(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,o=e.elements,c=o[0],h=o[4],d=o[8],u=o[1],f=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,w=(f+1)/2,R=(g+1)/2,M=(h+u)/4,_=(d+x)/4,S=(p+m)/4;return T>w&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=_/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=S/r),this.set(i,s,r,n),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Ei{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=n,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Rc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},No=class extends An{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends An{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,s,r,a,l,o,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,l,o,c,h,d,u,f,p,x,m)}set(e,n,i,s,r,a,l,o,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=l*h,x=l*d;n[0]=o*h,n[4]=-o*d,n[8]=c,n[1]=f+p*c,n[5]=u-x*c,n[9]=-l*o,n[2]=x-u*c,n[6]=p+f*c,n[10]=a*o}else if(e.order==="YXZ"){let u=o*h,f=o*d,p=c*h,x=c*d;n[0]=u+x*l,n[4]=p*l-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-l,n[2]=f*l-p,n[6]=x+u*l,n[10]=a*o}else if(e.order==="ZXY"){let u=o*h,f=o*d,p=c*h,x=c*d;n[0]=u-x*l,n[4]=-a*d,n[8]=p+f*l,n[1]=f+p*l,n[5]=a*h,n[9]=x-u*l,n[2]=-a*c,n[6]=l,n[10]=a*o}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=l*h,x=l*d;n[0]=o*h,n[4]=p*c-f,n[8]=u*c+x,n[1]=o*d,n[5]=x*c+u,n[9]=f*c-p,n[2]=-c,n[6]=l*o,n[10]=a*o}else if(e.order==="YZX"){let u=a*o,f=a*c,p=l*o,x=l*c;n[0]=o*h,n[4]=x-u*d,n[8]=p*d+f,n[1]=d,n[5]=a*h,n[9]=-l*h,n[2]=-c*h,n[6]=f*d+p,n[10]=u-x*d}else if(e.order==="XZY"){let u=a*o,f=a*c,p=l*o,x=l*c;n[0]=o*h,n[4]=-d,n[8]=c*h,n[1]=u*d+x,n[5]=a*h,n[9]=f*d-p,n[2]=p*d-f,n[6]=l*h,n[10]=x*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fy,e,Oy)}lookAt(e,n,i){let s=this.elements;return Xn.subVectors(e,n),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Gs.crossVectors(i,Xn),Gs.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Gs.crossVectors(i,Xn)),Gs.normalize(),Hl.crossVectors(Xn,Gs),s[0]=Gs.x,s[4]=Hl.x,s[8]=Xn.x,s[1]=Gs.y,s[5]=Hl.y,s[9]=Xn.y,s[2]=Gs.z,s[6]=Hl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],T=i[7],w=i[11],R=i[15],M=s[0],_=s[4],S=s[8],L=s[12],A=s[1],I=s[5],O=s[9],D=s[13],E=s[2],N=s[6],B=s[10],F=s[14],q=s[3],G=s[7],$=s[11],Y=s[15];return r[0]=a*M+l*A+o*E+c*q,r[4]=a*_+l*I+o*N+c*G,r[8]=a*S+l*O+o*B+c*$,r[12]=a*L+l*D+o*F+c*Y,r[1]=h*M+d*A+u*E+f*q,r[5]=h*_+d*I+u*N+f*G,r[9]=h*S+d*O+u*B+f*$,r[13]=h*L+d*D+u*F+f*Y,r[2]=p*M+x*A+m*E+g*q,r[6]=p*_+x*I+m*N+g*G,r[10]=p*S+x*O+m*B+g*$,r[14]=p*L+x*D+m*F+g*Y,r[3]=y*M+T*A+w*E+R*q,r[7]=y*_+T*I+w*N+R*G,r[11]=y*S+T*O+w*B+R*$,r[15]=y*L+T*D+w*F+R*Y,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=o*f-c*u,T=l*f-c*d,w=l*u-o*d,R=a*f-c*h,M=a*u-o*h,_=a*d-l*h;return n*(x*y-m*T+g*w)-i*(p*y-m*R+g*M)+s*(p*T-x*R+g*_)-r*(p*w-x*M+m*_)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return n*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=n*l-i*a,T=n*o-s*a,w=n*c-r*a,R=i*o-s*l,M=i*c-r*l,_=s*c-r*o,S=h*x-d*p,L=h*m-u*p,A=h*g-f*p,I=d*m-u*x,O=d*g-f*x,D=u*g-f*m,E=y*D-T*O+w*I+R*A-M*L+_*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return e[0]=(l*D-o*O+c*I)*N,e[1]=(s*O-i*D-r*I)*N,e[2]=(x*_-m*M+g*R)*N,e[3]=(u*M-d*_-f*R)*N,e[4]=(o*A-a*D-c*L)*N,e[5]=(n*D-s*A+r*L)*N,e[6]=(m*w-p*_-g*T)*N,e[7]=(h*_-u*w+f*T)*N,e[8]=(a*O-l*A+c*S)*N,e[9]=(i*A-n*O-r*S)*N,e[10]=(p*M-x*w+g*y)*N,e[11]=(d*w-h*M-f*y)*N,e[12]=(l*L-a*I-o*S)*N,e[13]=(n*I-i*L+s*S)*N,e[14]=(x*T-p*R-m*y)*N,e[15]=(h*R-d*T+u*y)*N,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,l=n._z,o=n._w,c=r+r,h=a+a,d=l+l,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=l*d,y=o*c,T=o*h,w=o*d,R=i.x,M=i.y,_=i.z;return s[0]=(1-(x+g))*R,s[1]=(f+w)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(u+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+T)*_,s[9]=(m-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=ra.set(s[0],s[1],s[2]).length(),l=ra.set(s[4],s[5],s[6]).length(),o=ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/l,d=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,n.setFromRotationMatrix(bi),i.x=a,i.y=l,i.z=o,this}makePerspective(e,n,i,s,r,a,l=oi,o=!1){let c=this.elements,h=2*r/(n-e),d=2*r/(i-s),u=(n+e)/(n-e),f=(i+s)/(i-s),p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(l===oi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Lo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,l=oi,o=!1){let c=this.elements,h=2/(n-e),d=2/(i-s),u=-(n+e)/(n-e),f=-(i+s)/(i-s),p,x;if(o)p=1/(a-r),x=a/(a-r);else if(l===oi)p=-2/(a-r),x=-(a+r)/(a-r);else if(l===Lo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ra=new z,bi=new wt,Fy=new z(0,0,0),Oy=new z(1,1,1),Gs=new z,Hl=new z,Xn=new z,$m=new wt,Ym=new Yn,Xs=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ym.setFromEuler(this),this.setFromQuaternion(Ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ky=0,jm=new z,aa=new Yn,ds=new wt,Wl=new z,Mo=new z,By=new z,zy=new Yn,Km=new z(1,0,0),Zm=new z(0,1,0),Jm=new z(0,0,1),Qm={type:"added"},Gy={type:"removed"},oa={type:"childadded",child:null},ld={type:"childremoved",child:null},cd=!0,hd=!0,qi=class t extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new Xs,i=new Yn,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Xe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=cd,this.matrixWorldAutoUpdate=hd,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return aa.setFromAxisAngle(e,n),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,n){return aa.setFromAxisAngle(e,n),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Km,e)}rotateY(e){return this.rotateOnAxis(Zm,e)}rotateZ(e){return this.rotateOnAxis(Jm,e)}translateOnAxis(e,n){return jm.copy(e).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Km,e)}translateY(e){return this.translateOnAxis(Zm,e)}translateZ(e){return this.translateOnAxis(Jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Wl.copy(e):Wl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Mo,Wl,this.up):ds.lookAt(Wl,Mo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(ds),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qm),oa.child=e,this.dispatchEvent(oa),oa.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Gy),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qm),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,zy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(n){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hd=e}};qi.DEFAULT_UP=new z(0,1,0);var Wi=class extends qi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vy={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Vy)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},_r={h:0,s:0,l:0};function ud(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ct=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=st.workingColorSpace){return this.r=e,this.g=n,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=st.workingColorSpace){if(e=cf(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=ud(a,r,e+1/3),this.g=ud(a,r,e),this.b=ud(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){let i=Q0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return st.workingToColorSpace(xn.copy(this),e),Math.round(Ze(xn.r*255,0,255))*65536+Math.round(Ze(xn.g*255,0,255))*256+Math.round(Ze(xn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=st.workingColorSpace){st.workingToColorSpace(xn.copy(this),n);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,n=st.workingColorSpace){return st.workingToColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=wn){st.workingToColorSpace(xn.copy(this),e);let n=xn.r,i=xn.g,s=xn.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+n,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Si),e.getHSL(_r),Si.s===0&&(Si.h=_r.h),_r.s===0&&(_r.h=Si.h);let i=Ro(Si.h,_r.h,n),s=Ro(Si.s,_r.s,n),r=Ro(Si.l,_r.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ct;ct.NAMES=Q0;var Sr=class extends qi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Mi=new z,fs=new z,dd=new z,ps=new z,la=new z,ca=new z,e0=new z,fd=new z,pd=new z,md=new z,gd=new Et,_d=new Et,xd=new Et,Fo=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Mi.subVectors(e,n),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Mi.subVectors(s,n),fs.subVectors(i,n),dd.subVectors(e,n);let a=Mi.dot(Mi),l=Mi.dot(fs),o=Mi.dot(dd),c=fs.dot(fs),h=fs.dot(dd),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-f-p,p,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,n,i,s,r,a,l,o){return this.getBarycoord(e,n,i,s,ps)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ps.x),o.addScaledVector(a,ps.y),o.addScaledVector(l,ps.z),o)}static getInterpolatedAttribute(e,n,i,s,r,a){return gd.setScalar(0),_d.setScalar(0),xd.setScalar(0),gd.fromBufferAttribute(e,n),_d.fromBufferAttribute(e,i),xd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gd,r.x),a.addScaledVector(_d,r.y),a.addScaledVector(xd,r.z),a}static isFrontFacing(e,n,i,s){return Mi.subVectors(i,n),fs.subVectors(e,n),Mi.cross(fs).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Mi.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,l;la.subVectors(s,i),ca.subVectors(r,i),fd.subVectors(e,i);let o=la.dot(fd),c=ca.dot(fd);if(o<=0&&c<=0)return n.copy(i);pd.subVectors(e,s);let h=la.dot(pd),d=ca.dot(pd);if(h>=0&&d<=h)return n.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),n.copy(i).addScaledVector(la,a);md.subVectors(e,r);let f=la.dot(md),p=ca.dot(md);if(p>=0&&f<=p)return n.copy(r);let x=f*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),n.copy(i).addScaledVector(ca,l);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return e0.subVectors(r,s),l=(d-h)/(d-h+(f-p)),n.copy(s).addScaledVector(e0,l);let g=1/(m+x+u);return a=x*g,l=u*g,n.copy(i).addScaledVector(la,a).addScaledVector(ca,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qs=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wo),ql.subVectors(this.max,wo),ha.subVectors(e.a,wo),ua.subVectors(e.b,wo),da.subVectors(e.c,wo),!vd(Hy,ha,ua,da,ql)))return!1;Vs.subVectors(ua,ha),Hs.subVectors(da,ua),xr.subVectors(ha,da);let n=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-xr.z,xr.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,xr.z,0,-xr.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-xr.y,xr.x,0];return vd(n,ha,ua,da,ql)?($l.crossVectors(Vs,Hs),n=[$l.x,$l.y,$l.z],vd(n,ha,ua,da,ql)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new z,new z,new z,new z,new z,new z,new z,new z],wi=new z,Xl=new qs,ha=new z,ua=new z,da=new z,Vs=new z,Hs=new z,xr=new z,wo=new z,ql=new z,$l=new z,vr=new z,Hy=[1,0,0,0,1,0,0,0,1];function vd(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){vr.fromArray(t,r);let l=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),o=e.dot(vr),c=n.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var qt=new z,Yl=new We,Wy=0,Bt=class extends Ei{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?Ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Yl.fromBufferAttribute(this,n),Yl.applyMatrix3(e),this.setXY(n,Yl.x,Yl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):hf(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):uf(e,this.array)}};var Oo=class extends Bt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var ko=class extends Bt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var li=class extends Bt{constructor(e,n,i){super(new Float32Array(e),n,i)}},Xy=new qs,Eo=new z,yd=new z,$s=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Xy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let n=Eo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(yd)),this.expandByPoint(Eo.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qy=0,ai=new wt,bd=new qi,fa=new z,qn=new qs,Ao=new qs,zi=new z,jl=new z,Kl=new z,Kn=class t extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(my(e)?ko:Oo)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,i){return ai.makeTranslation(e,n,i),this.applyMatrix4(ai),this}scale(e,n,i){return ai.makeScale(e,n,i),this.applyMatrix4(ai),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(jl.addVectors(this.boundingBox.min,qn.min),Kl.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(jl),this.boundingBox.expandByPoint(Kl)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let l=n[r];Ao.setFromBufferAttribute(l),this.morphTargetsRelative?(jl.addVectors(qn.min,Ao.min),Kl.addVectors(qn.max,Ao.max),qn.expandByPoint(jl),qn.expandByPoint(Kl)):(qn.expandByPoint(Ao.min),qn.expandByPoint(Ao.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zi));if(n)for(let r=0,a=n.length;r<a;r++){let l=n[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)zi.fromBufferAttribute(l,c),o&&(fa.fromBufferAttribute(e,c),zi.add(fa)),s=Math.max(s,i.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)l[L]=new z,o[L]=new z;let h=new z,d=new z,u=new z,f=new We,p=new We,x=new We,m=new z,g=new z;function y(L,A,I){c[L]=c[A]=c[I]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),l[L].add(m),l[A].add(m),l[I].add(m),o[L].add(g),o[A].add(g),o[I].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,A=T.length;L<A;++L){let I=T[L],O=I.start,D=I.count;for(let E=O,N=Math.min(e.count,O+D);E<N;E+=3)y(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new z,R=new z,M=new z,_=new z;function S(L){M.fromBufferAttribute(s,L),_.copy(M);let A=l[L];w.copy(A),w.sub(M.multiplyScalar(M.dot(A))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,A);let O=R.dot(o[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,O)}for(let L=0,A=i.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Bt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,l=new z,o=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)zi.fromBufferAttribute(e,n),zi.normalize(),e.setXYZ(n,zi.x,zi.y,zi.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),f=0,p=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Bt(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);n.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);o.push(f)}n.morphAttributes[l]=o}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=of,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=t0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=t0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function t0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=tr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var Mn=new z,Ea=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix4(e),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyNormalMatrix(e),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.transformDirection(e),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Bt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):hf(e,this.data.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):uf(e,this.data.array)}},Sd=new z,$y=new z,Yy=new Xe,$n=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Sd.subVectors(i,n).cross($y.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(Sd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Yy.getNormalMatrix(e),s=this.coplanarPoint(Sd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jy=0,Mr=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Ua,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Bd,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Be(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Be(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gs=new z,Md=new z,Zl=new z,Jl=new z,Aa=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=gs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,n),gs.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Md.copy(e).add(n).multiplyScalar(.5),Zl.copy(n).sub(e).normalize(),Jl.copy(this.origin).sub(Md);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Zl),l=Jl.dot(this.direction),o=-Jl.dot(Zl),c=Jl.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*o-l,u=a*l-o,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u<=-p?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-o),r),f=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Md).addScaledVector(Zl,u),f}intersectSphere(e,n){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-u.z)*d,o=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,o=(e.min.z-u.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=n.x-a.x,x=n.y-a.y,m=n.z-a.z,g=i.x-a.x,y=i.y-a.y,T=i.z-a.z,w=Math.abs(o),R=Math.abs(c),M=Math.abs(h),_,S,L,A,I,O,D,E,N,B,F,q;if(w>=R&&w>=M?(L=o,O=d,N=p,q=g,o>=0?(_=c,S=h,A=u,I=f,D=x,E=m,B=y,F=T):(_=h,S=c,A=f,I=u,D=m,E=x,B=T,F=y)):R>=M?(L=c,O=u,N=x,q=y,c>=0?(_=h,S=o,A=f,I=d,D=m,E=p,B=T,F=g):(_=o,S=h,A=d,I=f,D=p,E=m,B=g,F=T)):(L=h,O=f,N=m,q=T,h>=0?(_=o,S=c,A=d,I=u,D=p,E=x,B=g,F=y):(_=c,S=o,A=u,I=d,D=x,E=p,B=y,F=g)),L===0)return null;let G=_/L,$=S/L,Y=1/L,ee=A-G*O,_e=I-$*O,X=D-G*N,te=E-$*N,ae=B-G*q,Se=F-$*q,ce=ae*te-Se*X,Ue=ee*Se-_e*ae,at=X*_e-te*ee;if(s){if(ce<0||Ue<0||at<0)return null}else if((ce<0||Ue<0||at<0)&&(ce>0||Ue>0||at>0))return null;let Ie=ce+Ue+at;if(Ie===0)return null;let et=Y*(ce*O+Ue*N+at*q);return(Ie>0?et<0:et>0)?null:this.at(et/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pc=class extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n0=new wt,yr=new Aa,Ql=new $s,i0=new z,ec=new z,tc=new z,nc=new z,s0=new z,r0=new z,a0=new z,ic=new We,sc=new We,rc=new We,wd=new Et,ac=new Et,o0=new z,oc=new z,on=class extends qi{constructor(e=new Kn,n=new Pc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let o=this.morphTargetInfluences;if(a&&o){ac.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(wd.fromBufferAttribute(a[c],n),l?ac.addScaledVector(wd,d):ac.addScaledVector(wd.sub(i),d))}i.add(ac)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(Ql.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Ql,i0)===null||yr.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(r).invert(),yr.copy(e.ray).applyMatrix4(n0),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,yr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,R=T;w<R;w+=3){let M=l.getX(w),_=l.getX(w+1),S=l.getX(w+2);s=lc(this,g,e,i,c,h,d,M,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=l.getX(m),T=l.getX(m+1),w=l.getX(m+2);s=lc(this,a,e,i,c,h,d,y,T,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,R=T;w<R;w+=3){let M=w,_=w+1,S=w+2;s=lc(this,g,e,i,c,h,d,M,_,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,T=m+1,w=m+2;s=lc(this,a,e,i,c,h,d,y,T,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function Ky(t,e,n,i,s,r,a,l){let o;if(e.side===Tn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===$i,l),o===null)return null;oc.copy(l),oc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(oc);return c<n.near||c>n.far?null:{distance:c,point:oc.clone(),object:t}}function lc(t,e,n,i,s,r,a,l,o,c){t.getVertexAttribute("position",l,ec),t.getVertexAttribute("position",o,tc),t.getVertexAttribute("position",c,nc);let h=Ky(t,e,n,i,ec,tc,nc,o0);if(h){let d=new z;Fo.getBarycoord(o0,ec,tc,nc,d),s&&(t.getVertexAttribute("uv",l,ic),t.getVertexAttribute("uv",o,sc),t.getVertexAttribute("uv",c,rc),h.uv=new We().addScaledVector(ic,d.x).addScaledVector(sc,d.y).addScaledVector(rc,d.z)),r&&(t.getVertexAttribute("uv1",l,ic),t.getVertexAttribute("uv1",o,sc),t.getVertexAttribute("uv1",c,rc),h.uv1=new We().addScaledVector(ic,d.x).addScaledVector(sc,d.y).addScaledVector(rc,d.z)),a&&(t.getVertexAttribute("normal",l,s0),t.getVertexAttribute("normal",o,r0),t.getVertexAttribute("normal",c,a0),h.normal=new z().addScaledVector(s0,d.x).addScaledVector(r0,d.y).addScaledVector(a0,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new z,materialIndex:0};Fo.getNormal(ec,tc,nc,u.normal),h.face=u,h.barycoord=d}return h}var Ta=class extends An{constructor(e=null,n=1,i=1,s,r,a,l,o,c=Nt,h=Nt,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=new $s,Zy=new We(.5,.5),cc=new z,wr=class{constructor(e=new $n,n=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=oi,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],T=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-p,R-y).normalize(),s[1].setComponents(c+a,f+h,g+p,R+y).normalize(),s[2].setComponents(c+l,f+d,g+x,R+T).normalize(),s[3].setComponents(c-l,f-d,g-x,R-T).normalize(),i)s[4].setComponents(o,u,m,w).normalize(),s[5].setComponents(c-o,f-u,g-m,R-w).normalize();else if(s[4].setComponents(c-o,f-u,g-m,R-w).normalize(),n===oi)s[5].setComponents(c+o,f+u,g+m,R+w).normalize();else if(n===Lo)s[5].setComponents(o,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let n=Zy.distanceTo(e.center);return br.radius=.7071067811865476+n,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(cc.x=s.normal.x>0?e.max.x:e.min.x,cc.y=s.normal.y>0?e.max.y:e.min.y,cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},l0=new wt,Ic=class t{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];l0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new wr),i[s].setFromProjectionMatrix(l0,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new wr),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}};var zo=class extends An{constructor(e=[],n=ys,i,s,r,a,l,o,c,h){super(e,n,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xs=class extends An{constructor(e,n,i=Ai,s,r,a,l=Nt,o=Nt,c,h=Xi,d=1){if(h!==Xi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:d};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},Go=class extends xs{constructor(e,n=Ai,i=ys,s,r,a=Nt,l=Nt,o,c=Xi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ra=class t extends Kn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(h,3)),this.setAttribute("uv",new li(d,2));function p(x,m,g,y,T,w,R,M,_,S,L){let A=w/_,I=R/S,O=w/2,D=R/2,E=M/2,N=_+1,B=S+1,F=0,q=0,G=new z;for(let $=0;$<B;$++){let Y=$*I-D;for(let ee=0;ee<N;ee++){let _e=ee*A-O;G[x]=_e*y,G[m]=Y*T,G[g]=E,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),d.push(ee/_),d.push(1-$/S),F+=1}}for(let $=0;$<S;$++)for(let Y=0;Y<_;Y++){let ee=u+Y+N*$,_e=u+Y+N*($+1),X=u+(Y+1)+N*($+1),te=u+(Y+1)+N*$;o.push(ee,_e,te),o.push(_e,X,te),q+=6}l.addGroup(f,q,L),f+=q,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=n||(a.isVector2?new We:new z);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new z,s=[],r=[],a=[],l=new z,o=new wt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ff(){let t=0,e=0,n=0,i=0;function s(r,a,l,o){t=r,e=l,n=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,d){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+d)+(o-l)/d;u*=h,f*=h,s(a,l,u,f)},calc:function(r){let a=r*r,l=a*r;return t+e*r+n*a+i*l}}}var c0=new z,h0=new z,Ed=new ff,Ad=new ff,Td=new ff,Ca=class extends Lc{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new z){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(h0.subVectors(s[0],s[1]).add(s[0]),c=h0);let d=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(c0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=c0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ed.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Ad.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Td.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ad.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Td.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Ed.calc(o),Ad.calc(o),Td.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var vs=class t extends Kn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,d=e/l,u=n/o,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let T=0;T<c;T++){let w=T*d-r;p.push(w,-y,0),x.push(0,0,1),m.push(T/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let y=0;y<l;y++){let T=y+c*g,w=y+c*(g+1),R=y+1+c*(g+1),M=y+1+c*g;f.push(T,w,M),f.push(w,R,M)}this.setIndex(f),this.setAttribute("position",new li(p,3)),this.setAttribute("normal",new li(x,3)),this.setAttribute("uv",new li(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};function Cr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(u0(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(u0(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function yn(t){let e={};for(let n=0;n<t.length;n++){let i=Cr(t[n]);for(let s in i)e[s]=i[s]}return e}function u0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Jy(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function pf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var eg={clone:Cr,merge:yn},Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=e2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new We().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nc=class extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function hc(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Ys=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let l=n[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;e<n[l]?a=l:i=l+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Ys{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Pd:r=e,l=2*n-i;break;case Id:r=s.length-2,l=n+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Pd:a=e,o=2*i-n;break;case Id:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-n)/(s-n),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,w=f*m-f*x;for(let R=0;R!==l;++R)r[R]=g*a[h+R]+y*a[c+R]+T*a[o+R]+w*a[d+R];return r}},Oc=class extends Ys{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},kc=class extends Ys{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bc=class extends Ys{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-n)/(s-n),x=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*x+a[o+m]*p;return r}let u=l*2,f=e-1;for(let p=0;p!==l;++p){let x=a[c+p],m=a[o+p],g=f*u+p*2,y=d[g],T=d[g+1],w=e*u+p*2,R=h[w],M=h[w+1],_=n2(i,n,y,R,s);r[p]=tg(_,x,T,M,m)}return r}};function tg(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function t2(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function n2(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let l=tg(r,e,n,i,s)-t;if(Math.abs(l)<1e-10)break;let o=t2(r,e,n,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Zn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(n,this.TimeBufferType),this.values=pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hc(e.settings)&&(i.settings={inTangents:pa(e.settings.inTangents,Array),outTangents:pa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Co:n=this.InterpolantFactoryMethodDiscrete;break;case Ac:n=this.InterpolantFactoryMethodLinear;break;case pc:n=this.InterpolantFactoryMethodSmooth;break;case Rd:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;hc(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;hc(this.settings)&&(f0(this.settings.inTangents,e),f0(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ve("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&_y(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let d=l*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=n[d+p];if(x!==n[u+p]||x!==n[f+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let d=l*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)n[o+c]=n[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function d0(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function f0(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Ac;var js=class extends Zn{constructor(e,n,i){super(e,n,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Co;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Zn{constructor(e,n,i,s){super(e,n,i,s)}};zc.prototype.ValueTypeName="color";var Gc=class extends Zn{constructor(e,n,i,s){super(e,n,i,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends Ys{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-n)/(s-n),c=e*l;for(let h=c+l;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ho=class extends Zn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Zn{constructor(e,n,i){super(e,n,i)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Co;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Zn{constructor(e,n,i,s){super(e,n,i,s)}};Hc.prototype.ValueTypeName="vector";var gc={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(p0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!p0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function p0(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(e,n,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ng=new Wc,Pa=class{constructor(e){this.manager=e!==void 0?e:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=new WeakMap,Xc=class extends Pa{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0);else{let d=ma.get(a);d===void 0&&(d=[],ma.set(a,d)),d.push({onLoad:n,onError:s})}return a}let l=ya("img");function o(){h(),n&&n(this);let d=ma.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}ma.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),gc.remove(`image:${e}`);let u=ma.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}ma.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),gc.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Wo=class extends Pa{constructor(e){super(e)}load(e,n,i,s){let r=new An,a=new Xc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}};var uc=new z,dc=new Yn,Gi=new z,Xo=class extends qi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,dc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,dc,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(uc,dc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,dc,Gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new z,m0=new We,g0=new We,En=class extends Xo{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,n){return this.getViewBounds(e,m0,g0),n.subVectors(g0,m0)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(To*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,n-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Ia=class extends Xo{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+n,o=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ga=-90,_a=1,La=class extends qi{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(ga,_a,e,n);s.layers=this.layers,this.add(s);let r=new En(ga,_a,e,n);r.layers=this.layers,this.add(r);let a=new En(ga,_a,e,n);a.layers=this.layers,this.add(a);let l=new En(ga,_a,e,n);l.layers=this.layers,this.add(l);let o=new En(ga,_a,e,n);o.layers=this.layers,this.add(o);let c=new En(ga,_a,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,l,o]=n;for(let c of n)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mf="\\[\\]\\.:\\/",i2=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",s2="[^"+mf.replace("\\.","")+"]",r2=/((?:WC+[\/:])*)/.source.replace("WC",gf),a2=/(WCOD+)?/.source.replace("WCOD",s2),o2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),l2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),c2=new RegExp("^"+r2+a2+o2+l2+"$"),h2=["material","materials","bones","map"],fc=["__proto__","constructor","prototype"],Ld=class{constructor(e,n,i){let s=i||Mt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Mt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i2,"")}static parseTrackName(e){let n=c2.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===n||l.uuid===n)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(fc.includes(i)||fc.includes(n.objectIndex)||fc.includes(s)||fc.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Ld;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RT=new Float32Array(1);var Da=class{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dd=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};var qo=class extends Ei{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _f(t,e,n,i){let s=u2(i);switch(n){case ef:return t*e;case Ko:return t*e/s.components*s.byteLength;case Zc:return t*e/s.components*s.byteLength;case er:return t*e*2/s.components*s.byteLength;case Jc:return t*e*2/s.components*s.byteLength;case tf:return t*e*3/s.components*s.byteLength;case Ri:return t*e*4/s.components*s.byteLength;case Qc:return t*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qo:case el:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(t,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(t,8)*Math.max(e,8)/2;case sh:case rh:case oh:case lh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ah:case tl:case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wh:case Eh:case Ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Th:case Rh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case nl:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function u2(t){switch(t){case Jn:case Kd:return{byteLength:1,components:1};case Fa:case Zd:case Ti:return{byteLength:2,components:1};case jc:case Kc:return{byteLength:2,components:4};case Ai:case Yc:case ci:return{byteLength:4,components:1};case Jd:case Qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wg(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function f2(t){let e=new WeakMap;function n(o,c){let h=o.array,d=o.usage,u=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,d),o.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=t.HALF_FLOAT;else if(h instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let d=c.array,u=c.updateRanges;if(t.bindBuffer(h,o),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];t.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var p2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m2=`#ifdef USE_ALPHAHASH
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
#endif`,g2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y2=`#ifdef USE_AOMAP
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
#endif`,b2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S2=`#ifdef USE_BATCHING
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
#endif`,M2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T2=`#ifdef USE_IRIDESCENCE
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
#endif`,R2=`#ifdef USE_BUMPMAP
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
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O2=`#define PI 3.141592653589793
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
} // validated`,k2=`vec3 transformedNormal = objectNormal;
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
#endif`,B2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H2="gl_FragColor = linearToOutputTexel( gl_FragColor );",W2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j2=`#ifdef USE_ENVMAP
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
#endif`,K2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eb=`#ifdef USE_GRADIENTMAP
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
}`,tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rb=`#ifdef USE_ANISOTROPY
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
#endif`,ab=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hb=`PhysicalMaterial material;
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
#endif`,ub=`uniform sampler2D dfgLUT;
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
}`,db=`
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
#endif`,fb=`#if defined( RE_IndirectDiffuse )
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
#endif`,pb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mb=`#if defined( USE_POINTS_UV )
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
#endif`,wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cb=`#ifdef USE_MORPHTARGETS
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
#endif`,Pb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fb=`#ifdef USE_NORMALMAP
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
#endif`,Ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jb=`float getShadowMask() {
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
}`,Qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e3=`#ifdef USE_SKINNING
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
#endif`,t3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n3=`#ifdef USE_SKINNING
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
#endif`,i3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o3=`#ifdef USE_TRANSMISSION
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
#endif`,l3=`#ifdef USE_TRANSMISSION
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
#endif`,c3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p3=`uniform sampler2D t2D;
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g3=`uniform float backgroundBlurriness;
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
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v3=`#include <common>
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
}`,y3=`#if DEPTH_PACKING == 3200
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
}`,b3=`#define DISTANCE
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
}`,S3=`#define DISTANCE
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
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E3=`uniform float scale;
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
}`,A3=`uniform vec3 diffuse;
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
}`,T3=`#include <common>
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
}`,R3=`uniform vec3 diffuse;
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
}`,C3=`#define LAMBERT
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
}`,P3=`#define LAMBERT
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
}`,I3=`#define MATCAP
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
}`,L3=`#define MATCAP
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
}`,D3=`#define NORMAL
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
}`,N3=`#define NORMAL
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
}`,U3=`#define PHONG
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
}`,F3=`#define PHONG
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
}`,O3=`#define STANDARD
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
}`,k3=`#define STANDARD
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
}`,B3=`#define TOON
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
}`,z3=`#define TOON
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
}`,G3=`uniform float size;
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
}`,V3=`uniform vec3 diffuse;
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
}`,H3=`#include <common>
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
}`,W3=`uniform vec3 color;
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
}`,X3=`uniform float rotation;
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
}`,q3=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:p2,alphahash_pars_fragment:m2,alphamap_fragment:g2,alphamap_pars_fragment:_2,alphatest_fragment:x2,alphatest_pars_fragment:v2,aomap_fragment:y2,aomap_pars_fragment:b2,batching_pars_vertex:S2,batching_vertex:M2,begin_vertex:w2,beginnormal_vertex:E2,bsdfs:A2,iridescence_fragment:T2,bumpmap_pars_fragment:R2,clipping_planes_fragment:C2,clipping_planes_pars_fragment:P2,clipping_planes_pars_vertex:I2,clipping_planes_vertex:L2,color_fragment:D2,color_pars_fragment:N2,color_pars_vertex:U2,color_vertex:F2,common:O2,defaultnormal_vertex:k2,displacementmap_pars_vertex:B2,displacementmap_vertex:z2,emissivemap_fragment:G2,emissivemap_pars_fragment:V2,colorspace_fragment:H2,colorspace_pars_fragment:W2,envmap_fragment:X2,envmap_common_pars_fragment:q2,envmap_pars_fragment:$2,envmap_pars_vertex:Y2,envmap_physical_pars_fragment:rb,envmap_vertex:j2,fog_vertex:K2,fog_pars_vertex:Z2,fog_fragment:J2,fog_pars_fragment:Q2,gradientmap_pars_fragment:eb,lightmap_pars_fragment:tb,lights_lambert_fragment:nb,lights_lambert_pars_fragment:ib,lights_pars_begin:sb,lights_toon_fragment:ab,lights_toon_pars_fragment:ob,lights_phong_fragment:lb,lights_phong_pars_fragment:cb,lights_physical_fragment:hb,lights_physical_pars_fragment:ub,lights_fragment_begin:db,lights_fragment_maps:fb,lights_fragment_end:pb,lightprobes_pars_fragment:mb,logdepthbuf_fragment:gb,logdepthbuf_pars_fragment:_b,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:vb,map_fragment:yb,map_pars_fragment:bb,map_particle_fragment:Sb,map_particle_pars_fragment:Mb,metalnessmap_fragment:wb,metalnessmap_pars_fragment:Eb,morphinstance_vertex:Ab,morphcolor_vertex:Tb,morphnormal_vertex:Rb,morphtarget_pars_vertex:Cb,morphtarget_vertex:Pb,normal_fragment_begin:Ib,normal_fragment_maps:Lb,normal_pars_fragment:Db,normal_pars_vertex:Nb,normal_vertex:Ub,normalmap_pars_fragment:Fb,clearcoat_normal_fragment_begin:Ob,clearcoat_normal_fragment_maps:kb,clearcoat_pars_fragment:Bb,iridescence_pars_fragment:zb,opaque_fragment:Gb,packing:Vb,premultiplied_alpha_fragment:Hb,project_vertex:Wb,dithering_fragment:Xb,dithering_pars_fragment:qb,roughnessmap_fragment:$b,roughnessmap_pars_fragment:Yb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:Kb,shadowmap_vertex:Zb,shadowmask_pars_fragment:Jb,skinbase_vertex:Qb,skinning_pars_vertex:e3,skinning_vertex:t3,skinnormal_vertex:n3,specularmap_fragment:i3,specularmap_pars_fragment:s3,tonemapping_fragment:r3,tonemapping_pars_fragment:a3,transmission_fragment:o3,transmission_pars_fragment:l3,uv_pars_fragment:c3,uv_pars_vertex:h3,uv_vertex:u3,worldpos_vertex:d3,background_vert:f3,background_frag:p3,backgroundCube_vert:m3,backgroundCube_frag:g3,cube_vert:_3,cube_frag:x3,depth_vert:v3,depth_frag:y3,distance_vert:b3,distance_frag:S3,equirect_vert:M3,equirect_frag:w3,linedashed_vert:E3,linedashed_frag:A3,meshbasic_vert:T3,meshbasic_frag:R3,meshlambert_vert:C3,meshlambert_frag:P3,meshmatcap_vert:I3,meshmatcap_frag:L3,meshnormal_vert:D3,meshnormal_frag:N3,meshphong_vert:U3,meshphong_frag:F3,meshphysical_vert:O3,meshphysical_frag:k3,meshtoon_vert:B3,meshtoon_frag:z3,points_vert:G3,points_frag:V3,shadow_vert:H3,shadow_frag:W3,sprite_vert:X3,sprite_frag:q3},al=class extends jn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new zo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ra(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Er});r.uniforms.tEquirect.value=n;let a=new on(s,r),l=n.minFilter;return n.minFilter===Tr&&(n.minFilter=un),new La(1,10,this).update(e,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},Dh=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new La(1,10,null),this._boxMesh=new on(new Ra(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===ys||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nh(t,e,n){return new al(t,{minFilter:Tr,generateMipmaps:e,type:Ti,colorSpace:Po,depthBuffer:n})}function Ba(t,e,n){return new ln({name:t,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:n,side:Tn,blending:Er,depthTest:!1,depthWrite:!1})}function ig(t){return Ba(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sg(t){return Ba(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $3=256,rg=256,Y3=512,yf=class{constructor(e){this._cubeMapGenerator=new Dh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),$3),l=Math.min(2*a,rg),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Nh(a,!1,!1),i.texture.minFilter=un);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=j3());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,s=e.mapping===ys||e.mapping===Qs?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(il(s),rg),Y3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function j3(){return Ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Zi={basic:{uniforms:yn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:yn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:yn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:yn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:yn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ct(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:yn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:yn([ye.points,ye.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:yn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:yn([ye.common,ye.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:yn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:yn([ye.sprite,ye.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:yn([ye.common,ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:yn([ye.lights,ye.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Zi.physical={uniforms:yn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Ih={r:0,b:0,g:0},K3=new wt,Eg=new Xe;Eg.set(-1,0,0,0,1,0,0,0,1);function Z3(t,e,n,i,s,r){let a=new ct(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ys||_===Qs||_===Yo||_===jo)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=e.get(M)}return M}function m(R){let M=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let S=R.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new yf(t)),_.renderTarget=p.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(R){let M=!1,_=x(R);_===null?T(a,l):_&&_.isColor&&(T(_,1),M=!0);let S=t.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(R,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new on(new Ra(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Cr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K3.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Eg),c.material.toneMapped=st.getTransfer(_.colorSpace)!==_t,(h!==_||d!==_.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new on(new vs(2,2),new ln({name:"BackgroundMaterial",uniforms:Cr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=st.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==t.toneMapping)&&(o.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function T(R,M){R.getRGB(Ih,pf(t)),n.buffers.color.setClear(Ih.r,Ih.g,Ih.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),l=M,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(a,l)},render:g,addToRenderList:y,dispose:w}}function J3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(I,O,D,E,N){let B=!1,F=d(I,E,D,O);r!==F&&(r=F,c(r.object)),B=f(I,E,D,N),B&&p(I,E,D,N),N!==null&&e.update(N,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,w(I,O,D,E),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function o(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function d(I,O,D,E){let N=E.wireframe===!0,B=i[O.id];B===void 0&&(B={},i[O.id]=B);let F=I.isInstancedMesh===!0?I.id:0,q=B[F];q===void 0&&(q={},B[F]=q);let G=q[D.id];G===void 0&&(G={},q[D.id]=G);let $=G[N];return $===void 0&&($=u(o()),G[N]=$),$}function u(I){let O=[],D=[],E=[];for(let N=0;N<n;N++)O[N]=0,D[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:E,object:I,attributes:{},index:null}}function f(I,O,D,E){let N=r.attributes,B=O.attributes,F=0,q=D.getAttributes();for(let G in q)if(q[G].location>=0){let Y=N[G],ee=B[G];if(ee===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),Y===void 0||Y.attribute!==ee||ee&&Y.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==E}function p(I,O,D,E){let N={},B=O.attributes,F=0,q=D.getAttributes();for(let G in q)if(q[G].location>=0){let Y=B[G];Y===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let ee={};ee.attribute=Y,Y&&Y.data&&(ee.data=Y.data),N[G]=ee,F++}r.attributes=N,r.attributesNum=F,r.index=E}function x(){let I=r.newAttributes;for(let O=0,D=I.length;O<D;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){let D=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;D[I]=1,E[I]===0&&(t.enableVertexAttribArray(I),E[I]=1),N[I]!==O&&(t.vertexAttribDivisor(I,O),N[I]=O)}function y(){let I=r.newAttributes,O=r.enabledAttributes;for(let D=0,E=O.length;D<E;D++)O[D]!==I[D]&&(t.disableVertexAttribArray(D),O[D]=0)}function T(I,O,D,E,N,B,F){F===!0?t.vertexAttribIPointer(I,O,D,N,B):t.vertexAttribPointer(I,O,D,E,N,B)}function w(I,O,D,E){x();let N=E.attributes,B=D.getAttributes(),F=O.defaultAttributeValues;for(let q in B){let G=B[q];if(G.location>=0){let $=N[q];if($===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let Y=$.normalized,ee=$.itemSize,_e=e.get($);if(_e===void 0)continue;let X=_e.buffer,te=_e.type,ae=_e.bytesPerElement,Se=te===t.INT||te===t.UNSIGNED_INT||$.gpuType===Yc;if($.isInterleavedBufferAttribute){let ce=$.data,Ue=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,at=$.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ie=0;Ie<G.locationSize;Ie++)g(G.location+Ie,ce.meshPerAttribute);I.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ie=0;Ie<G.locationSize;Ie++)m(G.location+Ie);t.bindBuffer(t.ARRAY_BUFFER,X);for(let Ie=0;Ie<G.locationSize;Ie++)T(G.location+Ie,ee/G.locationSize,te,Y,Ue*ae,(at+ee/G.locationSize*Ie)*ae,Se)}else{if($.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce,$.meshPerAttribute);I.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);t.bindBuffer(t.ARRAY_BUFFER,X);for(let ce=0;ce<G.locationSize;ce++)T(G.location+ce,ee/G.locationSize,te,Y,ee*ae,ee/G.locationSize*ce*ae,Se)}}else if(F!==void 0){let Y=F[q];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(G.location,Y);break;case 3:t.vertexAttrib3fv(G.location,Y);break;case 4:t.vertexAttrib4fv(G.location,Y);break;default:t.vertexAttrib1fv(G.location,Y)}}}}y()}function R(){L();for(let I in i){let O=i[I];for(let D in O){let E=O[D];for(let N in E){let B=E[N];for(let F in B)h(B[F].object),delete B[F];delete E[N]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let D in O){let E=O[D];for(let N in E){let B=E[N];for(let F in B)h(B[F].object),delete B[F];delete E[N]}}delete i[I.id]}function _(I){for(let O in i){let D=i[O];for(let E in D){let N=D[E];if(N[I.id]===void 0)continue;let B=N[I.id];for(let F in B)h(B[F].object),delete B[F];delete N[I.id]}}}function S(I){for(let O in i){let D=i[O],E=I.isInstancedMesh===!0?I.id:0,N=D[E];if(N!==void 0){for(let B in N){let F=N[B];for(let q in F)h(F[q].object),delete F[q];delete N[B]}delete D[E],Object.keys(D).length===0&&delete i[O]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Q3(t,e,n){let i;function s(o){i=o}function r(o,c){t.drawArrays(i,o,c),n.update(c,i,1)}function a(o,c,h){h!==0&&(t.drawArraysInstanced(i,o,c,h),n.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function eS(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ri&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Jn&&_!==ci&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=o(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:R,samples:M}}function tS(t){let e=this,n=null,i=0,s=!1,r=!1,a=new $n,l=new Xe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=t.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,T=y*4,w=g.clippingState||null;o.value=w,w=h(p,u,T,f);for(let R=0;R!==T;++R)w[R]=n[R];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==n&&(o.value=n,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=o.value,p!==!0||m===null){let g=f+x*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=f;T!==x;++T,w+=4)a.copy(d[T]).applyMatrix4(y,l),a.normal.toArray(m,w),m[w+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ag=256,nS=3,iS=20,Ag=256,Tg=16,sS=3,rS=new z,aS=new ct,Uh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:l=rS}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(aS));let m=new La(i,s,h);return m.position.copy(l),m.update(o,e),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=f,o.autoClearStencil=p,e.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(ag,il(e))}_fromTexture(e,n){e.mapping===ys||e.mapping===Qs?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=Nh(e,!1,!1),i=Math.log2(e)-nS;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oS(),this._integrationMaterial=lS());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Tg);for(let a=0;a<=i;a++){let l=t.lodToRoughness(a,i);if(a>i-sS)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(n)+.5*Math.log2(6/(Ag*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=cS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function oS(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ag}u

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
	`)}function lS(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tg}},`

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
	`)}function cS(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iS}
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
	`)}function hS(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Yo||f===jo)if(e.has(u)){let p=e.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new al(p.height);return x.fromEquirectangularTexture(t,u),e.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Yo||f===jo,x=f===ys||f===Qs;if(p||x){let m=n.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Uh(t)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&o(y)?(i===null&&(i=new Uh(t)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,f){return f===Yo?u.mapping=ys:f===jo&&(u.mapping=Qs),u}function o(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function uS(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function dS(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],t.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,T=m.count>=65535?ko:Oo,w=new T(Math.ceil(y/3)*6,1),R=w.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,L=0;S<y;S+=3){let A=_[S+0],I=_[S+1],O=_[S+2];R[L++]=A,R[L++]=I,R[L++]=I,R[L++]=O,R[L++]=O,R[L++]=A}}else{g=m.version;for(let _=0,S=0;_<y;_+=3){let L=_+0,A=_+1,I=_+2;R[S++]=L,R[S++]=A,R[S++]=A,R[S++]=I,R[S++]=I,R[S++]=L}}w.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,w)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function fS(t,e,n){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){t.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];n.update(x,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function pS(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=l*(r/3);break;case t.LINES:n.lines+=l*(r/2);break;case t.LINE_STRIP:n.lines+=l*(r-1);break;case t.LINE_LOOP:n.lines+=l*r;break;case t.POINTS:n.points+=l*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function mS(t,e,n){let i=new WeakMap,s=new Et;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==d){let L=function(){_.dispose(),i.delete(l),l.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let w=l.attributes.position.count*T,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*R*4*d),_=new No(M,w,R,d);_.type=ci,_.needsUpdate=!0;let S=T*4;for(let A=0;A<d;A++){let I=m[A],O=g[A],D=y[A],E=w*R*4*A;for(let N=0;N<I.count;N++){let B=N*S;f===!0&&(s.fromBufferAttribute(I,N),M[E+B+0]=s.x,M[E+B+1]=s.y,M[E+B+2]=s.z,M[E+B+3]=0),p===!0&&(s.fromBufferAttribute(O,N),M[E+B+4]=s.x,M[E+B+5]=s.y,M[E+B+6]=s.z,M[E+B+7]=0),x===!0&&(s.fromBufferAttribute(D,N),M[E+B+8]=s.x,M[E+B+9]=s.y,M[E+B+10]=s.z,M[E+B+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new We(w,R)},i.set(l,u),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(t,"morphTargetBaseInfluence",p),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function gS(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:l}}var _S={[Gd]:"LINEAR_TONE_MAPPING",[Vd]:"REINHARD_TONE_MAPPING",[Hd]:"CINEON_TONE_MAPPING",[Wd]:"ACES_FILMIC_TONE_MAPPING",[qd]:"AGX_TONE_MAPPING",[$d]:"NEUTRAL_TONE_MAPPING",[Xd]:"CUSTOM_TONE_MAPPING"};function xS(t,e,n,i,s,r){let a=new jn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Kn;h.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new li([0,2,0,0,2,0],2));let d=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new on(h,d),f=new Ia(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,T=[],w=!1,R=performance.now();this.setSize=function(M,_){a.setSize(M,_),l!==null&&l.setSize(M,_),o!==null&&o.setSize(M,_);for(let S=0;S<T.length;S++){let L=T[S];L.setSize&&L.setSize(M,_)}},this.setEffects=function(M){T=M,w=T.length>0&&T[0].isRenderPass===!0;let _=a.width,S=a.height;T.length>0&&l===null&&(l=new jn(_,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),o=new jn(_,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new xs(_,S),r===!0&&(c.format=ji,c.type=Rr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<T.length;A++){let I=T[A];I.setSize&&I.setSize(_,S),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===Yi&&T.length===0)return!1;if(y=_,_!==null){let S=_.width,L=_.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Yi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),S=(_-R)/1e3;R=_;let L=a,A=l;for(let I=0;I<T.length;I++){let O=T[I];O.enabled!==!1&&(O.render(M,A,L,S),O.needsSwap!==!1&&(L=A,A=A===l?o:l))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},st.getTransfer(p)===_t&&(d.defines.SRGB_TRANSFER="");let I=_S[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Rg=new An,Cg=new xs(1,1),Pg=new Go(1),Ig=new No,Lg=new Cc,Dg=new zo,og=[],lg=[],cg=new Float32Array(16),hg=new Float32Array(9),ug=new Float32Array(4);function za(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=og[s];if(r===void 0&&(r=new Float32Array(s),og[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=n,t[a].toArray(r,l)}return r}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function en(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Fh(t,e){let n=lg[e];n===void 0&&(n=new Int32Array(e),lg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function yS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),en(n,e)}}function bS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),en(n,e)}}function SS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),en(n,e)}}function MS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),en(n,e)}else{if(Qt(n,i))return;ug.set(i),t.uniformMatrix2fv(this.addr,!1,ug),en(n,i)}}function wS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),en(n,e)}else{if(Qt(n,i))return;hg.set(i),t.uniformMatrix3fv(this.addr,!1,hg),en(n,i)}}function ES(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),en(n,e)}else{if(Qt(n,i))return;cg.set(i),t.uniformMatrix4fv(this.addr,!1,cg),en(n,i)}}function AS(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function TS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),en(n,e)}}function RS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),en(n,e)}}function CS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),en(n,e)}}function PS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function IS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),en(n,e)}}function LS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),en(n,e)}}function DS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),en(n,e)}}function Oh(t){return t.version===0&&(t.compareFunction=af,t.needsUpdate=!0),t}function NS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Oh(Cg):r=Rg,n.setTexture2D(e||r,s)}function US(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Lg,s)}function FS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Oh(Pg):r=Dg,n.setTextureCube(e||r,s)}function OS(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Ig,s)}function kS(t){switch(t){case 5126:return vS;case 35664:return yS;case 35665:return bS;case 35666:return SS;case 35674:return MS;case 35675:return wS;case 35676:return ES;case 5124:case 35670:return AS;case 35667:case 35671:return TS;case 35668:case 35672:return RS;case 35669:case 35673:return CS;case 5125:return PS;case 36294:return IS;case 36295:return LS;case 36296:return DS;case 35678:case 36198:case 36298:case 36306:case 35682:return NS;case 35679:case 36299:case 36307:return US;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return OS}}function BS(t,e){t.uniform1fv(this.addr,e)}function zS(t,e){let n=za(e,this.size,2);t.uniform2fv(this.addr,n)}function GS(t,e){let n=za(e,this.size,3);t.uniform3fv(this.addr,n)}function VS(t,e){let n=za(e,this.size,4);t.uniform4fv(this.addr,n)}function HS(t,e){let n=za(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function WS(t,e){let n=za(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function XS(t,e){let n=za(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function qS(t,e){t.uniform1iv(this.addr,e)}function $S(t,e){t.uniform2iv(this.addr,e)}function YS(t,e){t.uniform3iv(this.addr,e)}function jS(t,e){t.uniform4iv(this.addr,e)}function KS(t,e){t.uniform1uiv(this.addr,e)}function ZS(t,e){t.uniform2uiv(this.addr,e)}function JS(t,e){t.uniform3uiv(this.addr,e)}function QS(t,e){t.uniform4uiv(this.addr,e)}function eM(t,e,n){let i=this.cache,s=e.length,r=Fh(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),en(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=Oh(Cg):a=Rg;for(let l=0;l!==s;++l)n.setTexture2D(e[l]||a,r[l])}function tM(t,e,n){let i=this.cache,s=e.length,r=Fh(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Lg,r[a])}function nM(t,e,n){let i=this.cache,s=e.length,r=Fh(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),en(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Oh(Pg):a=Dg;for(let l=0;l!==s;++l)n.setTextureCube(e[l]||a,r[l])}function iM(t,e,n){let i=this.cache,s=e.length,r=Fh(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Ig,r[a])}function sM(t){switch(t){case 5126:return BS;case 35664:return zS;case 35665:return GS;case 35666:return VS;case 35674:return HS;case 35675:return WS;case 35676:return XS;case 5124:case 35670:return qS;case 35667:case 35671:return $S;case 35668:case 35672:return YS;case 35669:case 35673:return jS;case 5125:return KS;case 36294:return ZS;case 36295:return JS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}var bf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=kS(n.type)}},Sf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=sM(n.type)}},Mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,n[l.id],i)}}},xf=/(\w+)(\])?(\[|\.)?/g;function dg(t,e){t.seq.push(e),t.map[e.id]=e}function rM(t,e,n){let i=t.name,s=i.length;for(xf.lastIndex=0;;){let r=xf.exec(i),a=xf.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){dg(n,c===void 0?new bf(l,t,e):new Sf(l,t,e));break}else{let d=n.map[l];d===void 0&&(d=new Mf(l),dg(n,d)),n=d}}}var Oa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(n,a),o=e.getUniformLocation(n,l.name);rM(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let l=n[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function fg(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var aM=37297,oM=0;function lM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}var pg=new Xe;function cM(t){st._getMatrix(pg,st.workingColorSpace,t);let e=`mat3( ${pg.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(t)){case Io:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function mg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+lM(t.getShaderSource(e),l)}else return r}function hM(t,e){let n=cM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uM={[Gd]:"Linear",[Vd]:"Reinhard",[Hd]:"Cineon",[Wd]:"ACESFilmic",[qd]:"AgX",[$d]:"Neutral",[Xd]:"Custom"};function dM(t,e){let n=uM[e];return n===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lh=new z;function fM(){st.getLuminanceCoefficients(Lh);let t=Lh.x.toFixed(4),e=Lh.y.toFixed(4),n=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function mM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function gM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,l=1;r.type===t.FLOAT_MAT2&&(l=2),r.type===t.FLOAT_MAT3&&(l=3),r.type===t.FLOAT_MAT4&&(l=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:l}}return n}function rl(t){return t!==""}function gg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _g(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _M=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(t){return t.replace(_M,xM)}function xM(t,e){let n=Qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wf(n)}var vM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xg(t){return t.replace(vM,yM)}function yM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var bM={[$o]:"SHADOWMAP_TYPE_PCF",[Na]:"SHADOWMAP_TYPE_VSM"};function SM(t){return bM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MM={[Qs]:"ENVMAP_MODE_REFRACTION"};function wM(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":MM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var EM={[zd]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[B0]:"ENVMAP_BLENDING_ADD"};function AM(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":EM[t.combine]||"ENVMAP_BLENDING_NONE"}function TM(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,l=n.fragmentShader,o=SM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wM(n),d=AM(n),u=pM(n),f=mM(r),p=s.createProgram(),x,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(rl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(rl).join(`
`),m.length>0&&(m+=`
`)):(x=[vg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),m=[vg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Yi?"#define TONE_MAPPING":"",n.toneMapping!==Yi?Qe.tonemapping_pars_fragment:"",n.toneMapping!==Yi?dM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,hM("linearToOutputTexel",n.outputColorSpace),fM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rl).join(`
`)),a=wf(a),a=gg(a,n),a=_g(a,n),l=wf(l),l=gg(l,n),l=_g(l,n),a=xg(a),l=xg(l),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,T=g+m+l,w=fg(s,s.VERTEX_SHADER,y),R=fg(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,R),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(R)||"",E=I.trim(),N=O.trim(),B=D.trim(),F=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,w,R);else{let G=mg(s,w,"vertex"),$=mg(s,R,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+E+`
`+G+`
`+$)}else E!==""?Be("WebGLProgram: Program Info Log:",E):(N===""||B==="")&&(q=!1);q&&(A.diagnostics={runnable:F,programLog:E,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(w),s.deleteShader(R),_=new Oa(s,p),S=gM(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,aM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var RM=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Af(e),n.set(e,i)),i}},Af=class{constructor(e){this.id=RM++,this.code=e,this.usedTimes=0}};function CM(t){return t===er||t===tl||t===nl}function PM(t,e,n,i,s,r){let a=new Uo,l=new Ef,o=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,S,L,A,I,O){let D=A.fog,E=I.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||N,B),q=u[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let $=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,Y=$!==void 0?$.length:0,ee=0;E.morphAttributes.position!==void 0&&(ee=1),E.morphAttributes.normal!==void 0&&(ee=2),E.morphAttributes.color!==void 0&&(ee=3);let _e,X,te,ae;if(q){let ve=Zi[q];_e=ve.vertexShader,X=ve.fragmentShader}else{_e=_.vertexShader,X=_.fragmentShader;let ve=l.getVertexShaderStage(_),Je=l.getFragmentShaderStage(_);l.update(_,ve,Je),te=ve.id,ae=Je.id}let Se=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,at=I.isBatchedMesh===!0,Ie=!!_.map,et=!!_.matcap,ut=!!F,je=ut&&F.isPMREMTexture===!0,ot=!!_.aoMap,bt=!!_.lightMap,Nn=!!_.bumpMap&&_.wireframe===!1,Ct=!!_.normalMap,xi=!!_.displacementMap,hn=!!_.emissiveMap,Wn=!!_.metalnessMap,ii=!!_.roughnessMap,si=_.anisotropy>0,k=_.clearcoat>0,ri=_.diffuseRoughness>0,Pt=_.dispersion>0,It=_.retroreflectivity>0,de=_.iridescence>0,Zt=_.sheen>0,ze=_.transmission>0,qe=si&&!!_.anisotropyMap,C=k&&!!_.clearcoatMap,v=k&&!!_.clearcoatNormalMap,V=k&&!!_.clearcoatRoughnessMap,ne=ri&&!!_.diffuseRoughnessMap,Q=de&&!!_.iridescenceMap,he=de&&!!_.iridescenceThicknessMap,fe=Zt&&!!_.sheenColorMap,Z=Zt&&!!_.sheenRoughnessMap,J=!!_.specularMap,ue=!!_.specularColorMap,we=!!_.specularIntensityMap,P=ze&&!!_.transmissionMap,K=ze&&!!_.thicknessMap,ie=!!_.gradientMap,oe=!!_.alphaMap,ge=_.alphaTest>0,xe=!!_.alphaHash,Ge=!!_.extensions,se=Yi;_.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(se=t.toneMapping);let Ke=je?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Pe={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:X,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:at,batchingColor:at&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,outputColorSpace:Se===null?t.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:et,envMap:ut,envMapMode:ut&&F.mapping,envMapPMREM:je,envMapMaxLod:je?Ke.length-1:null,envMapSize:je?Ke[0].width:null,aoMap:ot,lightMap:bt,bumpMap:Nn,normalMap:Ct,displacementMap:xi,emissiveMap:hn,normalMapObjectSpace:Ct&&_.normalMapType===V0,normalMapTangentSpace:Ct&&_.normalMapType===nf,packedNormalMap:Ct&&_.normalMapType===nf&&CM(_.normalMap.format),metalnessMap:Wn,roughnessMap:ii,anisotropy:si,anisotropyMap:qe,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:ri,diffuseRoughnessMap:ne,dispersion:Pt,retroreflection:It,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:Zt,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ue,specularIntensityMap:we,transmission:ze,transmissionMap:P,thicknessMap:K,gradientMap:ie,opaque:_.transparent===!1&&_.blending===Ua&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ge,alphaHash:xe,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:ot&&f(_.aoMap.channel),lightMapUv:bt&&f(_.lightMap.channel),bumpMapUv:Nn&&f(_.bumpMap.channel),normalMapUv:Ct&&f(_.normalMap.channel),displacementMapUv:xi&&f(_.displacementMap.channel),emissiveMapUv:hn&&f(_.emissiveMap.channel),metalnessMapUv:Wn&&f(_.metalnessMap.channel),roughnessMapUv:ii&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:ue&&f(_.specularColorMap.channel),specularIntensityMapUv:we&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:oe&&f(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ct||si),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!E.attributes.uv&&(Ie||oe),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&Ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:se,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:hn&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vn,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ge&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&_.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=o.has(1),Pe.vertexUv2s=o.has(2),Pe.vertexUv3s=o.has(3),o.clear(),Pe}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let S=u[_.type],L;if(S){let A=Zi[S];L=eg.clone(A.uniforms)}else L=_.uniforms;return L}function T(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new TM(t,S,_,s),c.push(L),h.set(S,L)),L}function w(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){l.remove(_)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:M}}function IM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let l=t.get(a);return l===void 0&&(l={},t.set(a,l)),l}function i(a){t.delete(a)}function s(a,l,o){t.get(a)[l]=o}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function LM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function yg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function bg(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,p,x,m,g){let y=t[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},t[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function o(u,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let T=l(u,f,p,x,m,g);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):n.push(T)}function c(u,f,p,x,m,g){let y=l(u,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):n.unshift(y)}function h(u,f){n.length>1&&n.sort(u||LM),i.length>1&&i.sort(f||yg),s.length>1&&s.sort(f||yg)}function d(){for(let u=e,f=t.length;u<f;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function DM(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new bg,t.set(i,[a])):s>=r.length?(a=new bg,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function NM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new ct};break;case"SpotLight":n={position:new z,direction:new z,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function UM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var FM=0;function OM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function kM(t){let e=new NM,n=UM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new wt,a=new wt;function l(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,y=0,T=0,w=0,R=0,M=0,_=0,S=0,L=0;c.sort(OM);for(let I=0,O=c.length;I<O;I++){let D=c[I],E=D.color,N=D.intensity,B=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===er?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=E.r*N,d+=E.g*N,u+=E.b*N;else if(D.isSunLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,$=n.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=F;let Y=G.getViewportCount();for(let ee=0;ee<Y;ee++)i.sunShadowMatrix[x+ee]=G.getMatrix(ee),i.sunShadowCascade[x+ee]=G._cascadeData[ee];x+=Y,p++}i.sun[f]=q,f++}else if(D.isDirectionalLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,$=n.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=D.shadow.matrix,R++}i.directional[m]=q,m++}else if(D.isSpotLight){let q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(E).multiplyScalar(N),q.distance=B,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[y]=q;let G=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,G.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[y]=G.matrix,D.castShadow){let $=n.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=F,_++}y++}else if(D.isRectAreaLight){let q=e.get(D);q.color.copy(E).multiplyScalar(N),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=q,T++}else if(D.isPointLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let G=D.shadow,$=n.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=q,g++}else if(D.isHemisphereLight){let q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(N),q.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[w]=q,w++}}T>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==w||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=w,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=S,i.version=FM++)}function o(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let w=c[y];if(w.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(w.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:i}}function Sg(t){let e=new kM(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function l(d){i.push(d)}function o(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function BM(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Sg(t),e.set(s,[l])):r>=a.length?(l=new Sg(t),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
}`,VM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],HM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Mg=new wt,sl=new z,vf=new z;function WM(t,e,n){let i=new wr,s=new We,r=new We,a=new Et,l=new Nc,o=new Uc,c={},h=n.maxTextureSize,d={[$i]:Tn,[Tn]:$i,[vn]:vn},u=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:zM,fragmentShader:GM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Kn;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new on(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let g=this.type;this.render=function(M,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===v0&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$o);let L=t.getRenderTarget(),A=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Er),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=M.length;E<N;E++){let B=M[E],F=B.shadow;if(F===void 0){Be("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();s.multiply(q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,F.mapSize.y=r.y));let G=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Na){if(B.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new jn(s.x,s.y,{format:er,type:Ti,minFilter:un,magFilter:un,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new xs(s.x,s.y,ci),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Xi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt}else B.isPointLight?(F.map=new al(s.x),F.map.depthTexture=new Go(s.x,Ai)):(F.map=new jn(s.x,s.y),F.map.depthTexture=new xs(s.x,s.y,Ai)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Xi,this.type===$o?(F.map.depthTexture.compareFunction=G?rf:sf,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,S);let Y=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let ee=0;ee<$;ee++){let _e=F.getCamera(ee);if(B.isPointLight){let X=F.camera,te=F.matrix,ae=B.distance||X.far;ae!==X.far&&(X.far=ae,X.updateProjectionMatrix()),sl.setFromMatrixPosition(B.matrixWorld),X.position.copy(sl),vf.copy(X.position),vf.add(VM[ee]),X.up.copy(HM[ee]),X.lookAt(vf),X.updateMatrixWorld(),te.makeTranslation(-sl.x,-sl.y,-sl.z),Mg.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Mg,X.coordinateSystem,X.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,ee),t.clear();else{ee===0&&(t.setRenderTarget(F.map),t.clear());let X=F.getViewport(ee);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(a)}i=F.getFrustum(ee),w(_,S,_e,B,Y,this.type)}F.isPointLightShadow!==!0&&this.type===Na&&y(F,S),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(L,A,I)};function y(M,_){let S=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new jn(s.x,s.y,{format:er,type:Ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(_,null,S,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(_,null,S,f,x,null)}function T(M,_,S,L){let A=null,I=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?o:l,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=A.uuid,D=_.uuid,E=c[O];E===void 0&&(E={},c[O]=E);let N=E[D];N===void 0&&(N=A.clone(),E[D]=N,_.addEventListener("dispose",R)),A=N}if(A.visible=_.visible,A.wireframe=_.wireframe,L===Na?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=t.properties.get(A);O.light=S}return A}function w(M,_,S,L,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Na)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let E=e.update(M),N=M.material;if(Array.isArray(N)){let B=E.groups;for(let F=0,q=B.length;F<q;F++){let G=B[F],$=N[G.materialIndex];if($&&$.visible){let Y=T(M,$,L,I);M.onBeforeShadow(t,M,_,S,E,Y,G),t.renderBufferDirect(S,null,E,Y,M,G),M.onAfterShadow(t,M,_,S,E,Y,G)}}}else if(N.visible){let B=T(M,N,L,I);M.onBeforeShadow(t,M,_,S,E,B,null),t.renderBufferDirect(S,null,E,B,M,null),M.onAfterShadow(t,M,_,S,E,B,null)}}let D=M.children;for(let E=0,N=D.length;E<N;E++)w(D[E],_,S,L,A,I)}function R(M){M.target.removeEventListener("dispose",R);for(let S in c){let L=c[S],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function XM(t,e){function n(){let P=!1,K=new Et,ie=null,oe=new Et(0,0,0,0);return{setMask:function(ge){ie!==ge&&!P&&(t.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){P=ge},setClear:function(ge,xe,Ge,se,Ke){Ke===!0&&(ge*=se,xe*=se,Ge*=se),K.set(ge,xe,Ge,se),oe.equals(K)===!1&&(t.clearColor(ge,xe,Ge,se),oe.copy(K))},reset:function(){P=!1,ie=null,oe.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,ie=null,oe=null,ge=null;return{setReversed:function(xe){if(K!==xe){let Ge=e.get("EXT_clip_control");xe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),K=xe;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(xe){xe?ce(t.DEPTH_TEST):Ue(t.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!P&&(t.depthMask(xe),ie=xe)},setFunc:function(xe){if(K&&(xe=J0[xe]),oe!==xe){switch(xe){case _c:t.depthFunc(t.NEVER);break;case xc:t.depthFunc(t.ALWAYS);break;case vc:t.depthFunc(t.LESS);break;case va:t.depthFunc(t.LEQUAL);break;case yc:t.depthFunc(t.EQUAL);break;case bc:t.depthFunc(t.GEQUAL);break;case Sc:t.depthFunc(t.GREATER);break;case Mc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=xe}},setLocked:function(xe){P=xe},setClear:function(xe){ge!==xe&&(ge=xe,K&&(xe=1-xe),t.clearDepth(xe))},reset:function(){P=!1,ie=null,oe=null,ge=null,K=!1}}}function s(){let P=!1,K=null,ie=null,oe=null,ge=null,xe=null,Ge=null,se=null,Ke=null;return{setTest:function(Pe){P||(Pe?ce(t.STENCIL_TEST):Ue(t.STENCIL_TEST))},setMask:function(Pe){K!==Pe&&!P&&(t.stencilMask(Pe),K=Pe)},setFunc:function(Pe,ve,Je){(ie!==Pe||oe!==ve||ge!==Je)&&(t.stencilFunc(Pe,ve,Je),ie=Pe,oe=ve,ge=Je)},setOp:function(Pe,ve,Je){(xe!==Pe||Ge!==ve||se!==Je)&&(t.stencilOp(Pe,ve,Je),xe=Pe,Ge=ve,se=Je)},setLocked:function(Pe){P=Pe},setClear:function(Pe){Ke!==Pe&&(t.clearStencil(Pe),Ke=Pe)},reset:function(){P=!1,K=null,ie=null,oe=null,ge=null,xe=null,Ge=null,se=null,Ke=null}}}let r=new n,a=new i,l=new s,o={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,w=null,R=null,M=null,_=null,S=new ct(0,0,0),L=0,A=!1,I=null,O=null,D=null,E=null,N=null,B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=q>=2);let $=null,Y={},ee=t.getParameter(t.SCISSOR_BOX),_e=t.getParameter(t.VIEWPORT),X=new Et().fromArray(ee),te=new Et().fromArray(_e);function ae(P,K,ie,oe){let ge=new Uint8Array(4),xe=t.createTexture();t.bindTexture(P,xe),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ge=0;Ge<ie;Ge++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(K,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(K+Ge,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return xe}let Se={};Se[t.TEXTURE_2D]=ae(t.TEXTURE_2D,t.TEXTURE_2D,1),Se[t.TEXTURE_CUBE_MAP]=ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[t.TEXTURE_2D_ARRAY]=ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Se[t.TEXTURE_3D]=ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ce(t.DEPTH_TEST),a.setFunc(va),Ct(!1),xi(Nd),ce(t.CULL_FACE),bt(Er);function ce(P){h[P]!==!0&&(t.enable(P),h[P]=!0)}function Ue(P){h[P]!==!1&&(t.disable(P),h[P]=!1)}function at(P,K){return P===t.FRAMEBUFFER?u[t.DRAW_FRAMEBUFFER]===K&&u[t.READ_FRAMEBUFFER]===K?!1:(t.bindFramebuffer(t.FRAMEBUFFER,K),u[t.DRAW_FRAMEBUFFER]=K,u[t.READ_FRAMEBUFFER]=K,!0):u[P]===K?!1:(t.bindFramebuffer(P,K),u[P]=K,!0)}function Ie(P){return P===t.FRAMEBUFFER&&(P=t.DRAW_FRAMEBUFFER),u[P]||null}function et(P,K){let ie=p,oe=!1;if(P){ie=f.get(K),ie===void 0&&(ie=[],f.set(K,ie));let ge=P.textures;if(ie.length!==ge.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let xe=0,Ge=ge.length;xe<Ge;xe++)ie[xe]=t.COLOR_ATTACHMENT0+xe;ie.length=ge.length,oe=!0}}else ie[0]!==t.BACK&&(ie[0]=t.BACK,oe=!0);oe&&t.drawBuffers(ie)}function ut(P){return x!==P?(t.useProgram(P),x=P,!0):!1}let je={[Ar]:t.FUNC_ADD,[b0]:t.FUNC_SUBTRACT,[S0]:t.FUNC_REVERSE_SUBTRACT};je[M0]=t.MIN,je[w0]=t.MAX;let ot={[E0]:t.ZERO,[A0]:t.ONE,[T0]:t.SRC_COLOR,[kd]:t.SRC_ALPHA,[D0]:t.SRC_ALPHA_SATURATE,[I0]:t.DST_COLOR,[C0]:t.DST_ALPHA,[R0]:t.ONE_MINUS_SRC_COLOR,[Bd]:t.ONE_MINUS_SRC_ALPHA,[L0]:t.ONE_MINUS_DST_COLOR,[P0]:t.ONE_MINUS_DST_ALPHA,[N0]:t.CONSTANT_COLOR,[U0]:t.ONE_MINUS_CONSTANT_COLOR,[F0]:t.CONSTANT_ALPHA,[O0]:t.ONE_MINUS_CONSTANT_ALPHA};function bt(P,K,ie,oe,ge,xe,Ge,se,Ke,Pe){if(P===Er){m===!0&&(Ue(t.BLEND),m=!1);return}if(m===!1&&(ce(t.BLEND),m=!0),P!==y0){if(P!==g||Pe!==A){if((y!==Ar||R!==Ar)&&(t.blendEquation(t.FUNC_ADD),y=Ar,R=Ar),Pe)switch(P){case Ua:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ud:t.blendFunc(t.ONE,t.ONE);break;case Fd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Od:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ve("WebGLState: Invalid blending: ",P);break}else switch(P){case Ua:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ud:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Fd:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Od:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",P);break}T=null,w=null,M=null,_=null,S.set(0,0,0),L=0,g=P,A=Pe}return}ge=ge||K,xe=xe||ie,Ge=Ge||oe,(K!==y||ge!==R)&&(t.blendEquationSeparate(je[K],je[ge]),y=K,R=ge),(ie!==T||oe!==w||xe!==M||Ge!==_)&&(t.blendFuncSeparate(ot[ie],ot[oe],ot[xe],ot[Ge]),T=ie,w=oe,M=xe,_=Ge),(se.equals(S)===!1||Ke!==L)&&(t.blendColor(se.r,se.g,se.b,Ke),S.copy(se),L=Ke),g=P,A=!1}function Nn(P,K){P.side===vn?Ue(t.CULL_FACE):ce(t.CULL_FACE);let ie=P.side===Tn;K&&(ie=!ie),Ct(ie),P.blending===Ua&&P.transparent===!1?bt(Er):bt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;l.setTest(oe),oe&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Wn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):Ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(P){I!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),I=P)}function xi(P){P!==_0?(ce(t.CULL_FACE),P!==O&&(P===Nd?t.cullFace(t.BACK):P===x0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ue(t.CULL_FACE),O=P}function hn(P){P!==D&&(F&&t.lineWidth(P),D=P)}function Wn(P,K,ie){P?(ce(t.POLYGON_OFFSET_FILL),(E!==K||N!==ie)&&(E=K,N=ie,a.getReversed()&&(K=-K,ie=-ie),t.polygonOffset(K,ie))):Ue(t.POLYGON_OFFSET_FILL)}function ii(P){P?ce(t.SCISSOR_TEST):Ue(t.SCISSOR_TEST)}function si(P){P===void 0&&(P=t.TEXTURE0+B-1),$!==P&&(t.activeTexture(P),$=P)}function k(P,K,ie){ie===void 0&&($===null?ie=t.TEXTURE0+B-1:ie=$);let oe=Y[ie];oe===void 0&&(oe={type:void 0,texture:void 0},Y[ie]=oe),(oe.type!==P||oe.texture!==K)&&($!==ie&&(t.activeTexture(ie),$=ie),t.bindTexture(P,K||Se[P]),oe.type=P,oe.texture=K)}function ri(){let P=Y[$];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Pt(){try{t.compressedTexImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function It(){try{t.compressedTexImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function de(){try{t.texSubImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Zt(){try{t.texSubImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function ze(){try{t.compressedTexSubImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function qe(){try{t.compressedTexSubImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function C(){try{t.texStorage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function v(){try{t.texStorage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function V(){try{t.texImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function ne(){try{t.texImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Q(P){return d[P]!==void 0?d[P]:t.getParameter(P)}function he(P,K){d[P]!==K&&(t.pixelStorei(P,K),d[P]=K)}function fe(P){X.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function Z(P){te.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),te.copy(P))}function J(P,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let oe=ie.get(P);oe===void 0&&(oe=t.getUniformBlockIndex(K,P.name),t.uniformBlockBinding(K,oe,oe),ie.set(P,oe))}function ue(P,K,ie){let ge=c.get(K).get(P);o[ge]!==ie&&(t.bindBufferBase(t.UNIFORM_BUFFER,ge,ie),o[ge]=ie)}function we(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,Y={},u={},o={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,w=null,R=null,M=null,_=null,S=new ct(0,0,0),L=0,A=!1,I=null,O=null,D=null,E=null,N=null,X.set(0,0,t.canvas.width,t.canvas.height),te.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ce,disable:Ue,bindFramebuffer:at,getBoundFramebuffer:Ie,drawBuffers:et,useProgram:ut,setBlending:bt,setMaterial:Nn,setFlipSided:Ct,setCullFace:xi,setLineWidth:hn,setPolygonOffset:Wn,setScissorTest:ii,activeTexture:si,bindTexture:k,unbindTexture:ri,compressedTexImage2D:Pt,compressedTexImage3D:It,texImage2D:V,texImage3D:ne,pixelStorei:he,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:v,texSubImage2D:de,texSubImage3D:Zt,compressedTexSubImage2D:ze,compressedTexSubImage3D:qe,scissor:fe,viewport:Z,reset:we}}function qM(t,e,n,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return m?new OffscreenCanvas(C,v):ya("canvas")}function y(C,v,V){let ne=1,Q=qe(C);if((Q.width>V||Q.height>V)&&(ne=V/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(ne*Q.width),fe=Math.floor(ne*Q.height);u===void 0&&(u=g(he,fe));let Z=v?g(he,fe):u;return Z.width=he,Z.height=fe,Z.getContext("2d").drawImage(C,0,0,he,fe),Be("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+fe+")."),Z}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function T(C){return C.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){t.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(C,v,V,ne,Q,he=!1){if(C!==null){if(t[C]!==void 0)return t[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===t.RED&&(V===t.FLOAT&&(Z=t.R32F),V===t.HALF_FLOAT&&(Z=t.R16F),V===t.UNSIGNED_BYTE&&(Z=t.R8),V===t.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),V===t.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),v===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.R8UI),V===t.UNSIGNED_SHORT&&(Z=t.R16UI),V===t.UNSIGNED_INT&&(Z=t.R32UI),V===t.BYTE&&(Z=t.R8I),V===t.SHORT&&(Z=t.R16I),V===t.INT&&(Z=t.R32I)),v===t.RG&&(V===t.FLOAT&&(Z=t.RG32F),V===t.HALF_FLOAT&&(Z=t.RG16F),V===t.UNSIGNED_BYTE&&(Z=t.RG8),V===t.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),V===t.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.RG8UI),V===t.UNSIGNED_SHORT&&(Z=t.RG16UI),V===t.UNSIGNED_INT&&(Z=t.RG32UI),V===t.BYTE&&(Z=t.RG8I),V===t.SHORT&&(Z=t.RG16I),V===t.INT&&(Z=t.RG32I)),v===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),V===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),V===t.UNSIGNED_INT&&(Z=t.RGB32UI),V===t.BYTE&&(Z=t.RGB8I),V===t.SHORT&&(Z=t.RGB16I),V===t.INT&&(Z=t.RGB32I)),v===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),V===t.UNSIGNED_INT&&(Z=t.RGBA32UI),V===t.BYTE&&(Z=t.RGBA8I),V===t.SHORT&&(Z=t.RGBA16I),V===t.INT&&(Z=t.RGBA32I)),v===t.RGB&&(V===t.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),V===t.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),V===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),V===t.UNSIGNED_INT_10F_11F_11F_REV&&(Z=t.R11F_G11F_B10F)),v===t.RGBA){let J=he?Io:st.getTransfer(Q);V===t.FLOAT&&(Z=t.RGBA32F),V===t.HALF_FLOAT&&(Z=t.RGBA16F),V===t.UNSIGNED_BYTE&&(Z=J===_t?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),V===t.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),V===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,v){let V;return C?v===null||v===Ai||v===Rr?V=t.DEPTH24_STENCIL8:v===ci?V=t.DEPTH32F_STENCIL8:v===Fa&&(V=t.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===Rr?V=t.DEPTH_COMPONENT24:v===ci?V=t.DEPTH_COMPONENT32F:v===Fa&&(V=t.DEPTH_COMPONENT16),V}function S(C,v){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function L(C){let v=new WeakRef(C);i.get(C).__ref=v,p.add(v),x.register(C,v,v)}function A(C){let v=i.get(C).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function I(C){D(C.target)}function O(C){E(C.target)}function D(C){C.removeEventListener("dispose",I),A(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function E(C){C.removeEventListener("dispose",O),A(C),q(C)}function N(){for(let C of p){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?E(v):D(v))}p.clear(),d.clear()}function B(C){let v=i.get(C);if(v.__webglInit===void 0)return;let V=C.source,ne=f.get(V);if(ne){let Q=ne[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(C),Object.keys(ne).length===0&&f.delete(V)}i.remove(C)}function F(C){let v=i.get(C);t.deleteTexture(v.__webglTexture);let V=C.source,ne=f.get(V);delete ne[v.__cacheKey],a.memory.textures--}function q(C){let v=i.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let he=0;he<v.__webglFramebuffer[Q].length;he++)t.deleteFramebuffer(v.__webglFramebuffer[Q][he]);else t.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)t.deleteFramebuffer(v.__webglFramebuffer[Q]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ne=C.textures;for(let Q=0,he=ne.length;Q<he;Q++){let fe=i.get(ne[Q]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(C)}let G=0;function $(){G=0}function Y(){return G}function ee(C){G=C}function _e(){let C=G;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function X(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function te(C,v){let V=i.get(C);if(C.isVideoTexture&&Zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ne=C.image;if(ne===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(V,C,v);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+v)}function ae(C,v){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){bt(V,C,v);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+v)}function Se(C,v){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){bt(V,C,v);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+v)}function ce(C,v){let V=i.get(C);if(C.version>0&&V.__version!==C.version){Nn(V,C,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+v)}let Ue={[wc]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[Ec]:t.MIRRORED_REPEAT},at={[Nt]:t.NEAREST,[$c]:t.NEAREST_MIPMAP_NEAREST,[jd]:t.NEAREST_MIPMAP_LINEAR,[un]:t.LINEAR,[z0]:t.LINEAR_MIPMAP_NEAREST,[Tr]:t.LINEAR_MIPMAP_LINEAR},Ie={[W0]:t.NEVER,[af]:t.ALWAYS,[X0]:t.LESS,[sf]:t.LEQUAL,[q0]:t.EQUAL,[rf]:t.GEQUAL,[$0]:t.GREATER,[Y0]:t.NOTEQUAL};function et(C,v){let V=v.magFilter,ne=v.minFilter;if(v.type===ci&&v.format!==Xi&&v.format!==ji&&e.has("OES_texture_float_linear")===!1&&((V!==Nt||ne!==Nt&&ne!==$c)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Nt,ne=ne!==Nt&&ne!==un&&v.mipmaps.length>0?$c:Nt),t.texParameteri(C,t.TEXTURE_WRAP_S,Ue[v.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ue[v.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Ue[v.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,at[V]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,at[ne]),v.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==jd&&v.minFilter!==Tr||v.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ut(C,v){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",I),L(v));let ne=v.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let he=X(v);if(he!==C.__cacheKey){Q[he]===void 0&&(Q[he]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[he].usedTimes++;let fe=Q[C.__cacheKey];fe!==void 0&&(Q[C.__cacheKey].usedTimes--,fe.usedTimes===0&&F(v)),C.__cacheKey=he,C.__webglTexture=Q[he].texture}return V}function je(C,v,V){return Math.floor(Math.floor(C/V)/v)}function ot(C,v,V,ne){let he=C.updateRanges;if(he.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,V,ne,v.data);else{he.sort((we,P)=>we.start-P.start);let fe=0;for(let we=1;we<he.length;we++){let P=he[fe],K=he[we],ie=P.start+P.count,oe=je(K.start,v.width,4),ge=je(P.start,v.width,4);K.start<=ie+1&&oe===ge&&je(K.start+K.count-1,v.width,4)===oe?P.count=Math.max(P.count,K.start+K.count-P.start):(++fe,he[fe]=K)}he.length=fe+1;let Z=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let we=0,P=he.length;we<P;we++){let K=he[we],ie=Math.floor(K.start/4),oe=Math.ceil(K.count/4),ge=ie%v.width,xe=Math.floor(ie/v.width),Ge=oe,se=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe),n.texSubImage2D(t.TEXTURE_2D,0,ge,xe,Ge,se,V,ne,v.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function bt(C,v,V){let ne=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=t.TEXTURE_3D);let Q=ut(C,v),he=v.source;n.bindTexture(ne,C.__webglTexture,t.TEXTURE0+V);let fe=i.get(he);if(he.version!==fe.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=st.getPrimaries(st.workingColorSpace),Ke=v.colorSpace===bs?null:st.getPrimaries(v.colorSpace),Pe=v.colorSpace===bs||se===Ke?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=ze(v,J);let ue=r.convert(v.format,v.colorSpace),we=r.convert(v.type),P=M(v.internalFormat,ue,we,v.normalized,v.colorSpace,v.isVideoTexture);et(ne,v);let K,ie=v.mipmaps,oe=v.isVideoTexture!==!0,ge=fe.__version===void 0||Q===!0,xe=he.dataReady,Ge=S(v,J);if(v.isDepthTexture)P=_(v.format===ji,v.type),ge&&(oe?n.texStorage2D(t.TEXTURE_2D,1,P,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,P,J.width,J.height,0,ue,we,null));else if(v.isDataTexture)if(ie.length>0){oe&&ge&&n.texStorage2D(t.TEXTURE_2D,Ge,P,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)K=ie[se],oe?xe&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,K.width,K.height,ue,we,K.data):n.texImage2D(t.TEXTURE_2D,se,P,K.width,K.height,0,ue,we,K.data);v.generateMipmaps=!1}else oe?(ge&&n.texStorage2D(t.TEXTURE_2D,Ge,P,J.width,J.height),xe&&ot(v,J,ue,we)):n.texImage2D(t.TEXTURE_2D,0,P,J.width,J.height,0,ue,we,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ge,P,ie[0].width,ie[0].height,J.depth);for(let se=0,Ke=ie.length;se<Ke;se++)if(K=ie[se],v.format!==Ri)if(ue!==null)if(oe){if(xe)if(v.layerUpdates.size>0){let Pe=_f(K.width,K.height,v.format,v.type);for(let ve of v.layerUpdates){let Je=K.data.subarray(ve*Pe/K.data.BYTES_PER_ELEMENT,(ve+1)*Pe/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,ve,K.width,K.height,1,ue,Je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,J.depth,ue,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,P,K.width,K.height,J.depth,0,K.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?xe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,J.depth,ue,we,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,P,K.width,K.height,J.depth,0,ue,we,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{oe&&ge&&n.texStorage2D(t.TEXTURE_2D,Ge,P,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)K=ie[se],v.format!==Ri?ue!==null?oe?xe&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,K.width,K.height,ue,K.data):n.compressedTexImage2D(t.TEXTURE_2D,se,P,K.width,K.height,0,K.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?xe&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,K.width,K.height,ue,we,K.data):n.texImage2D(t.TEXTURE_2D,se,P,K.width,K.height,0,ue,we,K.data)}else if(v.isDataArrayTexture)if(oe){if(ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ge,P,J.width,J.height,J.depth),xe)if(v.layerUpdates.size>0){let se=_f(J.width,J.height,v.format,v.type);for(let Ke of v.layerUpdates){let Pe=J.data.subarray(Ke*se/J.data.BYTES_PER_ELEMENT,(Ke+1)*se/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ke,J.width,J.height,1,ue,we,Pe)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,we,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ue,we,J.data);else if(v.isData3DTexture)oe?(ge&&n.texStorage3D(t.TEXTURE_3D,Ge,P,J.width,J.height,J.depth),xe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,we,J.data)):n.texImage3D(t.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ue,we,J.data);else if(v.isFramebufferTexture){if(ge)if(oe)n.texStorage2D(t.TEXTURE_2D,Ge,P,J.width,J.height);else{let se=J.width,Ke=J.height;for(let Pe=0;Pe<Ge;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,P,se,Ke,0,ue,we,null),se>>=1,Ke>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let se=t.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==se){se.appendChild(J),d.add(v),se.onpaint=Je=>{let Xt=Je.changedElements;for(let vi of d)Xt.includes(vi.image)&&(vi.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize(J)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;se.requestPaint();return}let Pe=Math.ceil(Ke.width),ve=Math.ceil(Ke.height);if(Pe===0||ve===0)return;(ge||C.__width!==Pe||C.__height!==ve)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Pe,ve,0,t.RGBA,t.UNSIGNED_BYTE,null),C.__width=Pe,C.__height=ve),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,J,{width:Pe,height:ve}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&ge){let se=qe(ie[0]);n.texStorage2D(t.TEXTURE_2D,Ge,P,se.width,se.height)}for(let se=0,Ke=ie.length;se<Ke;se++)K=ie[se],oe?xe&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,ue,we,K):n.texImage2D(t.TEXTURE_2D,se,P,ue,we,K);v.generateMipmaps=!1}else if(oe){if(ge){let se=qe(J);n.texStorage2D(t.TEXTURE_2D,Ge,P,se.width,se.height)}xe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,we,J)}else n.texImage2D(t.TEXTURE_2D,0,P,ue,we,J);T(v)&&v.mipmapsAutoUpdate===!0&&w(ne),fe.__version=he.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Nn(C,v,V){if(v.image.length!==6)return;let ne=ut(C,v),Q=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+V);let he=i.get(Q);if(Q.version!==he.__version||ne===!0){n.activeTexture(t.TEXTURE0+V);let fe=st.getPrimaries(st.workingColorSpace),Z=v.colorSpace===bs?null:st.getPrimaries(v.colorSpace),J=v.colorSpace===bs||fe===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,we=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ve=0;ve<6;ve++)!ue&&!we?P[ve]=y(v.image[ve],!0,s.maxCubemapSize):P[ve]=we?v.image[ve].image:v.image[ve],P[ve]=ze(v,P[ve]);let K=P[0],ie=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),ge=M(v.internalFormat,ie,oe,v.normalized,v.colorSpace),xe=v.isVideoTexture!==!0,Ge=he.__version===void 0||ne===!0,se=Q.dataReady,Ke=S(v,K);et(t.TEXTURE_CUBE_MAP,v);let Pe;if(v.isDepthTexture){if(ge=_(v.format===ji,v.type),Ge)if(xe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ge,K.width,K.height);else for(let ve=0;ve<6;ve++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,K.width,K.height,0,ie,oe,null)}else if(ue){xe&&Ge&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ke,ge,K.width,K.height);for(let ve=0;ve<6;ve++){Pe=P[ve].mipmaps;for(let Je=0;Je<Pe.length;Je++){let Xt=Pe[Je];v.format!==Ri?ie!==null?xe?se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Xt.width,Xt.height,ie,Xt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,ge,Xt.width,Xt.height,0,Xt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,0,0,Xt.width,Xt.height,ie,oe,Xt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je,ge,Xt.width,Xt.height,0,ie,oe,Xt.data)}}}else{if(Pe=v.mipmaps,xe&&Ge){Pe.length>0&&Ke++;let ve=qe(P[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ke,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){xe?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,P[ve].width,P[ve].height,ie,oe,P[ve].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,P[ve].width,P[ve].height,0,ie,oe,P[ve].data);for(let Je=0;Je<Pe.length;Je++){let vi=Pe[Je].image[ve].image;xe?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,vi.width,vi.height,ie,oe,vi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,ge,vi.width,vi.height,0,ie,oe,vi.data)}}else{xe?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,oe,P[ve]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,ie,oe,P[ve]);for(let Je=0;Je<Pe.length;Je++){let Xt=Pe[Je];xe?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,0,0,ie,oe,Xt.image[ve]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Je+1,ge,ie,oe,Xt.image[ve])}}}T(v)&&v.mipmapsAutoUpdate===!0&&w(t.TEXTURE_CUBE_MAP),he.__version=Q.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ct(C,v,V,ne,Q,he){let fe=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),J=M(V.internalFormat,fe,Z,V.normalized,V.colorSpace),ue=i.get(v),we=i.get(V);if(we.__renderTarget=v,!ue.__hasExternalTextures){let P=Math.max(1,v.width>>he),K=Math.max(1,v.height>>he);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,he,J,P,K,v.depth,0,fe,Z,null):n.texImage2D(Q,he,J,P,K,0,fe,Z,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),de(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,Q,we.__webglTexture,0,It(v)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,Q,we.__webglTexture,he),n.bindFramebuffer(t.FRAMEBUFFER,null)}function xi(C,v,V){if(t.bindRenderbuffer(t.RENDERBUFFER,C),v.depthBuffer){let ne=v.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,he=_(v.stencilBuffer,Q),fe=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;de(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,It(v),he,v.width,v.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,It(v),he,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,he,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,C)}else{let ne=v.textures;for(let Q=0;Q<ne.length;Q++){let he=ne[Q],fe=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),J=M(he.internalFormat,fe,Z,he.normalized,he.colorSpace);de(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,It(v),J,v.width,v.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,It(v),J,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,J,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function hn(C,v,V){let ne=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(v.depthTexture);Q.__renderTarget=v;let he=ne?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),ne?ce(v.depthTexture,0):te(v.depthTexture,0);let fe=Q.__webglTexture,Z=It(v),J=ne?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,ue=v.depthTexture.format===ji?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xi)de(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,J,fe,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,ue,J,fe,0);else if(v.depthTexture.format===ji)de(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,J,fe,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,ue,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wn(C){let v=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=ne}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)hn(v.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?hn(v.__webglFramebuffer[0],C,0):hn(v.__webglFramebuffer,C,0);else if(V){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=t.createRenderbuffer(),xi(v.__webglDepthbuffer[ne],C,!1);else{let Q=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),xi(v.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,he)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ii(C,v,V){let ne=i.get(C);v!==void 0&&Ct(ne.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&Wn(C)}function si(C){let v=C.texture,V=i.get(C),ne=i.get(v);C.addEventListener("dispose",O),L(C);let Q=C.textures,he=C.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=v.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)V.__webglFramebuffer[Z][J]=t.createFramebuffer()}else V.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)V.__webglFramebuffer[Z]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(fe)for(let Z=0,J=Q.length;Z<J;Z++){let ue=i.get(Q[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&de(C)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];V.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ue=r.convert(J.format,J.colorSpace),we=r.convert(J.type),P=M(J.internalFormat,ue,we,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=It(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,P,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),xi(V.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),et(t.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ct(V.__webglFramebuffer[Z][J],C,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Ct(V.__webglFramebuffer[Z],C,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?w(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(fe){for(let Z=0,J=Q.length;Z<J;Z++){let ue=Q[Z],we=i.get(ue),P=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(P,we.__webglTexture),et(P,ue),Ct(V.__webglFramebuffer,C,ue,t.COLOR_ATTACHMENT0+Z,P,0),T(ue)&&w(P)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Z,ne.__webglTexture),et(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ct(V.__webglFramebuffer[J],C,v,t.COLOR_ATTACHMENT0,Z,J);else Ct(V.__webglFramebuffer,C,v,t.COLOR_ATTACHMENT0,Z,0);T(v)?w(Z):v.mipmaps.length>0&&t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&Wn(C)}function k(C){let v=C.textures;for(let V=0,ne=v.length;V<ne;V++){let Q=v[V];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let he=R(C),fe=i.get(Q).__webglTexture;n.bindTexture(he,fe),w(he),n.unbindTexture()}}}let ri=[];function Pt(C){if(C.samples>0){if(de(C)===!1){let v=C.textures,V=C.width,ne=C.height,Q=t.COLOR_BUFFER_BIT,he=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=i.get(C),Z=v.length>1;if(Z)for(let ue=0;ue<v.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let we=i.get(v[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,we,0)}t.blitFramebuffer(0,0,V,ne,0,0,V,ne,Q,t.NEAREST),o===!0&&(ri.length=0,ri.push(t.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ri.push(he),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ri))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<v.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let we=i.get(v[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,we,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let v=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function It(C){return Math.min(s.maxSamples,C.samples)}function de(C){let v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Zt(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function ze(C,v){let V=C.colorSpace,ne=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Po&&V!==bs&&(st.getTransfer(V)===_t?(ne!==Ri||Q!==Jn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",V)),v}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=$,this.getTextureUnits=Y,this.setTextureUnits=ee,this.setTexture2D=te,this.setTexture2DArray=ae,this.setTexture3D=Se,this.setTextureCube=ce,this.rebindTextures=ii,this.setupRenderTarget=si,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Wn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=de,this.dispose=N}function $M(t,e){function n(i,s=bs){let r,a=st.getTransfer(s);if(i===Jn)return t.UNSIGNED_BYTE;if(i===jc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Qd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kd)return t.BYTE;if(i===Zd)return t.SHORT;if(i===Fa)return t.UNSIGNED_SHORT;if(i===Yc)return t.INT;if(i===Ai)return t.UNSIGNED_INT;if(i===ci)return t.FLOAT;if(i===Ti)return t.HALF_FLOAT;if(i===ef)return t.ALPHA;if(i===tf)return t.RGB;if(i===Ri)return t.RGBA;if(i===Xi)return t.DEPTH_COMPONENT;if(i===ji)return t.DEPTH_STENCIL;if(i===Ko)return t.RED;if(i===Zc)return t.RED_INTEGER;if(i===er)return t.RG;if(i===Jc)return t.RG_INTEGER;if(i===Qc)return t.RGBA_INTEGER;if(i===Zo||i===Jo||i===Qo||i===el)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===ah||i===oh||i===lh||i===tl||i===ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ah)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oh)return r.COMPRESSED_R11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===xh||i===vh||i===yh||i===bh||i===Sh||i===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Eh||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Th||i===Rh||i===nl||i===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jM=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new ln({vertexShader:YM,fragmentShader:jM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new on(new vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends Ei{constructor(e,n){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Tf,g={},y=n.getContextAttributes(),T=null,w=null,R=[],M=[],_=new We,S=null,L=null,A=new En;A.viewport=new Et;let I=new En;I.viewport=new Et;let O=[A,I],D=new qc,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=R[X];return te===void 0&&(te=new wa,R[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=R[X];return te===void 0&&(te=new wa,R[X]=te),te.getGripSpace()},this.getHand=function(X){let te=R[X];return te===void 0&&(te=new wa,R[X]=te),te.getHandSpace()};function B(X){let te=M.indexOf(X.inputSource);if(te===-1)return;let ae=R[te];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let X=0;X<R.length;X++){let te=M[X];te!==null&&(M[X]=null,R[X].disconnect(te))}E=null,N=null,m.reset();for(let X in g)delete g[X];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,w=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Se=null,ce=null;y.depth&&(ce=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=y.stencil?ji:Xi,Se=y.stencil?Rr:Ai);let Ue={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new jn(u.textureWidth,u.textureHeight,{format:Ri,type:Jn,depthTexture:new xs(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new jn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(X){for(let te=0;te<X.removed.length;te++){let ae=X.removed[te],Se=M.indexOf(ae);Se>=0&&(M[Se]=null,R[Se].disconnect(ae))}for(let te=0;te<X.added.length;te++){let ae=X.added[te],Se=M.indexOf(ae);if(Se===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=M.length){M.push(ae),Se=Ue;break}else if(M[Ue]===null){M[Ue]=ae,Se=Ue;break}if(Se===-1)break}let ce=R[Se];ce&&ce.connect(ae)}}function G(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,ae=X.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),D.near=I.near=A.near=te,D.far=I.far=A.far=ae,(E!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,N=D.far),D.layers.mask=X.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Se=X.parent,ce=D.cameras;G(D,Se);for(let Ue=0;Ue<ce.length;Ue++)G(ce[Ue],Se);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),$(X,D,Se)};function $(X,te,ae){ae===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Sa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return o},this.setFoveation=function(X){o=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return g[X]};let Y=null;function ee(X,te){if(h=te.getViewerPose(c||a),p=te,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Se=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,Se=!0);for(let Ie=0;Ie<ae.length;Ie++){let et=ae[Ie],ut=null;if(f!==null)ut=f.getViewport(et);else{let ot=d.getViewSubImage(u,et);ut=ot.viewport,Ie===0&&(e.setRenderTargetTextures(w,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(w))}let je=O[Ie];je===void 0&&(je=new En,je.layers.enable(Ie),je.viewport=new Et,O[Ie]=je),je.matrix.fromArray(et.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(et.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ut.x,ut.y,ut.width,ut.height),Ie===0&&(D.matrix.copy(je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Se===!0&&D.cameras.push(je)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ie=d.getDepthInformation(ae[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Ie=0;Ie<ae.length;Ie++){let et=ae[Ie].camera;if(et){let ut=g[et];ut||(ut=new Vo,g[et]=ut);let je=d.getCameraImage(et);ut.sourceTexture=je}}}}for(let ae=0;ae<R.length;ae++){let Se=M[ae],ce=R[ae];Se!==null&&ce!==void 0&&ce.update(Se,te,c||a)}Y&&Y(X,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let _e=new wg;_e.setAnimationLoop(ee),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},KM=new wt,Ng=new Xe;Ng.set(-1,0,0,0,1,0,0,0,1);function ZM(t,e){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pf(t)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,w=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ng),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JM(t,e,n,i){let s={},r={};function a(y,T){let w=T.program;i.uniformBlockBinding(y,w,s[y.id])}function l(y,T){let w=s[y.id];w===void 0&&(p(y),w=o(y),s[y.id]=w,y.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(y,R);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function o(y){let T=t.createBuffer(),w=y.__size,R=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,w,R),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],w=y.uniforms,R=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let M=0,_=w.length;M<_;M++){let S=w[M];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)h(S[L],M,L,R);else h(S,M,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(y,T,w,R){if(u(y,T,w,R)===!0){let M=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let A=_[L],I=x(A,!0);d(A,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,y.__data)}}function d(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function u(y,T,w,R){let M=y.value,_=T+"_"+w;if(Array.isArray(M)){R[_]===void 0&&(R[_]=[]);let S=R[_],L=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(L=!0);return L}return f(M,R,_)}function f(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let R=T[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let T=y.uniforms,w=0,R=16;for(let _=0,S=T.length;_<S;_++){let L=Array.isArray(T[_])?T[_]:[T[_]];for(let A=0,I=L.length;A<I;A++){let O=L[A],D=Array.isArray(O.value)?O.value:[O.value],E=Array.isArray(T[_])||Array.isArray(O.value),N=w;for(let F=0,q=D.length;F<q;F++){let G=D[F],$=x(G,E),Y=w%R,ee=Y%$.boundary,_e=Y+ee;w+=ee,_e!==0&&R-_e<$.storage&&(w+=R-_e),F===0&&(N=w),w+=$.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((w-N)/Float32Array.BYTES_PER_ELEMENT),O.__offset=N}}let M=w%R;return M>0&&(w+=R-M),y.__size=w,y.__cache={},this}function x(y,T){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let T=y.target;T.removeEventListener("dispose",m),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)t.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:g}}var QM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function ew(){return Ki===null&&(Ki=new Ta(QM,16,16,er,Ti),Ki.name="DFG_LUT",Ki.minFilter=un,Ki.magFilter=un,Ki.wrapS=Vi,Ki.wrapT=Vi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var ka=class{constructor(e={}){let{canvas:n=j0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Jn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Qc,Jc,Zc]),g=new Set([Jn,Ai,Fa,Rr,jc,Kc]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,_=[],S=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,O=null,D=null,E=null,N=null;this._outputColorSpace=wn;let B=0,F=0,q=null,G=-1,$=null,Y=new Et,ee=new Et,_e=null,X=new ct(0),te=0,ae=n.width,Se=n.height,ce=1,Ue=null,at=null,Ie=new Et(0,0,ae,Se),et=new Et(0,0,ae,Se),ut=!1,je=new wr,ot=new Ic,bt=!1,Nn=!1,Ct=new wt,xi=new z,hn=new Et,Wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function si(){return q===null?ce:1}let k=i;function ri(b,U){return n.getContext(b,U)}let Pt,It,de,Zt,ze,qe,C,v,V,ne,Q,he,fe,Z,J,ue,we,P,K,ie,oe,ge,xe;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Ke,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",ve,!1),k===null){let U="webgl2";if(k=ri(U,b),k===null)throw ri(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(b){throw n.removeEventListener("webglcontextlost",Ke,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),Ve("WebGLRenderer: "+b.message),b}function Ge(){Pt=new uS(k),Pt.init(),oe=new $M(k,Pt),It=new eS(k,Pt,e,oe),de=new XM(k,Pt),It.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),D=k.createFramebuffer(),E=k.createFramebuffer(),N=k.createFramebuffer(),Zt=new pS(k),ze=new IM,qe=new qM(k,Pt,de,ze,It,oe,Zt),C=new hS(A),v=new f2(k),ge=new J3(k,v),V=new dS(k,v,Zt,ge),ne=new gS(k,V,v,ge,Zt),P=new mS(k,It,qe),J=new tS(ze),Q=new PM(A,C,Pt,It,ge,J),he=new ZM(A,ze),fe=new DM,Z=new BM(Pt),we=new Z3(A,C,de,ne,p,o),ue=new WM(A,ne,It),xe=new JM(k,Zt,It,de),K=new Q3(k,Pt,Zt),ie=new fS(k,Pt,Zt),Zt.programs=Q.programs,A.capabilities=It,A.extensions=Pt,A.properties=ze,A.renderLists=fe,A.shadowMap=ue,A.state=de,A.info=Zt}x!==Jn&&(L=new xS(x,n.width,n.height,l,s,r));let se=new Rf(A,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Pt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Pt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b===void 0||b===ce||(ce=b,this.setSize(ae,Se,!1))},this.getSize=function(b){return b.set(ae,Se)},this.setSize=function(b,U,j=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=b,Se=U,n.width=Math.floor(b*ce),n.height=Math.floor(U*ce),j===!0&&(n.style.width=b+"px",n.style.height=U+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(ae*ce,Se*ce).floor()},this.setDrawingBufferSize=function(b,U,j){ae=b,Se=U,ce=j,n.width=Math.floor(b*j),n.height=Math.floor(U*j),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(x===Jn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(Ie)},this.setViewport=function(b,U,j,H){b.isVector4?Ie.set(b.x,b.y,b.z,b.w):Ie.set(b,U,j,H),de.viewport(Y.copy(Ie).multiplyScalar(si()).round())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,U,j,H){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,U,j,H),de.scissor(ee.copy(et).multiplyScalar(si()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(b){de.setScissorTest(ut=b)},this.setOpaqueSort=function(b){Ue=b},this.setTransparentSort=function(b){at=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,j=!0){let H=0;if(b){let W=!1;if(q!==null){let pe=q.texture.format;W=m.has(pe)}if(W){let pe=q.texture.type,Ae=g.has(pe),me=we.getClearColor(),be=we.getClearAlpha(),Fe=me.r,He=me.g,it=me.b;Ae?(y[0]=Fe,y[1]=He,y[2]=it,y[3]=be,k.clearBufferuiv(k.COLOR,0,y)):(T[0]=Fe,T[1]=He,T[2]=it,T[3]=be,k.clearBufferiv(k.COLOR,0,T))}else H|=k.COLOR_BUFFER_BIT}U&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ke,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),L!==null&&L.dispose(),we.dispose(),fe.dispose(),Z.dispose(),qe.dispose(),ze.dispose(),C.dispose(),ne.dispose(),V.dispose(),ge.dispose(),xe.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Lm),se.removeEventListener("sessionend",Dm),pr.stop()};function Ke(b){b.preventDefault(),Do("WebGLRenderer: Context Lost."),I=!0}function Pe(){Do("WebGLRenderer: Context Restored."),I=!1;let b=Zt.autoReset,U=ue.enabled,j=ue.autoUpdate,H=ue.needsUpdate,W=ue.type;Ge(),Zt.autoReset=b,ue.enabled=U,ue.autoUpdate=j,ue.needsUpdate=H,ue.type=W}function ve(b){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Je(b){let U=b.target;U.removeEventListener("dispose",Je),Xt(U)}function Xt(b){vi(b),ze.remove(b)}function vi(b){let U=ze.get(b).programs;U!==void 0&&(U.forEach(function(j){Q.releaseProgram(j)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,j,H,W,pe){U===null&&(U=Wn);let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=dy(b,U,j,H,W);de.setMaterial(H,Ae);let be=j.index,Fe=1;if(H.wireframe===!0){if(be=V.getWireframeAttribute(j),be===void 0)return;Fe=2}let He=j.drawRange,it=j.attributes.position,Ce=He.start*Fe,nt=(He.start+He.count)*Fe;pe!==null&&(Ce=Math.max(Ce,pe.start*Fe),nt=Math.min(nt,(pe.start+pe.count)*Fe)),be!==null?(Ce=Math.max(Ce,0),nt=Math.min(nt,be.count)):it!=null&&(Ce=Math.max(Ce,0),nt=Math.min(nt,it.count));let Ut=nt-Ce;if(Ut<0||Ut===1/0)return;ge.setup(W,H,me,j,be);let yt,vt=K;if(be!==null&&(yt=v.get(be),vt=ie,vt.setIndex(yt)),W.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*si()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(W.isLine){let mn=H.linewidth;mn===void 0&&(mn=1),de.setLineWidth(mn*si()),W.isLineSegments?vt.setMode(k.LINES):W.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else W.isPoints?vt.setMode(k.POINTS):W.isSprite&&vt.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let mn=W._multiDrawStarts,Te=W._multiDrawCounts,Sn=W._multiDrawCount,ft=be?v.get(be).bytesPerElement:1,mr=ze.get(H).currentProgram.getUniforms();for(let gn=0;gn<Sn;gn++)mr.setValue(k,"_gl_DrawID",gn),vt.render(mn[gn]/ft,Te[gn])}else if(W.isInstancedMesh)vt.renderInstances(Ce,Ut,W.count);else if(j.isInstancedBufferGeometry){let mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Te=Math.min(j.instanceCount,mn);vt.renderInstances(Ce,Ut,Te)}else vt.render(Ce,Ut)};function Im(b,U,j,H){O!==null&&b.isNodeMaterial&&O.setObject(H,b),bt===!0&&J.setState(b,j,!1),b.transparent===!0&&b.side===vn&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,So(b,U,H),b.side=$i,b.needsUpdate=!0,So(b,U,H),b.side=vn):So(b,U,H)}this.compile=function(b,U,j=null){j===null&&(j=b),O!==null&&O.renderStart(b,U,j),M=Z.get(j),M.init(U),S.push(M),j.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),b!==j&&b.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Nn=this.localClippingEnabled,bt=J.init(this.clippingPlanes,Nn),bt===!0&&J.setGlobalState(this.clippingPlanes,U),O!==null&&ue.render(M.state.shadowsArray,j,U);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let me=pe[Ae];Im(me,j,U,W),H.add(me)}else Im(pe,j,U,W),H.add(pe)}),M=S.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(b,U,j=null){let H=this.compile(b,U,j);return new Promise(W=>{function pe(){if(H.forEach(function(Ae){let be=ze.get(Ae).currentProgram;(be===void 0||be.isReady())&&H.delete(Ae)}),H.size===0){W(b);return}setTimeout(pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let nd=null;function hy(b){nd&&nd(b)}function Lm(){pr.stop()}function Dm(){pr.start()}let pr=new wg;pr.setAnimationLoop(hy),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(b){nd=b,se.setAnimationLoop(b),b===null?pr.stop():pr.start()},se.addEventListener("sessionstart",Lm),se.addEventListener("sessionend",Dm),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(b,U);let j=se.enabled===!0&&se.isPresenting===!0,H=L!==null&&(q===null||j)&&L.begin(A,q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,U,q),M=Z.get(b,S.length),M.init(U),M.state.textureUnits=qe.getTextureUnits(),S.push(M),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ot.setFromArrayCamera(U):je.setFromProjectionMatrix(Ct,oi,U.reversedDepth),Nn=this.localClippingEnabled,bt=J.init(this.clippingPlanes,Nn),R=fe.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ae=A.xr.getDepthSensingMesh();Ae!==null&&id(Ae,U,-1/0,A.sortObjects)}id(b,U,0,A.sortObjects),R.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&R.sort(Ue,at),ii=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ii&&we.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),bt===!0&&J.beginShadows();let W=M.state.shadowsArray;if(ue.render(W,b,U),bt===!0&&J.endShadows(),(H&&L.hasRenderPass())===!1){let Ae=R.opaque,me=R.transmissive;if(M.setupLights(),U.isArrayCamera){let be=U.cameras;if(me.length>0)for(let Fe=0,He=be.length;Fe<He;Fe++){let it=be[Fe];Um(Ae,me,b,it)}ii&&we.render(b);for(let Fe=0,He=be.length;Fe<He;Fe++){let it=be[Fe];Nm(R,b,it,it.viewport)}}else me.length>0&&Um(Ae,me,b,U),ii&&we.render(b),Nm(R,b,U)}q!==null&&F===0&&(qe.updateMultisampleRenderTarget(q),qe.updateRenderTargetMipmap(q)),H&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,U),ge.resetDefaultState(),G=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],qe.setTextureUnits(M.state.textureUnits),bt===!0&&J.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,O!==null&&O.renderEnd()};function id(b,U,j,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let Ae=U.isArrayCamera?ot:je;if(!b.frustumCulled||b.intersectsFrustum(Ae)){H&&hn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ct);let me=ne.update(b),be=b.material;be.visible&&R.push(b,me,be,j,hn.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Ae=U.isArrayCamera?ot:je;if(!b.frustumCulled||b.intersectsFrustum(Ae)){let me=ne.update(b),be=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),hn.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),hn.copy(me.boundingSphere.center)),hn.applyMatrix4(b.matrixWorld).applyMatrix4(Ct)),Array.isArray(be)){let Fe=me.groups;for(let He=0,it=Fe.length;He<it;He++){let Ce=Fe[He],nt=be[Ce.materialIndex];nt&&nt.visible&&R.push(b,me,nt,j,hn.z,Ce,U)}}else be.visible&&R.push(b,me,be,j,hn.z,null,U)}}}let pe=b.children;for(let Ae=0,me=pe.length;Ae<me;Ae++)id(pe[Ae],U,j,H)}function Nm(b,U,j,H){let{opaque:W,transmissive:pe,transparent:Ae}=b;M.setupLightsView(j),bt===!0&&J.setGlobalState(A.clippingPlanes,j),H&&de.viewport(Y.copy(H)),W.length>0&&Gl(W,U,j),pe.length>0&&Gl(pe,U,j),Ae.length>0&&Gl(Ae,U,j),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Um(b,U,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ce=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new jn(1,1,{generateMipmaps:!0,type:Ce?Ti:Jn,minFilter:Tr,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let pe=M.state.transmissionRenderTarget[H.id],Ae=H.viewport||Y;pe.setSize(Ae.z*A.transmissionResolutionScale,Ae.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),be=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(pe),A.getClearColor(X),te=A.getClearAlpha(),te<1&&A.setClearColor(16777215,.5),A.clear(),ii&&we.render(j);let He=A.toneMapping;A.toneMapping=Yi;let it=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),bt===!0&&J.setGlobalState(A.clippingPlanes,H),Gl(b,j,H),qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let nt=0,Ut=U.length;nt<Ut;nt++){let yt=U[nt],{object:vt,geometry:mn,material:Te,group:Sn}=yt;if(Te.side===vn&&vt.layers.test(H.layers)){let ft=Te.side;Te.side=Tn,Te.needsUpdate=!0,Fm(vt,j,H,mn,Te,Sn),Te.side=ft,Te.needsUpdate=!0,Ce=!0}}Ce===!0&&(qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe))}A.setRenderTarget(me,be,Fe),A.setClearColor(X,te),it!==void 0&&(H.viewport=it),A.toneMapping=He}function Gl(b,U,j){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,pe=b.length;W<pe;W++){let Ae=b[W],{object:me,geometry:be,group:Fe}=Ae,He=Ae.material;He.allowOverride===!0&&H!==null&&(He=H),me.layers.test(j.layers)&&Fm(me,U,j,be,He,Fe)}}function Fm(b,U,j,H,W,pe){O!==null&&W.isNodeMaterial&&O.setObject(b,W),b.onBeforeRender(A,U,j,H,W,pe),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(A,U,j,H,b,pe),W.transparent===!0&&W.side===vn&&W.forceSinglePass===!1?(W.side=Tn,W.needsUpdate=!0,A.renderBufferDirect(j,U,H,W,b,pe),W.side=$i,W.needsUpdate=!0,A.renderBufferDirect(j,U,H,W,b,pe),W.side=vn):A.renderBufferDirect(j,U,H,W,b,pe),b.onAfterRender(A,U,j,H,W,pe)}function Om(b){let U=0;for(let j of b)j.texture!==null&&U++;return U}function So(b,U,j){U.isScene!==!0&&(U=Wn);let H=ze.get(b),W=M.state.lights,pe=M.state.shadowsArray,Ae=W.state.version,me=Q.getParameters(b,W.state,pe,U,j,M.state.lightProbeGridArray),be=Q.getProgramCacheKey(me),Fe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let He=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",Je),Fe=new Map,H.programs=Fe,H.programVariants=new Map);let it=Fe.get(be);if(it!==void 0){if(H.currentProgram===it&&H.lightsStateVersion===Ae)return Bm(b,me),it}else me.uniforms=Q.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,j,me),b.onBeforeCompile(me,A),it=Q.acquireProgram(me,be),Fe.set(be,it),H.uniforms=me.uniforms;let Ce=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=J.uniform),Bm(b,me),H.needsLights=py(b),H.lightsStateVersion=Ae,H.needsLights&&(Ce.ambientLightColor.value=W.state.ambient,Ce.sunLights.value=W.state.sun,Ce.sunLightShadows.value=W.state.sunShadow,Ce.directionalLights.value=W.state.directional,Ce.directionalLightShadows.value=W.state.directionalShadow,Ce.spotLights.value=W.state.spot,Ce.spotLightShadows.value=W.state.spotShadow,Ce.rectAreaLights.value=W.state.rectArea,Ce.ltc_1.value=W.state.rectAreaLTC1,Ce.ltc_2.value=W.state.rectAreaLTC2,Ce.pointLights.value=W.state.point,Ce.pointLightShadows.value=W.state.pointShadow,Ce.hemisphereLights.value=W.state.hemi,Ce.sunShadowMatrix.value=W.state.sunShadowMatrix,Ce.sunShadowCascade.value=W.state.sunShadowCascade,Ce.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ce.spotLightMatrix.value=W.state.spotLightMatrix,Ce.spotLightMap.value=W.state.spotLightMap,Ce.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Om(M.state.lightProbeGridArray),H.currentProgram=it,H.uniformsList=null,it}function uy(b,U,j,H,W){let pe=ze.get(b),Ae=pe.currentProgram.id+","+H+","+W,me=pe.programVariants.get(Ae);return me===void 0?(me=So(b,U,j),pe.programVariants.set(Ae,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=W),me}function km(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Oa.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Bm(b,U){let j=ze.get(b);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function dy(b,U,j,H,W){U.isScene!==!0&&(U=Wn),qe.resetTextureUnits();let pe=U.fog,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,me=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:st.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Fe=C.get(H.envMap||Ae,be),He=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ce=!!j.morphAttributes.position,nt=!!j.morphAttributes.normal,Ut=!!j.morphAttributes.color,yt=Yi;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(yt=A.toneMapping);let vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,mn=vt!==void 0?vt.length:0,Te=ze.get(H),Sn=M.state.lights;if(bt===!0&&(Nn===!0||b!==$)){let St=b===$&&H.id===G;J.setState(H,b,St)}let ft=!1,mr=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Sn.state.version||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Fe||H.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==He||Te.vertexTangents!==it||Te.morphTargets!==Ce||Te.morphNormals!==nt||Te.morphColors!==Ut||Te.morphTargetsCount!==mn||Te.numLightProbeGrids!==Om(M.state.lightProbeGridArray)?ft=!0:(Te.outputColorSpace!==me||Te.toneMapping!==yt)&&(mr=!0):(ft=!0,Te.__version=H.version);let gn=Te.currentProgram;(ft===!0||mr===!0)&&(gn=mr===!0?uy(H,U,W,me,yt):So(H,U,W),O&&H.isNodeMaterial&&O.onUpdateProgram(H,gn,Te));let Vl=!1,zs=!1,gr=!1,lt=gn.getUniforms(),an=Te.uniforms;if(de.useProgram(gn.program)&&(Vl=!0,zs=!0,gr=!0),H.id!==G&&(G=H.id,zs=!0),Vl||$!==b){de.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),lt.setValue(k,"projectionMatrix",b.projectionMatrix),lt.setValue(k,"viewMatrix",b.matrixWorldInverse);let Jt=lt.map.cameraPosition;Jt!==void 0&&Jt.setValue(k,xi.setFromMatrixPosition(b.matrixWorld)),It.logarithmicDepthBuffer&&lt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&lt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,zs=!0,gr=!0)}if(Te.needsLights&&(Sn.state.sunShadowMap.length>0&&lt.setValue(k,"sunShadowMap",Sn.state.sunShadowMap,qe),Sn.state.directionalShadowMap.length>0&&lt.setValue(k,"directionalShadowMap",Sn.state.directionalShadowMap,qe),Sn.state.spotShadowMap.length>0&&lt.setValue(k,"spotShadowMap",Sn.state.spotShadowMap,qe),Sn.state.pointShadowMap.length>0&&lt.setValue(k,"pointShadowMap",Sn.state.pointShadowMap,qe)),W.isSkinnedMesh){lt.setOptional(k,W,"bindMatrix"),lt.setOptional(k,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),lt.setValue(k,"boneTexture",St.boneTexture,qe))}W.isBatchedMesh&&(lt.setOptional(k,W,"batchingTexture"),lt.setValue(k,"batchingTexture",W._matricesTexture,qe),lt.setOptional(k,W,"batchingIdTexture"),lt.setValue(k,"batchingIdTexture",W._indirectTexture,qe),lt.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&lt.setValue(k,"batchingColorTexture",W._colorsTexture,qe));let yi=j.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&P.update(W,j,gn),(zs||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,lt.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=ew()),zs){if(lt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&fy(an,gr),pe&&H.fog===!0&&he.refreshFogUniforms(an,pe),he.refreshMaterialUniforms(an,H,ce,Se,M.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let St=w,Jt=0;for(let Bi of M.state.lightProbeGridArray)Bi.texture!==null&&(St.textures[Jt]=Bi.texture,St.min[Jt]=Bi.boundingBox.min,St.max[Jt]=Bi.boundingBox.max,St.resolution[Jt]=Bi.resolution,St.intensity[Jt]=Bi.intensity,Jt++);for(let Bi in St)St[Bi].length=Jt;an.probesSH.value=St.textures,an.probesMin.value=St.min,an.probesMax.value=St.max,an.probesResolution.value=St.resolution,an.probesIntensity.value=St.intensity}Oa.upload(k,km(Te),an,qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Oa.upload(k,km(Te),an,qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&lt.setValue(k,"center",W.center),lt.setValue(k,"modelViewMatrix",W.modelViewMatrix),lt.setValue(k,"normalMatrix",W.normalMatrix),lt.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let St=H.uniformsGroups;for(let Jt=0,Bi=St.length;Jt<Bi;Jt++){let Gm=St[Jt];xe.update(Gm,gn),xe.bind(Gm,gn)}}return gn}function fy(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function py(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,U,j){let H=ze.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ze.get(b.texture).__webglTexture=U,ze.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let j=ze.get(b);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,j=0){q=b,B=U,F=j;let H=null,W=!1,pe=!1;if(b){let me=ze.get(b);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),Y.copy(b.viewport),ee.copy(b.scissor),_e=b.scissorTest,de.viewport(Y),de.scissor(ee),de.setScissorTest(_e),G=-1;return}else if(me.__webglFramebuffer===void 0)qe.setupRenderTarget(b);else if(me.__hasExternalTextures)qe.rebindTextures(b,ze.get(b.texture).__webglTexture,ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let He=b.depthTexture;if(me.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let Fe=ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?H=Fe[U][j]:H=Fe[U],W=!0):b.samples>0&&qe.useMultisampledRTT(b)===!1?H=ze.get(b).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[j]:H=Fe,Y.copy(b.viewport),ee.copy(b.scissor),_e=b.scissorTest}else Y.copy(Ie).multiplyScalar(ce).round(),ee.copy(et).multiplyScalar(ce).round(),_e=ut;if(j!==0&&(H=D),de.bindFramebuffer(k.FRAMEBUFFER,H)&&de.drawBuffers(b,H),de.viewport(Y),de.scissor(ee),de.setScissorTest(_e),W){let me=ze.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,j)}else if(pe){let me=U;for(let be=0;be<b.textures.length;be++){let Fe=ze.get(b.textures[be]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+be,Fe.__webglTexture,j,me)}}else if(b!==null&&j!==0){let me=ze.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,j)}G=-1};function zm(b){let U=ze.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=It.textureFormatReadable(b.format),U.__typeReadable=It.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,j,H,W,pe,Ae,me=0){if(!(b&&b.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be){let Fe=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,be);try{let He=b.textures[me],it=He.format,Ce=He.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let nt=zm(He);if(nt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&j>=0&&j<=b.height-W&&k.readPixels(U,j,H,W,oe.convert(it),oe.convert(Ce),pe)}finally{de.bindFramebuffer(k.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,U,j,H,W,pe,Ae,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be)if(U>=0&&U<=b.width-H&&j>=0&&j<=b.height-W){let Fe=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,be);let He=b.textures[me],it=He.format,Ce=He.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let nt=zm(He);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.bufferData(k.PIXEL_PACK_BUFFER,pe.byteLength,k.STREAM_READ),k.readPixels(U,j,H,W,oe.convert(it),oe.convert(Ce),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(k.READ_FRAMEBUFFER,Fe);let yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Z0(k,yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ut),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ut),k.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,j=0){let H=Math.pow(2,-j),W=Math.floor(b.image.width*H),pe=Math.floor(b.image.height*H),Ae=U!==null?U.x:0,me=U!==null?U.y:0;qe.setTexture2D(b,0),de.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ae,me,W,pe),de.unbindTexture()},this.copyTextureToTexture=function(b,U,j=null,H=null,W=0,pe=0){let Ae,me,be,Fe,He,it,Ce,nt,Ut,yt=b.isCompressedTexture?b.mipmaps[pe]:b.image;if(j!==null)Ae=j.max.x-j.min.x,me=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,He=j.min.y,it=j.isBox3?j.min.z:0;else{let lt=Math.pow(2,-W);Ae=Math.floor(b.width*lt),me=Math.floor(b.height*lt),b.isDataArrayTexture?be=yt.depth:b.isData3DTexture?be=Math.floor(yt.depth*lt):be=1,Fe=0,He=0,it=0}H!==null?(Ce=H.x,nt=H.y,Ut=H.z):(Ce=0,nt=0,Ut=0);let vt=oe.convert(U.format),mn=oe.convert(U.type),Te;U.isData3DTexture?(qe.setTexture3D(U,0),Te=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qe.setTexture2DArray(U,0),Te=k.TEXTURE_2D_ARRAY):(qe.setTexture2D(U,0),Te=k.TEXTURE_2D),de.activeTexture(k.TEXTURE0),de.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Sn=de.getParameter(k.UNPACK_ROW_LENGTH),ft=de.getParameter(k.UNPACK_IMAGE_HEIGHT),mr=de.getParameter(k.UNPACK_SKIP_PIXELS),gn=de.getParameter(k.UNPACK_SKIP_ROWS),Vl=de.getParameter(k.UNPACK_SKIP_IMAGES);de.pixelStorei(k.UNPACK_ROW_LENGTH,yt.width),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt.height),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),de.pixelStorei(k.UNPACK_SKIP_ROWS,He),de.pixelStorei(k.UNPACK_SKIP_IMAGES,it);let zs=b.isDataArrayTexture||b.isData3DTexture,gr=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let lt=ze.get(b),an=ze.get(U),yi=ze.get(lt.__renderTarget),St=ze.get(an.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,yi.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Jt=0;Jt<be;Jt++)zs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(b).__webglTexture,W,it+Jt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(U).__webglTexture,pe,Ut+Jt)),k.blitFramebuffer(Fe,He,Fe+Ae,He+me,Ce,nt,Ce+Ae,nt+me,k.DEPTH_BUFFER_BIT,k.NEAREST);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||ze.has(b)){let lt=ze.get(b),an=ze.get(U);de.bindFramebuffer(k.READ_FRAMEBUFFER,E),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let yi=0;yi<be;yi++)zs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.__webglTexture,W,it+yi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,lt.__webglTexture,W),gr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,pe,Ut+yi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,pe),W!==0?k.blitFramebuffer(Fe,He,Fe+Ae,He+me,Ce,nt,Ce+Ae,nt+me,k.COLOR_BUFFER_BIT,k.NEAREST):gr?k.copyTexSubImage3D(Te,pe,Ce,nt,Ut+yi,Fe,He,Ae,me):k.copyTexSubImage2D(Te,pe,Ce,nt,Fe,He,Ae,me);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gr?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Te,pe,Ce,nt,Ut,Ae,me,be,vt,mn,yt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Te,pe,Ce,nt,Ut,yt.width,yt.height,be,vt,yt.data):k.texSubImage3D(Te,pe,Ce,nt,Ut,Ae,me,be,vt,mn,yt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pe,Ce,nt,Ae,me,vt,mn,yt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pe,Ce,nt,yt.width,yt.height,vt,yt.data):k.texSubImage2D(k.TEXTURE_2D,pe,Ce,nt,Ae,me,vt,mn,yt);de.pixelStorei(k.UNPACK_ROW_LENGTH,Sn),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft),de.pixelStorei(k.UNPACK_SKIP_PIXELS,mr),de.pixelStorei(k.UNPACK_SKIP_ROWS,gn),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Vl),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Te),de.unbindTexture()},this.initRenderTarget=function(b){ze.get(b).__webglFramebuffer===void 0&&qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qe.setTextureCube(b,0):b.isData3DTexture?qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qe.setTexture2DArray(b,0):qe.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){B=0,F=0,q=null,de.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),n.unpackColorSpace=st._getUnpackColorSpace()}};var Ug={type:"change"},Pf={type:"start"},Og={type:"end"},kh=new Aa,Fg=new $n,tw=Math.cos(70*df.DEG2RAD),tn=new z,Un=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cf=1e-6,Bh=class extends qo{constructor(e,n=null){super(e,n),this.state=pt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Yn,this._lastTargetPosition=new z,this._quat=new Yn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Da,this._sphericalDelta=new Da,this._scale=1,this._panOffset=new z,this._rotateStart=new We,this._rotateEnd=new We,this._rotateDelta=new We,this._panStart=new We,this._panEnd=new We,this._panDelta=new We,this._dollyStart=new We,this._dollyEnd=new We,this._dollyDelta=new We,this._dollyDirection=new z,this._mouse=new We,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iw.bind(this),this._onPointerDown=nw.bind(this),this._onPointerUp=sw.bind(this),this._onContextMenu=uw.bind(this),this._onMouseWheel=ow.bind(this),this._onKeyDown=lw.bind(this),this._onTouchStart=cw.bind(this),this._onTouchMove=hw.bind(this),this._onMouseDown=rw.bind(this),this._onMouseMove=aw.bind(this),this._interceptControlDown=dw.bind(this),this._interceptControlUp=fw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ug),this.update(),this.state=pt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let n=this.object.position;tn.copy(n).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),n.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=tn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(kh.origin.copy(this.object.position),kh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kh.direction))<tw?this.object.lookAt(this.target):(Fg.setFromNormalAndCoplanarPoint(this.object.up,this.target),kh.intersectPlane(Fg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cf||this._lastTargetPosition.distanceToSquared(this.target)>Cf?(this.dispatchEvent(Ug),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){tn.setFromMatrixColumn(n,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,n){this.screenSpacePanning===!0?tn.setFromMatrixColumn(n,1):(tn.setFromMatrixColumn(n,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=n-i.top,a=i.width,l=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/n.clientHeight),this._rotateUp(Un*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,s=e.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/n.clientHeight),this._rotateUp(Un*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,s=e.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+n.x)*.5,l=(e.pageY+n.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new We,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){let n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function nw(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iw(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function sw(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Og),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function rw(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=pt.DOLLY;break;case Zs.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=pt.ROTATE}break;case Zs.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Pf)}function aw(t){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function ow(t){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(t.preventDefault(),this.dispatchEvent(Pf),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Og))}function lw(t){this.enabled!==!1&&this._handleKeyDown(t)}function cw(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(t),this.state=pt.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(t),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=pt.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Pf)}function hw(t){switch(this._trackPointer(t),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=pt.NONE}}function uw(t){this.enabled!==!1&&t.preventDefault()}function dw(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fw(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var kg=[[19.320159999999998,24.36,153.72,7.53,7.35,.195,.105,-.018],[41.07044,18.389999999999997,152.89,4.51,4.69,.224,.046,.03],[56.404300000000006,17.410000000000004,146.04999999999998,4.02,4.23,.25,.081,.066],[68.80861,15.680000000000001,136.29,3.53,3.85,.245,.051,.115],[80.23626,14.01,122.96,2.88,3.35,.272,-.103,.258]];var Bg=[[19.320159999999998,24.08,152.98,7.53,7.35,.195,.105,-.018],[41.07044,18.109999999999996,152.47,4.51,4.69,.224,.046,.03],[56.404300000000006,17.130000000000003,145.88,4.02,4.23,.25,.081,.066],[68.80861,15.4,136.5,3.53,3.85,.245,.051,.115],[80.23626,13.73,123.32,2.88,3.35,.272,-.103,.258]];var gw=t=>"vec"+t.length+"("+t.map(e=>e.toFixed(7)).join(",")+")",zg=t=>t.map(e=>"pedicure(id,p,"+[e.slice(0,3),e.slice(3,5),e.slice(5)].map(gw).join(",")+");").join(`
`),_w=zg(kg),xw=zg(Bg),Gg=`void pedicure(inout vec4 best,vec3 p,vec3 c,vec2 radii,vec3 angles) {
 vec3 d=p-c;
 float a=angles.y;
 vec2 dir=vec2(sin(a),cos(a));
 float u=dot(dir.yx*vec2(1.,-1.),d.xz);
 float v=dot(dir,d.xz);
 float h=d.y+angles.x*v+angles.z*u;
 if(h< -6.2 || h>3.0 || abs(u)>radii.x*1.64 || abs(v)>radii.y*1.60)return;
 vec2 st=vec2(u-angles.z*h, v-angles.x*h*.84)/radii;
 st.y+=.059*st.x*st.x;
 st.x*=1.037;st.y*=.972;
 st.x*=1.+.018*st.y+.019*st.y*st.y;
 float exponent=mix(2.16,3.45,smoothstep(-.81,.85,st.y));
 float r=pow(pow(abs(st.x),exponent)+pow(abs(st.y),exponent),1./exponent);
 float dist=(r-1.)*radii.x;
 if(dist<best.w)best=vec4(st,r,dist);
}
vec4 newPedis(vec3 pos){
 vec4 id=vec4(0.,0.,3.,12.);
 if(pos.y<6. || pos.y>34. || pos.z<100.)return id;
 vec3 p=vec3(abs(pos.x)-(pos.x<0.?11.7:0.),pos.yz);
 // Map the sculpted centre lines back to their nail frames. The lift on
 // the outer toes follows the curved distal phalanx.
 float nudge=.74*(1.-smoothstep(23.,35.,p.x))-.44*smoothstep(31.,39.,p.x)
             -.53*smoothstep(46.,54.,p.x);
 nudge*=smoothstep(109.,143.,p.z);
 nudge-=.54*smoothstep(59.,65.,p.x)+.22*smoothstep(72.,78.,p.x);
 nudge-=.19*smoothstep(48.,54.,p.x);
 p.z+=1.16;
 p.x-=nudge;
 if(pos.x>0.){
  ${xw}
 }else{
  ${_w}
 }
 return id;
}
// Manicure coordinates are orthogonal to the posed hand, not the curved
// fingers of the standing source mesh. Each nail lies on its own rounded pad.
vec2 handPlane(vec3 p) {
  vec2 q=vec2(p.x-456.5,abs(p.z)-267.);
  return vec2(dot(q,vec2(.98236,.187)),dot(q,vec2(.187,-.98236)));
}
void nailOnPad(inout vec4 id, vec2 q, float h, vec2 center, vec2 size, float shear){
 vec2 d=q-center;
 float u=d.y-shear*d.x;
 vec2 uv=vec2(u,d.x+u*shear)/size;
 if(max(abs(uv.x),abs(uv.y))>1.48)return;
 uv.y+=.052*uv.x*uv.x;
 uv.x*=1.-.024*uv.y;
 float e=mix(2.12,3.45,smoothstep(-.8,.73,uv.y));
 float r=pow(pow(abs(uv.x),e)+pow(abs(uv.y),e),1./e);
 r+=1.25*(1.-smoothstep(5.3,7.66,h));
 if(r<id.z)id=vec4(uv,r,(r-1.)*size.x);
}
vec4 manus(vec3 p){
 vec4 id=vec4(0.,0.,3.,12.);
 vec2 q=handPlane(p);
 if(q.x<80.||p.y<3.)return id;
 nailOnPad(id,q,p.y,vec2(152.25,28.93),vec2(4.38,5.72),.046);
 nailOnPad(id,q,p.y,vec2(160.72,9.19),vec2(4.66,5.91),.022);
 nailOnPad(id,q,p.y,vec2(154.43,-8.95),vec2(4.28,5.67),-.022);
 nailOnPad(id,q,p.y,vec2(131.0,-26.48),vec2(3.67,4.85),-.064);
 nailOnPad(id,q,p.y,vec2(92.22,64.75),vec2(5.24,6.12),.23);
 return id;
}
`;var vw=`
attribute vec4 design,texInfo,facial,touch;
attribute vec4 p0,p1,p2,p3,p4,p5,p6;
attribute vec4 bindPose;
uniform float correction,legArc;
uniform float progress,poseScale,mirror;
varying vec3 refPoint,wp,nrm,rp,anchor,info;
varying vec2 tc;
varying float tag,ao,aw,closure;
vec3 normalCode(float q){
 q+=32768.;
 vec2 xy=(vec2(mod(q,256.),floor(q/256.))-128.)/127.;
 vec3 n=vec3(xy,1.-abs(xy.x)-abs(xy.y));
 if(n.z<0.)n.xy=(1.-abs(n.yx))*sign(n.xy);
 return normalize(n);
}
vec4 readPose(float k){
 if(k<.5)return p0;
 if(k<1.5)return p1;
 if(k<2.5)return p2;
 if(k<3.5)return p3;
 if(k<4.5)return p4;
 if(k<5.5)return p5;
 return p6;
}
void main(){
 float phase=6.*progress;
 float i=min(floor(phase),5.);
 float f=phase-i;
 vec4 a=readPose(i),b=readPose(i+1.);
 vec3 c=i<1.?2.*a.xyz-b.xyz:readPose(i-1.).xyz;
 vec3 d=i>4.?2.*b.xyz-a.xyz:readPose(i+2.).xyz;
 wp=(a.xyz+.5*f*(b.xyz-c+f*(2.*c-5.*a.xyz+4.*b.xyz-d+f*(3.*(a.xyz-b.xyz)+d-c))))/poseScale;
 refPoint=bindPose.xyz/32.;
 nrm=normalize(mix(normalCode(a.w),normalCode(b.w),f));
 if(correction>0.){
  vec3 delta=p0.xyz/poseScale-wp;
  wp+=correction*delta;
  wp.xy+=legArc*vec2(-delta.y,delta.x)*correction*(1.-correction);
  nrm=normalize(mix(nrm,normalCode(p0.w),correction));
 }
 wp.z*=mirror;nrm.z*=mirror;
 rp=design.xyz/16.;tag=design.w;tc=texInfo.xy/(tag<2.5?30000.:1024.);
 ao=texInfo.z/30000.;aw=texInfo.w/30000.;
 anchor=facial.xyz/16.;info=vec3(facial.w,touch.xy)/30000.;
 closure=mix(touch.z,touch.w,progress)/30000.;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,yw=`
varying vec3 refPoint,wp,nrm,rp,anchor,info;
varying vec2 tc;
varying float tag,ao,aw,closure;
uniform float progress,plum,upright;
uniform sampler2D face,body;
float gauss(float v,float w){return exp(-v*v/(w*w));}
float sat(float v){return clamp(v,0.,1.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float G(float d,float falloff){return pow(max(0.,d),falloff);}
${Gg}
float thread(float t,float c,float wide){
 float w=clamp(fwidth(t)*.54,.0001,.035);
 return 1.-S(wide-w,wide+w,abs(t-c));
}
void main(){
 vec3 n=normalize(nrm),v=normalize(cameraPosition-wp);
 // Skin is closed and has outward normals. Keep them continuous at grazing angles.
 if(abs(tag-2.5)>.75 && dot(n,v)<0.)n=-n;
 vec3 key=normalize(mix(vec3(-.37,.84,.61),vec3(.65,.72,.51),upright)),fill=normalize(vec3(.82,.43,.18)),rim=normalize(vec3(-.29,.5,-.97));
 float d=dot(n,key),f=dot(n,fill),r=dot(n,rim),fres=G(1.-sat(dot(n,v)),3.);
 float k=S(-.34,1.12,d),m=S(-.32,1.15,f),ed=G(r,2.);
 float h=max(0.,dot(n,normalize(v+key))),h2=max(0.,dot(n,normalize(v+rim)));
 float noise=fract(sin(dot(floor(rp*2.4),vec3(2.09,4.23,7.17)))*23772.05)-.5;
 float skin=1.,hair=0.,gloss=.032,shine=0.,occ=ao,metal=0.,eye=0.;
 float x=abs(rp.x),y=rp.y,z=rp.z;
 int mat=int(floor(tag+.5));
 vec3 ivory=vec3(.786,.550,.481);
 vec3 al=ivory;
 float ink=0.;
 if(mat==1){
    vec3 c=texture2D(face,tc).rgb;
    float yy=anchor.y,zz=anchor.z,xx=abs(anchor.x-4.);
    vec3 base=pow(max(c,vec3(.001)),vec3(2.24));
    eye=S(1518.,1535.,yy)*(1.-S(1552.,1562.,yy))*(1.-S(49.,65.,xx))*S(66.,78.,zz);
    hair=(1.-S(.31,.621,c.r))*(1.-eye);
    float lip=(1.-S(15.,26.,xx))*(1.-S(7.,14.,abs(yy-1475.)))*S(78.,94.,zz);
    float cheek=S(47.,60.,xx)*(1.-S(75.,83.,xx))*S(1460.,1485.,yy)*(1.-S(1523.,1533.,yy))*S(33.,50.,zz)*S(.43,.67,c.r);
    base=mix(base,vec3(.818,.539,.476),cheek*.82);
    if(plum<.5) {
     float dark=max(S(1510.,1600.,yy)*(1.-S(5.,62.,zz)),info.x);
     dark=max(dark,info.z*(1.-S(1523.,1548.,yy)));
     hair=max(hair,dark);
     base=mix(base,max(vec3(.011,.008,.009),base*vec3(.155,.158,.157)),hair);
     float jaw=info.y*(1.-S(1414.,1439.,yy));
     base=mix(base,vec3(.719,.493,.443),jaw);
     hair*=1.-jaw;
    }else{
     hair=max(hair,info.x*.97);
     base=mix(base,base*vec3(.85,.73,.64),hair);
     base=mix(base,vec3(.055,.032,.026),info.x*.82);
    }
    skin=(1.-hair)*(1.-eye);
    al=mix(base,ivory,.49*skin*(1.-.94*lip)*S(.52,.75,c.r));
    float chin=(1.-S(1441.,1464.,yy))*S(50.,85.,zz)*skin;
    al=mix(al,ivory,chin*.74);
    al*=1.-vec3(.015,.11,.093)*lip;
    al*=1.-vec3(.008,.09,.074)*gauss(xx-36.,23.)*gauss(yy-1512.,17.)*skin;
    al*=1.+vec3(.11,.09,.09)*eye;
    al=mix(al,al*vec3(.76,.86,.96),hair);
    al*=1.-vec3(.055,.065,.052)*skin;
    occ*=1.-.59*S(1425.,1470.,yy)*S(18.,51.,zz)*(1.-hair);
    shine+=.35*eye*G(h,120.);
 }else if(mat==2||mat==3){
   float limb=mat==3?1.:max(aw,info.x);
   
   float pads=S(81.,122.,z)*(1.-S(31.,47.,y));
   al*=1.-pads*vec3(.009,.035,.017);
   al*=1.-limb*vec3(.006,.043,.032)*gauss(y-803.,22.);
   // Tint the turning form once. Let the actual surface carry the light.
   al*=1.-vec3(.013,.059,.055)*gauss(y-72.,22.)*.69;
   if(y>297.&&y<659.){
     float u=481.-y;
     float local=1.-S(115.,163.,abs(u));
     float depth=sat((z+49.+.28*u)/(104.-.18*u));
     float lateral=x-(62.+.08*u)-(rp.x<0.?3.25:0.);
     float blush=gauss(u+3.,36.)*S(.40,.99,depth);
     float patellar=gauss(u,24.)*S(.61,.98,depth)*gauss(lateral,34.);
     float fold=gauss(u+1.5-.11*lateral,10.)*(1.-S(.022,.22,depth));
     // Broad, warm colour on the kneecap and a single soft contact line.
     al*=1.+vec3(.008,-.053,-.063)*blush-vec3(.009,.027,.021)*gauss(u,56.);
     al*=1.-vec3(.02,.054,.049)*fold;
     occ+=local*(.126-.054*progress)*fold;
     float shelf=S(.34,.72,depth)*(1.-S(.77,.98,depth));
     float centre=gauss(lateral+1.5,22.);
     float tendon=gauss(u-41.,37.)*gauss(lateral,14.)*S(.72,.98,depth);
     float sideBone=gauss(u-1.,16.3)*shelf;
     float roll=gauss(u-18.,11.)*shelf;
     float groove=u+2.-depth*27.+.048*lateral;
     float nick=gauss(groove,7.)*(1.-S(.105,.323,depth));
     float line=gauss(groove,2.3)*(1.-S(.105,.24,depth));
     // One short tapered crease, with soft reflected light from the calf.
     al*=1.+vec3(.047,.025,.017)*sideBone-vec3(.017,.047,.043)*roll;
     al*=1.+.046*tendon-.065*gauss(u-16.,9.)*centre*S(.6,.97,depth);
     al*=1.-vec3(.029,.091,.074)*patellar;
     al*=1.+vec3(.038,.021,.014)*gauss(u-31.,28.)*(1.-S(.17,.49,depth));
     occ+=.135*nick+.155*line;
     float smoothReflex=gauss(u+21.-depth*6.,19.)*gauss(depth-.2,.16);
     float head=gauss(u-34.,20.)*gauss(depth-.23,.19);
     float stretch=gauss(u+2.,34.)*gauss(depth-.48,.17);
     al*=1.+.058*smoothReflex+.061*head;
     al*=1.+vec3(.025,-.016,-.012)*stretch;
     // Increase bounce on the compressed side to retain separation in shade.
     shine+=.026*head+.021*smoothReflex;
     float sheen=gauss(u+4.,25.)*gauss(depth-.73,.14);
     shine+=.028*sheen;
     // A broad softbox reflection and a warmer light returned by the skin.
     float wide=S(-.09,.70,n.y)*S(.08,.62,abs(n.z));
     float glint=G(dot(n,normalize(v+vec3(.25,.9,.4))),19.);
     float warm=gauss(u,48.);
     float bounced=gauss(u-19.,23.)*gauss(depth-.18,.175);
     float rimLigament=gauss(u-14.,12.)*gauss(abs(lateral)-25.,13.)*S(.43,.74,depth);
     al*=1.-vec3(.049,.094,.087)*rimLigament;
     al*=1.+vec3(.04,-.027,-.018)*warm;
     shine+=.046*glint*local+.030*wide*warm+.026*bounced;
     float silk=gauss(u+2.,47.)*gauss(depth-.69,.23)*gauss(u+21.*(depth-.6),24.);
     shine+=.016*silk;
     al*=1.-.078*gauss(depth-.37,.18)*gauss(u-13.,11.)*S(13.,37.,abs(lateral));

     // Local soft occlusion where the hamstring rolls over the head of
     // the calf. Skin coordinates keep the shadow on the tissue in orbit.
     float flank=S(11.,32.,abs(lateral))*(1.-S(.42,.63,depth));
     float rearRoll=gauss(u-3.-(depth-.20)*34.,13.)*gauss(depth-.246,.21)*flank;
     float soleus=gauss(u-84.,42.)*gauss(depth-.32,.17)*flank;
     float hollow=gauss(u-45.,20.)*gauss(depth-.39,.20)*flank;
     occ+=(.21-.052*progress)*rearRoll+.055*hollow;
     al*=1.-vec3(.025,.045,.041)*rearRoll;
     shine+=.020*soleus+.012*head;
     shine+=.032*patellar*G(h,10.)+.02*G(h,14.)*sideBone+.013*tendon;

   }
   occ*=.47+S(620.,825.,y)*.31;
   occ=mix(occ,occ*.44,S(.32,.79,limb));
   occ=mix(occ,.032+occ*.082,S(.56,.92,limb)*(1.-S(1175.,1324.,y)));
   al*=1.-vec3(.02,.079,.066)*S(.32,.79,limb)*max(gauss(y-785.,33.),gauss(y-1100.,33.));
   if(mat==2){
     vec3 c=texture2D(body,tc).rgb;
     float tone=clamp((c.r+c.g*.5)/1.33,.6,1.14);
     float a=anchor.y;
     vec3 dye=texture2D(body,tc,1.65).rgb;
     float blouse=plum*S(1019.,1055.,a)*(1.-S(1375.,1390.,a))*S(-.09,-.008,dye.b-dye.r)*(1.-info.x);
     // Carry the lower ribbing continuously across the original UV seams.
     float binding=y-1143.9-15.8*pow(sat((z-11.)/124.),1.6);
     float feather=max(.49,fwidth(binding)*.65);
     // The original atlas includes the shadow of the old arm in the cloth.
     // Define the armhole by the cut of the garment instead of its colour.
     float band=plum*S(-feather,feather,binding);
     float panel=band*(1.-S(.19,.42,aw));
     float side=S(53.,86.,x);
     float armpit=side*(1.-S(1264.,1302.,y))*(1.-S(30.,57.,z));
     float delta=.597-aw-.32*(1.-S(1208.,1256.,y));
     float bwidth=max(.014,.6*fwidth(delta));
     float lining=S(-bwidth,bwidth,delta);
     blouse=max(blouse,lining*band*armpit);
     blouse*=1.-S(.012,.041,-delta)*(1.-S(1260.,1292.,y));
     blouse=mix(blouse,panel,1.-S(1166.,1189.,y));
     blouse*=(1.-S(135.,163.,x));
     blouse=mix(S(.34,.57,blouse),panel,1.-S(1163.,1178.,y));
     if(y>1052.){
        al=mix(al,al*vec3(1.01,.94,.935)*(.34+tone*.77),.48*S(1052.,1125.,y)*(1.-S(.05,.54,limb)));
        float navel=gauss(x,6.)*gauss(y-1078.,10.)*(1.-limb);
        al*=1.-navel*.24;
        al=mix(al,ivory*vec3(1.,.981,.975),plum*(1.-S(1160.,1194.,y))*S(1096.,1140.,y)*(1.-S(.05,.39,limb)));
        float clothLight=mix(.46+.76*clamp(dot(c,vec3(.5,.9,.2)),.38,1.02),1.06,side*.84);
        al=mix(al,vec3(.451,.385,.595)*clothLight,blouse);
        al*=1.-.12*gauss(delta-.026,.017)*armpit*blouse;
        float stitch=gauss(binding-1.15,1.08)-.64*gauss(binding-2.84,1.35);
        al*=1.-.115*stitch*blouse;
        skin=1.-blouse;
     }
     float cuff=y-772.-.053*(x-84.)-.032*(z-22.);
     float seam=1039.+.065*(41.-z);
     float edgeWidth=max(.52*fwidth(cuff),.19);
     float liner=S(-edgeWidth,edgeWidth,cuff)*(1.-S(seam-1.,seam+1.,y))*(1.-limb);
     al=mix(al,mix(vec3(.017,.016,.019),vec3(.062,.048,.112),plum)*(1.-.21*gauss(cuff-9.,1.05)),liner);
     skin*=1.-liner;
     occ+=.27*liner+.25*S(705.,766.,y)*(1.-S(785.,880.,y))*(1.-limb);
     if(y<114.)al*=vec3(.99,.968,.969)*(1.-.063*gauss(y-21.,16.));
     if((y<48.&&z>89.)||(limb>.65&&y<870.)){
       vec4 bed=limb>.65?manus(refPoint):newPedis(anchor);
       float aa=clamp(fwidth(bed.z)*.55,.035,.46);
       float nm=1.-smoothstep(1.-aa,1.+aa,bed.z);
       float moon=1.-S(.18,.42,length(bed.xy*vec2(.71,1.54)+vec2(0.,1.36)));
       vec3 rose=mix(vec3(.927,.561,.557),vec3(.996,.727,.674),.46*moon+.94*S(.64,.88,bed.y));
       if(limb>.65){
         vec2 local=handPlane(refPoint);
         // Each hinge has its own axis and curvature. Pair a short broken
         // crease with a softer compression line that fades at the sides.
         vec4 ray=vec4(78.,114.,137.,27.4);
         if(local.y>40.) ray=vec4(52.,75.,76.,59.);
         else if(local.y>18.) ray=vec4(78.,114.,137.,27.4);
         else if(local.y>0.) ray=vec4(81.5,119.,145.,8.95);
         else if(local.y> -18.)ray=vec4(77.,112.,139.,-8.9);
         else ray=vec4(71.,99.,119.,-25.);
         float thumb=step(40.,local.y);
         float rel=local.y-ray.w;
         float onBack=S(.26,.90,n.y)*S(6.,12.,refPoint.y);
         float u=local.x-ray.y+(.043*rel-.16*sign(ray.w))*rel;
         u=mix(u,local.x-75.+.56*rel,thumb);
         float w=local.x-ray.z+.026*rel*rel-.055*rel;
         float span=gauss(rel,4.4)*onBack;
         float arc1=u+.11*sin(1.3*rel+.21*ray.x)+.063*sin(2.7*rel);
         float arc2=w-.19*sin(1.47*rel);
         float folds=gauss(arc1-.29,.32)+.65*gauss(arc1+1.52,.26)*gauss(rel+1.2,3.2)+.38*gauss(arc1-1.68,.28)*gauss(rel-1.,3.3);
         folds+=(1.-thumb)*.84*(gauss(arc2-.22,.28)+.54*gauss(arc2+1.3,.23));
         float knuckle=gauss(u,5.8)+.76*gauss(w,4.25)*(1.-thumb)+.86*gauss(local.x-ray.x,9.6);
         float edge=gauss(arc1+.11,.27)+.66*gauss(arc2+.29,.31)*(1.-thumb);
         float aaJoint=1.-S(.38,1.29,fwidth(local.x));
         al*=1.-vec3(.002,.098,.081)*S(5.,14.,refPoint.y)*gauss(rel,8.)*knuckle;
         al*=1.+span*aaJoint*(.066*edge-.132*folds);
         float valley=onBack*(
             gauss(local.x-80.,13.)*gauss(local.y-18.,5.7)+
             gauss(local.x-78.,13.)*gauss(local.y,5.3)+
             gauss(local.x-74.,12.)*gauss(local.y+17.9,5.3)+
             .5*gauss(local.x-59.,13.)*gauss(local.y-37.,6.8));
         al*=1.-vec3(.029,.064,.060)*valley;
         al*=1.+.041*onBack*gauss(rel,3.1)*gauss(local.x-ray.x+15.,22.);
         shine+=.047*knuckle*G(h,13.)*span;
         rose=mix(vec3(.884,.477,.444),vec3(.943,.628,.602),.35+.27*moon+.14*bed.y);
         rose=mix(rose,vec3(.99,.818,.743),S(.799,.916,bed.y+.048*bed.x*bed.x));
         shine+=nm*.155*gauss(bed.x-.31,.15)*gauss(bed.y+.045,.49);
       }
       rose*=1.-.105*bed.z*bed.z;
       al=mix(al,rose,nm);
       shine+=nm*.093*gauss(bed.x+.24,.245)*gauss(bed.y-.11,.69);
       al*=1.-(limb>.65?.178:.122)*gauss(bed.z-1.,.155);
       shine+=nm*(.078*G(h,25.)+.041*G(h2,37.));
     }
   }
 }else if(mat==4||mat==5){
   skin=0.;
   al=vec3(.481,.489,.493);
   float u=tc.x;
   if(mat==5)al*=1.-.115*thread(u,.119,.004);
   float weave=(sin(4.1*rp.x+3.57*y)+sin(3.61*z-5.17*y))*.5;
   al*=1.+(.02*weave+.072*noise)*(1.-S(.3,1.75,length(fwidth(rp))));
   occ*=.77;
 }else if(mat==6||mat==12){
   skin=0.;al=mat==6?vec3(.802,.758,.694):vec3(.77,.465,.165);metal=.54;
 }else if(mat==7){
   skin=0.;float t=tc.x;
   float ribbon=max(max(thread(t,.547,.006),thread(t,.575,.006)),max(thread(t,.941,.006),thread(t,.969,.006)));
   al=vec3(.020,.020,.019)*(.603+.614*tc.y-.28*thread(t,.253,.005)-.19*thread(t,.113,.004));
   al=mix(al,vec3(.914,.896,.86),ribbon);ink=1.;
 }else if(mat==9){
   skin=0.;float t=tc.x;
   float ribbon=thread(t,.972,.0038)+.36*thread(t,.959,.0019);
   al=vec3(.089,.076,.158)*(.95+.094*tc.y-.251*(1.-S(.111,.124,t))-.36*thread(t,.116,.0024));
   al=mix(al,vec3(.427,.388,.56),.67*ribbon);
   al*=1.-.36*info.z;occ*=.63;
 }else if(mat==8||mat==10){
   al=mat==8?vec3(.009,.008,.009):vec3(.028,.02,.054);skin=0.;ink=1.;
 }else if(mat==13){
   al=vec3(.022,.014,.014)*(.91+.095*sin(tc.x*55.)+.044*sin(tc.y*107.));
   hair=1.;skin=0.;occ=min(.43,ao);
 }else if(mat==14){al=info;skin=0.;}
 else if(mat==11){occ*=.68;al*=vec3(.958,.917,.898);}
 // Both halves of the upper neck use one continuous skin and normal field.
 float neck=0.;
 if(upright<.5)if((plum>.5&&(mat==1||mat==2))||(plum<.5&&(mat==1||mat==11))){
   float lat=abs(wp.z+3.);
   float arc=wp.x+(plum>.5?143.:137.)+.012*lat*lat;
   float front=wp.y+.008*lat*lat;
   neck=(1.-S(10.,29.,abs(arc)))*(1.-S(40.,53.,lat))*S(89.,115.,wp.y)*(1.-S(146.,159.,front));
   vec3 shared=normalize(vec3(16.-min(arc,16.),wp.y-92.,wp.z+3.));
   if(plum<.5) shared=normalize(vec3(26.-clamp(arc,-25.,22.),26.+arc,(wp.z+3.)*.78));
   n=normalize(mix(n,shared,neck));
   skin=mix(skin,1.,neck);
   al=mix(al,ivory*vec3(.978,.941,.932),neck);
   occ=mix(occ,.155+.072*gauss(arc+2.,12.),neck);
   d=dot(n,key);f=dot(n,fill);r=dot(n,rim);
   k=S(-.34,1.12,d);m=S(-.32,1.15,f);ed=G(r,2.);
   h=max(0.,dot(n,normalize(v+key)));h2=max(0.,dot(n,normalize(v+rim)));
   fres=G(1.-sat(dot(n,v)),3.);
 }
 vec3 irradiance=mix(vec3(.245,.224,.247),vec3(.428,.416,.461),n.y*.5+.5);
 irradiance+=k*vec3(.726,.698,.679)+m*vec3(.24,.261,.297)+ed*vec3(.588,.626,.69);
 irradiance+=vec3(.044,.047,.044)*(1.-S(-1.,-.11,n.y));
 vec3 rgb=al*irradiance;
 rgb+=vec3(.039,.008,.006)*skin*gauss(d-.09,.48);
 shine+=G(h,22.)*(.009+.025*skin+.022*hair)+G(h2,22.)*(.016+.028*skin+.036*hair);
 shine+=fres*(.013+.073*ed+skin*(.017+.072*ed));
 shine+=metal*(.34*G(h,49.)+.2*G(h2,27.));
 rgb+=shine*(1.-.67*ink)*(1.-.52*hair);
 float proximity=closure*(1.-.62*upright)*(1.-.90*neck);
 float amount=(mat==1?.36:mat==11?.49:mat==7||mat==9?.45:.84);
 // No extra deep crease along the preserved popliteal curve.
 if(mat==2)amount*=.97-.66*gauss(y-477.,127.);
 float contact=amount*proximity;
 rgb*=exp(-vec3(.89,1.10,1.17)*contact-vec3(.86,.97,1.0)*min(.91,occ));
 rgb*=.69+.31*S(0.,49.,wp.y);
 rgb*=.78+.22*S(.05,4.1,wp.y);
 rgb+=vec3(.014,.006,.004)*occ*skin;
 vec3 bright=max(rgb-.7,vec3(0.));
 rgb=min(rgb,vec3(.70))+bright/(1.+3.37*bright);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}
`;function If(t,e,n,i=null){let[s,r,a,l]=new Uint32Array(t,0,4);if(l!==12||a!==7||t.byteLength!==16+88*s+r*4)throw Error("motion file");let o=new Kn,c=new Bo(new Int16Array(t,16,s*16),16);if(["design","texInfo","facial","touch"].forEach((u,f)=>o.setAttribute(u,new Ea(c,4,4*f))),o.setAttribute("position",new Ea(c,3,0)),o.setAttribute("bindPose",new Bt(new Int16Array(t,16+s*32,s*4),4)),i&&i.byteLength!==a*s*8)throw Error("bad pose size");for(let u=0;u<a;u++)o.setAttribute("p"+u,new Bt(new Int16Array(i||t,(i?0:16+s*32)+s*u*8,s*4),4));o.setIndex(new Bt(new Uint32Array(t,16+88*s,r),1)),o.boundingSphere=new $s(new z(280,240,0),1e3);let h=new ln({uniforms:{...e,plum:{value:n?1:0}},side:vn,vertexShader:vw,fragmentShader:yw}),d=new on(o,h);return d.frustumCulled=!1,d}function Vg(t,e){let n=new vs(2080,1040);n.rotateX(-Math.PI/2),n.translate(287,0,0);let i=new ln({uniforms:e,transparent:!0,side:vn,vertexShader:`
 varying vec3 pt;
 void main(){pt=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec3 pt;
 uniform float progress,mode,mirror;
 uniform sampler2D contact,otherContact;uniform float errorMix;
 float shade(vec2 uv,float j){vec2 co=vec2(uv.x,(j+uv.y)/7.);return mix(texture2D(contact,co).r,texture2D(otherContact,co).r,errorMix);}
 void main(){
  vec2 q=pt.xz-vec2(287.,0.);
  vec2 b=abs(q+(mode<1.5?vec2(-86.,0.):mode<2.5?vec2(235.,0.):vec2(0.)))-(mode<1.5?vec2(372.,324.):mode<2.5?vec2(770.,358.):vec2(894.,357.))+36.;
  float d=min(max(b.x,b.y),0.)+length(max(b,vec2(0.)))-36.;
  float aa=max(fwidth(d),.6);
  float edge=1.-smoothstep(-aa,aa,d);
  float bottom=.155*exp(-max(0.,d)*.038);
  vec2 u=clamp(q/vec2(1904.,896.)+.5,vec2(0.),vec2(.999));
  if(mirror<0.)u.y=1.-u.y;
  float t=min(5.999,progress*6.);
  float s=mix(shade(u,floor(t)),shade(u,floor(t)+1.),fract(t));
  vec3 color=mix(vec3(.545,.655,.628),vec3(.368,.516,.505),.56+.39*q.y/360.);
  float stitch=1.-smoothstep(.18,.72+aa,abs(d+10.5));
  color*=1.-.15*stitch+.047*smoothstep(-4.,.0,d);
  float mat=sin(q.x*2.1)*sin(q.y*2.3);
  color*=1.+.023*mat*(1.-smoothstep(.2,1.6,length(fwidth(q))));
  color*=exp(-s*vec3(1.99,1.97,1.92));
  gl_FragColor=vec4(mix(vec3(.092,.087,.074),color,edge),max(edge,bottom));
  #include <colorspace_fragment>
 }`}),s=new on(n,i);s.renderOrder=-1,t.add(s)}function Lf(t){let e=new Ta(new Uint8Array(t),1088,3584,Ko);return e.magFilter=e.minFilter=un,e.needsUpdate=!0,e}var Pr=new Map;async function bw(t){let e=t.endsWith(".json"),n=await fetch("./assets/"+t+(e?"":".pack"));if(!n.ok)throw Error(t);if(e)return n.json();let i=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(t.endsWith(".contact"))return i;let s=/^(gray|sport)\.bin$/.test(t),r=t.includes("err"),a=t.startsWith("gray")?"gray":"sport",l=s?i:await Ji(a+".bin"),[o,c]=new Uint32Array(l,0,2),h=new ArrayBuffer(i.byteLength),d=new Uint8Array(i),u=0;function f(y,T,w=!1){let R=w?new Uint32Array(h,u,y*T):new Uint16Array(h,u,y*T);for(let M=0;M<T;M++){let _=0,S=u+M*y*(w?4:2);for(let L=0,A=M;L<y;L++,A+=T)_=_+(d[S+L]|d[S+y+L]<<8|(w?d[S+y*2+L]<<16|d[S+y*3+L]<<24:0))|0,R[A]=_}return u+=R.byteLength,R}s&&(new Uint8Array(h,0,16).set(d.subarray(0,16)),u=16,f(o,16));let p=t.endsWith("err3.bin"),x=r?p?l:await Ji(t.replace("err","")):null,m=p?16+32*o:0,g=null;for(let y=0;y<7;y++){let T=f(o,4),w=r?new Uint16Array(x,m+y*o*8,o*4):g;if(w)for(let R=0;R<T.length;R++)T[R]+=w[R];g=T}if(s&&f(c,1,!0),u!==i.byteLength)throw Error(t);return h}function Ji(t){return Pr.has(t)||Pr.set(t,bw(t).catch(e=>{throw Pr.delete(t),e})),Pr.get(t)}var Sw=(t,e=0,n=1)=>Math.max(e,Math.min(t,n));function Ss(t,e){let n=Sw(e)*6,i=Math.min(5,Math.floor(n)),s=n-i,r={};for(let[a,l]of Object.entries(t[i]))r[a]=l.map((o,c)=>{let h=t[i+1][a][c],d=t[i-1]?.[a][c]??2*o-h,u=t[i+2]?.[a][c]??2*h-o;return o+.5*s*(h-d+s*(2*d-5*o+4*h-u+s*(3*(o-h)+u-d)))});return r}function Ir(t,e){let n=Ss(t,e),i=s=>[s[0],-s[1]];return{s:i(n.shoulder),h:i(n.hip),k:i(n.rearKnee||n.knee),a:i(n.rearAnkle||n.ankle)}}async function Hg(t){let e=new ka({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0),e.outputColorSpace=wn;let n=new Sr,i=new En(24,1,3,16e3),s=new Bh(i,t);s.rotateSpeed=.56,s.zoomSpeed=.88,s.minDistance=210,s.maxDistance=11700,s.zoomToCursor=!0,s.maxPolarAngle=Math.PI*.499,s.minPolarAngle=.014;let r=new Wo,[a,l]=await Promise.all(["Head.webp","Body.webp"].map(Y=>r.loadAsync("./assets/"+Y)));for(let Y of[a,l])Y.flipY=!1,Y.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),Y.needsUpdate=!0;let o={legArc:{value:0},correction:{value:0},mirror:{value:1},face:{value:a},body:{value:l},progress:{value:1},poseScale:{value:32},upright:{value:0}},c={otherContact:{value:null},errorMix:{value:0},mirror:o.mirror,contact:{value:null},progress:o.progress,mode:{value:3}};Vg(n,c);let h=new vs(1860,1850,1,1);h.rotateY(Math.PI/2),h.translate(-.8,925,0);let d=new on(h,new ln({uniforms:c,depthWrite:!1,transparent:!0,side:vn,vertexShader:`
 varying vec2 p;
 void main(){p=position.zy;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 p;uniform float progress;
 void main(){
   vec2 xy=p-vec2(0.,925.);
   float w=abs(xy.x),fade=1.-smoothstep(795.,930.,w);
   float seam=1.-smoothstep(.3,3.+fwidth(w),abs(mod(w+225.,450.)-225.));
   vec3 color=mix(vec3(.77,.81,.8),vec3(.54,.614,.596),w/930.);
   float y=p.y+progress*230.;
   float ao=exp(-pow(w/202.,2.)-pow(abs(y-1120.)/495.,2.));
   color*=1.-.26*ao-.21*exp(-p.y*.013)-.13*seam;
   gl_FragColor=vec4(color,smoothstep(0.,.2,normalize(cameraPosition-vec3(0.,800.,0.)).x)*fade*(1.-smoothstep(1710.,1850.,p.y)));
   #include <colorspace_fragment>
 }`}));d.renderOrder=-2,n.add(d);let u,f=0,p=0,x="hero",m=1,g=0,y=!1,T=!1,w=null,R=!1,M=null,_=null,S=null,L,A=!0,I={value:0},O={value:0};function D(Y=0){let ee=t.clientWidth,_e=t.clientHeight;if(w)return w[Y];if(!A)return[0,0,ee,_e];let X=f>=3&&ee<645,te=X?26:0;return X?[0,Y*_e/2+te,ee,_e/2-te]:[Y*ee/2,0,ee/2,_e]}function E(){if(!u||!t.clientWidth)return;let Y=t.width/t.clientWidth,ee=t.height/t.clientHeight;e.setScissorTest(!1),e.clear(),e.setScissorTest(!0);for(let _e=0;_e<=(A?1:0);_e++){let[X,te,ae,Se]=D(_e),ce=[Math.round(X*Y),Math.round((t.clientHeight-te-Se)*ee),Math.round(ae*Y),Math.round(Se*ee)],Ue=_e===1&&f===2&&I.value>0&&I.value<1,at=_e===1&&I.value<(Ue?.5:1),Ie=o.progress.value;Ue&&(o.progress.value=Math.abs(I.value*2-1)),O.value=Ue?0:I.value,u.visible=!at,S.visible=at,c.errorMix.value=at?1-O.value:0,S.geometry.setAttribute("p0",at&&O.value>0?u.geometry.getAttribute("p6"):L),e.setViewport(...ce),e.setScissor(...ce),e.render(n,i),o.progress.value=Ie}e.setScissorTest(!1),_?.()}let N=()=>{!R&&!T&&(T=!0,requestAnimationFrame(()=>{T=!1,E()}))};s.addEventListener("change",N);function B(Y="hero",ee={}){if(!f)return;x=Y;let[_e,X,te,ae,Se,ce]=A?[null,[250,806,.39,.116,1350,1970],[60,634,.185,.089,1490,1710],[277,256,-.19,.208,1590,760],[324,468,-.17,.19,1710,1160]][f]:[null,[195,770,1.016,.103,1740,1960],[24,626,.42,.125,1650,1640],[277,246,-.327,.372,1610,789],[350,272,-.236,.307,1750,853]][f],Ue=Y==="front",at=Y==="side",Ie=Y==="far",et=A&&Y==="detail",ut=[null,[463,144,617,387],[120,539,1210,1190],[345,255,989,685],[649,478,1050,1140]][f],je=ee.yaw??(Ue?f<3?1.57:1.27:et?.045:at?0:Ie?Math.PI-te:te),ot=ee.pitch??(at||et?.055:ae);s.target.set(ee.x??(et?ut[0]:_e),ee.y??(et?ut[1]:X),ee.z??0);let Nn=(ee.frame??(et?Math.max(ut[3],ut[2]/m):Math.max(ce,Se/m)))/(2*Math.tan(i.fov*Math.PI/360));i.position.set(Math.sin(je)*Math.cos(ot),Math.sin(ot),Math.cos(je)*Math.cos(ot)).multiplyScalar(Nn).add(s.target),s.update(),E()}function F(){let Y=t.clientWidth,ee=t.clientHeight;if(!Y||!ee)return;let _e=D();m=_e[2]/_e[3],t.parentElement.classList.toggle("stack",A&&_e[2]===Y),i.aspect=m,i.updateProjectionMatrix();let X=Math.min(2,Math.max(1.4,devicePixelRatio),2050/Y,1660/ee);e.setSize(Math.round(Y*X),Math.round(ee*X),!1),f&&!w&&B(x)}new ResizeObserver(F).observe(t),F(),t.addEventListener("dblclick",()=>{w||B()});async function q(Y,ee,_e=1,X=!1){let te=++g,ae=ee+Y,Se=ee+"err"+Y,[ce,Ue,at,Ie,et,ut,je]=await Promise.all([Ji(ee+".bin"),Y===3?null:Ji(ae+".bin"),Ji((Y===3?ee:ae)+".contact"),Ji(ae+".json"),Ji(Se+".bin"),Ji(Se+".contact"),Ji(Se+".json")]);if(te===g){if(u){S.geometry.setAttribute("p0",L);for(let ot of[u,S])n.remove(ot),ot.geometry.dispose(),ot.material.dispose();c.contact.value.dispose(),c.otherContact.value.dispose()}I.value=0,O.value=0,o.legArc.value=Y===4?.3347:0,S=If(ce,{...o,correction:O},ee==="sport",et),n.add(S),L=S.geometry.getAttribute("p0"),c.otherContact.value=Lf(ut),Ie.bad=je,u=If(ce,o,ee==="sport",Ue),n.add(u),c.contact.value=Lf(at),c.mode.value=Y,o.mirror.value=X?-1:1,o.poseScale.value=Y===3?32:16,o.upright.value=+(Y<3),o.progress.value=_e,d.visible=Y===1,f!==Y||y!==X?(f=Y,y=X,x="hero",F()):E(),p=ae;for(let ot of Pr.keys())/\d\.bin/.test(ot)&&!ot.startsWith(ae)&&!ot.startsWith(Se)&&Pr.delete(ot);return Ie}}function G({boxes:Y,pose:ee,u:_e,r:X=0,hand:te=!1,shift:ae=0}){w=Y,A=Y.length===2,m=Y[0][2]/Y[0][3],i.aspect=m,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=-ae,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let[Se,ce,Ue,at,Ie,et]=ee,je=Math.max(et,Ie/m)/(2*Math.tan(i.fov*Math.PI/360)),ot=i.position.clone().sub(s.target),bt=te&&M?ot.length()/M:1;M=je,s.target.set(Se,ce,0),te||ot.set(Math.sin(Ue)*Math.cos(at),Math.sin(at),Math.cos(Ue)*Math.cos(at)),i.position.copy(ot.normalize().multiplyScalar(je*bt)).add(s.target),R=!0,s.update(),R=!1,o.progress.value=_e,I.value=X,E()}function $(Y,ee){let _e=i.position.distanceTo(s.target);i.position.set(Math.sin(Y)*Math.cos(ee),Math.sin(ee),Math.cos(Y)*Math.cos(ee)).multiplyScalar(_e).add(s.target),R=!0,s.update(),R=!1,E()}return{set:q,focus:B,resize:F,rect:D,shoot:G,guide:$,angles:()=>[s.getAzimuthalAngle(),Math.PI/2-s.getPolarAngle()],dual(Y){A=Y,x="hero",F()},fix(Y){I.value=Y,E()},overlay(Y){_=Y},project(Y,ee=0){let _e=new z(...Y);_e.z*=o.mirror.value,_e.project(i);let[X,te,ae,Se]=D(ee);return[X+(_e.x+1)*ae/2,te+(1-_e.y)*Se/2]},show(Y){o.progress.value=Y,E()},zoom(Y){i.position.sub(s.target).multiplyScalar(Y).clampLength(210,11700).add(s.target),s.update(),E()},turn(Y){i.position.sub(s.target).applyAxisAngle(new z(0,1,0),Y).add(s.target),s.update(),E()}}}var Nf=[null,{q:"\u8E72\u4E0B\u65F6\uFF0C\u811A\u8DDF\u8FD8\u8D34\u5730\u5417\uFF1F",good:"\u811A\u8DDF\u8E29\u7A33",bad:"\u811A\u8DDF\u62AC\u8D77",fault:"\u5F80\u4E0B\u8E72\u65F6\uFF0C\u811A\u8DDF\u79BB\u5730\u4E86\u3002",why:"\u53EA\u5269\u524D\u811A\u638C\u6491\u7740\uFF0C\u811A\u4E0B\u66F4\u96BE\u7A33\u4F4F\u3002",how:"\u5148\u8E72\u6D45\u4E00\u70B9\uFF0C\u811A\u8DDF\u4E5F\u8E29\u5B9E\uFF0C\u518D\u6162\u6162\u5F80\u4E0B\u3002"},{q:"\u5F80\u524D\u9001\u7684\u662F\u9ACB\uFF0C\u8FD8\u662F\u80A9\uFF1F",good:"\u4E0A\u8EAB\u76F4\uFF0C\u9ACB\u524D\u79FB",bad:"\u53EA\u5F2F\u8170\uFF0C\u9ACB\u6CA1\u52A8",fault:"\u80A9\u5F80\u524D\u63A2\uFF0C\u9ACB\u8FD8\u505C\u5728\u540E\u819D\u4E0A\u65B9\u3002",why:"\u8170\u5F2F\u4E86\uFF0C\u540E\u817F\u6839\u524D\u4FA7\u5374\u6CA1\u600E\u4E48\u62C9\u5F00\u3002",how:"\u7ACB\u76F4\u4E0A\u8EAB\uFF0C\u540E\u819D\u4E0D\u52A8\uFF0C\u8170\u5E26\u6263\u5F80\u524D\u9001\u3002"},{q:"\u81C0\u6865\uFF0C\u62AC\u5F97\u8D8A\u9AD8\u8D8A\u597D\u5417\uFF1F",good:"\u80A9\u3001\u9ACB\u3001\u819D\u6210\u7EBF",bad:"\u8FC7\u5EA6\u9876\u8170",fault:"\u9ACB\u5DF2\u7ECF\u62AC\u591F\u4E86\uFF0C\u8170\u8FD8\u5728\u5F80\u4E0A\u62F1\u3002",why:"\u7528\u8170\u9876\u8D77\u6765\uFF0C\u81C0\u90E8\u672A\u5FC5\u66F4\u7528\u529B\u3002",how:"\u811A\u638C\u8E29\u7A33\uFF0C\u6536\u7D27\u81C0\u90E8\u3002\u80A9\u3001\u9ACB\u3001\u819D\u5927\u81F4\u6210\u7EBF\u5C31\u505C\u3002"},{q:"\u62AC\u5230\u54EA\u513F\uFF0C\u5C0F\u817F\u521A\u597D\u653E\u5E73\uFF1F",good:"\u5C0F\u817F\u63A5\u8FD1\u6C34\u5E73",bad:"\u811A\u8E1D\u62AC\u592A\u9AD8",fault:"\u5230\u9876\u65F6\u819D\u76D6\u4F38\u5F97\u592A\u5F00\uFF0C\u811A\u8E1D\u9AD8\u8FC7\u819D\u76D6\u3002",why:"\u8FD9\u91CC\u7EC3\u7684\u662F\u5C48\u819D\u505C\u7A33\uFF0C\u811A\u62AC\u5F97\u9AD8\u53CD\u800C\u504F\u79BB\u76EE\u6807\u3002",how:"\u5927\u817F\u671D\u4E0A\uFF0C\u5C0F\u817F\u63A5\u8FD1\u6C34\u5E73\u3002\u521D\u5B66\u53EF\u5355\u817F\u4EA4\u66FF\u3002"}],Mw=(t,e,n)=>t.map((i,s)=>i+(e[s]-i)*n),zh=t=>document.getElementById(t),Df=[0,.095,.21,.85,.755];function ol(t,e,n){let i=Nf[t],s=n>=.999,r=e<.008,a=!n&&e<Df[t],l=(o,c)=>{zh(o).textContent!==c&&(zh(o).textContent=c)};l("leftTitle",(e<.928?"\u76EE\u6807 \xB7 ":"\u6B63\u786E \xB7 ")+i.good),l("rightTitle",s?"\u5DF2\u8C03\u6574 \xB7 "+i.good:r?"\u540C\u4E00\u8D77\u52BF":a?[null,"\u770B\u811A\u8DDF","\u770B\u80A9\u548C\u9ACB","\u7559\u610F\u9ACB\u90E8\u9AD8\u5EA6","\u7559\u610F\u811A\u8E1D\u9AD8\u5EA6"][t]:n>0?t===2?n<.5?"\u5148\u7ACB\u76F4\u4E0A\u8EAB":"\u518D\u628A\u9ACB\u5F80\u524D\u9001":"\u8C03\u6574\u4E2D\u2026":"\u9519\u8BEF \xB7 "+i.bad),l("sign",s?"\u2713":r?"\uFF1D":a?"\xB7":n>0?"\u2192":"\xD7"),zh("badgeR").classList.toggle("ok",s),zh("badgeR").classList.toggle("start",a)}function Wg(t,e,n,i,s,r){let a=Ss(n,s),l=Ss(n.bad,s);i===1&&(a.heel=n.bad[0].heel);for(let o=0;o<2;o++){let T=function(A,I=!1){t.beginPath(),A.map(x).forEach(([O,D],E)=>E?t.lineTo(O,D):t.moveTo(O,D)),t.setLineDash(I?[5,5]:[]),t.strokeStyle="#FFFFFFCF",t.lineWidth=(I?3.3:4.6)*y,t.stroke(),t.strokeStyle=I?"#32443ed9":m,t.lineWidth=(I?1.45:2.5)*y,t.stroke(),t.setLineDash([])},w=function(A,I=4){let[O,D]=x(A);t.beginPath(),t.arc(O,D,I*y,0,Math.PI*2),t.fillStyle=m,t.fill(),t.strokeStyle="white",t.lineWidth=1.55,t.stroke()},R=function(A,I=16){let[O,D]=x(A);t.beginPath(),t.arc(O,D,I*y,0,Math.PI*2),t.fillStyle=g,t.fill(),t.lineWidth=2*y,t.strokeStyle=m,t.stroke()},[c,h,d,u]=e.rect(o),f=o&&i===2&&r>0&&r<1?Ss(r<.5?n.bad:n,Math.abs(r*2-1)):null,p=A=>f?f[A]:o?Mw(l[A],a[A],r):a[A],x=A=>e.project(A,o),m=o&&r<.98?s>=Df[i]?"#d55038":"#637870":"#008565",g=o&&r<.98?s>=Df[i]?"#ee6e4e30":"#52675d24":"#00ac8130",y=Math.max(.74,Math.min(1.08,d/455,u/250));t.save(),t.beginPath(),t.rect(c,h,d,u),t.clip(),t.lineCap="round",t.lineJoin="round";let M=p("ankle"),_=p("knee"),S=p("hip"),L=p("shoulder");if(o&&i===4&&r>0&&r<1&&(M[0]-=(a.ankle[1]-l.ankle[1])*.3347*r*(1-r),M[1]+=(a.ankle[0]-l.ankle[0])*.3347*r*(1-r)),i===1){let A=p("heel"),I=[A[0],1,A[2]];T([[276,1,93],[666,1,93]],!0),A[1]>5&&T([I,A]),R(A,15),w(A,4.6)}else if(i===2){let I=[S[0],S[1],-85],O=[L[0],L[1],-85],D=p("rearKnee");T([[D[0],D[1],D[2]],[D[0],580,D[2]]],!0),T([[S[0],S[1],-85],[S[0],1020,-85]],!0),T([D,I,O]),w(D),w(O),R(I),w(I)}else if(i===3){let A=[...L],I=[..._];A[2]=I[2]=S[2],s>.72&&T([A,I],!0),T([A,S,I]),w(A),w(I),R(S,15),w(S)}else s>.6&&T([[_[0]-42,_[1],_[2]],[_[0]+466,_[1],_[2]]],!0),T([S,_,M]),w(S),w(_),R(M,15),w(M);t.restore()}}var $g=180/Math.PI,ll=(t,e)=>[t[0]-e[0],t[1]-e[1]],Yg=t=>Math.hypot(...t),Ci=(t,e)=>Yg(ll(t,e)),ww=t=>t.map(e=>e/Math.max(1e-7,Yg(t))),Ew=(t,e)=>t[0]*e[1]-t[1]*e[0],jg=(t,e)=>t[0]*e[0]+t[1]*e[1],Uf=(t,e,n)=>{let i=ll(t,e),s=ll(n,e);return Math.atan2(Math.abs(Ew(i,s)),jg(i,s))*$g},Xg=(t,e)=>{let[n,i]=ll(t,e);return Math.atan2(Math.abs(i),Math.abs(n))*$g},Aw=[11,23,25,27],Tw=[null,3,2,0,1],cl=[null,{name:"\u9760\u5899\u534A\u8E72",peak:"\u4E0B\u8E72\u6700\u6DF1",metric:"\u819D\u5173\u8282\u5939\u89D2",hint:"\u4FA7\u5BF9\u955C\u5934\uFF0C\u9732\u51FA\u80A9\u3001\u9ACB\u3001\u819D\u548C\u811A\u8E1D\u3002",focus:"\u770B\u4E0B\u8E72\u65F6\u819D\u76D6\u7684\u5F2F\u66F2\u5E45\u5EA6\u3002",measure:([t,e,n,i])=>Uf(e,n,i),rank:([t,e,n,i])=>-Uf(e,n,i)},{name:"\u534A\u8DEA\u62C9\u4F38",peak:"\u9ACB\u524D\u79FB\u6700\u591A",metric:"\u540E\u817F\u5927\u817F\u4E0E\u7AD6\u76F4\u7EBF\u5939\u89D2",hint:"\u4ECE\u8DEA\u5730\u4E00\u4FA7\u62CD\uFF0C\u540E\u819D\u548C\u540E\u811A\u90FD\u8981\u5165\u955C\u3002",focus:"\u5BF9\u9F50\u540E\u819D\uFF0C\u89C2\u5BDF\u9ACB\u90E8\u5411\u524D\u79FB\u52A8\u7684\u5E45\u5EA6\u3002",measure:([t,e,n])=>90-Xg(e,n),rank:([t,e,n],i)=>i*(e[0]-n[0])/Ci(e,n)},{name:"\u81C0\u6865",peak:"\u62AC\u9ACB\u6700\u9AD8",metric:"\u80A9\u3001\u9ACB\u3001\u819D\u5939\u89D2",hint:"\u624B\u673A\u6A2A\u653E\uFF0C\u4ECE\u4FA7\u9762\u62CD\u5168\u80A9\u3001\u9ACB\u3001\u819D\u548C\u811A\u8E1D\u3002",focus:"\u5BF9\u9F50\u80A9\u90E8\uFF0C\u770B\u770B\u9ACB\u70B9\u4E0E\u80A9\u819D\u8FDE\u7EBF\u7684\u8DDD\u79BB\u3002",measure:([t,e,n])=>Uf(t,e,n),rank:([t,e,n])=>(t[1]-e[1])/Ci(e,t)},{name:"\u4EF0\u5367\u5C48\u819D\u62AC\u817F",peak:"\u62AC\u817F\u6700\u9AD8",metric:"\u5C0F\u817F\u4E0E\u6C34\u5E73\u7EBF\u5939\u89D2",hint:"\u62CD\u6444\u8EAB\u4F53\u4FA7\u9762\uFF0C\u786E\u4FDD\u53CC\u811A\u62AC\u8D77\u65F6\u4E5F\u5728\u753B\u9762\u91CC\u3002",focus:"\u5BF9\u9F50\u9ACB\u90E8\uFF0C\u770B\u770B\u5C0F\u817F\u548C\u5730\u9762\u662F\u5426\u5E73\u884C\u3002",measure:([t,e,n,i])=>Xg(n,i),rank:([t,e,n,i])=>(e[1]-i[1])/(Ci(e,n)+Ci(n,i))}];function Kg(t,e,n,i){let s=Math.min(n,i)*.035,r=null;for(let a of[0,1]){let l=Aw.map(y=>e[y+a]);if(l.some(y=>!y||!Number.isFinite(y.x+y.y)||y.x<0||y.x>n||y.y<0||y.y>i))continue;let o=l.map(y=>y.visibility??0),c=Math.min(...o)*.55+o.reduce((y,T)=>y+T,0)*.45/4;if(Math.min(...o)<.4||c<.55)continue;let h=l.map(y=>[y.x,y.y]),[d,u,f,p]=h,x=[Ci(d,u),Ci(u,f),Ci(f,p)];if(Math.min(...x)<s||Math.max(...x)>Math.min(...x)*3.2)continue;let m=e[12-a];if(m?.visibility>.62&&Ci(d,[m.x,m.y])>x[0]*.76||t<=2&&u[1]-d[1]<x[0]*.7||t===1&&p[1]-f[1]<x[2]*.4||t>=3&&Math.abs(d[0]-u[0])<x[0]*.7||t===3&&(p[1]-f[1]<x[2]*.54||Math.abs(d[1]-p[1])>x[0]*.6)||t===4&&(Math.abs(d[1]-u[1])>x[0]*.48||u[1]-f[1]<x[1]*.25))continue;let g;if(t===1){let y=e[29+a],T=e[31+a],w=y?.visibility>.5&&T?.visibility>.5?T.x-y.x:0;g=Math.sign(Math.abs(w)>s*.3?w:p[0]-u[0]||f[0]-u[0])||1}else if(t===2){if(p[1]>f[1]+Ci(f,p)*.29||f[1]<u[1]+.55*Ci(u,f))continue;g=Math.sign(u[0]-p[0])||1}else g=Math.sign(u[0]-d[0])||1;(!r||c>r.quality)&&(r={pose:h,dir:g,quality:c,side:a,score:cl[t].rank(h,g)})}return r}function qg(t,e=1){return t.slice(1).map((n,i)=>{let[s,r]=ww(ll(n,t[i]));return[s*e,r]})}function Zg(t,e){let n=Array.from({length:101},(a,l)=>{let{s:o,h:c,k:h,a:d}=e(l/100),u=[o,c,h,d];return{chain:u,axes:qg(u)}}),i=[null,[.35,1,.65],[.65,1,.15],[1,1,.35],[.25,1,.9]][t];function s({pose:a,dir:l}){let o=qg(a,l),c=1/0,h=0;return n.forEach(({axes:d},u)=>{let f=o.reduce((p,x,m)=>p+(1-jg(x,d[m]))*i[m],0);f<c&&(c=f,h=u)}),h}function r({pose:a,dir:l},o){let{axes:c}=n[o],h=Tw[t],d=[];d[h]=a[h].slice();for(let u of[-1,1])for(let f=h;f+u>=0&&f+u<a.length;f+=u){let p=f+u,[x,m]=c[Math.min(f,p)],g=Ci(a[f],a[p]);d[p]=[d[f][0]+x*u*g*l,d[f][1]+m*u*g]}return d}return{match:s,project:r}}var Ka=typeof self<"u"?self:{};function x_(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Ka,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Tt(t,e){t=t.split(".");for(var n,i=Ka;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function Lr(){throw Error("Invalid UTF8")}function Jg(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Ff,Rw,Gh=void 0,Cw=typeof TextDecoder<"u",Pw=typeof TextEncoder<"u";function v_(t){if(Pw)t=(Rw||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var Qg=x_(748402147,!0),Iw=x_(1904398745,!1);function e1(){var t=Ka.navigator;return t&&(t=t.userAgent)?t:""}function Su(t){return Su[" "](t),t}Su[" "]=function(){};var y_={},ml=null;function Lw(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function l(c){for(;o<r.length;){let h=r.charAt(o++),d=ml[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}b_();for(var o=0;;){let c=l(-1),h=l(0),d=l(64),u=l(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function b_(){if(!ml){ml={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));y_[n]=i;for(let s=0;s<i.length;s++){let r=i[s];ml[r]===void 0&&(ml[r]=s)}}}}var Dw=typeof Uint8Array<"u",S_=!(e1().indexOf("Trident")!=-1||e1().indexOf("MSIE")!=-1)&&typeof btoa=="function",t1=/[-_.]/g,Nw={"-":"+",_:"/",".":"="};function Uw(t){return Nw[t]||""}function M_(t){if(!S_)return Lw(t);t=t1.test(t)?t.replace(t1,Uw):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function _p(t){return Dw&&t!=null&&t instanceof Uint8Array}var Za={};function xp(t){w_(Za);var e=t.h;return(e=e==null||_p(e)?e:typeof e=="string"?M_(e):null)==null?e:t.h=e}var Fw,ts=class{j(){return new Uint8Array(xp(this)||0)}constructor(t,e){if(w_(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function Gr(){return Fw||=new ts(null,Za)}function w_(t){if(t!==Za)throw Error("illegal external caller")}function E_(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var Ow=void 0;function bl(t){return E_(t=Error(t),"warning"),t}function Ja(t,e){if(t!=null){var n=Ow??={},i=n[t]||0;i>=e||(n[t]=i+1,E_(t=Error(),"incident"),(function(s){Ka.setTimeout(()=>{throw s},0)})(t))}}function Xr(){return typeof BigInt=="function"}var ro=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Ds(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var or,kw=Ds("jas",void 0,!0),n1=Ds(void 0,"0di"),hl=Ds(void 0,"1oa"),ns=Ds(void 0,Symbol()),Bw=Ds(void 0,"0ub"),zw=Ds(void 0,"0ubs"),qf=Ds(void 0,"0ubsb"),Gw=Ds(void 0,"0actk"),A_=Ds("m_m","Oa",!0),T_={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},R_=Object.defineProperties,Re=ro?kw:"Fa",i1=[];function Al(t,e){ro||Re in t||R_(t,T_),t[Re]|=e}function jt(t,e){ro||Re in t||R_(t,T_),t[Re]=e}function ao(t){return Al(t,34),t}function Sl(t){return Al(t,8192),t}function vp(t,e){return 2&e&&(t|=2),1|t}jt(i1,7),or=Object.freeze(i1);var C_={};function Qa(t){return t!=null&&t[A_]===C_}function Cn(t,e){return e===void 0?t.j!==Vr&&!!(2&t.B[Re]):!!(2&e)&&t.j!==Vr}var Vr={};function Mu(t,e){if(t!=null){if(typeof t=="string")t=t?new ts(t,Za):Gr();else if(!(t instanceof ts))if(_p(t))t=t.length?new ts(new Uint8Array(t),Za):Gr();else{if(!e)throw Error();t=void 0}}return t}var eu=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function P_(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let l in t)!isNaN(l)&&n(+l,t[l])}}Object.freeze({});var Vw={};function lr(t){return 128&t?Vw:void 0}function wu(t){return t.Na=!0,t}var Hw=wu(t=>typeof t=="number"),s1=wu(t=>typeof t=="string"),Ww=wu(t=>typeof t=="boolean"),Eu=typeof Ka.BigInt=="function"&&typeof Ka.BigInt(0)=="bigint";function Ot(t){var e=t;if(s1(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(Hw(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Eu?BigInt(t):t=Ww(t)?t?"1":"0":s1(t)?t.trim()||"0":String(t)}var $f=wu(t=>Eu?t>=qw&&t<=Yw:t[0]==="-"?r1(t,Xw):r1(t,$w)),Xw=Number.MIN_SAFE_INTEGER.toString(),qw=Eu?BigInt(Number.MIN_SAFE_INTEGER):void 0,$w=Number.MAX_SAFE_INTEGER.toString(),Yw=Eu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function r1(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}var I_,jw=typeof Uint8Array.prototype.slice=="function";function qr(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?bp(s,t,e,n):e.call(n,s,t)}function yp(t){var e=I_||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function L_(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Hr(t,e)}function Kw(t,e){return Ot(Xr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Hr(t,e))}function Zw(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=L_(t,e))=="number"?n?-t:t:n?"-"+t:t}function D_(t,e){return Xr()?Ot(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Ot(Au(t,e))}function Hr(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Xr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+a1(n)+a1(t));return n}function a1(t){return t=String(t),"0000000".slice(t.length)+t}function Au(t,e){return 2147483648&e?Xr()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+bp(t,e,Hr):Hr(t,e)}function $r(t,e,n){if(t.length<16)return qr(Number(t),e,n);if(Xr())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let l=0+i,o=(a-i)%6+i;o<=a;l=o,o+=6)r*=1e6,(s=1e6*s+Number(t.slice(l,o)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?bp(s,r,e,n):e.call(n,s,r)}function bp(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function Pi(t){return Array.prototype.slice.call(t)}function N_(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}var Ur=typeof BigInt=="function"?BigInt.asIntN:void 0,gl=typeof BigInt=="function"?BigInt.asUintN:void 0,Ii=Number.isSafeInteger,Tl=Number.isFinite,cr=Math.trunc,Jw=Ot(0);function Yf(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function ei(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function tu(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var Qw=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function oo(t){switch(typeof t){case"bigint":return!0;case"number":return Tl(t);case"string":return Qw.test(t);default:return!1}}function Ps(t){if(t!=null){if(!Tl(t))throw bl("enum");t|=0}return t}function Yr(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Tl(t)?0|t:void 0}function U_(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Tl(t)?t>>>0:void 0}function F_(t,e){if(e??=1024,!oo(t))throw bl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return nu(t);case"bigint":return String(Ur(64,t));default:return jf(t)}case 1024:switch(n){case"string":return z_(t);case"bigint":return Ot(Ur(64,t));default:return Ot(Ii(t)?t:jf(t))}case 0:switch(n){case"string":return nu(t);case"bigint":return Ot(Ur(64,t));default:return Sp(t)}default:return N_(e)}}function Of(t){return t==null?t:F_(t)}function O_(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function k_(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Sp(t){return t=cr(t),Ii(t)?t:qr(t,Zw)}function B_(t){return(t=cr(t))>=0&&Ii(t)?t:qr(t,L_)}function jf(t){return t=cr(t),Ii(t)?String(t):qr(t,Au)}function o1(t){return(t=cr(t))>=0&&Ii(t)?String(t):qr(t,Hr)}function nu(t){var e=cr(Number(t));return Ii(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),k_(t)?t:$r(t,Au))}function z_(t){var e=cr(Number(t));return Ii(e)?Ot(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Xr()?Ot(Ur(64,BigInt(t))):Ot(k_(t)?t:$r(t,Au)))}function Kf(t){var e=cr(Number(t));return Ii(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),O_(t)?t:$r(t,Hr))}function iu(t){var e=typeof t;return t==null?t:e==="bigint"?Ot(Ur(64,t)):oo(t)?e==="string"?z_(t):Ot(Ii(t)?t:jf(t)):void 0}function Mp(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Ot(Ur(64,t));if(oo(t)){if(e==="string")return nu(t);if(e==="number")return Sp(t)}}function G_(t){if(t==null||typeof t=="string"||t instanceof ts)return t}function V_(t){if(typeof t!="string")throw Error();return t}function Ts(t){if(t!=null&&typeof t!="string")throw Error();return t}function fn(t){return t==null||typeof t=="string"?t:void 0}function wp(t,e,n,i){return Qa(t)?t:Array.isArray(t)?((i=(n=0|t[Re])|32&i|2&i)!==n&&jt(t,i),new e(t)):(n?2&i?((t=e[n1])||(ao((t=new e).B),t=e[n1]=t),e=t):e=new e:e=void 0,e)}function eE(t,e,n){return e?F_(t,1024):iu(t)??(n?Jw:void 0)}function tE(t){return t}var nE={},iE=(function(){try{return Su(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),xl=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},sE=iE?(Object.setPrototypeOf(xl.prototype,Map.prototype),Object.defineProperties(xl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),xl):class extends Map{constructor(){super()}};function l1(t){return t}function kf(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var rE,Is=class extends sE{constructor(t,e,n=l1,i=l1){super(),this.N=0|t[Re],this.P=e,this.aa=n,this.pa=this.P?aE:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),l=r[1];e?l===void 0&&(l=null):l=i(r[1],!1,!0,void 0,void 0,this.N),super.set(a,l)}}da(t){return Sl(Array.from(super.entries(),t))}clear(){kf(this),super.clear()}delete(t){return kf(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new eu(t,oE,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new eu(t,Is.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return kf(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function aE(t,e,n,i,s,r){return t=wp(t,i,n,r),s&&(t=Ap(t)),t}function oE(t){return[t,this.get(t)]}function c1(){return rE||=new Is(ao([]),void 0,void 0,void 0,nE)}function Tu(t){return ns?t[ns]:void 0}function su(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Is.prototype.toJSON=void 0;var lE,cE,hE,Zf=class{};function uE(t,e){e<100||Ja(zw,1)}function Ru(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=ns;!s&&ro&&a&&(r=t[a])&&su(r,uE),a=[];var l=t.length;r=4294967295;var o=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var d=l&&t[l-1];d!=null&&typeof d=="object"&&d.constructor===Object?r=--l:d=void 0,!c||128&e||s||(o=!0,r=(lE??tE)(r-h,h,t,d,void 0)+h)}e=void 0;for(var u=0;u<l;u++){let f=t[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=r){let p=u-h;(e??={})[p]=f}else a[u]=f}if(d)for(let f in d){if((l=d[f])==null||(l=n(l,i))==null)continue;let p;u=+f,c&&!Number.isNaN(u)&&(p=u+h)<r?a[p]=l:(e??={})[f]=l}return e&&(o?a.push(e):a[r]=e),s&&(n=ns)&&(t=Tu(t))&&t instanceof Zf&&(a[n]=(function(f){var p=new Zf;return su(f,(x,m,g)=>{p[m]=Pi(g)}),p.h=f.h,p})(t)),a}function dE(t){return t[0]=Ml(t[0]),t[1]=Ml(t[1]),t}function Ml(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return $f(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Re];return t.length===0&&1&e?void 0:Ru(t,e,Ml)}if(Qa(t))return H_(t);if(t instanceof ts){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(S_){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),b_(),n=y_[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],l=e[c+2],o=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|l>>6],l=n[63&l],i[h++]=o+r+a+l}switch(o=0,l=s,e.length-c){case 2:l=n[(15&(o=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|o>>4]+l+s}e=i.join("")}t=t.h=e}return t}return t instanceof Is?t=t.size!==0?t.da(dE):void 0:void 0}return t}function H_(t){return Ru(t=t.B,0|t[Re],Ml)}function Fr(t,e){return W_(t,e[0],e[1])}function W_(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Re],Qg&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Qg)throw Error("carr");Ja(Gw,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&jt(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let o=n[a];if(o!=null&&typeof o=="object"&&o.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var l in o)(r=+l)<a&&(n[r+e]=o[l],delete o[l]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((l=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&l)<<14}}}return jt(t,64|s|i),t}function fE(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Re];return t.length===0&&1&n?void 0:h1(t,n,e)}if(Qa(t))return u1(t);if(t instanceof Is){if(2&(e=t.N))return t;if(!t.size)return;if(n=ao(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:Qa(s)?u1(s):Array.isArray(s)?h1(s,0|s[Re],!!(32&e)):void 0,i[1]=s}return n}return t instanceof ts?t:void 0}function h1(t,e,n){return 2&e||(!n||4096&e||16&e?t=lo(t,e,!1,n&&!(16&e)):(Al(t,34),4&e&&Object.freeze(t))),t}function Ep(t,e,n){return t=new t.constructor(e),n&&(t.j=Vr),t.o=Vr,t}function u1(t){var e=t.B,n=0|e[Re];return Cn(t,n)?t:Tp(t,e,n)?Ep(t,e):lo(e,n)}function X_(t){var e=t.B,n=0|e[Re];return Tp(t,e,n)?Ep(t,e,!0):new t.constructor(lo(e,n,!1))}function lo(t,e,n,i){return i??=!!(34&e),t=Ru(t,e,fE,i),i=32,n&&(i|=2),jt(t,e=16769217&e|i),t}function Ap(t){var e=t.B,n=0|e[Re];return Cn(t,n)?Tp(t,e,n)?Ep(t,e,!0):new t.constructor(lo(e,n,!1)):t}function co(t){if(t.j!==Vr)return!1;var e=t.B;return Al(e=lo(e,0|e[Re]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function jr(t){if(!co(t)&&Cn(t,0|t.B[Re]))throw Error()}function hr(t,e){e===void 0&&(e=0|t[Re]),32&e&&!(4096&e)&&jt(t,4096|e)}function Tp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(jt(e,2|n),t.j=Vr,!0)}var q_=Ot(0),nr={};function Lt(t,e,n,i){if((e=is(t.B,e,void 0,i))!==null||n&&t.o!==Vr)return e}function is(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var l=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return l?a[e]=i:t[s]=i,i}return n}}function $e(t,e,n,i){jr(t);var s=t.B;return Yt(s,0|s[Re],e,n,i),t}function Yt(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let l=t[a];if(l!=null&&typeof l=="object"&&l.constructor===Object)return l[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Re])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function $_(t,e){return Qa(t=is(t.B,e))||Array.isArray(t)}function Y_(t,e,n){return $_(t,e=J_(t,n)===e?e:-1)}function Dr(t,e,n,i,s){var r=t.B,a=0|r[Re];i=i&&i!==4?i!==1&&(t?Cn(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&co(t)&&(a=0|(r=t.B)[Re]);var l=(t=Rp(r,e))===or?7:0|t[Re],o=vp(l,a),c=!(4&o);if(c){let h=0,d=0;for(;h<t.length;h++){let u=n(t[h]);u!=null&&(t[d++]=u)}d<h&&(t.length=d),n=-513&o|4,o=n&=-1025,o&=-4097}return o!==l&&(jt(t,o),2&o&&Object.freeze(t)),j_(t,o,r,a,e,i,c,s)}function j_(t,e,n,i,s,r,a,l){var o=e,c=eo(e);return c&&r===2&&(t=Pi(t),o=0,e=Or(e,i),i=Yt(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==o&&jt(t,e),Object.freeze(t)):(l||(e|=16),e!==o&&jt(t,e))),2&e||!(4096&e||16&e)||hr(n,i),t}function Rp(t,e,n){return t=is(t,e,n),Array.isArray(t)?t:or}function eo(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function K_(t){return Mu(t,!0)}function Z_(t){t=Pi(t);for(let e=0;e<t.length;e++){let n=t[e]=Pi(t[e]);Array.isArray(n[1])&&(n[1]=ao(n[1]))}return Sl(t)}function Xa(t,e,n,i){jr(t),Yt(t=t.B,0|t[Re],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function ur(t,e,n){if(2&e)throw Error();var i=lr(e),s=Rp(t,n,i),r=s===or?7:0|s[Re],a=vp(r,e);return(2&a||eo(a)||16&a)&&(a===r||eo(a)||jt(s,a),s=Pi(s),r=0,a=Or(a,e),Yt(t,e,n,s,i)),(a&=-1549)!==r&&jt(s,a),s}function J_(t,e){return Pp(Cp(t=t.B),t,void 0,e)}function Cp(t){if(ro)return t[hl]??(t[hl]=new Map);if(hl in t)return t[hl];var e=new Map;return Object.defineProperty(t,hl,{value:e}),e}function Q_(t,e,n,i,s){var r=Cp(t),a=Pp(r,t,e,n,s);return a!==i&&(a&&(e=Yt(t,e,a,void 0,s)),r.set(n,i)),e}function Pp(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let l=i[a];is(e,l,s)!=null&&(r!==0&&(n=Yt(e,n,r,void 0,s)),r=l)}return t.set(i,r),r}function Ip(t,e,n){var i=0|t[Re],s=lr(i),r=is(t,n,s);if(Qa(r)){if(!Cn(r))return co(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&ao(a));if(a){let l=0|a[Re];2&l&&(a=lo(a,l))}return(a=Fr(a,e))!==r&&Yt(t,i,n,a,s),a}function pE(t,e,n,i,s){var r=!1;if(i=(function(a,l,o,c){return is(a,l,o,c)})(t,i,s,a=>{var l=wp(a,n,!1,e);return r=l!==a&&l!=null,l}),i!=null)return r&&!Cn(i)&&hr(t,e),i}function gt(t,e,n,i){var s=t.B,r=0|s[Re];if((e=pE(s,r,e,n,i))==null)return e;if(!Cn(t,r=0|s[Re])){let a=Ap(e);a!==e&&(co(t)&&(r=0|(s=t.B)[Re]),hr(s,r=Yt(s,r,n,e=a,i)))}return e}function ex(t,e,n,i,s,r,a,l){r=r&&r!==4?r!==1&&(t?Cn(t,n):2&n)?1:r:4,a=!!a||r===3;var o=!!l&&!(t?Cn(t,n):2&n);(r===2||o)&&t&&co(t)&&(n=0|(e=t.B)[Re]);var c=(t=Rp(e,s))===or?7:0|t[Re],h=vp(c,n);if(l=!(4&h)){var d=t,u=n;let f=!!(2&h);f&&(u|=2);let p=!f,x=!0,m=0,g=0;for(;m<d.length;m++){let y=wp(d[m],i,!1,u);if(y instanceof i){if(!f){let T=Cn(y);p&&=!T,x&&=T}d[g++]=y}}g<m&&(d.length=g),h|=4,h=x?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(jt(t,h),2&h&&Object.freeze(t)),o&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(eo(h)&&(t=Pi(t),h=Or(h,n),n=Yt(e,n,s,t)),i=t,o=h,c=0;c<i.length;c++)(d=i[c])!==(h=Ap(d))&&(i[c]=h);o|=8,jt(t,h=o=i.length?4096|o:-4097&o)}return j_(t,h,e,n,s,r,l,a)}function Kr(t,e,n){var i=t.B;return ex(t,i,0|i[Re],e,n,void 0,!1,!0)}function tx(t){return t==null&&(t=void 0),t}function Oe(t,e,n,i,s){return $e(t,n,i=tx(i),s),i&&!Cn(i)&&hr(t.B),t}function Rs(t,e,n,i){e:{var s=i=tx(i);jr(t);let r=t.B,a=0|r[Re];if(s==null){let l=Cp(r);if(Pp(l,r,a,n)!==e)break e;l.set(n,0)}else a=Q_(r,a,n,e);Yt(r,a,e,s)}return i&&!Cn(i)&&hr(t.B),t}function Jf(t,e,n){jr(t);var i=t.B,s=0|i[Re];if(n==null)Yt(i,s,e);else{var r=n===or?7:0|n[Re],a=r,l=eo(r),o=l||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];l||(d=Cn(d),c&&=!d,h&&=d)}l||(r=c?13:5,r=h?-4097&r:4096|r),o&&r===a||(n=Pi(n),a=0,r=Or(r,s)),r!==a&&jt(n,r),s=Yt(i,s,e,n),2&r||!(4096&r||16&r)||hr(i,s)}return t}function Or(t,e){return-273&(2&e?2|t:-3&t)}function ru(t,e,n,i){jr(t);var s=t.B;t=ex(t,s,0|s[Re],n,e,2,!0),i=i??new n,t.push(i),e=n=t===or?7:0|t[Re],(i=Cn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&jt(t,n),i||hr(s)}function fi(t,e,n){return Yr(Lt(t,e,n))}function Rn(t,e){return Lt(t,e,void 0,ei)??0}function Qf(t,e,n,i){return gt(t,e,n=J_(t,i)===n?n:-1,void 0)}function Li(t,e,n){if(n!=null){if(typeof n!="number"||!Tl(n))throw bl("int32");n|=0}$e(t,e,n)}function qh(t,e,n){return $e(t,e,n==null?n:(function(i){if(r??=1024,!oo(i))throw bl("uint64");var s=typeof i;switch(r){case 512:switch(s){case"string":return Kf(i);case"bigint":return String(gl(64,i));default:return o1(i)}case 1024:switch(s){case"string":var r=cr(Number(i));return Ii(r)&&r>=0?i=Ot(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),i=Xr()?Ot(gl(64,BigInt(i))):Ot(O_(i)?i:$r(i,Hr))),i;case"bigint":return Ot(gl(64,i));default:return Ot(i>=0&&Ii(i)?i:o1(i))}case 0:switch(s){case"string":return Kf(i);case"bigint":return Ot(gl(64,i));default:return B_(i)}default:return N_(r)}})(n))}function Ne(t,e,n){$e(t,e,n==null?n:Yf(n))}function pi(t,e,n){Xa(t,e,Ts(n),"")}function au(t,e,n){{jr(t);let a=t.B,l=0|a[Re];if(n==null)Yt(a,l,e);else{var i=t=n===or?7:0|n[Re],s=eo(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=Pi(n),i=0,t=Or(t,l),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let o=n[s],c=V_(o);Object.is(o,c)||(r&&(n=Pi(n),i=0,t=Or(t,l),r=!1),n[s]=c)}t!==i&&(r&&(n=Pi(n),t=Or(t,l)),jt(n,t)),Yt(a,l,e,n)}}}function Cu(t,e,n){jr(t),Dr(t,e,fn,2,!0).push(V_(n))}var Va=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function Pu(t,e){if(typeof t=="string")return new Va(M_(t),e);if(Array.isArray(t))return new Va(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Va(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Va(t,!1);if(t.constructor===ts)return e=xp(t)||new Uint8Array(0),new Va(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Va(t,!1);throw Error()}function Lp(t,e){var n=0,i=0,s=0,r=t.j,a=t.h;do{var l=r[a++];n|=(127&l)<<s,s+=7}while(s<32&&128&l);if(s>32)for(i|=(127&l)>>4,s=3;s<32&&128&l;s+=7)i|=(127&(l=r[a++]))<<s;if(kr(t,a),!(128&l))return e(n>>>0,i>>>0);throw Error()}function Dp(t){for(var e=0,n=t.h,i=n+10,s=t.j;n<i;){let r=s[n++];if(e|=r,!(128&r))return kr(t,n),!!(127&e)}throw Error()}function Ls(t){return nx(t,!1)}function nx(t,e){var n=t.j,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return kr(t,i),r}function ss(t){return Ls(t)>>>0}function ou(t){return Lp(t,D_)}function ep(t){var e=t.j,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],kr(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function lu(t){var e=ep(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function mE(t){return Ls(t)}function kr(t,e){if(t.h=e,e>t.i)throw Error()}function ix(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function sx(t,e){if(e==0)return Gr();var n=ix(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):jw?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Gr():new ts(n,Za)}var gE=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:s=!1}={}){this.fa=i,this.oa=s,t&&(t=Pu(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},d1=[],to=0;function rx(t,e,n,i){if(cu.length){let s=cu.pop();return s.C(i),s.h.init(t,e,n,i),s}return new _E(t,e,n,i)}function ax(t){t.h.clear(),t.i=-1,t.j=-1,cu.length<100&&cu.push(t)}function ox(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=Iw?nx(t.h,!0)>>>0:ss(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function $h(t){try{switch(t.j){case 0:t.j!=0?$h(t):Dp(t.h);break;case 1:var e=t.h;kr(e,e.h+8);break;case 2:if(t.j!=2)$h(t);else{var n=ss(t.h),i=t.h;kr(i,i.h+n)}break;case 5:var s=t.h;kr(s,s.h+4);break;case 3:lx();let r=t.i;try{for(;;){if(!ox(t))throw Error();if(t.j==4){if(t.i!=r)throw Error();break}$h(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{to>0&&to--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function lx(){if(to>=100)throw new SyntaxError;to++}function Rl(t,e,n){var i=t.h.i,s=ss(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.i=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.i=i,e}function Np(t){var e=ss(t.h),n=ix(t=t.h,e);if(t=t.j,Cw){var i,s=t;(i=Ff)||(i=Ff=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(l){if(Gh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Gh=!0}catch{Gh=!1}}throw!Gh&&(Ff=void 0),l}}else{e=(r=n)+e,n=[];let l,o=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?Lr():(l=t[r++],a<194||(192&l)!=128?(r--,Lr()):n.push((31&a)<<6|63&l)):a<240?r>=e-1?Lr():(l=t[r++],(192&l)!=128||a===224&&l<160||a===237&&l>=160||(192&(i=t[r++]))!=128?(r--,Lr()):n.push((15&a)<<12|(63&l)<<6|63&i)):a<=244?r>=e-2?Lr():(l=t[r++],(192&l)!=128||l-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,Lr()):(a=(7&a)<<18|(63&l)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Lr(),n.length>=8192&&(o=Jg(o,n),n.length=0)}r=Jg(o,n)}return r}function Up(t){var e=ss(t.h);return sx(t.h,e)}function Cl(t,e,n){var i=ss(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var _E=class{constructor(t,e,n,i){if(d1.length){let s=d1.pop();s.init(t,e,n,i),t=s}else t=new gE(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},cu=[];function xE(t,e){return new hu(t,e)}function vE(t,e){return new uu(t,e)}function yE(t){return new hu(4294967295&t,Math.floor(t/4294967296))}var bE,hu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function SE(t){return new uu(4294967295&t,Math.floor(t/4294967296))}var ME,f1,p1,m1,Bf,g1,ul,Vh,uu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function cx(t,e,n){return typeof BigInt64Array<"u"?(ul||(ul=new BigInt64Array(1),Vh=new Uint32Array(ul.buffer),ul[0]=BigInt(1),g1=Vh[0]===1),ul[0]=t,new e(Vh[t=g1?0:1],Vh[1-t])):(Bf||(f1=BigInt(Number.MIN_SAFE_INTEGER),p1=BigInt(Number.MAX_SAFE_INTEGER),m1=BigInt(4294967295),Bf=BigInt(32)),t>=f1&&t<=p1?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&m1),Number(t>>Bf))))}function rr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function wl(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function ho(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Pl(t,e){if(e>=0)ho(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var wE=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function hx(t,e){rr(this,t,e)}function EE(t,e){var n=e>>31;rr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function no(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function In(t,e,n){ho(t.h,8*e+n)}function Fp(t,e){return In(t,e,2),e=t.h.end(),no(t,e),e.push(t.j),e}function Op(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function ux(t,e,n){if(n!=null)switch(In(t,e,0),typeof n){case"number":qr(n,hx,t.h);break;case"bigint":e=cx(n,uu,SE),rr(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?$r(n,vE):null:ME||=new uu(0,0),rr(t.h,e.j,e.h)}}function Il(t,e,n){In(t,e,2),ho(t.h,n.length),no(t,t.h.end()),no(t,n)}function du(t,e,n,i){n!=null&&(e=Fp(t,e),i(n,t),Op(t,e))}var AE=class{constructor(){this.i=[],this.j=0,this.h=new wE}};function gi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var kp=gi(),dx=gi(),Bp=gi(),Iu=gi(),zp=gi(),Lu=gi(),TE=gi(),RE=gi(),Du=gi(),CE=gi(),Nu=gi(),Gp=gi();function Ns(t,e,n){var i=t.B;ns&&ns in i&&(i=i[ns])&&delete i[e.h],i=lr(0|t.B[Re]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}var Me=class{constructor(t,e){this.B=W_(t,e,void 0,2048)}toJSON(){return H_(this)}v(){var t=SA,e=this.B,n=t.h,i=ns;return ro&&i&&e[i]?.[n]!=null&&Ja(Bw,3),e=lr(0|this.B[Re]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};Me.prototype[A_]=C_,Me.prototype.toString=function(){return this.B.toString()};var uo=class{constructor(t,e,n){this.h=t,this.j=e,t=kp,this.i=!!t&&n===t||!1}};function Uu(t,e){return new uo(t,e,kp)}function fx(t,e,n,i,s){du(t,n,_x(e,i),s)}var px,mx,PE=Uu(function(t,e,n,i,s){return t.j===2&&(Rl(t,Ip(e,i,n),s),!0)},fx),IE=Uu(function(t,e,n,i,s){return t.j===2&&(Rl(t,Ip(e,i,n),s),!0)},fx),Fu=Symbol(),Ou=Symbol(),tp=Symbol(),_1=Symbol(),x1=Symbol();function Zr(t,e,n,i){var s=i[t];if(s)return s;(s={}).Ca=i,s.ba=(function(d){switch(typeof d){case"boolean":return cE||=[0,void 0,!0];case"number":return d>0?void 0:d===0?hE||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.va=!0,px??=r,mx??=i[a+1],r=i[a+=2]));for(var l={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var o=0;o<r.length;o++)l[r[o]]=r;r=i[++a]}for(o=1;r!==void 0;){let d;typeof r=="number"&&(o+=r,r=i[++a]);var c=void 0;if(r instanceof uo?d=r:(d=PE,a--),d?.i){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=o+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);o<h;o++){let u=l[o];c?n(s,o,d,c,u):e(s,o,d,u)}}return i[t]=s}function gx(t){return Array.isArray(t)?t[0]instanceof uo?t:[IE,t]:[t,void 0]}function _x(t,e){return t instanceof Me?t.B:Array.isArray(t)?Fr(t,e):void 0}function Vp(t,e,n,i){var s=n.h;t[e]=i?(r,a,l)=>s(r,a,l,i):s}function Hp(t,e,n,i,s){var r,a,l=n.h;t[e]=(o,c,h)=>l(o,c,h,a||=Zr(Ou,Vp,Hp,i).ba,r||=Wp(i),s)}function Wp(t){var e=t[tp];if(e!=null)return e;var n=Zr(Ou,Vp,Hp,t);return e=n.va?(i,s)=>px(i,s,n):(i,s)=>{e:{lx();try{for(;ox(s)&&s.j!=4;){let u=s.i,f=n[u];if(f==null){let p=n.extensions;if(p){let x=p[u];if(x){let m=DE(x);m!=null&&(f=n[u]=m)}}}if(f==null||!f(s,i,u)){var r=s;let p=r.o;if($h(r),r.ua)var a=void 0;else{let x=r.h.h-p;r.h.h=p,a=sx(r.h,x)}r=void 0;var l=i,o=u,c=a;c&&((r=l[ns]??(l[ns]=new Zf))[o]??(r[o]=[])).push(c)}}let d=Tu(i);d&&(d.h=n.Ca[x1]);var h=!0;break e}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{to>0&&to--}h=void 0}return h},t[tp]=e,t[x1]=LE.bind(t),e}function LE(t,e,n,i){var s=this[Ou],r=this[tp],a=Fr(void 0,s.ba),l=Tu(t);if(l){var o=!1,c=s.extensions;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=rx(f);try{o=!0,r(a,h)}finally{ax(h)}}else i?.(t,d,u)},e==null)su(l,s);else if(l!=null){let h=l[e];h&&s(l,e,h)}if(o){let h=0|t[Re];if(2&h&&2048&h&&!n?.Qa)throw Error();let d=lr(h),u=(f,p)=>{if(is(t,f,d)!=null){if(n?.Pa===1)return;throw Error()}p!=null&&(h=Yt(t,h,f,p,d)),delete l[f]};e==null?P_(a,0|a[Re],(f,p)=>{u(f,p)}):u(e,is(a,e,d))}}}}function DE(t){var e=(t=gx(t))[0].h;if(t=t[1]){let n=Wp(t),i=Zr(Ou,Vp,Hp,t).ba;return(s,r,a)=>e(s,r,a,i,n)}return e}function ku(t,e,n){t[e]=n.j}function Bu(t,e,n,i){var s,r,a=n.j;t[e]=(l,o,c)=>a(l,o,c,r||=Zr(Fu,ku,Bu,i).ba,s||=xx(i))}function xx(t){var e=t[_1];if(!e){let n=Zr(Fu,ku,Bu,t);e=(i,s)=>vx(i,s,n),t[_1]=e}return e}function vx(t,e,n){P_(t,0|t[Re],(i,s)=>{if(s!=null){var r=(function(a,l){var o=a[l];if(o)return o;if((o=a.extensions)&&(o=o[l])){var c=(o=gx(o))[0].j;if(o=o[1]){let h=xx(o),d=Zr(Fu,ku,Bu,o).ba;o=a.va?mx(d,h):(u,f,p)=>c(u,f,p,d,h)}else o=c;return a[l]=o}})(n,i);r?r(e,s,i):i<500||Ja(qf,3)}}),(t=Tu(t))&&su(t,(i,s,r)=>{for(no(e,e.h.end()),i=0;i<r.length;i++)no(e,xp(r[i])||new Uint8Array(0))})}var NE=Ot(0);function Us(t,e,n){if(Array.isArray(e)){var i=0|e[Re];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&jt(e,t),n&&2&t&&Object.freeze(e),e}}var yx=(t,e)=>{var n=new AE;vx(t.B,n,Zr(Fu,ku,Bu,e)),no(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.i=[t],t};function Ht(t,e,n){return new uo(t,e,n)}function Fs(t,e,n){return new uo(t,e,n)}function rn(t,e,n){Yt(t,0|t[Re],e,n,lr(0|t[Re]))}var UE=Uu(function(t,e,n,i,s){if(t.j!==2)return!1;if(t=Pi(t=Rl(t,Fr([void 0,void 0],i),s)),s=lr(i=0|e[Re]),2&i)throw Error();var r=is(e,n,s);if(r instanceof Is)2&r.N?((r=r.da()).push(t),Yt(e,i,n,r,s)):r.Ka(t);else if(Array.isArray(r)){var a=0|r[Re];8192&a||jt(r,a|=8192),2&a&&Yt(e,i,n,r=Z_(r),s),r.push(t)}else Yt(e,i,n,Sl([t]),s);return!0},function(t,e,n,i,s){if(e instanceof Is)e.forEach((r,a)=>{du(t,n,Fr([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&du(t,n,Fr(a,i),s)}Sl(e)}});function bx(t,e,n){(e=ei(e))!=null&&(In(t,n,5),wl(t.h,yp(e)))}function Xp(t,e,n){(e=Mp(e))!=null&&ux(t,n,e)}function Sx(t,e,n){(e=Yr(e))!=null&&e!=null&&(In(t,n,0),Pl(t.h,e))}function Mx(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(In(t,n,0),t.h.h.push(e?1:0))}function wx(t,e,n){(e=fn(e))!=null&&Il(t,n,v_(e))}function Ex(t,e,n,i,s){du(t,n,_x(e,i),s)}function qp(t,e,n){(e=G_(e))!=null&&Il(t,n,Pu(e,!0).buffer)}function Ax(t,e,n){(e=U_(e))!=null&&e!=null&&(In(t,n,0),ho(t.h,e))}function Tx(t,e,n){(e=Yr(e))!=null&&(e=parseInt(e,10),In(t,n,0),Pl(t.h,e))}function Rx(t,e,n){return(t.j===5||t.j===2)&&(e=ur(e,0|e[Re],n),t.j==2?Cl(t,lu,e):e.push(lu(t.h)),!0)}function Cx(t,e,n){return t.j===0&&(rn(e,n,ou(t.h)),!0)}function Px(t,e,n){return(t.j===0||t.j===2)&&(e=ur(e,0|e[Re],n),t.j==2?Cl(t,Ls,e):e.push(Ls(t.h)),!0)}function Ix(t,e,n){return t.j===2&&(rn(e,n,(t=Up(t))===Gr()?void 0:t),!0)}var v1=Ht(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=ep(i);var s=ep(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,rn(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=ei(e))!=null&&(In(t,n,1),t=t.h,(n=I_||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),wl(t,e),wl(t,n))},CE),kt=Ht(function(t,e,n){return t.j===5&&(rn(e,n,lu(t.h)),!0)},bx,Du),FE=Fs(Rx,function(t,e,n){if((e=Us(ei,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(In(i,s,5),wl(i.h,yp(r)))}},Du),$p=Fs(Rx,function(t,e,n){if((e=Us(ei,e,!0))!=null&&e.length)for(In(t,n,2),ho(t.h,4*e.length),n=0;n<e.length;n++)wl(t.h,yp(e[n]))},Du),OE=Ht(function(t,e,n){return t.j===5&&(rn(e,n,(t=lu(t.h))===0?void 0:t),!0)},bx,Du),dl=Ht(function(t,e,n){return Cx(t,e,n)},Xp,Lu),At=Ht(function(t,e,n){return Cx(t,e,n)},Xp,Lu),kE=Fs(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=ur(e,0|e[Re],n),t.j==2?Cl(t,ou,e):e.push(ou(t.h)),t=!0),t},function(t,e,n){if((e=Us(Mp,e,!1))!=null)for(let i=0;i<e.length;i++)ux(t,n,e[i])},Lu),Yh=Ht(function(t,e,n){return t.j!==0?e=!1:(rn(e,n,(t=ou(t.h))===NE?void 0:t),e=!0),e},Xp,Lu),fu=Ht(function(t,e,n){return t.j!==0?t=!1:(rn(e,n,Lp(t.h,Kw)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return Ot(gl(64,i));if(oo(i)){if(s==="string")return Kf(i);if(s==="number")return B_(i)}})(e),e!=null&&e!=null)switch(In(t,n,0),typeof e){case"number":qr(e,hx,t.h);break;case"bigint":n=cx(e,hu,yE),rr(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?$r(e,xE):null:bE||=new hu(0,0),rr(t.h,n.j,n.h)}},TE),tt=Ht(function(t,e,n){return t.j===0&&(rn(e,n,Ls(t.h)),!0)},Sx,Iu),y1=Fs(Px,function(t,e,n){if((e=Us(Yr,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(In(i,s,0),Pl(i.h,r))}},Iu),fo=Fs(Px,function(t,e,n){if((e=Us(Yr,e,!0))!=null&&e.length){n=Fp(t,n);for(let i=0;i<e.length;i++)Pl(t.h,e[i]);Op(t,n)}},Iu),Nr=Ht(function(t,e,n){return t.j===0&&(rn(e,n,(t=Ls(t.h))===0?void 0:t),!0)},Sx,Iu),ke=Ht(function(t,e,n){return t.j===0&&(rn(e,n,Dp(t.h)),!0)},Mx,dx),Br=Ht(function(t,e,n){return t.j===0&&(rn(e,n,(t=Dp(t.h))===!1?void 0:t),!0)},Mx,dx),nn=Fs(function(t,e,n){return t.j===2&&(t=Np(t),ur(e,0|e[Re],n).push(t),!0)},function(t,e,n){if((e=Us(fn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Il(i,s,v_(r))}},Bp),Es=Ht(function(t,e,n){return t.j===2&&(rn(e,n,(t=Np(t))===""?void 0:t),!0)},wx,Bp),le=Ht(function(t,e,n){return t.j===2&&(rn(e,n,Np(t)),!0)},wx,Bp),Rt=(function(t,e,n=kp){return new uo(t,e,n)})(function(t,e,n,i,s){return t.j===2&&(i=Fr(void 0,i),ur(e,0|e[Re],n).push(i),Rl(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)Ex(t,e[r],n,i,s);1&(t=0|e[Re])||jt(e,1|t)}}),ht=Uu(function(t,e,n,i,s,r){if(t.j!==2)return!1;var a=0|e[Re];return Q_(e,a,r,n,lr(a)),Rl(t,e=Ip(e,i,n),s),!0},Ex),qa=Ht(function(t,e,n){return t.j===2&&(rn(e,n,Up(t)),!0)},qp,Nu),Lx=Fs(function(t,e,n){return t.j===2&&(t=Up(t),ur(e,0|e[Re],n).push(t),!0)},function(t,e,n){if((e=Us(G_,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Il(i,s,Pu(r,!0).buffer)}},Nu),Dx=Ht(function(t,e,n){return t.j===0&&(rn(e,n,ss(t.h)),!0)},Ax,zp),BE=Fs(function(t,e,n){return(t.j===0||t.j===2)&&(e=ur(e,0|e[Re],n),t.j==2?Cl(t,ss,e):e.push(ss(t.h)),!0)},function(t,e,n){if((e=Us(U_,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(In(i,s,0),ho(i.h,r))}},zp),zE=Ht(function(t,e,n){return t.j===0&&(rn(e,n,(t=ss(t.h))===0?void 0:t),!0)},Ax,zp),Ee=Ht(function(t,e,n){return t.j===0&&(rn(e,n,Ls(t.h)),!0)},Tx,Gp),jh=Ht(function(t,e,n){return t.j===0&&(rn(e,n,(t=Ls(t.h))===0?void 0:t),!0)},Tx,Gp),GE=Ht(function(t,e,n){return t.j!==0?t=!1:(rn(e,n,(function(i){return Lp(i,(s,r)=>{var a=-(1&s);return D_(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Mp(e))!=null&&e!=null)switch(In(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),rr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),rr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:$r(e,EE,t.h)}},RE),np=class{constructor(e,n){this.h=e,this.j=n,this.i=gt,this.o=Oe,this.defaultValue=void 0}register(){Su(this)}};function rs(t,e){return new np(t,e)}function dr(t,e){return(n,i)=>{e:{let r={oa:!0};i&&Object.assign(r,i),n=rx(n,void 0,void 0,r);try{let a=new t,l=a.B;Wp(e)(l,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{ax(n)}s=void 0}return s}}function Yp(t){return e=>yx(e,t)}function zu(t){return function(){return yx(this,t)}}var VE=[0,qa,Lx,ke,le],HE=[0,Es,[0,jh,[0,Yh,Nr],jh,-1,[0,Ee],jh,-1],Ht(Ix,qp,Nu)],zf,b1=class extends Me{constructor(t){super(t)}},S1=[0,Es,Ht(Ix,function(t,e,n){if(e!=null){if(e instanceof Me){let i=e.Ra;return void(i?(e=i(e),e!=null&&Il(t,n,Pu(e,!0).buffer)):Ja(qf,3))}if(Array.isArray(e))return void Ja(qf,3)}qp(t,e,n)},Nu)],WE=[0,1,[0,12,tt,10,ke],[0,7,[0,tt,-1]]],M1=globalThis.trustedTypes,XE=class{constructor(t){this.h=t}toString(){return this.h+""}};function w1(t){var e;return zf===void 0&&(zf=(function(){var n=null;if(!M1)return n;try{let i=s=>s;n=M1.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=zf)?e.createScriptURL(t):t,new XE(t)}function qE(t,...e){if(e.length===0)return w1(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return w1(n)}var Nx=[0,tt,Ee,ke,-1,fo,Ee,-1,ke,-1],Ux=[0,Ee,-1,ke],Fx=class extends Me{constructor(t){super(t)}},Ox=[0,ke,le,ke,Ee,-1,Fs(function(t,e,n){return(t.j===0||t.j===2)&&(e=ur(e,0|e[Re],n),t.j==2?Cl(t,mE,e):e.push(Ls(t.h)),!0)},function(t,e,n){if((e=Us(Yr,e,!0))!=null&&e.length){n=Fp(t,n);for(let i=0;i<e.length;i++)Pl(t.h,e[i]);Op(t,n)}},Gp),le,-1,[0,ke,-1],Ee,ke,-1,Ux],$E=class extends Me{constructor(t){super(t)}},YE=class extends Me{constructor(t){super(t)}},kx=class extends Me{constructor(t){super(t)}h(){return $_(this,9)}},Bx=[0,3,ke,-1,2,[0,[2],tt,ht,[0,Dx]],[0,Ee,ke,Ee,ke,Ee,4,[0,ke,le,-1,ke,tt,-1,ke],Ee,ke,-4,Ee,nn,ke,nn,ke,-1,tt,ke,-3,[0,ke,tt],[0,le,tt,-1],[0,ke],[0,ke,-1],[0,ke,tt,-1]],[0,[3,4],le,-1,ht,[0,tt,Ee],ht,[0,Ee,-2]],[0],le,ke],zx=[0,le,-2],E1=class extends Me{constructor(t){super(t)}},Gx=[0],jE=class extends Me{constructor(t){super(t)}},Vx=[0,tt,ke,1,ke,-4],Di=class extends Me{constructor(t){super(t,2)}},sn={};sn[336783863]=[0,le,ke,-1,tt,[0,[1,2,3,4,5,6,7,8,9],ht,Gx,ht,Ox,ht,zx,ht,Vx,ht,Nx,ht,[0,le,-2],ht,[0,le,Ee],ht,Bx,ht,Ux],[0,le],ke,[0,[1,3],[2,4],ht,[0,fo],-1,ht,[0,nn],-1,Rt,[0,le,-1]],le];var A1=[0,Yh,-1,Br,-3,Yh,fo,Es,Nr,Yh,-1,Br,Nr,Br,-2,Es];function zt(t,e){Cu(t,3,e)}function mt(t,e){Cu(t,4,e)}var ti=class extends Me{constructor(t){super(t,500)}C(t){return Oe(this,0,7,t)}},vl=[-1,{}],T1=[0,le,1,vl],R1=[0,le,nn,vl];function Ni(t,e){ru(t,1,ti,e)}function Kt(t,e){Cu(t,10,e)}function xt(t,e){Cu(t,15,e)}var _i=class extends Me{constructor(t){super(t,500)}C(t){return Oe(this,0,1001,t)}},Hx=[-500,Rt,[-500,Es,-1,nn,-3,[-2,sn,ke],Rt,S1,Nr,-1,T1,R1,Rt,[0,Es,Br],Es,A1,Nr,nn,987,nn],4,Rt,[-500,le,-1,[-1,{}],998,le],Rt,[-500,le,nn,-1,[-2,{},ke],997,nn,-1],Nr,Rt,[-500,le,nn,vl,998,nn],nn,Nr,T1,R1,Rt,[0,Es,-1,vl],nn,-2,A1,Es,-1,Br,[0,Br,zE],978,vl,Rt,S1];_i.prototype.h=zu(Hx);var KE=dr(_i,Hx),ZE=class extends Me{constructor(t){super(t)}},Wx=class extends Me{constructor(t){super(t)}h(){return Kr(this,ZE,1)}},Xx=[0,Rt,[0,tt,kt,le,-1]],Gu=dr(Wx,Xx),JE=class extends Me{constructor(t){super(t)}},QE=class extends Me{constructor(t){super(t)}},Gf=class extends Me{constructor(t){super(t)}i(){return gt(this,JE,2)}h(){return Kr(this,QE,5)}},qx=dr(class extends Me{constructor(t){super(t)}},[0,nn,fo,$p,[0,Ee,[0,tt,-3],[0,kt,-3],[0,tt,-1,[0,Rt,[0,tt,-2]]],Rt,[0,kt,-1,le,kt]],le,-1,At,Rt,[0,tt,kt],nn,At]),eA=class extends Me{constructor(t){super(t)}},$a=dr(class extends Me{constructor(t){super(t)}},[0,Rt,[0,kt,-4]]),tA=class extends Me{constructor(t){super(t)}},Ll=dr(class extends Me{constructor(t){super(t)}},[0,Rt,[0,kt,-4]]),nA=class extends Me{constructor(t){super(t)}},iA=[0,tt,-1,$p,Ee],$x=class extends Me{constructor(t){super(t)}};$x.prototype.h=zu([0,kt,-4,At]);var sA=class extends Me{constructor(t){super(t)}},rA=dr(class extends Me{constructor(t){super(t)}},[0,Rt,[0,1,tt,le,Xx],At]),aA=class extends Me{constructor(t){super(t)}},oA=class extends Me{constructor(t){super(t)}h(){var t=Lt(this,1,void 0,K_);return t??Gr()}},lA=class extends Me{constructor(t){super(t)}},Kh=[1,2],cA=dr(class extends Me{constructor(t){super(t)}},[0,Rt,[0,Kh,ht,[0,$p],ht,[0,qa],tt,le],At]),jp=class extends Me{constructor(t){super(t)}},Yx=[0,le,tt,kt,nn,-1],C1=class extends Me{constructor(t){super(t)}},hA=[0,ke,-1],pu=class extends Me{constructor(t){super(t)}h(){return Y_(this,2,Cs)}i(){return Qf(this,kx,6,Cs)}},Cs=[1,2,3,4,5,6],mu=class extends Me{constructor(t){super(t)}h(){return Lt(this,1,void 0,K_)!=null}i(){return fn(Lt(this,2))!=null}},Gt=class extends Me{constructor(t){super(t)}},jx=[0,qa,le,[0,tt,At,-1],[0,fu,At]],Vt=[0,jx,ke,[0,Cs,ht,Vx,ht,Ox,ht,Nx,ht,Gx,ht,zx,ht,Bx],Ee],uA=Yp(Vt),Vu=class extends Me{constructor(t){super(t)}},Kp=[0,Vt,kt,-1,tt],dA=rs(502141897,Vu);sn[502141897]=Kp;var fA=dr(class extends Me{constructor(t){super(t)}},[0,[0,Ee,-1,FE,BE],iA]),Kx=class extends Me{constructor(t){super(t)}},Zx=class extends Me{constructor(t){super(t)}},ip=[0,Vt,kt,[0,Vt],ke],pA=rs(508968150,Zx);sn[508968150]=[0,Vt,Kp,ip,kt,[0,[0,jx]]],sn[508968149]=ip;var Ha=class extends Me{constructor(t){super(t)}i(){return gt(this,jp,2)}h(){$e(this,2)}},Jx=[0,Vt,Yx];sn[478825465]=Jx;var mA=class extends Me{constructor(t){super(t)}},Qx=class extends Me{constructor(t){super(t)}},Zp=class extends Me{constructor(t){super(t)}},Jp=class extends Me{constructor(t){super(t)}},ev=class extends Me{constructor(t){super(t)}},P1=[0,Vt,[0,Vt],Jx,-1],tv=[0,Vt,kt,tt],Qp=[0,Vt,kt],nv=[0,Vt,tv,Qp,kt],gA=rs(479097054,ev);sn[479097054]=[0,Vt,nv,P1],sn[463370452]=P1,sn[464864288]=tv;var _A=rs(462713202,Jp);sn[462713202]=nv,sn[474472470]=Qp;var xA=class extends Me{constructor(t){super(t)}},iv=class extends Me{constructor(t){super(t)}},sv=class extends Me{constructor(t){super(t)}},rv=class extends Me{constructor(t){super(t)}},em=[0,Vt,kt,-1,tt],sp=[0,Vt,kt,ke];rv.prototype.h=zu([0,Vt,Qp,[0,Vt],Kp,ip,em,sp]);var av=class extends Me{constructor(t){super(t)}},vA=rs(456383383,av);sn[456383383]=[0,Vt,Yx];var ov=class extends Me{constructor(t){super(t)}},yA=rs(476348187,ov);sn[476348187]=[0,Vt,hA];var bA=class extends Me{constructor(t){super(t)}},I1=class extends Me{constructor(t){super(t)}},lv=[0,Ee,-1],SA=rs(458105876,class extends Me{constructor(t){super(t)}h(){var t=this.B,e=0|t[Re],n=Cn(this,e);return t=(function(i,s,r,a){var l=I1;!a&&co(i)&&(r=0|(s=i.B)[Re]);var o=is(s,2);if(i=!1,o==null){if(a)return c1();o=[]}else if(o.constructor===Is){if(!(2&o.N)||a)return o;o=o.da()}else Array.isArray(o)?i=!!(2&o[Re]):o=[];if(a){if(!o.length)return c1();i||(i=!0,ao(o))}else i&&(i=!1,Sl(o),o=Z_(o));return!i&&32&r&&Al(o,32),r=Yt(s,r,2,a=new Is(o,l,eE,void 0)),i||hr(s,r),a})(this,t,e,n),!n&&I1&&(t.Da=!0),t}});sn[458105876]=[0,lv,UE,[!0,At,[0,le,-1,nn]],[0,fo,ke,Ee],ke];var cv=class extends Me{constructor(t){super(t)}},MA=rs(458105758,cv);sn[458105758]=[0,Vt,le,lv];var wA=class extends Me{constructor(t){super(t)}},EA=class extends Me{constructor(t){super(t)}},AA=class extends Me{constructor(t){super(t)}},TA=Yp([0,Rt,[0,jh,Rt,[0,OE,-1],Br]]),hv=class extends Me{constructor(t){super(t)}},RA=rs(443442058,hv);sn[443442058]=[0,Vt,le,tt,kt,nn,-1,ke,kt],sn[514774813]=em;var uv=class extends Me{constructor(t){super(t)}},CA=rs(516587230,uv);function rp(t,e){return e=e?X_(e):new jp,t.displayNamesLocale!==void 0?$e(e,1,Ts(t.displayNamesLocale)):t.displayNamesLocale===void 0&&$e(e,1),t.maxResults!==void 0?Li(e,2,t.maxResults):"maxResults"in t&&$e(e,2),t.scoreThreshold!==void 0?Ne(e,3,t.scoreThreshold):"scoreThreshold"in t&&$e(e,3),t.categoryAllowlist!==void 0?au(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&$e(e,4),t.categoryDenylist!==void 0?au(e,5,t.categoryDenylist):"categoryDenylist"in t&&$e(e,5),e}function dv(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function tm(t,e=-1,n=""){return{categories:t.map(i=>({index:fi(i,1)??0??-1,score:Rn(i,2)??0,categoryName:fn(Lt(i,3))??""??"",displayName:fn(Lt(i,4))??""??""})),headIndex:e,headName:n}}function PA(t){var e={classifications:Kr(t,sA,1).map(n=>tm(gt(n,Wx,4)?.h()??[],fi(n,2)??0,fn(Lt(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?($f(n)?n=Number(n):(n=Ur(64,n),n=$f(n)?Number(n):String(n)),n):oo(n)?typeof n=="number"?Sp(n):nu(n):void 0})(Lt(t,2,void 0,iu))!=null&&(e.timestampMs=dv(Lt(t,2,void 0,iu)??q_)),e}function fv(t){var e=Dr(t,3,ei),n=Dr(t,2,Yr),i=Dr(t,1,fn),s=Dr(t,9,fn),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=gt(t,Gf,4)?.i())&&(r.boundingBox={originX:fi(e,1,nr)??0,originY:fi(e,2,nr)??0,width:fi(e,3,nr)??0,height:fi(e,4,nr)??0,angle:0}),gt(t,Gf,4)?.h().length)for(let a of gt(t,Gf,4).h())r.keypoints.push({x:Lt(a,1,nr,ei)??0,y:Lt(a,2,nr,ei)??0,score:Lt(a,4,nr,ei)??0,label:fn(Lt(a,3,nr))??""});return r}function Dl(t){var e=[];for(let n of Kr(t,tA,1))t={x:Rn(n,1)??0,y:Rn(n,2)??0,z:Rn(n,3)??0,visibility:Rn(n,4)??0},Lt(n,5,void 0,ei)!=null&&(t.presence=Rn(n,5)??0),e.push(t);return e}function Ya(t){var e=[];for(let n of Kr(t,eA,1))t={x:Rn(n,1)??0,y:Rn(n,2)??0,z:Rn(n,3)??0,visibility:Rn(n,4)??0},Lt(n,5,void 0,ei)!=null&&(t.presence=Rn(n,5)??0),e.push(t);return e}function L1(t){return Array.from(t,e=>e>127?e-256:e)}function D1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function N1(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}sn[516587230]=[0,Vt,em,sp,kt],sn[518928384]=sp;var IA=class{constructor(){this.h=!1,this.j=[]}};function Wa(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),s=e==null;return e=s?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...s?{crossOriginStorage:"*"}:{}})}function zr(t,e=!1){return Wa("vision",t,e)}var sr=class{};async function ja(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:s}=t;return{O:i??await n(),value:s}}function U1(t){return $e(new ap,1,Ps(t))}sr.forMaskTracker=function(t,e=!1){return Wa("mask_tracker",t??qE``,e)},sr.forVisionTasks=zr,sr.forTextTasks=function(t,e=!1){return Wa("text",t,e)},sr.forRetrievalTasks=function(t,e=!1){return Wa("retrieval",t,e)},sr.forDecisionTasks=function(t,e=!1){return Wa("decision",t,e)},sr.forAudioTasks=function(t,e=!1){return Wa("audio",t,e)};var ap=class extends Me{constructor(t){super(t)}},LA=class extends Me{constructor(t){super(t)}},F1=[0,Ee,2,fu,-2,At,Rt,[0,Ee,At]],DA=class extends Me{constructor(t){super(t)}},NA=class extends Me{constructor(t){super(t)}};function op(t,e){return $e(t,1,Ps(e))}function lp(t,e){return $e(t,2,Ps(e))}var cp=class extends Me{constructor(t){super(t)}},gu=[3,4,5,6,7],UA=class extends Me{constructor(t){super(t)}},pv=class extends Me{constructor(t){super(t)}};pv.prototype.h=zu([0,[0,Ee,le,-3,Ee],[0,gu,Ee,-1,ht,[0,Ee,le,fu],ht,F1,ht,[0,1,F1],ht,[0,Ee],ht,[0,Ee,le,fu]]]);var FA=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.na>0?setTimeout(()=>{s.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},OA=class extends Me{constructor(t){super(t,38)}},O1=[-4,{},WE,Ee,HE],k1=[0,le,Ee,1,le,-1,Ee,1,Ee,1,At],B1=[0,Ee,le,-2],z1=[0,le,Ee],G1=[0,le,Ee],V1=[0,ke,-3],H1=[0,Ee,le,-1,At,tt,-1,le,-5,Rt,[0,le,-4],-1,ke,[0,ke,-3],Ee],kA=class extends Me{constructor(t){super(t,19)}},BA=Yp([-19,{},[0,Ee,1,[0,le,-6,At,tt,le,-1,At],1,[0,le,1,le,-5],le,-1,[0,Ee,le,-8],[0,le,-3],[0,le,Ee,le,-2],[0,le,-1,Ee,le,-1,Ee,le,-1,[0,Rt,[0,le,-1],ke,le,-5],[0,Ee,ke,tt,-2]],At,[0,le,-3,At,tt,le,-1],[0,Ee,le,-1],[0,le,-9],[0,le,-6,Ee,le,1,le,ke,Ee,-1,ke,le,-2,Ee,le,Ee,le,tt,-1],1,[0,Ee],1,[0,le,-4],1,k1,[0,[1,2,3,4,5,6],ht,k1,ht,z1,ht,G1,ht,[0,Ee],ht,H1,ht,B1],z1,G1,H1,[0,[0,Ee,le,-1,At,tt,-1,le,-4,Rt,[0,le,-4],-1,1,V1],[0,Ee,le,-1,At,tt,-1,le,-4,V1]],B1,[0,le,[0,tt,-3,Ee],Ee,-2,[0,tt,-1],ke],4,[0,le,Ee,le,-1,At,Ee,le,-1,Ee,tt,-1]],Ee,Rt,[-38,{},dl,le,Rt,[0,le,-1],qa,1,qa,[0,nn,-1,y1,kE,-1],le,[0,tt,le,-1],ke,tt,At,le,-1,GE,VE,dl,qa,Ee,y1,At,-1,[0,Ee,-1],le,ke,le,fo,le,-1,v1,1,v1,O1,ke,[0,Ee,[0,kt,tt,-2],[0,kt]],[0,Ee,At],le],dl,Lx,le,-1,dl,Ee,-1,[0,ke,-1,Ee,ke],[0,At,-1,le],[0,dl,ke,At],At,1,Dx,1,O1]),zA=class{constructor(t){this.j=[],this.o=new FA,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var s=new kA;return Jf(s=$e(s,2,Ps(1786)),3,i)})(n),n=BA(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},_u=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function hp(t,e){var n=new pv;n=Oe(n,0,1,t.A),n=Oe(n,0,2,e),e=$e(e=new OA,6,Mu(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function W1(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=lp(op(new cp,t.D),1);n=mv(t,n),hp(t,i=Rs(i,4,gu,n)),t.i=e}function mv(t,e){var n=new LA;return t=$e(n,1,Ps(t.F)),t=qh(t=$e(t,7,Of(e.S)),5,e.T),t=qh(t,6,e.Z),e.W>0&&qh(t,4,e.Y/e.W),e.V!==0&&(n=$e(n=U1(3),2,Of(e.V)),ru(t,8,ap,n)),e.X!==0&&(e=$e(n=U1(4),2,Of(e.X)),ru(t,8,ap,e)),t}var GA=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new _u,this.i=new _u,this.m=new zA(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new UA,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=$e(t,1,Ps(e)),t=$e(t,2,Ts("")),t=$e(t,3,Ts("")),t=$e(t,4,Ts("1.5.0")),t=$e(t,5,Ts("")),this.A=$e(t,6,Ps((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new NA;t=qh(t=$e(t,1,Ps(this.F)),3,performance.now()-this.u),hp(this,t=Rs(lp(op(new cp,this.D),0),3,gu,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),W1(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};W1(this,t);var e=new DA;e=Oe(e,0,2,t=mv(this,t)),hp(this,e=Rs(t=lp(op(new cp,this.D),2),5,gu,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function gv(t,e,n){return new GA(t,e,n)}function _v(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function yl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function xv(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Vf(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function VA(t,e,n,i,s){if(t=await(async function(r,a,l,o){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:l},o==="same-site"?{create:!0}:Array.isArray(o)?{create:!0,origins:[...o]}:{create:!0,origins:o})}catch(h){if((r=yl(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${l}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){yl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${l}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(xv(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=yl(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function vv(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var s=_v();if(!s)return Vf(t,i);var r=await(async function(a,l){try{var o=await a.getFileHandle({algorithm:"SHA-256",value:l})}catch(c){if((a=yl(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${l}; falling back to network:`,c),{status:"unavailable"}}if(!o||typeof o.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await o.getFile()}}catch(c){return(a=yl(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${l}; falling back to network:`,c),{status:"unavailable"})}})(s,e);return r.status==="unavailable"?Vf(t,i):r.status==="hit"?new Uint8Array(await r.file.arrayBuffer()):(i=await Vf(t,i),await VA(s,t,e,n,i),i)}function nm(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function X1(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function im(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function De(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function yv(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=im(e);return!t.i||i===t.l.canvas.width&&s===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=s),[i,s]}function q1(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.l.stringToNewUTF8(e[s]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.l._free(s);t.l._free(e)}function Qi(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function ir(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}var bv=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:nm()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,s){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),De(this,i||"input_audio",r=>{De(this,s=s||"audio_header",a=>{this.l._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){Qi(this,"__graph_config__",e=>{t(e)}),De(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.j!==r&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(r),this.j=r),this.l.HEAPF32.set(t,this.h/4),De(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){De(this,e,i=>{var[s,r]=yv(this,t,i);this.l._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){De(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){De(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){De(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){De(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){De(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){De(this,e,i=>{De(this,t,s=>{this.l._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){De(this,e,i=>{q1(this,Object.keys(t),s=>{q1(this,Object.values(t),r=>{this.l._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){De(this,n,s=>{De(this,e,r=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,r,s,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){De(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){De(this,e,i=>{var s=this.l._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(s,r);this.l._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){De(this,e,i=>{var s=this.l._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(s,r);this.l._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){De(this,e,i=>{var s=this.l._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(s,r);this.l._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){De(this,e,i=>{var s=this.l._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(s,r);this.l._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){De(this,e,i=>{var s=this.l._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(s,r);this.l._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){De(this,e,i=>{var s=this.l._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)De(this,r,a=>{this.l._addStringVectorEntry(s,a)});this.l._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){De(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){De(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){De(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){De(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){De(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){De(this,e,n=>{De(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){De(this,n,i=>{De(this,e,s=>{var r=this.l._malloc(t.length);this.l.HEAPU8.set(t,r),this.l._addProtoToInputSidePacket(r,t.length,s,i),this.l._free(r)})})}addBoolVectorToInputSidePacket(t,e){De(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(i,s);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){De(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(i,s);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){De(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(i,s);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){De(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(i,s);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){De(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(i,s);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){De(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)De(this,s,r=>{this.l._addStringVectorEntry(i,r)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){Qi(this,t,e),De(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){ir(this,t,e),De(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){Qi(this,t,e),De(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){ir(this,t,e),De(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){Qi(this,t,e),De(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){ir(this,t,e),De(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){Qi(this,t,e),De(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){ir(this,t,e),De(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){Qi(this,t,e),De(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){ir(this,t,e),De(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){Qi(this,t,e),De(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){ir(this,t,e),De(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){Qi(this,t,e),De(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){ir(this,t,e),De(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Qi(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),De(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},Sv=async(t,e,n,i,s)=>{if(e&&await X1(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,l=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await X1(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let d=self.ModuleFactory;var o=self.Module;if(l=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!o?.instantiateWasm){let f=s,p=typeof f.locateFile=="function"?x=>f.locateFile(x):void 0;(r=await(async function(x){var m=x.scope===!1?void 0:x.scope;if(m!==void 0&&_v()){if(x.wasmHash){var g=(function(R,M){var _=R?.split(/[?#]/)[0],S=_?.slice(_.lastIndexOf("/")+1),L=S&&/\.m?js$/.test(S)?S.replace(/\.m?js$/,".wasm"):"module.wasm";return M?M(L):R&&_!==void 0?(R=R.slice(_.length),S&&/\.m?js$/.test(S)?`${_.replace(/\.m?js$/,".wasm")}${R}`:`${_.slice(0,_.lastIndexOf("/")+1)}${L}${R}`):L})(x.La,x.locateFile);x=await vv(g,x.wasmHash,m,"Failed to fetch Wasm binary:");var y,T=await WebAssembly.compile(xv(x)),w=!1;return(x=new Promise((R,M)=>{y=M})).catch(()=>{}),{instantiateWasm:(R,M)=>{var _=T;return w||!_||(async()=>{try{let S=await WebAssembly.instantiate(_,R);w||M(S,_)}catch(S){w||y?.(S)}finally{T=y=void 0}})(),{}},Ea:x,cancel(){w=!0,T=y=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:p}))&&(s={...f,...p?{locateFile:p}:{},instantiateWasm:r.instantiateWasm})}o&&s&&(o.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(o.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(o.instantiateWasm=s.instantiateWasm));let u=d(o??s);var c=r?await Promise.race([u,r.Ea]):await u}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!l||o!==void 0&&self.Module===o)&&(self.Module=void 0)}return new t(c,i)};function Mv(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function wv(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}var HA=Mv(wv(bv)),WA=class extends HA{};async function XA(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.ha();s.j=gv(s.D(),r,a)})(t=await Sv(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function Zh(t,e,n,i){return XA(t,e,n,i)}function Hh(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),up(t,`/${n}`)}function up(t,e){var n=gt(t.baseOptions,mu,1)||new mu;typeof e=="string"?($e(n,2,Ts(e)),$e(n,1)):e instanceof Uint8Array&&($e(n,1,Mu(e,!1)),$e(n,2)),Oe(t.baseOptions,0,1,n)}function $1(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function Le(t,e){t.H=Math.max(t.H,e)}function sm(t,e){t.F=new ti,pi(t.F,2,"PassThroughCalculator"),zt(t.F,"free_memory"),mt(t.F,"free_memory_unused_out"),Kt(e,"free_memory"),Ni(e,t.F)}function xu(t,e){zt(t.F,e),mt(t.F,e+"_unused_out")}function rm(t){t.h.addBoolToStream(!0,"free_memory",t.H)}var vu=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var s=t.baseOptions?(function(r){var a=r.crossOriginStorage===!1?void 0:r.crossOriginStorage;if(r.modelAssetSha256!==void 0){if(typeof r.modelAssetSha256!="string"||r.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var l=r.modelAssetSha256.toLowerCase()}var o=!!r.modelAssetPath;if(r=!!r.modelAssetBuffer,l!==void 0&&!o)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(r)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!o)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(l===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:l,scope:a}})(t.baseOptions):{};if(e){let r=t.baseOptions||{};if(!(gt(this.baseOptions,mu,1)?.h()||gt(this.baseOptions,mu,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(l,o,c=!1){var h=gt(l.baseOptions,pu,3);if(!h){var d=h=new pu,u=new E1;Rs(d,4,Cs,u)}"delegate"in o&&(o.delegate==="GPU"?(o=h,d=new Fx,Rs(o,2,Cs,d)):(o=h,d=new E1,Rs(o,4,Cs,d))),c&&(c=h.i(),o=h.h()||c?.h()===!0,c=new kx,o?Oe(c,0,9,o=new YE):Oe(c,0,8,o=new $E),Rs(h,6,Cs,c)),Oe(l.baseOptions,0,3,h)})(this,r,i);let a=n?"model.litertlm":"model.dat";if(r.modelAssetPath)return s.scope!==void 0&&s.wa!==void 0?vv(r.modelAssetPath.toString(),s.wa,s.scope).then(l=>{Hh(this,l,a),this.o(),this.J()}):fetch(r.modelAssetPath.toString()).then(l=>{if(l.ok)return l.arrayBuffer();throw Error(`Failed to fetch model: ${r.modelAssetPath} (${l.status})`)}).then(l=>{Hh(this,new Uint8Array(l),a),this.o(),this.J()});if(r.modelAssetBuffer instanceof Uint8Array)n?Hh(this,r.modelAssetBuffer,a):up(this,r.modelAssetBuffer);else if(r.modelAssetBuffer)return(async function(l){for(var o=[],c=0;;){let{done:h,value:d}=await l.read();if(h)break;o.push(d),c+=d.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];l=new Uint8Array(c),c=0;for(let h of o)l.set(h,c),c+=h.length;return l})(r.modelAssetBuffer).then(l=>{n?Hh(this,l,a):up(this,l),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=KE(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,$1(this)}finishProcessing(t){this.h.finishProcessing(),$1(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};vu.prototype.close=vu.prototype.close;var qA=["shader-f16","subgroups"],$A=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];async function YA(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var s=globalThis.Module;return typeof s=="object"&&s!=null&&i.push(s),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(r){return!!r.isFallbackAdapter||(r=r.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${r?.vendor??""} ${r?.architecture??""} ${r?.description??""}`))})(i))return!1;e={};let s=i.limits;for(let r of $A){let a=s[r];typeof a=="number"&&(e[r]=a)}if(!(n=await i.requestDevice({requiredFeatures:qA.filter(r=>i.features.has(r)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function Pn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}var dp=class{constructor(e,n,i,s){this.h=e,this.j=n,this.o=i,this.i=s}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function Y1(t,e,n){var i=t.h;if(n=Pn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function j1(t,e){var n=t.h,i=Pn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=Pn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=Pn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new dp(n,i,s,r)}function am(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function Nl(t,e,n,i){return am(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=j1(t,!0)),n=t.m):(t.F||(t.F=j1(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function ar(t,e,n){return am(t,e),t=Pn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Hu(t,e,n){am(t,e),t.D||(t.D=Pn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function om(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Jr=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=Pn(t.createProgram(),"Failed to create WebGL program"),this.U=Y1(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=Y1(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},jA=class extends Jr{A(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=ar(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=ar(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=Pn(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=Pn(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=Pn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},KA=class extends Jr{A(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=ar(this,t),t.activeTexture(t.TEXTURE2),this.u=ar(this,t)}o(){super.o();var t=this.h;this.L=Pn(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=Pn(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=Pn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function As(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function fp(t){var e=As(t,1);if(!e){if(e=As(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=io(t);var n=lm(t);if(Hu(n,i,Ev(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Ev(t){var e=As(t,2);if(!e){let n=io(t);e=Tv(t);let i=fp(t),s=Av(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),pp(t)}return e}function io(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Pn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function Av(t){if(t=io(t),!Wh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Wh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Wh=t.R16F}return Wh}function lm(t){return t.o||(t.o=new Jr),t.o}function Tv(t){var e=io(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=As(t,2);return n||(n=ar(lm(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function pp(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Wh,$t=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=s,this.width=r,this.height=a,this.m&&--K1===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!As(this,0)}H(){return!!As(this,1)}D(){return!!As(this,2)}A(){return(e=As(t=this,0))||(e=fp(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return fp(this)}j(){return Ev(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=io(this),s=lm(this);i.activeTexture(i.TEXTURE1),n=ar(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Av(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Hu(s,i,n),Nl(s,i,!1,()=>{Tv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),pp(this)}),om(s),pp(this)}}t.push(n)}return new $t(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&io(this).deleteTexture(As(this,2)),K1=-1}};$t.prototype.close=$t.prototype.close,$t.prototype.clone=$t.prototype.F,$t.prototype.getAsWebGLTexture=$t.prototype.j,$t.prototype.getAsFloat32Array=$t.prototype.u,$t.prototype.getAsUint8Array=$t.prototype.A,$t.prototype.hasWebGLTexture=$t.prototype.D,$t.prototype.hasFloat32Array=$t.prototype.H,$t.prototype.hasUint8Array=$t.prototype.J;var K1=250,ZA={color:"white",lineWidth:4,radius:6};function Hf(t){return{...ZA,fillColor:(t=t||{}).color,...t}}function Ms(t,e){return t instanceof Function?t(e):t}function Z1(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function fl(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function El(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function J1(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new Jr;let s=El(t);n((t=new $t([i],e.v,!1,s.canvas,t.o,e.width,e.height)).j()),t.close()}}function Q1(t,e,n,i){var s=(function(l){return l.h||(l.h=new jA),l.h})(t),r=El(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Nl(s,r,!0,()=>{(function(o,c,h,d){var u=o.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,o.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),o.G&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[x,m]of f){f=x;let g=m,y=p.next();if(y.done)return!1;let[T,w]=y.value;if(f!==T||g[0]!==w[0]||g[1]!==w[1]||g[2]!==w[2]||g[3]!==w[3])return!1}return!!p.next().done})(o.G,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,o.v);else{o.G=d;let f=Array(1024).fill(0);d.forEach((p,x)=>{if(p.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=p[0],f[4*x+1]=p[1],f[4*x+2]=p[2],f[4*x+3]=p[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,o.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var l=s.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}function e_(t,e,n,i){var s=El(t),r=(function(o){return o.j||(o.j=new KA),o.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,l=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Nl(r,s,!0,()=>{var o=r.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,e),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,r.v),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,r.u),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,l),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(o=r.h).activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}var Fn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=fl(this);e=Hf(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=Ms(e.fillColor,{index:s,from:r}),n.strokeStyle=Ms(e.color,{index:s,from:r}),n.lineWidth=Ms(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,Ms(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}u(t,e,n){if(t&&e){var i=fl(this);n=Hf(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let l=t[a.end];e&&l&&(i.strokeStyle=Ms(n.color,{index:r,from:e,to:l}),i.lineWidth=Ms(n.lineWidth,{index:r,from:e,to:l}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(l.x*s.width,l.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=fl(this);e=Hf(e),n.save(),n.beginPath(),n.lineWidth=Ms(e.lineWidth,{}),n.strokeStyle=Ms(e.color,{}),n.fillStyle=Ms(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,s,r,a){var l=El(i);J1(i,s,o=>{Q1(i,o,r,a),(o=fl(i)).drawImage(l.canvas,0,0,o.canvas.width,o.canvas.height)})})(this,t,n,e):Q1(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,s,r,a){var l=El(i);J1(i,s,o=>{e_(i,o,r,a),(o=fl(i)).drawImage(l.canvas,0,0,o.canvas.width,o.canvas.height)})})(this,t,e,n):e_(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function es(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Rv(t){var e=es(t,0);if(!e){e=so(t);let n=Wu(t),i=new Uint8Array(t.width*t.height*4);Hu(n,e,Jh(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),om(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function Jh(t){var e=es(t,2);if(!e){let n=so(t);e=Qh(t);let i=es(t,1)||Rv(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),_l(t)}return e}function so(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=Pn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function Wu(t){return t.i||(t.i=new Jr),t.i}function Qh(t){var e=so(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=es(t,2);return n||(n=ar(Wu(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function _l(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function t_(t){var e=so(t);return Nl(Wu(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}Fn.prototype.close=Fn.prototype.close,Fn.prototype.drawConfidenceMask=Fn.prototype.F,Fn.prototype.drawCategoryMask=Fn.prototype.m,Fn.prototype.drawBoundingBox=Fn.prototype.D,Fn.prototype.drawConnectors=Fn.prototype.u,Fn.prototype.drawLandmarks=Fn.prototype.A,Fn.lerp=function(t,e,n,i,s){return Z1(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},Fn.clamp=Z1;var dn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=s,this.width=r,this.height=a,(this.v||this.o)&&--n_===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!es(this,0)}m(){return!!es(this,1)}D(){return!!es(this,2)}H(){return Rv(this)}A(){var t=es(this,1);return t||(Jh(this),Qh(this),t=t_(this),_l(this),this.h.push(t),this.v=!0),t}u(){return Jh(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=so(this),s=Wu(this);i.activeTexture(i.TEXTURE1),n=ar(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Hu(s,i,n),Nl(s,i,!1,()=>{Qh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),_l(this)}),om(s),_l(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Jh(this),Qh(this),n=t_(this),_l(this)}t.push(n)}return new dn(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&es(this,1).close(),this.o&&so(this).deleteTexture(es(this,2)),n_=-1}};dn.prototype.close=dn.prototype.close,dn.prototype.clone=dn.prototype.F,dn.prototype.getAsWebGLTexture=dn.prototype.u,dn.prototype.getAsImageBitmap=dn.prototype.A,dn.prototype.getAsImageData=dn.prototype.H,dn.prototype.hasWebGLTexture=dn.prototype.D,dn.prototype.hasImageBitmap=dn.prototype.m,dn.prototype.hasImageData=dn.prototype.J;var n_=250;function Ui(...t){return t.map(([e,n])=>({start:e,end:n}))}var i_,JA=wv((i_=Mv(bv),class extends i_{get qa(){return this.l}Ba(t,e,n){De(this,e,i=>{var[s,r]=yv(this,t,i);this.qa._addBoundTextureAsImageToStream(i,s,r,n)})}sa(t,e){Qi(this,t,e),De(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){ir(this,t,e),De(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),as=class extends JA{};async function cm(t,e,n){return Zh(t,n.canvas??(nm()?void 0:document.createElement("canvas")),e,n)}async function os(t,e,n){var{O:i,value:s}=await ja(e,n,()=>zr());return cm(t,i,s)}async function ls(t,e,n){var{O:i,value:s}=await ja(e,n,()=>zr());return cm(t,i,{baseOptions:{modelAssetBuffer:s}})}async function cs(t,e,n){var{O:i,value:s}=await ja(e,n,()=>zr());return cm(t,i,{baseOptions:{modelAssetPath:s}})}function Cv(t,e,n,i){if(t.j&&i!==void 0){var s=gt(t.baseOptions,pu,3);s?.h()||s?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(s=new $x,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ne(s,1,(r.left+r.right)/2),Ne(s,2,(r.top+r.bottom)/2),Ne(s,4,r.right-r.left),Ne(s,3,r.bottom-r.top)}else Ne(s,1,.5),Ne(s,2,.5),Ne(s,4,1),Ne(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ne(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=im(e);n=Rn(s,4)*r/a,Ne(s,4,Rn(s,3)*a/r),Ne(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function hs(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Cv(t,e,n,t.H+1)}function us(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Cv(t,e,n,i)}function yu(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new $t([s],n,!1,t.h.l.canvas,t.U,r,e),i?t.F():t}var mi=class extends vu{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new Jr,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",$e(this.baseOptions,2,tu(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};mi.prototype.close=mi.prototype.close;var hi=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},Oe(t=this.i=new Vu,0,1,e=new Gt),Ne(this.i,2,.5),Ne(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Ne(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ne(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},hs(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},us(this,t,n,e),this.m}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect_in"),xt(t,"detections");var e=new Di;Ns(e,dA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect_in"),mt(n,"DETECTIONS:detections"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=qx(r),this.m.detections.push(fv(i));Le(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};hi.prototype.detectForVideo=hi.prototype.A,hi.prototype.detect=hi.prototype.u,hi.prototype.setOptions=hi.prototype.C,hi.createFromModelPath=function(t,e){return cs(hi,t,e)},hi.createFromModelBuffer=function(t,e){return ls(hi,t,e)},hi.createFromOptions=function(t,e){return os(hi,t,e)};var hm=Ui([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),um=Ui([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),dm=Ui([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Pv=Ui([474,475],[475,476],[476,477],[477,474]),fm=Ui([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),pm=Ui([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Iv=Ui([469,470],[470,471],[471,472],[472,469]),mm=Ui([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Lv=[...hm,...um,...dm,...fm,...pm,...mm],Dv=Ui([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function s_(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var dt=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Oe(t=this.i=new Zx,0,1,e=new Gt),this.A=new Kx,Oe(this.i,0,3,this.A),this.u=new Vu,Oe(this.i,0,2,this.u),Li(this.u,4,1),Ne(this.u,2,.5),Ne(this.A,2,.5),Ne(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return"numFaces"in t&&Li(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ne(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ne(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ne(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return s_(this),hs(this,t,e),this.m}I(t,e,n){return s_(this),us(this,t,n,e),this.m}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect"),xt(t,"face_landmarks");var e=new Di;Ns(e,pA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=Ll(r),this.m.faceLandmarks.push(Dl(i));Le(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Le(this,i)}),this.outputFaceBlendshapes&&(xt(t,"blendshapes"),mt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Gu(r),this.m.faceBlendshapes.push(tm(i.h()??[]));Le(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Le(this,i)})),this.outputFacialTransformationMatrixes&&(xt(t,"face_geometry"),mt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=gt(i=fA(r),nA,2))&&this.m.facialTransformationMatrixes.push({rows:fi(i,1)??0??0,columns:fi(i,2)??0??0,data:Dr(i,3,ei).slice()??[]});Le(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Le(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};dt.prototype.detectForVideo=dt.prototype.I,dt.prototype.detect=dt.prototype.G,dt.prototype.setOptions=dt.prototype.C,dt.createFromModelPath=function(t,e){return cs(dt,t,e)},dt.createFromModelBuffer=function(t,e){return ls(dt,t,e)},dt.createFromOptions=function(t,e){return os(dt,t,e)},dt.FACE_LANDMARKS_LIPS=hm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",dt.FACE_LANDMARKS_LIPS),dt.FACE_LANDMARKS_LEFT_EYE=um,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",dt.FACE_LANDMARKS_LEFT_EYE),dt.FACE_LANDMARKS_LEFT_EYEBROW=dm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",dt.FACE_LANDMARKS_LEFT_EYEBROW),dt.FACE_LANDMARKS_LEFT_IRIS=Pv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",dt.FACE_LANDMARKS_LEFT_IRIS),dt.FACE_LANDMARKS_RIGHT_EYE=fm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",dt.FACE_LANDMARKS_RIGHT_EYE),dt.FACE_LANDMARKS_RIGHT_EYEBROW=pm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",dt.FACE_LANDMARKS_RIGHT_EYEBROW),dt.FACE_LANDMARKS_RIGHT_IRIS=Iv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",dt.FACE_LANDMARKS_RIGHT_IRIS),dt.FACE_LANDMARKS_FACE_OVAL=mm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",dt.FACE_LANDMARKS_FACE_OVAL),dt.FACE_LANDMARKS_CONTOURS=Lv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",dt.FACE_LANDMARKS_CONTOURS),dt.FACE_LANDMARKS_TESSELATION=Dv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",dt.FACE_LANDMARKS_TESSELATION);var gm=Ui([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function r_(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function a_(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function o_(t,e=!0){var n=[];for(let s of t){var i=Gu(s);t=[];for(let r of i.h())i=e&&fi(r,1)!=null?fi(r,1)??0:-1,t.push({score:Rn(r,2)??0,index:i,categoryName:fn(Lt(r,3))??""??"",displayName:fn(Lt(r,4))??""??""});n.push(t)}return n}var On=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Oe(t=this.m=new ev,0,1,e=new Gt),this.A=new Jp,Oe(this.m,0,2,this.A),this.G=new Zp,Oe(this.A,0,3,this.G),this.u=new Qx,Oe(this.A,0,2,this.u),this.i=new mA,Oe(this.m,0,3,this.i),Li(this.u,3,1),Ne(this.u,2,.5),Ne(this.A,4,.5),Ne(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return gt(this.m,Gt,1)}set baseOptions(t){Oe(this.m,0,1,t)}C(t){if("numHands"in t&&Li(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ne(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ne(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ne(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ha,n=e,i=rp(t.cannedGesturesClassifierOptions,gt(this.i,Ha,3)?.i());Oe(n,0,2,i),Oe(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&gt(this.i,Ha,3)?.h();return t.customGesturesClassifierOptions?(Oe(n=e=new Ha,0,2,i=rp(t.customGesturesClassifierOptions,gt(this.i,Ha,4)?.i())),Oe(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&gt(this.i,Ha,4)?.h(),this.v(t)}I(t,e){return r_(this),hs(this,t,e),a_(this)}M(t,e,n){return r_(this),us(this,t,n,e),a_(this)}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect"),xt(t,"hand_gestures"),xt(t,"hand_landmarks"),xt(t,"world_hand_landmarks"),xt(t,"handedness");var e=new Di;Ns(e,gA,this.m);var n=new ti;pi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"HAND_GESTURES:hand_gestures"),mt(n,"LANDMARKS:hand_landmarks"),mt(n,"WORLD_LANDMARKS:world_hand_landmarks"),mt(n,"HANDEDNESS:handedness"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Ll(r),this.landmarks.push(Dl(i));Le(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=$a(r),this.worldLandmarks.push(Ya(i));Le(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...o_(i,!1)),Le(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Le(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...o_(i)),Le(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function l_(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}On.prototype.recognizeForVideo=On.prototype.M,On.prototype.recognize=On.prototype.I,On.prototype.setOptions=On.prototype.C,On.createFromModelPath=function(t,e){return cs(On,t,e)},On.createFromModelBuffer=function(t,e){return ls(On,t,e)},On.createFromOptions=function(t,e){return os(On,t,e)},On.HAND_CONNECTIONS=gm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",On.HAND_CONNECTIONS);var kn=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Oe(t=this.i=new Jp,0,1,e=new Gt),this.u=new Zp,Oe(this.i,0,3,this.u),this.m=new Qx,Oe(this.i,0,2,this.m),Li(this.m,3,1),Ne(this.m,2,.5),Ne(this.u,2,.5),Ne(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return"numHands"in t&&Li(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ne(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ne(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ne(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],hs(this,t,e),l_(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],us(this,t,n,e),l_(this)}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect"),xt(t,"hand_landmarks"),xt(t,"world_hand_landmarks"),xt(t,"handedness");var e=new Di;Ns(e,_A,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"LANDMARKS:hand_landmarks"),mt(n,"WORLD_LANDMARKS:world_hand_landmarks"),mt(n,"HANDEDNESS:handedness"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Ll(r),this.landmarks.push(Dl(i));Le(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=$a(r),this.worldLandmarks.push(Ya(i));Le(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,l=[];for(let o of i){i=Gu(o);let c=[];for(let h of i.h())c.push({score:Rn(h,2)??0,index:fi(h,1)??0??-1,categoryName:fn(Lt(h,3))??""??"",displayName:fn(Lt(h,4))??""??""});l.push(c)}a.call(r,...l),Le(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};kn.prototype.detectForVideo=kn.prototype.G,kn.prototype.detect=kn.prototype.A,kn.prototype.setOptions=kn.prototype.C,kn.createFromModelPath=function(t,e){return cs(kn,t,e)},kn.createFromModelBuffer=function(t,e){return ls(kn,t,e)},kn.createFromOptions=function(t,e){return os(kn,t,e)},kn.HAND_CONNECTIONS=gm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",kn.HAND_CONNECTIONS);var Nv=Ui([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function c_(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function h_(t){try{if(!t.G)return t.i;t.G(t.i)}finally{rm(t)}}function Xh(t,e){t=Ll(t),e.push(Dl(t))}var rt=class extends mi{constructor(t,e){super(new as(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Oe(t=this.m=new rv,0,1,e=new Gt),this.M=new Zp,Oe(this.m,0,2,this.M),this.ya=new xA,Oe(this.m,0,3,this.ya),this.u=new Vu,Oe(this.m,0,4,this.u),this.I=new Kx,Oe(this.m,0,5,this.I),this.A=new iv,Oe(this.m,0,6,this.A),this.R=new sv,Oe(this.m,0,7,this.R),Ne(this.u,2,.5),Ne(this.u,3,.3),Ne(this.I,2,.5),Ne(this.A,2,.5),Ne(this.A,3,.3),Ne(this.R,2,.5),Ne(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return gt(this.m,Gt,1)}set baseOptions(t){Oe(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Ne(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ne(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ne(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ne(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ne(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ne(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ne(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,c_(this),hs(this,t,i),h_(this)}xa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,c_(this),us(this,t,s,e),h_(this)}o(){var t=new _i;Kt(t,"input_frames_image"),xt(t,"pose_landmarks"),xt(t,"pose_world_landmarks"),xt(t,"face_landmarks"),xt(t,"left_hand_landmarks"),xt(t,"left_hand_world_landmarks"),xt(t,"right_hand_landmarks"),xt(t,"right_hand_world_landmarks");var e=new Di,n=new b1;pi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))$e(s,2,Ru(r,0,Ml));else{if(!(typeof r=="string"||r instanceof ts||_p(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Xa(s,2,Mu(r,!1),Gr())}})(n,this.m.h());var i=new ti;pi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),ru(i,8,b1,n),zt(i,"IMAGE:input_frames_image"),mt(i,"POSE_LANDMARKS:pose_landmarks"),mt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),mt(i,"FACE_LANDMARKS:face_landmarks"),mt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),mt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),mt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),mt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Ni(t,i),sm(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Xh(s,this.i.poseLandmarks),Le(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Le(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=$a(s),a.push(Ya(s)),Le(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Le(this,s)}),this.outputPoseSegmentationMasks&&(mt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),xu(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[yu(this,s,!0,!this.G)],Le(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Le(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Xh(s,this.i.faceLandmarks),Le(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Le(this,s)}),this.outputFaceBlendshapes&&(xt(t,"extra_blendshapes"),mt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=Gu(s),a.push(tm(s.h()??[]))),Le(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Le(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Xh(s,this.i.leftHandLandmarks),Le(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Le(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=$a(s),a.push(Ya(s)),Le(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Le(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Xh(s,this.i.rightHandLandmarks),Le(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Le(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=$a(s),a.push(Ya(s)),Le(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Le(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};rt.prototype.detectForVideo=rt.prototype.xa,rt.prototype.detect=rt.prototype.ea,rt.prototype.setOptions=rt.prototype.C,rt.createFromModelPath=function(t,e){return cs(rt,t,e)},rt.createFromModelBuffer=function(t,e){return ls(rt,t,e)},rt.createFromOptions=function(t,e){return os(rt,t,e)},rt.HAND_CONNECTIONS=gm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",rt.HAND_CONNECTIONS),rt.POSE_CONNECTIONS=Nv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",rt.POSE_CONNECTIONS),rt.FACE_LANDMARKS_LIPS=hm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",rt.FACE_LANDMARKS_LIPS),rt.FACE_LANDMARKS_LEFT_EYE=um,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",rt.FACE_LANDMARKS_LEFT_EYE),rt.FACE_LANDMARKS_LEFT_EYEBROW=dm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",rt.FACE_LANDMARKS_LEFT_EYEBROW),rt.FACE_LANDMARKS_LEFT_IRIS=Pv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",rt.FACE_LANDMARKS_LEFT_IRIS),rt.FACE_LANDMARKS_RIGHT_EYE=fm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",rt.FACE_LANDMARKS_RIGHT_EYE),rt.FACE_LANDMARKS_RIGHT_EYEBROW=pm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",rt.FACE_LANDMARKS_RIGHT_EYEBROW),rt.FACE_LANDMARKS_RIGHT_IRIS=Iv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",rt.FACE_LANDMARKS_RIGHT_IRIS),rt.FACE_LANDMARKS_FACE_OVAL=mm,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",rt.FACE_LANDMARKS_FACE_OVAL),rt.FACE_LANDMARKS_CONTOURS=Lv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",rt.FACE_LANDMARKS_CONTOURS),rt.FACE_LANDMARKS_TESSELATION=Dv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",rt.FACE_LANDMARKS_TESSELATION);var ui=class extends mi{constructor(t,e){super(new as(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},Oe(t=this.i=new av,0,1,e=new Gt)}D(){return"ImageClassifier"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return Oe(this.i,0,2,rp(t,gt(this.i,jp,2))),this.v(t)}u(t,e){return this.m={classifications:[]},hs(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},us(this,t,n,e),this.m}o(){var t=new _i;Kt(t,"input_image"),Kt(t,"norm_rect"),xt(t,"classifications");var e=new Di;Ns(e,vA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),zt(n,"IMAGE:input_image"),zt(n,"NORM_RECT:norm_rect"),mt(n,"CLASSIFICATIONS:classifications"),n.C(e),Ni(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.m=PA(rA(i)),Le(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ui.prototype.classifyForVideo=ui.prototype.A,ui.prototype.classify=ui.prototype.u,ui.prototype.setOptions=ui.prototype.C,ui.createFromModelPath=function(t,e){return cs(ui,t,e)},ui.createFromModelBuffer=function(t,e){return ls(ui,t,e)},ui.createFromOptions=function(t,e){return os(ui,t,e)};var Qn=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect",!0),this.i=new ov,this.embeddings={embeddings:[]},Oe(t=this.i,0,1,e=new Gt)}D(){return"ImageEmbedder"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){var e=this.i,n=gt(this.i,C1,2);return n=n?X_(n):new C1,t.l2Normalize!==void 0?$e(n,1,tu(t.l2Normalize)):"l2Normalize"in t&&$e(n,1),t.quantize!==void 0?$e(n,2,tu(t.quantize)):"quantize"in t&&$e(n,2),Oe(e,0,2,n),this.v(t)}m(t,e){return hs(this,t,e),this.embeddings}u(t,e,n){return us(this,t,n,e),this.embeddings}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect"),xt(t,"embeddings_out");var e=new Di;Ns(e,yA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"EMBEDDINGS:embeddings_out"),n.C(e),Ni(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=cA(i),this.embeddings=(function(r){return{embeddings:Kr(r,lA,1).map(a=>{var l={headIndex:fi(a,3)??0??-1,headName:fn(Lt(a,4))??""??""};if(Y_(a,1,Kh))a=Dr(a=Qf(a,aA,1,Kh),1,ei),l.floatEmbedding=a.slice();else{let o=new Uint8Array(0);l.quantizedEmbedding=Qf(a,oA,2,Kh)?.h()?.j()??o}return l}),timestampMs:dv(Lt(r,2,void 0,iu)??q_)}})(i),Le(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Qn.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=D1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=D1(L1(t.quantizedEmbedding),L1(e.quantizedEmbedding))}return t},Qn.prototype.embedForVideo=Qn.prototype.u,Qn.prototype.embed=Qn.prototype.m,Qn.prototype.setOptions=Qn.prototype.C,Qn.createFromModelPath=function(t,e){return cs(Qn,t,e)},Qn.createFromModelBuffer=function(t,e){return ls(Qn,t,e)},Qn.createFromOptions=function(t,e){return os(Qn,t,e)};var mp=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function QA(t){var e=(function(n){return Kr(n,ti,1)})(t.ga()).filter(n=>(fn(Lt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(gt(e[0],Di,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=fn(Lt(n,1))??""})}function u_(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function d_(t){try{let e=new mp(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{rm(t)}}mp.prototype.close=mp.prototype.close;var Bn=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new cv,this.I=new bA,Oe(this.i,0,3,this.I),Oe(t=this.i,0,1,e=new Gt)}D(){return"ImageSegmenter"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?$e(this.i,2,Ts(t.displayNamesLocale)):"displayNamesLocale"in t&&$e(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){QA(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,u_(this),hs(this,t,i),d_(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,u_(this),us(this,t,s,e),d_(this)}A(){return this.u}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect");var e=new Di;Ns(e,MA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),n.C(e),Ni(t,n),sm(this,t),this.outputConfidenceMasks&&(xt(t,"confidence_masks"),mt(n,"CONFIDENCE_MASKS:confidence_masks"),xu(this,"confidence_masks"),this.h.ta("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>yu(this,r,!0,!this.m)),Le(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Le(this,i)})),this.outputCategoryMask&&(xt(t,"category_mask"),mt(n,"CATEGORY_MASK:category_mask"),xu(this,"category_mask"),this.h.sa("category_mask",(i,s)=>{this.categoryMask=yu(this,i,!1,!this.m),Le(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Le(this,i)})),xt(t,"quality_scores"),mt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Le(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Bn.prototype.getLabels=Bn.prototype.A,Bn.prototype.segmentForVideo=Bn.prototype.G,Bn.prototype.segment=Bn.prototype.segment,Bn.prototype.setOptions=Bn.prototype.C,Bn.createFromModelPath=function(t,e){return cs(Bn,t,e)},Bn.createFromModelBuffer=function(t,e){return ls(Bn,t,e)},Bn.createFromOptions=function(t,e){return os(Bn,t,e)};var eT={0:0,1:1,2:2,3:3};function Wf(){return nm()?void 0:document.createElement("canvas")}var zn=class extends vu{constructor(t,e){super(new WA(t,e)),this.u=new Jr,this.delegate="CPU",this.i=0,this.baseOptions=new Gt,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=im(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:r,width:a,height:l}){if(a<=0||l<=0)throw Error(`Invalid image dimensions: ${a}x${l}. Dimensions must be positive.`);if(r%(a*l)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*l}).`);if((r/=a*l)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ga:t.length,width:e,height:n});var s=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,s),this.m=s,!this.l._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(o){o=o.map(({isCompleted:h,brushMode:d,point:u})=>{d=eT[d]??0,u=u.map(({x:p,y:x})=>{var m=new wA;return Xa(m,1,p==null?p:Yf(p),0),Xa(m,2,x==null?x:Yf(x),0),m});var f=new EA;return Xa(f,3,tu(h),!1),Xa(f,1,Ps(d),0),Jf(f,2,u),f});var c=new AA;return Jf(c,1,o),TA(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(r=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.j?.ma(a);let o=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var l=new Float32Array(this.l.HEAPU8.buffer,r,this.l.HEAPU32[s/4]/4);let h=new Float32Array(l);if(l=o*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==l)throw Error("Unsupported channel count: "+h.length/l);return new $t([h],!0,!1,this.h.l.canvas??void 0,this.u,o,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),r!==0&&this.l._free(r)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new pu;if(this.delegate==="GPU"){var e=new Fx;Rs(t,2,Cs,e)}else Li(e=new jE,1,4),Rs(t,1,Cs,e);if(Oe(this.baseOptions,0,3,t),t=uA(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function tT(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],s=0;;){let{done:r,value:a}=await n.read();if(r)break;i.push(a),s+=a.byteLength}n=new Uint8Array(s),s=0;for(let r of i)n.set(r,s),s+=r.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function Wr(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function pl(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function Xf(t,e){var n=e.baseOptions??{},i=(function(d){if((d=d??"GPU")!=="CPU"&&d!=="GPU")throw Error(`Unsupported delegate: ${String(d)}`);return d})(n.delegate),s=e.gpuOptions?.device,r=(function(d){switch(d){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${d}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var l of a)if(l.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await tT(n)).byteLength===0)throw Error("The model asset is empty.");(l=await Sv(Ft,t.wasmLoaderPath,null,null,{locateFile:d=>d.endsWith(".wasm")?t.wasmBinaryPath.toString():d})).delegate=i,l.i=gv("MaskTracker","VIDEO",l.ha());var o=l.h,c=0,h=0;try{if(i==="GPU"&&s)o.preinitializedWebGPUDevice=s;else if(i==="GPU"){let u=o.preinitializedWebGPUDevice!==void 0;if(!await YA(o))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");u||(l.u=o.preinitializedWebGPUDevice??null)}if(c=Wr(o,n.byteLength),o.HEAPU8.set(n,c),a.length>0)for(h=Wr(o,4*a.length*4),s=0;s<a.length;++s)o.HEAPF32.set(a[s],(h>>2)+4*s);let d=await o.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,r,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!d)throw Error(`MaskTracker.create failed: ${_m(l)}`);return l.handle=d,l.i.ja(),l}catch(d){try{l.i.close()}finally{Uv(l)}throw d}finally{c&&o._free(c),h&&o._free(h)}}function _m(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function Uv(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function bu(t,e,n,i,s){var r=t.D.length;if(n=t.h.ccall(n,"number",i,s),t=_m(t,r),!n)throw Error(`${e} failed: ${t}`)}function ws(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function f_(t,e,n,i,s){var r=s.positivePoints??[],a=s.negativePoints??[],l=r.length+a.length,o=0;try{if(l>0){let h=(o=Wr(t.h,3*l*4))>>2;for(let d=0;d<r.length;++d)t.h.HEAPF32[h]=r[d].x,t.h.HEAPF32[h+1]=r[d].y,t.h.HEAPF32[h+2]=1,h+=3;for(r=0;r<a.length;++r)t.h.HEAPF32[h]=a[r].x,t.h.HEAPF32[h+1]=a[r].y,t.h.HEAPF32[h+2]=0,h+=3}let c=s.box;bu(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,o,l,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{o&&t.h._free(o)}}function p_(t,e,n,i,s){var r=s.positiveStrokes??[];s=s.negativeStrokes??[];var a=[...r,...s],l=0;for(var o of a)l+=o.points.length;var c=o=0;try{a.length>0&&(o=Wr(t.h,4*a.length)),l>0&&(c=Wr(t.h,2*l*4)),l=c>>2;for(let h=0;h<a.length;++h){let d=a[h].points;t.h.HEAP32[(o>>2)+h]=d.length;for(let u of d)t.h.HEAPF32[l]=u.x,t.h.HEAPF32[l+1]=u.y,l+=2}bu(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,o,r.length,s.length])}finally{o&&t.h._free(o),c&&t.h._free(c)}}function m_(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{Uv(t)}}}}zn.prototype.close=zn.prototype.close,zn.prototype.segment=zn.prototype.segment,zn.prototype.setImage=zn.prototype.G,zn.prototype.setOptions=zn.prototype.C,zn.createFromModelPath=async function(t,e){var{O:n,value:i}=await ja(t,e,()=>zr());return Zh(zn,Wf(),n,{baseOptions:{modelAssetPath:i}})},zn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await ja(t,e,()=>zr());return Zh(zn,Wf(),n,{baseOptions:{modelAssetBuffer:i}})},zn.createFromOptions=async function(t,e){var{O:n,value:i}=await ja(t,e,()=>zr());return t=i.canvas??Wf(),Zh(zn,t,n,i)};var Ft=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new IA,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){ws(this),pl(t),f_(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){ws(this),pl(t),p_(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){ws(this),pl(t),f_(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){ws(this),pl(t),p_(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return ws(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){ws(this),pl(t),bu(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){ws(this),bu(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(ws(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,l){if(typeof ImageData<"u"?l instanceof ImageData:"data"in l)return l;var o=typeof HTMLVideoElement<"u"&&l instanceof HTMLVideoElement?l.videoWidth:l.width,c=typeof HTMLVideoElement<"u"&&l instanceof HTMLVideoElement?l.videoHeight:l.height;if(o<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(o,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===o&&a.o.height===c||(a.o.width=o,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,o,c),a.v.drawImage(l,0,0,o,c),a.v.getImageData(0,0,o,c)})(this,t);t=n.width;var i=n.height,s=n.data,r=s.byteLength;if(!(s instanceof Uint8ClampedArray)||t<=0||i<=0||r!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,l){return new Promise((o,c)=>{a.j.push(()=>{l().then(o,c).finally(()=>{a.h=!1,N1(a)})}),N1(a)})})(this.U,()=>(async function(a,l,o){ws(a);var c=l.width,h=l.height,d=(l=l.data).byteLength;d>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=Wr(a.h,d),a.F=d),a.h.HEAPU8.set(l,a.j),a.A=!0;try{var u=a.J++;a.delegate==="GPU"?a.i?.la(u):a.i?.ka(u);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,d,c,h,o],{async:!0})}catch(w){throw a.D.length=0,w}if(!f)throw Error(`trackForVideo() failed: ${_m(a)}`);a.D.length=0,a.i?.ma(u);let p=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),x=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),m=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),g=Wr(a.h,28);c=g+4,h=[];try{for(u=0;u<p;++u){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,u,g,c]))throw Error(`trackForVideo() failed to read object ${u}.`);f=c>>2;let w,R=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,u]);if(R&&x>0&&m>0){let M=new Uint8ClampedArray(x*m*4);M.set(a.h.HEAPU8.subarray(R,R+M.length)),w=new ImageData(M,x,m)}h.push({id:a.h.HEAP32[g>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:w})}}finally{a.h._free(g)}let y,T=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(T&&x>0&&m>0){let w=new Uint8ClampedArray(x*m*4);w.set(a.h.HEAPU8.subarray(T,T+w.length)),y=new ImageData(w,x,m)}return{objects:h,categoryMask:y,timestampMs:o}}finally{if(a.A=!1,a.m)try{m_(a)}catch(p){console.error("MaskTracker.close() failed:",p)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||m_(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};Ft.prototype.close=Ft.prototype.close,Ft.prototype.trackForVideo=Ft.prototype.R,Ft.prototype.reset=Ft.prototype.K,Ft.prototype.removeObject=Ft.prototype.I,Ft.prototype.supportsStrokes=Ft.prototype.M,Ft.prototype.updateObjectFromStrokes=Ft.prototype.ea,Ft.prototype.updateObject=Ft.prototype.ca,Ft.prototype.addObjectFromStrokes=Ft.prototype.L,Ft.prototype.addObject=Ft.prototype.G,Ft.createFromModelBuffer=function(t,e,n="GPU"){return Xf(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},Ft.createFromModelPath=function(t,e,n="GPU"){return Xf(t,{baseOptions:{modelAssetPath:e,delegate:n}})},Ft.createFromOptions=Xf;var di=class extends mi{constructor(t,e){super(new as(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},Oe(t=this.i=new hv,0,1,e=new Gt)}D(){return"ObjectDetector"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?$e(this.i,2,Ts(t.displayNamesLocale)):"displayNamesLocale"in t&&$e(this.i,2),t.maxResults!==void 0?Li(this.i,3,t.maxResults):"maxResults"in t&&$e(this.i,3),t.scoreThreshold!==void 0?Ne(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&$e(this.i,4),t.categoryAllowlist!==void 0?au(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&$e(this.i,5),t.categoryDenylist!==void 0?au(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&$e(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},hs(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},us(this,t,n,e),this.m}o(){var t=new _i;Kt(t,"input_frame_gpu"),Kt(t,"norm_rect"),xt(t,"detections");var e=new Di;Ns(e,RA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),zt(n,"IMAGE:input_frame_gpu"),zt(n,"NORM_RECT:norm_rect"),mt(n,"DETECTIONS:detections"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=qx(r),this.m.detections.push(fv(i));Le(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};di.prototype.detectForVideo=di.prototype.A,di.prototype.detect=di.prototype.u,di.prototype.setOptions=di.prototype.C,di.createFromModelPath=function(t,e){return cs(di,t,e)},di.createFromModelBuffer=function(t,e){return ls(di,t,e)},di.createFromOptions=function(t,e){return os(di,t,e)};var gp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function g_(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function __(t){try{let e=new gp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{rm(t)}}gp.prototype.close=gp.prototype.close;var bn=class extends mi{constructor(t,e){super(new as(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Oe(t=this.i=new uv,0,1,e=new Gt),this.A=new sv,Oe(this.i,0,3,this.A),this.m=new iv,Oe(this.i,0,2,this.m),Li(this.m,4,1),Ne(this.m,2,.5),Ne(this.A,2,.5),Ne(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return gt(this.i,Gt,1)}set baseOptions(t){Oe(this.i,0,1,t)}C(t){return"numPoses"in t&&Li(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ne(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ne(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ne(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,g_(this),hs(this,t,i),__(this)}I(t,e,n,i){var s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,g_(this),us(this,t,s,e),__(this)}o(){var t=new _i;Kt(t,"image_in"),Kt(t,"norm_rect"),xt(t,"normalized_landmarks"),xt(t,"world_landmarks"),xt(t,"segmentation_masks");var e=new Di;Ns(e,CA,this.i);var n=new ti;pi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),mt(n,"NORM_LANDMARKS:normalized_landmarks"),mt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Ni(t,n),sm(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=Ll(r),this.landmarks.push(Dl(i));Le(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Le(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=$a(r),this.worldLandmarks.push(Ya(i));Le(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Le(this,i)}),this.outputSegmentationMasks&&(mt(n,"SEGMENTATION_MASK:segmentation_masks"),xu(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>yu(this,r,!0,!this.u)),Le(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Le(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};bn.prototype.detectForVideo=bn.prototype.I,bn.prototype.detect=bn.prototype.G,bn.prototype.setOptions=bn.prototype.C,bn.createFromModelPath=function(t,e){return cs(bn,t,e)},bn.createFromModelBuffer=function(t,e){return ls(bn,t,e)},bn.createFromOptions=function(t,e){return os(bn,t,e)},bn.POSE_CONNECTIONS=Nv,Tt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",bn.POSE_CONNECTIONS);async function Ov(){let t=await sr.forVisionTasks(new URL("./wasm",document.baseURI).href);return bn.createFromOptions(t,{baseOptions:{modelAssetPath:new URL("./assets/pose.task",document.baseURI).href,delegate:"CPU"},runningMode:"IMAGE",numPoses:1,outputSegmentationMasks:!1,minPoseDetectionConfidence:.37,minPosePresenceConfidence:.38})}function kv(t,e,n){let i=document.createElement("canvas"),s=i.getContext("2d",{alpha:!1}),{width:r,height:a,media:l}=n,o=Math.min(1,760/Math.max(r,a)),c=t>=3?[0,1,-1]:[0],h=0;function d(u){i.width=Math.ceil((u?a:r)*o*1.18),i.height=Math.ceil((u?r:a)*o*1.18),s.fillStyle="#252e3b",s.fillRect(0,0,i.width,i.height),s.translate(i.width/2,i.height/2),s.rotate(u*Math.PI/2),s.scale(o,o),s.translate(-r/2,-a/2),s.drawImage(l,0,0,r,a);let f=s.getTransform().inverse(),p=e.detect(i);try{if(!p.landmarks?.length)return null;let x=p.landmarks[0].map(({x:m,y:g,visibility:y})=>{let T=f.transformPoint({x:m*i.width,y:g*i.height});return{x:T.x,y:T.y,visibility:y}});return Kg(t,x,r,a)}finally{p.close?.()}}return function(){let f=null;for(let p of new Set([h,...c])){let x=d(p);if(x&&(!f||x.quality>f.quality)&&(h=p,f=x),f&&f.quality>.76)break}return f}}function Fv(t,e,n,i){return new Promise((s,r)=>{if(n.aborted){r(n.reason);return}let a=()=>h(),l=()=>h(new Error("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4EFD\u6587\u4EF6\u3002\u8BF7\u8BD5\u8BD5 JPG\u3001PNG \u56FE\u7247\u6216 H.264 \u7F16\u7801\u7684 MP4 \u89C6\u9891\u3002")),o=()=>h(n.reason),c=setTimeout(()=>h(new Error("\u8BFB\u53D6\u8D85\u65F6\uFF0C\u8BF7\u6362\u7528\u8F83\u77ED\u7684\u89C6\u9891\u6216\u622A\u56FE\u3002")),18e3);function h(d){clearTimeout(c),t.removeEventListener(e,a),t.removeEventListener("error",l),n.removeEventListener("abort",o),d?r(d):s()}t.addEventListener(e,a),t.addEventListener("error",l),n.addEventListener("abort",o,{once:!0});try{i()}catch(d){h(d)}})}async function Bv(t,e){if(!t||!t.size)throw Error("\u6CA1\u6709\u8BFB\u5230\u56FE\u7247\u6216\u89C6\u9891\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002");let n=t.type.startsWith("video/")||/\.(mp4|mov|m4v|webm|ogv)$/i.test(t.name);if(!n&&!/^image\/(?!svg)/i.test(t.type)&&!/\.(png|jpe?g|webp|bmp|avif|heic)$/i.test(t.name))throw Error("\u8BF7\u9009\u62E9\u4E00\u5F20\u7167\u7247\u6216\u4E00\u6BB5\u89C6\u9891\u3002");let i=URL.createObjectURL(t),s=n?document.createElement("video"):new Image;n&&(s.preload="auto",s.playsInline=!0,s.muted=!0);let r=()=>{URL.revokeObjectURL(i),s.removeAttribute("src"),n&&s.load()};if(e.aborted)throw r(),e.reason;e.addEventListener("abort",r,{once:!0}),await Fv(s,n?"loadeddata":"load",e,()=>{s.src=i});let a=n?s.videoWidth:s.naturalWidth,l=n?s.videoHeight:s.naturalHeight;if(!a||!l)throw Error("\u56FE\u7247\u6216\u89C6\u9891\u5C3A\u5BF8\u5F02\u5E38\uFF0C\u8BF7\u6362\u4E00\u4E2A\u6587\u4EF6\u3002");if(n&&(!Number.isFinite(s.duration)||s.duration<=0))throw Error("\u89C6\u9891\u957F\u5EA6\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u6362\u4E00\u6BB5\u672C\u673A\u5F55\u5236\u7684\u89C6\u9891\u3002");let o=n?s.duration:0,c=Math.max(0,o-.025);return{media:s,width:a,height:l,video:n,duration:o,end:c,seek:async d=>{!n||Math.abs(s.currentTime-d)<1e-4&&!s.seeking&&s.readyState>=2||await Fv(s,"seeked",e,()=>{s.currentTime=Math.max(0,Math.min(c,d))})}}}var vm="#91face",Hv="#ffc281",Ul=t=>`<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,nT=Ul('<path d="M6 6l12 12M18 6L6 18"/>'),iT=Ul('<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>'),sT=Ul('<path d="M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>'),rT=Ul('<path d="M4 5H2V2h4m12 0h4v4M2 18v4h4m12 0h4v-4"/><path d="m6 16 5-5 4 1 3-6"/><circle cx="11" cy="11" r="1.5"/><circle cx="15" cy="12" r="1.5"/>'),aT=Ul('<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>'),zv=()=>new Promise(t=>setTimeout(t,8)),Xu=t=>{let e=Math.round(t*10);return Math.floor(e/600)+":"+(e%600/10).toFixed(1).padStart(4,"0")},Gv=(t,e)=>Math.round(t.measure(e))+"\xB0";function oT(t,e){return`
   <div class="mlai-head">
    <h2 id="mlai-title">${rT}AI \u5BF9\u7167</h2><span>${String(e).padStart(2,"0")}\u3000${t.name}</span>
    <button class="mlai-icon" data-a="close" aria-label="\u5173\u95ED AI \u5BF9\u7167">${nT}</button>
   </div>
   <input data-a="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,video/*" hidden>
   <div class="mlai-intro" data-a="intro">
    <div class="mlai-drop">
     <div class="mlai-spot">${sT}</div>
     <h3>\u628A\u81EA\u5DF1\u7684\u52A8\u4F5C\u548C\u793A\u8303\u53E0\u5728\u4E00\u8D77</h3>
     <p>${t.hint}<br>\u53EF\u5C06\u672C\u673A\u7167\u7247\u6216\u89C6\u9891\u62D6\u5230\u8FD9\u91CC\uFF0C\u5EFA\u8BAE\u4E00\u6B21\u62CD\u4E00\u4E2A\u52A8\u4F5C\u3002</p>
     <div class="mlai-row">
      <button data-a="select" class="mlai-primary">\u9009\u62E9\u7167\u7247\u6216\u89C6\u9891</button>
      <button data-a="demo">\u8BD5\u7528\u793A\u8303\u56FE</button>
     </div>
    </div>
    <div class="mlai-error" data-a="error" role="alert" hidden></div>
   </div>
   <div class="mlai-work" data-a="work" hidden>
    <div class="mlai-view">
     <div class="mlai-box">
      <canvas data-a="canvas" aria-label="\u539F\u59CB\u753B\u9762\u53CA\u80A9\u9ACB\u819D\u8E1D\u8BC6\u522B\u8FDE\u7EBF"></canvas>
      <div class="mlai-loading" data-a="loading" hidden>
       <span class="mlai-spin"></span><span data-a="status" role="status">\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026</span>
      </div>
     </div>
     <div class="mlai-calibrate" data-a="calibrate" hidden><span>\u62D6\u52A8\u6A59\u8272\u5173\u8282\u70B9\uFF0C\u6821\u51C6\u8FD9\u4E00\u5E27</span><button data-a="restore" disabled>\u6062\u590D AI \u8BC6\u522B</button></div>
     <div class="mlai-video" data-a="video" hidden>
      <div><span data-a="clock"></span><button data-a="peak"></button></div>
      <input type="range" min="0" step="0.001" value="0" data-a="scrub" aria-label="\u89C6\u9891\u65F6\u95F4">
     </div>
    </div>
    <div class="mlai-controls">
     <div class="mlai-label"><span data-a="source"></span><button data-a="change">\u66F4\u6362\u6587\u4EF6</button></div>
     <div data-a="found" hidden>
      <h3>${t.metric}</h3>
      <div class="mlai-angles">
       <div><span><i></i><span data-a="subject">\u6211\u7684\u52A8\u4F5C</span></span><b data-a="mine"></b></div>
       <div><span><i></i>\u793A\u8303</span><b data-a="target"></b></div>
      </div>
      <p class="mlai-note" data-a="focus">${t.focus}</p>
      <div class="mlai-adjust">
       <div class="mlai-label"><span data-a="compare">\u793A\u8303\u8FDB\u5EA6</span><button data-a="match">\u81EA\u52A8\u5339\u914D</button></div>
       <input type="range" min="0" max="100" step="1" data-a="pose" value="0" aria-label="\u8C03\u6574\u793A\u8303\u59FF\u52BF">
       <div class="mlai-label"><button data-a="start">\u8D77\u59CB</button><button data-a="hold">\u505C\u4F4F</button></div>
      </div>
      <button data-a="save" class="mlai-primary">${aT} \u4FDD\u5B58\u5BF9\u7167\u56FE</button>
      <p class="mlai-note mlai-small" data-a="saved">\u542B\u539F\u753B\u9762\uFF0C\u4FDD\u5B58\u524D\u8BF7\u7559\u610F\u4E2A\u4EBA\u9690\u79C1\u3002</p>
     </div>
     <div data-a="unclear" class="mlai-unclear" hidden>
      <h3>\u8FD9\u4E00\u5E27\u65E0\u6CD5\u7A33\u5B9A\u5BF9\u7167</h3>
      <p>${t.hint}\u5C3D\u91CF\u7A7F\u4E0E\u80CC\u666F\u989C\u8272\u4E0D\u540C\u7684\u8863\u670D\uFF0C\u8BA9\u753B\u9762\u91CC\u53EA\u6709\u4E00\u4E2A\u4EBA\u3002</p>
      <p data-a="again"></p>
     </div>
     <div data-a="busy" class="mlai-unclear"><h3>\u6B63\u5728\u5B9A\u4F4D\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D</h3><p>\u9996\u6B21\u4F7F\u7528\u9700\u8981\u52A0\u8F7D\u672C\u5730\u8BC6\u522B\u6A21\u578B\u3002</p></div>
     <p class="mlai-note mlai-small" data-a="caution">\u89D2\u5EA6\u662F\u753B\u9762\u4F30\u8BA1\u503C\uFF0C\u53D7\u673A\u4F4D\u548C\u906E\u6321\u5F71\u54CD\u3002\u4EC5\u4F9B\u5BF9\u7167\uFF0C\u65E0\u6CD5\u5224\u65AD\u9AA8\u76C6\u524D\u503E\u6216\u808C\u8089\u53D1\u529B\u3002</p>
    </div>
   </div>
   <div class="mlai-foot">${iT}<span>\u672C\u673A\u8BC6\u522B\uFF0C\u6587\u4EF6\u4E0D\u4F1A\u4E0A\u4F20\u3002\u5173\u95ED\u540E\u6E05\u9664\u672C\u6B21\u5BF9\u7167\u3002</span></div>`}function Vv(t,e,n,i,s){t.save(),t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(2,5,10,.82)",t.shadowBlur=s*.85,t.strokeStyle=n,t.lineWidth=s*.6,i&&t.setLineDash([s*1.35,s*1.2]),t.beginPath();for(let r=0;r<e.length;r++)r?t.lineTo(...e[r]):t.moveTo(...e[r]);t.stroke(),t.setLineDash([]);for(let r of e)t.beginPath(),t.arc(r[0],r[1],s*(i?1.28:.72),0,Math.PI*2),t.fillStyle=n,i?(t.lineWidth=s*.43,t.stroke()):t.fill();t.restore()}function lT(t,e,n,i,s){let r=document.createElement("canvas");r.width=1440;let a=Math.min(1440/t.width,1490/t.height),l=Math.round(t.height*a),o=Math.round(t.width*a);r.height=l+296;let c=r.getContext("2d");c.fillStyle="#0d151f",c.fillRect(0,0,r.width,r.height),c.drawImage(t,(r.width-o)/2,100,o,l);let h=(d,u,f,p,x,m="left")=>{c.fillStyle=p,c.textAlign=m,c.font="500 "+x+'px "Microsoft Yahei", sans-serif',c.fillText(d,u,f)};h("\u6C90\u5149\u5B9E\u9A8C\u5BA4   /   AI \u5BF9\u7167",48,66,vm,37),h(e,1390,66,"#f5f8ff",39,"right"),h(n[0],48,l+181,Hv,40),h(n[1],474,l+181,vm,40),h(i,1390,l+181,"#f5f8ff",34,"right"),h("\u6309\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u7684\u753B\u9762\u4F4D\u7F6E\u4F30\u7B97\uFF0C\u53D7\u673A\u4F4D\u548C\u906E\u6321\u5F71\u54CD\uFF0C\u4EC5\u4F9B\u52A8\u4F5C\u5BF9\u7167\u3002",48,l+246,"#b9c6d5",27),r.toBlob(d=>{if(!d||!t.isConnected)return;let u=URL.createObjectURL(d),f=document.createElement("a");f.href=u,f.download="\u6C90\u5149\u5B9E\u9A8C\u5BA4_"+e+"_\u5BF9\u7167.png",f.click(),setTimeout(()=>URL.revokeObjectURL(u),4e3),s()},"image/png")}var xm=null;function Wv({id:t,reference:e,onProgress:n,onClose:i,sample:s}){xm?.();let r=cl[t],a=Zg(t,e),l=document.createElement("dialog");l.setAttribute("aria-labelledby","mlai-title"),l.className="mlai",l.innerHTML=oT(r,t),document.body.append(l);let o=Object.fromEntries([...l.querySelectorAll("[data-a]")].map(E=>[E.dataset.a,E])),c=o.canvas.getContext("2d",{alpha:!1}),h=null,d=null,u=null,f=!1,p=null,x;function m(){p?.abort(),p=null,h=null,clearTimeout(x),o.file.value="",o.canvas.width=o.canvas.height=1,o.scrub.disabled=!0,o.peak.disabled=!0,o.scrub.oninput=null,o.scrub.onchange=null,o.peak.onclick=null,A=null,o.calibrate.hidden=!0,o.canvas.classList.remove("editable"),o.work.hidden=!0,o.intro.hidden=!1,o.error.hidden=!0,l.classList.remove("mlai-loaded")}function g(){f||(f=!0,m(),d?.close(),d=u=null,l.close(),l.remove(),xm=null,i?.())}xm=g;function y(E){m(),o.error.textContent=E?.message||"\u5F53\u524D\u6587\u4EF6\u65E0\u6CD5\u5206\u6790\uFF0C\u8BF7\u66F4\u6362\u7167\u7247\u6216\u89C6\u9891\u3002",o.error.hidden=!1}async function T(){return u||(u=Ov().then(E=>f?(E.close(),null):(d=E,E)).catch(()=>{throw u=null,Error("\u65E0\u6CD5\u542F\u52A8\u672C\u5730 AI \u6A21\u578B\uFF0C\u8BF7\u901A\u8FC7\u5B9E\u9A8C\u5BA4\u7684\u672C\u5730\u7F51\u5740\u6253\u5F00\uFF0C\u6216\u6362\u7528\u652F\u6301 WebAssembly \u7684\u6D4F\u89C8\u5668\u3002")})),u}function w(E){o.loading.hidden=!1,o.status.textContent=E,o.found.hidden=o.unclear.hidden=!0,o.busy.hidden=!1}function R(E){let{media:N,width:B,height:F}=h.input,{x:q,y:G,w:$,h:Y}=E||{x:0,y:0,w:B,h:F},ee=Math.min(1,1800/Math.max($,Y)),_e=Math.max(1,Math.round($*ee)),X=Math.max(1,Math.round(Y*ee));return(o.canvas.width!==_e||o.canvas.height!==X)&&(o.canvas.width=_e,o.canvas.height=X),c.fillStyle="#182331",c.fillRect(0,0,o.canvas.width,o.canvas.height),c.drawImage(N,q*ee,G*ee,B*ee,F*ee),te=>te.map(ae=>[(ae[0]+q)*ee,(ae[1]+G)*ee])}function M(E,N=!1){let{hit:B,layout:F}=h;if(!B)return;let q=a.project(B,E);o.mine.textContent=Gv(r,B.pose),o.target.textContent=Gv(r,q),o.pose.value=String(E),o.compare.textContent=N?"\u6700\u63A5\u8FD1\u7684\u793A\u8303 \xB7 "+E+"%":E===100?"\u5BF9\u7167\u505C\u4F4F\u59FF\u52BF":E===0?"\u5BF9\u7167\u8D77\u59CB\u59FF\u52BF":"\u793A\u8303\u8FDB\u5EA6 "+E+"%",o.focus.textContent=h.demo?"\u8BD5\u7528\u56FE\u4E5F\u7531 AI \u73B0\u573A\u4F30\u70B9\uFF0C\u4E0E\u793A\u8303\u6807\u8BB0\u53EF\u80FD\u6709\u504F\u5DEE\u3002":r.focus,o.saved.textContent="\u542B\u539F\u753B\u9762\uFF0C\u4FDD\u5B58\u524D\u8BF7\u7559\u610F\u4E2A\u4EBA\u9690\u79C1\u3002";let G=R(F),$=Math.max(.9,Math.max(o.canvas.width,o.canvas.height)*.01);Vv(c,G(B.pose),Hv,!1,$),Vv(c,G(q),vm,!0,$),n?.(E/100)}function _(E,N,B=!1){if(A=null,o.calibrate.hidden=!E,o.restore.disabled=!0,o.canvas.classList.toggle("editable",!!E),o.subject.textContent=h.demo?"\u8BC6\u522B\u7ED3\u679C":"\u6211\u7684\u52A8\u4F5C",h.prediction=E,h.hit=E,o.loading.hidden=o.busy.hidden=!0,o.found.hidden=!E,o.unclear.hidden=!!E,o.clock.textContent=Xu(N)+" / "+Xu(h.input.duration),o.scrub.value=String(N),E){h.match=a.match(E);let{width:F,height:q}=h.input,G=Array.from({length:21},(te,ae)=>a.project(E,5*ae)).flat(),$=.024*Math.max(F,q),Y=G.map(([te])=>te),ee=G.map(([,te])=>te),_e=Math.max(0,$-Math.min(...Y)),X=Math.max(0,$-Math.min(...ee));h.layout={x:_e,y:X,w:_e+Math.max(F,$+Math.max(...Y)),h:X+Math.max(q,$+Math.max(...ee))},M(B?100:h.match,!B)}else o.mine.textContent=o.target.textContent="",R(),o.again.textContent=h.input.video?"\u53EF\u4EE5\u62D6\u52A8\u4E0B\u65B9\u8FDB\u5EA6\u6761\uFF0C\u6362\u4E00\u5E27\u518D\u770B\u3002":"\u8BF7\u6362\u4E00\u5F20\u6E05\u6670\u7684\u4FA7\u9762\u7167\u7247\u518D\u8BD5\u3002"}async function S(E,N,B){let F=Math.max(2,Math.min(36,Math.ceil(E.duration*6)+1)),q=null,G=0;for(let X=0;X<F;X++){let te=E.end*X/(F-1);if(await E.seek(te),B.aborted||(o.status.textContent="\u9010\u5E27\u62BD\u6837\u3000"+(X+1)+" / "+F,R(),await zv(),B.aborted))return;let ae=N();ae&&(G++,(!q||ae.score>q.hit.score)&&(q={hit:ae,t:te}))}let $=q?.t??0;if(await E.seek($),B.aborted)return;_(q?.hit??null,$),o.scrub.max=String(E.end),o.scrub.value=String($),o.video.hidden=!1,o.scrub.disabled=!1,o.peak.disabled=!G,o.peak.textContent=G?G===1?"\u5DF2\u8BC6\u522B\u5E27":"\u62BD\u6837 \xB7 "+r.peak:"\u672A\u627E\u5230\u6E05\u6670\u5E27",o.peak.title="\u5728 "+F+" \u4E2A\u62BD\u6837\u753B\u9762\u4E2D\u8BC6\u522B\u51FA "+G+" \u5E27";let Y=0,ee=async(X,te,ae=!1)=>{try{if(await E.seek(X),B.aborted||Y!==te)return;let Se=ae?q.hit:N();_(Se,X,!1)}catch(Se){!B.aborted&&Y===te&&y(Se)}};function _e(X,te=0,ae=!1){clearTimeout(x);let Se=++Y;o.save.disabled=!0,o.clock.textContent=Xu(X)+" / "+Xu(E.duration),o.loading.hidden=!1,o.status.textContent="\u8BFB\u53D6\u753B\u9762\u2026",x=setTimeout(async()=>{await ee(X,Se,ae),!B.aborted&&Y===Se&&(o.save.disabled=!1)},te)}o.peak.onclick=()=>{q&&_e(q.t,0,!0)},o.scrub.oninput=()=>_e(+o.scrub.value,95),o.scrub.onchange=()=>_e(+o.scrub.value)}async function L(E,N=!1){m(),p=new AbortController;let{signal:B}=p;o.intro.hidden=!0,o.work.hidden=!1,o.video.hidden=!0,o.save.disabled=!1,l.classList.add("mlai-loaded"),o.source.textContent=N?"\u793A\u8303\u56FE\u8BD5\u7528":"\u672C\u673A\u6587\u4EF6",o.subject.textContent=N?"\u8BC6\u522B\u7ED3\u679C":"\u6211\u7684\u52A8\u4F5C",w("\u6B63\u5728\u8BFB\u53D6\u753B\u9762\u2026");try{if(N&&(E=await s()),B.aborted)return;let F=await Bv(E,B);if(B.aborted)return;h={input:F,demo:N},R(),w("\u6B63\u5728\u542F\u52A8\u672C\u673A\u8BC6\u522B\u2026");let q=await T();if(B.aborted)return;let G=kv(t,q,F);if(w("\u6B63\u5728\u8BC6\u522B\u5173\u8282\u70B9\u2026"),await zv(),B.aborted)return;F.video?await S(F,G,B):_(G(),0)}catch(F){if(B.aborted)return;y(F instanceof Error&&/[\u4e00-\u9fa5]/.test(F.message)?F:Error("\u8BC6\u522B\u9047\u5230\u95EE\u9898\uFF0C\u8BF7\u8BD5\u8BD5\u66F4\u6E05\u6670\u7684\u7167\u7247\u6216\u8F83\u77ED\u7684\u89C6\u9891\u3002"))}}let A=null;function I(E){let{width:N,height:B,left:F,top:q}=o.canvas.getBoundingClientRect(),G=h.layout,$=Math.min(N/G.w,B/G.h),Y=(E.clientX-F-N/2)/$+G.w/2-G.x,ee=(E.clientY-q-B/2)/$+G.h/2-G.y;return{x:Y,y:ee,scale:$}}function O(E){if(!h?.hit||!o.loading.hidden||o.found.hidden)return-1;let{x:N,y:B,scale:F}=I(E),q=h.hit.pose.map(([$,Y])=>Math.hypot($-N,Y-B)*F),G=Math.min(...q);return G>(E.pointerType==="touch"?30:19)?-1:q.indexOf(G)}o.canvas.onpointerdown=E=>{if(A||E.button!==0)return;let N=O(E);if(N<0)return;let{x:B,y:F}=I(E),[q,G]=h.hit.pose[N];A={id:E.pointerId,i:N,dx:q-B,dy:G-F},o.canvas.setPointerCapture(E.pointerId)},o.canvas.onpointermove=E=>{if(!A){o.canvas.style.cursor=O(E)<0?"default":"grab";return}if(E.pointerId!==A.id||!h?.hit||!o.loading.hidden)return;let{width:N,height:B}=h.input,{x:F,y:q}=I(E),G=h.hit.pose.slice(),$=[Math.max(0,Math.min(N,F+A.dx)),Math.max(0,Math.min(B,q+A.dy))];G.some(([Y,ee],_e)=>Math.abs(_e-A.i)===1&&Math.hypot(Y-$[0],ee-$[1])<.034*Math.min(N,B))||(G[A.i]=$,h.hit={...h.hit,pose:G},h.match=a.match(h.hit),o.canvas.style.cursor="grabbing",o.restore.disabled=!1,o.subject.textContent="\u5DF2\u6821\u51C6",M(+o.pose.value),o.focus.textContent="\u5DF2\u624B\u52A8\u6821\u51C6\u8FD9\u4E00\u5E27\u3002"+r.focus)};function D(E){E.pointerId===A?.id&&(A=null,o.canvas.style.cursor="grab")}for(let E of["pointerup","pointercancel","lostpointercapture"])o.canvas.addEventListener(E,D);return o.restore.onclick=()=>{h?.prediction&&(h.hit=h.prediction,h.match=a.match(h.hit),o.restore.disabled=!0,o.subject.textContent=h.demo?"\u8BC6\u522B\u7ED3\u679C":"\u6211\u7684\u52A8\u4F5C",M(+o.pose.value))},o.change.onclick=m,o.select.onclick=()=>o.file.click(),o.demo.hidden=!s,o.demo.onclick=()=>L(null,!0),o.file.onchange=()=>{let E=o.file.files?.[0];E&&L(E)},o.pose.oninput=()=>M(+o.pose.value),o.match.onclick=()=>M(h.match,!0),o.start.onclick=()=>M(0),o.hold.onclick=()=>M(100),o.save.onclick=()=>{h?.hit&&lT(o.canvas,r.name,[o.subject.textContent+"\u3000"+o.mine.textContent,"\u793A\u8303\u3000"+o.target.textContent],r.metric,()=>{f||(o.saved.textContent="\u5BF9\u7167\u56FE\u5DF2\u751F\u6210\uFF0C\u8BF7\u67E5\u770B\u6D4F\u89C8\u5668\u4E0B\u8F7D\u3002")})},l.addEventListener("dragover",E=>{E.preventDefault(),l.classList.add("mlai-drag")}),l.addEventListener("dragleave",E=>{l.contains(E.relatedTarget)||l.classList.remove("mlai-drag")}),l.addEventListener("drop",E=>{E.preventDefault(),l.classList.remove("mlai-drag");let N=E.dataTransfer.files?.[0];N&&L(N)}),o.close.onclick=g,l.addEventListener("cancel",E=>{E.preventDefault(),g()}),l.addEventListener("keydown",E=>E.stopPropagation()),l.addEventListener("pointerdown",E=>{if(E.target===l){let N=l.getBoundingClientRect();(E.clientX<N.left||E.clientX>N.right||E.clientY<N.top||E.clientY>N.bottom)&&g()}}),l.showModal(),o.select.focus(),g}var go=Math.PI,po=go/180,cT=t=>Math.min(1,Math.max(0,t)),Dt=(t,e,n)=>{let i=cT((n-t)/(e-t));return i*i*(3-2*i)},mo=(t,e,n)=>t+(e-t)*n,Xv={0:[80,200,256,28,33,267,257,30,269,24,265,156,23,261,263,64,126,118,99,63,113,115,184,246,238,219,183,233,235,2],1:[40,45,56,48,42,38,47,54,37,51,53,112,114,232,234],2:[65],3:[66,123],4:[102],5:[343,511,529,530],6:[295,318],7:[492],8:[510,595]},hT=new Set([64,126,118,99,63,113,115,184,246,238,219,183,233,235,2,112,114,232,234,23,261,263,37,51,53]),uT=-1,dT=-420;function Yv(t,e,n,i){return t.setIndex(new Bt(n,1)),t.setAttribute("position",new Bt(e,3)),t.setAttribute("detail",new Bt(i,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function fT(t){let e=new DataView(t);if(e.getUint32(0)!==1296843074)throw Error("Invalid model");let n=[],i=8;for(let s=0;s<e.getUint32(4,!0);s++){let r=e.getUint32(i,!0),a=e.getUint32(i+4,!0),l=e.getUint32(i+8,!0),o=Number(Object.keys(Xv).find(p=>Xv[p].includes(r)));i+=12;let c=new Int16Array(t,i,a*4);i+=a*8;let h=new Uint16Array(t,i,l);i+=l*2,i%4&&(i+=2);let d=new Float32Array(a*3),u=new Float32Array(a*3);for(let p=0,x=0;p<a;p++,x+=3){let m=d[x]=c[p*4]*.1,g=d[x+1]=c[p*4+1]*.1,y=d[x+2]=c[p*4+2]*.1;u[x]=c[p*4+3]/4096;let T=0,w=0;if(o===5){let R=r===529?16-18e-5*(g+206)**2:r===511?60-67e-5*(g+225)**2:37-31e-5*(g+225)**2,M=.64+.36*Math.cos((g+210)*.0076);T=(m-R+.06*y)/M,w=Dt(-310,-435,g)+(r===511?.5*Dt(-105,32,g):0)}if(o===6){let R=y+.245*g+5;T=r===318?(m-32*Dt(138,1,g)+38*Dt(-4,-78,g))*.78-.72*R:(m-.6*y-31*Dt(143,21,g)+32*Dt(14,-68,g))/(.64+.005*(g+12)),w=Dt(-8,-74,g)}o===7&&(T=(m+78-.0026*(g-28)**2+.08*y)/(.75+.23*Math.cos(.016*g)),w=Dt(-51,-146,g)),o===8&&(T=(y+86.87)/(.48+.62*Dt(-63,132,g))-.44*(m-65-38*Dt(-16,75,g)-22*Dt(94,290,g)),w=.35*Dt(240,354,g)+.6*Dt(88,-34,g)),u[x+1]=T,u[x+2]=w}let f=Yv(new Kn,d.slice(),h,u);n.push({id:r,role:o,g:f,v:d,rib:hT.has(r)})}return n}var qv=[[[-96,8,15,-14],[-85,54,81,-20],[-54,94,139,-12],[-9,116,166,-2],[42,121,172,0],[99,124,168,12],[145,122,156,18],[191,119,150,23],[230,119,146,24],[294,131,164,17],[351,145,177,11],[434,142,181,9],[520,126,166,12]],[[-820,32,31,-9],[-700,41,44,-15],[-598,53,51,-19],[-530,60,56,-16],[-483,55,54,-8],[-455,51,53,0],[-420,55,56,5],[-380,54,55,9],[-328,59,58,12],[-264,70,64,9],[-187,80,74,4],[-112,91,85,0],[-58,100,91,-3],[-8,100,92,-5],[46,78,78,-7],[63,39,55,-3],[72,8,15,0]]];function ym(t){let e=t===2?qv[1].slice(6):qv[t],n=t===0?58:t===2?43:80,i=64,s=new Ca(e.map(d=>new z(d[1],d[2],d[3])),!1,"catmullrom",.4),r=new Ca(e.map(d=>new z(0,d[0],0)),!1,"catmullrom",.4),a=[],l=[],o=[];for(let d=0;d<=n;d++){let u=r.getPoint(d/n).y,{x:f,y:p,z:x}=s.getPoint(d/n);for(let m=0;m<i;m++){let g=2*go*m/i,y=x+f*Math.cos(g),T=p*Math.sin(g)+(t===0?-86.87:0);a.push(y,u,T);let w=t===0?Dt(-92,-8,u):Dt(24,-120,u)*(t===2?Dt(-416,-311,u):1);if(o.push(w,0,0),d){let R=d*i+m,M=d*i+(m+1)%i;l.push(R-i,R,M-i,M-i,R,M)}}}let c=new Float32Array(a),h=Yv(new Kn,c.slice(),new Uint16Array(l),new Float32Array(o));return{id:800+t,g:h,role:9+t,v:c}}function jv(t){return fT(t).concat(ym(0),ym(1),ym(2))}function pT(t){let e=369.72006745362563,n=mo(580,e,t),i=511+Math.sqrt(607**2+(e-642)**2-(n-642)**2),s=Math.hypot(579,110-e),r=Math.hypot(1720-i,644-n),a=(r*r+s*s-23**2-534**2)/(2*r),l=Math.sqrt(Math.max(0,s*s-a*a)),o=i+(a*(1720-i)+l*(644-n))/r,c=n+(a*(644-n)-l*(1720-i))/r;return[go/2-Math.atan2(n-642,i-511),go/2-Math.atan2(c-n,o-i),go/2-Math.atan2(644-c,1720-o)]}var bm=(t,e=0,n=0)=>({c:Math.cos(t),s:Math.sin(t),x:e,y:n,turn:t});function $v(t,e,n=uT,i=dT){let s=bm(t);return s.x=n*(e.c-s.c)-i*(e.s-s.s),s.y=n*(e.s-s.s)+i*(e.c-s.c),s}function Kv(t,e,n){let i,s,r,a,l;if(t===1){i=[0,(19+50*e)*po,(19-19*e)*po];let u=i[1];s=[206*Math.sin(u),-205*Math.cos(u)+20,0],r=630-188*e,a=.12,l=.058}else t===2?(i=[0,(-17-14*e)*po,-169.6*po],s=[4-35*e,70+14*e,-48],r=424,a=1.09,l=.11):t===3?(i=pT(e),s=[-4,-22+46*(1-e),-18],r=351,a=-.075,l=-.205):(i=[go/2,(145+35*e)*po,(38.4+51.6*e)*po],s=[-150-16*e,47+9*e,-52],r=383,a=.04,l=.31);if(n){let{s:u,h:f,k:p,a:x}=n,m=(g,y)=>Math.atan2(y[0]-g[0],y[1]-g[1]);i=[m(u,f),m(f,p),m(p,x)],t===2&&(a=.68,l=.1,r=490,s=[-20,4,-40]),t===4&&(s=[-105,62,-40],r=461),t===1&&(r=655-115*e,s=[185*Math.sin(i[1]),-192*Math.cos(i[1])+30,0])}let o=bm(i[0]),c=bm(i[1]),h=$v(i[2],c),d=$v(mo(i[1],i[2],.56),c);return d.x+=d.c*3*Math.abs(Math.sin(i[2]-i[1])),d.y+=d.s*3*Math.abs(Math.sin(i[2]-i[1])),{body:o,leg:c,shin:h,cap:d,ctr:s,span:r,pan:a,tilt:l}}function mT(t,e){let{id:n,role:i,g:s,v:r}=t,a=s.attributes.position,l=a.array,{body:o,leg:c,shin:h,cap:d}=e;for(let u=0;u<r.length;u+=3){let f=r[u],p=r[u+1],x=r[u+2],m=o,g=c,y=0,T=0;i===5&&(p<-280?p<-420?(m=d,g=h,T=Dt(-420,-480,p)):(m=c,g=d,T=Dt(-305,-420,p)):(T=n===511?Dt(57,-106,p):1,n===511&&(y=(.35+.65*Dt(12,-40,p))*12*Math.sin(Math.PI*T)*Math.sin(c.turn)))),i===6&&(T=Dt(12,-68,p)),i===7&&(T=Dt(36,-126,p+.07*f),y=-14*Math.sin(Math.PI*T)*Math.abs(Math.sin(c.turn-o.turn))),(i===10||i===11)&&(p<-305&&i===10?(m=c,g=h,T=Dt(-346,-492,p),f>0&&(y=Math.sin(Math.PI*T)*26*Math.abs(Math.sin(c.turn-h.turn)))):T=Dt(31,-105,p));let w=mo(m.s,g.s,T),R=mo(m.c,g.c,T);l[u]=(f+y)*R-p*w+mo(m.x,g.x,T),l[u+1]=(f+y)*w+p*R+mo(m.y,g.y,T),l[u+2]=x}a.needsUpdate=!0,s.computeVertexNormals()}function Zv(t,e,n,i,s){let{mesh:r,role:a,rib:l}=t,o=a>=5&&a<=8,c=a>=9;if(r.visible=o?s!=="bone"&&a===4+n:c?s==="both"&&(a===9||a===(n===1?10:11)):s!=="muscle"&&(!l||n===4)&&(a!==3&&a!==4||n===1),!!r.visible&&!(t.lastId===n&&t.lastT===i))if(t.lastId=n,t.lastT=i,a===5||a===6||a===7||a===10||a===11)mT(t,e);else{let h=a===2?e.leg:a===3?e.shin:a===4?e.cap:e.body;r.position.set(h.x,h.y,0),r.rotation.z=h.turn}}var Qr=t=>Math.max(0,Math.min(1,t)),Sm=new wt,Mm=new z;function gT(t,e,n,i,s){let{mesh:r,g:a,role:l}=t;Sm.multiplyMatrices(e.matrixWorldInverse,r.matrixWorld);let o=a.attributes.position.array,c=a.attributes.normal.array,h=a.attributes.detail.array,d=Sm.elements,u=n/(e.right-e.left),f=a.boundingSphere;if(Mm.copy(f.center).applyMatrix4(Sm),Math.abs(Mm.x)>f.radius*1.1+e.right||Math.abs(Mm.y)>f.radius*1.1+e.top)return null;let p=t.rast||(t.rast=new Float32Array(o.length/3*8));for(let x=0,m=0;x<o.length;x+=3,m+=8){let g=o[x],y=o[x+1],T=o[x+2],w=d[2]*g+d[6]*y+d[10]*T+d[14]+1550;p[m]=n*.5+(d[0]*g+d[4]*y+d[8]*T+d[12])*u,p[m+1]=i*.55-(d[1]*g+d[5]*y+d[9]*T+d[13])*u,p[m+2]=w;let R=d[0]*c[x]+d[4]*c[x+1]+d[8]*c[x+2],M=d[1]*c[x]+d[5]*c[x+1]+d[9]*c[x+2],_=d[2]*c[x]+d[6]*c[x+1]+d[10]*c[x+2],S=Qr(-.49*R+.685*M+.54*_),L=Qr(.82*R-.48*M+.29*_),A=Qr(.33*R+.93*M-.12*_),I=(1-Math.abs(_))**2,O=Qr(-.31*R+.515*M+.799*_);O*=O,O*=O,O*=O,O*=O,O*=O;let D=.13+.87*h[x]*(.85+.15*h[x]),E=.45+.55*Qr((w+200)/212);if(p[m+3]=h[x+1],l>=9){let N=.15*S+.82*I+.18*A;p[m+4]=.13+.66*N,p[m+5]=.2+.67*N,p[m+6]=.34+.66*N,p[m+7]=(.033+.085*S+.19*I+.79*I*I+.103*O)*h[x]}else if(l>=5){let N=l===7?.22:l===6?.1:l===8?.085:0,B=(.27+.73*D)*(.26+.29*Math.abs(_)+.42*S+.19*L+.14*I+.12*A+.18*O+N),F=h[x+2]*.68;p[m+4]=((.27+.96*B+.19*O)*(1-F)+F*.86*(.52+.52*B))*(.46+.54*E),p[m+5]=((.012+.55*B*B+.145*O)*(1-F)+F*.79*(.52+.52*B))*(.46+.54*E),p[m+6]=((.011+.125*B*B+.14*O)*(1-F)+F*.67*(.52+.52*B))*(.46+.54*E);let q=Qr((t.v[x]-12)/22);p[m+7]=s?1:(.946+.045*S)*(1-.28*h[x+2])*(l===5?.24+.65*q*q*(3-2*q):1)}else{let N=D*(.22+.6*S+.19*O+.24*L+.48*I+.15*A);p[m+4]=((l===1?.079+.41*N:.128+.965*N)+.043*I)*E,p[m+5]=((l===1?.09+.46*N:.116+.87*N)+.074*I)*E,p[m+6]=((l===1?.115+.52*N:.108+.78*N)+.135*I)*E,p[m+7]=1}}return p}function _T(t,e,n,i,s,r,a){for(let l=0;l<t.length;l+=3){let o=t[l]*8,c=t[l+1]*8,h=t[l+2]*8,d=e[o],u=e[o+1],f=e[c]-d,p=e[c+1]-u,x=e[h]-d,m=e[h+1]-u,g=f*m-p*x;if(g>=-1e-4)continue;let y=Math.max(0,Math.ceil(d+Math.min(0,f,x)-.5)),T=Math.min(i-1,Math.floor(d+Math.max(0,f,x)-.5));if(y>T)continue;let w=Math.max(0,Math.ceil(u+Math.min(0,p,m)-.5)),R=Math.min(s-1,Math.floor(u+Math.max(0,p,m)-.5)),M=m/g,_=-p/g;for(let S=w;S<=R;S++){let L=(y+.5-d)*M-(S+.5-u)*x/g,A=(y+.5-d)*_+(S+.5-u)*f/g;for(let I=y,O=S*i+y;I<=T;I++,O++,L+=M,A+=_){let D=1-L-A;if(L<-1e-5||A<-1e-5||D<-1e-5)continue;let E=D*e[o+2]+L*e[c+2]+A*e[h+2];if(E<r[O])continue;n<9&&(r[O]=E);let N=O*4,B=0;if(n>=5&&n<9){let $=D*e[o+3]+L*e[c+3]+A*e[h+3];B=.065*Math.sin(1.42*$+.8*Math.sin(.23*$))+.032*Math.sin(3.21*$)+.031*Math.sin(.59*$)}let F=Qr(D*e[o+7]+L*e[c+7]+A*e[h+7]),q=F+(1-F)*(a[N+3]/255),G=F/Math.max(.001,q);for(let $=0;$<3;$++){let Y=D*e[o+4+$]+L*e[c+4+$]+A*e[h+4+$]+B*($===1?1:.61)+.017*((O*7789&1023)*.001-.5);a[N+$]=a[N+$]*(1-G)+255*Y*G}a[N+3]=q*255}}}}function Jv(t){let e=t.getContext("2d"),n=null,i;return function(r,a,l){let o=t.width,c=t.height;(!n||n.width!==o||n.height!==c)&&(n=e.createImageData(o,c),i=new Float32Array(o*c)),n.data.fill(0),i.fill(-3e3);for(let h of r){if(!h.mesh.visible)continue;let d=gT(h,a,o,c,l==="muscle");d&&_T(h.g.index.array,d,h.role,o,c,i,n.data)}e.putImageData(n,0,0)}}var xT=`
attribute vec3 detail;
attribute float band;
varying vec3 vN;
varying vec3 vD;
varying float vDepth;
varying vec3 vPoint;
varying float vBand;
void main() {
  vec4 v=modelViewMatrix*vec4(position,1.);
  vN=normalMatrix*normal;
  vD=detail;
  vBand=band;
  vPoint=position;
  vDepth=v.z+1550.;
  gl_Position=projectionMatrix*v;
}`,vT=`
uniform float kind;
uniform float solo;
varying vec3 vN;
varying vec3 vD;
varying float vDepth;
varying vec3 vPoint;
varying float vBand;
float sat(float x) {return clamp(x,0.,1.);}
float h3(vec3 p){
   vec3 q=fract(p*.1031);
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
}
float grain(vec3 point){
   vec3 p=floor(point),f=fract(point);f=f*f*(3.-2.*f);
   return mix(mix(mix(h3(p),h3(p+vec3(1,0,0)),f.x),
                   mix(h3(p+vec3(0,1,0)),h3(p+vec3(1,1,0)),f.x),f.y),
              mix(mix(h3(p+vec3(0,0,1)),h3(p+vec3(1,0,1)),f.x),
                   mix(h3(p+vec3(0,1,1)),h3(p+vec3(1,1,1)),f.x),f.y),f.z)-.5;
}
void main(){
  vec3 n=normalize(vN);
  float edge=1.-abs(n.z);
  float rim=edge*edge;
  float key=sat(dot(n,vec3(-.49,.685,.54)));
  float fill=sat(dot(n,vec3(.82,-.48,.29)));
  float bounce=sat(dot(n,vec3(.33,.93,-.12)));
  float spec=pow(sat(dot(n,vec3(-.31,.515,.799))),28.);
  float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
  float occ=.13+.87*pow(sat(vD.x),1.15);
  float nearFade=.45+.55*smoothstep(-200.,12.,vDepth);
  vec3 shade=vec3(1.);float opacity=1.;
  if(kind>=9.){
    float r=pow(edge,3.5);
    shade=mix(vec3(.13,.20,.34),vec3(.79,.87,1.),.15*key+.82*rim+.18*bounce);
    opacity=(.033+.085*key+.19*rim+.79*r+.103*spec)*vD.x;
  }else if(kind>=5.){
    float phase=vD.y;
    float aa=1.-smoothstep(.4,3.,fwidth(phase));
    float fib=aa*(.087*sin(1.42*phase+.8*sin(.23*phase))+.049*sin(3.21*phase+.56*sin(.64*phase))+.052*sin(5.13*phase))+.041*sin(.59*phase)+.023*sin(phase*.28);
    float hero=kind==7.?.22:kind==6.?.10:kind==8.?.085:.0;
    float lum=(.27+.73*occ)*(.26+.29*abs(n.z)+.42*key+.19*fill+.14*rim+.12*bounce+.18*spec+hero);
    vec3 base=vec3(.27+.96*lum,.012+.55*lum*lum,.011+.125*lum*lum);
    base+=vec3(.63,1.,.52)*fib*(.52+.62*lum);
    base+=vec3(.19,.145,.14)*spec;
    shade=mix(base,vec3(.86,.79,.67)*(.52+.52*lum),vD.z*.68)*(.46+.54*nearFade);
    opacity=(.946+.045*key)*mix(1.,.72,vD.z);
    if(kind==5.)opacity*=mix(.24,.89,smoothstep(12.,34.,vBand));
    if(solo>.5)opacity=1.;
  }else{
    float grainTerm=.065*grain(vPoint*.78)+.058*grain(vPoint*.21)+.038*grain(vPoint*.065);
    float light=occ*(.22+.60*key+.19*spec+.24*fill+.48*rim+.15*bounce+grainTerm);
    shade=vec3(.128,.116,.108)+vec3(.965,.87,.78)*light;
    if(kind==1.)shade=vec3(.079,.09,.115)+vec3(.41,.46,.52)*light;
    shade+=vec3(.043,.074,.135)*rim;
    shade*=nearFade;
  }
  gl_FragColor=vec4(clamp(shade+.031*d,0.,1.),opacity);
}`,qu=(t,e,n)=>Math.min(n,Math.max(e,t));async function Qv(t,e){let n=await fetch("./assets/anat.bin");if(!n.ok)throw Error("\u89E3\u5256\u6A21\u578B\u52A0\u8F7D\u5931\u8D25");let i=jv(await n.arrayBuffer()),s,r,a=new Sr,l=new Ia(-1,1,1,-1,.1,4e3),o=new Wi,c=new Wi;a.add(o),o.add(c);let h={antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0},d=t.getContext("webgl2",h);d?(s=new ka({canvas:t,context:d,...h}),s.setClearColor(1120549,0)):r=Jv(t),t.dataset.renderer=s?"webgl2":"software",t.style.background="transparent";let u={};for(let E of i){let N=E.role;u[N]||(u[N]=new ln({vertexShader:xT,fragmentShader:vT,uniforms:{kind:{value:N},solo:{value:0}},side:$i,transparent:N>=5,depthWrite:N<9}));let B=new Float32Array(E.v.length/3);if(N===5)for(let q=0;q<B.length;q++)B[q]=E.v[q*3];E.g.setAttribute("band",new Bt(B,1));let F=E.mesh=new on(E.g,u[N]);F.name="ecorche-"+E.id,F.frustumCulled=!1,F.renderOrder=N<5?0:N<9?1:2,c.add(F)}let f=0,p=0,x="both",m=0,g=0,y=1,T=1.52,w;function R(){if(!f)return;let E=w,N=E.span/y*Math.max(1,1.45/T);l.left=-N*T/2,l.right=-l.left,l.top=N*.55,l.bottom=-N*.45,l.position.set(0,0,1550),l.updateProjectionMatrix(),l.updateMatrixWorld(),o.rotation.set(E.tilt+g,-E.pan+m,0,"XYZ"),c.position.set(-E.ctr[0],-E.ctr[1],-E.ctr[2]),s?s.render(a,l):(a.updateMatrixWorld(),r(i,l,x))}function M(){let E=t.getBoundingClientRect();if(E.width<2||E.height<2)return;let N=s?Math.min(2.2,Math.max(1.5,devicePixelRatio),1540/E.width):Math.min(1.3,680/E.width),B=Math.round(E.width*N),F=Math.round(E.height*N);T=B/F,s?s.setSize(B,F,!1):(t.width=B,t.height=F),R()}function _(E,N,B=!1){if(!(E===f&&N===p&&!B)){E!==f&&(m=0,g=0,y=1),f=E,p=qu(N,0,1),w=Kv(f,p,e?.(p));for(let F of i)Zv(F,w,f,p,x);R()}}function S(E){if(["both","muscle","bone"].includes(E)){x=E;for(let N of Object.values(u))N.uniforms.solo.value=x==="muscle"?1:0;f&&_(f,p,!0)}}function L(){m=0,g=0,y=1,R()}function A(E){y=qu(y*E,.56,2.65),R()}let I=null,O;t.style.touchAction="none",t.style.cursor="grab",t.addEventListener("pointerdown",E=>{E.button!==0||I!==null||(I=E.pointerId,t.setPointerCapture(I),t.style.cursor="grabbing",O=[E.clientX,E.clientY,m,g],E.stopPropagation())}),t.addEventListener("pointermove",E=>{E.pointerId===I&&(m=O[2]+(E.clientX-O[0])*Math.PI/Math.max(82,t.clientWidth*.59),g=qu(O[3]+(E.clientY-O[1])*Math.PI/Math.max(100,t.clientHeight*1.32),-1.53,1.53),R(),E.stopPropagation())});function D(E){E.pointerId===I&&(I=null,t.style.cursor="grab")}for(let E of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(E,D);return t.addEventListener("dblclick",L),t.addEventListener("wheel",E=>{E.preventDefault(),A(Math.exp(-qu(E.deltaY,-130,130)*.0014))},{passive:!1}),s&&t.addEventListener("webglcontextrestored",()=>{M(),R()}),M(),{update:_,layer:S,zoom:A,reset:L,resize:M}}function wm(t,e,n,i){let s=t.clientWidth,r=t.clientHeight;if(s<5||r<5)return;let a=Math.min(devicePixelRatio*1.4+1,3),l=t.getContext("2d");(t.width!==Math.round(s*a)||t.height!==Math.round(r*a))&&(t.width=Math.round(s*a),t.height=Math.round(r*a)),l.setTransform(a,0,0,a,0,0),l.clearRect(0,0,s,r);let o=[Ir(n,0),Ir(n,i)],c=e===2,h=S=>{let{s:L,h:A,k:I,a:O}=Ir(n,S),D=Ss(n,S);return{s:L,h:A,k:I,a:O,head:[L[0]+(L[0]-A[0])*.34,L[1]+(L[1]-A[1])*.34],k2:[D.knee[0],-D.knee[1]],a2:[D.ankle[0],-D.ankle[1]]}},d=n.flatMap((S,L)=>Object.values(h(L/6))),u=Math.min(...d.map(S=>S[0])),f=Math.max(...d.map(S=>S[0]))+(e===4?164:0),p=Math.min(...d.map(S=>S[1]))-(e===4?108:0),x=Math.min((s-29)/(f-u+60),(r-31)/(40-p)),m=([S,L])=>[(S-(u+f)*.5)*x+s*.5,(L-(p+40)*.5)*x+r*.5+2],g=Math.max(1.7,Math.min(r*.023,3.5));function y(S,L,A,I=[]){l.beginPath(),S.forEach((O,D)=>D?l.lineTo(...O):l.moveTo(...O)),l.lineCap="round",l.lineJoin="round",l.strokeStyle=L,l.lineWidth=A,l.setLineDash(I),l.stroke(),l.setLineDash([])}function T(S,L,A,I,O=1.3){l.beginPath(),l.arc(...S,L,0,Math.PI*2),l.fillStyle=A,l.fill(),I&&(l.strokeStyle=I,l.lineWidth=O,l.stroke())}let w=m([0,30])[1];y([[8,w],[s-8,w]],"#d7e1dc",1.3);let R=[null,"h","h","h","a"][e],M=Array.from({length:19},(S,L)=>m(h(L/18)[R]));y(M,"#cbeade",g*2.6),y(M,"#56a48f",1,[1,4]);for(let[S,L]of[0,i].entries()){let A=Object.fromEntries(Object.entries(h(L)).map(([E,N])=>[E,m(N)])),I=S?"#146b55":"#a5b1ab",O=S?[]:[4,4];c&&y([A.h,A.k2,A.a2],S?"#91baad":"#c5cec9",g*.8,O),y([A.head,A.s,A.h,A.k,A.a],I,S?g:g*.7,O);let D=e===4?m([h(L).a[0]+158*(1-L*.47),h(L).a[1]+69-181*L]):[A.a[0]+(c?-1:1)*g*3.2,w-1];y([A.a,D],I,g*.8,O),c&&y([A.a2,[A.a2[0]+3*g,w-1]],S?"#91baad":"#c5cec9",g*.8,O),T(A.head,g*1.95,S?"#d3efe4":"#f1f4f1",I,g*.63);for(let E of["s","h","k","a"])S&&E===R&&T(A[E],g*3.6,"#52bf932f"),T(A[E],g*(S?1.35:1.03),S&&E===R?"#29a979":"#fff",I,g*.66)}let _=o.map(S=>Math.round(cl[e].measure([S.s,S.h,S.k,S.a]))+"\xB0");document.getElementById("angle").textContent=_[1],document.getElementById("from").textContent="\u8D77\u59CB "+_[0]}var re=t=>document.getElementById(t),ki=t=>Array.from(document.querySelectorAll(t)),yT={points:'<path d="M5 15 11 7l8 4-2 7"/><g fill="currentColor"><circle cx="5" cy="15" r="1.6"/><circle cx="11" cy="7" r="1.6"/><circle cx="19" cy="11" r="1.6"/><circle cx="17" cy="18" r="1.6"/></g>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',scan:'<path d="M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4m-8 0H4a1 1 0 0 1-1-1v-4"/><circle cx="12" cy="8" r="2.3"/><path d="M7 16q5-7 10 0M3 12h3m12 0h3"/>',orbit:'<path d="M8 16C-2 14 0 7 11 7s15 7 3 9m2-3-3 3 3 3"/><circle cx="12" cy="11" r="1.4"/>',rotate:'<path d="M5 9c-6 6 3 10 12 7l3-2-3-2M19 11c6-6-6-8-13-5L4 8l3 2"/>',reset:'<path d="M4 4v6h6M4 10a8.3 8.3 0 1 1 1 7"/>',expand:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5"/>',shrink:'<path d="M3 9h6V4m6 0v5h6m0 6h-6v5m-6 0v-5H3"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',steps:'<path d="M3 6h11M3 12h8m-8 6h8"/><path d="m15 10 6 4.5-6 4.5Z" fill="currentColor"/>',play:'<path d="M7 4.8q0-1.5 1.6-.6L20 11.3a.9.9 0 0 1 0 1.5L8.6 20Q7 21 7 19.2Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>'},Ju=t=>'<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+yT[t]+"</svg>";for(let t of ki("[data-icon]"))t.innerHTML=Ju(t.dataset.icon);var Bs=[null,{name:"\u9760\u5899\u534A\u8E72\u5C55\u81C2",cue:"\u80CC\u9760\u5899\uFF0C\u6162\u6162\u4E0B\u6ED1\uFF0C\u53CC\u811A\u8E29\u7A33\u3002",peak:"\u5C55\u81C2",focus:"\u5927\u817F\u524D\u4FA7 \xB7 \u80A1\u56DB\u5934\u808C",metric:"\u819D\u5173\u8282\u5939\u89D2",check:"\u811A\u8DDF\u59CB\u7EC8\u7740\u5730\uFF0C\u819D\u76D6\u671D\u5411\u811A\u5C16\u3002",length:6800},{name:"\u534A\u8DEA\u62C9\u4F38",cue:"\u4E0A\u8EAB\u76F4\u7ACB\uFF0C\u9ACB\u90E8\u8F7B\u8F7B\u5411\u524D\u79FB\u3002",peak:"\u524D\u79FB",focus:"\u540E\u817F\u9ACB\u90E8 \xB7 \u9AC2\u8170\u808C",metric:"\u540E\u5927\u817F\u504F\u79BB\u7AD6\u76F4",check:"\u540E\u819D\u7559\u5728\u539F\u5730\uFF0C\u907F\u514D\u7528\u8170\u5411\u524D\u9876\u3002",length:9e3},{name:"\u81C0\u6865",cue:"\u811A\u638C\u8E29\u7A33\uFF0C\u6162\u6162\u62AC\u9ACB\uFF0C\u80A9\u80CC\u8D34\u57AB\u3002",peak:"\u62AC\u9ACB",focus:"\u9ACB\u90E8\u4F38\u5C55 \xB7 \u81C0\u5927\u808C",metric:"\u80A9\u9ACB\u819D\u5939\u89D2",check:"\u80A9\u3001\u9ACB\u3001\u819D\u63A5\u8FD1\u4E00\u6761\u7EBF\u5C31\u591F\u4E86\uFF0C\u522B\u518D\u9876\u8170\u3002",length:6e3},{name:"\u4EF0\u5367\u5C48\u819D\u62AC\u817F",cue:"\u53CC\u817F\u540C\u6B65\u662F\u8FDB\u9636\u7248\uFF0C\u521D\u5B66\u53EF\u5355\u817F\u4EA4\u66FF\u3002",peak:"\u62AC\u817F",focus:"\u8179\u90E8\u7A33\u5B9A \xB7 \u8179\u76F4\u808C",metric:"\u5C0F\u817F\u4E0E\u5730\u9762\u5939\u89D2",check:"\u653E\u4E0B\u65F6\u7559\u610F\u8170\u80CC\u3002\u5F88\u96BE\u7A33\u4F4F\u5C31\u6539\u4E3A\u5355\u817F\u4EA4\u66FF\u3002",length:7e3}],ea=new URLSearchParams(location.search),bo=t=>Math.max(0,Math.min(1,t)),ty=(t,e)=>{let n=bo(Math.min(t,1-t)/(e===2?.29:.415));return n*n*(3-2*n)},Cm=(t,e)=>(.5-Math.sin(Math.asin(1-2*bo(t))/3))*(e===2?.29:.415),Am=[1,2,2,3,4],pn,vo,Ye=0,ta=ea.get("look")==="sport"?"sport":"gray",ks,ni=.5,cn=1,xo=!1,Fl=1,na=!1,Yu=!1,Hn=!0,ey=0,ju="both",Fi=!0,Em=!1,Gn=0,fr=0;function Qu(){cancelAnimationFrame(fr),fr=0,re("fix").disabled=Hn,re("fix").querySelector("span").textContent="\u770B\u600E\u4E48\u6539",re("fix").classList.remove("done"),Gn!==0&&(Gn=0,pn.fix(0),Ye&&ol(Ye,cn,0))}function ny(){let t=Nf[Ye];for(let e of["fault","why","how"])re(e).textContent=t[e];re("cue").textContent=Fi?t.q:Bs[Ye].cue,re("insideTitle").textContent=Fi?"\u6B63\u786E\u793A\u8303 \xB7 \u89E3\u5256":"\u89E3\u5256\u900F\u89C6",ol(Ye,cn,Gn)}function Ku(t){!pn||!Ye||Fi===t||(Qu(),Fi=t,re("lab").classList.toggle("dual",Fi),Vn("mode",Fi?"pair":"solo"),Vn("view","hero"),ny(),Dn(!1),pn.dual(Fi),td())}for(let t of ki("[data-mode]"))t.onclick=()=>{Hn||(Wt>=0&&(Ln(!1),ia(!1)),Ku(t.dataset.mode==="pair"))};re("fix").onclick=()=>{if(Hn||!Fi||fr)return;Ln(!1),Dn(!1),re("overlay").hidden&&re("points").click();let t=Gn===1;cn<1&&Oi(.5);let e=re("fix");e.disabled=!0,e.querySelector("span").textContent=t?"\u8FD8\u539F\u4E2D\u2026":"\u8C03\u6574\u4E2D\u2026";let n=0;function i(s){n||(n=s);let r=matchMedia("(prefers-reduced-motion: reduce)").matches?1:bo((s-n)/(t?900:Ye===2?2350:1450)),a=r*r*(3-2*r);if(Gn=t?1-a:a,Ye===2){let l=Math.abs(2*Gn-1);Gn=.5+Math.sign(Gn-.5)*.5*l*l*(3-2*l)}pn.fix(Gn),ol(Ye,cn,Gn),r<1?fr=requestAnimationFrame(i):(fr=0,e.disabled=!1,e.classList.toggle("done",!t),e.querySelector("span").textContent=t?"\u770B\u600E\u4E48\u6539":"\u91CD\u770B\u9519\u8BEF")}fr=requestAnimationFrame(i)};function iy(){re("focus").textContent=ju==="bone"?[null,"\u80A1\u9AA8\u4E0E\u819D\u5173\u8282","\u9AA8\u76C6\u4E0E\u80A1\u9AA8","\u9AA8\u76C6\u4E0E\u80A1\u9AA8","\u8170\u690E\u4E0E\u9AA8\u76C6"][Ye]:Bs[Ye].focus,re("focus").classList.toggle("bone",ju==="bone")}var ed=!matchMedia("(prefers-reduced-motion: reduce)").matches,_o,$u=0,Tm=0,Zu=0,Wt=-1,kl=1;function Vn(t,e){for(let n of ki("[data-"+t+"]")){let i=n.dataset[t]===String(e);n.classList.toggle("on",i),n.setAttribute("aria-pressed",String(i))}}function Oi(t,e=!1){(Gn||fr)&&Qu(),ni=bo(t);let n=ty(ni,Ye);(e||Math.abs(n-cn)>1e-6)&&(cn=n,Fi&&ol(Ye,n,Gn),pn.show(n),vo.update(Ye,n,e),wm(re("graph"),Ye,ks,n));let i=Math.round(ni*1e3);re("seek").value=i,re("seek").style.setProperty("--pct",i/10+"%");let s=cn<.005?ni<.5?0:1:cn>.995?.5:null;Vn("time",s),re("status").textContent=Wt>=0?"\u7B2C "+kl+" / 2 \u904D":(ni*Bs[Ye].length/1e3).toFixed(1)+" / "+Bs[Ye].length/1e3+" \u79D2"}function sy(t){Zu=0;let e=Math.min(t-Tm,350);if(Tm=t,!Hn){if(xo){let n=ni+e*Fl/Bs[Ye].length;if(n>=1){if(Wt>=0&&kl===2){Oi(1),Ln(!1),oy(Wt+1);return}Wt>=0&&kl++,n-=1}Oi(n)}if(na){$u+=e/1e3;let n=Math.min(1,$u/.85),i=n*n*(3-2*n),s=xo?1-cn:.5+.5*Math.cos($u*.66),r=[0,.87,.5,-.55,-.5][Ye]*s+(Ye<3?.1:-.08),a=.087+(Ye<3?.14:.32)*s,l=Math.atan2(Math.sin(r-_o[0]),Math.cos(r-_o[0]));pn.guide(_o[0]+i*l,_o[1]+i*(a-_o[1]))}}(xo||na)&&(Zu=requestAnimationFrame(sy))}function ry(){Zu||(Tm=performance.now(),Zu=requestAnimationFrame(sy))}function Ln(t){xo=t,re("play").innerHTML=Ju(t?"pause":"play"),re("play").setAttribute("aria-label",t?"\u6682\u505C":"\u64AD\u653E"),!t&&Wt>=0&&na&&Dn(!1),t&&(Gn||fr?(Qu(),Oi(0)):ni>.999&&Oi(0),ry())}function Dn(t){t&&!na&&(_o=pn.angles(),$u=0),na=t,re("spin").classList.toggle("on",t),re("spin").setAttribute("aria-pressed",String(t)),t&&ry()}function Rm(t){Hn=t,re("waiting").hidden=!t;for(let e of["play","ai","seek","flow","reset","spin","fix"])re(e).disabled=t;for(let e of ki("[data-id],[data-mode],[data-look],[data-view],[data-time],[data-layer]"))e.disabled=t}function ay(t){console.error(t),re("waiting").hidden=!1,re("waiting").querySelector("span").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u6253\u5F00\u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002",re("retry").hidden=!1}async function Bl(t,e,n=.5,i=!1){let s=++ey;Ln(!1),Dn(!1),Rm(!0),Qu();try{let r=await pn.set(t,e,ty(n,t),i);if(!r||s!==ey)return;(!Ye||Ye!==t||i!==Yu)&&Vn("view","hero"),Ye=t,ks=r,ta=e,Yu=i;let a=Bs[Ye];Vn("id",Ye),Vn("look",ta),re("stage").dataset.m=Ye,re("title").textContent=a.name+(t===2&&Wt>=0?i?" \xB7 \u6362\u8FB9":" \xB7 \u7B2C\u4E00\u4FA7":""),re("order").textContent="0"+Ye+" / 04",re("cue").textContent=a.cue;for(let l of["peak","check","metric","focus"])re(l).textContent=a[l];re("cinema").href="./stage.html?move="+Ye+"&look="+ta,ny(),iy(),Oi(n,!0),Rm(!1),td(),re("swap").hidden=Ye!==2||Wt>=0}catch(r){ay(r)}}function Pm(t){let e=re("lab");t===e.dataset.zoom||!t?delete e.dataset.zoom:e.dataset.zoom=t;for(let n of ki("[data-big]")){let i=n.dataset.big===e.dataset.zoom;n.innerHTML=Ju(i?"shrink":"expand"),n.title=i?"\u8FD4\u56DE\u4E09\u753B\u9762":n.dataset.big==="person"?"\u653E\u5927\u4EBA\u7269":"\u653E\u5927\u89E3\u5256",n.setAttribute("aria-label",n.title)}}function ia(t){t&&Wt<0&&(Em=Fi,Ku(!1)),!t&&Wt>=0&&Em&&(Ku(!0),Em=!1),t||(re("swap").hidden=Ye!==2,Wt=-1,kl=1,re("coach").hidden=!0,Ye&&(re("title").textContent=Bs[Ye].name)),re("flow").classList.toggle("active",t),re("flow").querySelector("span").textContent=t?"\u7ED3\u675F\u8DDF\u7EC3":"\u8FDE\u7EED\u8DDF\u7EC3"}re("swap").onclick=()=>{Ye===2&&Wt<0&&!Hn&&Bl(Ye,ta,ni,!Yu)};function oy(t){Ln(!1),Dn(!1),re("lab").dataset.zoom&&Pm(),ia(!0),re("swap").hidden=!0,Wt=t,kl=1;let e=t===Am.length,n=Bs[Am[t]];re("coachTag").textContent=e?"5 / 5\u3000\u5DF2\u5B8C\u6210":"\u8DDF\u7EC3 "+(t+1)+" / 5\u3000\xB7\u3000\u6BCF\u8F6E\u4E24\u904D",re("coachTitle").textContent=e?"\u8FD9\u7EC4\u7EC3\u5B8C\u4E86":t===2?"\u534A\u8DEA\u62C9\u4F38 \xB7 \u6362\u53E6\u4E00\u4FA7":n.name,re("coachText").textContent=e?"\u53EF\u4EE5\u56DE\u5230\u5355\u4E2A\u52A8\u4F5C\uFF0C\u6162\u653E\u521A\u624D\u6700\u96BE\u63A7\u5236\u7684\u90A3\u4E00\u6BB5\u3002":t===2?"\u4EA4\u6362\u8DEA\u5730\u7684\u819D\u76D6\uFF0C\u51C6\u5907\u597D\u518D\u5F00\u59CB\u3002":n.cue,re("next").textContent=e?"\u518D\u6765\u4E00\u7EC4":"\u51C6\u5907\u597D\u4E86\uFF0C\u5F00\u59CB",re("coach").hidden=!1,re("next").focus()}re("next").onclick=async()=>{if(Hn||Wt<0)return;let t=Wt===5?0:Wt;Wt=t,re("coach").hidden=!0,await Bl(Am[t],ta,0,t===2),!Hn&&Wt===t&&(pn.focus("hero"),Vn("view","hero"),ed&&Dn(!0),Ln(!0))};re("leave").onclick=()=>{ia(!1),Oi(ni)};re("flow").onclick=()=>{Wt>=0?(Ln(!1),Dn(!1),ia(!1),Oi(ni)):(ed=!matchMedia("(prefers-reduced-motion: reduce)").matches,oy(0))};for(let t of ki("[data-id]"))t.onclick=()=>{ia(!1),Bl(+t.dataset.id,ta)};for(let t of ki("[data-look]"))t.onclick=async()=>{let e=xo;await Bl(Ye,t.dataset.look,ni,Yu),e&&!Hn&&Ln(!0)};for(let t of ki("[data-view]"))t.onclick=()=>{Dn(!1),Vn("view",t.dataset.view),pn.focus(t.dataset.view)};for(let t of ki("[data-big]"))t.onclick=()=>{re("coach").hidden&&Pm(t.dataset.big)};for(let t of ki("[data-layer]"))t.onclick=()=>{vo&&(Vn("layer",t.dataset.layer),ju=t.dataset.layer,vo.layer(ju),iy())};function zl(t){Hn||(Ln(!1),re("coach").hidden||ia(!1),Oi(t))}for(let t of ki("[data-time]"))t.onclick=()=>zl(+t.dataset.time);re("seek").oninput=t=>zl(+t.target.value/1e3);re("play").onclick=()=>{if(!re("coach").hidden){re("next").click();return}Ln(!xo)};re("rate").onclick=()=>{Fl=Fl===1?.5:Fl===.5?.25:1,re("rate").textContent=Fl+"\xD7"};re("reset").onclick=()=>{Dn(!1),pn.focus(),Vn("view","hero")};function ly(){Dn(!1),Wt>=0&&(ed=!1),Vn("view","")}re("person").addEventListener("pointerdown",ly);re("person").addEventListener("wheel",ly,{passive:!0});re("person").addEventListener("dblclick",()=>Vn("view","hero"));re("spin").onclick=()=>{Vn("view",""),Dn(!na),Wt>=0&&(ed=na)};re("boneReset").onclick=()=>vo?.reset();re("retry").onclick=()=>location.reload();re("help").onclick=()=>{Ln(!1),Dn(!1),re("guide").showModal()};re("ai").onclick=()=>{Ln(!1),Dn(!1),ia(!1),Oi(ni);let t=Ye,e=ks;Wv({id:t,reference:n=>Ir(e,n),onProgress:n=>Oi(Cm(n,t)),onClose:()=>re("ai").focus({preventScroll:!0}),sample:async()=>{let n=new Image;n.src="./assets/0"+t+".png",await n.decode();let i=document.createElement("canvas");i.width=n.width,i.height=n.height;let s=i.getContext("2d");return s.fillStyle="#293646",s.fillRect(0,0,i.width,i.height),s.drawImage(n,0,0),new File([await new Promise(r=>i.toBlob(r,"image/png"))],"\u72EC\u7ACB\u793A\u4F8B.png",{type:"image/png"})}})};document.addEventListener("keydown",t=>{if(!(Hn||document.querySelector("dialog[open]")||t.altKey||t.metaKey||t.ctrlKey)){if(t.key==="Escape"){re("coach").hidden?Pm():re("leave").click();return}t.code==="Space"&&!t.repeat&&t.target.tagName!=="BUTTON"&&(t.preventDefault(),re("play").click()),(t.key==="ArrowLeft"||t.key==="ArrowRight")&&t.target!==re("seek")&&(t.preventDefault(),zl(ni+(t.key==="ArrowLeft"?-.025:.025)))}});document.addEventListener("visibilitychange",()=>{document.hidden&&(Dn(!1),Ln(!1))});function cy(t){let e=Ss(ks,t);return Ye===2&&(e.hip[2]=-85,e.shoulder[2]=-145),e}function Ol(t){let e=cy(t);return pn.project(Ye===4?e.ankle:e.hip)}function td(){if(re("overlay").hidden||Hn||!ks)return;let t=re("person"),e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;let i=re("overlay"),s=re("lines"),r=s.getContext("2d");if(i.style.top=t.offsetTop+"px",i.style.height=n+"px",(s.width!==e*2||s.height!==n*2)&&(s.width=e*2,s.height=n*2),r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,e,n),Fi){Wg(r,pn,ks,Ye,cn,Gn);let[f,p]=Ol(cn),x=re("grip");x.style.left=f+"px",x.style.top=p+"px",x.setAttribute("aria-valuenow",Math.round(cn*100));let m=pn.rect();x.hidden=f<m[0]||p<m[1]||f>m[0]+m[2]||p>m[1]+m[3],re("stage").querySelector(".hint").textContent=x.hidden?"\u62D6\u52A8\u4E0B\u65B9\u8FDB\u5EA6\u6761":"\u62D6\u4EAE\u70B9\u8C03\u52A8\u4F5C \xB7 \u62D6\u753B\u9762\u540C\u6B65\u65CB\u8F6C";return}re("grip").hidden=!1;let a=cy(cn),l=[a.shoulder,a.hip,a.rearKnee||a.knee,a.rearAnkle||a.ankle].map(f=>pn.project(f));function o(f,p,x,m=[]){r.beginPath(),f.forEach(([g,y],T)=>T?r.lineTo(g,y):r.moveTo(g,y)),r.lineCap="round",r.lineJoin="round",r.strokeStyle=p,r.setLineDash(m),r.lineWidth=x,r.stroke()}let c=Array.from({length:21},(f,p)=>Ol(p/20));o(c,"#12504290",4,[1,6]),o(c,"white",2,[1,6]),o(l,"#0b584a74",4.6),o(l,"#c0ffe5",2.65);for(let[f,p]of l)r.beginPath(),r.arc(f,p,4,0,Math.PI*2),r.strokeStyle="#175e4c",r.lineWidth=1.3,r.stroke(),r.fillStyle="#bdffdc",r.fill();let[h,d]=Ol(cn),u=re("grip");u.style.left=h+"px",u.style.top=d+"px",u.setAttribute("aria-valuenow",Math.round(cn*100)),re("stage").querySelector(".hint").textContent=Ye===4?"\u62D6\u52A8\u4EAE\u70B9\u62AC\u817F":Ye===2?"\u62D6\u52A8\u4EAE\u70B9\u524D\u79FB":"\u62D6\u52A8\u4EAE\u70B9\u8C03\u6574\u9AD8\u5EA6"}var Os=null;re("points").onclick=()=>{let t=re("overlay").hidden;re("overlay").hidden=!t,re("points").classList.toggle("on",t),re("points").setAttribute("aria-pressed",String(t)),t?td():re("stage").querySelector(".hint").innerHTML=Ju("rotate")+"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E"};var yo=re("grip");yo.onpointerdown=t=>{if(Hn)return;Ln(!1),Dn(!1),yo.setPointerCapture(t.pointerId);let e=Ol(0),n=Ol(1),i=n[0]-e[0],s=n[1]-e[1],r=Math.max(1,Math.hypot(i,s));Os={x:t.clientX,y:t.clientY,dx:i/r,dy:s/r,length:Math.max(r,38),u:cn},t.preventDefault()};yo.onpointermove=t=>{if(!Os||!yo.hasPointerCapture(t.pointerId))return;let e=bo(Os.u+((t.clientX-Os.x)*Os.dx+(t.clientY-Os.y)*Os.dy)/Os.length);zl(Cm(e,Ye))};yo.onlostpointercapture=()=>Os=null;yo.onkeydown=t=>{["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(t.key)&&(t.preventDefault(),t.stopPropagation(),zl(Cm(cn+(t.key==="ArrowUp"||t.key==="ArrowRight"?.04:-.04),Ye)))};async function bT(){Rm(!0),Ln(!1),[pn,vo]=await Promise.all([Hg(re("person")),Qv(re("anatomy"),t=>Ir(ks,t))]),pn.overlay(td),Vn("mode","pair"),new ResizeObserver(()=>vo.resize()).observe(re("anatomy")),new ResizeObserver(()=>{ks&&wm(re("graph"),Ye,ks,cn)}).observe(re("graph")),await Bl(Bs[+ea.get("move")]?+ea.get("move"):3,ta,ea.has("phase")?bo(+ea.get("phase")||0):.5),ea.get("mode")==="solo"&&Ku(!1),!Hn&&ea.get("points")!=="0"&&re("points").click()}bT().catch(ay);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
