(()=>{var Kr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P0=0,kd=1,I0=2;var qo=1,L0=2,Da=3,$i=0,Dn=1,wn=2,ws=0,Na=1,Bd=2,zd=3,Gd=4,D0=5;var Es=100,N0=101,U0=102,F0=103,O0=104,k0=200,B0=201,z0=202,G0=203,Vd=204,Hd=205,V0=206,H0=207,W0=208,X0=209,q0=210,$0=211,Y0=212,j0=213,K0=214,gc=0,xc=1,_c=2,_a=3,vc=4,yc=5,bc=6,Sc=7,Wd=0,Z0=1,J0=2,Yi=0,Xd=1,qd=2,$d=3,Yd=4,jd=5,Kd=6,Zd=7;var Jd=300,vr=301,Jr=302,$o=303,Yo=304,Mc=1e3,Vi=1001,wc=1002,zt=1003,qc=1004;var Qd=1005;var gn=1006,Q0=1007;var As=1008;var ni=1009,ef=1010,tf=1011,Ua=1012,$c=1013,Ai=1014,hi=1015,Ti=1016,Yc=1017,jc=1018,Ts=1020,nf=35902,rf=35899,sf=1021,af=1022,Ri=1023,Xi=1026,ji=1027,jo=1028,Kc=1029,Qr=1030,Zc=1031;var Jc=1033,Ko=33776,Zo=33777,Jo=33778,Qo=33779,Qc=35840,eh=35841,th=35842,nh=35843,ih=36196,rh=37492,sh=37496,ah=37488,oh=37489,el=37490,lh=37491,ch=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,xh=37816,_h=37817,vh=37818,yh=37819,bh=37820,Sh=37821,Mh=36492,wh=36494,Eh=36495,Ah=36283,Th=36284,tl=36285,Rh=36286;var Ro=2300,Ec=2301,fc=2302,Ld=2303,Dd=2400,Nd=2401,Ud=2402;var eg=3200;var of=0,tg=1,yr="",Pn="srgb",Co="srgb-linear",Po="linear",yt="srgb";var pc=7680;var ng=519,ig=512,rg=513,sg=514,lf=515,ag=516,og=517,cf=518,hf=519,uf=35044;var df="300 es",li=2e3,Io=2001;function Ly(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Dy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dy.Float16Array=Float16Array);function Ny(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function va(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function lg(){let t=va("canvas");return t.style.display="block",t}var t0={},ya=null;function Lo(...t){let e="THREE."+t.shift();ya?ya("log",e,...t):console.log(e,...t)}function cg(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ve(...t){t=cg(t);let e="THREE."+t.shift();if(ya)ya("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Xe(...t){t=cg(t);let e="THREE."+t.shift();if(ya)ya("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Hi(...t){let e=t.join(" ");e in t0||(t0[e]=!0,Ve(...t))}function hg(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var ug={[gc]:gc,[_c]:bc,[vc]:vc,[_a]:yc,[xc]:xc,[bc]:_c,[Sc]:Sc,[yc]:_a},Ei=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n0=1234567,Ao=Math.PI/180,ba=180/Math.PI;function es(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function tt(t,e,n){return Math.max(e,Math.min(n,t))}function ff(t,e){return(t%e+e)%e}function Uy(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function Fy(t,e,n){return t!==e?(n-t)/(e-t):0}function To(t,e,n){return(1-n)*t+n*e}function Oy(t,e,n,i){return To(t,e,1-Math.exp(-n*i))}function ky(t,e=1){return e-Math.abs(ff(t,e*2)-e)}function By(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function zy(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Gy(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Vy(t,e){return t+Math.random()*(e-t)}function Hy(t){return t*(.5-Math.random())}function Wy(t){t!==void 0&&(n0=t);let e=n0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xy(t){return t*Ao}function qy(t){return t*ba}function $y(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Yy(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function nl(t){return Math.pow(2,Math.floor(Math.log2(t)))}function jy(t,e,n,i,r){let s=Math.cos,a=Math.sin,l=s(n/2),o=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),p=a((i-e)/2);switch(r){case"XYX":t.set(l*h,o*u,o*d,l*c);break;case"YZY":t.set(o*d,l*h,o*u,l*c);break;case"ZXZ":t.set(o*u,o*d,l*h,l*c);break;case"XZX":t.set(l*h,o*p,o*f,l*c);break;case"YXY":t.set(o*f,l*h,o*p,l*c);break;case"ZYZ":t.set(o*p,o*f,l*h,l*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ch(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Ch(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function mf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Ch(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var gf={DEG2RAD:Ao,RAD2DEG:ba,generateUUID:es,clamp:tt,euclideanModulo:ff,mapLinear:Uy,inverseLerp:Fy,lerp:To,damp:Oy,pingpong:ky,smoothstep:By,smootherstep:zy,randInt:Gy,randFloat:Vy,randFloatSpread:Hy,seededRandom:Wy,degToRad:Xy,radToDeg:qy,isPowerOfTwo:$y,ceilPowerOfTwo:Yy,floorPowerOfTwo:nl,setQuaternionFromProperEuler:jy,normalize:mf,denormalize:pf},$e=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,l){let o=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(u!==_||o!==d||c!==f||h!==p){let m=o*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-l;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);g=Math.sin(g*b)/A,l=Math.sin(l*b)/A,o=o*g+d*l,c=c*g+f*l,h=h*g+p*l,u=u*g+_*l}else{o=o*g+d*l,c=c*g+f*l,h=h*g+p*l,u=u*g+_*l;let b=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=b,c*=b,h*=b,u*=b}}e[n]=o,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){let l=i[r],o=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[n]=l*p+h*u+o*f-c*d,e[n+1]=o*p+h*d+c*u-l*f,e[n+2]=c*p+h*f+l*d-o*u,e[n+3]=h*p-l*u-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(r/2),u=l(s/2),d=o(i/2),f=o(r/2),p=o(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],l=n[5],o=n[9],c=n[2],h=n[6],u=n[10],d=i+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>l&&i>u){let f=2*Math.sqrt(1+i-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-i-l);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,l=n._x,o=n._y,c=n._z,h=n._w;return this._x=i*h+a*l+r*c-s*o,this._y=r*h+a*o+s*l-i*c,this._z=s*h+a*c+i*o-r*l,this._w=a*h-i*l-r*o-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let o=1-n;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,n=Math.sin(n*c)/h,this._x=this._x*o+i*n,this._y=this._y*o+r*n,this._z=this._z*o+s*n,this._w=this._w*o+a*n,this._onChangeCallback()}else this._x=this._x*o+i*n,this._y=this._y*o+r*n,this._z=this._z*o+s*n,this._w=this._w*o+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(i0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(i0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*r-l*i),h=2*(l*n-s*r),u=2*(s*i-a*n);return this.x=n+o*c+a*u-l*h,this.y=i+o*h+l*c-s*u,this.z=r+o*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,l=n.y,o=n.z;return this.x=r*o-s*l,this.y=s*a-i*o,this.z=i*l-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ld.copy(this).projectOnVector(e),this.sub(ld)}reflect(e){return this.sub(ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ld=new z,i0=new Jn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,l,o,c)}set(e,n,i,r,s,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=n,h[4]=s,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=r[0],m=r[3],g=r[6],b=r[1],A=r[4],w=r[7],R=r[2],M=r[5],x=r[8];return s[0]=a*_+l*b+o*R,s[3]=a*m+l*A+o*M,s[6]=a*g+l*w+o*x,s[1]=c*_+h*b+u*R,s[4]=c*m+h*A+u*M,s[7]=c*g+h*w+u*x,s[2]=d*_+f*b+p*R,s[5]=d*m+f*A+p*M,s[8]=d*g+f*w+p*x,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return n*a*h-n*l*c-i*s*h+i*l*o+r*s*c-r*a*o}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*s,f=c*s-a*o,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(r*c-h*i)*_,e[2]=(l*i-r*a)*_,e[3]=d*_,e[4]=(h*n-r*o)*_,e[5]=(r*s-l*n)*_,e[6]=f*_,e[7]=(i*o-c*n)*_,e[8]=(a*n-i*s)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,l){let o=Math.cos(s),c=Math.sin(s);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-r*c,r*o,-r*(-c*a+o*l)+l+n,0,0,1),this}scale(e,n){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cd.makeScale(e,n)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cd.makeRotation(-e)),this}translate(e,n){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cd=new Ye,r0=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ky(){let t={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(r.r=xa(r.r),r.g=xa(r.g),r.b=xa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yr?Po:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Co]:{primaries:e,whitePoint:i,transfer:Po,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),t}var ot=Ky();function gr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var ia,Ac=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ia===void 0&&(ia=va("canvas")),ia.width=e.width,ia.height=e.height;let r=ia.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ia}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=va("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gr(n[i]/255)*255):n[i]=gr(n[i]);return{data:n,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zy=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(hd(r[a].image)):s.push(hd(r[a]))}else s=hd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function hd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ac.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Jy=0,ud=new z,Ln=class t extends Ei{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Vi,r=Vi,s=gn,a=As,l=Ri,o=ni,c=t.DEFAULT_ANISOTROPY,h=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=es(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ud).x}get height(){return this.source.getSize(ud).y}get depth(){return this.source.getSize(ud).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Ve(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ve(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mc:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mc:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Jd;Ln.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=tt(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],p=o[9],_=o[2],m=o[6],g=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(g+1)/2,M=(h+d)/4,x=(u+_)/4,S=(p+m)/4;return A>w&&A>R?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=M/i,s=x/i):w>R?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=M/r,s=S/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=x/s,r=S/s),this.set(i,r,s,n),this}let b=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this.w=tt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this.w=tt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends Ei{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new It(0,0,e,n),this.scissorTest=!1,this.viewport=new It(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ln({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],o=l.images?l.images[0]:l.image;o.width=e,o.height=n,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Sa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Tc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Do=class extends Ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends Ln{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,l,o,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,l,o,c,h,u,d,f,p,_,m)}set(e,n,i,r,s,a,l,o,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/ra.setFromMatrixColumn(e,0).length(),s=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=l*h,_=l*u;n[0]=o*h,n[4]=-o*u,n[8]=c,n[1]=f+p*c,n[5]=d-_*c,n[9]=-l*o,n[2]=_-d*c,n[6]=p+f*c,n[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,p=c*h,_=c*u;n[0]=d+_*l,n[4]=p*l-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-l,n[2]=f*l-p,n[6]=_+d*l,n[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,p=c*h,_=c*u;n[0]=d-_*l,n[4]=-a*u,n[8]=p+f*l,n[1]=f+p*l,n[5]=a*h,n[9]=_-d*l,n[2]=-a*c,n[6]=l,n[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=l*h,_=l*u;n[0]=o*h,n[4]=p*c-f,n[8]=d*c+_,n[1]=o*u,n[5]=_*c+d,n[9]=f*c-p,n[2]=-c,n[6]=l*o,n[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,p=l*o,_=l*c;n[0]=o*h,n[4]=_-d*u,n[8]=p*u+f,n[1]=u,n[5]=a*h,n[9]=-l*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-_*u}else if(e.order==="XZY"){let d=a*o,f=a*c,p=l*o,_=l*c;n[0]=o*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=l*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qy,e,e2)}lookAt(e,n,i){let r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),zr.crossVectors(i,jn),zr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),zr.crossVectors(i,jn)),zr.normalize(),Vl.crossVectors(jn,zr),r[0]=zr.x,r[4]=Vl.x,r[8]=jn.x,r[1]=zr.y,r[5]=Vl.y,r[9]=jn.y,r[2]=zr.z,r[6]=Vl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],b=i[3],A=i[7],w=i[11],R=i[15],M=r[0],x=r[4],S=r[8],D=r[12],E=r[1],L=r[5],O=r[9],P=r[13],C=r[2],F=r[6],B=r[10],k=r[14],q=r[3],G=r[7],X=r[11],re=r[15];return s[0]=a*M+l*E+o*C+c*q,s[4]=a*x+l*L+o*F+c*G,s[8]=a*S+l*O+o*B+c*X,s[12]=a*D+l*P+o*k+c*re,s[1]=h*M+u*E+d*C+f*q,s[5]=h*x+u*L+d*F+f*G,s[9]=h*S+u*O+d*B+f*X,s[13]=h*D+u*P+d*k+f*re,s[2]=p*M+_*E+m*C+g*q,s[6]=p*x+_*L+m*F+g*G,s[10]=p*S+_*O+m*B+g*X,s[14]=p*D+_*P+m*k+g*re,s[3]=b*M+A*E+w*C+R*q,s[7]=b*x+A*L+w*F+R*G,s[11]=b*S+A*O+w*B+R*X,s[15]=b*D+A*P+w*k+R*re,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],b=o*f-c*d,A=l*f-c*u,w=l*d-o*u,R=a*f-c*h,M=a*d-o*h,x=a*u-l*h;return n*(_*b-m*A+g*w)-i*(p*b-m*R+g*M)+r*(p*A-_*R+g*x)-s*(p*w-_*M+m*x)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return n*(a*h-l*c)-i*(s*h-l*o)+r*(s*c-a*o)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],b=n*l-i*a,A=n*o-r*a,w=n*c-s*a,R=i*o-r*l,M=i*c-s*l,x=r*c-s*o,S=h*_-u*p,D=h*m-d*p,E=h*g-f*p,L=u*m-d*_,O=u*g-f*_,P=d*g-f*m,C=b*P-A*O+w*L+R*E-M*D+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(l*P-o*O+c*L)*F,e[1]=(r*O-i*P-s*L)*F,e[2]=(_*x-m*M+g*R)*F,e[3]=(d*M-u*x-f*R)*F,e[4]=(o*E-a*P-c*D)*F,e[5]=(n*P-r*E+s*D)*F,e[6]=(m*w-p*x-g*A)*F,e[7]=(h*x-d*w+f*A)*F,e[8]=(a*O-l*E+c*S)*F,e[9]=(i*E-n*O-s*S)*F,e[10]=(p*M-_*w+g*b)*F,e[11]=(u*w-h*M-f*b)*F,e[12]=(l*D-a*L-o*S)*F,e[13]=(n*L-i*D+r*S)*F,e[14]=(_*A-p*R-m*b)*F,e[15]=(h*R-u*A+d*b)*F,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,l=e.y,o=e.z,c=s*a,h=s*l;return this.set(c*a+i,c*l-r*o,c*o+r*l,0,c*l+r*o,h*l+i,h*o-r*a,0,c*o-r*l,h*o+r*a,s*o*o+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,l=n._z,o=n._w,c=s+s,h=a+a,u=l+l,d=s*c,f=s*h,p=s*u,_=a*h,m=a*u,g=l*u,b=o*c,A=o*h,w=o*u,R=i.x,M=i.y,x=i.z;return r[0]=(1-(_+g))*R,r[1]=(f+w)*R,r[2]=(p-A)*R,r[3]=0,r[4]=(f-w)*M,r[5]=(1-(d+g))*M,r[6]=(m+b)*M,r[7]=0,r[8]=(p+A)*x,r[9]=(m-b)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=ra.set(r[0],r[1],r[2]).length(),l=ra.set(r[4],r[5],r[6]).length(),o=ra.set(r[8],r[9],r[10]).length();s<0&&(a=-a),bi.copy(this);let c=1/a,h=1/l,u=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,n.setFromRotationMatrix(bi),i.x=a,i.y=l,i.z=o,this}makePerspective(e,n,i,r,s,a,l=li,o=!1){let c=this.elements,h=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),p,_;if(o)p=s/(a-s),_=a*s/(a-s);else if(l===li)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(l===Io)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,l=li,o=!1){let c=this.elements,h=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),p,_;if(o)p=1/(a-s),_=a/(a-s);else if(l===li)p=-2/(a-s),_=-(a+s)/(a-s);else if(l===Io)p=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ra=new z,bi=new Pt,Qy=new z(0,0,0),e2=new z(1,1,1),zr=new z,Vl=new z,jn=new z,a0=new Pt,o0=new Jn,Wr=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],l=r[8],o=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return o0.setFromEuler(this),this.setFromQuaternion(o0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wr.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t2=0,l0=new z,sa=new Jn,ur=new Pt,Hl=new z,So=new z,n2=new z,i2=new Jn,c0=new z(1,0,0),h0=new z(0,1,0),u0=new z(0,0,1),d0={type:"added"},r2={type:"removed"},aa={type:"childadded",child:null},dd={type:"childremoved",child:null},fd=!0,pd=!0,qi=class t extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new Wr,i=new Jn,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Ye}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=fd,this.matrixWorldAutoUpdate=pd,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return sa.setFromAxisAngle(e,n),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,n){return sa.setFromAxisAngle(e,n),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,n){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Hl.copy(e):Hl.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(So,Hl,this.up):ur.lookAt(Hl,So,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),sa.setFromRotationMatrix(ur),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),aa.child=e,this.dispatchEvent(aa),aa.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(r2),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,n2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,i2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(s(e.materials,this.material[o]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(s(e.animations,o))}}if(n){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pd=e}};qi.DEFAULT_UP=new z(0,1,0);var Wi=class extends qi{constructor(){super(),this.isGroup=!0,this.type="Group"}},s2={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=n.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},gs={h:0,s:0,l:0};function md(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ft=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ot.workingColorSpace){return this.r=e,this.g=n,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ot.workingColorSpace){if(e=ff(e,1),n=tt(n,0,1),i=tt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=md(a,s,e+1/3),this.g=md(a,s,e),this.b=md(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,n=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Pn){let i=dg[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return ot.workingToColorSpace(Mn.copy(this),e),Math.round(tt(Mn.r*255,0,255))*65536+Math.round(tt(Mn.g*255,0,255))*256+Math.round(tt(Mn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ot.workingColorSpace){ot.workingToColorSpace(Mn.copy(this),n);let i=Mn.r,r=Mn.g,s=Mn.b,a=Math.max(i,r,s),l=Math.min(i,r,s),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case i:o=(r-s)/u+(r<s?6:0);break;case r:o=(s-i)/u+2;break;case s:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,n=ot.workingColorSpace){return ot.workingToColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Pn){ot.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,i=Mn.g,r=Mn.b;return e!==Pn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+n,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Si),e.getHSL(gs),Si.s===0&&(Si.h=gs.h),gs.s===0&&(gs.h=Si.h);let i=To(Si.h,gs.h,n),r=To(Si.s,gs.s,n),s=To(Si.l,gs.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ft;ft.NAMES=dg;var bs=class extends qi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Mi=new z,dr=new z,gd=new z,fr=new z,oa=new z,la=new z,f0=new z,xd=new z,_d=new z,vd=new z,yd=new It,bd=new It,Sd=new It,Uo=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Mi.subVectors(e,n),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Mi.subVectors(r,n),dr.subVectors(i,n),gd.subVectors(e,n);let a=Mi.dot(Mi),l=Mi.dot(dr),o=Mi.dot(gd),c=dr.dot(dr),h=dr.dot(gd),u=a*c-l*l;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,p=(a*h-l*o)*d;return s.set(1-f-p,p,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,n,i,r,s,a,l,o){return this.getBarycoord(e,n,i,r,fr)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,fr.x),o.addScaledVector(a,fr.y),o.addScaledVector(l,fr.z),o)}static getInterpolatedAttribute(e,n,i,r,s,a){return yd.setScalar(0),bd.setScalar(0),Sd.setScalar(0),yd.fromBufferAttribute(e,n),bd.fromBufferAttribute(e,i),Sd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yd,s.x),a.addScaledVector(bd,s.y),a.addScaledVector(Sd,s.z),a}static isFrontFacing(e,n,i,r){return Mi.subVectors(i,n),dr.subVectors(e,n),Mi.cross(dr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Mi.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,l;oa.subVectors(r,i),la.subVectors(s,i),xd.subVectors(e,i);let o=oa.dot(xd),c=la.dot(xd);if(o<=0&&c<=0)return n.copy(i);_d.subVectors(e,r);let h=oa.dot(_d),u=la.dot(_d);if(h>=0&&u<=h)return n.copy(r);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),n.copy(i).addScaledVector(oa,a);vd.subVectors(e,s);let f=oa.dot(vd),p=la.dot(vd);if(p>=0&&f<=p)return n.copy(s);let _=f*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),n.copy(i).addScaledVector(la,l);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return f0.subVectors(s,r),l=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(f0,l);let g=1/(m+_+d);return a=_*g,l=d*g,n.copy(i).addScaledVector(oa,a).addScaledVector(la,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xr=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mo),Xl.subVectors(this.max,Mo),ca.subVectors(e.a,Mo),ha.subVectors(e.b,Mo),ua.subVectors(e.c,Mo),!Md(a2,ca,ha,ua,Xl)))return!1;Gr.subVectors(ha,ca),Vr.subVectors(ua,ha),xs.subVectors(ca,ua);let n=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-xs.z,xs.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,xs.z,0,-xs.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-xs.y,xs.x,0];return Md(n,ca,ha,ua,Xl)?(ql.crossVectors(Gr,Vr),n=[ql.x,ql.y,ql.z],Md(n,ca,ha,ua,Xl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new z,new z,new z,new z,new z,new z,new z,new z],wi=new z,Wl=new Xr,ca=new z,ha=new z,ua=new z,Gr=new z,Vr=new z,xs=new z,Mo=new z,Xl=new z,ql=new z,_s=new z,a2=[1,0,0,0,1,0,0,0,1];function Md(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){_s.fromArray(t,s);let l=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),o=e.dot(_s),c=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Jt=new z,$l=new $e,o2=0,Xt=class extends Ei{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o2++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)$l.fromBufferAttribute(this,n),$l.applyMatrix3(e),this.setXY(n,$l.x,$l.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):pf(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):mf(e,this.array)}};var Fo=class extends Xt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Oo=class extends Xt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var ci=class extends Xt{constructor(e,n,i){super(new Float32Array(e),n,i)}},l2=new Xr,wo=new z,wd=new z,qr=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):l2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let n=wo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(wo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(wd)),this.expandByPoint(wo.copy(e.center).sub(wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c2=0,oi=new Pt,Ed=new qi,da=new z,Kn=new Xr,Eo=new Xr,zi=new z,Yl=new z,jl=new z,ei=class t extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ly(e)?Oo:Fo)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,n,i){return oi.makeTranslation(e,n,i),this.applyMatrix4(oi),this}scale(e,n,i){return oi.makeScale(e,n,i),this.applyMatrix4(oi),this}lookAt(e){return Ed.lookAt(e),Ed.updateMatrix(),this.applyMatrix4(Ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ci(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yl.addVectors(this.boundingBox.min,Kn.min),jl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Yl),this.boundingBox.expandByPoint(jl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let l=n[s];Eo.setFromBufferAttribute(l),this.morphTargetsRelative?(Yl.addVectors(Kn.min,Eo.min),jl.addVectors(Kn.max,Eo.max),Kn.expandByPoint(Yl),Kn.expandByPoint(jl)):(Kn.expandByPoint(Eo.min),Kn.expandByPoint(Eo.max))}Kn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)zi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zi));if(n)for(let s=0,a=n.length;s<a;s++){let l=n[s],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)zi.fromBufferAttribute(l,c),o&&(da.fromBufferAttribute(e,c),zi.add(da)),r=Math.max(r,i.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new z,o[D]=new z;let h=new z,u=new z,d=new z,f=new $e,p=new $e,_=new $e,m=new z,g=new z;function b(D,E,L){c[D]=c[E]=c[L]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,L),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,E),_.fromBufferAttribute(s,L),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(O),l[D].add(m),l[E].add(m),l[L].add(m),o[D].add(g),o[E].add(g),o[L].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,E=A.length;D<E;++D){let L=A[D],O=L.start,P=L.count;for(let C=O,F=Math.min(e.count,O+P);C<F;C+=3)b(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let w=new z,R=new z,M=new z,x=new z;function S(D){M.fromBufferAttribute(r,D),x.copy(M);let E=l[D];w.copy(E),w.sub(M.multiplyScalar(M.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),R.crossVectors(x,E);let O=R.dot(o[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,O)}for(let D=0,E=i.count;D<E;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Xt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,a=new z,l=new z,o=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)zi.fromBufferAttribute(e,n),zi.normalize(),e.setXYZ(n,zi.x,zi.y,zi.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,p=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Xt(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let l in r){let o=r[l],c=e(o,i);n.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let o=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);o.push(f)}n.morphAttributes[l]=o}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[o]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ko=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=p0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=p0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function p0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=es()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var Cn=new z,wa=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ch(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.applyMatrix4(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.applyNormalMatrix(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Cn.fromBufferAttribute(this,n),Cn.transformDirection(e),this.setXYZ(n,Cn.x,Cn.y,Cn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Xt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):pf(e,this.data.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):mf(e,this.data.array)}},Ad=new z,h2=new z,u2=new Ye,Zn=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Ad.subVectors(i,n).cross(h2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(Ad),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||u2.getNormalMatrix(e),r=this.coplanarPoint(Ad).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},d2=0,Ss=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Na,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Hd,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pc,this.stencilZFail=pc,this.stencilZPass=pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Ve(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ve(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let l in s){let o=s[l];delete o.metadata,a.push(o)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mr=new z,Td=new z,Kl=new z,Zl=new z,Ea=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=mr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,n),mr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Td.copy(e).add(n).multiplyScalar(.5),Kl.copy(n).sub(e).normalize(),Zl.copy(this.origin).sub(Td);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Kl),l=Zl.dot(this.direction),o=-Zl.dot(Kl),c=Zl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*o-l,d=a*l-o,p=s*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=s,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-s,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-p?(u=Math.max(0,-(-a*s+l)),d=u>0?-s:Math.min(Math.max(-s,-o),s),f=-u*u+d*(d+2*o)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-o),s),f=d*(d+2*o)+c):(u=Math.max(0,-(a*s+l)),d=u>0?s:Math.min(Math.max(-s,-o),s),f=-u*u+d*(d+2*o)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Td).addScaledVector(Kl,d),f}intersectSphere(e,n){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);let i=mr.dot(this.direction),r=mr.dot(mr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),i>o||l>r)||((l>i||i!==i)&&(i=l),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=n.x-a.x,_=n.y-a.y,m=n.z-a.z,g=i.x-a.x,b=i.y-a.y,A=i.z-a.z,w=Math.abs(o),R=Math.abs(c),M=Math.abs(h),x,S,D,E,L,O,P,C,F,B,k,q;if(w>=R&&w>=M?(D=o,O=u,F=p,q=g,o>=0?(x=c,S=h,E=d,L=f,P=_,C=m,B=b,k=A):(x=h,S=c,E=f,L=d,P=m,C=_,B=A,k=b)):R>=M?(D=c,O=d,F=_,q=b,c>=0?(x=h,S=o,E=f,L=u,P=m,C=p,B=A,k=g):(x=o,S=h,E=u,L=f,P=p,C=m,B=g,k=A)):(D=h,O=f,F=m,q=A,h>=0?(x=o,S=c,E=u,L=d,P=p,C=_,B=g,k=b):(x=c,S=o,E=d,L=u,P=_,C=p,B=b,k=g)),D===0)return null;let G=x/D,X=S/D,re=1/D,ce=E-G*O,Be=L-X*O,Y=P-G*F,Q=C-X*F,ge=B-G*q,Pe=k-X*q,_e=ge*Q-Pe*Y,je=ce*Pe-Be*ge,oe=Y*Be-Q*ce;if(r){if(_e<0||je<0||oe<0)return null}else if((_e<0||je<0||oe<0)&&(_e>0||je>0||oe>0))return null;let se=_e+je+oe;if(se===0)return null;let Le=re*(_e*O+je*F+oe*q);return(se>0?Le<0:Le>0)?null:this.at(Le/se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cc=class extends Ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},m0=new Pt,vs=new Ea,Jl=new qr,g0=new z,Ql=new z,ec=new z,tc=new z,x0=new z,_0=new z,v0=new z,nc=new $e,ic=new $e,rc=new $e,Rd=new It,sc=new It,y0=new z,ac=new z,fn=class extends qi{constructor(e=new ei,n=new Cc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],l=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let o=this.morphTargetInfluences;if(a&&o){sc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(Rd.fromBufferAttribute(a[c],n),l?sc.addScaledVector(Rd,u):sc.addScaledVector(Rd.sub(i),u))}i.add(sc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Jl.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Jl,g0)===null||vs.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(s).invert(),vs.copy(e.ray).applyMatrix4(m0),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,vs)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,l=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,R=A;w<R;w+=3){let M=l.getX(w),x=l.getX(w+1),S=l.getX(w+2);r=oc(this,g,e,i,c,h,u,M,x,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let b=l.getX(m),A=l.getX(m+1),w=l.getX(m+2);r=oc(this,a,e,i,c,h,u,b,A,w),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,R=A;w<R;w+=3){let M=w,x=w+1,S=w+2;r=oc(this,g,e,i,c,h,u,M,x,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let b=m,A=m+1,w=m+2;r=oc(this,a,e,i,c,h,u,b,A,w),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}};function f2(t,e,n,i,r,s,a,l){let o;if(e.side===Dn?o=i.intersectTriangle(a,s,r,!0,l):o=i.intersectTriangle(r,s,a,e.side===$i,l),o===null)return null;ac.copy(l),ac.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:t}}function oc(t,e,n,i,r,s,a,l,o,c){t.getVertexAttribute("position",l,Ql),t.getVertexAttribute("position",o,ec),t.getVertexAttribute("position",c,tc);let h=f2(t,e,n,i,Ql,ec,tc,y0);if(h){let u=new z;Uo.getBarycoord(y0,Ql,ec,tc,u),r&&(t.getVertexAttribute("uv",l,nc),t.getVertexAttribute("uv",o,ic),t.getVertexAttribute("uv",c,rc),h.uv=new $e().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(rc,u.z)),s&&(t.getVertexAttribute("uv1",l,nc),t.getVertexAttribute("uv1",o,ic),t.getVertexAttribute("uv1",c,rc),h.uv1=new $e().addScaledVector(nc,u.x).addScaledVector(ic,u.y).addScaledVector(rc,u.z)),a&&(t.getVertexAttribute("normal",l,x0),t.getVertexAttribute("normal",o,_0),t.getVertexAttribute("normal",c,v0),h.normal=new z().addScaledVector(x0,u.x).addScaledVector(_0,u.y).addScaledVector(v0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new z,materialIndex:0};Uo.getNormal(Ql,ec,tc,d.normal),h.face=d,h.barycoord=u}return h}var Aa=class extends Ln{constructor(e=null,n=1,i=1,r,s,a,l,o,c=zt,h=zt,u,d){super(null,a,l,o,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=new qr,p2=new $e(.5,.5),lc=new z,Ms=class{constructor(e=new Zn,n=new Zn,i=new Zn,r=new Zn,s=new Zn,a=new Zn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=li,i=!1){let r=this.planes,s=e.elements,a=s[0],l=s[1],o=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],b=s[12],A=s[13],w=s[14],R=s[15];if(r[0].setComponents(c-a,f-h,g-p,R-b).normalize(),r[1].setComponents(c+a,f+h,g+p,R+b).normalize(),r[2].setComponents(c+l,f+u,g+_,R+A).normalize(),r[3].setComponents(c-l,f-u,g-_,R-A).normalize(),i)r[4].setComponents(o,d,m,w).normalize(),r[5].setComponents(c-o,f-d,g-m,R-w).normalize();else if(r[4].setComponents(c-o,f-d,g-m,R-w).normalize(),n===li)r[5].setComponents(c+o,f+d,g+m,R+w).normalize();else if(n===Io)r[5].setComponents(o,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let n=p2.distanceTo(e.center);return ys.radius=.7071067811865476+n,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(lc.x=r.normal.x>0?e.max.x:e.min.x,lc.y=r.normal.y>0?e.max.y:e.min.y,lc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},b0=new Pt,Pc=class t{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];b0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ms),i[r].setFromProjectionMatrix(b0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ms),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var Bo=class extends Ln{constructor(e=[],n=vr,i,r,s,a,l,o,c,h){super(e,n,i,r,s,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xr=class extends Ln{constructor(e,n,i=Ai,r,s,a,l=zt,o=zt,c,h=Xi,u=1){if(h!==Xi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,r,s,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},zo=class extends xr{constructor(e,n=Ai,i=vr,r,s,a=zt,l=zt,o,c=Xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Go=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ta=class t extends ei{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,e,a,s,0),p("z","y","x",1,-1,i,n,-e,a,s,1),p("x","z","y",1,1,e,i,n,r,a,2),p("x","z","y",1,-1,e,i,-n,r,a,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(o),this.setAttribute("position",new ci(c,3)),this.setAttribute("normal",new ci(h,3)),this.setAttribute("uv",new ci(u,2));function p(_,m,g,b,A,w,R,M,x,S,D){let E=w/x,L=R/S,O=w/2,P=R/2,C=M/2,F=x+1,B=S+1,k=0,q=0,G=new z;for(let X=0;X<B;X++){let re=X*L-P;for(let ce=0;ce<F;ce++){let Be=ce*E-O;G[_]=Be*b,G[m]=re*A,G[g]=C,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(ce/x),u.push(1-X/S),k+=1}}for(let X=0;X<S;X++)for(let re=0;re<x;re++){let ce=d+re+F*X,Be=d+re+F*(X+1),Y=d+(re+1)+F*(X+1),Q=d+(re+1)+F*X;o.push(ce,Be,Q),o.push(Be,Y,Q),q+=6}l.addGroup(f,q,D),f+=q,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ic=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let l=0,o=s-1,c;for(;l<=o;)if(r=Math.floor(l+(o-l)/2),c=i[r]-a,c<0)l=r+1;else if(c>0)o=r-1;else{o=r;break}if(r=o,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),l=this.getPoint(s),o=n||(a.isVector2?new $e:new z);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new z,r=[],s=[],a=[],l=new z,o=new Pt;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],l),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(tt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(l.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(o.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function xf(){let t=0,e=0,n=0,i=0;function r(s,a,l,o){t=s,e=l,n=-3*s+3*a-2*l-o,i=2*s-2*a+l+o}return{initCatmullRom:function(s,a,l,o,c){r(a,l,c*(l-s),c*(o-a))},initNonuniformCatmullRom:function(s,a,l,o,c,h,u){let d=(a-s)/c-(l-s)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,f*=h,r(a,l,d,f)},calc:function(s){let a=s*s,l=a*s;return t+e*s+n*a+i*l}}}var S0=new z,M0=new z,Cd=new xf,Pd=new xf,Id=new xf,Ra=class extends Ic{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new z){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:o===0&&l===s-1&&(l=s-2,o=1);let c,h;this.closed||l>0?c=r[(l-1)%s]:(M0.subVectors(r[0],r[1]).add(r[0]),c=M0);let u=r[l%s],d=r[(l+1)%s];if(this.closed||l+2<s?h=r[(l+2)%s]:(S0.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=S0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Cd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Pd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),Id.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Cd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Id.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Cd.calc(o),Pd.calc(o),Id.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var _r=class t extends ei{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,l=Math.floor(i),o=Math.floor(r),c=l+1,h=o+1,u=e/l,d=n/o,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let A=0;A<c;A++){let w=A*u-s;p.push(w,-b,0),_.push(0,0,1),m.push(A/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let b=0;b<l;b++){let A=b+c*g,w=b+c*(g+1),R=b+1+c*(g+1),M=b+1+c*g;f.push(A,w,M),f.push(w,R,M)}this.setIndex(f),this.setAttribute("position",new ci(p,3)),this.setAttribute("normal",new ci(_,3)),this.setAttribute("uv",new ci(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};function Rs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(w0(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(w0(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function En(t){let e={};for(let n=0;n<t.length;n++){let i=Rs(t[n]);for(let r in i)e[r]=i[r]}return e}function w0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function m2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function _f(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var fg={clone:Rs,merge:En},g2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g2,this.fragmentShader=x2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=m2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(r.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new It().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dc=class extends Ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends Ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function cc(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var $r=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let l=n[1];e<l&&(i=2,s=l);for(let o=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;e<n[l]?a=l:i=l+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends $r{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,l=r[s],o=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case Nd:s=e,l=2*n-i;break;case Ud:s=r.length-2,l=n+r[s]-r[s+1];break;default:s=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Nd:a=e,o=2*i-n;break;case Ud:a=1,o=i+r[1]-r[0];break;default:a=e-1,o=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-l),this._weightNext=c/(o-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*_+.5*p,w=f*m-f*_;for(let R=0;R!==l;++R)s[R]=g*a[h+R]+b*a[c+R]+A*a[o+R]+w*a[u+R];return s}},Fc=class extends $r{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==l;++d)s[d]=a[c+d]*u+a[o+d]*h;return s}},Oc=class extends $r{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kc=class extends $r{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-n)/(r-n),_=1-p;for(let m=0;m!==l;++m)s[m]=a[c+m]*_+a[o+m]*p;return s}let d=l*2,f=e-1;for(let p=0;p!==l;++p){let _=a[c+p],m=a[o+p],g=f*d+p*2,b=u[g],A=u[g+1],w=e*d+p*2,R=h[w],M=h[w+1],x=v2(i,n,b,R,r);s[p]=pg(x,_,A,M,m)}return s}};function pg(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function _2(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function v2(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let l=pg(s,e,n,i,r)-t;if(Math.abs(l)<1e-10)break;let o=_2(s,e,n,i,r);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-l/o))}return s}var ti=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(n,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),cc(e.settings)&&(i.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Ro:n=this.InterpolantFactoryMethodDiscrete;break;case Ec:n=this.InterpolantFactoryMethodLinear;break;case fc:n=this.InterpolantFactoryMethodSmooth;break;case Ld:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return fc;case this.InterpolantFactoryMethodBezier:return Ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;cc(this.settings)&&(E0(this.settings.inTangents,e),E0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;cc(this.settings)&&(A0(this.settings.inTangents,e),A0(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Xe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(r!==void 0&&Ny(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===fc,s=e.length-1,a=1;for(let l=1;l<s;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(r)o=!0;else{let u=l*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=n[u+p];if(_!==n[d+p]||_!==n[f+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(s>0){e[a]=e[s];for(let l=s*i,o=a*i,c=0;c!==i;++c)n[o+c]=n[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,cc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function E0(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function A0(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ec;var Yr=class extends ti{constructor(e,n,i){super(e,n,i)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Ro;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends ti{constructor(e,n,i,r){super(e,n,i,r)}};Bc.prototype.ValueTypeName="color";var zc=class extends ti{constructor(e,n,i,r){super(e,n,i,r)}};zc.prototype.ValueTypeName="number";var Gc=class extends $r{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-n)/(r-n),c=e*l;for(let h=c+l;c!==h;c+=4)Jn.slerpFlat(s,0,a,c-l,a,c,o);return s}},Vo=class extends ti{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends ti{constructor(e,n,i){super(e,n,i)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ro;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends ti{constructor(e,n,i,r){super(e,n,i,r)}};Vc.prototype.ValueTypeName="vector";var mc={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(T0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!T0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function T0(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hc=class{constructor(e,n,i){let r=this,s=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,l),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mg=new Hc,Ca=class{constructor(e){this.manager=e!==void 0?e:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new WeakMap,Wc=class extends Ca{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=mc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let u=pa.get(a);u===void 0&&(u=[],pa.set(a,u)),u.push({onLoad:n,onError:r})}return a}let l=va("img");function o(){h(),n&&n(this);let u=pa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}pa.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),mc.remove(`image:${e}`);let d=pa.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}pa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),mc.add(`image:${e}`,l),s.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ho=class extends Ca{constructor(e){super(e)}load(e,n,i,r){let s=new Ln,a=new Wc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}};var hc=new z,uc=new Jn,Gi=new z,Wo=class extends qi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,uc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,uc,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(hc,uc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,uc,Gi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Hr=new z,R0=new $e,C0=new $e,In=class extends Wo{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,n){return this.getViewBounds(e,R0,C0),n.subVectors(C0,R0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/o,n-=a.offsetY*i/c,r*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Pa=class extends Wo{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,l=r+n,o=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ma=-90,ga=1,Ia=class extends qi{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(ma,ga,e,n);r.layers=this.layers,this.add(r);let s=new In(ma,ga,e,n);s.layers=this.layers,this.add(s);let a=new In(ma,ga,e,n);a.layers=this.layers,this.add(a);let l=new In(ma,ga,e,n);l.layers=this.layers,this.add(l);let o=new In(ma,ga,e,n);o.layers=this.layers,this.add(o);let c=new In(ma,ga,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,l,o]=n;for(let c of n)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xc=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",y2=new RegExp("["+vf+"]","g"),yf="[^"+vf+"]",b2="[^"+vf.replace("\\.","")+"]",S2=/((?:WC+[\/:])*)/.source.replace("WC",yf),M2=/(WCOD+)?/.source.replace("WCOD",b2),w2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),E2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),A2=new RegExp("^"+S2+M2+w2+E2+"$"),T2=["material","materials","bones","map"],dc=["__proto__","constructor","prototype"],Fd=class{constructor(e,n,i){let r=i||Ct.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ct=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y2,"")}static parseTrackName(e){let n=A2.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);T2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===n||l.uuid===n)return l;let o=i(l.children);if(o)return o}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(dc.includes(i)||dc.includes(n.objectIndex)||dc.includes(r)||dc.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Fd;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QT=new Float32Array(1);var La=class{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Od=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};var Xo=class extends Ei{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bf(t,e,n,i){let r=R2(i);switch(n){case sf:return t*e;case jo:return t*e/r.components*r.byteLength;case Kc:return t*e/r.components*r.byteLength;case Qr:return t*e*2/r.components*r.byteLength;case Zc:return t*e*2/r.components*r.byteLength;case af:return t*e*3/r.components*r.byteLength;case Ri:return t*e*4/r.components*r.byteLength;case Jc:return t*e*4/r.components*r.byteLength;case Ko:case Zo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Qo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case eh:case nh:return Math.max(t,16)*Math.max(e,8)/4;case Qc:case th:return Math.max(t,8)*Math.max(e,8)/2;case ih:case rh:case ah:case oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sh:case el:case lh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Mh:case wh:case Eh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ah:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*8;case tl:case Rh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function R2(t){switch(t){case ni:case ef:return{byteLength:1,components:1};case Ua:case tf:case Ti:return{byteLength:2,components:1};case Yc:case jc:return{byteLength:2,components:4};case Ai:case $c:case hi:return{byteLength:4,components:1};case nf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Og(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function P2(t){let e=new WeakMap;function n(o,c){let h=o.array,u=o.usage,d=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=t.HALF_FLOAT;else if(h instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,h){let u=c.array,d=c.updateRanges;if(t.bindBuffer(h,o),d.length===0)t.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];t.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o,c){return o.start-c.start}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:s,remove:a,update:l}}var I2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L2=`#ifdef USE_ALPHAHASH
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
#endif`,D2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O2=`#ifdef USE_AOMAP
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
#endif`,k2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B2=`#ifdef USE_BATCHING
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
#endif`,z2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W2=`#ifdef USE_IRIDESCENCE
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
#endif`,X2=`#ifdef USE_BUMPMAP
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
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eb=`#define PI 3.141592653589793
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
} // validated`,tb=`vec3 transformedNormal = objectNormal;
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
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,db=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xb=`#ifdef USE_GRADIENTMAP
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
}`,_b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sb=`#ifdef USE_ANISOTROPY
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
#endif`,Mb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tb=`PhysicalMaterial material;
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
#endif`,Rb=`uniform sampler2D dfgLUT;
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
}`,Cb=`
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ib=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ob=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zb=`#if defined( USE_POINTS_UV )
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
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qb=`#ifdef USE_MORPHTARGETS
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
#endif`,$b=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qb=`#ifdef USE_NORMALMAP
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
#endif`,e3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m3=`float getShadowMask() {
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
}`,g3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x3=`#ifdef USE_SKINNING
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
#endif`,_3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v3=`#ifdef USE_SKINNING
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
#endif`,y3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w3=`#ifdef USE_TRANSMISSION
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
#endif`,E3=`#ifdef USE_TRANSMISSION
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
#endif`,A3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I3=`uniform sampler2D t2D;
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
}`,L3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D3=`uniform float backgroundBlurriness;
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
}`,N3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F3=`#include <common>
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
}`,O3=`#if DEPTH_PACKING == 3200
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
}`,k3=`#define DISTANCE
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
}`,B3=`#define DISTANCE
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
}`,z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V3=`uniform float scale;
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
}`,H3=`uniform vec3 diffuse;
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
}`,W3=`#include <common>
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
}`,X3=`uniform vec3 diffuse;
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
}`,q3=`#define LAMBERT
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
}`,$3=`#define LAMBERT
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
}`,Y3=`#define MATCAP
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
}`,j3=`#define MATCAP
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
}`,K3=`#define NORMAL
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
}`,Z3=`#define NORMAL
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
}`,J3=`#define PHONG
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
}`,Q3=`#define PHONG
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
}`,eS=`#define STANDARD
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
}`,tS=`#define STANDARD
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
}`,nS=`#define TOON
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
}`,iS=`#define TOON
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
}`,rS=`uniform float size;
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
}`,sS=`uniform vec3 diffuse;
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
}`,aS=`#include <common>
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
}`,oS=`uniform vec3 color;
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
}`,lS=`uniform float rotation;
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
}`,cS=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:I2,alphahash_pars_fragment:L2,alphamap_fragment:D2,alphamap_pars_fragment:N2,alphatest_fragment:U2,alphatest_pars_fragment:F2,aomap_fragment:O2,aomap_pars_fragment:k2,batching_pars_vertex:B2,batching_vertex:z2,begin_vertex:G2,beginnormal_vertex:V2,bsdfs:H2,iridescence_fragment:W2,bumpmap_pars_fragment:X2,clipping_planes_fragment:q2,clipping_planes_pars_fragment:$2,clipping_planes_pars_vertex:Y2,clipping_planes_vertex:j2,color_fragment:K2,color_pars_fragment:Z2,color_pars_vertex:J2,color_vertex:Q2,common:eb,defaultnormal_vertex:tb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:rb,emissivemap_pars_fragment:sb,colorspace_fragment:ab,colorspace_pars_fragment:ob,envmap_fragment:lb,envmap_common_pars_fragment:cb,envmap_pars_fragment:hb,envmap_pars_vertex:ub,envmap_physical_pars_fragment:Sb,envmap_vertex:db,fog_vertex:fb,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:gb,gradientmap_pars_fragment:xb,lightmap_pars_fragment:_b,lights_lambert_fragment:vb,lights_lambert_pars_fragment:yb,lights_pars_begin:bb,lights_toon_fragment:Mb,lights_toon_pars_fragment:wb,lights_phong_fragment:Eb,lights_phong_pars_fragment:Ab,lights_physical_fragment:Tb,lights_physical_pars_fragment:Rb,lights_fragment_begin:Cb,lights_fragment_maps:Pb,lights_fragment_end:Ib,lightprobes_pars_fragment:Lb,logdepthbuf_fragment:Db,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Ub,logdepthbuf_vertex:Fb,map_fragment:Ob,map_pars_fragment:kb,map_particle_fragment:Bb,map_particle_pars_fragment:zb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:Hb,morphcolor_vertex:Wb,morphnormal_vertex:Xb,morphtarget_pars_vertex:qb,morphtarget_vertex:$b,normal_fragment_begin:Yb,normal_fragment_maps:jb,normal_pars_fragment:Kb,normal_pars_vertex:Zb,normal_vertex:Jb,normalmap_pars_fragment:Qb,clearcoat_normal_fragment_begin:e3,clearcoat_normal_fragment_maps:t3,clearcoat_pars_fragment:n3,iridescence_pars_fragment:i3,opaque_fragment:r3,packing:s3,premultiplied_alpha_fragment:a3,project_vertex:o3,dithering_fragment:l3,dithering_pars_fragment:c3,roughnessmap_fragment:h3,roughnessmap_pars_fragment:u3,shadowmap_pars_fragment:d3,shadowmap_pars_vertex:f3,shadowmap_vertex:p3,shadowmask_pars_fragment:m3,skinbase_vertex:g3,skinning_pars_vertex:x3,skinning_vertex:_3,skinnormal_vertex:v3,specularmap_fragment:y3,specularmap_pars_fragment:b3,tonemapping_fragment:S3,tonemapping_pars_fragment:M3,transmission_fragment:w3,transmission_pars_fragment:E3,uv_pars_fragment:A3,uv_pars_vertex:T3,uv_vertex:R3,worldpos_vertex:C3,background_vert:P3,background_frag:I3,backgroundCube_vert:L3,backgroundCube_frag:D3,cube_vert:N3,cube_frag:U3,depth_vert:F3,depth_frag:O3,distance_vert:k3,distance_frag:B3,equirect_vert:z3,equirect_frag:G3,linedashed_vert:V3,linedashed_frag:H3,meshbasic_vert:W3,meshbasic_frag:X3,meshlambert_vert:q3,meshlambert_frag:$3,meshmatcap_vert:Y3,meshmatcap_frag:j3,meshnormal_vert:K3,meshnormal_frag:Z3,meshphong_vert:J3,meshphong_frag:Q3,meshphysical_vert:eS,meshphysical_frag:tS,meshtoon_vert:nS,meshtoon_frag:iS,points_vert:rS,points_frag:sS,shadow_vert:aS,shadow_frag:oS,sprite_vert:lS,sprite_frag:cS},sl=class extends Qn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bo(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ta(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:ws});s.uniforms.tEquirect.value=n;let a=new fn(r,s),l=n.minFilter;return n.minFilter===As&&(n.minFilter=gn),new Ia(1,10,this).update(e,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},Lh=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new fn(new Ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===vr||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dh(t,e,n){return new sl(t,{minFilter:As,generateMipmaps:e,type:Ti,colorSpace:Co,depthBuffer:n})}function ka(t,e,n){return new pn({name:t,uniforms:e,vertexShader:it.cube_vert,fragmentShader:n,side:Dn,blending:ws,depthTest:!1,depthWrite:!1})}function gg(t){return ka(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xg(t){return ka(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hS=256,_g=256,uS=512,wf=class{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(nl(6/s),16),hS),l=Math.min(2*a,_g),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Dh(a,!1,!1),i.texture.minFilter=gn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===vr||e.mapping===Jr?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(nl(r),_g),uS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dS(){return ka("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Zi={basic:{uniforms:En([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:En([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:En([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:En([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:En([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ft(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:En([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:En([be.points,be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:En([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:En([be.common,be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:En([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:En([be.sprite,be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:En([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:En([be.lights,be.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Zi.physical={uniforms:En([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ph={r:0,b:0,g:0},fS=new Pt,kg=new Ye;kg.set(-1,0,0,0,1,0,0,0,1);function pS(t,e,n,i,r,s){let a=new ft(0),l=r===!0?0:1,o,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let x=M.mapping;(x===vr||x===Jr||x===$o||x===Yo)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=e.get(M)}return M}function m(R){let M=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new wf(t)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(R){let M=!1,x=_(R);x===null?A(a,l):x&&x.isColor&&(A(x,1),M=!0);let S=t.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(R,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new fn(new Ta(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Rs(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fS.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kg),c.material.toneMapped=ot.getTransfer(x.colorSpace)!==yt,(h!==x||u!==x.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=t.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new fn(new _r(2,2),new pn({name:"BackgroundMaterial",uniforms:Rs(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=ot.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==t.toneMapping)&&(o.material.needsUpdate=!0,h=x,u=x.version,d=t.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function A(R,M){R.getRGB(Ph,_f(t)),n.buffers.color.setClear(Ph.r,Ph.g,Ph.b,M,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),l=M,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,A(a,l)},render:g,addToRenderList:b,dispose:w}}function mS(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function l(L,O,P,C,F){let B=!1,k=u(L,C,P,O);s!==k&&(s=k,c(s.object)),B=f(L,C,P,F),B&&p(L,C,P,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,w(L,O,P,C),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function o(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function u(L,O,P,C){let F=C.wireframe===!0,B=i[O.id];B===void 0&&(B={},i[O.id]=B);let k=L.isInstancedMesh===!0?L.id:0,q=B[k];q===void 0&&(q={},B[k]=q);let G=q[P.id];G===void 0&&(G={},q[P.id]=G);let X=G[F];return X===void 0&&(X=d(o()),G[F]=X),X}function d(L){let O=[],P=[],C=[];for(let F=0;F<n;F++)O[F]=0,P[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,O,P,C){let F=s.attributes,B=O.attributes,k=0,q=P.getAttributes();for(let G in q)if(q[G].location>=0){let re=F[G],ce=B[G];if(ce===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;k++}return s.attributesNum!==k||s.index!==C}function p(L,O,P,C){let F={},B=O.attributes,k=0,q=P.getAttributes();for(let G in q)if(q[G].location>=0){let re=B[G];re===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),F[G]=ce,k++}s.attributes=F,s.attributesNum=k,s.index=C}function _(){let L=s.newAttributes;for(let O=0,P=L.length;O<P;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let P=s.newAttributes,C=s.enabledAttributes,F=s.attributeDivisors;P[L]=1,C[L]===0&&(t.enableVertexAttribArray(L),C[L]=1),F[L]!==O&&(t.vertexAttribDivisor(L,O),F[L]=O)}function b(){let L=s.newAttributes,O=s.enabledAttributes;for(let P=0,C=O.length;P<C;P++)O[P]!==L[P]&&(t.disableVertexAttribArray(P),O[P]=0)}function A(L,O,P,C,F,B,k){k===!0?t.vertexAttribIPointer(L,O,P,F,B):t.vertexAttribPointer(L,O,P,C,F,B)}function w(L,O,P,C){_();let F=C.attributes,B=P.getAttributes(),k=O.defaultAttributeValues;for(let q in B){let G=B[q];if(G.location>=0){let X=F[q];if(X===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let re=X.normalized,ce=X.itemSize,Be=e.get(X);if(Be===void 0)continue;let Y=Be.buffer,Q=Be.type,ge=Be.bytesPerElement,Pe=Q===t.INT||Q===t.UNSIGNED_INT||X.gpuType===$c;if(X.isInterleavedBufferAttribute){let _e=X.data,je=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,oe=X.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)g(G.location+se,_e.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let se=0;se<G.locationSize;se++)m(G.location+se);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let se=0;se<G.locationSize;se++)A(G.location+se,ce/G.locationSize,Q,re,je*ge,(oe+ce/G.locationSize*se)*ge,Pe)}else{if(X.isInstancedBufferAttribute){for(let _e=0;_e<G.locationSize;_e++)g(G.location+_e,X.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _e=0;_e<G.locationSize;_e++)m(G.location+_e);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let _e=0;_e<G.locationSize;_e++)A(G.location+_e,ce/G.locationSize,Q,re,ce*ge,ce/G.locationSize*_e*ge,Pe)}}else if(k!==void 0){let re=k[q];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(G.location,re);break;case 3:t.vertexAttrib3fv(G.location,re);break;case 4:t.vertexAttrib4fv(G.location,re);break;default:t.vertexAttrib1fv(G.location,re)}}}}b()}function R(){D();for(let L in i){let O=i[L];for(let P in O){let C=O[P];for(let F in C){let B=C[F];for(let k in B)h(B[k].object),delete B[k];delete C[F]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let P in O){let C=O[P];for(let F in C){let B=C[F];for(let k in B)h(B[k].object),delete B[k];delete C[F]}}delete i[L.id]}function x(L){for(let O in i){let P=i[O];for(let C in P){let F=P[C];if(F[L.id]===void 0)continue;let B=F[L.id];for(let k in B)h(B[k].object),delete B[k];delete F[L.id]}}}function S(L){for(let O in i){let P=i[O],C=L.isInstancedMesh===!0?L.id:0,F=P[C];if(F!==void 0){for(let B in F){let k=F[B];for(let q in k)h(k[q].object),delete k[q];delete F[B]}delete P[C],Object.keys(P).length===0&&delete i[O]}}}function D(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:D,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function gS(t,e,n){let i;function r(o){i=o}function s(o,c){t.drawArrays(i,o,c),n.update(c,i,1)}function a(o,c,h){h!==0&&(t.drawArraysInstanced(i,o,c,h),n.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function xS(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Ri&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ni&&x!==hi&&!S&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=o(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:M}}function _S(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Zn,l=new Ye,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=t.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let b=s?0:i,A=b*4,w=g.clippingState||null;o.value=w,w=h(p,d,A,f);for(let R=0;R!==A;++R)w[R]=n[R];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==n&&(o.value=n,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=o.value,p!==!0||m===null){let g=f+_*4,b=d.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,w=f;A!==_;++A,w+=4)a.copy(u[A]).applyMatrix4(b,l),a.normal.toArray(m,w),m[w+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var vg=256,vS=3,yS=20,Bg=256,zg=16,bS=3,SS=new z,MS=new ft,Nh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:l=SS}=s,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(MS));let m=new Ia(i,r,h);return m.position.copy(l),m.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,e.background=_,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(vg,nl(e))}_fromTexture(e,n){e.mapping===vr||e.mapping===Jr?this._setSize(e.image.length===0?vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=Dh(e,!1,!1),i=Math.log2(e)-vS;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wS(),this._integrationMaterial=ES());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/zg);for(let a=0;a<=i;a++){let l=t.lodToRoughness(a,i);if(a>i-bS)s.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(n)+.5*Math.log2(6/(Bg*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=AS());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function wS(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bg}u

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
	`)}function ES(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zg}},`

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
	`)}function AS(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yS}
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
	`)}function TS(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===$o||f===Yo)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new sl(p.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===$o||f===Yo,_=f===vr||f===Jr;if(p||_){let m=n.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Nh(t)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||_&&b&&o(b)?(i===null&&(i=new Nh(t)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,f){return f===$o?d.mapping=vr:f===Yo&&(d.mapping=Jr),d}function o(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function RS(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Hi("WebGLRenderer: "+i+" extension not supported."),r}}}function CS(t,e,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete r[p.id],a.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",l),r[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],t.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=_!==null?_.count:m.count-1,A=m.count>=65535?Oo:Fo,w=new A(Math.ceil(b/3)*6,1),R=w.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,D=0;S<b;S+=3){let E=x[S+0],L=x[S+1],O=x[S+2];R[D++]=E,R[D++]=L,R[D++]=L,R[D++]=O,R[D++]=O,R[D++]=E}}else{g=m.version;for(let x=0,S=0;x<b;x+=3){let D=x+0,E=x+1,L=x+2;R[S++]=D,R[S++]=E,R[S++]=E,R[S++]=L,R[S++]=L,R[S++]=D}}w.version=g;let M=s.get(p);M&&e.remove(M),s.set(p,w)}function d(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let _=r[p].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function PS(t,e,n){let i;function r(u){i=u}let s,a;function l(u){s=u.type,a=u.bytesPerElement}function o(u,d){t.drawElements(i,d,s,u*a),n.update(d,i,1)}function c(u,d,f){f!==0&&(t.drawElementsInstanced(i,d,s,u*a,f),n.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];n.update(_,i,1)}this.setMode=r,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function IS(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function LS(t,e,n){let i=new WeakMap,r=new It;function s(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(l);if(d===void 0||d.count!==u){let D=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let w=l.attributes.position.count*A,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*R*4*u),x=new Do(M,w,R,u);x.type=hi,x.needsUpdate=!0;let S=A*4;for(let E=0;E<u;E++){let L=m[E],O=g[E],P=b[E],C=w*R*4*E;for(let F=0;F<L.count;F++){let B=F*S;f===!0&&(r.fromBufferAttribute(L,F),M[C+B+0]=r.x,M[C+B+1]=r.y,M[C+B+2]=r.z,M[C+B+3]=0),p===!0&&(r.fromBufferAttribute(O,F),M[C+B+4]=r.x,M[C+B+5]=r.y,M[C+B+6]=r.z,M[C+B+7]=0),_===!0&&(r.fromBufferAttribute(P,F),M[C+B+8]=r.x,M[C+B+9]=r.y,M[C+B+10]=r.z,M[C+B+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:x,size:new $e(w,R)},i.set(l,d),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(t,"morphTargetBaseInfluence",p),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function DS(t,e,n,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function l(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:l}}var NS={[Xd]:"LINEAR_TONE_MAPPING",[qd]:"REINHARD_TONE_MAPPING",[$d]:"CINEON_TONE_MAPPING",[Yd]:"ACES_FILMIC_TONE_MAPPING",[Kd]:"AGX_TONE_MAPPING",[Zd]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};function US(t,e,n,i,r,s){let a=new Qn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ei;h.setAttribute("position",new ci([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ci([0,2,0,0,2,0],2));let u=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fn(h,u),f=new Pa(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,b=null,A=[],w=!1,R=performance.now();this.setSize=function(M,x){a.setSize(M,x),l!==null&&l.setSize(M,x),o!==null&&o.setSize(M,x);for(let S=0;S<A.length;S++){let D=A[S];D.setSize&&D.setSize(M,x)}},this.setEffects=function(M){A=M,w=A.length>0&&A[0].isRenderPass===!0;let x=a.width,S=a.height;A.length>0&&l===null&&(l=new Qn(x,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),o=new Qn(x,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&A.some(E=>E.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new xr(x,S),s===!0&&(c.format=ji,c.type=Ts)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let E=0;E<A.length;E++){let L=A[E];L.setSize&&L.setSize(x,S),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Yi&&A.length===0)return!1;if(b=x,x!==null){let S=x.width,D=x.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Yi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let D=a,E=l;for(let L=0;L<A.length;L++){let O=A[L];O.enabled!==!1&&(O.render(M,E,D,S),O.needsSwap!==!1&&(D=E,E=E===l?o:l))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},ot.getTransfer(p)===yt&&(u.defines.SRGB_TRANSFER="");let L=NS[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(b),M.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Gg=new Ln,Vg=new xr(1,1),Hg=new zo(1),Wg=new Do,Xg=new Rc,qg=new Bo,yg=[],bg=[],Sg=new Float32Array(16),Mg=new Float32Array(9),wg=new Float32Array(4);function Ba(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=yg[r];if(s===void 0&&(s=new Float32Array(r),yg[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=n,t[a].toArray(s,l)}return s}function an(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function on(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Uh(t,e){let n=bg[e];n===void 0&&(n=new Int32Array(e),bg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function FS(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function OS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2fv(this.addr,e),on(n,e)}}function kS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(an(n,e))return;t.uniform3fv(this.addr,e),on(n,e)}}function BS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4fv(this.addr,e),on(n,e)}}function zS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),on(n,e)}else{if(an(n,i))return;wg.set(i),t.uniformMatrix2fv(this.addr,!1,wg),on(n,i)}}function GS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),on(n,e)}else{if(an(n,i))return;Mg.set(i),t.uniformMatrix3fv(this.addr,!1,Mg),on(n,i)}}function VS(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(an(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),on(n,e)}else{if(an(n,i))return;Sg.set(i),t.uniformMatrix4fv(this.addr,!1,Sg),on(n,i)}}function HS(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function WS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2iv(this.addr,e),on(n,e)}}function XS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;t.uniform3iv(this.addr,e),on(n,e)}}function qS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4iv(this.addr,e),on(n,e)}}function $S(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function YS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;t.uniform2uiv(this.addr,e),on(n,e)}}function jS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;t.uniform3uiv(this.addr,e),on(n,e)}}function KS(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;t.uniform4uiv(this.addr,e),on(n,e)}}function Fh(t){return t.version===0&&(t.compareFunction=hf,t.needsUpdate=!0),t}function ZS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Fh(Vg):s=Gg,n.setTexture2D(e||s,r)}function JS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Xg,r)}function QS(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Fh(Hg):s=qg,n.setTextureCube(e||s,r)}function eM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Wg,r)}function tM(t){switch(t){case 5126:return FS;case 35664:return OS;case 35665:return kS;case 35666:return BS;case 35674:return zS;case 35675:return GS;case 35676:return VS;case 5124:case 35670:return HS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return $S;case 36294:return YS;case 36295:return jS;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return ZS;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return eM}}function nM(t,e){t.uniform1fv(this.addr,e)}function iM(t,e){let n=Ba(e,this.size,2);t.uniform2fv(this.addr,n)}function rM(t,e){let n=Ba(e,this.size,3);t.uniform3fv(this.addr,n)}function sM(t,e){let n=Ba(e,this.size,4);t.uniform4fv(this.addr,n)}function aM(t,e){let n=Ba(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function oM(t,e){let n=Ba(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function lM(t,e){let n=Ba(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function cM(t,e){t.uniform1iv(this.addr,e)}function hM(t,e){t.uniform2iv(this.addr,e)}function uM(t,e){t.uniform3iv(this.addr,e)}function dM(t,e){t.uniform4iv(this.addr,e)}function fM(t,e){t.uniform1uiv(this.addr,e)}function pM(t,e){t.uniform2uiv(this.addr,e)}function mM(t,e){t.uniform3uiv(this.addr,e)}function gM(t,e){t.uniform4uiv(this.addr,e)}function xM(t,e,n){let i=this.cache,r=e.length,s=Uh(n,r);an(i,s)||(t.uniform1iv(this.addr,s),on(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Fh(Vg):a=Gg;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||a,s[l])}function _M(t,e,n){let i=this.cache,r=e.length,s=Uh(n,r);an(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Xg,s[a])}function vM(t,e,n){let i=this.cache,r=e.length,s=Uh(n,r);an(i,s)||(t.uniform1iv(this.addr,s),on(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Fh(Hg):a=qg;for(let l=0;l!==r;++l)n.setTextureCube(e[l]||a,s[l])}function yM(t,e,n){let i=this.cache,r=e.length,s=Uh(n,r);an(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Wg,s[a])}function bM(t){switch(t){case 5126:return nM;case 35664:return iM;case 35665:return rM;case 35666:return sM;case 35674:return aM;case 35675:return oM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return uM;case 35669:case 35673:return dM;case 5125:return fM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return yM}}var Ef=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=tM(n.type)}},Af=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=bM(n.type)}},Tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(e,n[l.id],i)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function Eg(t,e){t.seq.push(e),t.map[e.id]=e}function SM(t,e,n){let i=t.name,r=i.length;for(Sf.lastIndex=0;;){let s=Sf.exec(i),a=Sf.lastIndex,l=s[1],o=s[2]==="]",c=s[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===r){Eg(n,c===void 0?new Ef(l,t,e):new Af(l,t,e));break}else{let u=n.map[l];u===void 0&&(u=new Tf(l),Eg(n,u)),n=u}}}var Fa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(n,a),o=e.getUniformLocation(n,l.name);SM(l,o,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let l=n[s],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function Ag(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var MM=37297,wM=0;function EM(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}var Tg=new Ye;function AM(t){ot._getMatrix(Tg,ot.workingColorSpace,t);let e=`mat3( ${Tg.elements.map(n=>n.toFixed(4))} )`;switch(ot.getTransfer(t)){case Po:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Rg(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+EM(t.getShaderSource(e),l)}else return s}function TM(t,e){let n=AM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RM={[Xd]:"Linear",[qd]:"Reinhard",[$d]:"Cineon",[Yd]:"ACESFilmic",[Kd]:"AgX",[Zd]:"Neutral",[jd]:"Custom"};function CM(t,e){let n=RM[e];return n===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ih=new z;function PM(){ot.getLuminanceCoefficients(Ih);let t=Ih.x.toFixed(4),e=Ih.y.toFixed(4),n=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function LM(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function DM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:l}}return n}function rl(t){return t!==""}function Cg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var NM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(t){return t.replace(NM,UM)}function UM(t,e){let n=it[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rf(n)}var FM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(t){return t.replace(FM,OM)}function OM(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var kM={[qo]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function BM(t){return kM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zM={[Jr]:"ENVMAP_MODE_REFRACTION"};function GM(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":zM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VM={[Wd]:"ENVMAP_BLENDING_MULTIPLY",[Z0]:"ENVMAP_BLENDING_MIX",[J0]:"ENVMAP_BLENDING_ADD"};function HM(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":VM[t.combine]||"ENVMAP_BLENDING_NONE"}function WM(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,l=n.fragmentShader,o=BM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=GM(n),u=HM(n),d=IM(n),f=LM(s),p=r.createProgram(),_,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(rl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(rl).join(`
`),m.length>0&&(m+=`
`)):(_=[Lg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),m=[Lg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+o:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Yi?"#define TONE_MAPPING":"",n.toneMapping!==Yi?it.tonemapping_pars_fragment:"",n.toneMapping!==Yi?CM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,TM("linearToOutputTexel",n.outputColorSpace),PM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rl).join(`
`)),a=Rf(a),a=Cg(a,n),a=Pg(a,n),l=Rf(l),l=Cg(l,n),l=Pg(l,n),a=Ig(a),l=Ig(l),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+_+a,A=g+m+l,w=Ag(r,r.VERTEX_SHADER,b),R=Ag(r,r.FRAGMENT_SHADER,A);r.attachShader(p,w),r.attachShader(p,R),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(E){if(t.debug.checkShaderErrors){let L=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(w)||"",P=r.getShaderInfoLog(R)||"",C=L.trim(),F=O.trim(),B=P.trim(),k=!0,q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,w,R);else{let G=Rg(r,w,"vertex"),X=Rg(r,R,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+G+`
`+X)}else C!==""?Ve("WebGLProgram: Program Info Log:",C):(F===""||B==="")&&(q=!1);q&&(E.diagnostics={runnable:k,programLog:C,vertexShader:{log:F,prefix:_},fragmentShader:{log:B,prefix:m}})}r.deleteShader(w),r.deleteShader(R),x=new Fa(r,p),S=DM(r,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,MM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var XM=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Pf(e),n.set(e,i)),i}},Pf=class{constructor(e){this.id=XM++,this.code=e,this.usedTimes=0}};function qM(t){return t===Qr||t===el||t===tl}function $M(t,e,n,i,r,s){let a=new No,l=new Cf,o=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,S,D,E,L,O){let P=E.fog,C=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||F,B),q=d[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,re=X!==void 0?X.length:0,ce=0;C.morphAttributes.position!==void 0&&(ce=1),C.morphAttributes.normal!==void 0&&(ce=2),C.morphAttributes.color!==void 0&&(ce=3);let Be,Y,Q,ge;if(q){let ye=Zi[q];Be=ye.vertexShader,Y=ye.fragmentShader}else{Be=x.vertexShader,Y=x.fragmentShader;let ye=l.getVertexShaderStage(x),nt=l.getFragmentShaderStage(x);l.update(x,ye,nt),Q=ye.id,ge=nt.id}let Pe=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),je=L.isInstancedMesh===!0,oe=L.isBatchedMesh===!0,se=!!x.map,Le=!!x.matcap,ze=!!k,we=ze&&k.isPMREMTexture===!0,ct=!!x.aoMap,ht=!!x.lightMap,ut=!!x.bumpMap&&x.wireframe===!1,Qe=!!x.normalMap,Mt=!!x.displacementMap,bt=!!x.emissiveMap,Tt=!!x.metalnessMap,Bt=!!x.roughnessMap,Ut=x.anisotropy>0,U=x.clearcoat>0,Tn=x.diffuseRoughness>0,Et=x.dispersion>0,Ft=x.retroreflectivity>0,de=x.iridescence>0,rn=x.sheen>0,He=x.transmission>0,Ke=Ut&&!!x.anisotropyMap,T=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,V=U&&!!x.clearcoatRoughnessMap,ee=Tn&&!!x.diffuseRoughnessMap,J=de&&!!x.iridescenceMap,he=de&&!!x.iridescenceThicknessMap,fe=rn&&!!x.sheenColorMap,K=rn&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ue=!!x.specularColorMap,Ee=!!x.specularIntensityMap,I=He&&!!x.transmissionMap,j=He&&!!x.thicknessMap,te=!!x.gradientMap,ae=!!x.alphaMap,xe=x.alphaTest>0,ve=!!x.alphaHash,We=!!x.extensions,ne=Yi;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=t.toneMapping);let et=we?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,De={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:Y,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:oe,batchingColor:oe&&L._colorsTexture!==null,instancing:je,instancingColor:je&&L.instanceColor!==null,instancingMorph:je&&L.morphTexture!==null,outputColorSpace:Pe===null?t.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:Le,envMap:ze,envMapMode:ze&&k.mapping,envMapPMREM:we,envMapMaxLod:we?et.length-1:null,envMapSize:we?et[0].width:null,aoMap:ct,lightMap:ht,bumpMap:ut,normalMap:Qe,displacementMap:Mt,emissiveMap:bt,normalMapObjectSpace:Qe&&x.normalMapType===tg,normalMapTangentSpace:Qe&&x.normalMapType===of,packedNormalMap:Qe&&x.normalMapType===of&&qM(x.normalMap.format),metalnessMap:Tt,roughnessMap:Bt,anisotropy:Ut,anisotropyMap:Ke,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Tn,diffuseRoughnessMap:ee,dispersion:Et,retroreflection:Ft,iridescence:de,iridescenceMap:J,iridescenceThicknessMap:he,sheen:rn,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ue,specularIntensityMap:Ee,transmission:He,transmissionMap:I,thicknessMap:j,gradientMap:te,opaque:x.transparent===!1&&x.blending===Na&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:xe,alphaHash:ve,combine:x.combine,mapUv:se&&f(x.map.channel),aoMapUv:ct&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:ut&&f(x.bumpMap.channel),normalMapUv:Qe&&f(x.normalMap.channel),displacementMapUv:Mt&&f(x.displacementMap.channel),emissiveMapUv:bt&&f(x.emissiveMap.channel),metalnessMapUv:Tt&&f(x.metalnessMap.channel),roughnessMapUv:Bt&&f(x.roughnessMap.channel),anisotropyMapUv:Ke&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ue&&f(x.specularColorMap.channel),specularIntensityMapUv:Ee&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Qe||Ut),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(se||ae),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Qe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:bt&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=o.has(1),De.vertexUv2s=o.has(2),De.vertexUv3s=o.has(3),o.clear(),De}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=d[x.type],D;if(S){let E=Zi[S];D=fg.clone(E.uniforms)}else D=x.uniforms;return D}function A(x,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new WM(t,S,x,r),c.push(D),h.set(S,D)),D}function w(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:M}}function YM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let l=t.get(a);return l===void 0&&(l={},t.set(a,l)),l}function i(a){t.delete(a)}function r(a,l,o){t.get(a)[l]=o}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function jM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Dg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ng(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,_,m,g){let b=t[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},t[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function o(d,f,p,_,m,g,b){b.reversedDepth===!0&&(m=-m);let A=l(d,f,p,_,m,g);p.transmission>0?i.push(A):p.transparent===!0?r.push(A):n.push(A)}function c(d,f,p,_,m,g){let b=l(d,f,p,_,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?r.unshift(b):n.unshift(b)}function h(d,f){n.length>1&&n.sort(d||jM),i.length>1&&i.sort(f||Dg),r.length>1&&r.sort(f||Dg)}function u(){for(let d=e,f=t.length;d<f;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:h}}function KM(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Ng,t.set(i,[a])):r>=s.length?(a=new Ng,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function ZM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new ft};break;case"SpotLight":n={position:new z,direction:new z,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new ft,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":n={color:new ft,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function JM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var QM=0;function ew(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function tw(t){let e=new ZM,n=JM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,s=new Pt,a=new Pt;function l(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,g=0,b=0,A=0,w=0,R=0,M=0,x=0,S=0,D=0;c.sort(ew);for(let L=0,O=c.length;L<O;L++){let P=c[L],C=P.color,F=P.intensity,B=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Qr?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=C.r*F,u+=C.g*F,d+=C.b*F;else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,X=n.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=k;let re=G.getViewportCount();for(let ce=0;ce<re;ce++)i.sunShadowMatrix[_+ce]=G.getMatrix(ce),i.sunShadowCascade[_+ce]=G._cascadeData[ce];_+=re,p++}i.sun[f]=q,f++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,X=n.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=q,m++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(C).multiplyScalar(F),q.distance=B,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[b]=q;let G=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[b]=G.matrix,P.castShadow){let X=n.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[b]=X,i.spotShadowMap[b]=k,x++}b++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(C).multiplyScalar(F),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=q,A++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let G=P.shadow,X=n.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=q,g++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(F),q.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[w]=q,w++}}A>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==b||E.rectAreaLength!==A||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=A,i.point.length=g,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=b,E.rectAreaLength=A,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=S,i.version=QM++)}function o(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let w=c[b];if(w.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),d++}else if(w.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:i}}function Ug(t){let e=new tw(t),n=[],i=[],r=[];function s(u){h.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function l(u){i.push(u)}function o(){e.setup(n),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function nw(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),l;return a===void 0?(l=new Ug(t),e.set(r,[l])):s>=a.length?(l=new Ug(t),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`,sw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],aw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Fg=new Pt,il=new z,Mf=new z;function ow(t,e,n){let i=new Ms,r=new $e,s=new $e,a=new It,l=new Dc,o=new Nc,c={},h=n.maxTextureSize,u={[$i]:Dn,[Dn]:$i,[wn]:wn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:iw,fragmentShader:rw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ei;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fn(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===L0&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let D=t.getRenderTarget(),E=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),O=t.state;O.setBlending(ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=M.length;C<F;C++){let B=M[C],k=B.shadow;if(k===void 0){Ve("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let q=k.getFrameExtents();r.multiply(q),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,k.mapSize.y=s.y));let G=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Da){if(B.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Qn(r.x,r.y,{format:Qr,type:Ti,minFilter:gn,magFilter:gn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new xr(r.x,r.y,hi),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt}else B.isPointLight?(k.map=new sl(r.x),k.map.depthTexture=new zo(r.x,Ai)):(k.map=new Qn(r.x,r.y),k.map.depthTexture=new xr(r.x,r.y,Ai)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Xi,this.type===qo?(k.map.depthTexture.compareFunction=G?cf:lf,k.map.depthTexture.minFilter=gn,k.map.depthTexture.magFilter=gn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,S);let re=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ce=0;ce<X;ce++){let Be=k.getCamera(ce);if(B.isPointLight){let Y=k.camera,Q=k.matrix,ge=B.distance||Y.far;ge!==Y.far&&(Y.far=ge,Y.updateProjectionMatrix()),il.setFromMatrixPosition(B.matrixWorld),Y.position.copy(il),Mf.copy(Y.position),Mf.add(sw[ce]),Y.up.copy(aw[ce]),Y.lookAt(Mf),Y.updateMatrixWorld(),Q.makeTranslation(-il.x,-il.y,-il.z),Fg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Fg,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,ce),t.clear();else{ce===0&&(t.setRenderTarget(k.map),t.clear());let Y=k.getViewport(ce);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),O.viewport(a)}i=k.getFrustum(ce),w(x,S,Be,B,re,this.type)}k.isPointLightShadow!==!0&&this.type===Da&&b(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(D,E,L)};function b(M,x){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Qn(r.x,r.y,{format:Qr,type:Ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(x,null,S,f,_,null)}function A(M,x,S,D){let E=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?o:l,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=E.uuid,P=x.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let F=C[P];F===void 0&&(F=E.clone(),C[P]=F,x.addEventListener("dispose",R)),E=F}if(E.visible=x.visible,E.wireframe=x.wireframe,D===Da?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=t.properties.get(E);O.light=S}return E}function w(M,x,S,D,E,L){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Da)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),F=M.material;if(Array.isArray(F)){let B=C.groups;for(let k=0,q=B.length;k<q;k++){let G=B[k],X=F[G.materialIndex];if(X&&X.visible){let re=A(M,X,D,L);M.onBeforeShadow(t,M,x,S,C,re,G),t.renderBufferDirect(S,null,C,re,M,G),M.onAfterShadow(t,M,x,S,C,re,G)}}}else if(F.visible){let B=A(M,F,D,L);M.onBeforeShadow(t,M,x,S,C,B,null),t.renderBufferDirect(S,null,C,B,M,null),M.onAfterShadow(t,M,x,S,C,B,null)}}let P=M.children;for(let C=0,F=P.length;C<F;C++)w(P[C],x,S,D,E,L)}function R(M){M.target.removeEventListener("dispose",R);for(let S in c){let D=c[S],E=M.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function lw(t,e){function n(){let I=!1,j=new It,te=null,ae=new It(0,0,0,0);return{setMask:function(xe){te!==xe&&!I&&(t.colorMask(xe,xe,xe,xe),te=xe)},setLocked:function(xe){I=xe},setClear:function(xe,ve,We,ne,et){et===!0&&(xe*=ne,ve*=ne,We*=ne),j.set(xe,ve,We,ne),ae.equals(j)===!1&&(t.clearColor(xe,ve,We,ne),ae.copy(j))},reset:function(){I=!1,te=null,ae.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,te=null,ae=null,xe=null;return{setReversed:function(ve){if(j!==ve){let We=e.get("EXT_clip_control");ve?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),j=ve;let ne=xe;xe=null,this.setClear(ne)}},getReversed:function(){return j},setTest:function(ve){ve?_e(t.DEPTH_TEST):je(t.DEPTH_TEST)},setMask:function(ve){te!==ve&&!I&&(t.depthMask(ve),te=ve)},setFunc:function(ve){if(j&&(ve=ug[ve]),ae!==ve){switch(ve){case gc:t.depthFunc(t.NEVER);break;case xc:t.depthFunc(t.ALWAYS);break;case _c:t.depthFunc(t.LESS);break;case _a:t.depthFunc(t.LEQUAL);break;case vc:t.depthFunc(t.EQUAL);break;case yc:t.depthFunc(t.GEQUAL);break;case bc:t.depthFunc(t.GREATER);break;case Sc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ae=ve}},setLocked:function(ve){I=ve},setClear:function(ve){xe!==ve&&(xe=ve,j&&(ve=1-ve),t.clearDepth(ve))},reset:function(){I=!1,te=null,ae=null,xe=null,j=!1}}}function r(){let I=!1,j=null,te=null,ae=null,xe=null,ve=null,We=null,ne=null,et=null;return{setTest:function(De){I||(De?_e(t.STENCIL_TEST):je(t.STENCIL_TEST))},setMask:function(De){j!==De&&!I&&(t.stencilMask(De),j=De)},setFunc:function(De,ye,nt){(te!==De||ae!==ye||xe!==nt)&&(t.stencilFunc(De,ye,nt),te=De,ae=ye,xe=nt)},setOp:function(De,ye,nt){(ve!==De||We!==ye||ne!==nt)&&(t.stencilOp(De,ye,nt),ve=De,We=ye,ne=nt)},setLocked:function(De){I=De},setClear:function(De){et!==De&&(t.clearStencil(De),et=De)},reset:function(){I=!1,j=null,te=null,ae=null,xe=null,ve=null,We=null,ne=null,et=null}}}let s=new n,a=new i,l=new r,o={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,b=null,A=null,w=null,R=null,M=null,x=null,S=new ft(0,0,0),D=0,E=!1,L=null,O=null,P=null,C=null,F=null,B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=q>=2);let X=null,re={},ce=t.getParameter(t.SCISSOR_BOX),Be=t.getParameter(t.VIEWPORT),Y=new It().fromArray(ce),Q=new It().fromArray(Be);function ge(I,j,te,ae){let xe=new Uint8Array(4),ve=t.createTexture();t.bindTexture(I,ve),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let We=0;We<te;We++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(j,0,t.RGBA,1,1,ae,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(j+We,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return ve}let Pe={};Pe[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),Pe[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Pe[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),_e(t.DEPTH_TEST),a.setFunc(_a),Qe(!1),Mt(kd),_e(t.CULL_FACE),ht(ws);function _e(I){h[I]!==!0&&(t.enable(I),h[I]=!0)}function je(I){h[I]!==!1&&(t.disable(I),h[I]=!1)}function oe(I,j){return I===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===j&&d[t.READ_FRAMEBUFFER]===j?!1:(t.bindFramebuffer(t.FRAMEBUFFER,j),d[t.DRAW_FRAMEBUFFER]=j,d[t.READ_FRAMEBUFFER]=j,!0):d[I]===j?!1:(t.bindFramebuffer(I,j),d[I]=j,!0)}function se(I){return I===t.FRAMEBUFFER&&(I=t.DRAW_FRAMEBUFFER),d[I]||null}function Le(I,j){let te=p,ae=!1;if(I){te=f.get(j),te===void 0&&(te=[],f.set(j,te));let xe=I.textures;if(te.length!==xe.length||te[0]!==t.COLOR_ATTACHMENT0){for(let ve=0,We=xe.length;ve<We;ve++)te[ve]=t.COLOR_ATTACHMENT0+ve;te.length=xe.length,ae=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,ae=!0);ae&&t.drawBuffers(te)}function ze(I){return _!==I?(t.useProgram(I),_=I,!0):!1}let we={[Es]:t.FUNC_ADD,[N0]:t.FUNC_SUBTRACT,[U0]:t.FUNC_REVERSE_SUBTRACT};we[F0]=t.MIN,we[O0]=t.MAX;let ct={[k0]:t.ZERO,[B0]:t.ONE,[z0]:t.SRC_COLOR,[Vd]:t.SRC_ALPHA,[q0]:t.SRC_ALPHA_SATURATE,[W0]:t.DST_COLOR,[V0]:t.DST_ALPHA,[G0]:t.ONE_MINUS_SRC_COLOR,[Hd]:t.ONE_MINUS_SRC_ALPHA,[X0]:t.ONE_MINUS_DST_COLOR,[H0]:t.ONE_MINUS_DST_ALPHA,[$0]:t.CONSTANT_COLOR,[Y0]:t.ONE_MINUS_CONSTANT_COLOR,[j0]:t.CONSTANT_ALPHA,[K0]:t.ONE_MINUS_CONSTANT_ALPHA};function ht(I,j,te,ae,xe,ve,We,ne,et,De){if(I===ws){m===!0&&(je(t.BLEND),m=!1);return}if(m===!1&&(_e(t.BLEND),m=!0),I!==D0){if(I!==g||De!==E){if((b!==Es||R!==Es)&&(t.blendEquation(t.FUNC_ADD),b=Es,R=Es),De)switch(I){case Na:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bd:t.blendFunc(t.ONE,t.ONE);break;case zd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Gd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case Na:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bd:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case zd:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}A=null,w=null,M=null,x=null,S.set(0,0,0),D=0,g=I,E=De}return}xe=xe||j,ve=ve||te,We=We||ae,(j!==b||xe!==R)&&(t.blendEquationSeparate(we[j],we[xe]),b=j,R=xe),(te!==A||ae!==w||ve!==M||We!==x)&&(t.blendFuncSeparate(ct[te],ct[ae],ct[ve],ct[We]),A=te,w=ae,M=ve,x=We),(ne.equals(S)===!1||et!==D)&&(t.blendColor(ne.r,ne.g,ne.b,et),S.copy(ne),D=et),g=I,E=!1}function ut(I,j){I.side===wn?je(t.CULL_FACE):_e(t.CULL_FACE);let te=I.side===Dn;j&&(te=!te),Qe(te),I.blending===Na&&I.transparent===!1?ht(ws):ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ae=I.stencilWrite;l.setTest(ae),ae&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Tt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(t.SAMPLE_ALPHA_TO_COVERAGE):je(t.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(I){L!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),L=I)}function Mt(I){I!==P0?(_e(t.CULL_FACE),I!==O&&(I===kd?t.cullFace(t.BACK):I===I0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):je(t.CULL_FACE),O=I}function bt(I){I!==P&&(k&&t.lineWidth(I),P=I)}function Tt(I,j,te){I?(_e(t.POLYGON_OFFSET_FILL),(C!==j||F!==te)&&(C=j,F=te,a.getReversed()&&(j=-j,te=-te),t.polygonOffset(j,te))):je(t.POLYGON_OFFSET_FILL)}function Bt(I){I?_e(t.SCISSOR_TEST):je(t.SCISSOR_TEST)}function Ut(I){I===void 0&&(I=t.TEXTURE0+B-1),X!==I&&(t.activeTexture(I),X=I)}function U(I,j,te){te===void 0&&(X===null?te=t.TEXTURE0+B-1:te=X);let ae=re[te];ae===void 0&&(ae={type:void 0,texture:void 0},re[te]=ae),(ae.type!==I||ae.texture!==j)&&(X!==te&&(t.activeTexture(te),X=te),t.bindTexture(I,j||Pe[I]),ae.type=I,ae.texture=j)}function Tn(){let I=re[X];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Et(){try{t.compressedTexImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ft(){try{t.compressedTexImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function de(){try{t.texSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function rn(){try{t.texSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function He(){try{t.compressedTexSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ke(){try{t.compressedTexSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function T(){try{t.texStorage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function v(){try{t.texStorage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function V(){try{t.texImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function ee(){try{t.texImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function J(I){return u[I]!==void 0?u[I]:t.getParameter(I)}function he(I,j){u[I]!==j&&(t.pixelStorei(I,j),u[I]=j)}function fe(I){Y.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function K(I){Q.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),Q.copy(I))}function Z(I,j){let te=c.get(j);te===void 0&&(te=new WeakMap,c.set(j,te));let ae=te.get(I);ae===void 0&&(ae=t.getUniformBlockIndex(j,I.name),t.uniformBlockBinding(j,ae,ae),te.set(I,ae))}function ue(I,j,te){let xe=c.get(j).get(I);o[xe]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,xe,te),o[xe]=te)}function Ee(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,re={},d={},o={},f=new WeakMap,p=[],_=null,m=!1,g=null,b=null,A=null,w=null,R=null,M=null,x=null,S=new ft(0,0,0),D=0,E=!1,L=null,O=null,P=null,C=null,F=null,Y.set(0,0,t.canvas.width,t.canvas.height),Q.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:_e,disable:je,bindFramebuffer:oe,getBoundFramebuffer:se,drawBuffers:Le,useProgram:ze,setBlending:ht,setMaterial:ut,setFlipSided:Qe,setCullFace:Mt,setLineWidth:bt,setPolygonOffset:Tt,setScissorTest:Bt,activeTexture:Ut,bindTexture:U,unbindTexture:Tn,compressedTexImage2D:Et,compressedTexImage3D:Ft,texImage2D:V,texImage3D:ee,pixelStorei:he,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:ue,texStorage2D:T,texStorage3D:v,texSubImage2D:de,texSubImage3D:rn,compressedTexSubImage2D:He,compressedTexSubImage3D:Ke,scissor:fe,viewport:K,reset:Ee}}function cw(t,e,n,i,r,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return m?new OffscreenCanvas(T,v):va("canvas")}function b(T,v,V){let ee=1,J=Ke(T);if((J.width>V||J.height>V)&&(ee=V/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(ee*J.width),fe=Math.floor(ee*J.height);d===void 0&&(d=g(he,fe));let K=v?g(he,fe):d;return K.width=he,K.height=fe,K.getContext("2d").drawImage(T,0,0,he,fe),Ve("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+he+"x"+fe+")."),K}else return"data"in T&&Ve("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function A(T){return T.type===hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){t.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(T,v,V,ee,J,he=!1){if(T!==null){if(t[T]!==void 0)return t[T];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;ee&&(fe=e.get("EXT_texture_norm16"),fe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===t.RED&&(V===t.FLOAT&&(K=t.R32F),V===t.HALF_FLOAT&&(K=t.R16F),V===t.UNSIGNED_BYTE&&(K=t.R8),V===t.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),V===t.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),v===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(K=t.R8UI),V===t.UNSIGNED_SHORT&&(K=t.R16UI),V===t.UNSIGNED_INT&&(K=t.R32UI),V===t.BYTE&&(K=t.R8I),V===t.SHORT&&(K=t.R16I),V===t.INT&&(K=t.R32I)),v===t.RG&&(V===t.FLOAT&&(K=t.RG32F),V===t.HALF_FLOAT&&(K=t.RG16F),V===t.UNSIGNED_BYTE&&(K=t.RG8),V===t.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),V===t.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(K=t.RG8UI),V===t.UNSIGNED_SHORT&&(K=t.RG16UI),V===t.UNSIGNED_INT&&(K=t.RG32UI),V===t.BYTE&&(K=t.RG8I),V===t.SHORT&&(K=t.RG16I),V===t.INT&&(K=t.RG32I)),v===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(K=t.RGB8UI),V===t.UNSIGNED_SHORT&&(K=t.RGB16UI),V===t.UNSIGNED_INT&&(K=t.RGB32UI),V===t.BYTE&&(K=t.RGB8I),V===t.SHORT&&(K=t.RGB16I),V===t.INT&&(K=t.RGB32I)),v===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),V===t.UNSIGNED_INT&&(K=t.RGBA32UI),V===t.BYTE&&(K=t.RGBA8I),V===t.SHORT&&(K=t.RGBA16I),V===t.INT&&(K=t.RGBA32I)),v===t.RGB&&(V===t.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),V===t.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),V===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),V===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),v===t.RGBA){let Z=he?Po:ot.getTransfer(J);V===t.FLOAT&&(K=t.RGBA32F),V===t.HALF_FLOAT&&(K=t.RGBA16F),V===t.UNSIGNED_BYTE&&(K=Z===yt?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),V===t.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),V===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(T,v){let V;return T?v===null||v===Ai||v===Ts?V=t.DEPTH24_STENCIL8:v===hi?V=t.DEPTH32F_STENCIL8:v===Ua&&(V=t.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===Ts?V=t.DEPTH_COMPONENT24:v===hi?V=t.DEPTH_COMPONENT32F:v===Ua&&(V=t.DEPTH_COMPONENT16),V}function S(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==zt&&T.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function D(T){let v=new WeakRef(T);i.get(T).__ref=v,p.add(v),_.register(T,v,v)}function E(T){let v=i.get(T).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function L(T){P(T.target)}function O(T){C(T.target)}function P(T){T.removeEventListener("dispose",L),E(T),B(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function C(T){T.removeEventListener("dispose",O),E(T),q(T)}function F(){for(let T of p){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):P(v))}p.clear(),u.clear()}function B(T){let v=i.get(T);if(v.__webglInit===void 0)return;let V=T.source,ee=f.get(V);if(ee){let J=ee[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(T),Object.keys(ee).length===0&&f.delete(V)}i.remove(T)}function k(T){let v=i.get(T);t.deleteTexture(v.__webglTexture);let V=T.source,ee=f.get(V);delete ee[v.__cacheKey],a.memory.textures--}function q(T){let v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&P(V),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let he=0;he<v.__webglFramebuffer[J].length;he++)t.deleteFramebuffer(v.__webglFramebuffer[J][he]);else t.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)t.deleteFramebuffer(v.__webglFramebuffer[J]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ee=T.textures;for(let J=0,he=ee.length;J<he;J++){let fe=i.get(ee[J]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ee[J])}i.remove(T)}let G=0;function X(){G=0}function re(){return G}function ce(T){G=T}function Be(){let T=G;return T>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,T}function Y(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Q(T,v){let V=i.get(T);if(T.isVideoTexture&&rn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ee=T.image;if(ee===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,T,v);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+v)}function ge(T,v){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){ht(V,T,v);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+v)}function Pe(T,v){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){ht(V,T,v);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+v)}function _e(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){ut(V,T,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+v)}let je={[Mc]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[wc]:t.MIRRORED_REPEAT},oe={[zt]:t.NEAREST,[qc]:t.NEAREST_MIPMAP_NEAREST,[Qd]:t.NEAREST_MIPMAP_LINEAR,[gn]:t.LINEAR,[Q0]:t.LINEAR_MIPMAP_NEAREST,[As]:t.LINEAR_MIPMAP_LINEAR},se={[ig]:t.NEVER,[hf]:t.ALWAYS,[rg]:t.LESS,[lf]:t.LEQUAL,[sg]:t.EQUAL,[cf]:t.GEQUAL,[ag]:t.GREATER,[og]:t.NOTEQUAL};function Le(T,v){let V=v.magFilter,ee=v.minFilter;if(v.type===hi&&v.format!==Xi&&v.format!==ji&&e.has("OES_texture_float_linear")===!1&&((V!==zt||ee!==zt&&ee!==qc)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=zt,ee=ee!==zt&&ee!==gn&&v.mipmaps.length>0?qc:zt),t.texParameteri(T,t.TEXTURE_WRAP_S,je[v.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,je[v.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,je[v.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,oe[V]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,oe[ee]),v.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===zt||v.minFilter!==Qd&&v.minFilter!==As||v.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ze(T,v){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L),D(v));let ee=v.source,J=f.get(ee);J===void 0&&(J={},f.set(ee,J));let he=Y(v);if(he!==T.__cacheKey){J[he]===void 0&&(J[he]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0),J[he].usedTimes++;let fe=J[T.__cacheKey];fe!==void 0&&(J[T.__cacheKey].usedTimes--,fe.usedTimes===0&&k(v)),T.__cacheKey=he,T.__webglTexture=J[he].texture}return V}function we(T,v,V){return Math.floor(Math.floor(T/V)/v)}function ct(T,v,V,ee){let he=T.updateRanges;if(he.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,V,ee,v.data);else{he.sort((Ee,I)=>Ee.start-I.start);let fe=0;for(let Ee=1;Ee<he.length;Ee++){let I=he[fe],j=he[Ee],te=I.start+I.count,ae=we(j.start,v.width,4),xe=we(I.start,v.width,4);j.start<=te+1&&ae===xe&&we(j.start+j.count-1,v.width,4)===ae?I.count=Math.max(I.count,j.start+j.count-I.start):(++fe,he[fe]=j)}he.length=fe+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Ee=0,I=he.length;Ee<I;Ee++){let j=he[Ee],te=Math.floor(j.start/4),ae=Math.ceil(j.count/4),xe=te%v.width,ve=Math.floor(te/v.width),We=ae,ne=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve),n.texSubImage2D(t.TEXTURE_2D,0,xe,ve,We,ne,V,ee,v.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function ht(T,v,V){let ee=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=t.TEXTURE_3D);let J=ze(T,v),he=v.source;n.bindTexture(ee,T.__webglTexture,t.TEXTURE0+V);let fe=i.get(he);if(he.version!==fe.__version||J===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ne=ot.getPrimaries(ot.workingColorSpace),et=v.colorSpace===yr?null:ot.getPrimaries(v.colorSpace),De=v.colorSpace===yr||ne===et?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=b(v.image,!1,r.maxTextureSize);Z=He(v,Z);let ue=s.convert(v.format,v.colorSpace),Ee=s.convert(v.type),I=M(v.internalFormat,ue,Ee,v.normalized,v.colorSpace,v.isVideoTexture);Le(ee,v);let j,te=v.mipmaps,ae=v.isVideoTexture!==!0,xe=fe.__version===void 0||J===!0,ve=he.dataReady,We=S(v,Z);if(v.isDepthTexture)I=x(v.format===ji,v.type),xe&&(ae?n.texStorage2D(t.TEXTURE_2D,1,I,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,I,Z.width,Z.height,0,ue,Ee,null));else if(v.isDataTexture)if(te.length>0){ae&&xe&&n.texStorage2D(t.TEXTURE_2D,We,I,te[0].width,te[0].height);for(let ne=0,et=te.length;ne<et;ne++)j=te[ne],ae?ve&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,j.width,j.height,ue,Ee,j.data):n.texImage2D(t.TEXTURE_2D,ne,I,j.width,j.height,0,ue,Ee,j.data);v.generateMipmaps=!1}else ae?(xe&&n.texStorage2D(t.TEXTURE_2D,We,I,Z.width,Z.height),ve&&ct(v,Z,ue,Ee)):n.texImage2D(t.TEXTURE_2D,0,I,Z.width,Z.height,0,ue,Ee,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,I,te[0].width,te[0].height,Z.depth);for(let ne=0,et=te.length;ne<et;ne++)if(j=te[ne],v.format!==Ri)if(ue!==null)if(ae){if(ve)if(v.layerUpdates.size>0){let De=bf(j.width,j.height,v.format,v.type);for(let ye of v.layerUpdates){let nt=j.data.subarray(ye*De/j.data.BYTES_PER_ELEMENT,(ye+1)*De/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,ye,j.width,j.height,1,ue,nt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,Z.depth,ue,j.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ne,I,j.width,j.height,Z.depth,0,j.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ve&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,j.width,j.height,Z.depth,ue,Ee,j.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ne,I,j.width,j.height,Z.depth,0,ue,Ee,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&xe&&n.texStorage2D(t.TEXTURE_2D,We,I,te[0].width,te[0].height);for(let ne=0,et=te.length;ne<et;ne++)j=te[ne],v.format!==Ri?ue!==null?ae?ve&&n.compressedTexSubImage2D(t.TEXTURE_2D,ne,0,0,j.width,j.height,ue,j.data):n.compressedTexImage2D(t.TEXTURE_2D,ne,I,j.width,j.height,0,j.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ve&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,j.width,j.height,ue,Ee,j.data):n.texImage2D(t.TEXTURE_2D,ne,I,j.width,j.height,0,ue,Ee,j.data)}else if(v.isDataArrayTexture)if(ae){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,I,Z.width,Z.height,Z.depth),ve)if(v.layerUpdates.size>0){let ne=bf(Z.width,Z.height,v.format,v.type);for(let et of v.layerUpdates){let De=Z.data.subarray(et*ne/Z.data.BYTES_PER_ELEMENT,(et+1)*ne/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,et,Z.width,Z.height,1,ue,Ee,De)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ee,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,ue,Ee,Z.data);else if(v.isData3DTexture)ae?(xe&&n.texStorage3D(t.TEXTURE_3D,We,I,Z.width,Z.height,Z.depth),ve&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ee,Z.data)):n.texImage3D(t.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,ue,Ee,Z.data);else if(v.isFramebufferTexture){if(xe)if(ae)n.texStorage2D(t.TEXTURE_2D,We,I,Z.width,Z.height);else{let ne=Z.width,et=Z.height;for(let De=0;De<We;De++)n.texImage2D(t.TEXTURE_2D,De,I,ne,et,0,ue,Ee,null),ne>>=1,et>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ne=t.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ne){ne.appendChild(Z),u.add(v),ne.onpaint=nt=>{let Zt=nt.changedElements;for(let vi of u)Zt.includes(vi.image)&&(vi.needsUpdate=!0)},ne.requestPaint();return}let et;try{et=ne.getElementImageDefaultSize(Z)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ne.requestPaint();return}let De=Math.ceil(et.width),ye=Math.ceil(et.height);if(De===0||ye===0)return;(xe||T.__width!==De||T.__height!==ye)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,De,ye,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=De,T.__height=ye),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Z,{width:De,height:ye}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&xe){let ne=Ke(te[0]);n.texStorage2D(t.TEXTURE_2D,We,I,ne.width,ne.height)}for(let ne=0,et=te.length;ne<et;ne++)j=te[ne],ae?ve&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,ue,Ee,j):n.texImage2D(t.TEXTURE_2D,ne,I,ue,Ee,j);v.generateMipmaps=!1}else if(ae){if(xe){let ne=Ke(Z);n.texStorage2D(t.TEXTURE_2D,We,I,ne.width,ne.height)}ve&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,Ee,Z)}else n.texImage2D(t.TEXTURE_2D,0,I,ue,Ee,Z);A(v)&&v.mipmapsAutoUpdate===!0&&w(ee),fe.__version=he.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ut(T,v,V){if(v.image.length!==6)return;let ee=ze(T,v),J=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+V);let he=i.get(J);if(J.version!==he.__version||ee===!0){n.activeTexture(t.TEXTURE0+V);let fe=ot.getPrimaries(ot.workingColorSpace),K=v.colorSpace===yr?null:ot.getPrimaries(v.colorSpace),Z=v.colorSpace===yr||fe===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,Ee=v.image[0]&&v.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!ue&&!Ee?I[ye]=b(v.image[ye],!0,r.maxCubemapSize):I[ye]=Ee?v.image[ye].image:v.image[ye],I[ye]=He(v,I[ye]);let j=I[0],te=s.convert(v.format,v.colorSpace),ae=s.convert(v.type),xe=M(v.internalFormat,te,ae,v.normalized,v.colorSpace),ve=v.isVideoTexture!==!0,We=he.__version===void 0||ee===!0,ne=J.dataReady,et=S(v,j);Le(t.TEXTURE_CUBE_MAP,v);let De;if(v.isDepthTexture){if(xe=x(v.format===ji,v.type),We)if(ve)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let ye=0;ye<6;ye++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,j.width,j.height,0,te,ae,null)}else if(ue){ve&&We&&n.texStorage2D(t.TEXTURE_CUBE_MAP,et,xe,j.width,j.height);for(let ye=0;ye<6;ye++){De=I[ye].mipmaps;for(let nt=0;nt<De.length;nt++){let Zt=De[nt];v.format!==Ri?te!==null?ve?ne&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Zt.width,Zt.height,te,Zt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,xe,Zt.width,Zt.height,0,Zt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Zt.width,Zt.height,te,ae,Zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,xe,Zt.width,Zt.height,0,te,ae,Zt.data)}}}else{if(De=v.mipmaps,ve&&We){De.length>0&&et++;let ye=Ke(I[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,et,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){ve?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,te,ae,I[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,I[ye].width,I[ye].height,0,te,ae,I[ye].data);for(let nt=0;nt<De.length;nt++){let vi=De[nt].image[ye].image;ve?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,vi.width,vi.height,te,ae,vi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,xe,vi.width,vi.height,0,te,ae,vi.data)}}else{ve?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te,ae,I[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,te,ae,I[ye]);for(let nt=0;nt<De.length;nt++){let Zt=De[nt];ve?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,te,ae,Zt.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,xe,te,ae,Zt.image[ye])}}}A(v)&&v.mipmapsAutoUpdate===!0&&w(t.TEXTURE_CUBE_MAP),he.__version=J.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Qe(T,v,V,ee,J,he){let fe=s.convert(V.format,V.colorSpace),K=s.convert(V.type),Z=M(V.internalFormat,fe,K,V.normalized,V.colorSpace),ue=i.get(v),Ee=i.get(V);if(Ee.__renderTarget=v,!ue.__hasExternalTextures){let I=Math.max(1,v.width>>he),j=Math.max(1,v.height>>he);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?n.texImage3D(J,he,Z,I,j,v.depth,0,fe,K,null):n.texImage2D(J,he,Z,I,j,0,fe,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,T),de(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,J,Ee.__webglTexture,0,Ft(v)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,J,Ee.__webglTexture,he),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Mt(T,v,V){if(t.bindRenderbuffer(t.RENDERBUFFER,T),v.depthBuffer){let ee=v.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,he=x(v.stencilBuffer,J),fe=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;de(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ft(v),he,v.width,v.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ft(v),he,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,he,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,T)}else{let ee=v.textures;for(let J=0;J<ee.length;J++){let he=ee[J],fe=s.convert(he.format,he.colorSpace),K=s.convert(he.type),Z=M(he.internalFormat,fe,K,he.normalized,he.colorSpace);de(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ft(v),Z,v.width,v.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ft(v),Z,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,Z,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function bt(T,v,V){let ee=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(v.depthTexture);J.__renderTarget=v;let he=ee?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),ee?_e(v.depthTexture,0):Q(v.depthTexture,0);let fe=J.__webglTexture,K=Ft(v),Z=ee?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,ue=v.depthTexture.format===ji?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xi)de(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,fe,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,fe,0);else if(v.depthTexture.format===ji)de(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,fe,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(T){let v=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ee=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=ee}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ee=0;ee<6;ee++)bt(v.__webglFramebuffer[ee],T,ee);else T.texture.mipmaps.length>0?bt(v.__webglFramebuffer[0],T,0):bt(v.__webglFramebuffer,T,0);else if(V){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=t.createRenderbuffer(),Mt(v.__webglDepthbuffer[ee],T,!1);else{let J=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Mt(v.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,he)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Bt(T,v,V){let ee=i.get(T);v!==void 0&&Qe(ee.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&Tt(T)}function Ut(T){let v=T.texture,V=i.get(T),ee=i.get(v);T.addEventListener("dispose",O),D(T);let J=T.textures,he=T.isWebGLCubeRenderTarget===!0,fe=J.length>1;if(fe||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=v.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Z=0;Z<v.mipmaps.length;Z++)V.__webglFramebuffer[K][Z]=t.createFramebuffer()}else V.__webglFramebuffer[K]=t.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)V.__webglFramebuffer[K]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(fe)for(let K=0,Z=J.length;K<Z;K++){let ue=i.get(J[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),a.memory.textures++)}if(T.samples>0&&de(T)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let Z=J[K];V.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let ue=s.convert(Z.format,Z.colorSpace),Ee=s.convert(Z.type),I=M(Z.internalFormat,ue,Ee,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),j=Ft(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,j,I,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,V.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),Mt(V.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),Le(t.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Qe(V.__webglFramebuffer[K][Z],T,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Qe(V.__webglFramebuffer[K],T,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(v)?w(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(fe){for(let K=0,Z=J.length;K<Z;K++){let ue=J[K],Ee=i.get(ue),I=t.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(I,Ee.__webglTexture),Le(I,ue),Qe(V.__webglFramebuffer,T,ue,t.COLOR_ATTACHMENT0+K,I,0),A(ue)&&w(I)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,ee.__webglTexture),Le(K,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Qe(V.__webglFramebuffer[Z],T,v,t.COLOR_ATTACHMENT0,K,Z);else Qe(V.__webglFramebuffer,T,v,t.COLOR_ATTACHMENT0,K,0);A(v)?w(K):v.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}T.depthBuffer&&Tt(T)}function U(T){let v=T.textures;for(let V=0,ee=v.length;V<ee;V++){let J=v[V];if(A(J)&&J.mipmapsAutoUpdate===!0){let he=R(T),fe=i.get(J).__webglTexture;n.bindTexture(he,fe),w(he),n.unbindTexture()}}}let Tn=[];function Et(T){if(T.samples>0){if(de(T)===!1){let v=T.textures,V=T.width,ee=T.height,J=t.COLOR_BUFFER_BIT,he=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=i.get(T),K=v.length>1;if(K)for(let ue=0;ue<v.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ee=i.get(v[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ee,0)}t.blitFramebuffer(0,0,V,ee,0,0,V,ee,J,t.NEAREST),o===!0&&(Tn.length=0,Tn.push(t.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Tn.push(he),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Tn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<v.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ee=i.get(v[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,Ee,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let v=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Ft(T){return Math.min(r.maxSamples,T.samples)}function de(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function rn(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function He(T,v){let V=T.colorSpace,ee=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Co&&V!==yr&&(ot.getTransfer(V)===yt?(ee!==Ri||J!==ni)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",V)),v}function Ke(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=X,this.getTextureUnits=re,this.setTextureUnits=ce,this.setTexture2D=Q,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=_e,this.rebindTextures=Bt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=de,this.dispose=F}function hw(t,e){function n(i,r=yr){let s,a=ot.getTransfer(r);if(i===ni)return t.UNSIGNED_BYTE;if(i===Yc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===nf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ef)return t.BYTE;if(i===tf)return t.SHORT;if(i===Ua)return t.UNSIGNED_SHORT;if(i===$c)return t.INT;if(i===Ai)return t.UNSIGNED_INT;if(i===hi)return t.FLOAT;if(i===Ti)return t.HALF_FLOAT;if(i===sf)return t.ALPHA;if(i===af)return t.RGB;if(i===Ri)return t.RGBA;if(i===Xi)return t.DEPTH_COMPONENT;if(i===ji)return t.DEPTH_STENCIL;if(i===jo)return t.RED;if(i===Kc)return t.RED_INTEGER;if(i===Qr)return t.RG;if(i===Zc)return t.RG_INTEGER;if(i===Jc)return t.RGBA_INTEGER;if(i===Ko||i===Zo||i===Jo||i===Qo)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===eh||i===th||i===nh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ih||i===rh||i===sh||i===ah||i===oh||i===el||i===lh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ih||i===rh)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return s.COMPRESSED_R11_EAC;if(i===oh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===el)return s.COMPRESSED_RG11_EAC;if(i===lh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===bh||i===Sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ch)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===wh||i===Eh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mh)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Th||i===tl||i===Rh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ah)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dw=`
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

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Go(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new pn({vertexShader:uw,fragmentShader:dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new fn(new _r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Ei{constructor(e,n){super();let i=this,r=null,s=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new If,g={},b=n.getContextAttributes(),A=null,w=null,R=[],M=[],x=new $e,S=null,D=null,E=new In;E.viewport=new It;let L=new In;L.viewport=new It;let O=[E,L],P=new Xc,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=R[Y];return Q===void 0&&(Q=new Ma,R[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=R[Y];return Q===void 0&&(Q=new Ma,R[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=R[Y];return Q===void 0&&(Q=new Ma,R[Y]=Q),Q.getHandSpace()};function B(Y){let Q=M.indexOf(Y.inputSource);if(Q===-1)return;let ge=R[Q];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||a),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",q);for(let Y=0;Y<R.length;Y++){let Q=M[Y];Q!==null&&(M[Y]=null,R[Y].disconnect(Q))}C=null,F=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(A),f=null,d=null,u=null,r=null,w=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,_e=null;b.depth&&(_e=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=b.stencil?ji:Xi,Pe=b.stencil?Ts:Ai);let je={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Qn(d.textureWidth,d.textureHeight,{format:Ri,type:ni,depthTexture:new xr(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Qn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await r.requestReferenceSpace(l),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Y){for(let Q=0;Q<Y.removed.length;Q++){let ge=Y.removed[Q],Pe=M.indexOf(ge);Pe>=0&&(M[Pe]=null,R[Pe].disconnect(ge))}for(let Q=0;Q<Y.added.length;Q++){let ge=Y.added[Q],Pe=M.indexOf(ge);if(Pe===-1){for(let je=0;je<R.length;je++)if(je>=M.length){M.push(ge),Pe=je;break}else if(M[je]===null){M[je]=ge,Pe=je;break}if(Pe===-1)break}let _e=R[Pe];_e&&_e.connect(ge)}}function G(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,ge=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),P.near=L.near=E.near=Q,P.far=L.far=E.far=ge,(C!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,F=P.far),P.layers.mask=Y.layers.mask|6,E.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Pe=Y.parent,_e=P.cameras;G(P,Pe);for(let je=0;je<_e.length;je++)G(_e[je],Pe);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,P,Pe)};function X(Y,Q,ge){ge===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ba*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return g[Y]};let re=null;function ce(Y,Q){if(h=Q.getViewerPose(c||a),p=Q,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Pe=!1;ge.length!==P.cameras.length&&(P.cameras.length=0,Pe=!0);for(let se=0;se<ge.length;se++){let Le=ge[se],ze=null;if(f!==null)ze=f.getViewport(Le);else{let ct=u.getViewSubImage(d,Le);ze=ct.viewport,se===0&&(e.setRenderTargetTextures(w,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(w))}let we=O[se];we===void 0&&(we=new In,we.layers.enable(se),we.viewport=new It,O[se]=we),we.matrix.fromArray(Le.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Le.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ze.x,ze.y,ze.width,ze.height),se===0&&(P.matrix.copy(we.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pe===!0&&P.cameras.push(we)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let se=u.getDepthInformation(ge[0]);se&&se.isValid&&se.texture&&m.init(se,r.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let se=0;se<ge.length;se++){let Le=ge[se].camera;if(Le){let ze=g[Le];ze||(ze=new Go,g[Le]=ze);let we=u.getCameraImage(Le);ze.sourceTexture=we}}}}for(let ge=0;ge<R.length;ge++){let Pe=M[ge],_e=R[ge];Pe!==null&&_e!==void 0&&_e.update(Pe,Q,c||a)}re&&re(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Be=new Og;Be.setAnimationLoop(ce),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}},fw=new Pt,$g=new Ye;$g.set(-1,0,0,0,1,0,0,0,1);function pw(t,e){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,_f(t)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,b,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,b,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),A=b.envMap,w=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(fw.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($g),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,b,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=A*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mw(t,e,n,i){let r={},s={};function a(b,A){let w=A.program;i.uniformBlockBinding(b,w,r[b.id])}function l(b,A){let w=r[b.id];w===void 0&&(p(b),w=o(b),r[b.id]=w,b.addEventListener("dispose",m));let R=A.program;i.updateUBOMapping(b,R);let M=e.render.frame;s[b.id]!==M&&(c(b),s[b.id]=M)}function o(b){let A=t.createBuffer(),w=b.__size,R=b.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,w,R),t.bindBuffer(t.UNIFORM_BUFFER,null),A}function c(b){let A=r[b.id],w=b.uniforms,R=b.__cache;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let M=0,x=w.length;M<x;M++){let S=w[M];if(Array.isArray(S))for(let D=0,E=S.length;D<E;D++)h(S[D],M,D,R);else h(S,M,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(b,A,w,R){if(d(b,A,w,R)===!0){let M=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let E=x[D],L=_(E,!0);u(E,b.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,b.__data)}}function u(b,A,w){typeof b=="number"||typeof b=="boolean"?A[w]=b:b.isMatrix3?(A[w]=b.elements[0],A[w+1]=b.elements[1],A[w+2]=b.elements[2],A[w+3]=0,A[w+4]=b.elements[3],A[w+5]=b.elements[4],A[w+6]=b.elements[5],A[w+7]=0,A[w+8]=b.elements[6],A[w+9]=b.elements[7],A[w+10]=b.elements[8],A[w+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-w),w):b.toArray(A,w)}function d(b,A,w,R){let M=b.value,x=A+"_"+w;if(Array.isArray(M)){R[x]===void 0&&(R[x]=[]);let S=R[x],D=!1;for(let E=0;E<M.length;E++)f(M[E],S,E)===!0&&(D=!0);return D}return f(M,R,x)}function f(b,A,w){if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:ArrayBuffer.isView(b)?A[w]=b.slice():A[w]=b.clone(),!0;{let R=A[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function p(b){let A=b.uniforms,w=0,R=16;for(let x=0,S=A.length;x<S;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let E=0,L=D.length;E<L;E++){let O=D[E],P=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(A[x])||Array.isArray(O.value),F=w;for(let k=0,q=P.length;k<q;k++){let G=P[k],X=_(G,C),re=w%R,ce=re%X.boundary,Be=re+ce;w+=ce,Be!==0&&R-Be<X.storage&&(w+=R-Be),k===0&&(F=w),w+=X.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((w-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let M=w%R;return M>0&&(w+=R-M),b.__size=w,b.__cache={},this}function _(b,A){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let A=b.target;A.removeEventListener("dispose",m),t.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let b in r)t.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:l,dispose:g}}var gw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function xw(){return Ki===null&&(Ki=new Aa(gw,16,16,Qr,Ti),Ki.name="DFG_LUT",Ki.minFilter=gn,Ki.magFilter=gn,Ki.wrapS=Vi,Ki.wrapT=Vi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Oa=class{constructor(e={}){let{canvas:n=lg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Jc,Zc,Kc]),g=new Set([ni,Ai,Ua,Ts,Yc,jc]),b=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,x=[],S=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,O=null,P=null,C=null,F=null;this._outputColorSpace=Pn;let B=0,k=0,q=null,G=-1,X=null,re=new It,ce=new It,Be=null,Y=new ft(0),Q=0,ge=n.width,Pe=n.height,_e=1,je=null,oe=null,se=new It(0,0,ge,Pe),Le=new It(0,0,ge,Pe),ze=!1,we=new Ms,ct=new Pc,ht=!1,ut=!1,Qe=new Pt,Mt=new z,bt=new It,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Ut(){return q===null?_e:1}let U=i;function Tn(y,N){return n.getContext(y,N)}let Et,Ft,de,rn,He,Ke,T,v,V,ee,J,he,fe,K,Z,ue,Ee,I,j,te,ae,xe,ve;try{let y={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",et,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",ye,!1),U===null){let N="webgl2";if(U=Tn(N,y),U===null)throw Tn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(y){throw n.removeEventListener("webglcontextlost",et,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),Xe("WebGLRenderer: "+y.message),y}function We(){Et=new RS(U),Et.init(),ae=new hw(U,Et),Ft=new xS(U,Et,e,ae),de=new lw(U,Et),Ft.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),P=U.createFramebuffer(),C=U.createFramebuffer(),F=U.createFramebuffer(),rn=new IS(U),He=new YM,Ke=new cw(U,Et,de,He,Ft,ae,rn),T=new TS(E),v=new P2(U),xe=new mS(U,v),V=new CS(U,v,rn,xe),ee=new DS(U,V,v,xe,rn),I=new LS(U,Ft,Ke),Z=new _S(He),J=new $M(E,T,Et,Ft,xe,Z),he=new pw(E,He),fe=new KM,K=new nw(Et),Ee=new pS(E,T,de,ee,p,o),ue=new ow(E,ee,Ft),ve=new mw(U,rn,Ft,de),j=new gS(U,Et,rn),te=new PS(U,Et,rn),rn.programs=J.programs,E.capabilities=Ft,E.extensions=Et,E.properties=He,E.renderLists=fe,E.shadowMap=ue,E.state=de,E.info=rn}_!==ni&&(D=new US(_,n.width,n.height,l,r,s));let ne=new Lf(E,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=Et.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Et.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(y){y===void 0||y===_e||(_e=y,this.setSize(ge,Pe,!1))},this.getSize=function(y){return y.set(ge,Pe)},this.setSize=function(y,N,$=!0){if(ne.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=y,Pe=N,n.width=Math.floor(y*_e),n.height=Math.floor(N*_e),$===!0&&(n.style.width=y+"px",n.style.height=N+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(ge*_e,Pe*_e).floor()},this.setDrawingBufferSize=function(y,N,$){ge=y,Pe=N,_e=$,n.width=Math.floor(y*$),n.height=Math.floor(N*$),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(_===ni){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(se)},this.setViewport=function(y,N,$,H){y.isVector4?se.set(y.x,y.y,y.z,y.w):se.set(y,N,$,H),de.viewport(re.copy(se).multiplyScalar(Ut()).round())},this.getScissor=function(y){return y.copy(Le)},this.setScissor=function(y,N,$,H){y.isVector4?Le.set(y.x,y.y,y.z,y.w):Le.set(y,N,$,H),de.scissor(ce.copy(Le).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){de.setScissorTest(ze=y)},this.setOpaqueSort=function(y){je=y},this.setTransparentSort=function(y){oe=y},this.getClearColor=function(y){return y.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,$=!0){let H=0;if(y){let W=!1;if(q!==null){let pe=q.texture.format;W=m.has(pe)}if(W){let pe=q.texture.type,Te=g.has(pe),me=Ee.getClearColor(),Se=Ee.getClearAlpha(),Oe=me.r,qe=me.g,at=me.b;Te?(b[0]=Oe,b[1]=qe,b[2]=at,b[3]=Se,U.clearBufferuiv(U.COLOR,0,b)):(A[0]=Oe,A[1]=qe,A[2]=at,A[3]=Se,U.clearBufferiv(U.COLOR,0,A))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){n.removeEventListener("webglcontextlost",et,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),D!==null&&D.dispose(),Ee.dispose(),fe.dispose(),K.dispose(),Ke.dispose(),He.dispose(),T.dispose(),ee.dispose(),V.dispose(),xe.dispose(),ve.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Xm),ne.removeEventListener("sessionend",qm),fs.stop()};function et(y){y.preventDefault(),Lo("WebGLRenderer: Context Lost."),L=!0}function De(){Lo("WebGLRenderer: Context Restored."),L=!1;let y=rn.autoReset,N=ue.enabled,$=ue.autoUpdate,H=ue.needsUpdate,W=ue.type;We(),rn.autoReset=y,ue.enabled=N,ue.autoUpdate=$,ue.needsUpdate=H,ue.type=W}function ye(y){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function nt(y){let N=y.target;N.removeEventListener("dispose",nt),Zt(N)}function Zt(y){vi(y),He.remove(y)}function vi(y){let N=He.get(y).programs;N!==void 0&&(N.forEach(function($){J.releaseProgram($)}),(y.isShaderMaterial||y.isNodeMaterial)&&J.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,$,H,W,pe){N===null&&(N=Tt);let Te=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=Cy(y,N,$,H,W);de.setMaterial(H,Te);let Se=$.index,Oe=1;if(H.wireframe===!0){if(Se=V.getWireframeAttribute($),Se===void 0)return;Oe=2}let qe=$.drawRange,at=$.attributes.position,Ie=qe.start*Oe,st=(qe.start+qe.count)*Oe;pe!==null&&(Ie=Math.max(Ie,pe.start*Oe),st=Math.min(st,(pe.start+pe.count)*Oe)),Se!==null?(Ie=Math.max(Ie,0),st=Math.min(st,Se.count)):at!=null&&(Ie=Math.max(Ie,0),st=Math.min(st,at.count));let Gt=st-Ie;if(Gt<0||Gt===1/0)return;xe.setup(W,H,me,$,Se);let At,wt=j;if(Se!==null&&(At=v.get(Se),wt=te,wt.setIndex(At)),W.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*Ut()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(W.isLine){let yn=H.linewidth;yn===void 0&&(yn=1),de.setLineWidth(yn*Ut()),W.isLineSegments?wt.setMode(U.LINES):W.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else W.isPoints?wt.setMode(U.POINTS):W.isSprite&&wt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let yn=W._multiDrawStarts,Re=W._multiDrawCounts,Rn=W._multiDrawCount,gt=Se?v.get(Se).bytesPerElement:1,ps=He.get(H).currentProgram.getUniforms();for(let bn=0;bn<Rn;bn++)ps.setValue(U,"_gl_DrawID",bn),wt.render(yn[bn]/gt,Re[bn])}else if(W.isInstancedMesh)wt.renderInstances(Ie,Gt,W.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Re=Math.min($.instanceCount,yn);wt.renderInstances(Ie,Gt,Re)}else wt.render(Ie,Gt)};function Wm(y,N,$,H){O!==null&&y.isNodeMaterial&&O.setObject(H,y),ht===!0&&Z.setState(y,$,!1),y.transparent===!0&&y.side===wn&&y.forceSinglePass===!1?(y.side=Dn,y.needsUpdate=!0,bo(y,N,H),y.side=$i,y.needsUpdate=!0,bo(y,N,H),y.side=wn):bo(y,N,H)}this.compile=function(y,N,$=null){$===null&&($=y),O!==null&&O.renderStart(y,N,$),M=K.get($),M.init(N),S.push(M),$.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),y!==$&&y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),ut=this.localClippingEnabled,ht=Z.init(this.clippingPlanes,ut),ht===!0&&Z.setGlobalState(this.clippingPlanes,N),O!==null&&ue.render(M.state.shadowsArray,$,N);let H=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let me=pe[Te];Wm(me,$,N,W),H.add(me)}else Wm(pe,$,N,W),H.add(pe)}),M=S.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(y,N,$=null){let H=this.compile(y,N,$);return new Promise(W=>{function pe(){if(H.forEach(function(Te){let Se=He.get(Te).currentProgram;(Se===void 0||Se.isReady())&&H.delete(Te)}),H.size===0){W(y);return}setTimeout(pe,10)}Et.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ad=null;function Ty(y){ad&&ad(y)}function Xm(){fs.stop()}function qm(){fs.start()}let fs=new Og;fs.setAnimationLoop(Ty),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(y){ad=y,ne.setAnimationLoop(y),y===null?fs.stop():fs.start()},ne.addEventListener("sessionstart",Xm),ne.addEventListener("sessionend",qm),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(y,N);let $=ne.enabled===!0&&ne.isPresenting===!0,H=D!==null&&(q===null||$)&&D.begin(E,q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,N,q),M=K.get(y,S.length),M.init(N),M.state.textureUnits=Ke.getTextureUnits(),S.push(M),Qe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ct.setFromArrayCamera(N):we.setFromProjectionMatrix(Qe,li,N.reversedDepth),ut=this.localClippingEnabled,ht=Z.init(this.clippingPlanes,ut),R=fe.get(y,x.length),R.init(),x.push(R),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&od(Te,N,-1/0,E.sortObjects)}od(y,N,0,E.sortObjects),R.finish(),O!==null&&O.updateLights(M.state.lightsArray),E.sortObjects===!0&&R.sort(je,oe),Bt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Bt&&Ee.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Z.beginShadows();let W=M.state.shadowsArray;if(ue.render(W,y,N),ht===!0&&Z.endShadows(),(H&&D.hasRenderPass())===!1){let Te=R.opaque,me=R.transmissive;if(M.setupLights(),N.isArrayCamera){let Se=N.cameras;if(me.length>0)for(let Oe=0,qe=Se.length;Oe<qe;Oe++){let at=Se[Oe];Ym(Te,me,y,at)}Bt&&Ee.render(y);for(let Oe=0,qe=Se.length;Oe<qe;Oe++){let at=Se[Oe];$m(R,y,at,at.viewport)}}else me.length>0&&Ym(Te,me,y,N),Bt&&Ee.render(y),$m(R,y,N)}q!==null&&k===0&&(Ke.updateMultisampleRenderTarget(q),Ke.updateRenderTargetMipmap(q)),H&&D.end(E),y.isScene===!0&&y.onAfterRender(E,y,N),xe.resetDefaultState(),G=-1,X=null,S.pop(),S.length>0?(M=S[S.length-1],Ke.setTextureUnits(M.state.textureUnits),ht===!0&&Z.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,O!==null&&O.renderEnd()};function od(y,N,$,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Te=N.isArrayCamera?ct:we;if(!y.frustumCulled||y.intersectsFrustum(Te)){H&&bt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Qe);let me=ee.update(y),Se=y.material;Se.visible&&R.push(y,me,Se,$,bt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Te=N.isArrayCamera?ct:we;if(!y.frustumCulled||y.intersectsFrustum(Te)){let me=ee.update(y),Se=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),bt.copy(y.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),bt.copy(me.boundingSphere.center)),bt.applyMatrix4(y.matrixWorld).applyMatrix4(Qe)),Array.isArray(Se)){let Oe=me.groups;for(let qe=0,at=Oe.length;qe<at;qe++){let Ie=Oe[qe],st=Se[Ie.materialIndex];st&&st.visible&&R.push(y,me,st,$,bt.z,Ie,N)}}else Se.visible&&R.push(y,me,Se,$,bt.z,null,N)}}}let pe=y.children;for(let Te=0,me=pe.length;Te<me;Te++)od(pe[Te],N,$,H)}function $m(y,N,$,H){let{opaque:W,transmissive:pe,transparent:Te}=y;M.setupLightsView($),ht===!0&&Z.setGlobalState(E.clippingPlanes,$),H&&de.viewport(re.copy(H)),W.length>0&&zl(W,N,$),pe.length>0&&zl(pe,N,$),Te.length>0&&zl(Te,N,$),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Ym(y,N,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ie=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Qn(1,1,{generateMipmaps:!0,type:Ie?Ti:ni,minFilter:As,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let pe=M.state.transmissionRenderTarget[H.id],Te=H.viewport||re;pe.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let me=E.getRenderTarget(),Se=E.getActiveCubeFace(),Oe=E.getActiveMipmapLevel();E.setRenderTarget(pe),E.getClearColor(Y),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),Bt&&Ee.render($);let qe=E.toneMapping;E.toneMapping=Yi;let at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),ht===!0&&Z.setGlobalState(E.clippingPlanes,H),zl(y,$,H),Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let st=0,Gt=N.length;st<Gt;st++){let At=N[st],{object:wt,geometry:yn,material:Re,group:Rn}=At;if(Re.side===wn&&wt.layers.test(H.layers)){let gt=Re.side;Re.side=Dn,Re.needsUpdate=!0,jm(wt,$,H,yn,Re,Rn),Re.side=gt,Re.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe))}E.setRenderTarget(me,Se,Oe),E.setClearColor(Y,Q),at!==void 0&&(H.viewport=at),E.toneMapping=qe}function zl(y,N,$){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,pe=y.length;W<pe;W++){let Te=y[W],{object:me,geometry:Se,group:Oe}=Te,qe=Te.material;qe.allowOverride===!0&&H!==null&&(qe=H),me.layers.test($.layers)&&jm(me,N,$,Se,qe,Oe)}}function jm(y,N,$,H,W,pe){O!==null&&W.isNodeMaterial&&O.setObject(y,W),y.onBeforeRender(E,N,$,H,W,pe),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(E,N,$,H,y,pe),W.transparent===!0&&W.side===wn&&W.forceSinglePass===!1?(W.side=Dn,W.needsUpdate=!0,E.renderBufferDirect($,N,H,W,y,pe),W.side=$i,W.needsUpdate=!0,E.renderBufferDirect($,N,H,W,y,pe),W.side=wn):E.renderBufferDirect($,N,H,W,y,pe),y.onAfterRender(E,N,$,H,W,pe)}function Km(y){let N=0;for(let $ of y)$.texture!==null&&N++;return N}function bo(y,N,$){N.isScene!==!0&&(N=Tt);let H=He.get(y),W=M.state.lights,pe=M.state.shadowsArray,Te=W.state.version,me=J.getParameters(y,W.state,pe,N,$,M.state.lightProbeGridArray),Se=J.getProgramCacheKey(me),Oe=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=T.get(y.envMap||H.environment,qe),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",nt),Oe=new Map,H.programs=Oe,H.programVariants=new Map);let at=Oe.get(Se);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Te)return Jm(y,me),at}else me.uniforms=J.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,$,me),y.onBeforeCompile(me,E),at=J.acquireProgram(me,Se),Oe.set(Se,at),H.uniforms=me.uniforms;let Ie=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),Jm(y,me),H.needsLights=Iy(y),H.lightsStateVersion=Te,H.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.sunLights.value=W.state.sun,Ie.sunLightShadows.value=W.state.sunShadow,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.sunShadowMatrix.value=W.state.sunShadowMatrix,Ie.sunShadowCascade.value=W.state.sunShadowCascade,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Km(M.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function Ry(y,N,$,H,W){let pe=He.get(y),Te=pe.currentProgram.id+","+H+","+W,me=pe.programVariants.get(Te);return me===void 0?(me=bo(y,N,$),pe.programVariants.set(Te,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=W),me}function Zm(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Fa.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Jm(y,N){let $=He.get(y);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function Cy(y,N,$,H,W){N.isScene!==!0&&(N=Tt),Ke.resetTextureUnits();let pe=N.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,me=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ot.workingColorSpace,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Oe=T.get(H.envMap||Te,Se),qe=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,at=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!$.morphAttributes.position,st=!!$.morphAttributes.normal,Gt=!!$.morphAttributes.color,At=Yi;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(At=E.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=wt!==void 0?wt.length:0,Re=He.get(H),Rn=M.state.lights;if(ht===!0&&(ut===!0||y!==X)){let Rt=y===X&&H.id===G;Z.setState(H,y,Rt)}let gt=!1,ps=!1;H.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Rn.state.version||W.isBatchedMesh&&Re.batching===!1||!W.isBatchedMesh&&Re.batching===!0||W.isBatchedMesh&&Re.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Re.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Re.instancing===!1||!W.isInstancedMesh&&Re.instancing===!0||W.isSkinnedMesh&&Re.skinning===!1||!W.isSkinnedMesh&&Re.skinning===!0||W.isInstancedMesh&&Re.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Re.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Re.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Re.instancingMorph===!1&&W.morphTexture!==null||Re.envMap!==Oe||H.fog===!0&&Re.fog!==pe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==qe||Re.vertexTangents!==at||Re.morphTargets!==Ie||Re.morphNormals!==st||Re.morphColors!==Gt||Re.morphTargetsCount!==yn||Re.numLightProbeGrids!==Km(M.state.lightProbeGridArray)?gt=!0:(Re.outputColorSpace!==me||Re.toneMapping!==At)&&(ps=!0):(gt=!0,Re.__version=H.version);let bn=Re.currentProgram;(gt===!0||ps===!0)&&(bn=ps===!0?Ry(H,N,W,me,At):bo(H,N,W),O&&H.isNodeMaterial&&O.onUpdateProgram(H,bn,Re));let Gl=!1,Br=!1,ms=!1,dt=bn.getUniforms(),dn=Re.uniforms;if(de.useProgram(bn.program)&&(Gl=!0,Br=!0,ms=!0),H.id!==G&&(G=H.id,Br=!0),Gl||X!==y){de.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",y.projectionMatrix),dt.setValue(U,"viewMatrix",y.matrixWorldInverse);let sn=dt.map.cameraPosition;sn!==void 0&&sn.setValue(U,Mt.setFromMatrixPosition(y.matrixWorld)),Ft.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&dt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),X!==y&&(X=y,Br=!0,ms=!0)}if(Re.needsLights&&(Rn.state.sunShadowMap.length>0&&dt.setValue(U,"sunShadowMap",Rn.state.sunShadowMap,Ke),Rn.state.directionalShadowMap.length>0&&dt.setValue(U,"directionalShadowMap",Rn.state.directionalShadowMap,Ke),Rn.state.spotShadowMap.length>0&&dt.setValue(U,"spotShadowMap",Rn.state.spotShadowMap,Ke),Rn.state.pointShadowMap.length>0&&dt.setValue(U,"pointShadowMap",Rn.state.pointShadowMap,Ke)),W.isSkinnedMesh){dt.setOptional(U,W,"bindMatrix"),dt.setOptional(U,W,"bindMatrixInverse");let Rt=W.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),dt.setValue(U,"boneTexture",Rt.boneTexture,Ke))}W.isBatchedMesh&&(dt.setOptional(U,W,"batchingTexture"),dt.setValue(U,"batchingTexture",W._matricesTexture,Ke),dt.setOptional(U,W,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",W._indirectTexture,Ke),dt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",W._colorsTexture,Ke));let yi=$.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&I.update(W,$,bn),(Br||Re.receiveShadow!==W.receiveShadow)&&(Re.receiveShadow=W.receiveShadow,dt.setValue(U,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(dn.envMapIntensity.value=N.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=xw()),Br){if(dt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Re.needsLights&&Py(dn,ms),pe&&H.fog===!0&&he.refreshFogUniforms(dn,pe),he.refreshMaterialUniforms(dn,H,_e,Pe,M.state.transmissionRenderTarget[y.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Rt=w,sn=0;for(let Bi of M.state.lightProbeGridArray)Bi.texture!==null&&(Rt.textures[sn]=Bi.texture,Rt.min[sn]=Bi.boundingBox.min,Rt.max[sn]=Bi.boundingBox.max,Rt.resolution[sn]=Bi.resolution,Rt.intensity[sn]=Bi.intensity,sn++);for(let Bi in Rt)Rt[Bi].length=sn;dn.probesSH.value=Rt.textures,dn.probesMin.value=Rt.min,dn.probesMax.value=Rt.max,dn.probesResolution.value=Rt.resolution,dn.probesIntensity.value=Rt.intensity}Fa.upload(U,Zm(Re),dn,Ke)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fa.upload(U,Zm(Re),dn,Ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&dt.setValue(U,"center",W.center),dt.setValue(U,"modelViewMatrix",W.modelViewMatrix),dt.setValue(U,"normalMatrix",W.normalMatrix),dt.setValue(U,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Rt=H.uniformsGroups;for(let sn=0,Bi=Rt.length;sn<Bi;sn++){let e0=Rt[sn];ve.update(e0,bn),ve.bind(e0,bn)}}return bn}function Py(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Iy(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(y,N,$){let H=He.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(y.texture).__webglTexture=N,He.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let $=He.get(y);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,$=0){q=y,B=N,k=$;let H=null,W=!1,pe=!1;if(y){let me=He.get(y);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),re.copy(y.viewport),ce.copy(y.scissor),Be=y.scissorTest,de.viewport(re),de.scissor(ce),de.setScissorTest(Be),G=-1;return}else if(me.__webglFramebuffer===void 0)Ke.setupRenderTarget(y);else if(me.__hasExternalTextures)Ke.rebindTextures(y,He.get(y.texture).__webglTexture,He.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let qe=y.depthTexture;if(me.__boundDepthTexture!==qe){if(qe!==null&&He.has(qe)&&(y.width!==qe.image.width||y.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(y)}}let Se=y.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Oe=He.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?H=Oe[N][$]:H=Oe[N],W=!0):y.samples>0&&Ke.useMultisampledRTT(y)===!1?H=He.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?H=Oe[$]:H=Oe,re.copy(y.viewport),ce.copy(y.scissor),Be=y.scissorTest}else re.copy(se).multiplyScalar(_e).round(),ce.copy(Le).multiplyScalar(_e).round(),Be=ze;if($!==0&&(H=P),de.bindFramebuffer(U.FRAMEBUFFER,H)&&de.drawBuffers(y,H),de.viewport(re),de.scissor(ce),de.setScissorTest(Be),W){let me=He.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,me.__webglTexture,$)}else if(pe){let me=N;for(let Se=0;Se<y.textures.length;Se++){let Oe=He.get(y.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Oe.__webglTexture,$,me)}}else if(y!==null&&$!==0){let me=He.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,$)}G=-1};function Qm(y){let N=He.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=Ft.textureFormatReadable(y.format),N.__typeReadable=Ft.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,$,H,W,pe,Te,me=0){if(!(y&&y.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){let Oe=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,Se);try{let qe=y.textures[me],at=qe.format,Ie=qe.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let st=Qm(qe);if(st.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&$>=0&&$<=y.height-W&&U.readPixels(N,$,H,W,ae.convert(at),ae.convert(Ie),pe)}finally{de.bindFramebuffer(U.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,N,$,H,W,pe,Te,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=He.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(N>=0&&N<=y.width-H&&$>=0&&$<=y.height-W){let Oe=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,Se);let qe=y.textures[me],at=qe.format,Ie=qe.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let st=Qm(qe);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(N,$,H,W,ae.convert(at),ae.convert(Ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(U.READ_FRAMEBUFFER,Oe);let At=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hg(U,At,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Gt),U.deleteSync(At),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,$=0){let H=Math.pow(2,-$),W=Math.floor(y.image.width*H),pe=Math.floor(y.image.height*H),Te=N!==null?N.x:0,me=N!==null?N.y:0;Ke.setTexture2D(y,0),de.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Te,me,W,pe),de.unbindTexture()},this.copyTextureToTexture=function(y,N,$=null,H=null,W=0,pe=0){let Te,me,Se,Oe,qe,at,Ie,st,Gt,At=y.isCompressedTexture?y.mipmaps[pe]:y.image;if($!==null)Te=$.max.x-$.min.x,me=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Oe=$.min.x,qe=$.min.y,at=$.isBox3?$.min.z:0;else{let dt=Math.pow(2,-W);Te=Math.floor(y.width*dt),me=Math.floor(y.height*dt),y.isDataArrayTexture?Se=At.depth:y.isData3DTexture?Se=Math.floor(At.depth*dt):Se=1,Oe=0,qe=0,at=0}H!==null?(Ie=H.x,st=H.y,Gt=H.z):(Ie=0,st=0,Gt=0);let wt=ae.convert(N.format),yn=ae.convert(N.type),Re;N.isData3DTexture?(Ke.setTexture3D(N,0),Re=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ke.setTexture2DArray(N,0),Re=U.TEXTURE_2D_ARRAY):(Ke.setTexture2D(N,0),Re=U.TEXTURE_2D),de.activeTexture(U.TEXTURE0),de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),de.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Rn=de.getParameter(U.UNPACK_ROW_LENGTH),gt=de.getParameter(U.UNPACK_IMAGE_HEIGHT),ps=de.getParameter(U.UNPACK_SKIP_PIXELS),bn=de.getParameter(U.UNPACK_SKIP_ROWS),Gl=de.getParameter(U.UNPACK_SKIP_IMAGES);de.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),de.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),de.pixelStorei(U.UNPACK_SKIP_ROWS,qe),de.pixelStorei(U.UNPACK_SKIP_IMAGES,at);let Br=y.isDataArrayTexture||y.isData3DTexture,ms=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let dt=He.get(y),dn=He.get(N),yi=He.get(dt.__renderTarget),Rt=He.get(dn.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,yi.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let sn=0;sn<Se;sn++)Br&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(y).__webglTexture,W,at+sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(N).__webglTexture,pe,Gt+sn)),U.blitFramebuffer(Oe,qe,Oe+Te,qe+me,Ie,st,Ie+Te,st+me,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||He.has(y)){let dt=He.get(y),dn=He.get(N);de.bindFramebuffer(U.READ_FRAMEBUFFER,C),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let yi=0;yi<Se;yi++)Br?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,W,at+yi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,W),ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,pe,Gt+yi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,pe),W!==0?U.blitFramebuffer(Oe,qe,Oe+Te,qe+me,Ie,st,Ie+Te,st+me,U.COLOR_BUFFER_BIT,U.NEAREST):ms?U.copyTexSubImage3D(Re,pe,Ie,st,Gt+yi,Oe,qe,Te,me):U.copyTexSubImage2D(Re,pe,Ie,st,Oe,qe,Te,me);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ms?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Re,pe,Ie,st,Gt,Te,me,Se,wt,yn,At.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,pe,Ie,st,Gt,At.width,At.height,Se,wt,At.data):U.texSubImage3D(Re,pe,Ie,st,Gt,Te,me,Se,wt,yn,At):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Ie,st,Te,me,wt,yn,At.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Ie,st,At.width,At.height,wt,At.data):U.texSubImage2D(U.TEXTURE_2D,pe,Ie,st,Te,me,wt,yn,At);de.pixelStorei(U.UNPACK_ROW_LENGTH,Rn),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt),de.pixelStorei(U.UNPACK_SKIP_PIXELS,ps),de.pixelStorei(U.UNPACK_SKIP_ROWS,bn),de.pixelStorei(U.UNPACK_SKIP_IMAGES,Gl),pe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Re),de.unbindTexture()},this.initRenderTarget=function(y){He.get(y).__webglFramebuffer===void 0&&Ke.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ke.setTextureCube(y,0):y.isData3DTexture?Ke.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ke.setTexture2DArray(y,0):Ke.setTexture2D(y,0),de.unbindTexture()},this.resetState=function(){B=0,k=0,q=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),n.unpackColorSpace=ot._getUnpackColorSpace()}};var Yg={type:"change"},Nf={type:"start"},Kg={type:"end"},Oh=new Ea,jg=new Zn,_w=Math.cos(70*gf.DEG2RAD),ln=new z,zn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Df=1e-6,kh=class extends Xo{constructor(e,n=null){super(e,n),this.state=xt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kr.ROTATE,MIDDLE:Kr.DOLLY,RIGHT:Kr.PAN},this.touches={ONE:Zr.ROTATE,TWO:Zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Jn,this._lastTargetPosition=new z,this._quat=new Jn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new La,this._sphericalDelta=new La,this._scale=1,this._panOffset=new z,this._rotateStart=new $e,this._rotateEnd=new $e,this._rotateDelta=new $e,this._panStart=new $e,this._panEnd=new $e,this._panDelta=new $e,this._dollyStart=new $e,this._dollyEnd=new $e,this._dollyDelta=new $e,this._dollyDirection=new z,this._mouse=new $e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yw.bind(this),this._onPointerDown=vw.bind(this),this._onPointerUp=bw.bind(this),this._onContextMenu=Rw.bind(this),this._onMouseWheel=ww.bind(this),this._onKeyDown=Ew.bind(this),this._onTouchStart=Aw.bind(this),this._onTouchMove=Tw.bind(this),this._onMouseDown=Sw.bind(this),this._onMouseMove=Mw.bind(this),this._interceptControlDown=Cw.bind(this),this._interceptControlUp=Pw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Yg),this.update(),this.state=xt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let n=this.object.position;ln.copy(n).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=zn:i>Math.PI&&(i-=zn),r<-Math.PI?r+=zn:r>Math.PI&&(r-=zn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),n.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=ln.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Oh.origin.copy(this.object.position),Oh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oh.direction))<_w?this.object.lookAt(this.target):(jg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oh.intersectPlane(jg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Df||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Df||this._lastTargetPosition.distanceToSquared(this.target)>Df?(this.dispatchEvent(Yg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?zn/60*this.autoRotateSpeed*e:zn/60/60*this.autoRotateSpeed}_getZoomScale(e){let n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){ln.setFromMatrixColumn(n,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,n){this.screenSpacePanning===!0?ln.setFromMatrixColumn(n,1):(ln.setFromMatrixColumn(n,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;ln.copy(r).sub(this.target);let s=ln.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,l=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/n.clientHeight),this._rotateUp(zn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/n.clientHeight),this._rotateUp(zn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+n.x)*.5,l=(e.pageY+n.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new $e,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){let n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function vw(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yw(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function bw(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kg),this.state=xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Sw(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Kr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=xt.DOLLY;break;case Kr.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=xt.ROTATE}break;case Kr.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Nf)}function Mw(t){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function ww(t){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(t.preventDefault(),this.dispatchEvent(Nf),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Kg))}function Ew(t){this.enabled!==!1&&this._handleKeyDown(t)}function Aw(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Zr.ROTATE:if(this.enableRotate===!1){this.state=xt.NONE;break}this._handleTouchStartRotate(t),this.state=xt.TOUCH_ROTATE;break;case Zr.PAN:if(this.enablePan===!1){this.state=xt.NONE;break}this._handleTouchStartPan(t),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=xt.TOUCH_DOLLY_PAN;break;case Zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Nf)}function Tw(t){switch(this._trackPointer(t),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=xt.NONE}}function Rw(t){this.enabled!==!1&&t.preventDefault()}function Cw(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pw(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zg=[[19.320159999999998,24.36,153.72,7.53,7.35,.195,.105,-.018],[41.07044,18.389999999999997,152.89,4.51,4.69,.224,.046,.03],[56.404300000000006,17.410000000000004,146.04999999999998,4.02,4.23,.25,.081,.066],[68.80861,15.680000000000001,136.29,3.53,3.85,.245,.051,.115],[80.23626,14.01,122.96,2.88,3.35,.272,-.103,.258]];var Jg=[[19.320159999999998,24.08,152.98,7.53,7.35,.195,.105,-.018],[41.07044,18.109999999999996,152.47,4.51,4.69,.224,.046,.03],[56.404300000000006,17.130000000000003,145.88,4.02,4.23,.25,.081,.066],[68.80861,15.4,136.5,3.53,3.85,.245,.051,.115],[80.23626,13.73,123.32,2.88,3.35,.272,-.103,.258]];var Dw=t=>"vec"+t.length+"("+t.map(e=>e.toFixed(7)).join(",")+")",Qg=t=>t.map(e=>"pedicure(id,p,"+[e.slice(0,3),e.slice(3,5),e.slice(5)].map(Dw).join(",")+");").join(`
`),Nw=Qg(Zg),Uw=Qg(Jg),e1=`void pedicure(inout vec4 best,vec3 p,vec3 c,vec2 radii,vec3 angles) {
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
  ${Uw}
 }else{
  ${Nw}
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
`;var Fw=`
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
`,Ow=`
varying vec3 refPoint,wp,nrm,rp,anchor,info;
varying vec2 tc;
varying float tag,ao,aw,closure;
uniform float progress,plum,upright;
uniform sampler2D face,body;
float gauss(float v,float w){return exp(-v*v/(w*w));}
float sat(float v){return clamp(v,0.,1.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float G(float d,float falloff){return pow(max(0.,d),falloff);}
${e1}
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
`;function Uf(t,e,n,i=null){let[r,s,a,l]=new Uint32Array(t,0,4);if(l!==12||a!==7||t.byteLength!==16+88*r+s*4)throw Error("motion file");let o=new ei,c=new ko(new Int16Array(t,16,r*16),16);if(["design","texInfo","facial","touch"].forEach((d,f)=>o.setAttribute(d,new wa(c,4,4*f))),o.setAttribute("position",new wa(c,3,0)),o.setAttribute("bindPose",new Xt(new Int16Array(t,16+r*32,r*4),4)),i&&i.byteLength!==a*r*8)throw Error("bad pose size");for(let d=0;d<a;d++)o.setAttribute("p"+d,new Xt(new Int16Array(i||t,(i?0:16+r*32)+r*d*8,r*4),4));o.setIndex(new Xt(new Uint32Array(t,16+88*r,s),1)),o.boundingSphere=new qr(new z(280,240,0),1e3);let h=new pn({uniforms:{...e,plum:{value:n?1:0}},side:wn,vertexShader:Fw,fragmentShader:Ow}),u=new fn(o,h);return u.frustumCulled=!1,u}function t1(t,e){let n=new _r(2080,1040);n.rotateX(-Math.PI/2),n.translate(287,0,0);let i=new pn({uniforms:e,transparent:!0,side:wn,vertexShader:`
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
 }`}),r=new fn(n,i);r.renderOrder=-1,t.add(r)}function Ff(t){let e=t.byteLength===243712,n=new Aa(new Uint8Array(t),e?272:1088,7*(e?128:512),jo);return n.magFilter=n.minFilter=gn,n.needsUpdate=!0,n}var Of={"Body.webp":[1265830,"b567c1a57db792ef"],"gray.bin.pack":[10019423,"4f4a10ded8b4f670"],"gray.contact.pack":[541664,"9f0df4ef2138143c"],"gray1.bin.pack":[5423492,"dc90dd645abcb88c"],"gray1.contact.pack":[164443,"15083888a9bcf639"],"gray1.json":[1462,"1b447c15d00d4a2f"],"gray2.bin.pack":[2740531,"5cc8008d41abe0b5"],"gray2.contact.pack":[243476,"81cb866e2b537674"],"gray2.json":[1879,"a3ca9f02b4d861f7"],"gray3.json":[1185,"08b79a8f98a2579a"],"gray4.bin.pack":[3249990,"aa5160093a624d67"],"gray4.contact.pack":[533027,"c2253a148139eb7e"],"gray4.json":[1374,"5a9748ffb92cb969"],"grayerr1.bin.pack":[1554840,"a187ab351e80090a"],"grayerr1.contact.pack":[144885,"776dad348d0c2b04"],"grayerr1.json":[1719,"2f58606b1834979c"],"grayerr2.bin.pack":[5390321,"a55015b16a17607a"],"grayerr2.contact.pack":[240951,"d524aa035e40c565"],"grayerr2.json":[1907,"dc4a26634fd929d6"],"grayerr3.bin.pack":[1883005,"08c9b540ba7a61cd"],"grayerr3.contact.pack":[540086,"003a8cd0a306ba44"],"grayerr3.json":[1446,"3bd61564bfffb2ed"],"grayerr4.bin.pack":[1003035,"bf77c3494adb65fd"],"grayerr4.contact.pack":[528242,"03707cb2c85937e0"],"grayerr4.json":[1374,"dc521602c9973344"],"Head.webp":[1417824,"97a2f3f101bcb1a6"],"sport.bin.pack":[7998237,"bb7b2e8e3bb0c2a7"],"sport.contact.pack":[591469,"2337a95e0b087509"],"sport1.bin.pack":[3775750,"651bb1f8bbfb9f80"],"sport1.contact.pack":[168445,"a71cb6d48a75c048"],"sport1.json":[1459,"3b0b2728fd6fcdac"],"sport2.bin.pack":[2149473,"fd227da610fe8285"],"sport2.contact.pack":[244466,"2e23721cbe0c44e8"],"sport2.json":[1879,"a3ca9f02b4d861f7"],"sport3.json":[1185,"08b79a8f98a2579a"],"sport4.bin.pack":[2598865,"b1ba05bdd2166768"],"sport4.contact.pack":[582557,"95823abc2c2f255e"],"sport4.json":[1374,"5a9748ffb92cb969"],"sporterr1.bin.pack":[1294995,"27623f1a56f0aa09"],"sporterr1.contact.pack":[145959,"e883e9f37f0958aa"],"sporterr1.json":[1716,"c21c489f8432585d"],"sporterr2.bin.pack":[4089735,"3b2fd02b1ad9f0b5"],"sporterr2.contact.pack":[243220,"41d75283a3d56df0"],"sporterr2.json":[1907,"dc4a26634fd929d6"],"sporterr3.bin.pack":[1601904,"32d252da0ea68bea"],"sporterr3.contact.pack":[590120,"0feb9f801a0097e6"],"sporterr3.json":[1446,"3bd61564bfffb2ed"],"sporterr4.bin.pack":[920841,"a77d4c1520233eef"],"sporterr4.contact.pack":[578381,"bf795f3d87ad712f"],"sporterr4.json":[1374,"dc521602c9973344"],"lite/anat.pack":[1517231,"385e121e890603ae"],"lite/Body.webp":[115878,"9e99565944de9608"],"lite/gray1.pack":[887496,"7778f998f5d31933"],"lite/gray2.pack":[1043369,"0b5f8c0b2be4a61f"],"lite/gray3.pack":[1715922,"d67beb30a61dfa11"],"lite/gray4.pack":[674736,"4337876d65191306"],"lite/Head.webp":[159218,"b8827c5cec2bd230"],"lite/sport1.pack":[834719,"21cd5ac092976175"],"lite/sport2.pack":[1012150,"41261a37aa0981d7"],"lite/sport3.pack":[1717756,"c8d21a8c3ff04f78"],"lite/sport4.pack":[649439,"2c375062e468d976"]};var Bw="mulight-motion-3d-v1",zw=(async()=>{try{return await globalThis.caches?.open(Bw)}catch{return null}})(),zh=new Map,Bh=new Map,Bf=[],zf="",kf=!1;function Vf(t){Bf=t,zf="",Gf()}function Gf(){kf||(kf=!0,requestAnimationFrame(()=>{kf=!1;let t=document.querySelector("#waiting:not([hidden]) span,#load:not([hidden])");if(!t||!Bf.length||document.querySelector("#retry:not([hidden])"))return;let e=0,n=0;for(let s of Bf){let a=Of[s]?.[0]||0;e+=a,n+=Math.min(a,zh.get(s)||0)}let i=Math.min(1,n/(e||1)),r=i>=1?"\u6B63\u5728\u7ED8\u5236 3D \u4EBA\u7269\u2026":"\u6B63\u5728\u52A0\u8F7D 3D \u4EBA\u7269 \xB7 "+Math.floor(100*i)+"%";zf!==r&&(t.textContent=zf=r)}))}function Ga(t,e="low"){if(Bh.has(t))return Bh.get(t);let n=Gw(t,e).finally(()=>Bh.delete(t));return Bh.set(t,n),n}async function Gw(t,e){let[n,i]=Of[t],r=new URL("./assets/"+t+"?v="+i,document.baseURI).href,s=await zw,a=await s?.match(r).catch(()=>null);if(a)try{let c=await a.arrayBuffer();if(c.byteLength===n)return zh.set(t,n),e==="high"&&Gf(),c}catch{}let l=await fetch("./assets/"+t,{priority:e});if(!l.ok)throw new Error(t+" "+l.status);let o;if(l.body&&e==="high"){let c=l.body.getReader(),h=new Uint8Array(n),u=0;for(;;){let{value:d,done:f}=await c.read();if(f)break;h.set(d,u),u+=d.length,zh.set(t,u),Gf()}if(o=h.buffer,u!==n)throw Error("Incomplete asset: "+t)}else o=await l.arrayBuffer();if(o.byteLength!==n)throw Error("Incomplete asset: "+t);return zh.set(t,n),s&&s.put(r,new Response(o)).catch(()=>{}),o}async function Hf(t){return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Gh(t,e,n,i,r,s=!1){let a=s?new Uint32Array(t,n,i*r):new Uint16Array(t,n,i*r);for(let l=0;l<r;l++){let o=0,c=n+l*i*(s?4:2);for(let h=0,u=l;h<i;h++,u+=r)o=o+(e[c+h]|e[c+i+h]<<8|(s?e[c+i*2+h]<<16|e[c+i*3+h]<<24:0))|0,a[u]=o}return a}async function n1(){let t=await Hf(await Ga("lite/anat.pack","auto")),e=new DataView(t),n=new Uint8Array(t),i=t.slice(0),r=8;for(let s=0;s<e.getUint32(4,!0);s++){let a=e.getUint32(r+4,!0),l=e.getUint32(r+8,!0);r+=12,r+=Gh(i,n,r,a,4).byteLength,r+=Gh(i,n,r,l,1).byteLength,r%4&&(r+=2)}if(r!==i.byteLength)throw Error("Anatomy size");return i}var i1=new TextDecoder;async function Vw(t,e,n){if(t.endsWith(".json"))return JSON.parse(i1.decode(e));let i=await Hf(e);if(t.endsWith(".contact"))return i;let r=/^(gray|sport)\.bin$/.test(t),s=t.includes("err"),a=t.startsWith("gray")?"gray":"sport",l=r?i:await n(a+".bin"),[o,c]=new Uint32Array(l,0,2),h=new ArrayBuffer(i.byteLength),u=new Uint8Array(i),d=0;function f(b,A,w=!1){let R=Gh(h,u,d,b,A,w);return d+=R.byteLength,R}r&&(new Uint8Array(h,0,16).set(u.subarray(0,16)),d=16,f(o,16));let p=t.endsWith("err3.bin"),_=s?p?l:await n(t.replace("err","")):null,m=p?16+32*o:0,g=null;for(let b=0;b<7;b++){let A=f(o,4),w=s?new Uint16Array(_,m+b*o*8,o*4):g;if(w)for(let R=0;R<A.length;R++)A[R]+=w[R];g=A}if(r&&f(c,1,!0),d!==i.byteLength)throw Error(t);return h}function r1(t){let e=new Map;function n(i){let r=e.get(i);return r||(r=t(i).then(s=>Vw(i,s,n)).catch(s=>{throw e.get(i)===r&&e.delete(i),s}),e.set(i,r)),r}return{request:n,cache:e}}var Hw=r1(t=>Ga(t+(t.endsWith(".json")?"":".pack"))),Ww=r1(async t=>{let e=(t.startsWith("gray")?"gray":"sport")+(t.match(/[1-4]/)?.[0]||3),n=await Xw(e);if(!n[t])throw Error("Missing "+t);return n[t]}),Vh=new Map;function Xw(t){return Vh.has(t)||Vh.set(t,Ga("lite/"+t+".pack","high").then(e=>{let n=new DataView(e).getUint32(0,!0),i=JSON.parse(i1.decode(new Uint8Array(e,4,n))),r=n+4,s={};for(let[a,l]of Object.entries(i))s[a]=new Uint8Array(e,r,l),r+=l;if(r!==e.byteLength)throw Error("Asset size");return s}).catch(e=>{throw Vh.delete(t),e})),Vh.get(t)}var Wf=["lite/Head.webp","lite/Body.webp"];function s1(t,e){Vf([...Wf,"lite/"+e+"3.pack",...t===3?[]:["lite/"+e+t+".pack"]])}async function Hh(t,e,n){let i=e+t,r=e+"err"+t,{request:s,cache:a}=n?Ww:Hw,l=[e+".bin",t===3?null:i+".bin",(t===3?e:i)+".contact",i+".json",r+".bin",r+".contact",r+".json"],o=await Promise.all(l.map(c=>c?s(c):null));if(!n)for(let c of a.keys())!l.includes(c)&&!["gray.bin","sport.bin"].includes(c)&&a.delete(c);return o}function Xf(){Vf([])}var qw=(t,e=0,n=1)=>Math.max(e,Math.min(t,n));function br(t,e){let n=qw(e)*6,i=Math.min(5,Math.floor(n)),r=n-i,s={};for(let[a,l]of Object.entries(t[i]))s[a]=l.map((o,c)=>{let h=t[i+1][a][c],u=t[i-1]?.[a][c]??2*o-h,d=t[i+2]?.[a][c]??2*h-o;return o+.5*r*(h-u+r*(2*u-5*o+4*h-d+r*(3*(o-h)+d-u)))});return s}function Cs(t,e){let n=br(t,e),i=r=>[r[0],-r[1]];return{s:i(n.shoulder),h:i(n.hip),k:i(n.rearKnee||n.knee),a:i(n.rearAnkle||n.ankle)}}async function a1(t){let e=new Oa({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0),e.outputColorSpace=Pn;let n=new bs,i=new In(24,1,3,16e3),r=new kh(i,t);r.rotateSpeed=.56,r.zoomSpeed=.88,r.minDistance=210,r.maxDistance=11700,r.zoomToCursor=!0,r.maxPolarAngle=Math.PI*.499,r.minPolarAngle=.014;let s=new Ho,a,l="",h={legArc:{value:0},correction:{value:0},mirror:{value:1},face:{value:null},body:{value:null},progress:{value:1},poseScale:{value:32},upright:{value:0}},u={otherContact:{value:null},errorMix:{value:0},mirror:h.mirror,contact:{value:null},progress:h.progress,mode:{value:3}};t1(n,u);let d=new _r(1860,1850,1,1);d.rotateY(Math.PI/2),d.translate(-.8,925,0);let f=new fn(d,new pn({uniforms:u,depthWrite:!1,transparent:!0,side:wn,vertexShader:`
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
 }`}));f.renderOrder=-2,n.add(f);let p,_=0,m=0,g="hero",b=1,A=0,w=!1,R=!1,M=null,x=!1,S=null,D=null,E=null,L,O=!0,P={value:0},C={value:0};function F(oe=0){let se=t.clientWidth,Le=t.clientHeight;if(M)return M[oe];if(!O)return[0,0,se,Le];let ze=_>=3&&se<645,we=ze?26:0;return ze?[0,oe*Le/2+we,se,Le/2-we]:[oe*se/2,0,se/2,Le]}function B(){if(!p||!t.clientWidth)return;let oe=[t.width,t.height,_,O,h.progress.value,P.value,h.mirror.value,...i.position.toArray(),...i.quaternion.toArray(),i.aspect,i.projectionMatrix.elements[8]].join(",");if(!M&&l===oe)return;l=oe;let se=t.width/t.clientWidth,Le=t.height/t.clientHeight;e.setScissorTest(!1),e.clear(),e.setScissorTest(!0);for(let ze=0;ze<=(O?1:0);ze++){let[we,ct,ht,ut]=F(ze),Qe=[Math.round(we*se),Math.round((t.clientHeight-ct-ut)*Le),Math.round(ht*se),Math.round(ut*Le)],Mt=ze===1&&_===2&&P.value>0&&P.value<1,bt=ze===1&&P.value<(Mt?.5:1),Tt=h.progress.value;Mt&&(h.progress.value=Math.abs(P.value*2-1)),C.value=Mt?0:P.value,p.visible=!bt,E.visible=bt,u.errorMix.value=bt?1-C.value:0,E.geometry.setAttribute("p0",bt&&C.value>0?p.geometry.getAttribute("p6"):L),e.setViewport(...Qe),e.setScissor(...Qe),e.render(n,i),h.progress.value=Tt}e.setScissorTest(!1),D?.()}let k=()=>{!x&&!R&&(R=!0,requestAnimationFrame(()=>{R=!1,B()}))};r.addEventListener("change",k);function q(oe="hero",se={}){if(!_)return;g=oe;let[Le,ze,we,ct,ht,ut]=O?[null,[250,806,.39,.116,1350,1970],[60,634,.185,.089,1490,1710],[277,256,-.19,.208,1590,760],[324,468,-.17,.19,1710,1160]][_]:[null,[195,770,1.016,.103,1740,1960],[24,626,.42,.125,1650,1640],[277,246,-.327,.372,1610,789],[350,272,-.236,.307,1750,853]][_],Qe=oe==="front",Mt=oe==="side",bt=oe==="far",Tt=O&&oe==="detail",Bt=[null,[463,144,617,387],[120,539,1210,1190],[345,255,989,685],[649,478,1050,1140]][_],Ut=se.yaw??(Qe?_<3?1.57:1.27:Tt?.045:Mt?0:bt?Math.PI-we:we),U=se.pitch??(Mt||Tt?.055:ct);r.target.set(se.x??(Tt?Bt[0]:Le),se.y??(Tt?Bt[1]:ze),se.z??0);let Et=(se.frame??(Tt?Math.max(Bt[3],Bt[2]/b):Math.max(ut,ht/b)))/(2*Math.tan(i.fov*Math.PI/360));i.position.set(Math.sin(Ut)*Math.cos(U),Math.sin(U),Math.cos(Ut)*Math.cos(U)).multiplyScalar(Et).add(r.target),r.update(),B()}function G(){let oe=t.clientWidth,se=t.clientHeight;if(!oe||!se)return;let Le=F();b=Le[2]/Le[3],t.parentElement.classList.toggle("stack",O&&Le[2]===oe),i.aspect=b,i.updateProjectionMatrix();let ze=Math.min(2,Math.max(1.4,devicePixelRatio),2050/oe,1660/se),we=Math.round(oe*ze),ct=Math.round(se*ze);(t.width!==we||t.height!==ct)&&(e.setSize(we,ct,!1),l=""),_&&!M&&q(g)}new ResizeObserver(G).observe(t),G(),t.addEventListener("webglcontextrestored",()=>{l="",k()}),t.addEventListener("dblclick",()=>{M||q()});let X=new Map;function re(oe){return X.has(oe)||X.set(oe,Promise.all((oe?Wf:["Head.webp","Body.webp"]).map(async se=>{let Le=await Ga(se,oe?"high":"low"),ze=URL.createObjectURL(new Blob([Le],{type:"image/webp"}));try{let we=await s.loadAsync(ze);return we.flipY=!1,we.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),we.needsUpdate=!0,we}finally{URL.revokeObjectURL(ze)}})).catch(se=>{throw X.delete(oe),se})),X.get(oe)}function ce(oe,se,Le,ze){let[we,ct,ht,ut,Qe,Mt,bt]=oe,Tt=[p,E],Bt=Uf(we,h,Le==="sport",ct),Ut=Uf(we,{...h,correction:C},Le==="sport",Qe);for(let U of["position","design","texInfo","facial","touch","bindPose"])Ut.geometry.setAttribute(U,Bt.geometry.getAttribute(U));if(Ut.geometry.setIndex(Bt.geometry.index),p){E.geometry.setAttribute("p0",L);for(let U of Tt)n.remove(U),U.geometry.dispose(),U.material.dispose();u.contact.value.dispose(),u.otherContact.value.dispose()}return h.face.value=se[0],h.body.value=se[1],u.otherContact.value=Ff(Mt),u.contact.value=Ff(ht),p=Bt,E=Ut,n.add(Ut,Bt),L=Ut.geometry.getAttribute("p0"),ut.bad=bt,t.dataset.quality=ze,l="",ut}let Be=0,Y="",Q=document.createElement("button");Q.type="button",Q.className="quality-note",Q.hidden=!0,Q.setAttribute("aria-live","polite"),t.parentElement.append(Q);function ge(oe){Q.hidden=!1,Q.disabled=!oe,Q.onclick=oe||null,Q.textContent=oe?"\u91CD\u8BD5\u9AD8\u6E05":"\u9AD8\u6E05\u52A0\u8F7D\u4E2D"}async function Pe(oe,se,Le=1,ze=!1){let we=++A,ct=se+oe;if(clearTimeout(Be),Q.hidden=!0,!(m===ct&&p)){s1(oe,se);let ut=Y!==ct,Qe;try{Qe=await Promise.all([Hh(oe,se,ut),re(ut)])}catch{if(we!==A)return;ut=!ut,Xf(),Qe=await Promise.all([Hh(oe,se,ut),re(ut)])}if(we!==A)return;Xf(),a=ce(...Qe,se,ut?"lite":"full")}if(P.value=0,C.value=0,h.legArc.value=oe===4?.3347:0,u.mode.value=oe,h.mirror.value=ze?-1:1,h.poseScale.value=oe===3?32:16,h.upright.value=+(oe<3),h.progress.value=Le,f.visible=oe===1,(_!==oe||w!==ze)&&(_=oe,w=ze,g="hero",G()),m=ct,t.dataset.quality==="lite"){ge();let ut=async()=>{if(we===A&&ge(),we===A)try{let[Qe,Mt]=await Promise.all([Hh(oe,se,!1),re(!1)]);if(we!==A)return;requestAnimationFrame(()=>{we===A&&(ce(Qe,Mt,se,"full"),Y=ct,Q.hidden=!0,Q.onclick=null,B())})}catch(Qe){we===A&&(ge(ut),console.warn("\u9AD8\u6E05\u8D44\u6E90\u672A\u8F7D\u5165\uFF0C\u7EE7\u7EED\u4F7F\u7528\u53EF\u4EA4\u4E92\u6A21\u578B\u3002",Qe.message))}};requestAnimationFrame(()=>requestAnimationFrame(()=>{we===A&&(Be=setTimeout(ut,700))}))}return a}function _e({boxes:oe,pose:se,u:Le,r:ze=0,hand:we=!1,shift:ct=0}){M=oe,O=oe.length===2,b=oe[0][2]/oe[0][3],i.aspect=b,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=-ct,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let[ht,ut,Qe,Mt,bt,Tt]=se,Ut=Math.max(Tt,bt/b)/(2*Math.tan(i.fov*Math.PI/360)),U=i.position.clone().sub(r.target),Tn=we&&S?U.length()/S:1;S=Ut,r.target.set(ht,ut,0),we||U.set(Math.sin(Qe)*Math.cos(Mt),Math.sin(Mt),Math.cos(Qe)*Math.cos(Mt)),i.position.copy(U.normalize().multiplyScalar(Ut*Tn)).add(r.target),x=!0,r.update(),x=!1,h.progress.value=Le,P.value=ze,B()}function je(oe,se){let Le=i.position.distanceTo(r.target);i.position.set(Math.sin(oe)*Math.cos(se),Math.sin(se),Math.cos(oe)*Math.cos(se)).multiplyScalar(Le).add(r.target),x=!0,r.update(),x=!1,B()}return{set:Pe,focus:q,resize:G,rect:F,shoot:_e,guide:je,angles:()=>[r.getAzimuthalAngle(),Math.PI/2-r.getPolarAngle()],dual(oe){O=oe,g="hero",G()},fix(oe){P.value=oe,B()},overlay(oe){D=oe},project(oe,se=0){let Le=new z(...oe);Le.z*=h.mirror.value,Le.project(i);let[ze,we,ct,ht]=F(se);return[ze+(Le.x+1)*ct/2,we+(1-Le.y)*ht/2]},show(oe){h.progress.value=oe,B()},zoom(oe){i.position.sub(r.target).multiplyScalar(oe).clampLength(210,11700).add(r.target),r.update(),B()},turn(oe){i.position.sub(r.target).applyAxisAngle(new z(0,1,0),oe).add(r.target),r.update(),B()}}}var $f=[null,{q:"\u8E72\u4E0B\u65F6\uFF0C\u811A\u8DDF\u8FD8\u8D34\u5730\u5417\uFF1F",good:"\u811A\u8DDF\u8E29\u7A33",bad:"\u811A\u8DDF\u62AC\u8D77",fault:"\u5F80\u4E0B\u8E72\u65F6\uFF0C\u811A\u8DDF\u79BB\u5730\u4E86\u3002",why:"\u53EA\u5269\u524D\u811A\u638C\u6491\u7740\uFF0C\u811A\u4E0B\u66F4\u96BE\u7A33\u4F4F\u3002",how:"\u5148\u8E72\u6D45\u4E00\u70B9\uFF0C\u811A\u8DDF\u4E5F\u8E29\u5B9E\uFF0C\u518D\u6162\u6162\u5F80\u4E0B\u3002"},{q:"\u5F80\u524D\u9001\u7684\u662F\u9ACB\uFF0C\u8FD8\u662F\u80A9\uFF1F",good:"\u4E0A\u8EAB\u76F4\uFF0C\u9ACB\u524D\u79FB",bad:"\u53EA\u5F2F\u8170\uFF0C\u9ACB\u6CA1\u52A8",fault:"\u80A9\u5F80\u524D\u63A2\uFF0C\u9ACB\u8FD8\u505C\u5728\u540E\u819D\u4E0A\u65B9\u3002",why:"\u8170\u5F2F\u4E86\uFF0C\u540E\u817F\u6839\u524D\u4FA7\u5374\u6CA1\u600E\u4E48\u62C9\u5F00\u3002",how:"\u7ACB\u76F4\u4E0A\u8EAB\uFF0C\u540E\u819D\u4E0D\u52A8\uFF0C\u8170\u5E26\u6263\u5F80\u524D\u9001\u3002"},{q:"\u81C0\u6865\uFF0C\u62AC\u5F97\u8D8A\u9AD8\u8D8A\u597D\u5417\uFF1F",good:"\u80A9\u3001\u9ACB\u3001\u819D\u6210\u7EBF",bad:"\u8FC7\u5EA6\u9876\u8170",fault:"\u9ACB\u5DF2\u7ECF\u62AC\u591F\u4E86\uFF0C\u8170\u8FD8\u5728\u5F80\u4E0A\u62F1\u3002",why:"\u7528\u8170\u9876\u8D77\u6765\uFF0C\u81C0\u90E8\u672A\u5FC5\u66F4\u7528\u529B\u3002",how:"\u811A\u638C\u8E29\u7A33\uFF0C\u6536\u7D27\u81C0\u90E8\u3002\u80A9\u3001\u9ACB\u3001\u819D\u5927\u81F4\u6210\u7EBF\u5C31\u505C\u3002"},{q:"\u62AC\u5230\u54EA\u513F\uFF0C\u5C0F\u817F\u521A\u597D\u653E\u5E73\uFF1F",good:"\u5C0F\u817F\u63A5\u8FD1\u6C34\u5E73",bad:"\u811A\u8E1D\u62AC\u592A\u9AD8",fault:"\u5230\u9876\u65F6\u819D\u76D6\u4F38\u5F97\u592A\u5F00\uFF0C\u811A\u8E1D\u9AD8\u8FC7\u819D\u76D6\u3002",why:"\u8FD9\u91CC\u7EC3\u7684\u662F\u5C48\u819D\u505C\u7A33\uFF0C\u811A\u62AC\u5F97\u9AD8\u53CD\u800C\u504F\u79BB\u76EE\u6807\u3002",how:"\u5927\u817F\u671D\u4E0A\uFF0C\u5C0F\u817F\u63A5\u8FD1\u6C34\u5E73\u3002\u521D\u5B66\u53EF\u5355\u817F\u4EA4\u66FF\u3002"}],$w=(t,e,n)=>t.map((i,r)=>i+(e[r]-i)*n),Wh=t=>document.getElementById(t),qf=[0,.095,.21,.85,.755];function al(t,e,n){let i=$f[t],r=n>=.999,s=e<.008,a=!n&&e<qf[t],l=(o,c)=>{Wh(o).textContent!==c&&(Wh(o).textContent=c)};l("leftTitle",(e<.928?"\u76EE\u6807 \xB7 ":"\u6B63\u786E \xB7 ")+i.good),l("rightTitle",r?"\u5DF2\u8C03\u6574 \xB7 "+i.good:s?"\u540C\u4E00\u8D77\u52BF":a?[null,"\u770B\u811A\u8DDF","\u770B\u80A9\u548C\u9ACB","\u7559\u610F\u9ACB\u90E8\u9AD8\u5EA6","\u7559\u610F\u811A\u8E1D\u9AD8\u5EA6"][t]:n>0?t===2?n<.5?"\u5148\u7ACB\u76F4\u4E0A\u8EAB":"\u518D\u628A\u9ACB\u5F80\u524D\u9001":"\u8C03\u6574\u4E2D\u2026":"\u9519\u8BEF \xB7 "+i.bad),l("sign",r?"\u2713":s?"\uFF1D":a?"\xB7":n>0?"\u2192":"\xD7"),Wh("badgeR").classList.toggle("ok",r),Wh("badgeR").classList.toggle("start",a)}function o1(t,e,n,i,r,s){let a=br(n,r),l=br(n.bad,r);i===1&&(a.heel=n.bad[0].heel);for(let o=0;o<2;o++){let A=function(E,L=!1){t.beginPath(),E.map(_).forEach(([O,P],C)=>C?t.lineTo(O,P):t.moveTo(O,P)),t.setLineDash(L?[5,5]:[]),t.strokeStyle="#FFFFFFCF",t.lineWidth=(L?3.3:4.6)*b,t.stroke(),t.strokeStyle=L?"#32443ed9":m,t.lineWidth=(L?1.45:2.5)*b,t.stroke(),t.setLineDash([])},w=function(E,L=4){let[O,P]=_(E);t.beginPath(),t.arc(O,P,L*b,0,Math.PI*2),t.fillStyle=m,t.fill(),t.strokeStyle="white",t.lineWidth=1.55,t.stroke()},R=function(E,L=16){let[O,P]=_(E);t.beginPath(),t.arc(O,P,L*b,0,Math.PI*2),t.fillStyle=g,t.fill(),t.lineWidth=2*b,t.strokeStyle=m,t.stroke()},[c,h,u,d]=e.rect(o),f=o&&i===2&&s>0&&s<1?br(s<.5?n.bad:n,Math.abs(s*2-1)):null,p=E=>f?f[E]:o?$w(l[E],a[E],s):a[E],_=E=>e.project(E,o),m=o&&s<.98?r>=qf[i]?"#d55038":"#637870":"#008565",g=o&&s<.98?r>=qf[i]?"#ee6e4e30":"#52675d24":"#00ac8130",b=Math.max(.74,Math.min(1.08,u/455,d/250));t.save(),t.beginPath(),t.rect(c,h,u,d),t.clip(),t.lineCap="round",t.lineJoin="round";let M=p("ankle"),x=p("knee"),S=p("hip"),D=p("shoulder");if(o&&i===4&&s>0&&s<1&&(M[0]-=(a.ankle[1]-l.ankle[1])*.3347*s*(1-s),M[1]+=(a.ankle[0]-l.ankle[0])*.3347*s*(1-s)),i===1){let E=p("heel"),L=[E[0],1,E[2]];A([[276,1,93],[666,1,93]],!0),E[1]>5&&A([L,E]),R(E,15),w(E,4.6)}else if(i===2){let L=[S[0],S[1],-85],O=[D[0],D[1],-85],P=p("rearKnee");A([[P[0],P[1],P[2]],[P[0],580,P[2]]],!0),A([[S[0],S[1],-85],[S[0],1020,-85]],!0),A([P,L,O]),w(P),w(O),R(L),w(L)}else if(i===3){let E=[...D],L=[...x];E[2]=L[2]=S[2],r>.72&&A([E,L],!0),A([E,S,L]),w(E),w(L),R(S,15),w(S)}else r>.6&&A([[x[0]-42,x[1],x[2]],[x[0]+466,x[1],x[2]]],!0),A([S,x,M]),w(S),w(x),R(M,15),w(M);t.restore()}}var h1=180/Math.PI,ol=(t,e)=>[t[0]-e[0],t[1]-e[1]],u1=t=>Math.hypot(...t),Ci=(t,e)=>u1(ol(t,e)),Yw=t=>t.map(e=>e/Math.max(1e-7,u1(t))),jw=(t,e)=>t[0]*e[1]-t[1]*e[0],d1=(t,e)=>t[0]*e[0]+t[1]*e[1],Yf=(t,e,n)=>{let i=ol(t,e),r=ol(n,e);return Math.atan2(Math.abs(jw(i,r)),d1(i,r))*h1},l1=(t,e)=>{let[n,i]=ol(t,e);return Math.atan2(Math.abs(i),Math.abs(n))*h1},Kw=[11,23,25,27],Zw=[null,3,2,0,1],ll=[null,{name:"\u9760\u5899\u534A\u8E72",peak:"\u4E0B\u8E72\u6700\u6DF1",metric:"\u819D\u5173\u8282\u5939\u89D2",hint:"\u4FA7\u5BF9\u955C\u5934\uFF0C\u9732\u51FA\u80A9\u3001\u9ACB\u3001\u819D\u548C\u811A\u8E1D\u3002",focus:"\u770B\u4E0B\u8E72\u65F6\u819D\u76D6\u7684\u5F2F\u66F2\u5E45\u5EA6\u3002",measure:([t,e,n,i])=>Yf(e,n,i),rank:([t,e,n,i])=>-Yf(e,n,i)},{name:"\u534A\u8DEA\u62C9\u4F38",peak:"\u9ACB\u524D\u79FB\u6700\u591A",metric:"\u540E\u817F\u5927\u817F\u4E0E\u7AD6\u76F4\u7EBF\u5939\u89D2",hint:"\u4ECE\u8DEA\u5730\u4E00\u4FA7\u62CD\uFF0C\u540E\u819D\u548C\u540E\u811A\u90FD\u8981\u5165\u955C\u3002",focus:"\u5BF9\u9F50\u540E\u819D\uFF0C\u89C2\u5BDF\u9ACB\u90E8\u5411\u524D\u79FB\u52A8\u7684\u5E45\u5EA6\u3002",measure:([t,e,n])=>90-l1(e,n),rank:([t,e,n],i)=>i*(e[0]-n[0])/Ci(e,n)},{name:"\u81C0\u6865",peak:"\u62AC\u9ACB\u6700\u9AD8",metric:"\u80A9\u3001\u9ACB\u3001\u819D\u5939\u89D2",hint:"\u624B\u673A\u6A2A\u653E\uFF0C\u4ECE\u4FA7\u9762\u62CD\u5168\u80A9\u3001\u9ACB\u3001\u819D\u548C\u811A\u8E1D\u3002",focus:"\u5BF9\u9F50\u80A9\u90E8\uFF0C\u770B\u770B\u9ACB\u70B9\u4E0E\u80A9\u819D\u8FDE\u7EBF\u7684\u8DDD\u79BB\u3002",measure:([t,e,n])=>Yf(t,e,n),rank:([t,e,n])=>(t[1]-e[1])/Ci(e,t)},{name:"\u4EF0\u5367\u5C48\u819D\u62AC\u817F",peak:"\u62AC\u817F\u6700\u9AD8",metric:"\u5C0F\u817F\u4E0E\u6C34\u5E73\u7EBF\u5939\u89D2",hint:"\u62CD\u6444\u8EAB\u4F53\u4FA7\u9762\uFF0C\u786E\u4FDD\u53CC\u811A\u62AC\u8D77\u65F6\u4E5F\u5728\u753B\u9762\u91CC\u3002",focus:"\u5BF9\u9F50\u9ACB\u90E8\uFF0C\u770B\u770B\u5C0F\u817F\u548C\u5730\u9762\u662F\u5426\u5E73\u884C\u3002",measure:([t,e,n,i])=>l1(n,i),rank:([t,e,n,i])=>(e[1]-i[1])/(Ci(e,n)+Ci(n,i))}];function f1(t,e,n,i){let r=Math.min(n,i)*.035,s=null;for(let a of[0,1]){let l=Kw.map(b=>e[b+a]);if(l.some(b=>!b||!Number.isFinite(b.x+b.y)||b.x<0||b.x>n||b.y<0||b.y>i))continue;let o=l.map(b=>b.visibility??0),c=Math.min(...o)*.55+o.reduce((b,A)=>b+A,0)*.45/4;if(Math.min(...o)<.4||c<.55)continue;let h=l.map(b=>[b.x,b.y]),[u,d,f,p]=h,_=[Ci(u,d),Ci(d,f),Ci(f,p)];if(Math.min(..._)<r||Math.max(..._)>Math.min(..._)*3.2)continue;let m=e[12-a];if(m?.visibility>.62&&Ci(u,[m.x,m.y])>_[0]*.76||t<=2&&d[1]-u[1]<_[0]*.7||t===1&&p[1]-f[1]<_[2]*.4||t>=3&&Math.abs(u[0]-d[0])<_[0]*.7||t===3&&(p[1]-f[1]<_[2]*.54||Math.abs(u[1]-p[1])>_[0]*.6)||t===4&&(Math.abs(u[1]-d[1])>_[0]*.48||d[1]-f[1]<_[1]*.25))continue;let g;if(t===1){let b=e[29+a],A=e[31+a],w=b?.visibility>.5&&A?.visibility>.5?A.x-b.x:0;g=Math.sign(Math.abs(w)>r*.3?w:p[0]-d[0]||f[0]-d[0])||1}else if(t===2){if(p[1]>f[1]+Ci(f,p)*.29||f[1]<d[1]+.55*Ci(d,f))continue;g=Math.sign(d[0]-p[0])||1}else g=Math.sign(d[0]-u[0])||1;(!s||c>s.quality)&&(s={pose:h,dir:g,quality:c,side:a,score:ll[t].rank(h,g)})}return s}function c1(t,e=1){return t.slice(1).map((n,i)=>{let[r,s]=Yw(ol(n,t[i]));return[r*e,s]})}function p1(t,e){let n=Array.from({length:101},(a,l)=>{let{s:o,h:c,k:h,a:u}=e(l/100),d=[o,c,h,u];return{chain:d,axes:c1(d)}}),i=[null,[.35,1,.65],[.65,1,.15],[1,1,.35],[.25,1,.9]][t];function r({pose:a,dir:l}){let o=c1(a,l),c=1/0,h=0;return n.forEach(({axes:u},d)=>{let f=o.reduce((p,_,m)=>p+(1-d1(_,u[m]))*i[m],0);f<c&&(c=f,h=d)}),h}function s({pose:a,dir:l},o){let{axes:c}=n[o],h=Zw[t],u=[];u[h]=a[h].slice();for(let d of[-1,1])for(let f=h;f+d>=0&&f+d<a.length;f+=d){let p=f+d,[_,m]=c[Math.min(f,p)],g=Ci(a[f],a[p]);u[p]=[u[f][0]+_*d*g*l,u[f][1]+m*d*g]}return u}return{match:r,project:s}}var Ka=typeof self<"u"?self:{};function Ux(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Ka,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function Dt(t,e){t=t.split(".");for(var n,i=Ka;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function Ps(){throw Error("Invalid UTF8")}function m1(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var jf,Jw,Xh=void 0,Qw=typeof TextDecoder<"u",eE=typeof TextEncoder<"u";function Fx(t){if(eE)t=(Jw||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}var g1=Ux(748402147,!0),tE=Ux(1904398745,!1);function x1(){var t=Ka.navigator;return t&&(t=t.userAgent)?t:""}function Au(t){return Au[" "](t),t}Au[" "]=function(){};var Ox={},pl=null;function nE(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),r=0;return(function(s,a){function l(c){for(;o<s.length;){let h=s.charAt(o++),u=pl[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}kx();for(var o=0;;){let c=l(-1),h=l(0),u=l(64),d=l(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,function(s){i[r++]=s}),r!==n?i.subarray(0,r):i}function kx(){if(!pl){pl={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));Ox[n]=i;for(let r=0;r<i.length;r++){let s=i[r];pl[s]===void 0&&(pl[s]=r)}}}}var iE=typeof Uint8Array<"u",Bx=!(x1().indexOf("Trident")!=-1||x1().indexOf("MSIE")!=-1)&&typeof btoa=="function",_1=/[-_.]/g,rE={"-":"+",_:"/",".":"="};function sE(t){return rE[t]||""}function zx(t){if(!Bx)return nE(t);t=_1.test(t)?t.replace(_1,sE):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Pp(t){return iE&&t!=null&&t instanceof Uint8Array}var Za={};function Ip(t){Gx(Za);var e=t.h;return(e=e==null||Pp(e)?e:typeof e=="string"?zx(e):null)==null?e:t.h=e}var aE,er=class{j(){return new Uint8Array(Ip(this)||0)}constructor(t,e){if(Gx(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function Bs(){return aE||=new er(null,Za)}function Gx(t){if(t!==Za)throw Error("illegal external caller")}function Vx(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var oE=void 0;function yl(t){return Vx(t=Error(t),"warning"),t}function Ja(t,e){if(t!=null){var n=oE??={},i=n[t]||0;i>=e||(n[t]=i+1,Vx(t=Error(),"incident"),(function(r){Ka.setTimeout(()=>{throw r},0)})(t))}}function Hs(){return typeof BigInt=="function"}var so=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Lr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var as,lE=Lr("jas",void 0,!0),v1=Lr(void 0,"0di"),cl=Lr(void 0,"1oa"),tr=Lr(void 0,Symbol()),cE=Lr(void 0,"0ub"),hE=Lr(void 0,"0ubs"),sp=Lr(void 0,"0ubsb"),uE=Lr(void 0,"0actk"),Hx=Lr("m_m","Oa",!0),Wx={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},Xx=Object.defineProperties,Ce=so?lE:"Fa",y1=[];function El(t,e){so||Ce in t||Xx(t,Wx),t[Ce]|=e}function tn(t,e){so||Ce in t||Xx(t,Wx),t[Ce]=e}function ao(t){return El(t,34),t}function bl(t){return El(t,8192),t}function Lp(t,e){return 2&e&&(t|=2),1|t}tn(y1,7),as=Object.freeze(y1);var qx={};function Qa(t){return t!=null&&t[Hx]===qx}function Un(t,e){return e===void 0?t.j!==zs&&!!(2&t.B[Ce]):!!(2&e)&&t.j!==zs}var zs={};function Tu(t,e){if(t!=null){if(typeof t=="string")t=t?new er(t,Za):Bs();else if(!(t instanceof er))if(Pp(t))t=t.length?new er(new Uint8Array(t),Za):Bs();else{if(!e)throw Error();t=void 0}}return t}var ru=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};function $x(t,e,n){var i,r=128&e?0:-1,s=t.length;(i=!!s)&&(i=(i=t[s-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=s+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-r,t[e]);if(i){t=t[s-1];for(let l in t)!isNaN(l)&&n(+l,t[l])}}Object.freeze({});var dE={};function os(t){return 128&t?dE:void 0}function Ru(t){return t.Na=!0,t}var fE=Ru(t=>typeof t=="number"),b1=Ru(t=>typeof t=="string"),pE=Ru(t=>typeof t=="boolean"),Cu=typeof Ka.BigInt=="function"&&typeof Ka.BigInt(0)=="bigint";function Ht(t){var e=t;if(b1(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(fE(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Cu?BigInt(t):t=pE(t)?t?"1":"0":b1(t)?t.trim()||"0":String(t)}var ap=Ru(t=>Cu?t>=gE&&t<=_E:t[0]==="-"?S1(t,mE):S1(t,xE)),mE=Number.MIN_SAFE_INTEGER.toString(),gE=Cu?BigInt(Number.MIN_SAFE_INTEGER):void 0,xE=Number.MAX_SAFE_INTEGER.toString(),_E=Cu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function S1(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}var Yx,vE=typeof Uint8Array.prototype.slice=="function";function Ws(t,e,n){var i=t<0;i&&(t=0-t);var r=t>>>0;return t=(t-r)/4294967296>>>0,i?Np(r,t,e,n):e.call(n,r,t)}function Dp(t){var e=Yx||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function jx(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:Gs(t,e)}function yE(t,e){return Ht(Hs()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):Gs(t,e))}function bE(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=jx(t,e))=="number"?n?-t:t:n?"-"+t:t}function Kx(t,e){return Hs()?Ht(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Ht(Pu(t,e))}function Gs(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Hs()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+M1(n)+M1(t));return n}function M1(t){return t=String(t),"0000000".slice(t.length)+t}function Pu(t,e){return 2147483648&e?Hs()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+Np(t,e,Gs):Gs(t,e)}function Xs(t,e,n){if(t.length<16)return Ws(Number(t),e,n);if(Hs())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),r=0,s=0,a=t.length;for(let l=0+i,o=(a-i)%6+i;o<=a;l=o,o+=6)s*=1e6,(r=1e6*r+Number(t.slice(l,o)))>=4294967296&&(s+=Math.trunc(r/4294967296),r>>>=0),s>>>=0;return i?Np(r,s,e,n):e.call(n,r,s)}function Np(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function Pi(t){return Array.prototype.slice.call(t)}function Zx(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}var Ds=typeof BigInt=="function"?BigInt.asIntN:void 0,ml=typeof BigInt=="function"?BigInt.asUintN:void 0,Ii=Number.isSafeInteger,Al=Number.isFinite,ls=Math.trunc,SE=Ht(0);function op(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function ri(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function su(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var ME=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function oo(t){switch(typeof t){case"bigint":return!0;case"number":return Al(t);case"string":return ME.test(t);default:return!1}}function Cr(t){if(t!=null){if(!Al(t))throw yl("enum");t|=0}return t}function qs(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Al(t)?0|t:void 0}function Jx(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Al(t)?t>>>0:void 0}function Qx(t,e){if(e??=1024,!oo(t))throw yl("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return au(t);case"bigint":return String(Ds(64,t));default:return lp(t)}case 1024:switch(n){case"string":return i_(t);case"bigint":return Ht(Ds(64,t));default:return Ht(Ii(t)?t:lp(t))}case 0:switch(n){case"string":return au(t);case"bigint":return Ht(Ds(64,t));default:return Up(t)}default:return Zx(e)}}function Kf(t){return t==null?t:Qx(t)}function e_(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function t_(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Up(t){return t=ls(t),Ii(t)?t:Ws(t,bE)}function n_(t){return(t=ls(t))>=0&&Ii(t)?t:Ws(t,jx)}function lp(t){return t=ls(t),Ii(t)?String(t):Ws(t,Pu)}function w1(t){return(t=ls(t))>=0&&Ii(t)?String(t):Ws(t,Gs)}function au(t){var e=ls(Number(t));return Ii(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t_(t)?t:Xs(t,Pu))}function i_(t){var e=ls(Number(t));return Ii(e)?Ht(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Hs()?Ht(Ds(64,BigInt(t))):Ht(t_(t)?t:Xs(t,Pu)))}function cp(t){var e=ls(Number(t));return Ii(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),e_(t)?t:Xs(t,Gs))}function ou(t){var e=typeof t;return t==null?t:e==="bigint"?Ht(Ds(64,t)):oo(t)?e==="string"?i_(t):Ht(Ii(t)?t:lp(t)):void 0}function Fp(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Ht(Ds(64,t));if(oo(t)){if(e==="string")return au(t);if(e==="number")return Up(t)}}function r_(t){if(t==null||typeof t=="string"||t instanceof er)return t}function s_(t){if(typeof t!="string")throw Error();return t}function Ar(t){if(t!=null&&typeof t!="string")throw Error();return t}function _n(t){return t==null||typeof t=="string"?t:void 0}function Op(t,e,n,i){return Qa(t)?t:Array.isArray(t)?((i=(n=0|t[Ce])|32&i|2&i)!==n&&tn(t,i),new e(t)):(n?2&i?((t=e[v1])||(ao((t=new e).B),t=e[v1]=t),e=t):e=new e:e=void 0,e)}function wE(t,e,n){return e?Qx(t,1024):ou(t)??(n?SE:void 0)}function EE(t){return t}var AE={},TE=(function(){try{return Au(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),xl=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},RE=TE?(Object.setPrototypeOf(xl.prototype,Map.prototype),Object.defineProperties(xl.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),xl):class extends Map{constructor(){super()}};function E1(t){return t}function Zf(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var CE,Pr=class extends RE{constructor(t,e,n=E1,i=E1){super(),this.N=0|t[Ce],this.P=e,this.aa=n,this.pa=this.P?PE:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),l=s[1];e?l===void 0&&(l=null):l=i(s[1],!1,!0,void 0,void 0,this.N),super.set(a,l)}}da(t){return bl(Array.from(super.entries(),t))}clear(){Zf(this),super.clear()}delete(t){return Zf(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new ru(t,IE,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new ru(t,Pr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,r)=>{t.call(e,r.get(i),i,r)}):super.forEach(t,e)}set(t,e){return Zf(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function PE(t,e,n,i,r,s){return t=Op(t,i,n,s),r&&(t=Bp(t)),t}function IE(t){return[t,this.get(t)]}function A1(){return CE||=new Pr(ao([]),void 0,void 0,void 0,AE)}function Iu(t){return tr?t[tr]:void 0}function lu(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}Pr.prototype.toJSON=void 0;var LE,DE,NE,hp=class{};function UE(t,e){e<100||Ja(hE,1)}function Lu(t,e,n,i){var r=i!==void 0;i=!!i;var s,a=tr;!r&&so&&a&&(s=t[a])&&lu(s,UE),a=[];var l=t.length;s=4294967295;var o=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=l&&t[l-1];u!=null&&typeof u=="object"&&u.constructor===Object?s=--l:u=void 0,!c||128&e||r||(o=!0,s=(LE??EE)(s-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<l;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(c&&d>=s){let p=d-h;(e??={})[p]=f}else a[d]=f}if(u)for(let f in u){if((l=u[f])==null||(l=n(l,i))==null)continue;let p;d=+f,c&&!Number.isNaN(d)&&(p=d+h)<s?a[p]=l:(e??={})[f]=l}return e&&(o?a.push(e):a[s]=e),r&&(n=tr)&&(t=Iu(t))&&t instanceof hp&&(a[n]=(function(f){var p=new hp;return lu(f,(_,m,g)=>{p[m]=Pi(g)}),p.h=f.h,p})(t)),a}function FE(t){return t[0]=Sl(t[0]),t[1]=Sl(t[1]),t}function Sl(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return ap(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Ce];return t.length===0&&1&e?void 0:Lu(t,e,Sl)}if(Qa(t))return a_(t);if(t instanceof er){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(Bx){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),kx(),n=Ox[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var s=e[c],a=e[c+1],l=e[c+2],o=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|l>>6],l=n[63&l],i[h++]=o+s+a+l}switch(o=0,l=r,e.length-c){case 2:l=n[(15&(o=e[c+1]))<<2]||r;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|o>>4]+l+r}e=i.join("")}t=t.h=e}return t}return t instanceof Pr?t=t.size!==0?t.da(FE):void 0:void 0}return t}function a_(t){return Lu(t=t.B,0|t[Ce],Sl)}function Ns(t,e){return o_(t,e[0],e[1])}function o_(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Ce],g1&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(g1)throw Error("carr");Ja(uE,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&tn(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let o=n[a];if(o!=null&&typeof o=="object"&&o.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var l in o)(s=+l)<a&&(n[s+e]=o[l],delete o[l]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((l=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&l)<<14}}}return tn(t,64|r|i),t}function OE(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Ce];return t.length===0&&1&n?void 0:T1(t,n,e)}if(Qa(t))return R1(t);if(t instanceof Pr){if(2&(e=t.N))return t;if(!t.size)return;if(n=ao(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:Qa(r)?R1(r):Array.isArray(r)?T1(r,0|r[Ce],!!(32&e)):void 0,i[1]=r}return n}return t instanceof er?t:void 0}function T1(t,e,n){return 2&e||(!n||4096&e||16&e?t=lo(t,e,!1,n&&!(16&e)):(El(t,34),4&e&&Object.freeze(t))),t}function kp(t,e,n){return t=new t.constructor(e),n&&(t.j=zs),t.o=zs,t}function R1(t){var e=t.B,n=0|e[Ce];return Un(t,n)?t:zp(t,e,n)?kp(t,e):lo(e,n)}function l_(t){var e=t.B,n=0|e[Ce];return zp(t,e,n)?kp(t,e,!0):new t.constructor(lo(e,n,!1))}function lo(t,e,n,i){return i??=!!(34&e),t=Lu(t,e,OE,i),i=32,n&&(i|=2),tn(t,e=16769217&e|i),t}function Bp(t){var e=t.B,n=0|e[Ce];return Un(t,n)?zp(t,e,n)?kp(t,e,!0):new t.constructor(lo(e,n,!1)):t}function co(t){if(t.j!==zs)return!1;var e=t.B;return El(e=lo(e,0|e[Ce]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function $s(t){if(!co(t)&&Un(t,0|t.B[Ce]))throw Error()}function cs(t,e){e===void 0&&(e=0|t[Ce]),32&e&&!(4096&e)&&tn(t,4096|e)}function zp(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(tn(e,2|n),t.j=zs,!0)}var c_=Ht(0),ts={};function Ot(t,e,n,i){if((e=nr(t.B,e,void 0,i))!==null||n&&t.o!==zs)return e}function nr(t,e,n,i){if(e===-1)return null;var r=e+(n?0:-1),s=t.length-1;if(!(s<1+(n?0:-1))){if(r>=s){var a=t[s];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var l=!0}else{if(r!==s)return;n=a}}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return l?a[e]=i:t[r]=i,i}return n}}function Ze(t,e,n,i){$s(t);var r=t.B;return en(r,0|r[Ce],e,n,i),t}function en(t,e,n,i,r){var s=n+(r?0:-1),a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let l=t[a];if(l!=null&&typeof l=="object"&&l.constructor===Object)return l[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Ce])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function h_(t,e){return Qa(t=nr(t.B,e))||Array.isArray(t)}function u_(t,e,n){return h_(t,e=m_(t,n)===e?e:-1)}function Is(t,e,n,i,r){var s=t.B,a=0|s[Ce];i=i&&i!==4?i!==1&&(t?Un(t,a):2&a)?1:i:4,r=!!r||i===3,i===2&&co(t)&&(a=0|(s=t.B)[Ce]);var l=(t=Gp(s,e))===as?7:0|t[Ce],o=Lp(l,a),c=!(4&o);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&o|4,o=n&=-1025,o&=-4097}return o!==l&&(tn(t,o),2&o&&Object.freeze(t)),d_(t,o,s,a,e,i,c,r)}function d_(t,e,n,i,r,s,a,l){var o=e,c=eo(e);return c&&s===2&&(t=Pi(t),o=0,e=Us(e,i),i=en(n,i,r,t),c=!1),c||(s===1||s===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==o&&tn(t,e),Object.freeze(t)):(l||(e|=16),e!==o&&tn(t,e))),2&e||!(4096&e||16&e)||cs(n,i),t}function Gp(t,e,n){return t=nr(t,e,n),Array.isArray(t)?t:as}function eo(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function f_(t){return Tu(t,!0)}function p_(t){t=Pi(t);for(let e=0;e<t.length;e++){let n=t[e]=Pi(t[e]);Array.isArray(n[1])&&(n[1]=ao(n[1]))}return bl(t)}function Xa(t,e,n,i){$s(t),en(t=t.B,0|t[Ce],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function hs(t,e,n){if(2&e)throw Error();var i=os(e),r=Gp(t,n,i),s=r===as?7:0|r[Ce],a=Lp(s,e);return(2&a||eo(a)||16&a)&&(a===s||eo(a)||tn(r,a),r=Pi(r),s=0,a=Us(a,e),en(t,e,n,r,i)),(a&=-1549)!==s&&tn(r,a),r}function m_(t,e){return Hp(Vp(t=t.B),t,void 0,e)}function Vp(t){if(so)return t[cl]??(t[cl]=new Map);if(cl in t)return t[cl];var e=new Map;return Object.defineProperty(t,cl,{value:e}),e}function g_(t,e,n,i,r){var s=Vp(t),a=Hp(s,t,e,n,r);return a!==i&&(a&&(e=en(t,e,a,void 0,r)),s.set(n,i)),e}function Hp(t,e,n,i,r){var s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let l=i[a];nr(e,l,r)!=null&&(s!==0&&(n=en(e,n,s,void 0,r)),s=l)}return t.set(i,s),s}function Wp(t,e,n){var i=0|t[Ce],r=os(i),s=nr(t,n,r);if(Qa(s)){if(!Un(s))return co(s),s.B;var a=s.B}else Array.isArray(s)&&(a=s,2&i&&ao(a));if(a){let l=0|a[Ce];2&l&&(a=lo(a,l))}return(a=Ns(a,e))!==s&&en(t,i,n,a,r),a}function kE(t,e,n,i,r){var s=!1;if(i=(function(a,l,o,c){return nr(a,l,o,c)})(t,i,r,a=>{var l=Op(a,n,!1,e);return s=l!==a&&l!=null,l}),i!=null)return s&&!Un(i)&&cs(t,e),i}function vt(t,e,n,i){var r=t.B,s=0|r[Ce];if((e=kE(r,s,e,n,i))==null)return e;if(!Un(t,s=0|r[Ce])){let a=Bp(e);a!==e&&(co(t)&&(s=0|(r=t.B)[Ce]),cs(r,s=en(r,s,n,e=a,i)))}return e}function x_(t,e,n,i,r,s,a,l){s=s&&s!==4?s!==1&&(t?Un(t,n):2&n)?1:s:4,a=!!a||s===3;var o=!!l&&!(t?Un(t,n):2&n);(s===2||o)&&t&&co(t)&&(n=0|(e=t.B)[Ce]);var c=(t=Gp(e,r))===as?7:0|t[Ce],h=Lp(c,n);if(l=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let p=!f,_=!0,m=0,g=0;for(;m<u.length;m++){let b=Op(u[m],i,!1,d);if(b instanceof i){if(!f){let A=Un(b);p&&=!A,_&&=A}u[g++]=b}}g<m&&(u.length=g),h|=4,h=_?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(tn(t,h),2&h&&Object.freeze(t)),o&&!(8&h||!t.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(eo(h)&&(t=Pi(t),h=Us(h,n),n=en(e,n,r,t)),i=t,o=h,c=0;c<i.length;c++)(u=i[c])!==(h=Bp(u))&&(i[c]=h);o|=8,tn(t,h=o=i.length?4096|o:-4097&o)}return d_(t,h,e,n,r,s,l,a)}function Ys(t,e,n){var i=t.B;return x_(t,i,0|i[Ce],e,n,void 0,!1,!0)}function __(t){return t==null&&(t=void 0),t}function ke(t,e,n,i,r){return Ze(t,n,i=__(i),r),i&&!Un(i)&&cs(t.B),t}function Tr(t,e,n,i){e:{var r=i=__(i);$s(t);let s=t.B,a=0|s[Ce];if(r==null){let l=Vp(s);if(Hp(l,s,a,n)!==e)break e;l.set(n,0)}else a=g_(s,a,n,e);en(s,a,e,r)}return i&&!Un(i)&&cs(t.B),t}function up(t,e,n){$s(t);var i=t.B,r=0|i[Ce];if(n==null)en(i,r,e);else{var s=n===as?7:0|n[Ce],a=s,l=eo(s),o=l||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];l||(u=Un(u),c&&=!u,h&&=u)}l||(s=c?13:5,s=h?-4097&s:4096|s),o&&s===a||(n=Pi(n),a=0,s=Us(s,r)),s!==a&&tn(n,s),r=en(i,r,e,n),2&s||!(4096&s||16&s)||cs(i,r)}return t}function Us(t,e){return-273&(2&e?2|t:-3&t)}function cu(t,e,n,i){$s(t);var r=t.B;t=x_(t,r,0|r[Ce],n,e,2,!0),i=i??new n,t.push(i),e=n=t===as?7:0|t[Ce],(i=Un(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&tn(t,n),i||cs(r)}function pi(t,e,n){return qs(Ot(t,e,n))}function Nn(t,e){return Ot(t,e,void 0,ri)??0}function dp(t,e,n,i){return vt(t,e,n=m_(t,i)===n?n:-1,void 0)}function Li(t,e,n){if(n!=null){if(typeof n!="number"||!Al(n))throw yl("int32");n|=0}Ze(t,e,n)}function Kh(t,e,n){return Ze(t,e,n==null?n:(function(i){if(s??=1024,!oo(i))throw yl("uint64");var r=typeof i;switch(s){case 512:switch(r){case"string":return cp(i);case"bigint":return String(ml(64,i));default:return w1(i)}case 1024:switch(r){case"string":var s=ls(Number(i));return Ii(s)&&s>=0?i=Ht(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),i=Hs()?Ht(ml(64,BigInt(i))):Ht(e_(i)?i:Xs(i,Gs))),i;case"bigint":return Ht(ml(64,i));default:return Ht(i>=0&&Ii(i)?i:w1(i))}case 0:switch(r){case"string":return cp(i);case"bigint":return Ht(ml(64,i));default:return n_(i)}default:return Zx(s)}})(n))}function Fe(t,e,n){Ze(t,e,n==null?n:op(n))}function mi(t,e,n){Xa(t,e,Ar(n),"")}function hu(t,e,n){{$s(t);let a=t.B,l=0|a[Ce];if(n==null)en(a,l,e);else{var i=t=n===as?7:0|n[Ce],r=eo(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=Pi(n),i=0,t=Us(t,l),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,r=0;r<n.length;r++){let o=n[r],c=s_(o);Object.is(o,c)||(s&&(n=Pi(n),i=0,t=Us(t,l),s=!1),n[r]=c)}t!==i&&(s&&(n=Pi(n),t=Us(t,l)),tn(n,t)),en(a,l,e,n)}}}function Du(t,e,n){$s(t),Is(t,e,_n,2,!0).push(s_(n))}var Va=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function Nu(t,e){if(typeof t=="string")return new Va(zx(t),e);if(Array.isArray(t))return new Va(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Va(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Va(t,!1);if(t.constructor===er)return e=Ip(t)||new Uint8Array(0),new Va(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Va(t,!1);throw Error()}function Xp(t,e){var n=0,i=0,r=0,s=t.j,a=t.h;do{var l=s[a++];n|=(127&l)<<r,r+=7}while(r<32&&128&l);if(r>32)for(i|=(127&l)>>4,r=3;r<32&&128&l;r+=7)i|=(127&(l=s[a++]))<<r;if(Fs(t,a),!(128&l))return e(n>>>0,i>>>0);throw Error()}function qp(t){for(var e=0,n=t.h,i=n+10,r=t.j;n<i;){let s=r[n++];if(e|=s,!(128&s))return Fs(t,n),!!(127&e)}throw Error()}function Ir(t){return v_(t,!1)}function v_(t,e){var n=t.j,i=t.h,r=n[i++],s=127&r;if(128&r&&(s|=(127&(r=n[i++]))<<7,128&r&&(s|=(127&(r=n[i++]))<<14,128&r&&(s|=(127&(r=n[i++]))<<21,128&r)))){if(s|=(r=n[i++])<<28,e){if(240&r)throw Error()}else if(128&r&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return Fs(t,i),s}function ir(t){return Ir(t)>>>0}function uu(t){return Xp(t,Kx)}function fp(t){var e=t.j,n=t.h,i=e[n+0],r=e[n+1],s=e[n+2];return e=e[n+3],Fs(t,t.h+4),(i|r<<8|s<<16|e<<24)>>>0}function du(t){var e=fp(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function BE(t){return Ir(t)}function Fs(t,e){if(t.h=e,e>t.i)throw Error()}function y_(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function b_(t,e){if(e==0)return Bs();var n=y_(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):vE?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?Bs():new er(n,Za)}var zE=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:r=!1}={}){this.fa=i,this.oa=r,t&&(t=Nu(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},C1=[],to=0;function S_(t,e,n,i){if(fu.length){let r=fu.pop();return r.C(i),r.h.init(t,e,n,i),r}return new GE(t,e,n,i)}function M_(t){t.h.clear(),t.i=-1,t.j=-1,fu.length<100&&fu.push(t)}function w_(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=tE?v_(t.h,!0)>>>0:ir(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function Zh(t){try{switch(t.j){case 0:t.j!=0?Zh(t):qp(t.h);break;case 1:var e=t.h;Fs(e,e.h+8);break;case 2:if(t.j!=2)Zh(t);else{var n=ir(t.h),i=t.h;Fs(i,i.h+n)}break;case 5:var r=t.h;Fs(r,r.h+4);break;case 3:E_();let s=t.i;try{for(;;){if(!w_(t))throw Error();if(t.j==4){if(t.i!=s)throw Error();break}Zh(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{to>0&&to--}break;default:throw Error()}}catch(s){throw s instanceof RangeError?new SyntaxError:s}}function E_(){if(to>=100)throw new SyntaxError;to++}function Tl(t,e,n){var i=t.h.i,r=ir(t.h),s=(r=t.h.h+r)-i;if(s<=0&&(t.h.i=r,n(e,t,void 0,void 0,void 0),s=r-t.h.h),s)throw Error();return t.h.h=r,t.h.i=i,e}function $p(t){var e=ir(t.h),n=y_(t=t.h,e);if(t=t.j,Qw){var i,r=t;(i=jf)||(i=jf=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(l){if(Xh===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Xh=!0}catch{Xh=!1}}throw!Xh&&(jf=void 0),l}}else{e=(s=n)+e,n=[];let l,o=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?Ps():(l=t[s++],a<194||(192&l)!=128?(s--,Ps()):n.push((31&a)<<6|63&l)):a<240?s>=e-1?Ps():(l=t[s++],(192&l)!=128||a===224&&l<160||a===237&&l>=160||(192&(i=t[s++]))!=128?(s--,Ps()):n.push((15&a)<<12|(63&l)<<6|63&i)):a<=244?s>=e-2?Ps():(l=t[s++],(192&l)!=128||l-144+(a<<28)>>30||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,Ps()):(a=(7&a)<<18|(63&l)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Ps(),n.length>=8192&&(o=m1(o,n),n.length=0)}s=m1(o,n)}return s}function Yp(t){var e=ir(t.h);return b_(t.h,e)}function Rl(t,e,n){var i=ir(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var GE=class{constructor(t,e,n,i){if(C1.length){let r=C1.pop();r.init(t,e,n,i),t=r}else t=new zE(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},fu=[];function VE(t,e){return new pu(t,e)}function HE(t,e){return new mu(t,e)}function WE(t){return new pu(4294967295&t,Math.floor(t/4294967296))}var XE,pu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function qE(t){return new mu(4294967295&t,Math.floor(t/4294967296))}var $E,P1,I1,L1,Jf,D1,hl,qh,mu=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};function A_(t,e,n){return typeof BigInt64Array<"u"?(hl||(hl=new BigInt64Array(1),qh=new Uint32Array(hl.buffer),hl[0]=BigInt(1),D1=qh[0]===1),hl[0]=t,new e(qh[t=D1?0:1],qh[1-t])):(Jf||(P1=BigInt(Number.MIN_SAFE_INTEGER),I1=BigInt(Number.MAX_SAFE_INTEGER),L1=BigInt(4294967295),Jf=BigInt(32)),t>=P1&&t<=I1?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&L1),Number(t>>Jf))))}function rs(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Ml(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function ho(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Cl(t,e){if(e>=0)ho(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var YE=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function T_(t,e){rs(this,t,e)}function jE(t,e){var n=e>>31;rs(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function no(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function On(t,e,n){ho(t.h,8*e+n)}function jp(t,e){return On(t,e,2),e=t.h.end(),no(t,e),e.push(t.j),e}function Kp(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function R_(t,e,n){if(n!=null)switch(On(t,e,0),typeof n){case"number":Ws(n,T_,t.h);break;case"bigint":e=A_(n,mu,qE),rs(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?Xs(n,HE):null:$E||=new mu(0,0),rs(t.h,e.j,e.h)}}function Pl(t,e,n){On(t,e,2),ho(t.h,n.length),no(t,t.h.end()),no(t,n)}function gu(t,e,n,i){n!=null&&(e=jp(t,e),i(n,t),Kp(t,e))}var KE=class{constructor(){this.i=[],this.j=0,this.h=new YE}};function xi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var Zp=xi(),C_=xi(),Jp=xi(),Uu=xi(),Qp=xi(),Fu=xi(),ZE=xi(),JE=xi(),Ou=xi(),QE=xi(),ku=xi(),em=xi();function Dr(t,e,n){var i=t.B;tr&&tr in i&&(i=i[tr])&&delete i[e.h],i=os(0|t.B[Ce]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}var Me=class{constructor(t,e){this.B=o_(t,e,void 0,2048)}toJSON(){return a_(this)}v(){var t=qA,e=this.B,n=t.h,i=tr;return so&&i&&e[i]?.[n]!=null&&Ja(cE,3),e=os(0|this.B[Ce]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};Me.prototype[Hx]=qx,Me.prototype.toString=function(){return this.B.toString()};var uo=class{constructor(t,e,n){this.h=t,this.j=e,t=Zp,this.i=!!t&&n===t||!1}};function Bu(t,e){return new uo(t,e,Zp)}function P_(t,e,n,i,r){gu(t,n,N_(e,i),r)}var I_,L_,eA=Bu(function(t,e,n,i,r){return t.j===2&&(Tl(t,Wp(e,i,n),r),!0)},P_),tA=Bu(function(t,e,n,i,r){return t.j===2&&(Tl(t,Wp(e,i,n),r),!0)},P_),zu=Symbol(),Gu=Symbol(),pp=Symbol(),N1=Symbol(),U1=Symbol();function js(t,e,n,i){var r=i[t];if(r)return r;(r={}).Ca=i,r.ba=(function(u){switch(typeof u){case"boolean":return DE||=[0,void 0,!0];case"number":return u>0?void 0:u===0?NE||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var s=i[1],a=1;s&&s.constructor===Object&&(r.extensions=s,typeof(s=i[++a])=="function"&&s.length>0&&(r.va=!0,I_??=s,L_??=i[a+1],s=i[a+=2]));for(var l={};s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var o=0;o<s.length;o++)l[s[o]]=s;s=i[++a]}for(o=1;s!==void 0;){let u;typeof s=="number"&&(o+=s,s=i[++a]);var c=void 0;if(s instanceof uo?u=s:(u=eA,a--),u?.i){s=i[++a],c=i;var h=a;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=o+1,typeof(s=i[++a])=="number"&&s<0&&(h-=s,s=i[++a]);o<h;o++){let d=l[o];c?n(r,o,u,c,d):e(r,o,u,d)}}return i[t]=r}function D_(t){return Array.isArray(t)?t[0]instanceof uo?t:[tA,t]:[t,void 0]}function N_(t,e){return t instanceof Me?t.B:Array.isArray(t)?Ns(t,e):void 0}function tm(t,e,n,i){var r=n.h;t[e]=i?(s,a,l)=>r(s,a,l,i):r}function nm(t,e,n,i,r){var s,a,l=n.h;t[e]=(o,c,h)=>l(o,c,h,a||=js(Gu,tm,nm,i).ba,s||=im(i),r)}function im(t){var e=t[pp];if(e!=null)return e;var n=js(Gu,tm,nm,t);return e=n.va?(i,r)=>I_(i,r,n):(i,r)=>{e:{E_();try{for(;w_(r)&&r.j!=4;){let d=r.i,f=n[d];if(f==null){let p=n.extensions;if(p){let _=p[d];if(_){let m=iA(_);m!=null&&(f=n[d]=m)}}}if(f==null||!f(r,i,d)){var s=r;let p=s.o;if(Zh(s),s.ua)var a=void 0;else{let _=s.h.h-p;s.h.h=p,a=b_(s.h,_)}s=void 0;var l=i,o=d,c=a;c&&((s=l[tr]??(l[tr]=new hp))[o]??(s[o]=[])).push(c)}}let u=Iu(i);u&&(u.h=n.Ca[U1]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{to>0&&to--}h=void 0}return h},t[pp]=e,t[U1]=nA.bind(t),e}function nA(t,e,n,i){var r=this[Gu],s=this[pp],a=Ns(void 0,r.ba),l=Iu(t);if(l){var o=!1,c=r.extensions;if(c){if(r=(h,u,d)=>{if(d.length!==0)if(c[u])for(let f of d){h=S_(f);try{o=!0,s(a,h)}finally{M_(h)}}else i?.(t,u,d)},e==null)lu(l,r);else if(l!=null){let h=l[e];h&&r(l,e,h)}if(o){let h=0|t[Ce];if(2&h&&2048&h&&!n?.Qa)throw Error();let u=os(h),d=(f,p)=>{if(nr(t,f,u)!=null){if(n?.Pa===1)return;throw Error()}p!=null&&(h=en(t,h,f,p,u)),delete l[f]};e==null?$x(a,0|a[Ce],(f,p)=>{d(f,p)}):d(e,nr(a,e,u))}}}}function iA(t){var e=(t=D_(t))[0].h;if(t=t[1]){let n=im(t),i=js(Gu,tm,nm,t).ba;return(r,s,a)=>e(r,s,a,i,n)}return e}function Vu(t,e,n){t[e]=n.j}function Hu(t,e,n,i){var r,s,a=n.j;t[e]=(l,o,c)=>a(l,o,c,s||=js(zu,Vu,Hu,i).ba,r||=U_(i))}function U_(t){var e=t[N1];if(!e){let n=js(zu,Vu,Hu,t);e=(i,r)=>F_(i,r,n),t[N1]=e}return e}function F_(t,e,n){$x(t,0|t[Ce],(i,r)=>{if(r!=null){var s=(function(a,l){var o=a[l];if(o)return o;if((o=a.extensions)&&(o=o[l])){var c=(o=D_(o))[0].j;if(o=o[1]){let h=U_(o),u=js(zu,Vu,Hu,o).ba;o=a.va?L_(u,h):(d,f,p)=>c(d,f,p,u,h)}else o=c;return a[l]=o}})(n,i);s?s(e,r,i):i<500||Ja(sp,3)}}),(t=Iu(t))&&lu(t,(i,r,s)=>{for(no(e,e.h.end()),i=0;i<s.length;i++)no(e,Ip(s[i])||new Uint8Array(0))})}var rA=Ht(0);function Nr(t,e,n){if(Array.isArray(e)){var i=0|e[Ce];if(4&i)return e;for(var r=0,s=0;r<e.length;r++){let a=t(e[r]);a!=null&&(e[s++]=a)}return s<r&&(e.length=s),t=1|i,n&&(t=-1537&t|4),t!==i&&tn(e,t),n&&2&t&&Object.freeze(e),e}}var O_=(t,e)=>{var n=new KE;F_(t.B,n,js(zu,Vu,Hu,e)),no(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,r=0;for(let s=0;s<i;s++){let a=e[s];t.set(a,r),r+=a.length}return n.i=[t],t};function jt(t,e,n){return new uo(t,e,n)}function Ur(t,e,n){return new uo(t,e,n)}function un(t,e,n){en(t,0|t[Ce],e,n,os(0|t[Ce]))}var sA=Bu(function(t,e,n,i,r){if(t.j!==2)return!1;if(t=Pi(t=Tl(t,Ns([void 0,void 0],i),r)),r=os(i=0|e[Ce]),2&i)throw Error();var s=nr(e,n,r);if(s instanceof Pr)2&s.N?((s=s.da()).push(t),en(e,i,n,s,r)):s.Ka(t);else if(Array.isArray(s)){var a=0|s[Ce];8192&a||tn(s,a|=8192),2&a&&en(e,i,n,s=p_(s),r),s.push(t)}else en(e,i,n,bl([t]),r);return!0},function(t,e,n,i,r){if(e instanceof Pr)e.forEach((s,a)=>{gu(t,n,Ns([a,s],i),r)});else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&gu(t,n,Ns(a,i),r)}bl(e)}});function k_(t,e,n){(e=ri(e))!=null&&(On(t,n,5),Ml(t.h,Dp(e)))}function rm(t,e,n){(e=Fp(e))!=null&&R_(t,n,e)}function B_(t,e,n){(e=qs(e))!=null&&e!=null&&(On(t,n,0),Cl(t.h,e))}function z_(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(On(t,n,0),t.h.h.push(e?1:0))}function G_(t,e,n){(e=_n(e))!=null&&Pl(t,n,Fx(e))}function V_(t,e,n,i,r){gu(t,n,N_(e,i),r)}function sm(t,e,n){(e=r_(e))!=null&&Pl(t,n,Nu(e,!0).buffer)}function H_(t,e,n){(e=Jx(e))!=null&&e!=null&&(On(t,n,0),ho(t.h,e))}function W_(t,e,n){(e=qs(e))!=null&&(e=parseInt(e,10),On(t,n,0),Cl(t.h,e))}function X_(t,e,n){return(t.j===5||t.j===2)&&(e=hs(e,0|e[Ce],n),t.j==2?Rl(t,du,e):e.push(du(t.h)),!0)}function q_(t,e,n){return t.j===0&&(un(e,n,uu(t.h)),!0)}function $_(t,e,n){return(t.j===0||t.j===2)&&(e=hs(e,0|e[Ce],n),t.j==2?Rl(t,Ir,e):e.push(Ir(t.h)),!0)}function Y_(t,e,n){return t.j===2&&(un(e,n,(t=Yp(t))===Bs()?void 0:t),!0)}var F1=jt(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=fp(i);var r=fp(i);i=2*(r>>31)+1;var s=r>>>20&2047;return t=4294967296*(1048575&r)+t,un(e,n,s==2047?t?NaN:i*(1/0):s==0?5e-324*i*t:i*Math.pow(2,s-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=ri(e))!=null&&(On(t,n,1),t=t.h,(n=Yx||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Ml(t,e),Ml(t,n))},QE),Wt=jt(function(t,e,n){return t.j===5&&(un(e,n,du(t.h)),!0)},k_,Ou),aA=Ur(X_,function(t,e,n){if((e=Nr(ri,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(On(i,r,5),Ml(i.h,Dp(s)))}},Ou),am=Ur(X_,function(t,e,n){if((e=Nr(ri,e,!0))!=null&&e.length)for(On(t,n,2),ho(t.h,4*e.length),n=0;n<e.length;n++)Ml(t.h,Dp(e[n]))},Ou),oA=jt(function(t,e,n){return t.j===5&&(un(e,n,(t=du(t.h))===0?void 0:t),!0)},k_,Ou),ul=jt(function(t,e,n){return q_(t,e,n)},rm,Fu),Lt=jt(function(t,e,n){return q_(t,e,n)},rm,Fu),lA=Ur(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=hs(e,0|e[Ce],n),t.j==2?Rl(t,uu,e):e.push(uu(t.h)),t=!0),t},function(t,e,n){if((e=Nr(Fp,e,!1))!=null)for(let i=0;i<e.length;i++)R_(t,n,e[i])},Fu),Jh=jt(function(t,e,n){return t.j!==0?e=!1:(un(e,n,(t=uu(t.h))===rA?void 0:t),e=!0),e},rm,Fu),xu=jt(function(t,e,n){return t.j!==0?t=!1:(un(e,n,Xp(t.h,yE)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return Ht(ml(64,i));if(oo(i)){if(r==="string")return cp(i);if(r==="number")return n_(i)}})(e),e!=null&&e!=null)switch(On(t,n,0),typeof e){case"number":Ws(e,T_,t.h);break;case"bigint":n=A_(e,pu,WE),rs(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?Xs(e,VE):null:XE||=new pu(0,0),rs(t.h,n.j,n.h)}},ZE),rt=jt(function(t,e,n){return t.j===0&&(un(e,n,Ir(t.h)),!0)},B_,Uu),O1=Ur($_,function(t,e,n){if((e=Nr(qs,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(On(i,r,0),Cl(i.h,s))}},Uu),fo=Ur($_,function(t,e,n){if((e=Nr(qs,e,!0))!=null&&e.length){n=jp(t,n);for(let i=0;i<e.length;i++)Cl(t.h,e[i]);Kp(t,n)}},Uu),Ls=jt(function(t,e,n){return t.j===0&&(un(e,n,(t=Ir(t.h))===0?void 0:t),!0)},B_,Uu),Ge=jt(function(t,e,n){return t.j===0&&(un(e,n,qp(t.h)),!0)},z_,C_),Os=jt(function(t,e,n){return t.j===0&&(un(e,n,(t=qp(t.h))===!1?void 0:t),!0)},z_,C_),cn=Ur(function(t,e,n){return t.j===2&&(t=$p(t),hs(e,0|e[Ce],n).push(t),!0)},function(t,e,n){if((e=Nr(_n,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&Pl(i,r,Fx(s))}},Jp),wr=jt(function(t,e,n){return t.j===2&&(un(e,n,(t=$p(t))===""?void 0:t),!0)},G_,Jp),le=jt(function(t,e,n){return t.j===2&&(un(e,n,$p(t)),!0)},G_,Jp),Nt=(function(t,e,n=Zp){return new uo(t,e,n)})(function(t,e,n,i,r){return t.j===2&&(i=Ns(void 0,i),hs(e,0|e[Ce],n).push(i),Tl(t,i,r),!0)},function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)V_(t,e[s],n,i,r);1&(t=0|e[Ce])||tn(e,1|t)}}),pt=Bu(function(t,e,n,i,r,s){if(t.j!==2)return!1;var a=0|e[Ce];return g_(e,a,s,n,os(a)),Tl(t,e=Wp(e,i,n),r),!0},V_),qa=jt(function(t,e,n){return t.j===2&&(un(e,n,Yp(t)),!0)},sm,ku),j_=Ur(function(t,e,n){return t.j===2&&(t=Yp(t),hs(e,0|e[Ce],n).push(t),!0)},function(t,e,n){if((e=Nr(r_,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&Pl(i,r,Nu(s,!0).buffer)}},ku),K_=jt(function(t,e,n){return t.j===0&&(un(e,n,ir(t.h)),!0)},H_,Qp),cA=Ur(function(t,e,n){return(t.j===0||t.j===2)&&(e=hs(e,0|e[Ce],n),t.j==2?Rl(t,ir,e):e.push(ir(t.h)),!0)},function(t,e,n){if((e=Nr(Jx,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(On(i,r,0),ho(i.h,s))}},Qp),hA=jt(function(t,e,n){return t.j===0&&(un(e,n,(t=ir(t.h))===0?void 0:t),!0)},H_,Qp),Ae=jt(function(t,e,n){return t.j===0&&(un(e,n,Ir(t.h)),!0)},W_,em),Qh=jt(function(t,e,n){return t.j===0&&(un(e,n,(t=Ir(t.h))===0?void 0:t),!0)},W_,em),uA=jt(function(t,e,n){return t.j!==0?t=!1:(un(e,n,(function(i){return Xp(i,(r,s)=>{var a=-(1&r);return Kx(r=(r>>>1|s<<31)^a,s>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Fp(e))!=null&&e!=null)switch(On(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),rs(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),rs(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:Xs(e,jE,t.h)}},JE),mp=class{constructor(e,n){this.h=e,this.j=n,this.i=vt,this.o=ke,this.defaultValue=void 0}register(){Au(this)}};function rr(t,e){return new mp(t,e)}function us(t,e){return(n,i)=>{e:{let s={oa:!0};i&&Object.assign(s,i),n=S_(n,void 0,void 0,s);try{let a=new t,l=a.B;im(e)(l,n);var r=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{M_(n)}r=void 0}return r}}function om(t){return e=>O_(e,t)}function Wu(t){return function(){return O_(this,t)}}var dA=[0,qa,j_,Ge,le],fA=[0,wr,[0,Qh,[0,Jh,Ls],Qh,-1,[0,Ae],Qh,-1],jt(Y_,sm,ku)],Qf,k1=class extends Me{constructor(t){super(t)}},B1=[0,wr,jt(Y_,function(t,e,n){if(e!=null){if(e instanceof Me){let i=e.Ra;return void(i?(e=i(e),e!=null&&Pl(t,n,Nu(e,!0).buffer)):Ja(sp,3))}if(Array.isArray(e))return void Ja(sp,3)}sm(t,e,n)},ku)],pA=[0,1,[0,12,rt,10,Ge],[0,7,[0,rt,-1]]],z1=globalThis.trustedTypes,mA=class{constructor(t){this.h=t}toString(){return this.h+""}};function G1(t){var e;return Qf===void 0&&(Qf=(function(){var n=null;if(!z1)return n;try{let i=r=>r;n=z1.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Qf)?e.createScriptURL(t):t,new mA(t)}function gA(t,...e){if(e.length===0)return G1(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return G1(n)}var Z_=[0,rt,Ae,Ge,-1,fo,Ae,-1,Ge,-1],J_=[0,Ae,-1,Ge],Q_=class extends Me{constructor(t){super(t)}},ev=[0,Ge,le,Ge,Ae,-1,Ur(function(t,e,n){return(t.j===0||t.j===2)&&(e=hs(e,0|e[Ce],n),t.j==2?Rl(t,BE,e):e.push(Ir(t.h)),!0)},function(t,e,n){if((e=Nr(qs,e,!0))!=null&&e.length){n=jp(t,n);for(let i=0;i<e.length;i++)Cl(t.h,e[i]);Kp(t,n)}},em),le,-1,[0,Ge,-1],Ae,Ge,-1,J_],xA=class extends Me{constructor(t){super(t)}},_A=class extends Me{constructor(t){super(t)}},tv=class extends Me{constructor(t){super(t)}h(){return h_(this,9)}},nv=[0,3,Ge,-1,2,[0,[2],rt,pt,[0,K_]],[0,Ae,Ge,Ae,Ge,Ae,4,[0,Ge,le,-1,Ge,rt,-1,Ge],Ae,Ge,-4,Ae,cn,Ge,cn,Ge,-1,rt,Ge,-3,[0,Ge,rt],[0,le,rt,-1],[0,Ge],[0,Ge,-1],[0,Ge,rt,-1]],[0,[3,4],le,-1,pt,[0,rt,Ae],pt,[0,Ae,-2]],[0],le,Ge],iv=[0,le,-2],V1=class extends Me{constructor(t){super(t)}},rv=[0],vA=class extends Me{constructor(t){super(t)}},sv=[0,rt,Ge,1,Ge,-4],Di=class extends Me{constructor(t){super(t,2)}},hn={};hn[336783863]=[0,le,Ge,-1,rt,[0,[1,2,3,4,5,6,7,8,9],pt,rv,pt,ev,pt,iv,pt,sv,pt,Z_,pt,[0,le,-2],pt,[0,le,Ae],pt,nv,pt,J_],[0,le],Ge,[0,[1,3],[2,4],pt,[0,fo],-1,pt,[0,cn],-1,Nt,[0,le,-1]],le];var H1=[0,Jh,-1,Os,-3,Jh,fo,wr,Ls,Jh,-1,Os,Ls,Os,-2,wr];function qt(t,e){Du(t,3,e)}function _t(t,e){Du(t,4,e)}var si=class extends Me{constructor(t){super(t,500)}C(t){return ke(this,0,7,t)}},_l=[-1,{}],W1=[0,le,1,_l],X1=[0,le,cn,_l];function Ni(t,e){cu(t,1,si,e)}function nn(t,e){Du(t,10,e)}function St(t,e){Du(t,15,e)}var _i=class extends Me{constructor(t){super(t,500)}C(t){return ke(this,0,1001,t)}},av=[-500,Nt,[-500,wr,-1,cn,-3,[-2,hn,Ge],Nt,B1,Ls,-1,W1,X1,Nt,[0,wr,Os],wr,H1,Ls,cn,987,cn],4,Nt,[-500,le,-1,[-1,{}],998,le],Nt,[-500,le,cn,-1,[-2,{},Ge],997,cn,-1],Ls,Nt,[-500,le,cn,_l,998,cn],cn,Ls,W1,X1,Nt,[0,wr,-1,_l],cn,-2,H1,wr,-1,Os,[0,Os,hA],978,_l,Nt,B1];_i.prototype.h=Wu(av);var yA=us(_i,av),bA=class extends Me{constructor(t){super(t)}},ov=class extends Me{constructor(t){super(t)}h(){return Ys(this,bA,1)}},lv=[0,Nt,[0,rt,Wt,le,-1]],Xu=us(ov,lv),SA=class extends Me{constructor(t){super(t)}},MA=class extends Me{constructor(t){super(t)}},ep=class extends Me{constructor(t){super(t)}i(){return vt(this,SA,2)}h(){return Ys(this,MA,5)}},cv=us(class extends Me{constructor(t){super(t)}},[0,cn,fo,am,[0,Ae,[0,rt,-3],[0,Wt,-3],[0,rt,-1,[0,Nt,[0,rt,-2]]],Nt,[0,Wt,-1,le,Wt]],le,-1,Lt,Nt,[0,rt,Wt],cn,Lt]),wA=class extends Me{constructor(t){super(t)}},$a=us(class extends Me{constructor(t){super(t)}},[0,Nt,[0,Wt,-4]]),EA=class extends Me{constructor(t){super(t)}},Il=us(class extends Me{constructor(t){super(t)}},[0,Nt,[0,Wt,-4]]),AA=class extends Me{constructor(t){super(t)}},TA=[0,rt,-1,am,Ae],hv=class extends Me{constructor(t){super(t)}};hv.prototype.h=Wu([0,Wt,-4,Lt]);var RA=class extends Me{constructor(t){super(t)}},CA=us(class extends Me{constructor(t){super(t)}},[0,Nt,[0,1,rt,le,lv],Lt]),PA=class extends Me{constructor(t){super(t)}},IA=class extends Me{constructor(t){super(t)}h(){var t=Ot(this,1,void 0,f_);return t??Bs()}},LA=class extends Me{constructor(t){super(t)}},eu=[1,2],DA=us(class extends Me{constructor(t){super(t)}},[0,Nt,[0,eu,pt,[0,am],pt,[0,qa],rt,le],Lt]),lm=class extends Me{constructor(t){super(t)}},uv=[0,le,rt,Wt,cn,-1],q1=class extends Me{constructor(t){super(t)}},NA=[0,Ge,-1],_u=class extends Me{constructor(t){super(t)}h(){return u_(this,2,Rr)}i(){return dp(this,tv,6,Rr)}},Rr=[1,2,3,4,5,6],vu=class extends Me{constructor(t){super(t)}h(){return Ot(this,1,void 0,f_)!=null}i(){return _n(Ot(this,2))!=null}},$t=class extends Me{constructor(t){super(t)}},dv=[0,qa,le,[0,rt,Lt,-1],[0,xu,Lt]],Yt=[0,dv,Ge,[0,Rr,pt,sv,pt,ev,pt,Z_,pt,rv,pt,iv,pt,nv],Ae],UA=om(Yt),qu=class extends Me{constructor(t){super(t)}},cm=[0,Yt,Wt,-1,rt],FA=rr(502141897,qu);hn[502141897]=cm;var OA=us(class extends Me{constructor(t){super(t)}},[0,[0,Ae,-1,aA,cA],TA]),fv=class extends Me{constructor(t){super(t)}},pv=class extends Me{constructor(t){super(t)}},gp=[0,Yt,Wt,[0,Yt],Ge],kA=rr(508968150,pv);hn[508968150]=[0,Yt,cm,gp,Wt,[0,[0,dv]]],hn[508968149]=gp;var Ha=class extends Me{constructor(t){super(t)}i(){return vt(this,lm,2)}h(){Ze(this,2)}},mv=[0,Yt,uv];hn[478825465]=mv;var BA=class extends Me{constructor(t){super(t)}},gv=class extends Me{constructor(t){super(t)}},hm=class extends Me{constructor(t){super(t)}},um=class extends Me{constructor(t){super(t)}},xv=class extends Me{constructor(t){super(t)}},$1=[0,Yt,[0,Yt],mv,-1],_v=[0,Yt,Wt,rt],dm=[0,Yt,Wt],vv=[0,Yt,_v,dm,Wt],zA=rr(479097054,xv);hn[479097054]=[0,Yt,vv,$1],hn[463370452]=$1,hn[464864288]=_v;var GA=rr(462713202,um);hn[462713202]=vv,hn[474472470]=dm;var VA=class extends Me{constructor(t){super(t)}},yv=class extends Me{constructor(t){super(t)}},bv=class extends Me{constructor(t){super(t)}},Sv=class extends Me{constructor(t){super(t)}},fm=[0,Yt,Wt,-1,rt],xp=[0,Yt,Wt,Ge];Sv.prototype.h=Wu([0,Yt,dm,[0,Yt],cm,gp,fm,xp]);var Mv=class extends Me{constructor(t){super(t)}},HA=rr(456383383,Mv);hn[456383383]=[0,Yt,uv];var wv=class extends Me{constructor(t){super(t)}},WA=rr(476348187,wv);hn[476348187]=[0,Yt,NA];var XA=class extends Me{constructor(t){super(t)}},Y1=class extends Me{constructor(t){super(t)}},Ev=[0,Ae,-1],qA=rr(458105876,class extends Me{constructor(t){super(t)}h(){var t=this.B,e=0|t[Ce],n=Un(this,e);return t=(function(i,r,s,a){var l=Y1;!a&&co(i)&&(s=0|(r=i.B)[Ce]);var o=nr(r,2);if(i=!1,o==null){if(a)return A1();o=[]}else if(o.constructor===Pr){if(!(2&o.N)||a)return o;o=o.da()}else Array.isArray(o)?i=!!(2&o[Ce]):o=[];if(a){if(!o.length)return A1();i||(i=!0,ao(o))}else i&&(i=!1,bl(o),o=p_(o));return!i&&32&s&&El(o,32),s=en(r,s,2,a=new Pr(o,l,wE,void 0)),i||cs(r,s),a})(this,t,e,n),!n&&Y1&&(t.Da=!0),t}});hn[458105876]=[0,Ev,sA,[!0,Lt,[0,le,-1,cn]],[0,fo,Ge,Ae],Ge];var Av=class extends Me{constructor(t){super(t)}},$A=rr(458105758,Av);hn[458105758]=[0,Yt,le,Ev];var YA=class extends Me{constructor(t){super(t)}},jA=class extends Me{constructor(t){super(t)}},KA=class extends Me{constructor(t){super(t)}},ZA=om([0,Nt,[0,Qh,Nt,[0,oA,-1],Os]]),Tv=class extends Me{constructor(t){super(t)}},JA=rr(443442058,Tv);hn[443442058]=[0,Yt,le,rt,Wt,cn,-1,Ge,Wt],hn[514774813]=fm;var Rv=class extends Me{constructor(t){super(t)}},QA=rr(516587230,Rv);function _p(t,e){return e=e?l_(e):new lm,t.displayNamesLocale!==void 0?Ze(e,1,Ar(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Ze(e,1),t.maxResults!==void 0?Li(e,2,t.maxResults):"maxResults"in t&&Ze(e,2),t.scoreThreshold!==void 0?Fe(e,3,t.scoreThreshold):"scoreThreshold"in t&&Ze(e,3),t.categoryAllowlist!==void 0?hu(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Ze(e,4),t.categoryDenylist!==void 0?hu(e,5,t.categoryDenylist):"categoryDenylist"in t&&Ze(e,5),e}function Cv(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function pm(t,e=-1,n=""){return{categories:t.map(i=>({index:pi(i,1)??0??-1,score:Nn(i,2)??0,categoryName:_n(Ot(i,3))??""??"",displayName:_n(Ot(i,4))??""??""})),headIndex:e,headName:n}}function eT(t){var e={classifications:Ys(t,RA,1).map(n=>pm(vt(n,ov,4)?.h()??[],pi(n,2)??0,_n(Ot(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(ap(n)?n=Number(n):(n=Ds(64,n),n=ap(n)?Number(n):String(n)),n):oo(n)?typeof n=="number"?Up(n):au(n):void 0})(Ot(t,2,void 0,ou))!=null&&(e.timestampMs=Cv(Ot(t,2,void 0,ou)??c_)),e}function Pv(t){var e=Is(t,3,ri),n=Is(t,2,qs),i=Is(t,1,_n),r=Is(t,9,_n),s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=vt(t,ep,4)?.i())&&(s.boundingBox={originX:pi(e,1,ts)??0,originY:pi(e,2,ts)??0,width:pi(e,3,ts)??0,height:pi(e,4,ts)??0,angle:0}),vt(t,ep,4)?.h().length)for(let a of vt(t,ep,4).h())s.keypoints.push({x:Ot(a,1,ts,ri)??0,y:Ot(a,2,ts,ri)??0,score:Ot(a,4,ts,ri)??0,label:_n(Ot(a,3,ts))??""});return s}function Ll(t){var e=[];for(let n of Ys(t,EA,1))t={x:Nn(n,1)??0,y:Nn(n,2)??0,z:Nn(n,3)??0,visibility:Nn(n,4)??0},Ot(n,5,void 0,ri)!=null&&(t.presence=Nn(n,5)??0),e.push(t);return e}function Ya(t){var e=[];for(let n of Ys(t,wA,1))t={x:Nn(n,1)??0,y:Nn(n,2)??0,z:Nn(n,3)??0,visibility:Nn(n,4)??0},Ot(n,5,void 0,ri)!=null&&(t.presence=Nn(n,5)??0),e.push(t);return e}function j1(t){return Array.from(t,e=>e>127?e-256:e)}function K1(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}function Z1(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}hn[516587230]=[0,Yt,fm,xp,Wt],hn[518928384]=xp;var tT=class{constructor(){this.h=!1,this.j=[]}};function Wa(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),r=e==null;return e=r?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...r?{crossOriginStorage:"*"}:{}})}function ks(t,e=!1){return Wa("vision",t,e)}var is=class{};async function ja(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:r}=t;return{O:i??await n(),value:r}}function J1(t){return Ze(new vp,1,Cr(t))}is.forMaskTracker=function(t,e=!1){return Wa("mask_tracker",t??gA``,e)},is.forVisionTasks=ks,is.forTextTasks=function(t,e=!1){return Wa("text",t,e)},is.forRetrievalTasks=function(t,e=!1){return Wa("retrieval",t,e)},is.forDecisionTasks=function(t,e=!1){return Wa("decision",t,e)},is.forAudioTasks=function(t,e=!1){return Wa("audio",t,e)};var vp=class extends Me{constructor(t){super(t)}},nT=class extends Me{constructor(t){super(t)}},Q1=[0,Ae,2,xu,-2,Lt,Nt,[0,Ae,Lt]],iT=class extends Me{constructor(t){super(t)}},rT=class extends Me{constructor(t){super(t)}};function yp(t,e){return Ze(t,1,Cr(e))}function bp(t,e){return Ze(t,2,Cr(e))}var Sp=class extends Me{constructor(t){super(t)}},yu=[3,4,5,6,7],sT=class extends Me{constructor(t){super(t)}},Iv=class extends Me{constructor(t){super(t)}};Iv.prototype.h=Wu([0,[0,Ae,le,-3,Ae],[0,yu,Ae,-1,pt,[0,Ae,le,xu],pt,Q1,pt,[0,1,Q1],pt,[0,Ae],pt,[0,Ae,le,xu]]]);var aT=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,r=this.h&&!i?new AbortController:void 0,s=r&&t.na>0?setTimeout(()=>{r.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&r?r.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},oT=class extends Me{constructor(t){super(t,38)}},ex=[-4,{},pA,Ae,fA],tx=[0,le,Ae,1,le,-1,Ae,1,Ae,1,Lt],nx=[0,Ae,le,-2],ix=[0,le,Ae],rx=[0,le,Ae],sx=[0,Ge,-3],ax=[0,Ae,le,-1,Lt,rt,-1,le,-5,Nt,[0,le,-4],-1,Ge,[0,Ge,-3],Ae],lT=class extends Me{constructor(t){super(t,19)}},cT=om([-19,{},[0,Ae,1,[0,le,-6,Lt,rt,le,-1,Lt],1,[0,le,1,le,-5],le,-1,[0,Ae,le,-8],[0,le,-3],[0,le,Ae,le,-2],[0,le,-1,Ae,le,-1,Ae,le,-1,[0,Nt,[0,le,-1],Ge,le,-5],[0,Ae,Ge,rt,-2]],Lt,[0,le,-3,Lt,rt,le,-1],[0,Ae,le,-1],[0,le,-9],[0,le,-6,Ae,le,1,le,Ge,Ae,-1,Ge,le,-2,Ae,le,Ae,le,rt,-1],1,[0,Ae],1,[0,le,-4],1,tx,[0,[1,2,3,4,5,6],pt,tx,pt,ix,pt,rx,pt,[0,Ae],pt,ax,pt,nx],ix,rx,ax,[0,[0,Ae,le,-1,Lt,rt,-1,le,-4,Nt,[0,le,-4],-1,1,sx],[0,Ae,le,-1,Lt,rt,-1,le,-4,sx]],nx,[0,le,[0,rt,-3,Ae],Ae,-2,[0,rt,-1],Ge],4,[0,le,Ae,le,-1,Lt,Ae,le,-1,Ae,rt,-1]],Ae,Nt,[-38,{},ul,le,Nt,[0,le,-1],qa,1,qa,[0,cn,-1,O1,lA,-1],le,[0,rt,le,-1],Ge,rt,Lt,le,-1,uA,dA,ul,qa,Ae,O1,Lt,-1,[0,Ae,-1],le,Ge,le,fo,le,-1,F1,1,F1,ex,Ge,[0,Ae,[0,Wt,rt,-2],[0,Wt]],[0,Ae,Lt],le],ul,j_,le,-1,ul,Ae,-1,[0,Ge,-1,Ae,Ge],[0,Lt,-1,le],[0,ul,Ge,Lt],Lt,1,K_,1,ex]),hT=class{constructor(t){this.j=[],this.o=new aT,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var r=new lT;return up(r=Ze(r,2,Cr(1786)),3,i)})(n),n=cT(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},bu=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};function Mp(t,e){var n=new Iv;n=ke(n,0,1,t.A),n=ke(n,0,2,e),e=Ze(e=new oT,6,Tu(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function ox(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=bp(yp(new Sp,t.D),1);n=Lv(t,n),Mp(t,i=Tr(i,4,yu,n)),t.i=e}function Lv(t,e){var n=new nT;return t=Ze(n,1,Cr(t.F)),t=Kh(t=Ze(t,7,Kf(e.S)),5,e.T),t=Kh(t,6,e.Z),e.W>0&&Kh(t,4,e.Y/e.W),e.V!==0&&(n=Ze(n=J1(3),2,Kf(e.V)),cu(t,8,vp,n)),e.X!==0&&(e=Ze(n=J1(4),2,Kf(e.X)),cu(t,8,vp,e)),t}var uT=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new bu,this.i=new bu,this.m=new hT(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new sT,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=Ze(t,1,Cr(e)),t=Ze(t,2,Ar("")),t=Ze(t,3,Ar("")),t=Ze(t,4,Ar("1.5.0")),t=Ze(t,5,Ar("")),this.A=Ze(t,6,Cr((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new rT;t=Kh(t=Ze(t,1,Cr(this.F)),3,performance.now()-this.u),Mp(this,t=Tr(bp(yp(new Sp,this.D),0),3,yu,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),ox(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};ox(this,t);var e=new iT;e=ke(e,0,2,t=Lv(this,t)),Mp(this,e=Tr(t=bp(yp(new Sp,this.D),2),5,yu,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function Dv(t,e,n){return new uT(t,e,n)}function Nv(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function vl(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function Uv(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function tp(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function dT(t,e,n,i,r){if(t=await(async function(s,a,l,o){try{var c=await s.getFileHandle({algorithm:"SHA-256",value:l},o==="same-site"?{create:!0}:Array.isArray(o)?{create:!0,origins:[...o]}:{create:!0,origins:o})}catch(h){if((s=vl(h))==="TypeError"||s==="SyntaxError")throw h;return void(s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${l}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){vl(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${l}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(Uv(r)),i=!0,await t.close()}catch(s){if(i||typeof t.abort!="function"||await t.abort(s).catch(()=>{}),(r=vl(s))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,s)}}}async function Fv(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var r=Nv();if(!r)return tp(t,i);var s=await(async function(a,l){try{var o=await a.getFileHandle({algorithm:"SHA-256",value:l})}catch(c){if((a=vl(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${l}; falling back to network:`,c),{status:"unavailable"}}if(!o||typeof o.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await o.getFile()}}catch(c){return(a=vl(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${l}; falling back to network:`,c),{status:"unavailable"})}})(r,e);return s.status==="unavailable"?tp(t,i):s.status==="hit"?new Uint8Array(await s.file.arrayBuffer()):(i=await tp(t,i),await dT(r,t,e,n,i),i)}function mm(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function lx(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",r=>{i(r)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function gm(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Ue(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function Ov(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,r]=gm(e);return!t.i||i===t.l.canvas.width&&r===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=r),[i,r]}function cx(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.l.stringToNewUTF8(e[r]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.l._free(r);t.l._free(e)}function Ji(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function ns(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}var kv=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:mm()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,r){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ue(this,i||"input_audio",s=>{Ue(this,r=r||"audio_header",a=>{this.l._configureAudio(s,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){Ji(this,"__graph_config__",e=>{t(e)}),Ue(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){var s=4*t.length;this.j!==s&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(s),this.j=s),this.l.HEAPF32.set(t,this.h/4),Ue(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,r)})}addGpuBufferToStream(t,e,n){Ue(this,e,i=>{var[r,s]=Ov(this,t,i);this.l._addBoundTextureToStream(i,r,s,n)})}addBoolToStream(t,e,n){Ue(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Ue(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Ue(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Ue(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Ue(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Ue(this,e,i=>{Ue(this,t,r=>{this.l._addStringToInputStream(r,i,n)})})}addStringRecordToStream(t,e,n){Ue(this,e,i=>{cx(this,Object.keys(t),r=>{cx(this,Object.values(t),s=>{this.l._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Ue(this,n,r=>{Ue(this,e,s=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,s,r,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){Ue(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(r,s);this.l._addBoolVectorToInputStream(r,i,n)})}addDoubleVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(r,s);this.l._addDoubleVectorToInputStream(r,i,n)})}addFloatVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(r,s);this.l._addFloatVectorToInputStream(r,i,n)})}addIntVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(r,s);this.l._addIntVectorToInputStream(r,i,n)})}addUintVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(r,s);this.l._addUintVectorToInputStream(r,i,n)})}addStringVectorToStream(t,e,n){Ue(this,e,i=>{var r=this.l._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Ue(this,s,a=>{this.l._addStringVectorEntry(r,a)});this.l._addStringVectorToInputStream(r,i,n)})}addBoolToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Ue(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Ue(this,e,n=>{Ue(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Ue(this,n,i=>{Ue(this,e,r=>{var s=this.l._malloc(t.length);this.l.HEAPU8.set(t,s),this.l._addProtoToInputSidePacket(s,t.length,r,i),this.l._free(s)})})}addBoolVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(i,r);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(i,r);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(i,r);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(i,r);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(i,r);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Ue(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Ue(this,r,s=>{this.l._addStringVectorEntry(i,s)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){Ji(this,t,e),Ue(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){ns(this,t,e),Ue(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){Ji(this,t,e),Ue(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){ns(this,t,e),Ue(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){Ji(this,t,e),Ue(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){ns(this,t,e),Ue(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){Ji(this,t,e),Ue(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){ns(this,t,e),Ue(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){Ji(this,t,e),Ue(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){ns(this,t,e),Ue(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){Ji(this,t,e),Ue(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){ns(this,t,e),Ue(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){Ji(this,t,e),Ue(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){ns(this,t,e),Ue(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ji(this,t,(i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)}),Ue(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},Bv=async(t,e,n,i,r)=>{if(e&&await lx(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var s,a=!1,l=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await lx(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var o=self.Module;if(l=!0,self.ModuleFactory=void 0,a=!0,r&&r.crossOriginStorage!==void 0&&r.crossOriginStorage!==!1&&!r.instantiateWasm&&!o?.instantiateWasm){let f=r,p=typeof f.locateFile=="function"?_=>f.locateFile(_):void 0;(s=await(async function(_){var m=_.scope===!1?void 0:_.scope;if(m!==void 0&&Nv()){if(_.wasmHash){var g=(function(R,M){var x=R?.split(/[?#]/)[0],S=x?.slice(x.lastIndexOf("/")+1),D=S&&/\.m?js$/.test(S)?S.replace(/\.m?js$/,".wasm"):"module.wasm";return M?M(D):R&&x!==void 0?(R=R.slice(x.length),S&&/\.m?js$/.test(S)?`${x.replace(/\.m?js$/,".wasm")}${R}`:`${x.slice(0,x.lastIndexOf("/")+1)}${D}${R}`):D})(_.La,_.locateFile);_=await Fv(g,_.wasmHash,m,"Failed to fetch Wasm binary:");var b,A=await WebAssembly.compile(Uv(_)),w=!1;return(_=new Promise((R,M)=>{b=M})).catch(()=>{}),{instantiateWasm:(R,M)=>{var x=A;return w||!x||(async()=>{try{let S=await WebAssembly.instantiate(x,R);w||M(S,x)}catch(S){w||b?.(S)}finally{A=b=void 0}})(),{}},Ea:_,cancel(){w=!0,A=b=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:r.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:p}))&&(r={...f,...p?{locateFile:p}:{},instantiateWasm:s.instantiateWasm})}o&&r&&(o.locateFile=r.locateFile,r.mainScriptUrlOrBlob&&(o.mainScriptUrlOrBlob=r.mainScriptUrlOrBlob),r.instantiateWasm&&(o.instantiateWasm=r.instantiateWasm));let d=u(o??r);var c=s?await Promise.race([d,s.Ea]):await d}finally{s?.cancel(),a||(self.ModuleFactory=void 0),(!l||o!==void 0&&self.Module===o)&&(self.Module=void 0)}return new t(c,i)};function zv(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function Gv(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}var fT=zv(Gv(kv)),pT=class extends fT{};async function mT(t,e,n,i){return(function(r,s){s=s.runningMode??"";var a=r.h.ha();r.j=Dv(r.D(),s,a)})(t=await Bv(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function tu(t,e,n,i){return mT(t,e,n,i)}function $h(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),wp(t,`/${n}`)}function wp(t,e){var n=vt(t.baseOptions,vu,1)||new vu;typeof e=="string"?(Ze(n,2,Ar(e)),Ze(n,1)):e instanceof Uint8Array&&(Ze(n,1,Tu(e,!1)),Ze(n,2)),ke(t.baseOptions,0,1,n)}function hx(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function Ne(t,e){t.H=Math.max(t.H,e)}function xm(t,e){t.F=new si,mi(t.F,2,"PassThroughCalculator"),qt(t.F,"free_memory"),_t(t.F,"free_memory_unused_out"),nn(e,"free_memory"),Ni(e,t.F)}function Su(t,e){qt(t.F,e),_t(t.F,e+"_unused_out")}function _m(t){t.h.addBoolToStream(!0,"free_memory",t.H)}var Mu=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var r=t.baseOptions?(function(s){var a=s.crossOriginStorage===!1?void 0:s.crossOriginStorage;if(s.modelAssetSha256!==void 0){if(typeof s.modelAssetSha256!="string"||s.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var l=s.modelAssetSha256.toLowerCase()}var o=!!s.modelAssetPath;if(s=!!s.modelAssetBuffer,l!==void 0&&!o)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(s)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!o)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(l===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:l,scope:a}})(t.baseOptions):{};if(e){let s=t.baseOptions||{};if(!(vt(this.baseOptions,vu,1)?.h()||vt(this.baseOptions,vu,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(l,o,c=!1){var h=vt(l.baseOptions,_u,3);if(!h){var u=h=new _u,d=new V1;Tr(u,4,Rr,d)}"delegate"in o&&(o.delegate==="GPU"?(o=h,u=new Q_,Tr(o,2,Rr,u)):(o=h,u=new V1,Tr(o,4,Rr,u))),c&&(c=h.i(),o=h.h()||c?.h()===!0,c=new tv,o?ke(c,0,9,o=new _A):ke(c,0,8,o=new xA),Tr(h,6,Rr,c)),ke(l.baseOptions,0,3,h)})(this,s,i);let a=n?"model.litertlm":"model.dat";if(s.modelAssetPath)return r.scope!==void 0&&r.wa!==void 0?Fv(s.modelAssetPath.toString(),r.wa,r.scope).then(l=>{$h(this,l,a),this.o(),this.J()}):fetch(s.modelAssetPath.toString()).then(l=>{if(l.ok)return l.arrayBuffer();throw Error(`Failed to fetch model: ${s.modelAssetPath} (${l.status})`)}).then(l=>{$h(this,new Uint8Array(l),a),this.o(),this.J()});if(s.modelAssetBuffer instanceof Uint8Array)n?$h(this,s.modelAssetBuffer,a):wp(this,s.modelAssetBuffer);else if(s.modelAssetBuffer)return(async function(l){for(var o=[],c=0;;){let{done:h,value:u}=await l.read();if(h)break;o.push(u),c+=u.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];l=new Uint8Array(c),c=0;for(let h of o)l.set(h,c),c+=h.length;return l})(s.modelAssetBuffer).then(l=>{n?$h(this,l,a):wp(this,l),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=yA(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,hx(this)}finishProcessing(t){this.h.finishProcessing(),hx(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};Mu.prototype.close=Mu.prototype.close;var gT=["shader-f16","subgroups"],xT=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];async function _T(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var r=globalThis.Module;return typeof r=="object"&&r!=null&&i.push(r),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(s){return!!s.isFallbackAdapter||(s=s.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${s?.vendor??""} ${s?.architecture??""} ${s?.description??""}`))})(i))return!1;e={};let r=i.limits;for(let s of xT){let a=r[s];typeof a=="number"&&(e[s]=a)}if(!(n=await i.requestDevice({requiredFeatures:gT.filter(s=>i.features.has(s)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function Fn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}var Ep=class{constructor(e,n,i,r){this.h=e,this.j=n,this.o=i,this.i=r}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};function ux(t,e,n){var i=t.h;if(n=Fn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function dx(t,e){var n=t.h,i=Fn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var r=Fn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var s=Fn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Ep(n,i,r,s)}function vm(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function Dl(t,e,n,i){return vm(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=dx(t,!0)),n=t.m):(t.F||(t.F=dx(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function ss(t,e,n){return vm(t,e),t=Fn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function $u(t,e,n){vm(t,e),t.D||(t.D=Fn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function ym(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var Ks=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=Fn(t.createProgram(),"Failed to create WebGL program"),this.U=ux(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=ux(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},vT=class extends Ks{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=ss(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=ss(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=Fn(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=Fn(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=Fn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},yT=class extends Ks{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=ss(this,t),t.activeTexture(t.TEXTURE2),this.u=ss(this,t)}o(){super.o();var t=this.h;this.L=Fn(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=Fn(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=Fn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};function Er(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Ap(t){var e=Er(t,1);if(!e){if(e=Er(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=io(t);var n=bm(t);if($u(n,i,Vv(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function Vv(t){var e=Er(t,2);if(!e){let n=io(t);e=Wv(t);let i=Ap(t),r=Hv(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),Tp(t)}return e}function io(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Fn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function Hv(t){if(t=io(t),!Yh)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Yh=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Yh=t.R16F}return Yh}function bm(t){return t.o||(t.o=new Ks),t.o}function Wv(t){var e=io(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Er(t,2);return n||(n=ss(bm(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Tp(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Yh,Qt=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=r,this.width=s,this.height=a,this.m&&--fx===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!Er(this,0)}H(){return!!Er(this,1)}D(){return!!Er(this,2)}A(){return(e=Er(t=this,0))||(e=Ap(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return Ap(this)}j(){return Vv(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=io(this),r=bm(this);i.activeTexture(i.TEXTURE1),n=ss(r,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=Hv(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),$u(r,i,n),Dl(r,i,!1,()=>{Wv(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Tp(this)}),ym(r),Tp(this)}}t.push(n)}return new Qt(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&io(this).deleteTexture(Er(this,2)),fx=-1}};Qt.prototype.close=Qt.prototype.close,Qt.prototype.clone=Qt.prototype.F,Qt.prototype.getAsWebGLTexture=Qt.prototype.j,Qt.prototype.getAsFloat32Array=Qt.prototype.u,Qt.prototype.getAsUint8Array=Qt.prototype.A,Qt.prototype.hasWebGLTexture=Qt.prototype.D,Qt.prototype.hasFloat32Array=Qt.prototype.H,Qt.prototype.hasUint8Array=Qt.prototype.J;var fx=250,bT={color:"white",lineWidth:4,radius:6};function np(t){return{...bT,fillColor:(t=t||{}).color,...t}}function Sr(t,e){return t instanceof Function?t(e):t}function px(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function dl(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function wl(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function mx(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new Ks;let r=wl(t);n((t=new Qt([i],e.v,!1,r.canvas,t.o,e.width,e.height)).j()),t.close()}}function gx(t,e,n,i){var r=(function(l){return l.h||(l.h=new vT),l.h})(t),s=wl(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Dl(r,s,!0,()=>{(function(o,c,h,u){var d=o.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,o.u),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),o.G&&(function(f,p){if(f!==p)return!1;f=f.entries(),p=p.entries();for(let[_,m]of f){f=_;let g=m,b=p.next();if(b.done)return!1;let[A,w]=b.value;if(f!==A||g[0]!==w[0]||g[1]!==w[1]||g[2]!==w[2]||g[3]!==w[3])return!1}return!!p.next().done})(o.G,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,o.v);else{o.G=u;let f=Array(1024).fill(0);u.forEach((p,_)=>{if(p.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=p[0],f[4*_+1]=p[1],f[4*_+2]=p[2],f[4*_+3]=p[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,o.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(r,e,a,i),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4);var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}function xx(t,e,n,i){var r=wl(t),s=(function(o){return o.j||(o.j=new yT),o.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,l=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Dl(s,r,!0,()=>{var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,e),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,s.v),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,s.u),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,l),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),r.bindTexture(r.TEXTURE_2D,null),(o=s.h).activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}var Gn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=dl(this);e=np(e),n.save();var i=n.canvas,r=0;for(let s of t)n.fillStyle=Sr(e.fillColor,{index:r,from:s}),n.strokeStyle=Sr(e.color,{index:r,from:s}),n.lineWidth=Sr(e.lineWidth,{index:r,from:s}),(t=new Path2D).arc(s.x*i.width,s.y*i.height,Sr(e.radius,{index:r,from:s}),0,2*Math.PI),n.fill(t),n.stroke(t),++r;n.restore()}}u(t,e,n){if(t&&e){var i=dl(this);n=np(n),i.save();var r=i.canvas,s=0;for(let a of e){i.beginPath(),e=t[a.start];let l=t[a.end];e&&l&&(i.strokeStyle=Sr(n.color,{index:s,from:e,to:l}),i.lineWidth=Sr(n.lineWidth,{index:s,from:e,to:l}),i.moveTo(e.x*r.width,e.y*r.height),i.lineTo(l.x*r.width,l.y*r.height)),++s,i.stroke()}i.restore()}}D(t,e){var n=dl(this);e=np(e),n.save(),n.beginPath(),n.lineWidth=Sr(e.lineWidth,{}),n.strokeStyle=Sr(e.color,{}),n.fillStyle=Sr(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,r,s,a){var l=wl(i);mx(i,r,o=>{gx(i,o,s,a),(o=dl(i)).drawImage(l.canvas,0,0,o.canvas.width,o.canvas.height)})})(this,t,n,e):gx(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,r,s,a){var l=wl(i);mx(i,r,o=>{xx(i,o,s,a),(o=dl(i)).drawImage(l.canvas,0,0,o.canvas.width,o.canvas.height)})})(this,t,e,n):xx(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};function Qi(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Xv(t){var e=Qi(t,0);if(!e){e=ro(t);let n=Yu(t),i=new Uint8Array(t.width*t.height*4);$u(n,e,nu(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),ym(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function nu(t){var e=Qi(t,2);if(!e){let n=ro(t);e=iu(t);let i=Qi(t,1)||Xv(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),gl(t)}return e}function ro(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=Fn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function Yu(t){return t.i||(t.i=new Ks),t.i}function iu(t){var e=ro(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Qi(t,2);return n||(n=ss(Yu(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function gl(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function _x(t){var e=ro(t);return Dl(Yu(t),e,!0,()=>(function(n,i){var r=n.canvas;if(r.width===n.width&&r.height===n.height)return i();var s=r.width,a=r.height;return r.width=n.width,r.height=n.height,n=i(),r.width=s,r.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}Gn.prototype.close=Gn.prototype.close,Gn.prototype.drawConfidenceMask=Gn.prototype.F,Gn.prototype.drawCategoryMask=Gn.prototype.m,Gn.prototype.drawBoundingBox=Gn.prototype.D,Gn.prototype.drawConnectors=Gn.prototype.u,Gn.prototype.drawLandmarks=Gn.prototype.A,Gn.lerp=function(t,e,n,i,r){return px(i*(1-(t-e)/(n-e))+r*(1-(n-t)/(n-e)),i,r)},Gn.clamp=px;var xn=class{constructor(t,e,n,i,r,s,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=r,this.width=s,this.height=a,(this.v||this.o)&&--vx===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!Qi(this,0)}m(){return!!Qi(this,1)}D(){return!!Qi(this,2)}H(){return Xv(this)}A(){var t=Qi(this,1);return t||(nu(this),iu(this),t=_x(this),gl(this),this.h.push(t),this.v=!0),t}u(){return nu(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=ro(this),r=Yu(this);i.activeTexture(i.TEXTURE1),n=ss(r,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),$u(r,i,n),Dl(r,i,!1,()=>{iu(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),gl(this)}),ym(r),gl(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);nu(this),iu(this),n=_x(this),gl(this)}t.push(n)}return new xn(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&Qi(this,1).close(),this.o&&ro(this).deleteTexture(Qi(this,2)),vx=-1}};xn.prototype.close=xn.prototype.close,xn.prototype.clone=xn.prototype.F,xn.prototype.getAsWebGLTexture=xn.prototype.u,xn.prototype.getAsImageBitmap=xn.prototype.A,xn.prototype.getAsImageData=xn.prototype.H,xn.prototype.hasWebGLTexture=xn.prototype.D,xn.prototype.hasImageBitmap=xn.prototype.m,xn.prototype.hasImageData=xn.prototype.J;var vx=250;function Ui(...t){return t.map(([e,n])=>({start:e,end:n}))}var yx,ST=Gv((yx=zv(kv),class extends yx{get qa(){return this.l}Ba(t,e,n){Ue(this,e,i=>{var[r,s]=Ov(this,t,i);this.qa._addBoundTextureAsImageToStream(i,r,s,n)})}sa(t,e){Ji(this,t,e),Ue(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){ns(this,t,e),Ue(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),sr=class extends ST{};async function Sm(t,e,n){return tu(t,n.canvas??(mm()?void 0:document.createElement("canvas")),e,n)}async function ar(t,e,n){var{O:i,value:r}=await ja(e,n,()=>ks());return Sm(t,i,r)}async function or(t,e,n){var{O:i,value:r}=await ja(e,n,()=>ks());return Sm(t,i,{baseOptions:{modelAssetBuffer:r}})}async function lr(t,e,n){var{O:i,value:r}=await ja(e,n,()=>ks());return Sm(t,i,{baseOptions:{modelAssetPath:r}})}function qv(t,e,n,i){if(t.j&&i!==void 0){var r=vt(t.baseOptions,_u,3);r?.h()||r?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(r=new hv,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Fe(r,1,(s.left+s.right)/2),Fe(r,2,(s.top+s.bottom)/2),Fe(r,4,s.right-s.left),Fe(r,3,s.bottom-s.top)}else Fe(r,1,.5),Fe(r,2,.5),Fe(r,4,1),Fe(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Fe(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[s,a]=gm(e);n=Nn(r,4)*s/a,Fe(r,4,Nn(r,3)*a/s),Fe(r,3,n)}}t.h.addProtoToStream(r.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function cr(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");qv(t,e,n,t.H+1)}function hr(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");qv(t,e,n,i)}function wu(t,e,n,i){var r=e.data,s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new Qt([r],n,!1,t.h.l.canvas,t.U,s,e),i?t.F():t}var gi=class extends Mu{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new Ks,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",Ze(this.baseOptions,2,su(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};gi.prototype.close=gi.prototype.close;var ui=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},ke(t=this.i=new qu,0,1,e=new $t),Fe(this.i,2,.5),Fe(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Fe(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Fe(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},cr(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},hr(this,t,n,e),this.m}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect_in"),St(t,"detections");var e=new Di;Dr(e,FA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect_in"),_t(n,"DETECTIONS:detections"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=cv(s),this.m.detections.push(Pv(i));Ne(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ui.prototype.detectForVideo=ui.prototype.A,ui.prototype.detect=ui.prototype.u,ui.prototype.setOptions=ui.prototype.C,ui.createFromModelPath=function(t,e){return lr(ui,t,e)},ui.createFromModelBuffer=function(t,e){return or(ui,t,e)},ui.createFromOptions=function(t,e){return ar(ui,t,e)};var Mm=Ui([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),wm=Ui([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Em=Ui([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),$v=Ui([474,475],[475,476],[476,477],[477,474]),Am=Ui([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Tm=Ui([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Yv=Ui([469,470],[470,471],[471,472],[472,469]),Rm=Ui([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),jv=[...Mm,...wm,...Em,...Am,...Tm,...Rm],Kv=Ui([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function bx(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var mt=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,ke(t=this.i=new pv,0,1,e=new $t),this.A=new fv,ke(this.i,0,3,this.A),this.u=new qu,ke(this.i,0,2,this.u),Li(this.u,4,1),Fe(this.u,2,.5),Fe(this.A,2,.5),Fe(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"numFaces"in t&&Li(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Fe(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Fe(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Fe(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return bx(this),cr(this,t,e),this.m}I(t,e,n){return bx(this),hr(this,t,n,e),this.m}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect"),St(t,"face_landmarks");var e=new Di;Dr(e,kA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),_t(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,r)=>{for(let s of i)i=Il(s),this.m.faceLandmarks.push(Ll(i));Ne(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ne(this,i)}),this.outputFaceBlendshapes&&(St(t,"blendshapes"),_t(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=Xu(s),this.m.faceBlendshapes.push(pm(i.h()??[]));Ne(this,r)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ne(this,i)})),this.outputFacialTransformationMatrixes&&(St(t,"face_geometry"),_t(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=vt(i=OA(s),AA,2))&&this.m.facialTransformationMatrixes.push({rows:pi(i,1)??0??0,columns:pi(i,2)??0??0,data:Is(i,3,ri).slice()??[]});Ne(this,r)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ne(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};mt.prototype.detectForVideo=mt.prototype.I,mt.prototype.detect=mt.prototype.G,mt.prototype.setOptions=mt.prototype.C,mt.createFromModelPath=function(t,e){return lr(mt,t,e)},mt.createFromModelBuffer=function(t,e){return or(mt,t,e)},mt.createFromOptions=function(t,e){return ar(mt,t,e)},mt.FACE_LANDMARKS_LIPS=Mm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",mt.FACE_LANDMARKS_LIPS),mt.FACE_LANDMARKS_LEFT_EYE=wm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",mt.FACE_LANDMARKS_LEFT_EYE),mt.FACE_LANDMARKS_LEFT_EYEBROW=Em,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",mt.FACE_LANDMARKS_LEFT_EYEBROW),mt.FACE_LANDMARKS_LEFT_IRIS=$v,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",mt.FACE_LANDMARKS_LEFT_IRIS),mt.FACE_LANDMARKS_RIGHT_EYE=Am,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",mt.FACE_LANDMARKS_RIGHT_EYE),mt.FACE_LANDMARKS_RIGHT_EYEBROW=Tm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",mt.FACE_LANDMARKS_RIGHT_EYEBROW),mt.FACE_LANDMARKS_RIGHT_IRIS=Yv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",mt.FACE_LANDMARKS_RIGHT_IRIS),mt.FACE_LANDMARKS_FACE_OVAL=Rm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",mt.FACE_LANDMARKS_FACE_OVAL),mt.FACE_LANDMARKS_CONTOURS=jv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",mt.FACE_LANDMARKS_CONTOURS),mt.FACE_LANDMARKS_TESSELATION=Kv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",mt.FACE_LANDMARKS_TESSELATION);var Cm=Ui([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Sx(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Mx(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function wx(t,e=!0){var n=[];for(let r of t){var i=Xu(r);t=[];for(let s of i.h())i=e&&pi(s,1)!=null?pi(s,1)??0:-1,t.push({score:Nn(s,2)??0,index:i,categoryName:_n(Ot(s,3))??""??"",displayName:_n(Ot(s,4))??""??""});n.push(t)}return n}var Vn=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ke(t=this.m=new xv,0,1,e=new $t),this.A=new um,ke(this.m,0,2,this.A),this.G=new hm,ke(this.A,0,3,this.G),this.u=new gv,ke(this.A,0,2,this.u),this.i=new BA,ke(this.m,0,3,this.i),Li(this.u,3,1),Fe(this.u,2,.5),Fe(this.A,4,.5),Fe(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return vt(this.m,$t,1)}set baseOptions(t){ke(this.m,0,1,t)}C(t){if("numHands"in t&&Li(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Fe(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Fe(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Fe(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ha,n=e,i=_p(t.cannedGesturesClassifierOptions,vt(this.i,Ha,3)?.i());ke(n,0,2,i),ke(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&vt(this.i,Ha,3)?.h();return t.customGesturesClassifierOptions?(ke(n=e=new Ha,0,2,i=_p(t.customGesturesClassifierOptions,vt(this.i,Ha,4)?.i())),ke(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&vt(this.i,Ha,4)?.h(),this.v(t)}I(t,e){return Sx(this),cr(this,t,e),Mx(this)}M(t,e,n){return Sx(this),hr(this,t,n,e),Mx(this)}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect"),St(t,"hand_gestures"),St(t,"hand_landmarks"),St(t,"world_hand_landmarks"),St(t,"handedness");var e=new Di;Dr(e,zA,this.m);var n=new si;mi(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),_t(n,"HAND_GESTURES:hand_gestures"),_t(n,"LANDMARKS:hand_landmarks"),_t(n,"WORLD_LANDMARKS:world_hand_landmarks"),_t(n,"HANDEDNESS:handedness"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=Il(s),this.landmarks.push(Ll(i));Ne(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=$a(s),this.worldLandmarks.push(Ya(i));Ne(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,r)=>{this.gestures.push(...wx(i,!1)),Ne(this,r)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{this.handedness.push(...wx(i)),Ne(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function Ex(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Vn.prototype.recognizeForVideo=Vn.prototype.M,Vn.prototype.recognize=Vn.prototype.I,Vn.prototype.setOptions=Vn.prototype.C,Vn.createFromModelPath=function(t,e){return lr(Vn,t,e)},Vn.createFromModelBuffer=function(t,e){return or(Vn,t,e)},Vn.createFromOptions=function(t,e){return ar(Vn,t,e)},Vn.HAND_CONNECTIONS=Cm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Vn.HAND_CONNECTIONS);var Hn=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ke(t=this.i=new um,0,1,e=new $t),this.u=new hm,ke(this.i,0,3,this.u),this.m=new gv,ke(this.i,0,2,this.m),Li(this.m,3,1),Fe(this.m,2,.5),Fe(this.u,2,.5),Fe(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"numHands"in t&&Li(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Fe(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Fe(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Fe(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],cr(this,t,e),Ex(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],hr(this,t,n,e),Ex(this)}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect"),St(t,"hand_landmarks"),St(t,"world_hand_landmarks"),St(t,"handedness");var e=new Di;Dr(e,GA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),_t(n,"LANDMARKS:hand_landmarks"),_t(n,"WORLD_LANDMARKS:world_hand_landmarks"),_t(n,"HANDEDNESS:handedness"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=Il(s),this.landmarks.push(Ll(i));Ne(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=$a(s),this.worldLandmarks.push(Ya(i));Ne(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ne(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{var s=this.handedness,a=s.push,l=[];for(let o of i){i=Xu(o);let c=[];for(let h of i.h())c.push({score:Nn(h,2)??0,index:pi(h,1)??0??-1,categoryName:_n(Ot(h,3))??""??"",displayName:_n(Ot(h,4))??""??""});l.push(c)}a.call(s,...l),Ne(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Hn.prototype.detectForVideo=Hn.prototype.G,Hn.prototype.detect=Hn.prototype.A,Hn.prototype.setOptions=Hn.prototype.C,Hn.createFromModelPath=function(t,e){return lr(Hn,t,e)},Hn.createFromModelBuffer=function(t,e){return or(Hn,t,e)},Hn.createFromOptions=function(t,e){return ar(Hn,t,e)},Hn.HAND_CONNECTIONS=Cm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",Hn.HAND_CONNECTIONS);var Zv=Ui([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Ax(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Tx(t){try{if(!t.G)return t.i;t.G(t.i)}finally{_m(t)}}function jh(t,e){t=Il(t),e.push(Ll(t))}var lt=class extends gi{constructor(t,e){super(new sr(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,ke(t=this.m=new Sv,0,1,e=new $t),this.M=new hm,ke(this.m,0,2,this.M),this.ya=new VA,ke(this.m,0,3,this.ya),this.u=new qu,ke(this.m,0,4,this.u),this.I=new fv,ke(this.m,0,5,this.I),this.A=new yv,ke(this.m,0,6,this.A),this.R=new bv,ke(this.m,0,7,this.R),Fe(this.u,2,.5),Fe(this.u,3,.3),Fe(this.I,2,.5),Fe(this.A,2,.5),Fe(this.A,3,.3),Fe(this.R,2,.5),Fe(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return vt(this.m,$t,1)}set baseOptions(t){ke(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Fe(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Fe(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Fe(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Fe(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Fe(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Fe(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Fe(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,Ax(this),cr(this,t,i),Tx(this)}xa(t,e,n,i){var r=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,Ax(this),hr(this,t,r,e),Tx(this)}o(){var t=new _i;nn(t,"input_frames_image"),St(t,"pose_landmarks"),St(t,"pose_world_landmarks"),St(t,"face_landmarks"),St(t,"left_hand_landmarks"),St(t,"left_hand_world_landmarks"),St(t,"right_hand_landmarks"),St(t,"right_hand_world_landmarks");var e=new Di,n=new k1;mi(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))Ze(r,2,Lu(s,0,Sl));else{if(!(typeof s=="string"||s instanceof er||Pp(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Xa(r,2,Tu(s,!1),Bs())}})(n,this.m.h());var i=new si;mi(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),cu(i,8,k1,n),qt(i,"IMAGE:input_frames_image"),_t(i,"POSE_LANDMARKS:pose_landmarks"),_t(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),_t(i,"FACE_LANDMARKS:face_landmarks"),_t(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),_t(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),_t(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),_t(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),Ni(t,i),xm(this,t),this.h.attachProtoListener("pose_landmarks",(r,s)=>{jh(r,this.i.poseLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("pose_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("pose_world_landmarks",(r,s)=>{var a=this.i.poseWorldLandmarks;r=$a(r),a.push(Ya(r)),Ne(this,s)}),this.h.attachEmptyPacketListener("pose_world_landmarks",r=>{Ne(this,r)}),this.outputPoseSegmentationMasks&&(_t(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Su(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(r,s)=>{this.i.poseSegmentationMasks=[wu(this,r,!0,!this.G)],Ne(this,s)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",r=>{this.i.poseSegmentationMasks=[],Ne(this,r)})),this.h.attachProtoListener("face_landmarks",(r,s)=>{jh(r,this.i.faceLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",r=>{Ne(this,r)}),this.outputFaceBlendshapes&&(St(t,"extra_blendshapes"),_t(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(r,s)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(r=Xu(r),a.push(pm(r.h()??[]))),Ne(this,s)}),this.h.attachEmptyPacketListener("extra_blendshapes",r=>{Ne(this,r)})),this.h.attachProtoListener("left_hand_landmarks",(r,s)=>{jh(r,this.i.leftHandLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("left_hand_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("left_hand_world_landmarks",(r,s)=>{var a=this.i.leftHandWorldLandmarks;r=$a(r),a.push(Ya(r)),Ne(this,s)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("right_hand_landmarks",(r,s)=>{jh(r,this.i.rightHandLandmarks),Ne(this,s)}),this.h.attachEmptyPacketListener("right_hand_landmarks",r=>{Ne(this,r)}),this.h.attachProtoListener("right_hand_world_landmarks",(r,s)=>{var a=this.i.rightHandWorldLandmarks;r=$a(r),a.push(Ya(r)),Ne(this,s)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",r=>{Ne(this,r)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};lt.prototype.detectForVideo=lt.prototype.xa,lt.prototype.detect=lt.prototype.ea,lt.prototype.setOptions=lt.prototype.C,lt.createFromModelPath=function(t,e){return lr(lt,t,e)},lt.createFromModelBuffer=function(t,e){return or(lt,t,e)},lt.createFromOptions=function(t,e){return ar(lt,t,e)},lt.HAND_CONNECTIONS=Cm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",lt.HAND_CONNECTIONS),lt.POSE_CONNECTIONS=Zv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",lt.POSE_CONNECTIONS),lt.FACE_LANDMARKS_LIPS=Mm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",lt.FACE_LANDMARKS_LIPS),lt.FACE_LANDMARKS_LEFT_EYE=wm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",lt.FACE_LANDMARKS_LEFT_EYE),lt.FACE_LANDMARKS_LEFT_EYEBROW=Em,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",lt.FACE_LANDMARKS_LEFT_EYEBROW),lt.FACE_LANDMARKS_LEFT_IRIS=$v,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",lt.FACE_LANDMARKS_LEFT_IRIS),lt.FACE_LANDMARKS_RIGHT_EYE=Am,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",lt.FACE_LANDMARKS_RIGHT_EYE),lt.FACE_LANDMARKS_RIGHT_EYEBROW=Tm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",lt.FACE_LANDMARKS_RIGHT_EYEBROW),lt.FACE_LANDMARKS_RIGHT_IRIS=Yv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",lt.FACE_LANDMARKS_RIGHT_IRIS),lt.FACE_LANDMARKS_FACE_OVAL=Rm,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",lt.FACE_LANDMARKS_FACE_OVAL),lt.FACE_LANDMARKS_CONTOURS=jv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",lt.FACE_LANDMARKS_CONTOURS),lt.FACE_LANDMARKS_TESSELATION=Kv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",lt.FACE_LANDMARKS_TESSELATION);var di=class extends gi{constructor(t,e){super(new sr(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},ke(t=this.i=new Mv,0,1,e=new $t)}D(){return"ImageClassifier"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return ke(this.i,0,2,_p(t,vt(this.i,lm,2))),this.v(t)}u(t,e){return this.m={classifications:[]},cr(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},hr(this,t,n,e),this.m}o(){var t=new _i;nn(t,"input_image"),nn(t,"norm_rect"),St(t,"classifications");var e=new Di;Dr(e,HA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),qt(n,"IMAGE:input_image"),qt(n,"NORM_RECT:norm_rect"),_t(n,"CLASSIFICATIONS:classifications"),n.C(e),Ni(t,n),this.h.attachProtoListener("classifications",(i,r)=>{this.m=eT(CA(i)),Ne(this,r)}),this.h.attachEmptyPacketListener("classifications",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};di.prototype.classifyForVideo=di.prototype.A,di.prototype.classify=di.prototype.u,di.prototype.setOptions=di.prototype.C,di.createFromModelPath=function(t,e){return lr(di,t,e)},di.createFromModelBuffer=function(t,e){return or(di,t,e)},di.createFromOptions=function(t,e){return ar(di,t,e)};var ii=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect",!0),this.i=new wv,this.embeddings={embeddings:[]},ke(t=this.i,0,1,e=new $t)}D(){return"ImageEmbedder"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){var e=this.i,n=vt(this.i,q1,2);return n=n?l_(n):new q1,t.l2Normalize!==void 0?Ze(n,1,su(t.l2Normalize)):"l2Normalize"in t&&Ze(n,1),t.quantize!==void 0?Ze(n,2,su(t.quantize)):"quantize"in t&&Ze(n,2),ke(e,0,2,n),this.v(t)}m(t,e){return cr(this,t,e),this.embeddings}u(t,e,n){return hr(this,t,n,e),this.embeddings}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect"),St(t,"embeddings_out");var e=new Di;Dr(e,WA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),_t(n,"EMBEDDINGS:embeddings_out"),n.C(e),Ni(t,n),this.h.attachProtoListener("embeddings_out",(i,r)=>{i=DA(i),this.embeddings=(function(s){return{embeddings:Ys(s,LA,1).map(a=>{var l={headIndex:pi(a,3)??0??-1,headName:_n(Ot(a,4))??""??""};if(u_(a,1,eu))a=Is(a=dp(a,PA,1,eu),1,ri),l.floatEmbedding=a.slice();else{let o=new Uint8Array(0);l.quantizedEmbedding=dp(a,IA,2,eu)?.h()?.j()??o}return l}),timestampMs:Cv(Ot(s,2,void 0,ou)??c_)}})(i),Ne(this,r)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ii.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=K1(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=K1(j1(t.quantizedEmbedding),j1(e.quantizedEmbedding))}return t},ii.prototype.embedForVideo=ii.prototype.u,ii.prototype.embed=ii.prototype.m,ii.prototype.setOptions=ii.prototype.C,ii.createFromModelPath=function(t,e){return lr(ii,t,e)},ii.createFromModelBuffer=function(t,e){return or(ii,t,e)},ii.createFromOptions=function(t,e){return ar(ii,t,e)};var Rp=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function MT(t){var e=(function(n){return Ys(n,si,1)})(t.ga()).filter(n=>(_n(Ot(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(vt(e[0],Di,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=_n(Ot(n,1))??""})}function Rx(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Cx(t){try{let e=new Rp(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{_m(t)}}Rp.prototype.close=Rp.prototype.close;var Wn=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Av,this.I=new XA,ke(this.i,0,3,this.I),ke(t=this.i,0,1,e=new $t)}D(){return"ImageSegmenter"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?Ze(this.i,2,Ar(t.displayNamesLocale)):"displayNamesLocale"in t&&Ze(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){MT(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,Rx(this),cr(this,t,i),Cx(this)}G(t,e,n,i){var r=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,Rx(this),hr(this,t,r,e),Cx(this)}A(){return this.u}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect");var e=new Di;Dr(e,$A,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),n.C(e),Ni(t,n),xm(this,t),this.outputConfidenceMasks&&(St(t,"confidence_masks"),_t(n,"CONFIDENCE_MASKS:confidence_masks"),Su(this,"confidence_masks"),this.h.ta("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>wu(this,s,!0,!this.m)),Ne(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ne(this,i)})),this.outputCategoryMask&&(St(t,"category_mask"),_t(n,"CATEGORY_MASK:category_mask"),Su(this,"category_mask"),this.h.sa("category_mask",(i,r)=>{this.categoryMask=wu(this,i,!1,!this.m),Ne(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ne(this,i)})),St(t,"quality_scores"),_t(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,Ne(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Wn.prototype.getLabels=Wn.prototype.A,Wn.prototype.segmentForVideo=Wn.prototype.G,Wn.prototype.segment=Wn.prototype.segment,Wn.prototype.setOptions=Wn.prototype.C,Wn.createFromModelPath=function(t,e){return lr(Wn,t,e)},Wn.createFromModelBuffer=function(t,e){return or(Wn,t,e)},Wn.createFromOptions=function(t,e){return ar(Wn,t,e)};var wT={0:0,1:1,2:2,3:3};function ip(){return mm()?void 0:document.createElement("canvas")}var Xn=class extends Mu{constructor(t,e){super(new pT(t,e)),this.u=new Ks,this.delegate="CPU",this.i=0,this.baseOptions=new $t,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=gm(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:s,width:a,height:l}){if(a<=0||l<=0)throw Error(`Invalid image dimensions: ${a}x${l}. Dimensions must be positive.`);if(s%(a*l)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*l}).`);if((s/=a*l)!==4&&s!==3&&s!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);return s})({Ga:t.length,width:e,height:n});var r=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,r),this.m=r,!this.l._interactive_segmenter_set_image(this.i,r,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(o){o=o.map(({isCompleted:h,brushMode:u,point:d})=>{u=wT[u]??0,d=d.map(({x:p,y:_})=>{var m=new YA;return Xa(m,1,p==null?p:op(p),0),Xa(m,2,_==null?_:op(_),0),m});var f=new jA;return Xa(f,3,su(h),!1),Xa(f,1,Cr(u),0),up(f,2,d),f});var c=new KA;return up(c,1,o),ZA(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,r=n+8,s=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(s=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,r))===0)throw Error("Segmentation failed.");this.j?.ma(a);let o=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var l=new Float32Array(this.l.HEAPU8.buffer,s,this.l.HEAPU32[r/4]/4);let h=new Float32Array(l);if(l=o*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==l)throw Error("Unsupported channel count: "+h.length/l);return new Qt([h],!0,!1,this.h.l.canvas??void 0,this.u,o,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),s!==0&&this.l._free(s)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new _u;if(this.delegate==="GPU"){var e=new Q_;Tr(t,2,Rr,e)}else Li(e=new vA,1,4),Tr(t,1,Rr,e);if(ke(this.baseOptions,0,3,t),t=UA(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};async function ET(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],r=0;;){let{done:s,value:a}=await n.read();if(s)break;i.push(a),r+=a.byteLength}n=new Uint8Array(r),r=0;for(let s of i)n.set(s,r),r+=s.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function Vs(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function fl(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function rp(t,e){var n=e.baseOptions??{},i=(function(u){if((u=u??"GPU")!=="CPU"&&u!=="GPU")throw Error(`Unsupported delegate: ${String(u)}`);return u})(n.delegate),r=e.gpuOptions?.device,s=(function(u){switch(u){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${u}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var l of a)if(l.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await ET(n)).byteLength===0)throw Error("The model asset is empty.");(l=await Bv(Vt,t.wasmLoaderPath,null,null,{locateFile:u=>u.endsWith(".wasm")?t.wasmBinaryPath.toString():u})).delegate=i,l.i=Dv("MaskTracker","VIDEO",l.ha());var o=l.h,c=0,h=0;try{if(i==="GPU"&&r)o.preinitializedWebGPUDevice=r;else if(i==="GPU"){let d=o.preinitializedWebGPUDevice!==void 0;if(!await _T(o))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");d||(l.u=o.preinitializedWebGPUDevice??null)}if(c=Vs(o,n.byteLength),o.HEAPU8.set(n,c),a.length>0)for(h=Vs(o,4*a.length*4),r=0;r<a.length;++r)o.HEAPF32.set(a[r],(h>>2)+4*r);let u=await o.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,s,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!u)throw Error(`MaskTracker.create failed: ${Pm(l)}`);return l.handle=u,l.i.ja(),l}catch(u){try{l.i.close()}finally{Jv(l)}throw u}finally{c&&o._free(c),h&&o._free(h)}}function Pm(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function Jv(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function Eu(t,e,n,i,r){var s=t.D.length;if(n=t.h.ccall(n,"number",i,r),t=Pm(t,s),!n)throw Error(`${e} failed: ${t}`)}function Mr(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function Px(t,e,n,i,r){var s=r.positivePoints??[],a=r.negativePoints??[],l=s.length+a.length,o=0;try{if(l>0){let h=(o=Vs(t.h,3*l*4))>>2;for(let u=0;u<s.length;++u)t.h.HEAPF32[h]=s[u].x,t.h.HEAPF32[h+1]=s[u].y,t.h.HEAPF32[h+2]=1,h+=3;for(s=0;s<a.length;++s)t.h.HEAPF32[h]=a[s].x,t.h.HEAPF32[h+1]=a[s].y,t.h.HEAPF32[h+2]=0,h+=3}let c=r.box;Eu(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,o,l,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{o&&t.h._free(o)}}function Ix(t,e,n,i,r){var s=r.positiveStrokes??[];r=r.negativeStrokes??[];var a=[...s,...r],l=0;for(var o of a)l+=o.points.length;var c=o=0;try{a.length>0&&(o=Vs(t.h,4*a.length)),l>0&&(c=Vs(t.h,2*l*4)),l=c>>2;for(let h=0;h<a.length;++h){let u=a[h].points;t.h.HEAP32[(o>>2)+h]=u.length;for(let d of u)t.h.HEAPF32[l]=d.x,t.h.HEAPF32[l+1]=d.y,l+=2}Eu(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,o,s.length,r.length])}finally{o&&t.h._free(o),c&&t.h._free(c)}}function Lx(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{Jv(t)}}}}Xn.prototype.close=Xn.prototype.close,Xn.prototype.segment=Xn.prototype.segment,Xn.prototype.setImage=Xn.prototype.G,Xn.prototype.setOptions=Xn.prototype.C,Xn.createFromModelPath=async function(t,e){var{O:n,value:i}=await ja(t,e,()=>ks());return tu(Xn,ip(),n,{baseOptions:{modelAssetPath:i}})},Xn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await ja(t,e,()=>ks());return tu(Xn,ip(),n,{baseOptions:{modelAssetBuffer:i}})},Xn.createFromOptions=async function(t,e){var{O:n,value:i}=await ja(t,e,()=>ks());return t=i.canvas??ip(),tu(Xn,t,n,i)};var Vt=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new tT,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){Mr(this),fl(t),Px(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){Mr(this),fl(t),Ix(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){Mr(this),fl(t),Px(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){Mr(this),fl(t),Ix(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return Mr(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){Mr(this),fl(t),Eu(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){Mr(this),Eu(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(Mr(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,l){if(typeof ImageData<"u"?l instanceof ImageData:"data"in l)return l;var o=typeof HTMLVideoElement<"u"&&l instanceof HTMLVideoElement?l.videoWidth:l.width,c=typeof HTMLVideoElement<"u"&&l instanceof HTMLVideoElement?l.videoHeight:l.height;if(o<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(o,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===o&&a.o.height===c||(a.o.width=o,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,o,c),a.v.drawImage(l,0,0,o,c),a.v.getImageData(0,0,o,c)})(this,t);t=n.width;var i=n.height,r=n.data,s=r.byteLength;if(!(r instanceof Uint8ClampedArray)||t<=0||i<=0||s!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,l){return new Promise((o,c)=>{a.j.push(()=>{l().then(o,c).finally(()=>{a.h=!1,Z1(a)})}),Z1(a)})})(this.U,()=>(async function(a,l,o){Mr(a);var c=l.width,h=l.height,u=(l=l.data).byteLength;u>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=Vs(a.h,u),a.F=u),a.h.HEAPU8.set(l,a.j),a.A=!0;try{var d=a.J++;a.delegate==="GPU"?a.i?.la(d):a.i?.ka(d);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,u,c,h,o],{async:!0})}catch(w){throw a.D.length=0,w}if(!f)throw Error(`trackForVideo() failed: ${Pm(a)}`);a.D.length=0,a.i?.ma(d);let p=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),_=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),m=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),g=Vs(a.h,28);c=g+4,h=[];try{for(d=0;d<p;++d){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,d,g,c]))throw Error(`trackForVideo() failed to read object ${d}.`);f=c>>2;let w,R=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,d]);if(R&&_>0&&m>0){let M=new Uint8ClampedArray(_*m*4);M.set(a.h.HEAPU8.subarray(R,R+M.length)),w=new ImageData(M,_,m)}h.push({id:a.h.HEAP32[g>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:w})}}finally{a.h._free(g)}let b,A=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(A&&_>0&&m>0){let w=new Uint8ClampedArray(_*m*4);w.set(a.h.HEAPU8.subarray(A,A+w.length)),b=new ImageData(w,_,m)}return{objects:h,categoryMask:b,timestampMs:o}}finally{if(a.A=!1,a.m)try{Lx(a)}catch(p){console.error("MaskTracker.close() failed:",p)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||Lx(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};Vt.prototype.close=Vt.prototype.close,Vt.prototype.trackForVideo=Vt.prototype.R,Vt.prototype.reset=Vt.prototype.K,Vt.prototype.removeObject=Vt.prototype.I,Vt.prototype.supportsStrokes=Vt.prototype.M,Vt.prototype.updateObjectFromStrokes=Vt.prototype.ea,Vt.prototype.updateObject=Vt.prototype.ca,Vt.prototype.addObjectFromStrokes=Vt.prototype.L,Vt.prototype.addObject=Vt.prototype.G,Vt.createFromModelBuffer=function(t,e,n="GPU"){return rp(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},Vt.createFromModelPath=function(t,e,n="GPU"){return rp(t,{baseOptions:{modelAssetPath:e,delegate:n}})},Vt.createFromOptions=rp;var fi=class extends gi{constructor(t,e){super(new sr(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},ke(t=this.i=new Tv,0,1,e=new $t)}D(){return"ObjectDetector"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?Ze(this.i,2,Ar(t.displayNamesLocale)):"displayNamesLocale"in t&&Ze(this.i,2),t.maxResults!==void 0?Li(this.i,3,t.maxResults):"maxResults"in t&&Ze(this.i,3),t.scoreThreshold!==void 0?Fe(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&Ze(this.i,4),t.categoryAllowlist!==void 0?hu(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&Ze(this.i,5),t.categoryDenylist!==void 0?hu(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&Ze(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},cr(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},hr(this,t,n,e),this.m}o(){var t=new _i;nn(t,"input_frame_gpu"),nn(t,"norm_rect"),St(t,"detections");var e=new Di;Dr(e,JA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),qt(n,"IMAGE:input_frame_gpu"),qt(n,"NORM_RECT:norm_rect"),_t(n,"DETECTIONS:detections"),n.C(e),Ni(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=cv(s),this.m.detections.push(Pv(i));Ne(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Ne(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};fi.prototype.detectForVideo=fi.prototype.A,fi.prototype.detect=fi.prototype.u,fi.prototype.setOptions=fi.prototype.C,fi.createFromModelPath=function(t,e){return lr(fi,t,e)},fi.createFromModelBuffer=function(t,e){return or(fi,t,e)},fi.createFromOptions=function(t,e){return ar(fi,t,e)};var Cp=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function Dx(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Nx(t){try{let e=new Cp(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{_m(t)}}Cp.prototype.close=Cp.prototype.close;var An=class extends gi{constructor(t,e){super(new sr(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,ke(t=this.i=new Rv,0,1,e=new $t),this.A=new bv,ke(this.i,0,3,this.A),this.m=new yv,ke(this.i,0,2,this.m),Li(this.m,4,1),Fe(this.m,2,.5),Fe(this.A,2,.5),Fe(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return vt(this.i,$t,1)}set baseOptions(t){ke(this.i,0,1,t)}C(t){return"numPoses"in t&&Li(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Fe(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Fe(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Fe(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,Dx(this),cr(this,t,i),Nx(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Dx(this),hr(this,t,r,e),Nx(this)}o(){var t=new _i;nn(t,"image_in"),nn(t,"norm_rect"),St(t,"normalized_landmarks"),St(t,"world_landmarks"),St(t,"segmentation_masks");var e=new Di;Dr(e,QA,this.i);var n=new si;mi(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),qt(n,"IMAGE:image_in"),qt(n,"NORM_RECT:norm_rect"),_t(n,"NORM_LANDMARKS:normalized_landmarks"),_t(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),Ni(t,n),xm(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,r)=>{this.landmarks=[];for(let s of i)i=Il(s),this.landmarks.push(Ll(i));Ne(this,r)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ne(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,r)=>{this.worldLandmarks=[];for(let s of i)i=$a(s),this.worldLandmarks.push(Ya(i));Ne(this,r)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ne(this,i)}),this.outputSegmentationMasks&&(_t(n,"SEGMENTATION_MASK:segmentation_masks"),Su(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,r)=>{this.segmentationMasks=i.map(s=>wu(this,s,!0,!this.u)),Ne(this,r)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ne(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};An.prototype.detectForVideo=An.prototype.I,An.prototype.detect=An.prototype.G,An.prototype.setOptions=An.prototype.C,An.createFromModelPath=function(t,e){return lr(An,t,e)},An.createFromModelBuffer=function(t,e){return or(An,t,e)},An.createFromOptions=function(t,e){return ar(An,t,e)},An.POSE_CONNECTIONS=Zv,Dt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",An.POSE_CONNECTIONS);async function ey(){let t=await is.forVisionTasks(new URL("./wasm",document.baseURI).href);return An.createFromOptions(t,{baseOptions:{modelAssetPath:new URL("./assets/pose.task",document.baseURI).href,delegate:"CPU"},runningMode:"IMAGE",numPoses:1,outputSegmentationMasks:!1,minPoseDetectionConfidence:.37,minPosePresenceConfidence:.38})}function ty(t,e,n){let i=document.createElement("canvas"),r=i.getContext("2d",{alpha:!1}),{width:s,height:a,media:l}=n,o=Math.min(1,760/Math.max(s,a)),c=t>=3?[0,1,-1]:[0],h=0;function u(d){i.width=Math.ceil((d?a:s)*o*1.18),i.height=Math.ceil((d?s:a)*o*1.18),r.fillStyle="#252e3b",r.fillRect(0,0,i.width,i.height),r.translate(i.width/2,i.height/2),r.rotate(d*Math.PI/2),r.scale(o,o),r.translate(-s/2,-a/2),r.drawImage(l,0,0,s,a);let f=r.getTransform().inverse(),p=e.detect(i);try{if(!p.landmarks?.length)return null;let _=p.landmarks[0].map(({x:m,y:g,visibility:b})=>{let A=f.transformPoint({x:m*i.width,y:g*i.height});return{x:A.x,y:A.y,visibility:b}});return f1(t,_,s,a)}finally{p.close?.()}}return function(){let f=null;for(let p of new Set([h,...c])){let _=u(p);if(_&&(!f||_.quality>f.quality)&&(h=p,f=_),f&&f.quality>.76)break}return f}}function Qv(t,e,n,i){return new Promise((r,s)=>{if(n.aborted){s(n.reason);return}let a=()=>h(),l=()=>h(new Error("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4EFD\u6587\u4EF6\u3002\u8BF7\u8BD5\u8BD5 JPG\u3001PNG \u56FE\u7247\u6216 H.264 \u7F16\u7801\u7684 MP4 \u89C6\u9891\u3002")),o=()=>h(n.reason),c=setTimeout(()=>h(new Error("\u8BFB\u53D6\u8D85\u65F6\uFF0C\u8BF7\u6362\u7528\u8F83\u77ED\u7684\u89C6\u9891\u6216\u622A\u56FE\u3002")),18e3);function h(u){clearTimeout(c),t.removeEventListener(e,a),t.removeEventListener("error",l),n.removeEventListener("abort",o),u?s(u):r()}t.addEventListener(e,a),t.addEventListener("error",l),n.addEventListener("abort",o,{once:!0});try{i()}catch(u){h(u)}})}async function ny(t,e){if(!t||!t.size)throw Error("\u6CA1\u6709\u8BFB\u5230\u56FE\u7247\u6216\u89C6\u9891\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002");let n=t.type.startsWith("video/")||/\.(mp4|mov|m4v|webm|ogv)$/i.test(t.name);if(!n&&!/^image\/(?!svg)/i.test(t.type)&&!/\.(png|jpe?g|webp|bmp|avif|heic)$/i.test(t.name))throw Error("\u8BF7\u9009\u62E9\u4E00\u5F20\u7167\u7247\u6216\u4E00\u6BB5\u89C6\u9891\u3002");let i=URL.createObjectURL(t),r=n?document.createElement("video"):new Image;n&&(r.preload="auto",r.playsInline=!0,r.muted=!0);let s=()=>{URL.revokeObjectURL(i),r.removeAttribute("src"),n&&r.load()};if(e.aborted)throw s(),e.reason;e.addEventListener("abort",s,{once:!0}),await Qv(r,n?"loadeddata":"load",e,()=>{r.src=i});let a=n?r.videoWidth:r.naturalWidth,l=n?r.videoHeight:r.naturalHeight;if(!a||!l)throw Error("\u56FE\u7247\u6216\u89C6\u9891\u5C3A\u5BF8\u5F02\u5E38\uFF0C\u8BF7\u6362\u4E00\u4E2A\u6587\u4EF6\u3002");if(n&&(!Number.isFinite(r.duration)||r.duration<=0))throw Error("\u89C6\u9891\u957F\u5EA6\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u6362\u4E00\u6BB5\u672C\u673A\u5F55\u5236\u7684\u89C6\u9891\u3002");let o=n?r.duration:0,c=Math.max(0,o-.025);return{media:r,width:a,height:l,video:n,duration:o,end:c,seek:async u=>{!n||Math.abs(r.currentTime-u)<1e-4&&!r.seeking&&r.readyState>=2||await Qv(r,"seeked",e,()=>{r.currentTime=Math.max(0,Math.min(c,u))})}}}var Lm="#91face",ay="#ffc281",Nl=t=>`<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,AT=Nl('<path d="M6 6l12 12M18 6L6 18"/>'),TT=Nl('<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>'),RT=Nl('<path d="M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>'),CT=Nl('<path d="M4 5H2V2h4m12 0h4v4M2 18v4h4m12 0h4v-4"/><path d="m6 16 5-5 4 1 3-6"/><circle cx="11" cy="11" r="1.5"/><circle cx="15" cy="12" r="1.5"/>'),PT=Nl('<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>'),iy=()=>new Promise(t=>setTimeout(t,8)),ju=t=>{let e=Math.round(t*10);return Math.floor(e/600)+":"+(e%600/10).toFixed(1).padStart(4,"0")},ry=(t,e)=>Math.round(t.measure(e))+"\xB0";function IT(t,e){return`
   <div class="mlai-head">
    <h2 id="mlai-title">${CT}AI \u5BF9\u7167</h2><span>${String(e).padStart(2,"0")}\u3000${t.name}</span>
    <button class="mlai-icon" data-a="close" aria-label="\u5173\u95ED AI \u5BF9\u7167">${AT}</button>
   </div>
   <input data-a="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,video/*" hidden>
   <div class="mlai-intro" data-a="intro">
    <div class="mlai-drop">
     <div class="mlai-spot">${RT}</div>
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
      <button data-a="save" class="mlai-primary">${PT} \u4FDD\u5B58\u5BF9\u7167\u56FE</button>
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
   <div class="mlai-foot">${TT}<span>\u672C\u673A\u8BC6\u522B\uFF0C\u6587\u4EF6\u4E0D\u4F1A\u4E0A\u4F20\u3002\u5173\u95ED\u540E\u6E05\u9664\u672C\u6B21\u5BF9\u7167\u3002</span></div>`}function sy(t,e,n,i,r){t.save(),t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(2,5,10,.82)",t.shadowBlur=r*.85,t.strokeStyle=n,t.lineWidth=r*.6,i&&t.setLineDash([r*1.35,r*1.2]),t.beginPath();for(let s=0;s<e.length;s++)s?t.lineTo(...e[s]):t.moveTo(...e[s]);t.stroke(),t.setLineDash([]);for(let s of e)t.beginPath(),t.arc(s[0],s[1],r*(i?1.28:.72),0,Math.PI*2),t.fillStyle=n,i?(t.lineWidth=r*.43,t.stroke()):t.fill();t.restore()}function LT(t,e,n,i,r){let s=document.createElement("canvas");s.width=1440;let a=Math.min(1440/t.width,1490/t.height),l=Math.round(t.height*a),o=Math.round(t.width*a);s.height=l+296;let c=s.getContext("2d");c.fillStyle="#0d151f",c.fillRect(0,0,s.width,s.height),c.drawImage(t,(s.width-o)/2,100,o,l);let h=(u,d,f,p,_,m="left")=>{c.fillStyle=p,c.textAlign=m,c.font="500 "+_+'px "Microsoft Yahei", sans-serif',c.fillText(u,d,f)};h("\u6C90\u5149\u5B9E\u9A8C\u5BA4   /   AI \u5BF9\u7167",48,66,Lm,37),h(e,1390,66,"#f5f8ff",39,"right"),h(n[0],48,l+181,ay,40),h(n[1],474,l+181,Lm,40),h(i,1390,l+181,"#f5f8ff",34,"right"),h("\u6309\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u7684\u753B\u9762\u4F4D\u7F6E\u4F30\u7B97\uFF0C\u53D7\u673A\u4F4D\u548C\u906E\u6321\u5F71\u54CD\uFF0C\u4EC5\u4F9B\u52A8\u4F5C\u5BF9\u7167\u3002",48,l+246,"#b9c6d5",27),s.toBlob(u=>{if(!u||!t.isConnected)return;let d=URL.createObjectURL(u),f=document.createElement("a");f.href=d,f.download="\u6C90\u5149\u5B9E\u9A8C\u5BA4_"+e+"_\u5BF9\u7167.png",f.click(),setTimeout(()=>URL.revokeObjectURL(d),4e3),r()},"image/png")}var Im=null;function oy({id:t,reference:e,onProgress:n,onClose:i,sample:r}){Im?.();let s=ll[t],a=p1(t,e),l=document.createElement("dialog");l.setAttribute("aria-labelledby","mlai-title"),l.className="mlai",l.innerHTML=IT(s,t),document.body.append(l);let o=Object.fromEntries([...l.querySelectorAll("[data-a]")].map(C=>[C.dataset.a,C])),c=o.canvas.getContext("2d",{alpha:!1}),h=null,u=null,d=null,f=!1,p=null,_;function m(){p?.abort(),p=null,h=null,clearTimeout(_),o.file.value="",o.canvas.width=o.canvas.height=1,o.scrub.disabled=!0,o.peak.disabled=!0,o.scrub.oninput=null,o.scrub.onchange=null,o.peak.onclick=null,E=null,o.calibrate.hidden=!0,o.canvas.classList.remove("editable"),o.work.hidden=!0,o.intro.hidden=!1,o.error.hidden=!0,l.classList.remove("mlai-loaded")}function g(){f||(f=!0,m(),u?.close(),u=d=null,l.close(),l.remove(),Im=null,i?.())}Im=g;function b(C){m(),o.error.textContent=C?.message||"\u5F53\u524D\u6587\u4EF6\u65E0\u6CD5\u5206\u6790\uFF0C\u8BF7\u66F4\u6362\u7167\u7247\u6216\u89C6\u9891\u3002",o.error.hidden=!1}async function A(){return d||(d=ey().then(C=>f?(C.close(),null):(u=C,C)).catch(()=>{throw d=null,Error("\u65E0\u6CD5\u542F\u52A8\u672C\u5730 AI \u6A21\u578B\uFF0C\u8BF7\u901A\u8FC7\u5B9E\u9A8C\u5BA4\u7684\u672C\u5730\u7F51\u5740\u6253\u5F00\uFF0C\u6216\u6362\u7528\u652F\u6301 WebAssembly \u7684\u6D4F\u89C8\u5668\u3002")})),d}function w(C){o.loading.hidden=!1,o.status.textContent=C,o.found.hidden=o.unclear.hidden=!0,o.busy.hidden=!1}function R(C){let{media:F,width:B,height:k}=h.input,{x:q,y:G,w:X,h:re}=C||{x:0,y:0,w:B,h:k},ce=Math.min(1,1800/Math.max(X,re)),Be=Math.max(1,Math.round(X*ce)),Y=Math.max(1,Math.round(re*ce));return(o.canvas.width!==Be||o.canvas.height!==Y)&&(o.canvas.width=Be,o.canvas.height=Y),c.fillStyle="#182331",c.fillRect(0,0,o.canvas.width,o.canvas.height),c.drawImage(F,q*ce,G*ce,B*ce,k*ce),Q=>Q.map(ge=>[(ge[0]+q)*ce,(ge[1]+G)*ce])}function M(C,F=!1){let{hit:B,layout:k}=h;if(!B)return;let q=a.project(B,C);o.mine.textContent=ry(s,B.pose),o.target.textContent=ry(s,q),o.pose.value=String(C),o.compare.textContent=F?"\u6700\u63A5\u8FD1\u7684\u793A\u8303 \xB7 "+C+"%":C===100?"\u5BF9\u7167\u505C\u4F4F\u59FF\u52BF":C===0?"\u5BF9\u7167\u8D77\u59CB\u59FF\u52BF":"\u793A\u8303\u8FDB\u5EA6 "+C+"%",o.focus.textContent=h.demo?"\u8BD5\u7528\u56FE\u4E5F\u7531 AI \u73B0\u573A\u4F30\u70B9\uFF0C\u4E0E\u793A\u8303\u6807\u8BB0\u53EF\u80FD\u6709\u504F\u5DEE\u3002":s.focus,o.saved.textContent="\u542B\u539F\u753B\u9762\uFF0C\u4FDD\u5B58\u524D\u8BF7\u7559\u610F\u4E2A\u4EBA\u9690\u79C1\u3002";let G=R(k),X=Math.max(.9,Math.max(o.canvas.width,o.canvas.height)*.01);sy(c,G(B.pose),ay,!1,X),sy(c,G(q),Lm,!0,X),n?.(C/100)}function x(C,F,B=!1){if(E=null,o.calibrate.hidden=!C,o.restore.disabled=!0,o.canvas.classList.toggle("editable",!!C),o.subject.textContent=h.demo?"\u8BC6\u522B\u7ED3\u679C":"\u6211\u7684\u52A8\u4F5C",h.prediction=C,h.hit=C,o.loading.hidden=o.busy.hidden=!0,o.found.hidden=!C,o.unclear.hidden=!!C,o.clock.textContent=ju(F)+" / "+ju(h.input.duration),o.scrub.value=String(F),C){h.match=a.match(C);let{width:k,height:q}=h.input,G=Array.from({length:21},(Q,ge)=>a.project(C,5*ge)).flat(),X=.024*Math.max(k,q),re=G.map(([Q])=>Q),ce=G.map(([,Q])=>Q),Be=Math.max(0,X-Math.min(...re)),Y=Math.max(0,X-Math.min(...ce));h.layout={x:Be,y:Y,w:Be+Math.max(k,X+Math.max(...re)),h:Y+Math.max(q,X+Math.max(...ce))},M(B?100:h.match,!B)}else o.mine.textContent=o.target.textContent="",R(),o.again.textContent=h.input.video?"\u53EF\u4EE5\u62D6\u52A8\u4E0B\u65B9\u8FDB\u5EA6\u6761\uFF0C\u6362\u4E00\u5E27\u518D\u770B\u3002":"\u8BF7\u6362\u4E00\u5F20\u6E05\u6670\u7684\u4FA7\u9762\u7167\u7247\u518D\u8BD5\u3002"}async function S(C,F,B){let k=Math.max(2,Math.min(36,Math.ceil(C.duration*6)+1)),q=null,G=0;for(let Y=0;Y<k;Y++){let Q=C.end*Y/(k-1);if(await C.seek(Q),B.aborted||(o.status.textContent="\u9010\u5E27\u62BD\u6837\u3000"+(Y+1)+" / "+k,R(),await iy(),B.aborted))return;let ge=F();ge&&(G++,(!q||ge.score>q.hit.score)&&(q={hit:ge,t:Q}))}let X=q?.t??0;if(await C.seek(X),B.aborted)return;x(q?.hit??null,X),o.scrub.max=String(C.end),o.scrub.value=String(X),o.video.hidden=!1,o.scrub.disabled=!1,o.peak.disabled=!G,o.peak.textContent=G?G===1?"\u5DF2\u8BC6\u522B\u5E27":"\u62BD\u6837 \xB7 "+s.peak:"\u672A\u627E\u5230\u6E05\u6670\u5E27",o.peak.title="\u5728 "+k+" \u4E2A\u62BD\u6837\u753B\u9762\u4E2D\u8BC6\u522B\u51FA "+G+" \u5E27";let re=0,ce=async(Y,Q,ge=!1)=>{try{if(await C.seek(Y),B.aborted||re!==Q)return;let Pe=ge?q.hit:F();x(Pe,Y,!1)}catch(Pe){!B.aborted&&re===Q&&b(Pe)}};function Be(Y,Q=0,ge=!1){clearTimeout(_);let Pe=++re;o.save.disabled=!0,o.clock.textContent=ju(Y)+" / "+ju(C.duration),o.loading.hidden=!1,o.status.textContent="\u8BFB\u53D6\u753B\u9762\u2026",_=setTimeout(async()=>{await ce(Y,Pe,ge),!B.aborted&&re===Pe&&(o.save.disabled=!1)},Q)}o.peak.onclick=()=>{q&&Be(q.t,0,!0)},o.scrub.oninput=()=>Be(+o.scrub.value,95),o.scrub.onchange=()=>Be(+o.scrub.value)}async function D(C,F=!1){m(),p=new AbortController;let{signal:B}=p;o.intro.hidden=!0,o.work.hidden=!1,o.video.hidden=!0,o.save.disabled=!1,l.classList.add("mlai-loaded"),o.source.textContent=F?"\u793A\u8303\u56FE\u8BD5\u7528":"\u672C\u673A\u6587\u4EF6",o.subject.textContent=F?"\u8BC6\u522B\u7ED3\u679C":"\u6211\u7684\u52A8\u4F5C",w("\u6B63\u5728\u8BFB\u53D6\u753B\u9762\u2026");try{if(F&&(C=await r()),B.aborted)return;let k=await ny(C,B);if(B.aborted)return;h={input:k,demo:F},R(),w("\u6B63\u5728\u542F\u52A8\u672C\u673A\u8BC6\u522B\u2026");let q=await A();if(B.aborted)return;let G=ty(t,q,k);if(w("\u6B63\u5728\u8BC6\u522B\u5173\u8282\u70B9\u2026"),await iy(),B.aborted)return;k.video?await S(k,G,B):x(G(),0)}catch(k){if(B.aborted)return;b(k instanceof Error&&/[\u4e00-\u9fa5]/.test(k.message)?k:Error("\u8BC6\u522B\u9047\u5230\u95EE\u9898\uFF0C\u8BF7\u8BD5\u8BD5\u66F4\u6E05\u6670\u7684\u7167\u7247\u6216\u8F83\u77ED\u7684\u89C6\u9891\u3002"))}}let E=null;function L(C){let{width:F,height:B,left:k,top:q}=o.canvas.getBoundingClientRect(),G=h.layout,X=Math.min(F/G.w,B/G.h),re=(C.clientX-k-F/2)/X+G.w/2-G.x,ce=(C.clientY-q-B/2)/X+G.h/2-G.y;return{x:re,y:ce,scale:X}}function O(C){if(!h?.hit||!o.loading.hidden||o.found.hidden)return-1;let{x:F,y:B,scale:k}=L(C),q=h.hit.pose.map(([X,re])=>Math.hypot(X-F,re-B)*k),G=Math.min(...q);return G>(C.pointerType==="touch"?30:19)?-1:q.indexOf(G)}o.canvas.onpointerdown=C=>{if(E||C.button!==0)return;let F=O(C);if(F<0)return;let{x:B,y:k}=L(C),[q,G]=h.hit.pose[F];E={id:C.pointerId,i:F,dx:q-B,dy:G-k},o.canvas.setPointerCapture(C.pointerId)},o.canvas.onpointermove=C=>{if(!E){o.canvas.style.cursor=O(C)<0?"default":"grab";return}if(C.pointerId!==E.id||!h?.hit||!o.loading.hidden)return;let{width:F,height:B}=h.input,{x:k,y:q}=L(C),G=h.hit.pose.slice(),X=[Math.max(0,Math.min(F,k+E.dx)),Math.max(0,Math.min(B,q+E.dy))];G.some(([re,ce],Be)=>Math.abs(Be-E.i)===1&&Math.hypot(re-X[0],ce-X[1])<.034*Math.min(F,B))||(G[E.i]=X,h.hit={...h.hit,pose:G},h.match=a.match(h.hit),o.canvas.style.cursor="grabbing",o.restore.disabled=!1,o.subject.textContent="\u5DF2\u6821\u51C6",M(+o.pose.value),o.focus.textContent="\u5DF2\u624B\u52A8\u6821\u51C6\u8FD9\u4E00\u5E27\u3002"+s.focus)};function P(C){C.pointerId===E?.id&&(E=null,o.canvas.style.cursor="grab")}for(let C of["pointerup","pointercancel","lostpointercapture"])o.canvas.addEventListener(C,P);return o.restore.onclick=()=>{h?.prediction&&(h.hit=h.prediction,h.match=a.match(h.hit),o.restore.disabled=!0,o.subject.textContent=h.demo?"\u8BC6\u522B\u7ED3\u679C":"\u6211\u7684\u52A8\u4F5C",M(+o.pose.value))},o.change.onclick=m,o.select.onclick=()=>o.file.click(),o.demo.hidden=!r,o.demo.onclick=()=>D(null,!0),o.file.onchange=()=>{let C=o.file.files?.[0];C&&D(C)},o.pose.oninput=()=>M(+o.pose.value),o.match.onclick=()=>M(h.match,!0),o.start.onclick=()=>M(0),o.hold.onclick=()=>M(100),o.save.onclick=()=>{h?.hit&&LT(o.canvas,s.name,[o.subject.textContent+"\u3000"+o.mine.textContent,"\u793A\u8303\u3000"+o.target.textContent],s.metric,()=>{f||(o.saved.textContent="\u5BF9\u7167\u56FE\u5DF2\u751F\u6210\uFF0C\u8BF7\u67E5\u770B\u6D4F\u89C8\u5668\u4E0B\u8F7D\u3002")})},l.addEventListener("dragover",C=>{C.preventDefault(),l.classList.add("mlai-drag")}),l.addEventListener("dragleave",C=>{l.contains(C.relatedTarget)||l.classList.remove("mlai-drag")}),l.addEventListener("drop",C=>{C.preventDefault(),l.classList.remove("mlai-drag");let F=C.dataTransfer.files?.[0];F&&D(F)}),o.close.onclick=g,l.addEventListener("cancel",C=>{C.preventDefault(),g()}),l.addEventListener("keydown",C=>C.stopPropagation()),l.addEventListener("pointerdown",C=>{if(C.target===l){let F=l.getBoundingClientRect();(C.clientX<F.left||C.clientX>F.right||C.clientY<F.top||C.clientY>F.bottom)&&g()}}),l.showModal(),o.select.focus(),g}var go=Math.PI,po=go/180,DT=t=>Math.min(1,Math.max(0,t)),kt=(t,e,n)=>{let i=DT((n-t)/(e-t));return i*i*(3-2*i)},mo=(t,e,n)=>t+(e-t)*n,ly={0:[80,200,256,28,33,267,257,30,269,24,265,156,23,261,263,64,126,118,99,63,113,115,184,246,238,219,183,233,235,2],1:[40,45,56,48,42,38,47,54,37,51,53,112,114,232,234],2:[65],3:[66,123],4:[102],5:[343,511,529,530],6:[295,318],7:[492],8:[510,595]},NT=new Set([64,126,118,99,63,113,115,184,246,238,219,183,233,235,2,112,114,232,234,23,261,263,37,51,53]),UT=-1,FT=-420;function uy(t,e,n,i){return t.setIndex(new Xt(n,1)),t.setAttribute("position",new Xt(e,3)),t.setAttribute("detail",new Xt(i,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}function OT(t){let e=new DataView(t);if(e.getUint32(0)!==1296843074)throw Error("Invalid model");let n=[],i=8;for(let r=0;r<e.getUint32(4,!0);r++){let s=e.getUint32(i,!0),a=e.getUint32(i+4,!0),l=e.getUint32(i+8,!0),o=Number(Object.keys(ly).find(p=>ly[p].includes(s)));i+=12;let c=new Int16Array(t,i,a*4);i+=a*8;let h=new Uint16Array(t,i,l);i+=l*2,i%4&&(i+=2);let u=new Float32Array(a*3),d=new Float32Array(a*3);for(let p=0,_=0;p<a;p++,_+=3){let m=u[_]=c[p*4]*.1,g=u[_+1]=c[p*4+1]*.1,b=u[_+2]=c[p*4+2]*.1;d[_]=c[p*4+3]/4096;let A=0,w=0;if(o===5){let R=s===529?16-18e-5*(g+206)**2:s===511?60-67e-5*(g+225)**2:37-31e-5*(g+225)**2,M=.64+.36*Math.cos((g+210)*.0076);A=(m-R+.06*b)/M,w=kt(-310,-435,g)+(s===511?.5*kt(-105,32,g):0)}if(o===6){let R=b+.245*g+5;A=s===318?(m-32*kt(138,1,g)+38*kt(-4,-78,g))*.78-.72*R:(m-.6*b-31*kt(143,21,g)+32*kt(14,-68,g))/(.64+.005*(g+12)),w=kt(-8,-74,g)}o===7&&(A=(m+78-.0026*(g-28)**2+.08*b)/(.75+.23*Math.cos(.016*g)),w=kt(-51,-146,g)),o===8&&(A=(b+86.87)/(.48+.62*kt(-63,132,g))-.44*(m-65-38*kt(-16,75,g)-22*kt(94,290,g)),w=.35*kt(240,354,g)+.6*kt(88,-34,g)),d[_+1]=A,d[_+2]=w}let f=uy(new ei,u.slice(),h,d);n.push({id:s,role:o,g:f,v:u,rib:NT.has(s)})}return n}var cy=[[[-96,8,15,-14],[-85,54,81,-20],[-54,94,139,-12],[-9,116,166,-2],[42,121,172,0],[99,124,168,12],[145,122,156,18],[191,119,150,23],[230,119,146,24],[294,131,164,17],[351,145,177,11],[434,142,181,9],[520,126,166,12]],[[-820,32,31,-9],[-700,41,44,-15],[-598,53,51,-19],[-530,60,56,-16],[-483,55,54,-8],[-455,51,53,0],[-420,55,56,5],[-380,54,55,9],[-328,59,58,12],[-264,70,64,9],[-187,80,74,4],[-112,91,85,0],[-58,100,91,-3],[-8,100,92,-5],[46,78,78,-7],[63,39,55,-3],[72,8,15,0]]];function Dm(t){let e=t===2?cy[1].slice(6):cy[t],n=t===0?58:t===2?43:80,i=64,r=new Ra(e.map(u=>new z(u[1],u[2],u[3])),!1,"catmullrom",.4),s=new Ra(e.map(u=>new z(0,u[0],0)),!1,"catmullrom",.4),a=[],l=[],o=[];for(let u=0;u<=n;u++){let d=s.getPoint(u/n).y,{x:f,y:p,z:_}=r.getPoint(u/n);for(let m=0;m<i;m++){let g=2*go*m/i,b=_+f*Math.cos(g),A=p*Math.sin(g)+(t===0?-86.87:0);a.push(b,d,A);let w=t===0?kt(-92,-8,d):kt(24,-120,d)*(t===2?kt(-416,-311,d):1);if(o.push(w,0,0),u){let R=u*i+m,M=u*i+(m+1)%i;l.push(R-i,R,M-i,M-i,R,M)}}}let c=new Float32Array(a),h=uy(new ei,c.slice(),new Uint16Array(l),new Float32Array(o));return{id:800+t,g:h,role:9+t,v:c}}function dy(t){return OT(t).concat(Dm(0),Dm(1),Dm(2))}function kT(t){let e=369.72006745362563,n=mo(580,e,t),i=511+Math.sqrt(607**2+(e-642)**2-(n-642)**2),r=Math.hypot(579,110-e),s=Math.hypot(1720-i,644-n),a=(s*s+r*r-23**2-534**2)/(2*s),l=Math.sqrt(Math.max(0,r*r-a*a)),o=i+(a*(1720-i)+l*(644-n))/s,c=n+(a*(644-n)-l*(1720-i))/s;return[go/2-Math.atan2(n-642,i-511),go/2-Math.atan2(c-n,o-i),go/2-Math.atan2(644-c,1720-o)]}var Nm=(t,e=0,n=0)=>({c:Math.cos(t),s:Math.sin(t),x:e,y:n,turn:t});function hy(t,e,n=UT,i=FT){let r=Nm(t);return r.x=n*(e.c-r.c)-i*(e.s-r.s),r.y=n*(e.s-r.s)+i*(e.c-r.c),r}function fy(t,e,n){let i,r,s,a,l;if(t===1){i=[0,(19+50*e)*po,(19-19*e)*po];let d=i[1];r=[206*Math.sin(d),-205*Math.cos(d)+20,0],s=630-188*e,a=.12,l=.058}else t===2?(i=[0,(-17-14*e)*po,-169.6*po],r=[4-35*e,70+14*e,-48],s=424,a=1.09,l=.11):t===3?(i=kT(e),r=[-4,-22+46*(1-e),-18],s=351,a=-.075,l=-.205):(i=[go/2,(145+35*e)*po,(38.4+51.6*e)*po],r=[-150-16*e,47+9*e,-52],s=383,a=.04,l=.31);if(n){let{s:d,h:f,k:p,a:_}=n,m=(g,b)=>Math.atan2(b[0]-g[0],b[1]-g[1]);i=[m(d,f),m(f,p),m(p,_)],t===2&&(a=.68,l=.1,s=490,r=[-20,4,-40]),t===4&&(r=[-105,62,-40],s=461),t===1&&(s=655-115*e,r=[185*Math.sin(i[1]),-192*Math.cos(i[1])+30,0])}let o=Nm(i[0]),c=Nm(i[1]),h=hy(i[2],c),u=hy(mo(i[1],i[2],.56),c);return u.x+=u.c*3*Math.abs(Math.sin(i[2]-i[1])),u.y+=u.s*3*Math.abs(Math.sin(i[2]-i[1])),{body:o,leg:c,shin:h,cap:u,ctr:r,span:s,pan:a,tilt:l}}function BT(t,e){let{id:n,role:i,g:r,v:s}=t,a=r.attributes.position,l=a.array,{body:o,leg:c,shin:h,cap:u}=e;for(let d=0;d<s.length;d+=3){let f=s[d],p=s[d+1],_=s[d+2],m=o,g=c,b=0,A=0;i===5&&(p<-280?p<-420?(m=u,g=h,A=kt(-420,-480,p)):(m=c,g=u,A=kt(-305,-420,p)):(A=n===511?kt(57,-106,p):1,n===511&&(b=(.35+.65*kt(12,-40,p))*12*Math.sin(Math.PI*A)*Math.sin(c.turn)))),i===6&&(A=kt(12,-68,p)),i===7&&(A=kt(36,-126,p+.07*f),b=-14*Math.sin(Math.PI*A)*Math.abs(Math.sin(c.turn-o.turn))),(i===10||i===11)&&(p<-305&&i===10?(m=c,g=h,A=kt(-346,-492,p),f>0&&(b=Math.sin(Math.PI*A)*26*Math.abs(Math.sin(c.turn-h.turn)))):A=kt(31,-105,p));let w=mo(m.s,g.s,A),R=mo(m.c,g.c,A);l[d]=(f+b)*R-p*w+mo(m.x,g.x,A),l[d+1]=(f+b)*w+p*R+mo(m.y,g.y,A),l[d+2]=_}a.needsUpdate=!0,r.computeVertexNormals()}function py(t,e,n,i,r){let{mesh:s,role:a,rib:l}=t,o=a>=5&&a<=8,c=a>=9;if(s.visible=o?r!=="bone"&&a===4+n:c?r==="both"&&(a===9||a===(n===1?10:11)):r!=="muscle"&&(!l||n===4)&&(a!==3&&a!==4||n===1),!!s.visible&&!(t.lastId===n&&t.lastT===i))if(t.lastId=n,t.lastT=i,a===5||a===6||a===7||a===10||a===11)BT(t,e);else{let h=a===2?e.leg:a===3?e.shin:a===4?e.cap:e.body;s.position.set(h.x,h.y,0),s.rotation.z=h.turn}}var Zs=t=>Math.max(0,Math.min(1,t)),Um=new Pt,Fm=new z;function zT(t,e,n,i,r){let{mesh:s,g:a,role:l}=t;Um.multiplyMatrices(e.matrixWorldInverse,s.matrixWorld);let o=a.attributes.position.array,c=a.attributes.normal.array,h=a.attributes.detail.array,u=Um.elements,d=n/(e.right-e.left),f=a.boundingSphere;if(Fm.copy(f.center).applyMatrix4(Um),Math.abs(Fm.x)>f.radius*1.1+e.right||Math.abs(Fm.y)>f.radius*1.1+e.top)return null;let p=t.rast||(t.rast=new Float32Array(o.length/3*8));for(let _=0,m=0;_<o.length;_+=3,m+=8){let g=o[_],b=o[_+1],A=o[_+2],w=u[2]*g+u[6]*b+u[10]*A+u[14]+1550;p[m]=n*.5+(u[0]*g+u[4]*b+u[8]*A+u[12])*d,p[m+1]=i*.55-(u[1]*g+u[5]*b+u[9]*A+u[13])*d,p[m+2]=w;let R=u[0]*c[_]+u[4]*c[_+1]+u[8]*c[_+2],M=u[1]*c[_]+u[5]*c[_+1]+u[9]*c[_+2],x=u[2]*c[_]+u[6]*c[_+1]+u[10]*c[_+2],S=Zs(-.49*R+.685*M+.54*x),D=Zs(.82*R-.48*M+.29*x),E=Zs(.33*R+.93*M-.12*x),L=(1-Math.abs(x))**2,O=Zs(-.31*R+.515*M+.799*x);O*=O,O*=O,O*=O,O*=O,O*=O;let P=.13+.87*h[_]*(.85+.15*h[_]),C=.45+.55*Zs((w+200)/212);if(p[m+3]=h[_+1],l>=9){let F=.15*S+.82*L+.18*E;p[m+4]=.13+.66*F,p[m+5]=.2+.67*F,p[m+6]=.34+.66*F,p[m+7]=(.033+.085*S+.19*L+.79*L*L+.103*O)*h[_]}else if(l>=5){let F=l===7?.22:l===6?.1:l===8?.085:0,B=(.27+.73*P)*(.26+.29*Math.abs(x)+.42*S+.19*D+.14*L+.12*E+.18*O+F),k=h[_+2]*.68;p[m+4]=((.27+.96*B+.19*O)*(1-k)+k*.86*(.52+.52*B))*(.46+.54*C),p[m+5]=((.012+.55*B*B+.145*O)*(1-k)+k*.79*(.52+.52*B))*(.46+.54*C),p[m+6]=((.011+.125*B*B+.14*O)*(1-k)+k*.67*(.52+.52*B))*(.46+.54*C);let q=Zs((t.v[_]-12)/22);p[m+7]=r?1:(.946+.045*S)*(1-.28*h[_+2])*(l===5?.24+.65*q*q*(3-2*q):1)}else{let F=P*(.22+.6*S+.19*O+.24*D+.48*L+.15*E);p[m+4]=((l===1?.079+.41*F:.128+.965*F)+.043*L)*C,p[m+5]=((l===1?.09+.46*F:.116+.87*F)+.074*L)*C,p[m+6]=((l===1?.115+.52*F:.108+.78*F)+.135*L)*C,p[m+7]=1}}return p}function GT(t,e,n,i,r,s,a){for(let l=0;l<t.length;l+=3){let o=t[l]*8,c=t[l+1]*8,h=t[l+2]*8,u=e[o],d=e[o+1],f=e[c]-u,p=e[c+1]-d,_=e[h]-u,m=e[h+1]-d,g=f*m-p*_;if(g>=-1e-4)continue;let b=Math.max(0,Math.ceil(u+Math.min(0,f,_)-.5)),A=Math.min(i-1,Math.floor(u+Math.max(0,f,_)-.5));if(b>A)continue;let w=Math.max(0,Math.ceil(d+Math.min(0,p,m)-.5)),R=Math.min(r-1,Math.floor(d+Math.max(0,p,m)-.5)),M=m/g,x=-p/g;for(let S=w;S<=R;S++){let D=(b+.5-u)*M-(S+.5-d)*_/g,E=(b+.5-u)*x+(S+.5-d)*f/g;for(let L=b,O=S*i+b;L<=A;L++,O++,D+=M,E+=x){let P=1-D-E;if(D<-1e-5||E<-1e-5||P<-1e-5)continue;let C=P*e[o+2]+D*e[c+2]+E*e[h+2];if(C<s[O])continue;n<9&&(s[O]=C);let F=O*4,B=0;if(n>=5&&n<9){let X=P*e[o+3]+D*e[c+3]+E*e[h+3];B=.065*Math.sin(1.42*X+.8*Math.sin(.23*X))+.032*Math.sin(3.21*X)+.031*Math.sin(.59*X)}let k=Zs(P*e[o+7]+D*e[c+7]+E*e[h+7]),q=k+(1-k)*(a[F+3]/255),G=k/Math.max(.001,q);for(let X=0;X<3;X++){let re=P*e[o+4+X]+D*e[c+4+X]+E*e[h+4+X]+B*(X===1?1:.61)+.017*((O*7789&1023)*.001-.5);a[F+X]=a[F+X]*(1-G)+255*re*G}a[F+3]=q*255}}}}function my(t){let e=t.getContext("2d"),n=null,i;return function(s,a,l){let o=t.width,c=t.height;(!n||n.width!==o||n.height!==c)&&(n=e.createImageData(o,c),i=new Float32Array(o*c)),n.data.fill(0),i.fill(-3e3);for(let h of s){if(!h.mesh.visible)continue;let u=zT(h,a,o,c,l==="muscle");u&&GT(h.g.index.array,u,h.role,o,c,i,n.data)}e.putImageData(n,0,0)}}var VT=`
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
}`,HT=`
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
}`,Ku=(t,e,n)=>Math.min(n,Math.max(e,t));async function WT(t,e){let n=dy(await n1()),i,r,s=new bs,a=new Pa(-1,1,1,-1,.1,4e3),l=new Wi,o=new Wi;s.add(l),l.add(o);let c={antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0},h=t.getContext("webgl2",c);h?(i=new Oa({canvas:t,context:h,...c}),i.setClearColor(1120549,0)):r=my(t),t.dataset.renderer=i?"webgl2":"software",t.style.background="transparent";let u={};for(let P of n){let C=P.role;u[C]||(u[C]=new pn({vertexShader:VT,fragmentShader:HT,uniforms:{kind:{value:C},solo:{value:0}},side:$i,transparent:C>=5,depthWrite:C<9}));let F=new Float32Array(P.v.length/3);if(C===5)for(let k=0;k<F.length;k++)F[k]=P.v[k*3];P.g.setAttribute("band",new Xt(F,1));let B=P.mesh=new fn(P.g,u[C]);B.name="ecorche-"+P.id,B.frustumCulled=!1,B.renderOrder=C<5?0:C<9?1:2,o.add(B)}let d=0,f=0,p="both",_=0,m=0,g=1,b=1.52,A;function w(){if(!d)return;let P=A,C=P.span/g*Math.max(1,1.45/b);a.left=-C*b/2,a.right=-a.left,a.top=C*.55,a.bottom=-C*.45,a.position.set(0,0,1550),a.updateProjectionMatrix(),a.updateMatrixWorld(),l.rotation.set(P.tilt+m,-P.pan+_,0,"XYZ"),o.position.set(-P.ctr[0],-P.ctr[1],-P.ctr[2]),i?i.render(s,a):(s.updateMatrixWorld(),r(n,a,p))}function R(){let P=t.getBoundingClientRect();if(P.width<2||P.height<2)return;let C=i?Math.min(2.2,Math.max(1.5,devicePixelRatio),1540/P.width):Math.min(1.3,680/P.width),F=Math.round(P.width*C),B=Math.round(P.height*C);b=F/B,!(t.width===F&&t.height===B)&&(i?i.setSize(F,B,!1):(t.width=F,t.height=B),w())}function M(P,C,F=!1){if(!(P===d&&C===f&&!F)){P!==d&&(_=0,m=0,g=1),d=P,f=Ku(C,0,1),A=fy(d,f,e?.(f));for(let B of n)py(B,A,d,f,p);w()}}function x(P){if(["both","muscle","bone"].includes(P)){p=P;for(let C of Object.values(u))C.uniforms.solo.value=p==="muscle"?1:0;d&&M(d,f,!0)}}function S(){_=0,m=0,g=1,w()}function D(P){g=Ku(g*P,.56,2.65),w()}let E=null,L;t.style.touchAction="none",t.style.cursor="grab",t.addEventListener("pointerdown",P=>{P.button!==0||E!==null||(E=P.pointerId,t.setPointerCapture(E),t.style.cursor="grabbing",L=[P.clientX,P.clientY,_,m],P.stopPropagation())}),t.addEventListener("pointermove",P=>{P.pointerId===E&&(_=L[2]+(P.clientX-L[0])*Math.PI/Math.max(82,t.clientWidth*.59),m=Ku(L[3]+(P.clientY-L[1])*Math.PI/Math.max(100,t.clientHeight*1.32),-1.53,1.53),w(),P.stopPropagation())});function O(P){P.pointerId===E&&(E=null,t.style.cursor="grab")}for(let P of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(P,O);return t.addEventListener("dblclick",S),t.addEventListener("wheel",P=>{P.preventDefault(),D(Math.exp(-Ku(P.deltaY,-130,130)*.0014))},{passive:!1}),i&&t.addEventListener("webglcontextrestored",()=>{R(),w()}),R(),{update:M,layer:x,zoom:D,reset:S,resize:R}}function gy(t,e){let n=null,i=null,r,s="both",a=document.createElement("button");a.type="button",a.className="bone-load",a.disabled=!0,a.textContent="\u6B63\u5728\u52A0\u8F7D\u89E3\u5256\u56FE\u2026",t.insertAdjacentElement("afterend",a);async function l(){if(!(n||i)){a.disabled=!0,a.textContent="\u6B63\u5728\u52A0\u8F7D\u89E3\u5256\u56FE\u2026";try{i=WT(t,e),n=await i,s!=="both"&&n.layer(s),r&&n.update(...r),a.remove()}catch(o){a.textContent="\u91CD\u65B0\u52A0\u8F7D\u89E3\u5256\u56FE",a.disabled=!1,console.warn("\u89E3\u5256\u56FE\u7A0D\u540E\u91CD\u8BD5",o.message)}finally{i=null}}}return a.onclick=l,{start:l,update(o,c,h=!1){r=[o,c,h],n?.update(o,c,h)},layer(o){s=o,n?n.layer(o):l()},reset(){n?.reset()},resize(){n?.resize()},zoom(o){n?.zoom(o)}}}function Om(t,e,n,i){let r=t.clientWidth,s=t.clientHeight;if(r<5||s<5)return;let a=Math.min(devicePixelRatio*1.4+1,3),l=t.getContext("2d");(t.width!==Math.round(r*a)||t.height!==Math.round(s*a))&&(t.width=Math.round(r*a),t.height=Math.round(s*a)),l.setTransform(a,0,0,a,0,0),l.clearRect(0,0,r,s);let o=[Cs(n,0),Cs(n,i)],c=e===2,h=S=>{let{s:D,h:E,k:L,a:O}=Cs(n,S),P=br(n,S);return{s:D,h:E,k:L,a:O,head:[D[0]+(D[0]-E[0])*.34,D[1]+(D[1]-E[1])*.34],k2:[P.knee[0],-P.knee[1]],a2:[P.ankle[0],-P.ankle[1]]}},u=n.flatMap((S,D)=>Object.values(h(D/6))),d=Math.min(...u.map(S=>S[0])),f=Math.max(...u.map(S=>S[0]))+(e===4?164:0),p=Math.min(...u.map(S=>S[1]))-(e===4?108:0),_=Math.min((r-29)/(f-d+60),(s-31)/(40-p)),m=([S,D])=>[(S-(d+f)*.5)*_+r*.5,(D-(p+40)*.5)*_+s*.5+2],g=Math.max(1.7,Math.min(s*.023,3.5));function b(S,D,E,L=[]){l.beginPath(),S.forEach((O,P)=>P?l.lineTo(...O):l.moveTo(...O)),l.lineCap="round",l.lineJoin="round",l.strokeStyle=D,l.lineWidth=E,l.setLineDash(L),l.stroke(),l.setLineDash([])}function A(S,D,E,L,O=1.3){l.beginPath(),l.arc(...S,D,0,Math.PI*2),l.fillStyle=E,l.fill(),L&&(l.strokeStyle=L,l.lineWidth=O,l.stroke())}let w=m([0,30])[1];b([[8,w],[r-8,w]],"#d7e1dc",1.3);let R=[null,"h","h","h","a"][e],M=Array.from({length:19},(S,D)=>m(h(D/18)[R]));b(M,"#cbeade",g*2.6),b(M,"#56a48f",1,[1,4]);for(let[S,D]of[0,i].entries()){let E=Object.fromEntries(Object.entries(h(D)).map(([C,F])=>[C,m(F)])),L=S?"#146b55":"#a5b1ab",O=S?[]:[4,4];c&&b([E.h,E.k2,E.a2],S?"#91baad":"#c5cec9",g*.8,O),b([E.head,E.s,E.h,E.k,E.a],L,S?g:g*.7,O);let P=e===4?m([h(D).a[0]+158*(1-D*.47),h(D).a[1]+69-181*D]):[E.a[0]+(c?-1:1)*g*3.2,w-1];b([E.a,P],L,g*.8,O),c&&b([E.a2,[E.a2[0]+3*g,w-1]],S?"#91baad":"#c5cec9",g*.8,O),A(E.head,g*1.95,S?"#d3efe4":"#f1f4f1",L,g*.63);for(let C of["s","h","k","a"])S&&C===R&&A(E[C],g*3.6,"#52bf932f"),A(E[C],g*(S?1.35:1.03),S&&C===R?"#29a979":"#fff",L,g*.66)}let x=o.map(S=>Math.round(ll[e].measure([S.s,S.h,S.k,S.a]))+"\xB0");document.getElementById("angle").textContent=x[1],document.getElementById("from").textContent="\u8D77\u59CB "+x[0]}var ie=t=>document.getElementById(t),ki=t=>Array.from(document.querySelectorAll(t)),XT={points:'<path d="M5 15 11 7l8 4-2 7"/><g fill="currentColor"><circle cx="5" cy="15" r="1.6"/><circle cx="11" cy="7" r="1.6"/><circle cx="19" cy="11" r="1.6"/><circle cx="17" cy="18" r="1.6"/></g>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',scan:'<path d="M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4m-8 0H4a1 1 0 0 1-1-1v-4"/><circle cx="12" cy="8" r="2.3"/><path d="M7 16q5-7 10 0M3 12h3m12 0h3"/>',orbit:'<path d="M8 16C-2 14 0 7 11 7s15 7 3 9m2-3-3 3 3 3"/><circle cx="12" cy="11" r="1.4"/>',rotate:'<path d="M5 9c-6 6 3 10 12 7l3-2-3-2M19 11c6-6-6-8-13-5L4 8l3 2"/>',reset:'<path d="M4 4v6h6M4 10a8.3 8.3 0 1 1 1 7"/>',expand:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5"/>',shrink:'<path d="M3 9h6V4m6 0v5h6m0 6h-6v5m-6 0v-5H3"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',steps:'<path d="M3 6h11M3 12h8m-8 6h8"/><path d="m15 10 6 4.5-6 4.5Z" fill="currentColor"/>',play:'<path d="M7 4.8q0-1.5 1.6-.6L20 11.3a.9.9 0 0 1 0 1.5L8.6 20Q7 21 7 19.2Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>'},nd=t=>'<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+XT[t]+"</svg>";for(let t of ki("[data-icon]"))t.innerHTML=nd(t.dataset.icon);var kr=[null,{name:"\u9760\u5899\u534A\u8E72\u5C55\u81C2",cue:"\u80CC\u9760\u5899\uFF0C\u6162\u6162\u4E0B\u6ED1\uFF0C\u53CC\u811A\u8E29\u7A33\u3002",peak:"\u5C55\u81C2",focus:"\u5927\u817F\u524D\u4FA7 \xB7 \u80A1\u56DB\u5934\u808C",metric:"\u819D\u5173\u8282\u5939\u89D2",check:"\u811A\u8DDF\u59CB\u7EC8\u7740\u5730\uFF0C\u819D\u76D6\u671D\u5411\u811A\u5C16\u3002",length:6800},{name:"\u534A\u8DEA\u62C9\u4F38",cue:"\u4E0A\u8EAB\u76F4\u7ACB\uFF0C\u9ACB\u90E8\u8F7B\u8F7B\u5411\u524D\u79FB\u3002",peak:"\u524D\u79FB",focus:"\u540E\u817F\u9ACB\u90E8 \xB7 \u9AC2\u8170\u808C",metric:"\u540E\u5927\u817F\u504F\u79BB\u7AD6\u76F4",check:"\u540E\u819D\u7559\u5728\u539F\u5730\uFF0C\u907F\u514D\u7528\u8170\u5411\u524D\u9876\u3002",length:9e3},{name:"\u81C0\u6865",cue:"\u811A\u638C\u8E29\u7A33\uFF0C\u6162\u6162\u62AC\u9ACB\uFF0C\u80A9\u80CC\u8D34\u57AB\u3002",peak:"\u62AC\u9ACB",focus:"\u9ACB\u90E8\u4F38\u5C55 \xB7 \u81C0\u5927\u808C",metric:"\u80A9\u9ACB\u819D\u5939\u89D2",check:"\u80A9\u3001\u9ACB\u3001\u819D\u63A5\u8FD1\u4E00\u6761\u7EBF\u5C31\u591F\u4E86\uFF0C\u522B\u518D\u9876\u8170\u3002",length:6e3},{name:"\u4EF0\u5367\u5C48\u819D\u62AC\u817F",cue:"\u53CC\u817F\u540C\u6B65\u662F\u8FDB\u9636\u7248\uFF0C\u521D\u5B66\u53EF\u5355\u817F\u4EA4\u66FF\u3002",peak:"\u62AC\u817F",focus:"\u8179\u90E8\u7A33\u5B9A \xB7 \u8179\u76F4\u808C",metric:"\u5C0F\u817F\u4E0E\u5730\u9762\u5939\u89D2",check:"\u653E\u4E0B\u65F6\u7559\u610F\u8170\u80CC\u3002\u5F88\u96BE\u7A33\u4F4F\u5C31\u6539\u4E3A\u5355\u817F\u4EA4\u66FF\u3002",length:7e3}],Js=new URLSearchParams(location.search),yo=t=>Math.max(0,Math.min(1,t)),_y=(t,e)=>{let n=yo(Math.min(t,1-t)/(e===2?.29:.415));return n*n*(3-2*n)},Vm=(t,e)=>(.5-Math.sin(Math.asin(1-2*yo(t))/3))*(e===2?.29:.415),Bm=[1,2,2,3,4],vn,Qs,Je=0,ea=Js.get("look")==="sport"?"sport":"gray",Or,ai=.5,mn=1,_o=!1,Ul=1,ta=!1,Ju=!1,Yn=!0,xy=0,Qu="both",Fi=!0,km=!1,qn=0,ds=0;function id(){cancelAnimationFrame(ds),ds=0,ie("fix").disabled=Yn,ie("fix").querySelector("span").textContent="\u770B\u600E\u4E48\u6539",ie("fix").classList.remove("done"),qn!==0&&(qn=0,vn.fix(0),Je&&al(Je,mn,0))}function vy(){let t=$f[Je];for(let e of["fault","why","how"])ie(e).textContent=t[e];ie("cue").textContent=Fi?t.q:kr[Je].cue,ie("insideTitle").textContent=Fi?"\u6B63\u786E\u793A\u8303 \xB7 \u89E3\u5256":"\u89E3\u5256\u900F\u89C6",al(Je,mn,qn)}function ed(t){!vn||!Je||Fi===t||(id(),Fi=t,ie("lab").classList.toggle("dual",Fi),$n("mode",Fi?"pair":"solo"),$n("view","hero"),vy(),Bn(!1),vn.dual(Fi),sd())}for(let t of ki("[data-mode]"))t.onclick=()=>{Yn||(Kt>=0&&(kn(!1),na(!1)),ed(t.dataset.mode==="pair"))};ie("fix").onclick=()=>{if(Yn||!Fi||ds)return;kn(!1),Bn(!1),ie("overlay").hidden&&ie("points").click();let t=qn===1;mn<1&&Oi(.5);let e=ie("fix");e.disabled=!0,e.querySelector("span").textContent=t?"\u8FD8\u539F\u4E2D\u2026":"\u8C03\u6574\u4E2D\u2026";let n=0;function i(r){n||(n=r);let s=matchMedia("(prefers-reduced-motion: reduce)").matches?1:yo((r-n)/(t?900:Je===2?2350:1450)),a=s*s*(3-2*s);if(qn=t?1-a:a,Je===2){let l=Math.abs(2*qn-1);qn=.5+Math.sign(qn-.5)*.5*l*l*(3-2*l)}vn.fix(qn),al(Je,mn,qn),s<1?ds=requestAnimationFrame(i):(ds=0,e.disabled=!1,e.classList.toggle("done",!t),e.querySelector("span").textContent=t?"\u770B\u600E\u4E48\u6539":"\u91CD\u770B\u9519\u8BEF")}ds=requestAnimationFrame(i)};function yy(){ie("focus").textContent=Qu==="bone"?[null,"\u80A1\u9AA8\u4E0E\u819D\u5173\u8282","\u9AA8\u76C6\u4E0E\u80A1\u9AA8","\u9AA8\u76C6\u4E0E\u80A1\u9AA8","\u8170\u690E\u4E0E\u9AA8\u76C6"][Je]:kr[Je].focus,ie("focus").classList.toggle("bone",Qu==="bone")}var rd=!matchMedia("(prefers-reduced-motion: reduce)").matches,xo,Zu=0,zm=0,td=0,Kt=-1,Ol=1;function $n(t,e){for(let n of ki("[data-"+t+"]")){let i=n.dataset[t]===String(e);n.classList.toggle("on",i),n.setAttribute("aria-pressed",String(i))}}function Oi(t,e=!1){(qn||ds)&&id(),ai=yo(t);let n=_y(ai,Je);(e||Math.abs(n-mn)>1e-6)&&(mn=n,Fi&&al(Je,n,qn),vn.show(n),Qs.update(Je,n,e),Om(ie("graph"),Je,Or,n));let i=Math.round(ai*1e3);ie("seek").value=i,ie("seek").style.setProperty("--pct",i/10+"%");let r=mn<.005?ai<.5?0:1:mn>.995?.5:null;$n("time",r),ie("status").textContent=Kt>=0?"\u7B2C "+Ol+" / 2 \u904D":(ai*kr[Je].length/1e3).toFixed(1)+" / "+kr[Je].length/1e3+" \u79D2"}function by(t){td=0;let e=Math.min(t-zm,350);if(zm=t,!Yn){if(_o){let n=ai+e*Ul/kr[Je].length;if(n>=1){if(Kt>=0&&Ol===2){Oi(1),kn(!1),wy(Kt+1);return}Kt>=0&&Ol++,n-=1}Oi(n)}if(ta){Zu+=e/1e3;let n=Math.min(1,Zu/.85),i=n*n*(3-2*n),r=_o?1-mn:.5+.5*Math.cos(Zu*.66),s=[0,.87,.5,-.55,-.5][Je]*r+(Je<3?.1:-.08),a=.087+(Je<3?.14:.32)*r,l=Math.atan2(Math.sin(s-xo[0]),Math.cos(s-xo[0]));vn.guide(xo[0]+i*l,xo[1]+i*(a-xo[1]))}}(_o||ta)&&(td=requestAnimationFrame(by))}function Sy(){td||(zm=performance.now(),td=requestAnimationFrame(by))}function kn(t){_o=t,ie("play").innerHTML=nd(t?"pause":"play"),ie("play").setAttribute("aria-label",t?"\u6682\u505C":"\u64AD\u653E"),!t&&Kt>=0&&ta&&Bn(!1),t&&(qn||ds?(id(),Oi(0)):ai>.999&&Oi(0),Sy())}function Bn(t){t&&!ta&&(xo=vn.angles(),Zu=0),ta=t,ie("spin").classList.toggle("on",t),ie("spin").setAttribute("aria-pressed",String(t)),t&&Sy()}function Gm(t){Yn=t,ie("waiting").hidden=!t;for(let e of["play","ai","seek","flow","reset","spin","fix"])ie(e).disabled=t;for(let e of ki("[data-id],[data-mode],[data-look],[data-view],[data-time],[data-layer]"))e.disabled=t}function My(t){console.error(t),ie("waiting").hidden=!1,ie("waiting").querySelector("span").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u7528\u65B0\u7248\u6D4F\u89C8\u5668\u6253\u5F00\u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002",ie("retry").hidden=!1}async function kl(t,e,n=.5,i=!1){let r=++xy;kn(!1),Bn(!1),Gm(!0),id();try{let s=await vn.set(t,e,_y(n,t),i);if(!s||r!==xy)return;(!Je||Je!==t||i!==Ju)&&$n("view","hero"),Je=t,Or=s,ea=e,Ju=i;let a=kr[Je];$n("id",Je),$n("look",ea),ie("stage").dataset.m=Je,ie("title").textContent=a.name+(t===2&&Kt>=0?i?" \xB7 \u6362\u8FB9":" \xB7 \u7B2C\u4E00\u4FA7":""),ie("order").textContent="0"+Je+" / 04",ie("cue").textContent=a.cue;for(let l of["peak","check","metric","focus"])ie(l).textContent=a[l];ie("cinema").href="./stage.html?move="+Je+"&look="+ea,vy(),yy(),Oi(n,!0),Gm(!1),sd(),ie("swap").hidden=Je!==2||Kt>=0}catch(s){My(s)}}function Hm(t){let e=ie("lab");t===e.dataset.zoom||!t?delete e.dataset.zoom:e.dataset.zoom=t;for(let n of ki("[data-big]")){let i=n.dataset.big===e.dataset.zoom;n.innerHTML=nd(i?"shrink":"expand"),n.title=i?"\u8FD4\u56DE\u4E09\u753B\u9762":n.dataset.big==="person"?"\u653E\u5927\u4EBA\u7269":"\u653E\u5927\u89E3\u5256",n.setAttribute("aria-label",n.title)}}function na(t){t&&Kt<0&&(km=Fi,ed(!1)),!t&&Kt>=0&&km&&(ed(!0),km=!1),t||(ie("swap").hidden=Je!==2,Kt=-1,Ol=1,ie("coach").hidden=!0,Je&&(ie("title").textContent=kr[Je].name)),ie("flow").classList.toggle("active",t),ie("flow").querySelector("span").textContent=t?"\u7ED3\u675F\u8DDF\u7EC3":"\u8FDE\u7EED\u8DDF\u7EC3"}ie("swap").onclick=()=>{Je===2&&Kt<0&&!Yn&&kl(Je,ea,ai,!Ju)};function wy(t){kn(!1),Bn(!1),ie("lab").dataset.zoom&&Hm(),na(!0),ie("swap").hidden=!0,Kt=t,Ol=1;let e=t===Bm.length,n=kr[Bm[t]];ie("coachTag").textContent=e?"5 / 5\u3000\u5DF2\u5B8C\u6210":"\u8DDF\u7EC3 "+(t+1)+" / 5\u3000\xB7\u3000\u6BCF\u8F6E\u4E24\u904D",ie("coachTitle").textContent=e?"\u8FD9\u7EC4\u7EC3\u5B8C\u4E86":t===2?"\u534A\u8DEA\u62C9\u4F38 \xB7 \u6362\u53E6\u4E00\u4FA7":n.name,ie("coachText").textContent=e?"\u53EF\u4EE5\u56DE\u5230\u5355\u4E2A\u52A8\u4F5C\uFF0C\u6162\u653E\u521A\u624D\u6700\u96BE\u63A7\u5236\u7684\u90A3\u4E00\u6BB5\u3002":t===2?"\u4EA4\u6362\u8DEA\u5730\u7684\u819D\u76D6\uFF0C\u51C6\u5907\u597D\u518D\u5F00\u59CB\u3002":n.cue,ie("next").textContent=e?"\u518D\u6765\u4E00\u7EC4":"\u51C6\u5907\u597D\u4E86\uFF0C\u5F00\u59CB",ie("coach").hidden=!1,ie("next").focus()}ie("next").onclick=async()=>{if(Yn||Kt<0)return;let t=Kt===5?0:Kt;Kt=t,ie("coach").hidden=!0,await kl(Bm[t],ea,0,t===2),!Yn&&Kt===t&&(vn.focus("hero"),$n("view","hero"),rd&&Bn(!0),kn(!0))};ie("leave").onclick=()=>{na(!1),Oi(ai)};ie("flow").onclick=()=>{Kt>=0?(kn(!1),Bn(!1),na(!1),Oi(ai)):(rd=!matchMedia("(prefers-reduced-motion: reduce)").matches,wy(0))};for(let t of ki("[data-id]"))t.onclick=()=>{na(!1),kl(+t.dataset.id,ea)};for(let t of ki("[data-look]"))t.onclick=async()=>{let e=_o;await kl(Je,t.dataset.look,ai,Ju),e&&!Yn&&kn(!0)};for(let t of ki("[data-view]"))t.onclick=()=>{Bn(!1),$n("view",t.dataset.view),vn.focus(t.dataset.view)};for(let t of ki("[data-big]"))t.onclick=()=>{ie("coach").hidden&&Hm(t.dataset.big)};for(let t of ki("[data-layer]"))t.onclick=()=>{Qs&&($n("layer",t.dataset.layer),Qu=t.dataset.layer,Qs.layer(Qu),yy())};function Bl(t){Yn||(kn(!1),ie("coach").hidden||na(!1),Oi(t))}for(let t of ki("[data-time]"))t.onclick=()=>Bl(+t.dataset.time);ie("seek").oninput=t=>Bl(+t.target.value/1e3);ie("play").onclick=()=>{if(!ie("coach").hidden){ie("next").click();return}kn(!_o)};ie("rate").onclick=()=>{Ul=Ul===1?.5:Ul===.5?.25:1,ie("rate").textContent=Ul+"\xD7"};ie("reset").onclick=()=>{Bn(!1),vn.focus(),$n("view","hero")};function Ey(){Bn(!1),Kt>=0&&(rd=!1),$n("view","")}ie("person").addEventListener("pointerdown",Ey);ie("person").addEventListener("wheel",Ey,{passive:!0});ie("person").addEventListener("dblclick",()=>$n("view","hero"));ie("spin").onclick=()=>{$n("view",""),Bn(!ta),Kt>=0&&(rd=ta)};ie("boneReset").onclick=()=>Qs?.reset();ie("retry").onclick=()=>location.reload();ie("help").onclick=()=>{kn(!1),Bn(!1),ie("guide").showModal()};ie("ai").onclick=()=>{kn(!1),Bn(!1),na(!1),Oi(ai);let t=Je,e=Or;oy({id:t,reference:n=>Cs(e,n),onProgress:n=>Oi(Vm(n,t)),onClose:()=>ie("ai").focus({preventScroll:!0}),sample:async()=>{let n=new Image;n.src="./assets/0"+t+".png",await n.decode();let i=document.createElement("canvas");i.width=n.width,i.height=n.height;let r=i.getContext("2d");return r.fillStyle="#293646",r.fillRect(0,0,i.width,i.height),r.drawImage(n,0,0),new File([await new Promise(s=>i.toBlob(s,"image/png"))],"\u72EC\u7ACB\u793A\u4F8B.png",{type:"image/png"})}})};document.addEventListener("keydown",t=>{if(!(Yn||document.querySelector("dialog[open]")||t.altKey||t.metaKey||t.ctrlKey)){if(t.key==="Escape"){ie("coach").hidden?Hm():ie("leave").click();return}t.code==="Space"&&!t.repeat&&t.target.tagName!=="BUTTON"&&(t.preventDefault(),ie("play").click()),(t.key==="ArrowLeft"||t.key==="ArrowRight")&&t.target!==ie("seek")&&(t.preventDefault(),Bl(ai+(t.key==="ArrowLeft"?-.025:.025)))}});document.addEventListener("visibilitychange",()=>{document.hidden&&(Bn(!1),kn(!1))});function Ay(t){let e=br(Or,t);return Je===2&&(e.hip[2]=-85,e.shoulder[2]=-145),e}function Fl(t){let e=Ay(t);return vn.project(Je===4?e.ankle:e.hip)}function sd(){if(ie("overlay").hidden||Yn||!Or)return;let t=ie("person"),e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;let i=ie("overlay"),r=ie("lines"),s=r.getContext("2d");if(i.style.top=t.offsetTop+"px",i.style.height=n+"px",(r.width!==e*2||r.height!==n*2)&&(r.width=e*2,r.height=n*2),s.setTransform(2,0,0,2,0,0),s.clearRect(0,0,e,n),Fi){o1(s,vn,Or,Je,mn,qn);let[f,p]=Fl(mn),_=ie("grip");_.style.left=f+"px",_.style.top=p+"px",_.setAttribute("aria-valuenow",Math.round(mn*100));let m=vn.rect();_.hidden=f<m[0]||p<m[1]||f>m[0]+m[2]||p>m[1]+m[3],ie("stage").querySelector(".hint").textContent=_.hidden?"\u62D6\u52A8\u4E0B\u65B9\u8FDB\u5EA6\u6761":"\u62D6\u4EAE\u70B9\u8C03\u52A8\u4F5C \xB7 \u62D6\u753B\u9762\u540C\u6B65\u65CB\u8F6C";return}ie("grip").hidden=!1;let a=Ay(mn),l=[a.shoulder,a.hip,a.rearKnee||a.knee,a.rearAnkle||a.ankle].map(f=>vn.project(f));function o(f,p,_,m=[]){s.beginPath(),f.forEach(([g,b],A)=>A?s.lineTo(g,b):s.moveTo(g,b)),s.lineCap="round",s.lineJoin="round",s.strokeStyle=p,s.setLineDash(m),s.lineWidth=_,s.stroke()}let c=Array.from({length:21},(f,p)=>Fl(p/20));o(c,"#12504290",4,[1,6]),o(c,"white",2,[1,6]),o(l,"#0b584a74",4.6),o(l,"#c0ffe5",2.65);for(let[f,p]of l)s.beginPath(),s.arc(f,p,4,0,Math.PI*2),s.strokeStyle="#175e4c",s.lineWidth=1.3,s.stroke(),s.fillStyle="#bdffdc",s.fill();let[h,u]=Fl(mn),d=ie("grip");d.style.left=h+"px",d.style.top=u+"px",d.setAttribute("aria-valuenow",Math.round(mn*100)),ie("stage").querySelector(".hint").textContent=Je===4?"\u62D6\u52A8\u4EAE\u70B9\u62AC\u817F":Je===2?"\u62D6\u52A8\u4EAE\u70B9\u524D\u79FB":"\u62D6\u52A8\u4EAE\u70B9\u8C03\u6574\u9AD8\u5EA6"}var Fr=null;ie("points").onclick=()=>{let t=ie("overlay").hidden;ie("overlay").hidden=!t,ie("points").classList.toggle("on",t),ie("points").setAttribute("aria-pressed",String(t)),t?sd():ie("stage").querySelector(".hint").innerHTML=nd("rotate")+"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E"};var vo=ie("grip");vo.onpointerdown=t=>{if(Yn)return;kn(!1),Bn(!1),vo.setPointerCapture(t.pointerId);let e=Fl(0),n=Fl(1),i=n[0]-e[0],r=n[1]-e[1],s=Math.max(1,Math.hypot(i,r));Fr={x:t.clientX,y:t.clientY,dx:i/s,dy:r/s,length:Math.max(s,38),u:mn},t.preventDefault()};vo.onpointermove=t=>{if(!Fr||!vo.hasPointerCapture(t.pointerId))return;let e=yo(Fr.u+((t.clientX-Fr.x)*Fr.dx+(t.clientY-Fr.y)*Fr.dy)/Fr.length);Bl(Vm(e,Je))};vo.onlostpointercapture=()=>Fr=null;vo.onkeydown=t=>{["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(t.key)&&(t.preventDefault(),t.stopPropagation(),Bl(Vm(mn+(t.key==="ArrowUp"||t.key==="ArrowRight"?.04:-.04),Je)))};async function qT(){Gm(!0),kn(!1),vn=await a1(ie("person")),Qs=gy(ie("anatomy"),t=>Cs(Or,t)),vn.overlay(sd),$n("mode","pair"),new ResizeObserver(()=>Qs.resize()).observe(ie("anatomy")),new ResizeObserver(()=>{Or&&Om(ie("graph"),Je,Or,mn)}).observe(ie("graph")),await kl(kr[+Js.get("move")]?+Js.get("move"):3,ea,Js.has("phase")?yo(+Js.get("phase")||0):.5),Js.get("mode")==="solo"&&ed(!1),!Yn&&Js.get("points")!=="0"&&ie("points").click(),requestAnimationFrame(()=>requestAnimationFrame(()=>Qs.start()))}qT().catch(My);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
