(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr=`attached`,pl=1e3,ml=1001,bl=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,te=33778,ne=33779,P=35840,F=35841,re=35842,I=35843,ie=36196,L=37492,ae=37496,oe=37488,se=37489,R=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,z=2303,ot=2400,st=2401,ct=2402,B=3200,lt=`srgb`,ut=`srgb-linear`,V=`linear`,H=`srgb`,dt=7680,ft=35044,pt=2e3;function mt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ht={};function gt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _t(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=_t(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=_t(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vt(...e){let t=e.join(` `);t in ht||(ht[t]=!0,U(...e))}var yt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),St=1234567,Ct=Math.PI/180,wt=180/Math.PI;function Tt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xt[e&255]+xt[e>>8&255]+xt[e>>16&255]+xt[e>>24&255]+`-`+xt[t&255]+xt[t>>8&255]+`-`+xt[t>>16&15|64]+xt[t>>24&255]+`-`+xt[n&63|128]+xt[n>>8&255]+`-`+xt[n>>16&255]+xt[n>>24&255]+xt[r&255]+xt[r>>8&255]+xt[r>>16&255]+xt[r>>24&255]).toLowerCase()}function Et(e,t,n){return Math.max(t,Math.min(n,e))}function en(e,t){return(e%t+t)%t}function tn(e,t,n){return(1-n)*e+n*t}function nn(e){return 2**Math.floor(Math.log2(e))}function rn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function an(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function on(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var sn={DEG2RAD:Ct,RAD2DEG:wt,generateUUID:Tt,clamp:Et,euclideanModulo:en,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:tn,damp:function(e,t,n,r){return tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(en(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(St=e);let t=St+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Ct},radToDeg:function(e){return e*wt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:nn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:on,denormalize:an},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(un.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(un.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ln.copy(this).projectOnVector(e),this.sub(ln)}reflect(e){return this.sub(ln.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ln=new K,un=new cn,dn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fn.makeScale(e,t)),this}rotate(e){return vt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fn.makeRotation(-e)),this}translate(e,t){return vt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fn=new dn,pn=new dn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mn=new dn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hn=function(){let e={enabled:!0,workingColorSpace:ut,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?V:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ut]:{primaries:t,whitePoint:r,transfer:V,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:H,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=mt(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=Tt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new K,Tn=class e extends bt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ml,i=ml,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=Tt(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pl:e.x-=Math.floor(e.x);break;case ml:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pl:e.y-=Math.floor(e.y);break;case ml:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends bt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ml,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ml,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new K,or=new ir,sr=new K(0,0,0),cr=new K(1,1,1),lr=new K,ur=new K,dr=new K,fr=new ir,pr=new cn,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new K,vr=new cn,yr=new ir,br=new K,xr=new K,Sr=new K,Cr=new cn,wr=new K(1,0,0),Tr=new K(0,1,0),Er=new K(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends bt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Tt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new mr,r=new cn,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new dn}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new K(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hn.workingColorSpace){if(e=en(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return hn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=ui[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return hn.workingToColorSpace(mi.copy(this),e),Math.round(Et(mi.r*255,0,255))*65536+Math.round(Et(mi.g*255,0,255))*256+Math.round(Et(mi.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hn.workingColorSpace){hn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hn.workingColorSpace){return hn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=lt){hn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=tn(di.h,fi.h,t),r=tn(di.s,fi.s,t),i=tn(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new q;q.NAMES=ui;var hi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new K,vi=new K,yi=new K,bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new En,ta=new En,na=new En,ra=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new K,new K,new K,new K,new K,new K,new K,new K],oa=new K,sa=new ia,ca=new K,la=new K,ua=new K,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new K,xa=new G,Sa=0,Ca=class extends bt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ft,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:rn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?an(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ea=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new ia,to=new K,no=new K,ro=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new ir,oo=new oi,so=new K,co=new ia,lo=new ia,uo=new K,fo=new K,po=new K,mo=class e extends bt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=Tt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new dn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ea(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=new K,go=new K,_o=new dn,vo=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends bt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=Tt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dt,this.stencilZFail=dt,this.stencilZPass=dt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new K,So=new K,Co=new K,wo=new K,To=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,P=T-N*D,F=E-te*D,re=O-N*A,I=k-te*A,ie=j-N*M,L=ee-te*M,ae=ie*I-L*re,oe=P*L-F*ie,se=re*F-I*P;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let R=ae+oe+se;if(R===0)return null;let ce=ne*(ae*D+oe*A+se*M);return(R>0?ce<0:ce>0)?null:this.at(ce/R,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new ir,ts=new To,ns=new ro,rs=new K,is=new K,as=new K,os=new K,ss=new K,cs=new K,ls=new K,us=new G,ds=new G,fs=new G,ps=new En,ms=new En,hs=new K,gs=new K,_s=class extends oi{constructor(e=new mo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new K;ra.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new G().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new G().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new K().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ra.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var ys=new En,bs=new En,xs=new En,Ss=new En,Cs=new En,ws=new K,Ts=new ro,Es=new ir,ec=new To,tc=class extends _s{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=rr,this.bindMatrix=new ir,this.bindMatrixInverse=new ir,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ia),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ws),this.boundingBox.expandByPoint(ws)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ws),this.boundingSphere.expandByPoint(ws)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(r),e.ray.intersectsSphere(Ts)!==!1&&(Es.copy(r).invert(),ec.copy(e.ray).applyMatrix4(Es),this.boundingBox===null||ec.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ec))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Cs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Cs),n.x=Cs.x,n.y=Cs.y,n.z=Cs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new En,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():U(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bs.fromBufferAttribute(r.attributes.skinIndex,e),xs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xs.getComponent(e);if(r!==0){let i=bs.getComponent(e);Ss.copy(ys).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Ss,r)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}},nc=class extends oi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},rc=class extends Tn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=new ir,ac=new ir,oc=class e{constructor(e=[],t=[]){this.uuid=Tt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){U(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new ir)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new ir;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ac;ic.multiplyMatrices(i,t[r]),ic.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(U(`Skeleton: No bone found with UUID:`,r),i=new nc),this.bones.push(i),this.boneInverses.push(new ir().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},sc=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cc=new ir,lc=new ir,uc=[],dc=new ia,fc=new ir,pc=new _s,mc=new ro,hc=class extends _s{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),dc.copy(e.boundingBox).applyMatrix4(cc),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cc),mc.copy(e.boundingSphere).applyMatrix4(cc),this.boundingSphere.union(mc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pc.geometry=this.geometry,pc.material=this.material,pc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(n),e.ray.intersectsSphere(mc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cc),lc.multiplyMatrices(n,cc),pc.matrixWorld=lc,pc.raycast(e,uc);for(let e=0,n=uc.length;e<n;e++){let n=uc[e];n.instanceId=i,n.object=this,t.push(n)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gc=new ro,_c=new G(.5,.5),vc=new K,yc=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gc)}intersectsSprite(e){return gc.center.set(0,0,0),gc.radius=.7071067811865476+_c.distanceTo(e.center),gc.applyMatrix4(e.matrixWorld),this.intersectsSphere(gc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new ir,xc=class e{constructor(){this.coordinateSystem=pt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yc),n[e].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sc=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cc=new ir,wc=new To,Tc=new ro,Ec=new K,el=class extends oi{constructor(e=new mo,t=new Sc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(r),Tc.radius+=i,e.ray.intersectsSphere(Tc)===!1)return;Cc.copy(r).invert(),wc.copy(e.ray).applyMatrix4(Cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ec.fromBufferAttribute(l,n),tl(Ec,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ec.fromBufferAttribute(l,a),tl(Ec,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tl(e,t,n,r,i,a,o){let s=wc.distanceSqToPoint(e);if(s<n){let n=new K;wc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nl=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends Tn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},il=class extends Tn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},al=class extends il{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ol=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sl=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ea(c,3)),this.setAttribute(`normal`,new Ea(l,3)),this.setAttribute(`uv`,new Ea(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cl=class e extends mo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ea(a,3)),this.setAttribute(`normal`,new Ea(o,3)),this.setAttribute(`uv`,new Ea(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ll=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ea(u,3)),this.setAttribute(`normal`,new Ea(d,3)),this.setAttribute(`uv`,new Ea(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ul=class e extends ll{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new ir;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Et(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Et(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fl=class extends dl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends fl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hl=new K,gl=new K,_l=new n,vl=new n,yl=new n,r=class extends dl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(gl.subVectors(n[0],n[1]).add(n[0]),s=gl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(hl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=hl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_l.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),vl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),yl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(_l.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),vl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),yl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(_l.calc(o),vl.calc(o),yl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Cl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var wl=class extends dl{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cl(e,n.x,r.x,i.x,a.x),Cl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends dl{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cl(e,n.x,r.x,i.x,a.x),Cl(e,n.y,r.y,i.y,a.y),Cl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends dl{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends dl{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends dl{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sl(e,n.x,r.x,i.x),Sl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends dl{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sl(e,n.x,r.x,i.x),Sl(e,n.y,r.y,i.y),Sl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends dl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(xl(a,o.x,s.x,c.x,l.x),xl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:wl,CubicBezierCurve3:Tl,EllipseCurve:fl,LineCurve:El,LineCurve3:eu,QuadraticBezierCurve:tu,QuadraticBezierCurve3:nu,SplineCurve:ru}),au=class extends dl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new iu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ou=class extends au{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new El(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new tu(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wl(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ru([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},su=class extends ou{constructor(e){super(e),this.uuid=Tt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ou().fromJSON(n))}return this}};function cu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=lu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bu(o))}i.sort(gu);for(let e=0;e<i.length;e++)n=_u(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return du(a,o,n,s,c,l,0),o}function lu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=id(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=id(i/r|0,e[i],e[i+1],a);return a&&Tu(a,a.next)&&(ad(a),a=a.next),a}function uu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Tu(n,n.next)||wu(n.prev,n,n.next)===0)){if(ad(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function du(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=yu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?pu(e,r,i,a):fu(e))t.push(c.i,e.i,l.i),ad(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=mu(uu(e),t),du(e,t,n,r,i,a,2)):o===2&&hu(e,t,n,r,i,a):du(uu(e),t,n,r,i,a,1);break}}}function fu(e){let t=e.prev,n=e.next;if(wu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Su(r,o,i,s,a,c,p.x,p.y)&&wu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pu(e,t,n,r){let i=e.prev,a=e.next;if(wu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=yu(f,p,t,n,r),_=yu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Su(o,l,s,u,c,d,v.x,v.y)&&wu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Su(o,l,s,u,c,d,y.x,y.y)&&wu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Su(o,l,s,u,c,d,v.x,v.y)&&wu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Su(o,l,s,u,c,d,y.x,y.y)&&wu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Tu(r,i)&&Eu(r,n,n.next,i)&&nd(r,i)&&nd(i,r)&&(t.push(r.i,n.i,i.i),ad(n),ad(n.next),n=e=i),n=n.next}while(n!==e);return uu(n)}function hu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Cu(o,e)){let s=rd(o,e);o=uu(o,o.next),s=uu(s,s.next),du(o,t,n,r,i,a,0),du(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _u(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Tu(e,n))return n;do{if(Tu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);nd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&vu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=rd(n,e);return uu(r,r.next),uu(n,n.next)}function vu(e,t){return wu(e.prev,e,t.prev)<0&&wu(t.next,e,e.next)<0}function yu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function bu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Su(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xu(e,t,n,r,i,a,o,s)}function Cu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Eu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(nd(e,t)&&nd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(wu(e.prev,e,t.prev)||wu(e,t.prev,t))||Tu(e,t)&&wu(e.prev,e,e.next)>0&&wu(t.prev,t,t.next)>0)}function wu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Tu(e,t){return e.x===t.x&&e.y===t.y}function Eu(e,t,n,r){let i=td(wu(e,t,n)),a=td(wu(e,t,r)),o=td(wu(n,r,e)),s=td(wu(n,r,t));return!!(i!==a&&o!==s||i===0&&ed(e,n,t)||a===0&&ed(e,r,t)||o===0&&ed(n,e,r)||s===0&&ed(n,t,r))}function ed(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function td(e){return e>0?1:e<0?-1:0}function nd(e,t){return wu(e.prev,e,e.next)<0?wu(e,t,e.next)>=0&&wu(e,e.prev,t)>=0:wu(e,t,e.prev)<0||wu(e,e.next,t)<0}function rd(e,t){let n=od(e.i,e.x,e.y),r=od(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function id(e,t,n,r){let i=od(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ad(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function od(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sd=class{static triangulate(e,t,n=2){return cu(e,t,n)}},cd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ld(e),ud(n,e);let a=e.length;t.forEach(ld);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ud(n,t[e]);let o=sd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ld(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ud(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dd=class e extends mo{constructor(e=new su([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ea(r,3)),this.setAttribute(`uv`,new Ea(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=cd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=cd.triangulateShape(e,t)}let ne=te.length,P=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];I(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];I(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function ie(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new iu[i.type]().fromJSON(i)),new e(r,t.options)}},fd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}},pd=class e extends mo{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Ea(a,3)),this.setAttribute(`uv`,new Ea(o,2)),this.setAttribute(`normal`,new Ea(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},md=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=class e extends mo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Ea(s,3)),this.setAttribute(`normal`,new Ea(c,3)),this.setAttribute(`uv`,new Ea(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gd=class e extends mo{constructor(e=new su([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Ea(r,3)),this.setAttribute(`normal`,new Ea(i,3)),this.setAttribute(`uv`,new Ea(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;cd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];cd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=cd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},_d=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var Sd={clone:vd,merge:yd},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Td=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new dn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ed=class extends Td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ef=class extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tf=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=B,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nf=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function af(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pf(n,t,g,y,r);i[p]=df(x,o,_,b,m)}return i}};function df(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ff(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=df(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ff(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rf(t,this.TimeBufferType),this.values=rf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rf(e.times,Array),values:rf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),af(e.settings)&&(n.settings={inTangents:rf(e.settings.inTangents,Array),outTangents:rf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case z:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return z}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;af(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;af(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,af(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mf.prototype.ValueTypeName=``,mf.prototype.TimeBufferType=Float32Array,mf.prototype.ValueBufferType=Float32Array,mf.prototype.DefaultInterpolation=it;var _f=class extends mf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`bool`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=rt,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`color`;var yf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`number`;var bf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};xf.prototype.ValueTypeName=`quaternion`,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends mf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`string`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=rt,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`vector`;var wf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ef=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ep=class{constructor(e){this.manager=e===void 0?Ef:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ep.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var tp=new WeakMap,np=class extends ep{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=tp.get(a);e===void 0&&(e=[],tp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=mt(`img`);function s(){l(),t&&t(this);let n=tp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}tp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wf.remove(`image:${e}`);let n=tp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}tp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},rp=class extends ep{constructor(e){super(e)}load(e,t,n,r){let i=new Tn,a=new np(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ip=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ap=new ir,op=new K,sp=new K,cp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ap.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ap,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ap)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lp=new K,up=new cn,dp=new K,fp=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=pt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lp,up,dp),dp.x===1&&dp.y===1&&dp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lp,up,dp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lp,up,dp),dp.x===1&&dp.y===1&&dp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lp,up,dp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},pp=new K,mp=new G,hp=new G,gp=class extends fp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ct*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wt*2*Math.atan(Math.tan(Ct*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pp.x,pp.y).multiplyScalar(-e/pp.z),pp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pp.x,pp.y).multiplyScalar(-e/pp.z)}getViewSize(e,t){return this.getViewBounds(e,mp,hp),t.subVectors(hp,mp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ct*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_p=class extends fp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vp=class extends cp{constructor(){super(new _p(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yp=class extends ip{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new vp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bp=-90,xp=1,Sp=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gp(bp,xp,e,t);r.layers=this.layers,this.add(r);let i=new gp(bp,xp,e,t);i.layers=this.layers,this.add(i);let a=new gp(bp,xp,e,t);a.layers=this.layers,this.add(a);let o=new gp(bp,xp,e,t);o.layers=this.layers,this.add(o);let s=new gp(bp,xp,e,t);s.layers=this.layers,this.add(s);let c=new gp(bp,xp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cp=class extends gp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tp=`[^\\[\\]\\.:\\/]`,Ep=`((?:WC+[\\/:])*)`.replace(`WC`,Tp),em=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tp),tm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tp),nm=RegExp(`^`+Ep+`([^\\[\\]:\\/]+)?`+em+tm+`$`),rm=[`material`,`materials`,`bones`,`map`],im=[`__proto__`,`constructor`,`prototype`],am=class{constructor(e,t,n){let r=n||om.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},om=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wp,``)}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(im.includes(r)||im.includes(n.objectIndex)||im.includes(i)||im.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};om.Composite=am,om.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},om.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},om.prototype.GetterByBindingType=[om.prototype._getValue_direct,om.prototype._getValue_array,om.prototype._getValue_arrayElement,om.prototype._getValue_toArray],om.prototype.SetterByBindingTypeAndVersioning=[[om.prototype._setValue_direct,om.prototype._setValue_direct_setNeedsUpdate,om.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[om.prototype._setValue_array,om.prototype._setValue_array_setNeedsUpdate,om.prototype._setValue_array_setMatrixWorldNeedsUpdate],[om.prototype._setValue_arrayElement,om.prototype._setValue_arrayElement_setNeedsUpdate,om.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[om.prototype._setValue_fromArray,om.prototype._setValue_fromArray_setNeedsUpdate,om.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sm=new ir,cm=class{constructor(e,t,n=0,r=1/0){this.ray=new To(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):W(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return sm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sm),this}intersectObject(e,t=!0,n=[]){return um(e,this,n,t),n.sort(lm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)um(e[r],this,n,t);return n.sort(lm),n}};function lm(e,t){return e.distance-t.distance}function um(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)um(r[e],t,n,!0)}}function dm(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case I:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ie:case L:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case R:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var mm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},hm=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sl(5,5,5),i=new Td({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Sp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sp(1,10,null),this._boxMesh=new _s(new sl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _m(e,t,n){return new hm(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ut,depthBuffer:n})}function vm(e,t,n){return new Td({name:e,uniforms:t,vertexShader:mm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ym(e){return vm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bm(e){return vm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xm=256,Sm=256,Cm=512,wm=class{constructor(e){this._cubeMapGenerator=new gm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nn(6/i),16),xm),o=Math.min(2*a,Sm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_m(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nn(n),Sm),Cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_m(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new dn},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dn}},envmap:{envMap:{value:null},envMapRotation:{value:new dn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dn},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0},uvTransform:{value:new dn}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dn},alphaMap:{value:null},alphaMapTransform:{value:new dn},alphaTest:{value:0}}},Tm={basic:{uniforms:yd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:mm.meshbasic_vert,fragmentShader:mm.meshbasic_frag},lambert:{uniforms:yd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:mm.meshlambert_vert,fragmentShader:mm.meshlambert_frag},phong:{uniforms:yd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mm.meshphong_vert,fragmentShader:mm.meshphong_frag},standard:{uniforms:yd([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mm.meshphysical_vert,fragmentShader:mm.meshphysical_frag},toon:{uniforms:yd([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:mm.meshtoon_vert,fragmentShader:mm.meshtoon_frag},matcap:{uniforms:yd([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:mm.meshmatcap_vert,fragmentShader:mm.meshmatcap_frag},points:{uniforms:yd([J.points,J.fog]),vertexShader:mm.points_vert,fragmentShader:mm.points_frag},dashed:{uniforms:yd([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mm.linedashed_vert,fragmentShader:mm.linedashed_frag},depth:{uniforms:yd([J.common,J.displacementmap]),vertexShader:mm.depth_vert,fragmentShader:mm.depth_frag},normal:{uniforms:yd([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:mm.meshnormal_vert,fragmentShader:mm.meshnormal_frag},sprite:{uniforms:yd([J.sprite,J.fog]),vertexShader:mm.sprite_vert,fragmentShader:mm.sprite_frag},background:{uniforms:{uvTransform:{value:new dn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mm.background_vert,fragmentShader:mm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dn}},vertexShader:mm.backgroundCube_vert,fragmentShader:mm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mm.cube_vert,fragmentShader:mm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mm.equirect_vert,fragmentShader:mm.equirect_frag},distance:{uniforms:yd([J.common,J.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mm.distance_vert,fragmentShader:mm.distance_frag},shadow:{uniforms:yd([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:mm.shadow_vert,fragmentShader:mm.shadow_frag}};Tm.physical={uniforms:yd([Tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dn},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dn},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dn},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dn}}]),vertexShader:mm.meshphysical_vert,fragmentShader:mm.meshphysical_frag};var Em={r:0,b:0,g:0},eh=new ir,th=new dn;th.set(-1,0,0,0,1,0,0,0,1);function nh(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Em,xd(e)),n.buffers.color.setClear(Em.r,Em.g,Em.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new sl(1,1,1),new Td({name:`BackgroundCubeMaterial`,uniforms:vd(Tm.backgroundCube.uniforms),vertexShader:Tm.backgroundCube.vertexShader,fragmentShader:Tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(th),l.material.toneMapped=hn.getTransfer(i.colorSpace)!==H,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new md(2,2),new Td({name:`BackgroundMaterial`,uniforms:vd(Tm.background.uniforms),vertexShader:Tm.background.vertexShader,fragmentShader:Tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hn.getTransfer(i.colorSpace)!==H,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ih(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ah(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function oh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new dn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sh=256,ch=3,lh=20,uh=256,dh=16,fh=3,ph=new K,mh=new q,hh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ph}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mh));let h=new Sp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sh,nn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_m(e,!1,!1),n=Math.log2(e)-ch;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_m(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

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
	`),this._integrationMaterial=vm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new hh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new hm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _h(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function xh(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new nr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ch={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wh(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ea([0,2,0,0,2,0],2));let d=new Ed({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _s(u,d),p=new _p(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new il(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ch[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Th=new Tn,Eh=new il(1,1),eg=new al(1),tg=new nr,ng=new e,rg=new nl,ig=[],ag=[],og=new Float32Array(16),sg=new Float32Array(9),cg=new Float32Array(4);function lg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ig[i];if(a===void 0&&(a=new Float32Array(i),ig[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ug(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fg(e,t){let n=ag[t];n===void 0&&(n=new Int32Array(t),ag[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2fv(this.addr,t),dg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ug(n,t))return;e.uniform3fv(this.addr,t),dg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4fv(this.addr,t),dg(n,t)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;cg.set(r),e.uniformMatrix2fv(this.addr,!1,cg),dg(n,r)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;sg.set(r),e.uniformMatrix3fv(this.addr,!1,sg),dg(n,r)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;og.set(r),e.uniformMatrix4fv(this.addr,!1,og),dg(n,r)}}function bg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2iv(this.addr,t),dg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ug(n,t))return;e.uniform3iv(this.addr,t),dg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4iv(this.addr,t),dg(n,t)}}function wg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2uiv(this.addr,t),dg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ug(n,t))return;e.uniform3uiv(this.addr,t),dg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4uiv(this.addr,t),dg(n,t)}}function t_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t_(Eh):Th,n.setTexture2D(t||a,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ng,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t_(eg):rg,n.setTextureCube(t||a,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tg,i)}function o_(e,t){e.uniform1fv(this.addr,t)}function s_(e,t){let n=lg(t,this.size,2);e.uniform2fv(this.addr,n)}function c_(e,t){let n=lg(t,this.size,3);e.uniform3fv(this.addr,n)}function l_(e,t){let n=lg(t,this.size,4);e.uniform4fv(this.addr,n)}function u_(e,t){let n=lg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d_(e,t){let n=lg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f_(e,t){let n=lg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p_(e,t){e.uniform1iv(this.addr,t)}function m_(e,t){e.uniform2iv(this.addr,t)}function h_(e,t){e.uniform3iv(this.addr,t)}function g_(e,t){e.uniform4iv(this.addr,t)}function __(e,t){e.uniform1uiv(this.addr,t)}function v_(e,t){e.uniform2uiv(this.addr,t)}function y_(e,t){e.uniform3uiv(this.addr,t)}function b_(e,t){e.uniform4uiv(this.addr,t)}function x_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i),o;ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t_(Eh):Th;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i);ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ng,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i),o;ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t_(eg):rg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i);ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tg,a[e])}var T_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}(t.type)}},E_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return o_;case 35664:return s_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return h_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return w_}}(t.type)}},e1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t1=/(\w+)(\])?(\[|\.)?/g;function n1(e,t){e.seq.push(t),e.map[t.id]=t}function r1(e,t,n){let r=e.name,i=r.length;for(t1.lastIndex=0;;){let a=t1.exec(r),o=t1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n1(n,l===void 0?new T_(s,e,t):new E_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e1(s),n1(n,e)),n=e}}}var i1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o1=37297,s1=0,c1=new dn;function l1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var u1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d1=new K;function f1(e){return e!==``}function p1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function g1(e){return e.replace(h1,_1)}function _1(e,t){let n=mm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return g1(n)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y1(e){return e.replace(v1,b1)}function b1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var S1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},C1={302:`ENVMAP_MODE_REFRACTION`},w1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function T1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return S1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:C1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:w1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f1).join(`
`)).length>0&&(g+=`
`)):(h=[x1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f1).join(`
`),g=[x1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u1[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mm.colorspace_pars_fragment,function(e,t){let n=function(e){hn._getMatrix(c1,hn.workingColorSpace,e);let t=`mat3( ${c1.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(e)){case V:return[t,`LinearTransferOETF`];case H:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hn.getLuminanceCoefficients(d1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d1.x.toFixed(4)}, ${d1.y.toFixed(4)}, ${d1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f1).join(`
`)),o=g1(o),o=p1(o,n),o=m1(o,n),s=g1(s),s=p1(s,n),s=m1(s,n),o=y1(o),s=y1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a1(i,i.VERTEX_SHADER,v),x=a1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l1(i,b,`vertex`),n=l1(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var E1=0,e0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t0(e),t.set(e,n)),n}},t0=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function n0(e,t,n,r,i,a){let o=new hr,s=new e0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,R=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=he&&!!i.transmissionMap,nt=he&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,z=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ct.length-1:null,envMapSize:F?ct[0].width:null,aoMap:re,lightMap:I,bumpMap:ie,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:R,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:z,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tm[t];n=Sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new T1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function r0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function i0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||i0),r.length>1&&r.sort(t||a0),i.length>1&&i.sort(t||a0)}}}function s0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new o0,e.set(t,[i])):n>=r.length?(i=new o0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function c0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var l0=0;function u0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function d0(e){let t=new c0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(u0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=l0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function f0(e){let t=new d0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function p0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new f0(e),t.set(n,[a])):r>=i.length?(a=new f0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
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
}`,g0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],_0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],v0=new ir,y0=new K,b0=new K;function x0(e,t,n){let r=new yc,a=new G,o=new G,c=new En,l=new tf,u=new nf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:m0,fragmentShader:h0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new mo;y.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _s(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new il(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new hm(a.x),p.map.depthTexture=new al(a.x,h)):(p.map=new tr(a.x,a.y),p.map.depthTexture=new il(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),y0.setFromMatrixPosition(d.matrixWorld),e.position.copy(y0),b0.copy(e.position),b0.add(g0[t]),e.up.copy(_0[t]),e.lookAt(b0),e.updateMatrixWorld(),n.makeTranslation(-y0.x,-y0.y,-y0.z),v0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(v0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function S0(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new En().fromArray(te),F=new En().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),R(!1),ce(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function R(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),R(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:R,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function C0(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new G,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):mt(`canvas`)}function w(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?V:hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){ne(e.target)}function te(e){P(e.target)}function ne(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function P(t){t.removeEventListener(`dispose`,te),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let re=0;function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=R(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[pl]:e.REPEAT,[ml]:e.CLAMP_TO_EDGE,[bl]:e.MIRRORED_REPEAT},ae={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&vt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,L[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=R(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=_e(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=dm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=dm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):I(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(u.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=re;return e>=u.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,te),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ne(t))}b.clear(),_.clear()}}function w0(e,t){return{convert:function(n,r=``){let i,a=hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E0=`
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

}`,ev=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Td({vertexShader:T0,fragmentShader:E0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new md(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tv=class extends bt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ev,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new G,k=null,A=null,j=new gp;j.viewport=new En;let ee=new gp;ee.viewport=new En;let M=[j,ee],N=new Cp,te=null,ne=null;function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new il(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;I(N,i);for(let e=0;e<a.length;e++)I(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null,L=new fm;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new gp,o.layers.enable(n),o.viewport=new En,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ol,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},nv=new ir,rv=new dn;rv.set(-1,0,0,0,1,0,0,0,1);function iv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function av(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sv=null,cv=class{constructor(e={}){let{canvas:t=function(){let e=mt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,I=null,ie=null,L=null,ae=null;this._outputColorSpace=lt;let oe=0,se=0,R=null,ce=-1,le=null,ue=new En,de=new En,fe=null,pe=new q(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new En(0,0,he,ge),xe=new En(0,0,he,ge),Se=!1,Ce=new yc,we=new xc,Te=!1,Ee=!1,et=new ir,tt=new K,nt=new En,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return R===null?_e:1}let z=n;function ot(e,n){return t.getContext(e,n)}let st,ct,B,ut,V,H,dt,ft,ht,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,G,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),z===null){let t=`webgl2`;if((z=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),W(`WebGLRenderer: `+e.message),e}function an(){st=new _h(z),st.init(),tn=new w0(z,st),ct=new ah(z,st,e,tn),B=new S0(z,st),ct.reversedDepthBuffer&&g&&B.buffers.depth.setReversed(!0),ie=z.createFramebuffer(),L=z.createFramebuffer(),ae=z.createFramebuffer(),ut=new bh(z),V=new r0,H=new C0(z,st,B,V,ct,tn,ut),dt=new gh(F),ft=new pm(z),nn=new rh(z,ft),ht=new vh(z,ft,ut,nn),_t=new Sh(z,ht,ft,nn,ut),Tt=new xh(z,ct,H),St=new oh(V),vt=new n0(F,dt,st,ct,nn,St),yt=new iv(F,V),bt=new s0,xt=new p0(st),wt=new nh(F,dt,B,_t,S,c),Ct=new x0(F,_t,ct),rn=new av(z,ut,ct,B),Et=new ih(z,st,ut),en=new yh(z,st,ut),ut.programs=vt.programs,F.capabilities=ct,F.extensions=st,F.properties=V,F.renderLists=bt,F.shadowMap=Ct,F.state=B,F.info=ut}C!==1009&&(P=new wh(C,t.width,t.height,o,r,i));let on=new tv(F,z);function sn(e){e.preventDefault(),gt(`WebGLRenderer: Context Lost.`),re=!0}function G(){gt(`WebGLRenderer: Context Restored.`),re=!1;let e=ut.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;an(),ut.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function cn(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),V.remove(e)}(t)}function un(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Te===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){on.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),B.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),B.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){B.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=w.has(t)}if(e){let e=R.texture.type,t=T.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferuiv(z.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,z.clearBufferiv(z.COLOR,0,D))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),P!==null&&P.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),H.dispose(),V.dispose(),dt.dispose(),_t.dispose(),ht.dispose(),nn.dispose(),rn.dispose(),vt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,fn),on.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=R===null?F.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=dt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(g=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=V.get(r),x=N.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;St.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==St.numPlanes||b.numIntersection!==St.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===xn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Sn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(B.useProgram(w.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,x.state.sunShadowMap,H),x.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,x.state.directionalShadowMap,H),x.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,x.state.spotShadowMap,H),x.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,x.state.pointShadowMap,H)),i.isSkinnedMesh){k.setOptional(z,i,`bindMatrix`),k.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(k.setOptional(z,i,`batchingTexture`),k.setValue(z,`batchingTexture`,i._matricesTexture,H),k.setOptional(z,i,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,i._indirectTexture,H),k.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Tt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(sv===null&&(sv=new rc(ov,16,16,A,_),sv.name=`DFG_LUT`,sv.minFilter=s,sv.magFilter=s,sv.wrapS=ml,sv.wrapT=ml,sv.generateMipmaps=!1,sv.needsUpdate=!0),sv)),E){if(k.setValue(z,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&yt.refreshFogUniforms(j,a),yt.refreshMaterialUniforms(j,r,_e,ge,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}i1.upload(z,Cn(b),j,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i1.upload(z,Cn(b),j,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(z,`center`,i.center),k.setValue(z,`modelViewMatrix`,i.modelViewMatrix),k.setValue(z,`normalMatrix`,i.normalMatrix),k.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);B.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;nn.setup(i,r,c,n,l);let g,v=Et;if(l!==null&&(g=ft.get(l),(v=en).setIndex(g)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*at()),v.setMode(z.LINES)):v.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*at()),i.isLineSegments?v.setMode(z.LINES):i.isLineLoop?v.setMode(z.LINE_LOOP):v.setMode(z.LINE_STRIP)}else i.isPoints?v.setMode(z.POINTS):i.isSprite&&v.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ft.get(l).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),N=xt.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),I!==null&&I.updateLights(N.state.lightsArray),Ee=this.localClippingEnabled,(Te=St.init(this.clippingPlanes,Ee))===!0&&St.setGlobalState(this.clippingPlanes,t),I!==null&&Ct.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),N=ne.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new fm;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=_t.update(e),a=e.material;a.visible&&M.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,nt.z,s,t)}}else a.visible&&M.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),Te===!0&&St.setGlobalState(F.clippingPlanes,n),r&&B.viewport(ue.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),(me=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),it&&wt.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),Te===!0&&St.setGlobalState(F.clippingPlanes,r),yn(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=rt);let r=V.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=vt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,on.setAnimationLoop(e),e===null?mn.stop():mn.start()},on.addEventListener(`sessionstart`,fn),on.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=P!==null&&(R===null||n)&&P.begin(F,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,R),N=xt.get(e,ne.length),N.init(t),N.state.textureUnits=H.getTextureUnits(),ne.push(N),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,pt,t.reversedDepth),Ee=this.localClippingEnabled,Te=St.init(this.clippingPlanes,Ee),M=bt.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,F.sortObjects)}gn(e,t,0,F.sortObjects),M.finish(),I!==null&&I.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(ve,ye),(it=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&wt.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&St.beginShadows();let i=N.state.shadowsArray;if(Ct.render(i,e,t),Te===!0&&St.endShadows(),(r&&P.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);it&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(M,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),it&&wt.render(e),_n(M,e,t)}R!==null&&se===0&&(H.updateMultisampleRenderTarget(R),H.updateRenderTargetMipmap(R)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),nn.resetDefaultState(),ce=-1,le=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],H.setTextureUnits(N.state.textureUnits),Te===!0&&St.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,B.viewport(ue),B.scissor(de),B.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=ie),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ue),B.scissor(de),B.setScissorTest(fe),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,L),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){oe=0,se=0,R=null,B.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=hn._getUnpackColorSpace()}},lv=[{titulo:`Bola`,campos:[{k:`ritmo`,nome:`Velocidade da bola`,ajuda:`Acelera ou desacelera a bola sem mudar o desenho da trajetória. 1,00 é o tempo real.`,min:.5,max:1.3,passo:.02,padrao:.86,un:`x`},{k:`gravidade`,nome:`Gravidade`,ajuda:`Peso da queda da bola. O real é 9,81.`,min:6,max:13,passo:.1,padrao:9.81,un:`m/s²`},{k:`arrasto`,nome:`Resistência do ar`,ajuda:`Quanto a bola perde velocidade no ar. A bola de beach tennis freia bastante.`,min:0,max:.05,passo:.001,padrao:.024},{k:`efeito`,nome:`Força do efeito`,ajuda:`Quanto o giro curva a bola.`,min:0,max:2.5,passo:.1,padrao:1,un:`x`}]},{titulo:`Golpes`,campos:[{k:`potencia`,nome:`Potência dos golpes`,ajuda:`Multiplica a velocidade de saída da bola.`,min:.7,max:1.4,passo:.02,padrao:1.08,un:`x`},{k:`topspin`,nome:`Giro do ataque`,ajuda:`Quanto a bola mergulha depois da rede. Mais giro permite bater mais forte sem sair.`,min:0,max:2,passo:.05,padrao:1,un:`x`},{k:`erroGolpe`,nome:`Punição por erro`,ajuda:`Quanto um golpe fora do tempo manda a bola para a rede ou para fora.`,min:0,max:2,passo:.05,padrao:1,un:`x`},{k:`pressao`,nome:`Peso da bola rápida`,ajuda:`Quanto uma bola forte do outro lado atrapalha a resposta. Zero = tanto faz.`,min:0,max:2,passo:.05,padrao:1.5,un:`x`},{k:`assistRede`,nome:`Ajuda na força`,ajuda:`Reduz sozinho a força quando a bola está baixa demais para o ataque. 0 = nenhuma ajuda.`,min:0,max:1,passo:.05,padrao:.7},{k:`janelaTiming`,nome:`Janela do tempo certo`,ajuda:`Tolerância em volta do momento ideal da raquetada.`,min:.08,max:.4,passo:.01,padrao:.2,un:`s`},{k:`assistTiming`,nome:`Ajuda no tempo`,ajuda:`Corrige parte do seu atraso ou adiantamento.`,min:0,max:.9,passo:.05,padrao:.15},{k:`compensaTela`,nome:`Compensar atraso da tela`,ajuda:`Se tudo sai "Tarde" mesmo soltando na hora, aumente. Se sai "Cedo", diminua.`,min:0,max:.12,passo:.01,padrao:.03,un:`s`},{k:`pesoPosicao`,nome:`Peso da posição`,ajuda:`Quanto bater correndo ou longe da bola tira força e precisão. 0 = tanto faz.`,min:0,max:2,passo:.05,padrao:1,un:`x`},{k:`pesoEscolha`,nome:`Peso da escolha`,ajuda:`Quanto custa escolher o golpe errado para a bola: atacar bola baixa, dar curta lá do fundo.`,min:0,max:2,passo:.05,padrao:1,un:`x`},{k:`forcaSmash`,nome:`Força do smash`,ajuda:`Só o smash. Maior = decide mais pontos.`,min:.7,max:1.3,passo:.02,padrao:1,un:`x`}]},{titulo:`Movimentação`,campos:[{k:`cansaco`,nome:`Cansaço`,ajuda:`Da 9ª batida em diante as pernas pesam e a mão perde precisão, igual para os dois. 0 = nunca cansa.`,min:0,max:2,passo:.05,padrao:1,un:`x`},{k:`velJogador`,nome:`Velocidade do jogador`,ajuda:`Velocidade máxima na areia.`,min:2.5,max:7,passo:.1,padrao:3.3,un:`m/s`},{k:`aceleracao`,nome:`Arrancada`,ajuda:`Rapidez para sair do lugar e frear.`,min:6,max:40,passo:1,padrao:17,un:`m/s²`},{k:`alcance`,nome:`Alcance da raquete`,ajuda:`Distância até onde o jogador consegue pegar a bola.`,min:.8,max:2,passo:.05,padrao:1,un:`m`},{k:`reacaoAuto`,nome:`Reação da corrida automática`,ajuda:`Tempo que o seu jogador leva para sair do lugar sozinho.`,min:0,max:.6,passo:.02,padrao:.2,un:`s`},{k:`mergulho`,nome:`Alcance do peixinho`,ajuda:`Quanto o mergulho alcança a mais do que o braço esticado.`,min:0,max:1,passo:.05,padrao:.3,un:`m`},{k:`passoFino`,nome:`Último passo no modo avançado`,ajuda:`A menos de 1 m do lugar certo, quanto o jogador acerta o passo sozinho. 0 = nada.`,min:0,max:1,passo:.05,padrao:.5},{k:`assistMov`,nome:`Movimentação automática`,ajuda:`1 = o jogador corre sozinho até a bola. 0 = você faz tudo (use o controle de dois polegares).`,min:0,max:1,passo:.05,padrao:1}]},{titulo:`Antecipação`,campos:[{k:`custoAntecipa`,nome:`Custo de errar a aposta`,ajuda:`Quem subiu ou recuou e leu errado leva este tempo para virar o corpo na areia. 0 = vira na hora.`,min:0,max:1.2,passo:.05,padrao:.7,un:`s`},{k:`postoRede`,nome:`Até onde ele sobe`,ajuda:`Distância da rede quando você manda subir.`,min:1.2,max:3,passo:.1,padrao:1.7,un:`m`},{k:`postoFundo`,nome:`Até onde ele recua`,ajuda:`Distância da rede quando você manda recuar.`,min:5.5,max:8,passo:.1,padrao:6.2,un:`m`},{k:`premioLeitura`,nome:`Prêmio da leitura certa`,ajuda:`Quem já estava no lugar certo sente menos a bola rápida. 0 = sem prêmio.`,min:0,max:1,passo:.05,padrao:.7},{k:`iaLeitura`,nome:`Leitura do adversário`,ajuda:`Quanto ele percebe que você subiu ou recuou, em relação ao nível dele. 0 = nunca percebe.`,min:0,max:1.5,passo:.05,padrao:1,un:`x`},{k:`iaAntecipa`,nome:`Apostas do adversário`,ajuda:`Com que frequência ele sobe ou recua por conta própria. 0 = nunca.`,min:0,max:2,passo:.05,padrao:1,un:`x`}]},{titulo:`Controles`,campos:[{k:`sensMira`,nome:`Sensibilidade da mira`,ajuda:`Quanto a inclinação do gesto abre o golpe para os lados.`,min:.4,max:2.5,passo:.05,padrao:1.15,un:`x`},{k:`gestoForte`,nome:`Gesto de força máxima`,ajuda:`Velocidade do dedo que vale 100% de potência. Menor = mais fácil bater forte.`,min:500,max:6e3,passo:50,padrao:3e3,un:`px/s`},{k:`tempoCarga`,nome:`Tempo de carga`,ajuda:`Quanto tempo segurando até carregar tudo.`,min:.2,max:1.5,passo:.05,padrao:.65,un:`s`},{k:`tempoToque`,nome:`Limite do toque rápido`,ajuda:`Abaixo desse tempo, o toque vira bloqueio; acima, vira lob.`,min:.08,max:.4,passo:.01,padrao:.2,un:`s`},{k:`distGesto`,nome:`Tamanho mínimo do gesto`,ajuda:`Quanto o dedo precisa andar para contar como gesto.`,min:10,max:80,passo:2,padrao:26,un:`px`},{k:`alturaGesto`,nome:`Altura pelo gesto`,ajuda:`Só no avançado: gesto comprido manda alta e funda, gesto curto manda rasante.`,min:0,max:2,passo:.1,padrao:1,un:`x`},{k:`ajudaAssistido`,nome:`Ajuda no tempo do assistido`,ajuda:`No modo assistido, quanto do seu erro de tempo o jogo corrige. O semiautomático usa "Ajuda no tempo" e o avançado não corrige.`,min:0,max:.9,passo:.05,padrao:.45},{k:`curvaEfeito`,nome:`Efeito pelo gesto curvo`,ajuda:`Quanto a curva do gesto vira efeito lateral.`,min:0,max:2.5,passo:.1,padrao:1,un:`x`}]},{titulo:`Adversário`,campos:[{k:`iaErro`,nome:`Erros do adversário`,ajuda:`Aumenta ou reduz a imprecisão natural dele, em qualquer nível.`,min:.3,max:2.5,passo:.05,padrao:1,un:`x`},{k:`iaReacao`,nome:`Demora para reagir`,ajuda:`Maior = adversário mais lento para ler a jogada.`,min:.4,max:2.5,passo:.05,padrao:1,un:`x`},{k:`iaVelocidade`,nome:`Velocidade do adversário`,ajuda:`Em relação à dele natural. No padrão ninguém passa da sua.`,min:.6,max:1.3,passo:.02,padrao:1,un:`x`},{k:`iaPotencia`,nome:`Potência do adversário`,ajuda:`Em relação à dele natural.`,min:.7,max:1.3,passo:.02,padrao:1,un:`x`}]},{titulo:`Tela`,campos:[{k:`camera`,nome:`Câmera próxima`,ajuda:`1 = perto e baixa, o atleta aparece maior. 0 = a câmera antiga, mais alta e afastada.`,min:0,max:1,passo:.1,padrao:1},{k:`guia`,nome:`Marcas de tempo e de queda`,ajuda:`O anel que fecha na bola e o círculo na areia. 0 = sem marcas, 1 = bem visíveis.`,min:0,max:1,passo:.05,padrao:.6},{k:`dicaCurta`,nome:`Aviso de bola boa para a curta`,ajuda:`Uma setinha ao lado do anel quando a bola permite a curta. 0 = sem aviso.`,min:0,max:1,passo:1,padrao:1}]},{titulo:`Quadra (vale na próxima partida)`,campos:[{k:`largura`,nome:`Largura da quadra`,ajuda:`Oficial: 4,5 m em simples e 8 m em duplas.`,min:4,max:8,passo:.1,padrao:4.5,un:`m`},{k:`alturaRede`,nome:`Altura da rede`,ajuda:`Oficial: 1,70 m, ou 1,80 m nos torneios masculinos.`,min:1.2,max:2,passo:.01,padrao:1.7,un:`m`}]}],uv=lv.flatMap(e=>e.campos),dv=Object.fromEntries(uv.map(e=>[e.k,e.padrao]));function fv(e){let t=e&&typeof e==`object`?e:{},n={...dv};for(let e of uv){let r=t[e.k];typeof r==`number`&&Number.isFinite(r)&&(n[e.k]=Math.min(e.max,Math.max(e.min,r)))}return n}var pv={meio:8,zonaProibida:3,raioBola:.0325,sobraPoste:.45,telaRede:.95},mv=1/120,hv=class{s;constructor(e){this.s=e,this.s=e>>>0}next(){let e=this.s=this.s+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}faixa(e,t){return e+(t-e)*this.next()}gauss(){let e=Math.max(1e-9,this.next());return Math.sqrt(-2*Math.log(e))*Math.cos(6.283185307179586*this.next())}},Y=(e,t,n)=>e<t?t:e>n?n:e,gv=(e,t,n)=>e+(t-e)*n,_v=.0105;function vv(e,t,n){return{x:e*t,y:e*n,z:0}}function yv(e,t,n,r){let i=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z),a=n.arrasto*i,o=_v*n.efeito*i;r.x=-a*e.x+o*(t.y*e.z-t.z*e.y),r.y=-a*e.y+o*(t.z*e.x-t.x*e.z)-n.gravidade,r.z=-a*e.z+o*(t.x*e.y-t.y*e.x)}var bv={x:0,y:0,z:0},xv={x:0,y:0,z:0};function Sv(e,t,n){yv(e.v,e.w,n,bv);let r=t/2;xv.x=e.v.x+bv.x*r,xv.y=e.v.y+bv.y*r,xv.z=e.v.z+bv.z*r,e.p.x+=xv.x*t,e.p.y+=xv.y*t,e.p.z+=xv.z*t,yv(xv,e.w,n,bv),e.v.x+=bv.x*t,e.v.y+=bv.y*t,e.v.z+=bv.z*t}function Cv(e,t,n,r){let i=pv.raioBola,a=e.p.x,o=e.p.y,s=e.p.z;if(Sv(e,t,n),s>0!=e.p.z>0&&s!==0){let t=s/(s-e.p.z),c=a+(e.p.x-a)*t,l=o+(e.p.y-o)*t,u=Math.abs(c)<n.largura/2+pv.sobraPoste;if(u&&l+i<n.alturaRede-pv.telaRede)r.push({t:`porBaixo`,x:c,y:l});else if(u&&l-i<n.alturaRede){let t=(n.alturaRede-(l-i))/(2*i),a=Math.hypot(e.v.x,e.v.y,e.v.z);if(t<.62)e.v.z*=1-.8*t,e.v.x*=1-.4*t,e.v.y=Math.abs(e.v.y)*.25+.8+1.6*t,e.w.x*=.3,e.w.y*=.3,e.p.y=Math.max(e.p.y,n.alturaRede+i),r.push({t:`rede`,x:c,y:l,passou:!0,forca:a});else{let n=Math.sign(s),o=t<1.3;e.p.x=c,e.p.y=l,e.p.z=n*i*1.5,e.v.z*=o?-.16:-.07,e.v.x*=.25,e.v.y=o?.9:e.v.y*.3,e.w.x=e.w.y=0,r.push({t:`rede`,x:c,y:l,passou:!1,forca:a})}}}if(e.p.y<=i&&e.v.y<0){let t=o>e.p.y?Math.min(1,Math.max(0,(o-i)/(o-e.p.y))):1;r.push({t:`chao`,x:a+(e.p.x-a)*t,z:s+(e.p.z-s)*t,forca:Math.hypot(e.v.x,e.v.y,e.v.z)}),e.p.y=i,e.v.y*=-.16,e.v.y<.35&&(e.v.y=0),e.v.x*=.32,e.v.z*=.32,e.w.x=e.w.y=0}}function wv(e,t,n,r){let i={x:e[0],y:e[1],z:e[2]},a={x:0,y:0,z:0},o={x:(t[0]-e[0])/n,y:r.gravidade*n/2-e[1]/n,z:(t[1]-e[2])/n};for(let e=0;e<14;e++){let e={p:{...i},v:{...o},w:a},s=0;for(;e.p.y>pv.raioBola&&s<6;)Sv(e,1/120,r),s+=1/120;o.x+=(t[0]-e.p.x)/s,o.z+=(t[1]-e.p.z)/s,o.y+=(n-s)*r.gravidade*.5}return{p:i,v:o,w:a}}function Tv(e,t,n){let r=pv.raioBola*.7;return Math.abs(e)<=n.largura/2+r&&Math.abs(t)<=pv.meio+r}function Ev(e,t,n=1/60,r=5){let i={p:{...e.p},v:{...e.v},w:{...e.w}},a=[{t:0,x:i.p.x,y:i.p.y,z:i.p.z,vy:i.v.y}],o=[],s=!1;for(let c=n;c<r;c+=n){o.length=0,Cv(i,n,t,o);let r={t:c,x:i.p.x,y:i.p.y,z:i.p.z,vy:i.v.y};a.push(r);for(let t of o){if(t.t===`rede`&&(s=!0),t.t===`porBaixo`)return{am:a,queda:{...r,x:t.x,y:t.y,z:e.p.z>0?.05:-.05},rede:!0};if(t.t===`chao`)return{am:a,queda:{...r,x:t.x,z:t.z},rede:s}}}return{am:a,queda:a[a.length-1],rede:s}}var ey=.22;function ty(e,t,n){let r=t.y>1.95&&t.pegada!==`gancho`,i=e.tipo===`ataque`,a=Y(e.potencia,0,1),o=Y(.65*Y((t.corre-1)/2.6,0,1)+(r?Y((t.d-.5)/.7,0,1)*.75:Y((t.d-1)/.5,0,1)*.5),0,1)*n.pesoPosicao,s=(Y((t.chega-9.5)/11,0,1.3)+Y((.75-t.tempo)/.35,0,1)*.35)*n.pressao*Math.max(0,1-n.premioLeitura*(t.lido??0)),c=1-.3*Math.min(1,n.premioLeitura*(t.lido??0)),l=s*(t.pegada===`leque`?.35:e.tipo===`bloqueio`?.68:e.tipo===`lob`?.85:i?.75+.75*a:1.25),u=s*Y((t.d-.85)/.55,0,1),d=e.tipo===`curta`?[[`longe`,Y((t.longe-3.5)/2.4,0,1)],[`baixa`,Y((1.05-t.y)/.5,0,1)*.85],[`alta`,Y((t.y-2.1)/.5,0,1)*.6],[`forte`,s*.4],[`torto`,o*.5]]:[],f=Y(i?(r?0:Y((1.15-t.y)/.7,0,1)*(.25+.75*a))+Y((t.longe-5.5)/3,0,1)*a*.4:d.reduce((e,t)=>e+t[1],0),0,1)*n.pesoEscolha;return{forca:(1-.24*o)*(1+.45*n.premioLeitura*(t.lido??0)),sEl:c*(.005+.036*u+.022*o+.024*l+.026*f+(t.pegada===`gancho`?.014:0)),sAz:c*(.006+.03*u+.03*o+.02*l+.012*f),solta:e.tipo===`curta`?Y(f*1.15,0,1):e.tipo===`bloqueio`?Y((s-.55)*.8+.3*o,0,1):0,aperto:l,torto:o,impropria:f,...f>.22&&d.length?{motivo:d.reduce((e,t)=>t[1]>e[1]?t:e)[0]}:{}}}var ny=1/60,ry={p:{x:0,y:0,z:0},v:{x:0,y:0,z:0},w:{x:0,y:0,z:0}};function iy(e,t,n,r){ry.p.x=e.x,ry.p.y=e.y,ry.p.z=e.z,ry.v.x=t.x,ry.v.y=t.y,ry.v.z=t.z,ry.w=n;let i=-9;for(let e=0;e<360;e++){let e=ry.p.z,t=ry.p.y,n=ry.p.x;if(Sv(ry,ny,r),e*ry.p.z<=0&&e!==0){let n=e/(e-ry.p.z||1);i=t+(ry.p.y-t)*n}if(ry.p.y<=pv.raioBola){let r=(t-pv.raioBola)/(t-ry.p.y||1);return{x:n+(ry.p.x-n)*r,z:e+(ry.p.z-e)*r,yRede:i}}}return{x:ry.p.x,z:ry.p.z,yRede:i}}var ay=(e,t,n,r)=>{let i=r*Math.cos(n);return{x:i*Math.sin(t),y:r*Math.sin(n),z:e*i*Math.cos(t)}};function oy(e,t,n,r,i,a,o){let s=-.95,c=.62,l=iy(e,ay(t,n,c,r),a,o);if(l.z*t<i*t)return{el:c,v:l};for(let u=0;u<13;u++){let u=(s+c)/2;(l=iy(e,ay(t,n,u,r),a,o)).z*t>i*t?c=u:s=u}let u=(s+c)/2;return{el:u,v:iy(e,ay(t,n,u,r),a,o)}}function sy(e,t,n,r,i=1,a=!1,o=`normal`,s=0){let c=r.largura/2,l=e.y,u=n.mira*(c-.32),d=0,f=6,p=0,m=0,h=!1,g,_=r.potencia*i,v=Y(n.altura??0,-1,1),y=n.curva*1.1,b=e=>t*e,x=t=>Math.atan2(u-e.x,Math.abs(t-e.z)),S=e=>r.alturaRede+pv.raioBola+e,C=0,w={x:0,y:0,z:0},T=t=>{for(let n=0;n<2;n++){let n=Math.abs(g.z-e.z);C+=Math.atan2(u-g.x,n),t()}};if(n.tipo===`ataque`&&o!==`gancho`){let i=Y(n.potencia,0,1.1);a?(m=gv(12.5,23.5,i)*_,d=gv(.15,.6,i),f=b(gv(5.2,7.35,i))):l>1.95?(m=Math.min(33,gv(17,36,i)*_)*r.forcaSmash*(v<0?1+.12*v:1),d=.5,f=b(gv(4.6,6.9,i)+(v<0?2.1:.4)*v)):l>.9?(m=gv(10.5,gv(20.5,24.5,Y((l-1.1)/.6,0,1)),i)*_*(1-.16*Math.abs(v)),d=r.topspin,f=b(Y(gv(4.6,6.85,i)+1.3*v,3.4,7.2))):(m=gv(10,18,i)*_,d=r.topspin*1.2,f=b(Y(gv(4.9,6.7,i)+1.1*v,3.6,7.1))),w=vv(t,d,y),C=x(f);let o,s=()=>{o=oy(e,t,C,m,f,w,r),p=o.el,g=o.v};if(s(),g.yRede<S(.08)){let n=m;for(let i=m*.94;i>7;i*=.94){let a=oy(e,t,C,i,f,w,r);if(a.v.z*t<f*t-.4||(n=i,a.v.yRede>=S(.1)))break}let a=m;if(m=gv(a,n,r.assistRede+(1-r.assistRede)*Y((.9-i)/.2,0,1)),s(),g.yRede<S(.05)){h=a-n>2.5;let i=-.4,o=1.1;for(let n=0;n<12;n++){let n=(i+o)/2;(g=iy(e,ay(t,C,n,m),w,r)).yRede<S(.1)?i=n:o=n}p=o,g=iy(e,ay(t,C,p,m),w,r)}}T(()=>{g=iy(e,ay(t,C,p,m),w,r)})}else{let i=.4;if(o===`gancho`&&n.tipo!==`curta`){let e=Y(n.potencia,0,1),t=n.tipo===`lob`;p=t?.88:gv(.52,.3,e),d=0,f=b(t?gv(6.2,7.3,e):gv(5.4,7.1,e)),i=t?1.5:.45,p+=.12*v}else a&&n.tipo===`lob`?(p=gv(1,1.13,n.potencia),d=0,f=b(gv(6,7.45,n.potencia)),i=2):n.tipo===`lob`?(p=Y(gv(.98,.86,n.potencia)+(v<0?.26:.16)*v,.6,1.2),d=.15,f=b(gv(5.6,7.35,n.potencia)),i=1.4+(v<0?.5:.4)*v):n.tipo===`curta`?(p=.12,d=-.6,f=b(gv(1.6,2.7,n.potencia)+2*s),i=.22+1.2*s+.15*Math.max(0,v)):o===`leque`?(p=.2,d=0,f=b(gv(5,6.4,n.potencia)),i=.5):(p=.05,d=-.1,f=b(gv(4,6,n.potencia)+.8*v),i=.32+.3*Math.max(0,v)+1.1*s);w=vv(t,d,y*.7),C=x(f);let c=()=>{let n=function(e,t,n,r,i,a,o){let s=1,c=40;for(let l=0;l<14;l++){let l=(s+c)/2;iy(e,ay(t,n,r,l),a,o).z*t>i*t?c=l:s=l}let l=(s+c)/2;return{s:l,v:iy(e,ay(t,n,r,l),a,o)}}(e,t,C,p,f,w,r);m=n.s,g=n.v};c();for(let e=0;e<24&&g.yRede<S(i)&&p<1.32;e++)p+=.05,c();T(c)}return{v:ay(t,C,p,m),w,el:p,az:C,s:m,folga:g.yRede-r.alturaRede-pv.raioBola,x:g.x,z:g.z,forcado:h}}function cy(e,t){return{regras:e,pontos:[0,0],games:[0,0],sets:[0,0],parciais:[],tiebreak:e.formato===`relampago`?7:0,sacador:t,abriuTB:t,vencedor:-1}}var ly=e=>+(e===0),uy=e=>e.regras.formato===`curto`?4:6,dy=e=>e.regras.formato===`oficial`?2:1,fy=(e,t)=>Math.floor((t+1)/2)%2==0?e:ly(e);function py(e,t){if(e.vencedor>=0)return{p:e,fatos:[]};let n={...e,pontos:[...e.pontos],games:[...e.games],sets:[...e.sets],parciais:e.parciais.map(e=>[...e])},r=ly(t),i=[`ponto`];if(n.pontos[t]++,n.tiebreak)return n.pontos[t]>=n.tiebreak&&n.pontos[t]-n.pontos[r]>=2?(i.push(`game`),n.tiebreak===10||n.regras.formato===`relampago`?n.parciais.push([...n.pontos]):(n.games[t]++,n.parciais.push([...n.games])),my(n,t,i,ly(n.abriuTB))):n.sacador=fy(n.abriuTB,n.pontos[0]+n.pontos[1]),{p:n,fatos:i};if(!(n.pontos[t]>=4&&(n.regras.noAd||n.pontos[t]-n.pontos[r]>=2)))return{p:n,fatos:i};i.push(`game`),n.pontos=[0,0],n.games[t]++,n.sacador=ly(n.sacador);let a=uy(n);return n.games[t]>=a&&n.games[t]-n.games[r]>=2?(n.parciais.push([...n.games]),my(n,t,i,n.sacador)):n.games[0]===a&&n.games[1]===a&&(n.tiebreak=7,n.abriuTB=n.sacador),{p:n,fatos:i}}function my(e,t,n,r){e.sets[t]++,n.push(`set`),e.sets[t]>=dy(e)?(e.vencedor=t,n.push(`partida`)):(e.games=[0,0],e.pontos=[0,0],e.sacador=r,e.tiebreak=e.sets[0]===1&&e.sets[1]===1?10:0,e.abriuTB=r)}var hy=[`0`,`15`,`30`,`40`],gy={mx:0,mz:0,ev:[]},_y=.08,vy=.72,yy=5.13,by=1.3,xy=.045,Sy=.13,Cy=.5,wy=1.15,Ty=3.9,Ey=5.1,e2=4.3,t2=.88,n2=.6,r2=.95,i2=.32,a2=()=>({diretos:0,erros:0,perfeitos:0,golpes:0,maxKmh:0,aces:0}),o2=(e,t)=>({s:e,x:0,z:e*5,vx:0,vz:0,fVel:1,fPot:1,auto:t,ajuda:1,plano:null,raquetada:null,ultimo:null,preso:0,baseX:0,baseZ:Ty,aposta:0,apostaT:0,apostaZ:0,leu:0,virada:0,cedo:0});function s2(e,t,n,r,i,a,o,s,c=.3,l=0,u=0,d=0){let f=e=>u!==0&&(e-a)*r*u>.15?Math.max(l,d):l,p=null,m=-1e9;for(let l of e){let e=t+l.t/s.ritmo;if(e<n+.02||l.z*r<c||l.y<.22||l.y>(u===-1?2.98:2.8))continue;let d=l.y>1.95,h=r*Y(l.z*r+.32,.75,11),g=d?.26:.58,_=Math.max(0,e-Math.max(n,f(h))-.1);if(l.y>1.6&&l.y<2.5){let t=r*Math.max(.75,l.z*r-.48),s=l.x-r*.24,c=Math.hypot(s-i,t-a),d=Math.max(0,c-_*o*((t-a)*r>.2?u===1?n2:t2:1)),f=-.75-Math.abs(l.y-2.05)*.5-d*3.4-(e-n)*.3;f>m&&(m=f,p={tc:e,bola:{x:l.x,y:l.y,z:l.z},x:s,z:t,falta:d,mao:`gancho`})}let v=l.x-r*g,y=l.x+r*(d?.05:g),b=Math.hypot(v-i,h-a),x=Math.hypot(y-i,h-a)+(d?9:.3),S=b<=x?v:y,C=Math.max(0,Math.min(b,x)-_*o*((h-a)*r>.2?u===1?n2:t2:1)),w=(d?.35-(u===-1&&l.y>2.55?(2.55-l.y)*.9:Math.abs(l.y-2.55)*.7):-Math.abs(l.y-1.45))-C*3.4-(e-n)*.3+(u===1&&l.z*r<3?Y(l.y-1.3,0,.6)*1.6:0);w>m&&(m=w,p={tc:e,bola:{x:l.x,y:l.y,z:l.z},x:S,z:h,falta:C,mao:d?`alto`:l.y<.75?`baixo`:b<=x?`direita`:`esquerda`})}return p}function c2(e,t,n,r,i=!1,a=n===`esquerda`){return r?e===`lob`?`Saque alto`:e===`curta`?`Saque curto`:`Saque`:i?`Peixinho`:n===`gancho`?e===`lob`?`Gancho em lob`:e===`curta`?`Gancho curto`:`Gancho`:e===`lob`?`Lob`:e===`curta`?`Curta`:e===`bloqueio`?n===`leque`?`Leque`:t<.8?`Defesa baixa`:`Bloqueio`:t>1.95?`Smash`:`Voleio ${t<.75?`baixo `:t>1.5?`alto `:``}de ${a?`esquerda`:`direita`}`}var l2=1.7,u2=1.5,d2=512,f2=class{T;e;eventos=[];rng;rede=null;treino=!1;treinoPos=null;constructor(e,t){this.T=e,this.rng=new hv(t.semente);let n=t.sacador??(this.rng.next()<.5?0:1);this.e={t:0,tick:0,semente:t.semente,fase:`preparar`,tFase:0,bola:{p:{x:0,y:1,z:8},v:{x:0,y:0,z:0},w:{x:0,y:0,z:0}},bolaViva:!1,ultimoGolpe:n,trocas:0,tocouRede:!1,lance:-1,jog:[o2(1,t.auto?.[0]??!0),o2(-1,t.auto?.[1]??!1)],placar:cy(t.regras,n),pontosJogados:0,traj:[],tTraj:0,queda:null,num:[a2(),a2()],maiorTroca:0},t.rede&&(this.rede={saida:[],fila:[],amostras:[],hist:[],cx:0,cz:0,preparo:t.rede.preparo,promessa:0,conflito:``},t.rede.placar&&(this.e.placar=structuredClone(t.rede.placar)),this.e.pontosJogados=t.rede.pontosJogados??0,t.rede.num&&(this.e.num=structuredClone(t.rede.num)),this.e.maiorTroca=t.rede.maiorTroca??0),this.prepara();for(let e of this.e.jog){let t=this.posInicial(e);e.x=t.x,e.z=t.z}}salvar(){return structuredClone({e:this.e,s:this.rng.s})}carregar(e){this.e=structuredClone(e.e),this.rng.s=e.s}get sacador(){return this.e.placar.sacador}vmax(e){return this.T.velJogador*e.fVel*(1-.2*Math.min(1,this.cansaco))}posInicial(e){let t=this.e.pontosJogados%2==0?1:-1,n=this.e.jog.indexOf(e);if(this.treinoPos){let e=n===0?this.treinoPos.eu:this.treinoPos.ele;return{x:e[0],z:e[1]}}return n===this.sacador?{x:e.s*t*Math.min(.8,this.T.largura/2-.4),z:e.s*(pv.meio+.4)}:{x:e.s*t*.25,z:e.s*e2}}prepara(){let e=this.e;e.fase=`preparar`,e.tFase=0,e.bolaViva=!1,e.lance=-1,e.trocas=0,e.tocouRede=!1,e.traj=[],e.queda=null,e.ultimoGolpe=this.sacador;for(let t of e.jog){t.plano=null,t.raquetada=null,t.preso=0,t.aposta=t.leu=0,t.virada=0;let e=this.posInicial(t);t.baseX=e.x,t.baseZ=Math.abs(e.z)}this.eventos.push({t:`novoPonto`})}treinaSaque(){this.treinoPos=null,this.e.placar.sacador=0,this.prepara()}treinaEspera(e,t){this.treinoPos={eu:e,ele:[t[0]+.5,t[2]-.32]},this.e.placar.sacador=1,this.prepara()}treinaBola(e){let t=this.e;t.fase=`jogo`,t.tFase=0,t.bola=e,t.bolaViva=!0,t.ultimoGolpe=1,t.trocas=2,t.tocouRede=!1,t.jog[1].ultimo={t:t.t,mao:`direita`,tipo:`ataque`,bola:{...e.p},acertou:!0},this.eventos.push({t:`golpe`,j:1,tipo:`ataque`,nome:`Treinador`,kmh:Math.hypot(e.v.x,e.v.y,e.v.z)*3.6,q:`bom`,err:0,esforco:0,p:{...e.p},forcado:!1,saque:!1,potencia:.4}),this.compromete(0),this.preve(),this.atualizaPlano(0)}treinaIda(e){let t=this.e;t.fase=`jogo`,t.tFase=0,t.bola=e,t.bolaViva=!0,t.ultimoGolpe=0,t.trocas=1,t.tocouRede=!1,t.jog[0].ultimo={t:t.t,mao:`direita`,tipo:`ataque`,bola:{...e.p},acertou:!0},t.jog[0].baseX=t.jog[0].x,t.jog[0].baseZ=Math.abs(t.jog[0].z),t.jog[1].baseX=t.jog[1].x,t.jog[1].baseZ=Math.abs(t.jog[1].z),this.preve()}passo(e){let t=this.e;this.eventos=[],t.t+=mv,t.tick++,t.tFase+=mv;for(let t of[0,1])for(let n of e[t].ev)this.comando(t,n);if(this.rede&&this.eventosDoOutro(),this.move(0,e[0]),this.rede?this.moveDoOutro():this.move(1,e[1]),t.fase===`preparar`){if(this.bolaNaMao(),this.rede){t.tFase>this.rede.preparo&&(t.fase=`saque`,t.tFase=0,this.rede.preparo=u2);return}if(this.treinoPos)return;let e=t.jog[this.sacador],n=this.posInicial(e);t.tFase>.55&&Math.hypot(e.x-n.x,e.z-n.z)<.25&&(t.fase=`saque`,t.tFase=0)}else if(t.fase===`saque`)this.passoSaque();else{if(t.fase===`jogo`){for(let e of[0,1])this.tentaContato(e);if(t.tick%8==0)for(let e of[0,1])e!==t.ultimoGolpe&&!t.jog[e].raquetada&&this.atualizaPlano(e)}if(this.passoBolaViva(),this.rede&&t.fase===`jogo`&&t.ultimoGolpe===1){let e=t.jog[0],n=e.raquetada?.tCont??(e.plano?e.plano.tc-.12:0);this.rede.promessa=Math.max(this.rede.promessa,Math.floor(n/mv)-1)}t.fase===`fim`&&t.tFase>2.1&&!this.treino&&this.proximo()}}proximo(){this.e.placar.vencedor>=0?(this.e.fase=`acabou`,this.e.tFase=0):this.prepara()}comando(e,t){let n=this.e,r=n.jog[e];if(t.t===`pular`||t.t===`apertar`&&n.fase===`fim`){!this.rede&&!this.treino&&n.fase===`fim`&&n.tFase>.9&&this.proximo();return}if(n.fase===`saque`&&e===this.sacador){if(n.lance<0&&(t.t===`golpe`||t.t===`apertar`)&&(n.lance=n.t,this.eventos.push({t:`lancou`,j:e}),this.rede?.saida.push({n:n.tick,t:`L`})),t.t===`golpe`&&!r.raquetada){let e=n.lance+vy,i=n.t-Y(t.atraso??0,0,.15)+_y-e,a=t.g;a.tipo===`bloqueio`?(a={tipo:`ataque`,mira:0,potencia:.12,curva:0},i=0):Math.abs(i)>Sy&&(a={...a,potencia:Math.min(a.potencia,.6)},i=Math.sign(i)*xy*1.6),r.raquetada={g:a,tCmd:n.t,tCont:Math.max(n.t+_y,e+Y(i,-.1,0)),err:i},this.avisaGolpe(r)}return}if(n.fase===`jogo`&&n.ultimoGolpe===e){t.t===`antecipa`?this.antecipa(e,t.d):t.t===`golpe`&&t.anda&&n.t-(t.desde??0)>(r.ultimo?.t??0)&&this.antecipa(e,t.anda);return}if(t.t!==`golpe`||n.fase!==`jogo`||r.raquetada||(this.atualizaPlano(e),!r.plano))return;let i=n.t-Y(t.atraso??0,0,.15)+_y-r.plano.tc;i<-.85||(r.raquetada={g:t.g,tCmd:n.t,tCont:i>=0?n.t+_y:Math.max(n.t+_y,r.plano.tc-.11),err:Math.max(i,-this.T.janelaTiming)},this.rede&&(r.raquetada.tCont=Math.max(r.raquetada.tCont,this.rede.promessa*mv)),this.avisaGolpe(r))}antecipa(e,t){let n=this.e,r=n.jog[e];n.bolaViva&&r.aposta!==t&&(r.aposta&&(r.leu=r.aposta,r.virada=n.t+this.T.custoAntecipa*.6),r.aposta=t,r.apostaT=n.t,r.apostaZ=r.z,this.eventos.push({t:`antecipou`,j:e,d:t}),e===0&&this.rede?.saida.push({n:n.tick,t:`A`,d:t}))}compromete(e){let t=this.e,n=t.jog[e];n.leu=n.aposta,n.aposta=0,n.leu?(n.cedo=Y((t.t-n.apostaT-.1)/.35,0,1),n.virada=t.t+this.T.custoAntecipa*Y(.6+Math.abs(n.z-n.apostaZ)*.4,.6,1)):n.virada=0}atualizaPlano(e){let t=this.e,n=t.jog[e],r=s2(t.traj,t.tTraj,t.t,n.s,n.x,n.z,this.vmax(n),this.T,this.rede?1:.3,n.preso,n.leu,n.virada);if(!r){n.plano&&n.plano.tc<t.t-.3&&(n.plano=null);return}let i=n.plano;if(i&&i.tc>t.t-.02&&r.falta>i.falta-.12){let e=Math.max(0,Math.hypot(i.x-n.x,i.z-n.z)-Math.max(0,i.tc-(n.leu&&(i.z-n.z)*n.s*n.leu>.15?Math.max(t.t,n.virada):t.t))*this.vmax(n));if(e<.35||e<r.falta+.15){i.falta=e;return}}i&&i.tc<=t.t+.03||(n.plano=r)}move(e,t){let n=this.e,r=n.jog[e],i=this.vmax(r),a=0,o=0,s=Math.hypot(t.mx,t.mz),c=n.fase===`preparar`||n.fase===`saque`,l=c||n.fase===`fim`?1:r.auto?this.T.assistMov:0;l&&n.fase===`jogo`&&r.auto&&r.ajuda===0&&(l=n.ultimoGolpe!==e&&r.plano&&Math.hypot(r.plano.x-r.x,r.plano.z-r.z)<1?this.T.passoFino:0);let u=n.fase===`jogo`&&n.ultimoGolpe!==e,d=n.fase===`jogo`&&!u;if(d&&r.auto&&!r.aposta&&Math.abs(t.mz)>.5&&!(this.rede&&e===1)){let n=r.z*r.s,i=t.mz*r.s<0?1:-1;(i===1?n<3:n>5.6)&&this.antecipa(e,i)}if(d&&r.aposta&&r.auto&&(l=1),s>.12&&!(c&&e===this.sacador&&n.lance>=0)&&n.fase!==`fim`){let n=Math.min(1,s)/s;a=t.mx*n*i,o=t.mz*n*i,c&&e===this.sacador&&!this.treinoPos&&(o=0)}else if(l>0&&!(c&&s<=.12&&n.fase===`saque`&&e===this.sacador&&!r.auto)){let e=r.baseX,t=r.s*r.baseZ,s=i*l;d&&r.aposta?t=r.s*this.posto(r.aposta):u&&r.auto&&n.t-n.tTraj<this.T.reacaoAuto?(e=r.x,t=r.leu?r.s*this.posto(r.leu):r.z):u&&r.plano?(e=r.plano.x,t=r.plano.z):n.fase===`fim`?(e=r.x,t=r.z):n.fase===`preparar`&&(s=i*.8),d&&r.aposta?s=i:(d||u&&!r.plano&&n.t-n.tTraj>=this.T.reacaoAuto)&&(s=i*(r.ultimo?.saque?1:.82)*l);let c=e-r.x,f=t-r.z,p=Math.hypot(c,f);if(p>.03){let e=Math.min(s,Math.sqrt(1.5*this.T.aceleracao*p),p/mv);a=c/p*e,o=f/p*e}}o*r.s>0&&n.fase===`jogo`&&(o*=u&&r.leu===1?n2:t2),n.t<r.preso&&(a*=.08,o*=.08);let f=n.t<r.virada&&r.leu!==0&&o*r.s*r.leu>0;f&&(o*=.1,a*=.6);let p=a-r.vx,m=o-r.vz,h=Math.hypot(p,m),g=this.T.aceleracao*mv*(n.t<r.preso&&r.ultimo?.cai?.35:f?.5:1),_=h>g?g/h:1;r.vx+=p*_,r.vz+=m*_,r.x+=r.vx*mv,r.z+=r.vz*mv;let v=this.T.largura/2+2.2;r.x=Y(r.x,-v,v);let y=c?e===this.sacador&&!this.treinoPos?pv.meio+.12:this.treinoPos?.7:pv.zonaProibida+.2:.7,b=Y(r.z*r.s,y,11.5);c&&b!==r.z*r.s?r.z+=Y(r.s*b-r.z,-i*mv,i*mv):r.z=r.s*b}servePraCurta(e){let t=this.e,n=t.jog[e],r=n.plano;return t.fase!==`jogo`||t.ultimoGolpe===e||!r||r.mao===`gancho`?!1:ty({tipo:`curta`,potencia:.35},{y:r.bola.y,d:.6+r.falta,corre:r.falta>.05?3:.6,chega:Math.hypot(t.bola.v.x,t.bola.v.y,t.bola.v.z)*.85,tempo:r.tc-t.tTraj,longe:r.bola.z*n.s,pegada:`normal`},this.T).impropria<ey}posto(e){return e===1?this.T.postoRede:this.T.postoFundo}leuCerto(e,t){let n=t.z*e.s;return e.leu===1?n<3.3&&t.y>1.2:e.leu===-1&&n>4.2&&t.y>1.4}bolaNaMao(){let e=this.e,t=e.jog[this.sacador];e.bola.p={x:t.x-t.s*.18,y:1.1800000000000002,z:t.z-t.s*.34},e.bola.v={x:0,y:0,z:0},e.bola.w={x:0,y:0,z:0}}passoSaque(){let e=this.e,t=this.sacador,n=e.jog[t];if(e.lance<0){this.bolaNaMao();return}let r=e.t-e.lance;if(e.bola.p=this.bolaNoAr(n,r),this.rede&&t===1){let t=this.golpeDoOutro();if(t){e.fase=`jogo`,e.tFase=0,e.bolaViva=!0,this.aplica(t);return}}else if(n.raquetada&&(n.raquetada.pronto?e.tick>=n.raquetada.pronto.n:e.t>=n.raquetada.tCont)){e.fase=`jogo`,e.tFase=0,e.bolaViva=!0,this.bate(t,!0);return}r>1.06&&!n.raquetada&&(e.lance=-1,n.raquetada=null,this.eventos.push({t:`segurou`,j:t}))}tentaContato(e){let t=this.e,n=t.jog[e],r=n.raquetada;if(this.rede&&e===1){let e=t.ultimoGolpe===0?this.golpeDoOutro():null;e&&this.aplica(e);return}if(!r||(r.pronto?t.tick<r.pronto.n:t.t<r.tCont)||t.ultimoGolpe===e)return;let i=t.bola.p;(r.pronto?t.tick>=r.pronto.n:this.pega(n,i))?this.bate(e,!1):t.t>r.tCont+.1&&(n.ultimo={t:t.t,mao:n.plano?.mao??`direita`,tipo:r.g.tipo,bola:{...i},acertou:!1},n.raquetada=null,this.eventos.push({t:`furou`,j:e}),this.rede?.saida.push({n:t.tick,t:`F`}))}bate(e,t){let n=this.e,r=n.jog[e],i=r.raquetada.pronto;if(i){n.bola=structuredClone(i.b),this.bateu(e,i.m,t);return}let a=this.resolve(e,t,n.bola);this.rede&&this.rede.saida.push({n:n.tick,t:`G`,x:r.x,z:r.z,b:structuredClone(n.bola),m:a}),this.bateu(e,a,t)}adianta(e){let t=this.e,n=t.jog[e],r=n.raquetada,i=t.fase===`saque`,a=structuredClone(t.bola),o=[],s=t.t,c=structuredClone(n),l=t.tick;t.jog[e]=c;try{for(let n=0;n<90;n++){if(n&&(t.t+=mv,l++),this.move(e,{mx:0,mz:0,ev:[]}),i&&(a.p=this.bolaNoAr(c,t.t-t.lance)),t.t>=r.tCont){if(!i&&!this.pega(c,a.p))return;let t=this.resolve(e,i,a);r.pronto={n:l,t:`G`,x:c.x,z:c.z,b:a,m:t},this.rede.saida.push(structuredClone(r.pronto));return}if(!i&&(Cv(a,mv*this.T.ritmo,this.T,o),o.some(e=>e.t!==`rede`)))return}}finally{t.jog[e]=n,t.t=s}}get cansaco(){return this.T.cansaco*Y((this.e.trocas-8)/22,0,1.5)}pega(e,t){return t.z*e.s>(this.rede?.9:.03)&&t.y>.08&&t.y<2.98&&Math.hypot(t.x-e.x,t.z-e.z)<=this.T.alcance+Cy+(t.y<wy?this.T.mergulho:0)}bolaNoAr(e,t){return{x:e.x+e.s*.2,y:by+yy*t-4.905*t*t,z:e.z-e.s*.38}}resolve(e,t,n){let r=this.e,i=r.jog[e],a=i.raquetada,o=-i.s,s=!i.auto||i.ajuda===1?this.T:i.ajuda===2?{...this.T,assistRede:Math.max(this.T.assistRede,.75),pesoEscolha:this.T.pesoEscolha*.5}:{...this.T,assistRede:this.T.assistRede*.5},c={...n.p},l=a.err*(!i.auto||i.ajuda===0?1:1-(i.ajuda===2?Math.max(s.assistTiming,s.ajudaAssistido):s.assistTiming)),u=Math.abs(l),d=Math.sign(l),f=Math.hypot(c.x-i.x,c.z-i.z),p=t?0:Y((f-.9)/Math.max(.2,s.alcance+Cy-.9),0,1),m=p*p,h=Y((.7-c.y)/.5,0,1),g=Math.hypot(n.v.x,n.v.y,n.v.z),_=!t&&c.y>1.5&&(c.z-i.z)*i.s>.2,v=!t&&!_&&c.y<wy&&f>s.alcance+Cy-.14,y={...a.g,tipo:v&&a.g.tipo===`ataque`?`bloqueio`:a.g.tipo,potencia:Y(a.g.potencia*(1-.5*m),0,1)};if(i.auto&&y.tipo===`lob`&&!t&&!_&&(y.altura??0)<=0){let t=r.jog[+(e===0)];t.z*t.s<3.2&&(y.altura=-1)}i.auto&&i.ajuda===2&&(y.mira=Y(y.mira,-.92,.92));let b=!t&&!_&&y.tipo===`bloqueio`&&c.y<1.4&&i.z*i.s>4.5&&g>8,x=!t&&i.cedo>.25&&this.leuCerto(i,c),S=_?`gancho`:b?`leque`:`normal`,C=ty(y,t?{y:1.5,d:.5,corre:0,chega:0,tempo:2,longe:0,pegada:S}:{y:c.y,d:f,corre:Math.hypot(i.vx,i.vz),chega:g,tempo:r.t-r.tTraj,longe:c.z*i.s,pegada:S,lido:x?i.cedo*(i.leu===-1?l2:1):0},s),w=Y((u-xy)/Math.max(.01,s.janelaTiming-xy)*(1+.6*C.aperto),0,1.25),T=sy(c,o,y,s,i.fPot*(1-.18*m)*C.forca,t,S,C.solta),E=y.tipo===`ataque`?1:y.tipo===`lob`?.9:y.tipo===`curta`?.8:.45,D=y.tipo===`ataque`?(.035+.075*y.potencia)*(c.y>1.95&&!_?1.3:1):.06,O=Math.sign((c.x-i.x)*i.s)||1,k=(d*w**1.2*D+this.rng.gauss()*(C.sEl+.034*this.cansaco+.026*m+.01*h))*s.erroGolpe*E,A=(d*i.s*O*.085*w+this.rng.gauss()*(C.sAz+.03*this.cansaco+.033*m))*s.erroGolpe,j=u<=xy;n.v=function(e,t,n,r,i){return ay(t,e.az+r,Y(e.el+n,-1.2,1.4),e.s*i)}(T,o,k,A,(d<0?1-.18*w:1)*(j&&y.tipo===`ataque`?1.03:1)),n.w=T.w;let ee=c.y>1.95,M=_?`gancho`:b?`leque`:ee?`alto`:c.y<.75?`baixo`:O>0?`direita`:`esquerda`,N=j?`perfeito`:u<=.1?`bom`:d<0?`cedo`:`tarde`,te=c2(y.tipo,c.y,M,t,v,O<0);y.tipo===`ataque`&&!t&&!_&&!v&&Math.abs(T.x)>s.largura*.2&&(te+=Math.sign(T.x)===Math.sign(c.x)||Math.abs(c.x)<.3?` na paralela`:` cruzado`);let ne={tipo:y.tipo,nome:te,mao:M,q:N,err:a.err,esforco:p,potencia:y.potencia,forcado:T.forcado,bx:Y(T.x*.22,-.7,.7),bz:this.baseDepois(T,y.tipo,c,t),cai:v,torto:Math.max(C.torto,p),impropria:C.impropria,...C.motivo?{motivo:C.motivo}:{},...x?{lido:x}:{}};if(this.rede){let e=e=>{e.x=Math.round(e.x*1e5)/1e5,e.y=Math.round(e.y*1e5)/1e5,e.z=Math.round(e.z*1e5)/1e5};n.w={...n.w},e(n.p),e(n.v),e(n.w)}return ne}baseDepois(e,t,n,r){let i=Math.abs(e.z);return r?4.1:t===`curta`?3.3:t===`lob`?i>6.6?4.1:Ey:n.y<.75&&i<5.6?4.4:Ty}bateu(e,t,n){let r=this.e,i=r.jog[e],a=r.bola,o={...a.p};if(i.raquetada=null,i.plano=null,i.leu=i.aposta=0,i.virada=0,i.ultimo={t:r.t,mao:t.mao,tipo:t.tipo,bola:o,acertou:!0,cai:t.cai,saque:n},t.cai){let e=o.x-i.x,t=o.z-i.z,n=Math.hypot(e,t)||1;i.vx=e/n*2.6,i.vz=t/n*2.6}n||(i.preso=t.cai?r.t+r2:t.mao===`gancho`?r.t+i2:0),r.ultimoGolpe=e,r.trocas++,r.tocouRede=!1;let s=r.num[e],c=Math.sqrt(a.v.x*a.v.x+a.v.y*a.v.y+a.v.z*a.v.z)*3.6;s.golpes++,t.q===`perfeito`&&s.perfeitos++,s.maxKmh=Math.max(s.maxKmh,c),this.eventos.push({t:`golpe`,j:e,tipo:t.tipo,nome:t.nome,kmh:c,q:t.q,err:t.err,esforco:t.esforco,p:o,forcado:t.forcado,saque:n,potencia:t.potencia,torto:t.torto,impropria:t.impropria,motivo:t.motivo,lido:t.lido}),this.preve(),i.baseX=t.bx,i.baseZ=t.bz;let l=r.jog[+(e===0)];l.plano=null,l.raquetada=null,this.compromete(+(e===0)),this.atualizaPlano(+(e===0))}avisaGolpe(e){let t=e.raquetada;this.rede&&(t.g={...t.g,mira:Y(t.g.mira,-1.5,1.5),curva:Y(t.g.curva,-1.5,1.5)},t.g.altura!==void 0&&(t.g.altura=Y(t.g.altura,-1,1)),this.rede.saida.push({n:this.e.tick,t:`S`,g:t.g,c:Math.max(0,Math.round((t.tCont-this.e.t)/mv)),err:t.err}),this.adianta(this.e.jog.indexOf(e)))}get golpeAvisado(){let e=this.rede?.fila.find(e=>e.t===`G`);return e?e.n:-1}eventosDoOutro(){let e=this.e,t=this.rede.fila,n=e.jog[1];for(;t.length&&t[0].n<=e.tick&&t[0].t!==`G`;){let r=t.shift();r.t===`L`?e.fase===`saque`&&this.sacador===1&&e.lance<0?(e.lance=e.t,this.eventos.push({t:`lancou`,j:1})):this.rede.conflito=`saque fora de hora`:r.t===`S`?!n.raquetada&&(e.fase===`saque`?this.sacador===1:e.fase===`jogo`&&e.ultimoGolpe===0)&&(n.raquetada={g:r.g,tCmd:e.t,tCont:(r.n+r.c)*mv,err:r.err}):r.t===`A`?e.fase===`jogo`&&e.ultimoGolpe===1&&n.aposta!==r.d&&(n.aposta=r.d,n.apostaT=e.t,n.apostaZ=n.z,this.eventos.push({t:`antecipou`,j:1,d:r.d})):r.t===`F`&&(n.ultimo={t:e.t,mao:n.plano?.mao??`direita`,tipo:n.raquetada?.g.tipo??`ataque`,bola:{...e.bola.p},acertou:!1},n.raquetada=null,this.eventos.push({t:`furou`,j:1}))}t.length&&t[0].t===`G`&&(t[0].n<e.tick||e.fase===`fim`||e.fase===`preparar`)&&(this.rede.conflito=`golpe fora de hora`)}golpeDoOutro(){let e=this.rede.fila,t=e[0];return!t||t.t!==`G`||t.n!==this.e.tick?null:(e.shift(),t)}aplica(e){let t=this.e,n=t.bola,r=t.trocas===0,i=Math.hypot(e.b.p.x-n.p.x,e.b.p.y-n.p.y,e.b.p.z-n.p.z),a=Math.hypot(e.b.v.x,e.b.v.y,e.b.v.z),o=Math.hypot(e.x-e.b.p.x,e.z-e.b.p.z);i>(r?1.2:.35)||a>45||e.b.v.z<=0||e.b.p.z>=0||o>this.T.alcance+Cy+this.T.mergulho+.3?this.rede.conflito=`golpe impossível`:(t.bola={p:{...e.b.p},v:{...e.b.v},w:{...e.b.w}},this.bateu(1,e.m,r))}moveDoOutro(){let e=this.e,t=this.rede,n=e.jog[1],r=t.amostras,i=e.tick;for(;r.length>2&&r[1].n<=i;)r.shift();let a=r[0],o=r[1];if(a&&o&&a.n<=i&&o.n>=i){let e=(i-a.n)/Math.max(1,o.n-a.n),r=n.x+(a.x+(o.x-a.x)*e-n.x)*.22,s=n.z+(a.z+(o.z-a.z)*e-n.z)*.22;n.vx+=((r-n.x)/mv-n.vx)*.2,n.vz+=((s-n.z)/mv-n.vz)*.2,n.x=r,n.z=s,t.cx=t.cz=0}else this.move(1,gy),n.x+=t.cx*.05,n.z+=t.cz*.05,t.cx*=.95,t.cz*=.95;t.hist[i%d2]={x:n.x,z:n.z}}posicaoDoOutro(e,t,n){let r=this.rede,i=r.amostras;if(i.length&&e<=i[i.length-1].n)return;i.push({n:e,x:t,z:n}),i.length>64&&i.shift();let a=this.e;if(e>a.tick||a.tick-e>=d2)return;let o=r.hist[e%d2];if(!o)return;let s=t-o.x,c=n-o.z;r.cx=Y(s,-3,3),r.cz=Y(c,-3,3);for(let t=e;t<=a.tick;t++){let e=r.hist[t%d2];e&&(e.x+=s,e.z+=c)}}preve(){let e=this.e,t=Ev(e.bola,this.T);e.traj=t.am,e.tTraj=e.t,e.queda={x:t.queda.x,z:t.queda.z,t:e.t+t.queda.t/this.T.ritmo,dentro:Tv(t.queda.x,t.queda.z,this.T),rede:t.rede}}passoBolaViva(){let e=this.e,t=[];Cv(e.bola,mv*this.T.ritmo,this.T,t);for(let n of t)if(n.t===`rede`){if(this.eventos.push(n),e.bolaViva){e.tocouRede=!n.passou,this.preve();let t=+(e.ultimoGolpe===0);e.jog[t].raquetada||(e.jog[t].plano=null,this.atualizaPlano(t))}}else if(n.t===`porBaixo`)this.eventos.push(n),e.bolaViva&&(e.tocouRede=!0,this.fimPonto(!1));else{if(!e.bolaViva&&n.forca<1)continue;let t=e.ultimoGolpe,r=Tv(n.x,n.z,this.T)&&n.z*e.jog[t].s<0;this.eventos.push({...n,dentro:r,vale:e.bolaViva}),e.bolaViva&&this.fimPonto(r)}}fimPonto(e){let t=this.e,n=t.ultimoGolpe,r=e?n:+(n===0),i=e?t.trocas===1?`ace`:`direto`:t.trocas===1?`saque`:t.tocouRede?`rede`:`fora`;e?(t.num[n].diretos++,t.trocas===1&&t.num[n].aces++):t.num[n].erros++,t.maiorTroca=Math.max(t.maiorTroca,t.trocas);let a=this.treino?{p:t.placar,fatos:[]}:py(t.placar,r);t.placar=a.p,t.pontosJogados++,t.bolaViva=!1,t.fase=`fim`,t.tFase=0;for(let e of t.jog)e.raquetada=null,e.plano=null;this.eventos.push({t:`ponto`,j:r,motivo:i,fatos:a.fatos,trocas:t.trocas,leu:[t.jog[0].leu,t.jog[1].leu]})}},p2=[{id:`duda`,nome:`Duda`,estilo:`Equilibrada`,frase:`Faz de tudo um pouco e erra pouco.`,defesa:.68,precisao:.65,reacao:.68,potencia:.6,tatica:.7,posicao:.68,consistencia:.62,gosto:{ataque:0,lob:0,curta:0,bloqueio:0}},{id:`bento`,nome:`Bento`,estilo:`Agressivo`,frase:`Ataca tudo. Aguente a pressão que ele erra.`,defesa:.6,precisao:.7,reacao:.8,potencia:1,tatica:.75,posicao:.65,consistencia:.55,gosto:{ataque:.2,lob:-.4,curta:-.25,bloqueio:-.3}},{id:`nina`,nome:`Nina`,estilo:`Defensiva`,frase:`Devolve tudo e espera o seu erro.`,defesa:1,precisao:.65,reacao:.8,potencia:.42,tatica:.62,posicao:.85,consistencia:.95,gosto:{ataque:-.3,lob:.2,curta:-.2,bloqueio:.4}},{id:`teo`,nome:`Téo`,estilo:`Rei do lob`,frase:`Joga você para o fundo com bolas altas.`,defesa:.85,precisao:.8,reacao:.72,potencia:.5,tatica:.78,posicao:.65,consistencia:.85,gosto:{ataque:-.1,lob:.45,curta:.15,bloqueio:-.2}},{id:`lia`,nome:`Lia`,estilo:`Técnica`,frase:`Curtas, ângulos e efeito. Lê o jogo como ninguém.`,defesa:.45,precisao:.72,reacao:.42,potencia:.4,tatica:.78,posicao:.6,consistencia:.5,gosto:{ataque:-.05,lob:.05,curta:.4,bloqueio:-.1}}],m2=[`Iniciante`,`Intermediário`,`Avançado`,`Profissional`];function h2(e,t,n){let r=[0,.36,.76,1][t]??1,i=e=>gv(.02+.3*e,.6+.4*e,r);return{sigmaT:gv(.105,.028,i(e.precisao))*n.iaErro,lapso:gv(.13,.0155,i(e.consistencia))*n.iaErro,reacao:gv(.34,.12,i(e.reacao))*n.iaReacao,vel:gv(.74,1,i(e.defesa))*n.iaVelocidade,pot:gv(.84,1,i(e.potencia))*n.iaPotencia,leitura:gv(1.1,.12,i(e.posicao)),miraRuido:gv(.25,.04,i(e.precisao))*n.iaErro,temp:gv(.9,.1,i(e.tatica)),base:gv(.9,0,i(e.posicao)),jogo:r*gv(.6,1,e.tatica),percebe:Y(gv(.06,.8,r**.8)*gv(.8,1.15,e.tatica)*n.iaLeitura,0,.95),aposta:Y(gv(.08,.15,r)*n.iaAntecipa,0,.9)}}var g2=[];for(let e of[-.88,0,.88])for(let t of[.35,.65,.95])g2.push({tipo:`ataque`,mira:e,potencia:t,curva:0});for(let e of[-.7,.7])g2.push({tipo:`lob`,mira:e,potencia:.75,curva:0}),g2.push({tipo:`curta`,mira:e,potencia:.35,curva:0});for(let e of[-.5,.5])g2.push({tipo:`lob`,mira:e,potencia:.9,curva:0,altura:-1});for(let e of[-.6,.6])g2.push({tipo:`bloqueio`,mira:e,potencia:.7,curva:0});for(let e of[-.92,.92])g2.push({tipo:`ataque`,mira:e,potencia:.6,curva:0,altura:-.9});var _2={ataque:.3,lob:-.15,curta:-.3,bloqueio:0},v2=e=>1/(1+Math.exp(1.7*e)),y2=class{perfil;nivel;lado;rng;cap;vistoEm=-1;tTraj=-1;desvio=0;errX=0;errZ=0;deixa=!1;notas=[];golpe=null;tSaque=-1;lancou=!1;desvBase=0;vista=[];olho=0;nota=!1;releu=!1;leitor=null;habito={curta:0,lob:0,sobe:0};tAposta=-1;aposta=0;pensou=-1;constructor(e,t,n,r,i){this.perfil=e,this.nivel=t,this.lado=n,this.rng=new hv(r^0x9e3779b9),this.cap=h2(e,t,i)}preparar(e){let t=e.e.jog[this.lado];t.fVel=this.cap.vel,t.fPot=this.cap.pot,t.auto=!1}pensar(e){let t=e.e,n=t.jog[this.lado],r=e.T,i={mx:0,mz:0,ev:[]};if(this.cap=h2(this.perfil,this.nivel,r),n.fVel=this.cap.vel,n.fPot=this.cap.pot,t.fase===`saque`&&e.sacador===this.lado)return this.saque(e,i),i;this.tSaque=-1,this.lancou=!1;{let e=t.jog[+(this.lado===0)];this.vista[this.olho=(this.olho+1)%128]={x:e.x,z:e.z*e.s,vz:e.vz*e.s}}if(t.fase!==`jogo`)return this.aposta=0,this.pensou=-1,i;if(t.ultimoGolpe===this.lado){if(this.tTraj=-1,this.pensou!==t.trocas){this.pensou=t.trocas,this.aposta=0;let n=t.jog[+(this.lado===0)];t.trocas>1&&(this.habito.sobe=gv(this.habito.sobe,+(n.z*n.s<2.8),.14)),this.planejaAposta(e)}return this.tAposta>0&&t.t>=this.tAposta&&(this.tAposta=-1,i.ev.push({t:`antecipa`,d:this.aposta})),this.aposta&&this.tAposta<0?this.vai(i,e,n.x,n.s*(this.aposta===1?r.postoRede:r.postoFundo),1):this.vai(i,e,n.baseX+this.desvBase,n.s*(n.baseZ+this.desvBase*.8),n.ultimo?.saque?1:.82),i}if(this.tTraj!==t.tTraj){let e=this.tTraj<0;this.tTraj=t.tTraj,this.vistoEm=e?t.t:t.t-this.cap.reacao*.5;let n=this.rng,i=t.queda.t-t.t;if(e){let e=this.habito,n=t.jog[+(this.lado===0)].ultimo;n&&!n.saque&&(e.curta=gv(e.curta,+(n.tipo===`curta`),.14),e.lob=gv(e.lob,+(n.tipo===`lob`),.14))}this.errX=n.gauss()*this.cap.leitura,this.errZ=n.gauss()*this.cap.leitura;let a=Y(1.25-i,0,.8),o=1+Y((t.trocas-8)/22,0,1.4);this.desvio=n.gauss()*this.cap.sigmaT*(1+a)*o,n.next()<this.cap.lapso*(1+a)*o&&(this.desvio+=(n.next()<.5?-1:1)*n.faixa(.07,.17));let s=gv(.75,.1,1-this.cap.temp),c=Math.abs(t.queda.x)+n.gauss()*s*.5-r.largura/2,l=Math.abs(t.queda.z)+n.gauss()*s-pv.meio;this.deixa=!t.queda.rede&&Math.max(c,l)>.12,this.notas=[],this.golpe=null,this.leitor=null,this.releu=!1,this.nota=n.next()<this.cap.percebe+this.cap.jogo*Math.max(0,this.habito.sobe-.35)*.3,this.desvBase=n.gauss()*this.cap.base*.5}let a=t.t-this.vistoEm;if(a<this.cap.reacao||this.deixa)return i;let o=n.plano;if(!o)return i;let s=Y(1-(a-this.cap.reacao)/.5,0,1);if(this.vai(i,e,o.x+this.errX*s,o.z+this.errZ*s,1),this.golpe||(this.avalia(e,1),(this.notas.length>=g2.length||o.tc-t.t<.14)&&this.escolhe(e)),this.golpe&&!this.releu&&!n.raquetada&&this.nota&&t.t>=o.tc-.08+this.desvio-.09){this.releu=!0;let e=t.jog[+(this.lado===0)],n=this.vista[(this.olho+128-Math.min(120,Math.round(this.cap.reacao/mv)))%128],r=this.rng;if(n){let t=Y(n.z+n.vz*.45+r.gauss()*this.cap.leitura*.35,1.6,7.2),i=t<3?1:t>5.5?-1:0;i&&(this.leitor={x:n.x,z:t*e.s,d:i},this.notas=[])}}return this.leitor&&this.notas.length<g2.length&&(this.avalia(e,2),this.notas.length>=g2.length&&this.escolhe(e)),this.golpe&&!n.raquetada&&t.t>=o.tc-.08+this.desvio&&i.ev.push({t:`golpe`,g:this.golpe}),i}planejaAposta(e){let t=e.e,n=this.rng,r=t.queda,i=t.jog[+(this.lado===0)],a=Math.abs(r.z),o=Math.max(...t.traj.map(e=>e.y)),s=this.perfil.gosto,c=Math.max(0,this.habito.curta-.3)-Math.max(0,this.habito.lob-.35);if(this.tAposta=-1,t.trocas<2||n.next()>this.cap.aposta*(1+Math.abs(s.ataque)+Math.max(0,s.lob))+Math.abs(c)*this.cap.jogo*this.cap.aposta*4)return;let l=Math.hypot(r.x-i.x,r.z-i.z),u=.15+c*3*this.cap.jogo+s.ataque*1.2-Math.max(0,s.lob)*.5+(o<2.6?.35:-.35)+Y((l-2)*.25,-.2,.5)+(a<4&&o>2.4?-.5:0);this.aposta=u+n.gauss()*gv(.9,.3,this.cap.jogo)>0?1:-1,this.tAposta=t.t+Math.max(.12,(r.t-t.t)*n.faixa(.15,.6))}vai(e,t,n,r,i){let a=t.e.jog[this.lado],o=n-a.x,s=r-a.z,c=Math.hypot(o,s);if(c<.05)return;let l=Math.min(i,Math.sqrt(1.5*t.T.aceleracao*c)/t.vmax(a),c/mv/t.vmax(a));e.mx=o/c*l,e.mz=s/c*l}avalia(e,t){let n=e.e,r=e.T,i=n.jog[this.lado],a=n.jog[+(this.lado===0)],o=i.plano;for(;t-->0&&this.notas.length<g2.length;){let t=g2[this.notas.length],s=o.mao===`gancho`?`gancho`:`normal`,c=ty(t,{y:o.bola.y,d:.6+o.falta,corre:o.falta>.05?3:.6,chega:Math.hypot(n.bola.v.x,n.bola.v.y,n.bola.v.z)*.85,tempo:o.tc-n.tTraj,longe:Math.abs(o.bola.z),pegada:s},r),l=sy(o.bola,-i.s,t,r,i.fPot*c.forca,!1,s,c.solta),u=Math.abs(l.z-o.bola.z),d=Math.max(.008,this.cap.sigmaT/r.janelaTiming*(t.tipo===`ataque`?.035+.075*t.potencia:t.tipo===`bloqueio`?.027:.05))*(1+o.falta*2)+c.sEl*gv(.35,.9,this.cap.jogo),f=v2(l.folga/(d*Math.max(1,Math.abs(o.bola.z))+.03)),p=v2((pv.meio-Math.abs(l.z))/(d*u*(t.tipo===`lob`?1.6:2.4)+.05)),m=v2((r.largura/2-Math.abs(l.x))/(this.cap.miraRuido*r.largura*.5+.05)),h=Y(1-(1-f)*(1-p)*(1-m),0,1),g=Ev({p:{...o.bola},v:{x:l.s*Math.cos(l.el)*Math.sin(l.az),y:l.s*Math.sin(l.el),z:-i.s*l.s*Math.cos(l.el)*Math.cos(l.az)},w:l.w},r,1/30),_=this.leitor,v=_?s2(g.am,0,.18,a.s,_.x,_.z,e.vmax(a),r,.3,0,_.d,r.custoAntecipa*.8):s2(g.am,0,.18,a.s,gv(a.x,a.baseX,.5),gv(a.z,a.s*a.baseZ,.5),e.vmax(a),r,.3,a.preso-n.t),y=1.6;v&&(y=Math.min(1.5,v.falta*1.5)+Y(.95-v.tc,0,.6)*.8+(v.bola.y<.8?.3:0)-(v.bola.y>1.95?Y(1.1-Math.abs(v.bola.z)*.1,.2,.9):0)),this.notas.push(y-h*2.3+this.perfil.gosto[t.tipo]+_2[t.tipo]-(t.tipo===`curta`?.7*(1-this.cap.jogo):0)+this.cap.jogo*this.leitura(t,l,o.bola,Math.abs(o.bola.z),_?{x:_.x,z:_.z,s:a.s}:a))}}leitura(e,t,n,r,i){let a=0,o=Math.abs(i.z),s=this.leitor?.d;return s===1&&e.tipo===`lob`&&(a+=e.altura?.9:.4),s===-1&&e.tipo===`curta`&&r<4.4&&(a+=.5),r>4.6&&n.y<1&&(a+=e.tipo===`lob`?.4:e.tipo===`curta`?-.7:0),e.tipo===`curta`&&(a+=o>5?.25:-.55),e.tipo===`lob`&&(a+=o<3.5?.25:o>5?-.3:0),e.tipo===`ataque`&&n.y>1.95&&(a+=.35+.3*e.potencia),(t.x-i.x)*i.s<-.3&&(a+=.12),a}escolhe(e){this.notas.length||this.avalia(e,1);let t=Math.max(...this.notas),n=this.notas.map(e=>Math.exp((e-t)/this.cap.temp)),r=this.rng.next()*n.reduce((e,t)=>e+t,0),i=0;for(;i<n.length-1&&(r-=n[i])>0;)i++;let a=g2[i],o=this.perfil.gosto.curta>.3?.5:.2;this.golpe={...a,mira:a.mira+this.rng.gauss()*this.cap.miraRuido,potencia:Y(a.potencia+this.rng.gauss()*.07,0,1),curva:a.tipo===`ataque`?this.rng.gauss()*o:0}}saque(e,t){let n=e.e,r=this.rng;if(this.tSaque<0&&(this.tSaque=n.t+r.faixa(.7,1.3)),!(n.t<this.tSaque)){if(this.lancou)n.lance>=0&&!n.jog[this.lado].raquetada&&n.t>=n.lance+.72-.08+this.desvio&&t.ev.push({t:`golpe`,g:this.golpe}),n.lance<0&&(this.lancou=!1,this.tSaque=-1);else{t.ev.push({t:`apertar`}),this.lancou=!0,this.desvio=r.gauss()*this.cap.sigmaT*.7,r.next()<this.cap.lapso*.5&&(this.desvio+=r.faixa(.06,.14)*(r.next()<.5?-1:1));let e=Y(.35+this.perfil.gosto.ataque*.45+(1-this.cap.sigmaT/.105)*.4,.15,.95);this.golpe={tipo:`ataque`,mira:r.faixa(-.85,.85),potencia:Y(e+r.gauss()*.12,.05,1),curva:r.gauss()*.25},r.next()<.04+.08*this.cap.jogo+Math.max(0,this.perfil.gosto.lob)*.2&&(this.golpe={tipo:`lob`,mira:r.faixa(-.6,.6),potencia:Y(.75+r.gauss()*this.cap.miraRuido,.2,1),curva:0})}}}},b2={voo:1.3},x2=(...e)=>t=>e.some(e=>t.nome.startsWith(e)),S2=e=>t=>t.nome.startsWith(`Voleio`)&&t.nome.includes(`de ${e}`),C2=e=>[e,{...e,de:[-e.de[0],e.de[1],e.de[2]],para:[-e.para[0],e.para[1]],voo:e.voo,eu:[-e.eu[0],e.eu[1]]}],w2=[{id:`saque`,nome:`Saque`,oque:`Só existe um saque. Ele começa o ponto.`,tipo:`ataque`,bolas:`saque`,serve:x2(`Saque`),errado:`Faça o saque`},{id:`voleio-direita`,nome:`Voleio de direita`,oque:`A bola no ar, na altura do peito, do lado da raquete.`,tipo:`ataque`,serve:S2(`direita`),errado:`Aqui é voleio: ataque a bola`,bolas:[{de:[0,1.4,-5],para:[.8,7],voo:.97,eu:[0,4]}]},{id:`voleio-esquerda`,nome:`Voleio de esquerda`,oque:`A mesma bola do outro lado: a raquete cruza na frente do corpo.`,tipo:`ataque`,serve:S2(`esquerda`),errado:`Aqui é voleio: ataque a bola`,bolas:[{de:[0,1.4,-5],para:[-.8,7],voo:.97,eu:[0,4]}]},{id:`bloqueio`,nome:`Bloqueio`,oque:`Bola forte no corpo: só ponha a raquete na frente.`,tipo:`bloqueio`,serve:x2(`Bloqueio`,`Defesa baixa`,`Leque`),errado:`Aqui é bloqueio`,bolas:C2({de:[0,2.2,-4],para:[.5,8],voo:.7,eu:[0,3.9]})},{id:`lob`,nome:`Lob`,oque:`Bola alta e funda, para tirar o outro da rede.`,tipo:`lob`,serve:x2(`Lob`,`Gancho em lob`),errado:`Aqui é lob: bola alta`,bolas:C2({de:[0,1.3,-5],para:[.6,5.2],voo:1.05,eu:[0,4.8]})},{id:`curta`,nome:`Curta`,oque:`Toque leve que morre logo depois da rede. Só de perto.`,tipo:`curta`,serve:x2(`Curta`,`Gancho curto`),errado:`Aqui é curta: toque leve`,bolas:C2({de:[0,1.4,-6],para:[.6,6],voo:1,eu:[0,3.6]})},{id:`smash`,nome:`Smash`,oque:`Bola alta e curta: entre embaixo dela e bata para baixo.`,tipo:`ataque`,serve:x2(`Smash`),errado:`Espere a bola no alto e ataque`,bolas:C2({de:[0,1.2,-5],para:[.3,5.6],voo:1.8,eu:[0,4.2]})},{id:`gancho`,nome:`Gancho`,oque:`A bola passou por cima: busque-a atrás da cabeça, com o braço esticado.`,tipo:`ataque`,serve:x2(`Gancho`),errado:`Aqui é gancho: ataque a bola que passou`,bolas:C2({de:[.4,1.2,-3],para:[.25,7.5],voo:1.42,eu:[0,1.3]})},{id:`defesa`,nome:`Defesa baixa`,oque:`Bola nos pés: agache e devolva por cima da rede.`,tipo:`bloqueio`,serve:x2(`Defesa baixa`,`Leque`,`Peixinho`),errado:`Aqui é defesa: toque rápido`,bolas:C2({de:[.3,2.3,-3],para:[.7,3.85],voo:.64,eu:[0,4.6]})},{id:`peixinho`,nome:`Peixinho`,oque:`Bola longe demais para o braço: ele se joga. Depois demora para levantar.`,tipo:`bloqueio`,serve:x2(`Peixinho`),errado:`Deixe a bola chegar mais longe e baixa`,bolas:C2({de:[-.4,1.6,-3.4],para:[2.13,5],voo:.8,eu:[-1.1,4.6]})},{id:`subir`,nome:`Subir à rede`,aposta:1,oque:`A sua bola foi baixa e funda: ele só consegue devolver alto. Suba antes de ele bater e mate de cima da rede.`,tipo:`ataque`,serve:e=>!!e.lido&&e.tipo===`ataque`,errado:`Suba antes de ele bater`,bolas:C2({ida:!0,de:[0,.7,-5.6],para:[.5,5.2],voo:1.15,eu:[0,3.9]})},{id:`recuar`,nome:`Recuar para o lob`,aposta:-1,oque:`Você está na rede e ele vai levantar a bola. Recue antes, e ela cai na sua frente para o smash.`,tipo:`ataque`,serve:e=>!!e.lido&&e.nome.startsWith(`Smash`),errado:`Recue antes de ele bater`,bolas:C2({ida:!0,de:[0,1.1,-4.6],para:[.3,7.4],voo:1.35,eu:[0,1.8]})},{id:`curta-certa`,nome:`Curta na hora certa`,oque:`Bola mansa, perto da rede e na altura da fita: dê a curta. Longe ou baixa, ela sobe e vira presente. A setinha mostra quando dá.`,tipo:`curta`,serve:e=>e.tipo===`curta`&&(e.impropria??1)<.22,errado:`Esta bola pedia a curta`,bolas:[{de:[0,1.4,-6.4],para:[.6,5.2],voo:1.15,eu:[0,3]},{de:[0,1.9,-5],para:[-.5,7.9],voo:.85,eu:[0,5.6],tipo:`ataque`,serve:e=>e.tipo!==`curta`,errado:`Longe da rede não serve: ataque ou dê um lob`}]}],T2=class{m;livre;i=0;feitos=0;acabou=!1;historico=[];mesma=!0;espera=.9;n=0;golpe=null;vale=!1;passou=!1;caiu=null;constructor(e,t=!1,n){this.m=e,this.livre=t,e.treino=!0,n&&(this.i=Math.max(0,w2.findIndex(e=>e.id===n))),this.monta()}get licao(){return w2[this.i]}get temLados(){return this.licao.bolas!==`saque`&&this.licao.bolas.length>1}pular(){return this.proxima()}escolher(e){return this.i=Math.max(0,w2.findIndex(t=>t.id===e)),this.feitos=0,this.n=0,this.historico=[],this.volta=this.troca=0,this.monta(),{t:`licao`,i:this.i}}outroLado(){this.n++,this.historico=[],this.volta=0,this.monta()}proxima(){return this.feitos=0,this.historico=[],this.volta=this.troca=0,this.i>=w2.length-1?(this.acabou=!0,{t:`fim`}):(this.i++,this.monta(),{t:`licao`,i:this.i})}get bola(){let e=this.licao.bolas;return e[this.n%e.length]}get tipo(){return this.licao.bolas!==`saque`&&this.bola.tipo||this.licao.tipo}get errado(){return this.licao.bolas!==`saque`&&this.bola.errado||this.licao.errado}tIda=-1;manda(e){let t=this.bola;this.m.treinaBola(wv(e,t.para,t.voo,this.m.T))}monta(){this.tIda=-1,this.espera=.9,this.golpe=null,this.vale=!1,this.passou=!1,this.caiu=null,this.licao.bolas===`saque`?(this.m.treinaSaque(),this.espera=-1):this.m.treinaEspera(this.bola.eu,this.bola.de)}passo(e){let t=this.m,n=[];if(this.acabou)return n;if(t.passo([e,gy]),this.espera>0&&(this.espera-=1/120)<=0){let e=this.bola,n=t.e.jog[0];this.espera=-1,e.ida?(t.treinaIda(wv([n.x+.3,1.4,n.z-.4],[e.de[0],e.de[2]-.9],b2.voo,t.T)),this.tIda=0):this.manda(e.de)}else if(this.tIda>=0){let e=t.e.bola.p,n=this.bola;this.tIda+=1/120,e.z<0&&(e.z<=n.de[2]+.05||e.y<=n.de[1])&&(this.tIda=-1,this.manda([e.x,e.y,e.z]))}for(let e of t.eventos){if(e.t===`golpe`&&e.j===0&&(this.golpe=e,this.vale=(this.licao.bolas!==`saque`&&this.bola.serve||this.licao.serve)(e)),e.t===`furou`&&(this.passou=!0),e.t===`chao`&&e.vale&&(this.caiu={x:e.x,z:e.z}),e.t!==`ponto`)continue;let r=this.golpe,i=!!r&&this.vale&&e.j===0,a={nome:r?.nome??null,q:r?.q??null,err:r?.err??0,kmh:r?.kmh??0,caiu:r?this.caiu:null,dentro:!!r&&e.j===0,rede:!!r&&e.j===1&&t.e.tocouRede,certo:i,torto:r?.torto??0,impropria:r?.impropria??0,...r?.motivo?{motivo:r.motivo}:{}};this.historico.push(a),this.historico.length>12&&this.historico.shift(),n.push({t:`retorno`,r:a});let o=this.errado;this.livre&&this.mesma||this.n++,i?(this.feitos++,n.push({t:`certo`,n:this.feitos}),!this.livre&&this.feitos>=2&&(this.troca=1.1)):n.push({t:`dica`,txt:r?this.vale?r.q===`cedo`?`Cedo: foi na rede ou curta. Espere mais`:r.q===`tarde`?`Tarde: solte antes`:`Quase. De novo`:o:this.passou?`Passou. Solte um pouco antes`:`Solte quando o anel fechar na bola`}),this.volta=this.livre?1.9:1.5}return this.volta>0&&(this.volta-=1/120)<=0&&(this.troca>0?(this.troca=0,n.push(this.proxima())):this.monta()),n}volta=0;troca=0},E2={assistido:2,semi:1,avancado:0},e4=(e,t)=>{let n=(e-135)/85;return Y(Math.sign(n)*Math.max(0,Math.abs(n)-.25)*1.33,-1,1)*Y(t,0,2)+0},t4=(e,t)=>Y((e-.08)/t.tempoCarga,0,1);function n4(e,t){let n=e[e.length-1],r=e.length-1;for(;r>0&&n.t-e[r-1].t<.35;)r--;let i=n.x-e[r].x,a=n.y-e[r].y;return Math.abs(a)<t.distGesto||Math.abs(a)<Math.abs(i)*.8?0:a<0?1:-1}function r4(e,t,n=0){let r=e[0],i=e[e.length-1],a=i.t-r.t,o=e.length-1;for(;o>0&&i.t-e[o-1].t<.28;)o--;let s=e[o],c=i.x-s.x,l=i.y-s.y,u=Math.hypot(c,l),d=t4(s.t-r.t,t);if(u<t.distGesto)return a<t.tempoToque?{tipo:`bloqueio`,mira:0,potencia:.5,curva:0}:{tipo:`lob`,mira:Y((i.x-r.x)/t.distGesto*.8*t.sensMira,-1,1),potencia:.45+.55*t4(a,t),curva:0};let f=u/Math.max(.03,i.t-s.t);for(let t=o;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[n].t-e[t].t;r>=.03&&r<=.09&&(f=Math.max(f,Math.hypot(e[n].x-e[t].x,e[n].y-e[t].y)/r))}let p=Math.abs(l),m=Math.abs(c),h=Y(c/Math.max(p,u*.3)*1.05*t.sensMira,-1.3,1.3),g=0,_=-l/u,v=c/u;for(let t=o;t<e.length;t++){let n=(e[t].x-s.x)*_+(e[t].y-s.y)*v;Math.abs(n)>Math.abs(g)&&(g=n)}let y=Math.abs(g)<u*.07?0:Y(g/u*4.5*t.curvaEfeito,-1,1)*-1;return l>0&&p>m*.7?{tipo:`curta`,mira:Y(h,-1,1),potencia:Y(u/260,.1,.9),curva:y*.6}:{tipo:`ataque`,mira:h,potencia:Y(.08+.72*(f/t.gestoForte)+.28*d,.08,1),curva:y,...n>0?{altura:Y(e4(u,n*t.alturaGesto),-1,1)}:{}}}function i4(e,t,n,r){let i=Y(e/(r.largura/2-.32),-1.25,1.25);return t>.4?{tipo:`bloqueio`,mira:Y(i,-.8,.8),potencia:.5,curva:0}:t>-3.2?{tipo:`curta`,mira:i,potencia:Y((-t-1)/2.4,0,1),curva:0}:n<r.tempoToque?{tipo:`lob`,mira:i,potencia:Y((-t-5)/2.5,.2,1),curva:0}:{tipo:`ataque`,mira:i,potencia:Y(.2+.8*t4(n,r),0,1),curva:0}}var a4=class{el;T;chao;esquema=`polegar`;ligado=!1;altura=0;gesto=null;manche=null;ultimoTrecho=null;fila=[];teclas=new Set;constructor(e,t,n){this.el=e,this.T=t,this.chao=n;let r={passive:!1};e.addEventListener(`pointerdown`,e=>this.desce(e),r),e.addEventListener(`pointermove`,e=>this.anda(e),r),e.addEventListener(`pointerup`,e=>this.sobe(e),r),e.addEventListener(`pointercancel`,e=>this.cancela(e.pointerId),r),e.addEventListener(`touchstart`,e=>e.preventDefault(),r),e.addEventListener(`touchmove`,e=>e.preventDefault(),r);for(let e of[`gesturestart`,`gesturechange`,`dblclick`,`contextmenu`,`selectstart`])document.addEventListener(e,e=>{e.target.closest?.(`input,textarea`)||e.preventDefault()},r);addEventListener(`keydown`,e=>{if(!this.ligado||e.repeat||e.target.closest?.(`input,textarea,button`))return;this.teclas.add(e.code);let t=this.golpeTecla(e.code);t&&(e.preventDefault(),this.poe({t:`apertar`},e.timeStamp),this.poe({t:`golpe`,g:t,...t.tipo===`ataque`?{anda:1}:t.tipo===`curta`?{anda:-1}:{}},e.timeStamp))}),addEventListener(`keyup`,e=>this.teclas.delete(e.code)),addEventListener(`blur`,()=>{this.teclas.clear(),this.solta()})}golpeTecla(e){let t=(this.teclas.has(`KeyD`)||this.teclas.has(`ArrowRight`)?.85:0)-(this.teclas.has(`KeyA`)||this.teclas.has(`ArrowLeft`)?.85:0),n={Space:`ataque`,KeyJ:`bloqueio`,KeyK:`lob`,KeyL:`curta`}[e];return n?{tipo:n,mira:t,potencia:.65,curva:0}:null}p=e=>({x:e.clientX,y:e.clientY,t:performance.now()/1e3});desce(e){if(e.preventDefault(),this.ligado){if(this.esquema===`dois`&&e.clientX<innerWidth*.45&&!this.manche)this.manche={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY};else if(!this.gesto)this.gesto={id:e.pointerId,pts:[this.p(e)]},this.poe({t:`apertar`},e.timeStamp);else return;try{this.el.setPointerCapture(e.pointerId)}catch{}}}anda(e){if(this.manche?.id===e.pointerId){let t=this.manche;t.x=e.clientX,t.y=e.clientY;let n=Math.hypot(t.x-t.x0,t.y-t.y0);n>62&&(t.x0+=(t.x-t.x0)*(1-62/n),t.y0+=(t.y-t.y0)*(1-62/n))}if(this.gesto?.id===e.pointerId){let t=e.getCoalescedEvents?.()??[],n=performance.now();if(t.length>1){let e=t[t.length-1].timeStamp;for(let r of t)this.gesto.pts.push({x:r.clientX,y:r.clientY,t:(n-(e-r.timeStamp))/1e3})}else this.gesto.pts.push(this.p(e));this.gesto.pts.length>400&&this.gesto.pts.splice(1,200)}}sobe(e){if(this.manche?.id===e.pointerId){this.manche=null;return}if(this.gesto?.id!==e.pointerId)return;let t=this.gesto.pts;t.push(this.p(e)),this.gesto=null,this.ultimoTrecho={pts:t,t:performance.now()/1e3};let n=this.T(),r=n4(t,n),i=r?{anda:r,desde:t[t.length-1].t-t[0].t}:{};if(this.esquema===`alvo`){let r=t[t.length-1],a=this.chao(r.x,r.y);this.poe({t:`golpe`,g:a?i4(a.x,a.z,r.t-t[0].t,n):{tipo:`bloqueio`,mira:0,potencia:.5,curva:0},...i},e.timeStamp)}else this.poe({t:`golpe`,g:r4(t,n,this.altura),...i},e.timeStamp)}cancela(e){let t=this.gesto;if(t?.id===e){let e=t.pts[0],n=t.pts[t.pts.length-1];if(this.gesto=null,this.esquema!==`alvo`&&Math.hypot(n.x-e.x,n.y-e.y)>=this.T().distGesto){let r=n4(t.pts,this.T());this.poe({t:`golpe`,g:r4(t.pts,this.T(),this.altura),...r?{anda:r,desde:n.t-e.t}:{}},performance.now())}}this.manche?.id===e&&(this.manche=null)}poe(e,t){this.fila.push({c:e,t})}solta(){this.gesto=null,this.manche=null,this.fila=[]}get carregado(){return this.gesto?t4(performance.now()/1e3-this.gesto.pts[0].t,this.T()):0}ler(){let e=0,t=0;this.manche&&(e=(this.manche.x-this.manche.x0)/46,t=(this.manche.y-this.manche.y0)/46),this.esquema===`dois`&&((this.teclas.has(`KeyA`)||this.teclas.has(`ArrowLeft`))&&(e=-1),(this.teclas.has(`KeyD`)||this.teclas.has(`ArrowRight`))&&(e=1),(this.teclas.has(`KeyW`)||this.teclas.has(`ArrowUp`))&&(t=-1),this.teclas.has(`KeyS`)||this.teclas.has(`ArrowDown`))&&(t=1);let n=performance.now(),r=this.T(),i=this.fila.map(({c:e,t})=>e.t===`golpe`?{...e,atraso:Math.max(0,Math.min(100,n-t))/1e3+r.compensaTela}:e);return this.fila=[],{mx:e,mz:t,ev:i}}},o4=class{c=null;saida;amb;chiado;palmas;oh;uau;mudo=!1;ligado=!1;mudinho=null;comoMusica(){let e=navigator;if(e.audioSession)try{e.audioSession.type!==`playback`&&(e.audioSession.type=`playback`);return}catch{}if(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)){if(!this.mudinho){let e=new Audio(function(){let e=new Uint8Array(8044),t=new DataView(e.buffer),n=(t,n)=>{for(let r=0;r<n.length;r++)e[t+r]=n.charCodeAt(r)};n(0,`RIFF`),t.setUint32(4,8036,!0),n(8,`WAVEfmt `),t.setUint32(16,16,!0),t.setUint16(20,1,!0),t.setUint16(22,1,!0),t.setUint32(24,8e3,!0),t.setUint32(28,8e3,!0),t.setUint16(32,1,!0),t.setUint16(34,8,!0),n(36,`data`),t.setUint32(40,8e3,!0),e.fill(128,44);let r=``;for(let t of e)r+=String.fromCharCode(t);return`data:audio/wav;base64,`+btoa(r)}());e.loop=!0,e.setAttribute(`playsinline`,``),this.mudinho=e}this.mudinho.paused&&this.mudinho.play().catch(()=>{})}}acordar(){if(this.comoMusica(),!this.c){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.c=new e({latencyHint:`interactive`}),this.preparar()}this.c.state!==`running`&&this.c.resume().catch(()=>{})}dormir(){this.mudinho?.pause(),this.c?.state===`running`&&this.c.suspend()}silenciar(e){this.mudo=e,this.c&&this.saida.gain.setTargetAtTime(e?0:.9,this.c.currentTime,.05)}musica=!0;jogando=!1;volMusica(){return this.musica&&!this.jogando?.85:0}fundo(e,t){(e!==this.musica||t!==this.jogando)&&(this.musica=e,this.jogando=t,this.c&&this.ligado&&this.amb.gain.setTargetAtTime(this.volMusica(),this.c.currentTime,.35))}buf(e,t){let n=this.c.sampleRate,r=this.c.createBuffer(1,Math.floor(e*n),n);return t(r.getChannelData(0),n),r}preparar(){let e=this.c;this.saida=e.createGain(),this.saida.gain.value=this.mudo?0:.9;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,this.saida.connect(t).connect(e.destination),this.chiado=this.buf(1.5,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}),this.palmas=this.buf(1.9,(e,t)=>{for(let n=0;n<74;n++){let n=Math.random()**1.3*1.6,r=(.1+Math.random()*.14)*Math.min(1,n/.12+.3)*(1-n/1.75),i=520+Math.random()*620,a=Math.floor(n*t),o=0,s=0,c=0;for(let n=0;n<t*.04;n++){let l=Math.exp(-n/(t*.005)),u=2*Math.PI*i/t;c+=((Math.random()*2-1)*l-c)*.35,o+=u*s,s+=u*(c-o-s*.55),a+n<e.length&&(e[a+n]+=s*r)}}});let n=(e,t,n,r)=>this.buf(e,(e,i)=>{for(let a=0;a<22;a++){let o=.62+Math.random()*.95,s=Math.random()*.14,c=4+Math.random()*3,l=Math.random(),u=0,d=0,f=0,p=0;for(let m=0;m<e.length;m++){let h=m/i-s;if(h<0)continue;l+=t(h)*o*(1+.012*Math.sin(c*6.28*h+a))/i,l-=Math.floor(l);let g=(l*2-1)*.5+(Math.random()-.5)*.04,[_,v]=n(h),y=6.28*_/i,b=6.28*v/i;u+=y*d,d+=y*(g-u-d*.35),f+=b*p,p+=b*(g-f-p*.3),e[m]+=(d+p*.5)*r(h)*.022}}});this.oh=n(1.3,e=>230-60*e,()=>[430,800],e=>Math.min(1,e/.12)*Math.exp(-e*2.4)),this.uau=n(2,e=>235+55*Math.min(1,e*3),e=>[500+300*Math.min(1,e*4),1100],e=>Math.min(1,e/.1)*Math.exp(-e*1.7)),this.amb=e.createGain(),this.amb.gain.value=0,this.amb.connect(this.saida);let r=e.createBufferSource();r.buffer=this.buf(s4,c4),r.loop=!0,r.connect(this.amb),r.start(),this.amb.gain.setTargetAtTime(this.volMusica(),e.currentTime,.8),this.ligado=!0}ruido(e,t,n,r,i=`bandpass`,a=0,o=0){if(!this.ligado)return;let s=this.c,c=s.currentTime+o,l=s.createBufferSource();l.buffer=this.chiado;let u=s.createBiquadFilter();u.type=i,u.frequency.value=t,u.Q.value=n;let d=s.createGain();d.gain.setValueAtTime(r,c),d.gain.exponentialRampToValueAtTime(8e-4,c+e);let f=s.createStereoPanner();f.pan.value=a,l.connect(u).connect(d).connect(f).connect(this.saida),l.start(c,Math.random(),e+.02)}tom(e,t,n,r,i=`sine`,a=0,o=0){if(!this.ligado)return;let s=this.c,c=s.currentTime+o,l=s.createOscillator();l.type=i,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n);let u=s.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(r,c+.0015),u.gain.exponentialRampToValueAtTime(8e-4,c+n);let d=s.createStereoPanner();d.pan.value=a,l.connect(u).connect(d).connect(this.saida),l.start(c),l.stop(c+n+.02)}toca(e,t,n=1){if(!this.ligado)return;let r=this.c,i=r.createBufferSource();i.buffer=e,i.playbackRate.value=n;let a=r.createGain();a.gain.value=t,i.connect(a).connect(this.saida),i.start()}raquetada(e,t,n,r){let i=(.35+.65*e)*(1-.45*n);this.tom(330+190*e,190,.075,.6*i,`triangle`,t),this.tom(980+500*e,620,.028,.3*i,`sine`,t),this.ruido(.014,1500+700*e,.9,.4*i,`bandpass`,t),e>.6&&this.tom(120,62,.11,.5*i,`sine`,t),r&&this.tom(1568,1560,.16,.05,`sine`,t,.01)}rede(e){this.ruido(.09,420,.7,Math.min(.4,.1+e*.018),`lowpass`),this.tom(190,95,.16,.32,`triangle`)}areia(e,t){this.ruido(.08,380,.5,Math.min(.5,.14+e*.02),`lowpass`,t),this.tom(170,80,.09,Math.min(.4,.14+e*.012),`sine`,t)}passo(e,t){this.ruido(.045,260+Math.random()*80,.5,.2*t,`lowpass`,e)}vento(e){this.tom(300+160*e,150,.12,.05+.05*e,`sine`)}aplauso(e){this.toca(this.palmas,.35+.5*e,.95+Math.random()*.1),e>.45&&this.toca(this.uau,.35+.4*e)}lamento(){this.toca(this.oh,.55),this.toca(this.palmas,.12)}ponto(e){(e?[659,988]:[440,370]).forEach((e,t)=>{this.tom(e,e,.22,.09,`triangle`,0,t*.09)})}fanfarra(e){(e?[523,659,784,1047,1319]:[440,392,330]).forEach((e,t)=>{this.tom(e,e,.45,.12,`triangle`,0,t*.12),this.tom(e/2,e/2,.45,.07,`sine`,0,t*.12)})}clique(){this.tom(720,980,.05,.08,`triangle`)}},s4=19.2;function c4(e,t){let n=e.length,r=e=>440*2**((e-69)/12),i=(r,i,a,o,s,c)=>{let l=Math.round(r*t),u=Math.floor(i*t),d=0;for(let r=0;r<u;r++){let i=r/t,f=o+(a-o)*Math.exp(-i*40);d+=6.283185*f/t;let p=0;for(let[e,t,n]of c)p+=t*Math.exp(-i*n)*Math.sin(d*e);e[(l+r)%n]+=p*s*Math.min(1,r/(t*.003))*Math.min(1,(u-r)/(t*.02))}},a=[[1,1,7],[3.93,.16,22],[2,.12,11]],o=[[1,1,3.2],[2,.5,4.5],[3,.16,7]],s=[[1,1,16],[1.6,.25,26]],c=[[60,64,67,71],[57,60,64,67],[65,69,72,76],[55,59,62,65],[60,64,67,71],[64,67,71,74],[65,69,72,76],[55,62,65,71]],l=[48,45,41,43,48,52,41,43],u=[0,3,6,8,11,14],d=[[[0,79],[6,76],[11,74]],[[3,72],[8,76]],[[0,77],[6,81],[11,79]],[[3,74],[8,71]],[[0,79],[6,83],[11,79]],[[3,76],[8,79]],[[0,81],[6,77],[11,76]],[[0,74],[6,71]]];for(let e=0;e<8;e++){let t=e*4*.6,n=c[e];u.forEach((e,o)=>{let s=o%2?.042:.055;i(t+e*.15,.5,r(n[o%4]),r(n[o%4]),s,a),i(t+e*.15,.5,r(n[(o+2)%4]),r(n[(o+2)%4]),s*.7,a)});for(let[n,o]of d[e])i(t+n*.15,.7,r(o),r(o),.07,a);for(let[n,a,s]of[[0,0,.75],[6,0,.35],[8,7,.55],[14,0,.3]])i(t+n*.15,s,r(l[e]+a),r(l[e]+a),.085,o);for(let[e,n,r]of[[2,210,.05],[6,300,.035],[7,300,.03],[10,210,.05],[14,300,.04]])i(t+e*.15,.2,n*1.35,n,r,s)}}var l4=.412,u4=.07,d4=.126,f4=.285;function p4(e,t){let n=new ou,r=e.length;for(let i=0;i<r;i++){let a=e[(i+r-1)%r],o=e[i],s=e[(i+1)%r],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=Math.hypot(s[0]-o[0],s[1]-o[1]),u=Math.min(t,c*.42),d=Math.min(t,l*.42),f=[o[0]+(a[0]-o[0])/c*u,o[1]+(a[1]-o[1])/c*u],p=[o[0]+(s[0]-o[0])/l*d,o[1]+(s[1]-o[1])/l*d];i?n.lineTo(...f):n.moveTo(...f),n.quadraticCurveTo(o[0],o[1],...p)}return n.closePath(),n}function m4(){let e=[];for(let[t,n,r,i]of[[8,.1,.1,1.02],[6,.078,.08,.8]])for(let a=0;a<t;a++){let o=-i+2*i*a/(t-1),s=Math.cos(o)*n,c=.293+Math.sin(o)*r;e.push([s,c],[-s,c])}return e}var h4=512,g4=700,_4=e=>(e+.132)/.264*h4,v4=e=>(.418-e)/.361*g4,y4=null,b4=new Map;function x4(e){let t=b4.get(e);return t||(t=Promise.all([C4(`./modelos/atleta-${e}.tbt`),S4(`atleta-${e}.webp`,!0),S4(`atleta-${e}-n.webp`,!1)]).then(([e,t,n])=>({...e,cor:t,relevo:n})),b4.set(e,t)),t}async function S4(e,t){if(typeof Image>`u`)return null;let n=await new rp().loadAsync(`./modelos/${e}`);return n.flipY=!1,n.anisotropy=4,t&&(n.colorSpace=lt),n}async function C4(e){let t=await fetch(e);if(!t.ok)throw Error(`Não consegui baixar ${e}`);let n=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),r=new DataView(n.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),a=4+r,o=(e,t)=>{let r=e.length/t,i=e.BYTES_PER_ELEMENT;for(let o=0;o<t;o++){let s=0;for(let c=0;c<r;c++)s+=i===1?n[a+c]:n[a+c]|n[a+r+c]<<8,e[c*t+o]=s;a+=r*i}return e};for(let e of i.malhas)e.pos=Float32Array.from(o(new Int16Array(e.n*3),3),e=>e/8e3),e.nor=o(new Int8Array(e.n*3),3),e.uv=o(new Uint16Array(e.n*2),2),e.slot=o(new Uint8Array(e.n),1),e.ao=o(new Uint8Array(e.n),1),e.pesos&&(e.si=o(new Uint8Array(e.n*4),4),e.sw=o(new Uint8Array(e.n*4),4)),e.idx=o(new Uint16Array(e.ni),1);return i}var X=(e=0,t=0,n=0)=>new K(e,t,n),w4=(e,t=0,n=1)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},T4=new ir,E4=X(),e3=X(),t3=X();function n3(e,t,n){return E4.copy(e).normalize(),t3.crossVectors(E4,t).normalize(),e3.crossVectors(t3,E4),n.setFromRotationMatrix(T4.makeBasis(E4,e3,t3))}var Z=(e,t,n,r,i,a)=>({h:e,a:t,n,e:r,giro:i,incl:a}),r3=Z([-.14,1.06,.42],[.34,.88,.34],[-.1,0,1],[.1,1.08,.42],-.05,.36),i3={direita:{prep:Z([-.47,1.22,.12],[-.28,.93,-.18],[-.4,0,.92],[.12,1.2,.44],-.78,.24),bate:Z([0,0,0],[-.8,.55,.24],[.05,-.05,1],[.34,1.12,.22],.05,.26),fim:Z([-.06,1.16,.64],[.16,.74,.64],[.5,.05,.85],[.34,1.08,.08],.36,.3)},esquerda:{prep:Z([.28,1.18,.16],[.6,.78,-.18],[.3,0,-1],[.34,1.24,.04],.9,.2),bate:Z([0,0,0],[.74,.6,.28],[0,.05,-1],[.3,1.05,-.05],.38,.26),fim:Z([-.42,1.24,.52],[-.45,.78,.44],[-.7,.1,-.75],[.42,1,-.14],-.2,.22)},baixo:{prep:Z([-.46,.8,.12],[-.62,-.1,-.05],[-.2,.3,.9],[.24,.95,.4],-.55,.58),bate:Z([0,0,0],[-.66,-.4,.62],[.2,.6,.75],[.4,.92,.14],-.05,.7),fim:Z([-.1,1.1,.64],[.05,.7,.7],[.1,.7,-.7],[.4,.95,0],.3,.4)},baixoE:{prep:Z([.26,.8,.2],[.66,-.05,0],[.2,-.3,-.9],[.36,1,0],.7,.58),bate:Z([0,0,0],[.66,-.4,.62],[.2,-.6,-.75],[.4,.95,-.1],.35,.7),fim:Z([-.2,1.1,.62],[-.2,.7,.68],[0,-.7,.7],[.4,.95,-.05],-.12,.4)},altaD:{prep:Z([-.44,1.46,-.08],[-.2,.75,-.62],[-.5,.35,.8],[.26,1.5,.36],-.9,.02),bate:Z([0,0,0],[-.5,.82,.26],[.05,-.15,1],[.32,1.16,.2],.08,.2),fim:Z([.12,1.02,.56],[.5,.2,.84],[.6,-.5,.4],[.34,1.05,-.04],.68,.34)},altaE:{prep:Z([.26,1.42,.12],[.5,.8,-.32],[.3,.1,-1],[.3,1.5,.04],1.05,.08),bate:Z([0,0,0],[.5,.84,.24],[0,.12,-1],[.34,1.1,-.08],.42,.2),fim:Z([-.5,1.12,.44],[-.72,.5,.45],[-.6,.3,-.7],[.44,1.05,-.2],-.32,.24)},smash:{prep:Z([-.34,1.56,.02],[.06,.9,-.36],[-.5,.3,.8],[.2,1.94,.36],-1,-.08),arma:Z([-.34,1.52,-.26],[.3,-.72,-.6],[-.35,.6,-.7],[.2,2.02,.3],-1.2,-.3),bate:Z([0,0,0],[-.1,.97,.22],[0,-.25,1],[.16,1.24,.24],.18,.16),fim:Z([.24,.84,.42],[.5,-.72,.4],[.2,-.7,-.6],[.28,1.12,-.12],.92,.62)},saque:{prep:Z([-.32,1.5,0],[.05,.92,-.3],[-.5,.2,.85],[.16,1.96,.34],-.8,-.24),arma:Z([-.32,1.52,-.28],[.3,-.78,-.52],[-.3,.55,-.75],[.16,1.9,.3],-1,-.42),bate:Z([0,0,0],[-.06,.98,.18],[0,-.18,1],[.12,1.26,.22],.16,.16),fim:Z([.2,.74,.46],[.4,-.72,.55],[.2,-.75,-.6],[.32,1,-.14],.72,.74)},gancho:{prep:Z([-.5,1.12,-.36],[-.5,-.3,-.8],[-.7,.2,.6],[.3,1.42,.5],-1.25,-.16),bate:Z([0,0,0],[-.2,.9,-.38],[0,.42,.9],[.34,1.3,.42],-.62,-.42),fim:Z([.02,1.66,.46],[.16,.62,.76],[.1,-.76,.62],[.42,1,.06],.34,.12)},leque:{prep:Z([.2,.86,.36],[.72,-.35,.5],[.3,.4,-.85],[.32,.9,.34],.6,.55),bate:Z([0,0,0],[.1,-.5,.85],[.1,.8,.55],[.3,.9,.2],.08,.6),fim:Z([-.6,1.14,.36],[-.72,.5,.45],[-.5,.6,-.6],[.4,1,.1],-.5,.36)},lob:{prep:Z([-.42,.84,.08],[-.6,-.2,-.1],[-.2,.6,.8],[.26,1.05,.4],-.5,.46),bate:Z([0,0,0],[-.7,.1,.55],[.1,.72,.68],[.36,1.05,.2],0,.3),fim:Z([-.06,1.86,.42],[.06,.98,-.1],[.05,.3,-.95],[.4,1.24,.1],.34,-.14)},lobE:{prep:Z([.26,.84,.18],[.66,-.15,-.05],[.2,-.6,-.75],[.34,1.02,.02],.7,.46),bate:Z([0,0,0],[.7,.1,.55],[.1,-.72,-.68],[.38,1,-.06],.34,.3),fim:Z([-.18,1.84,.42],[-.08,.98,-.1],[0,-.3,.95],[.46,1.16,-.06],-.14,-.12)},curta:{prep:Z([-.36,1.24,.28],[-.4,.88,.1],[-.15,.3,.95],[.24,1.15,.4],-.35,.3),bate:Z([0,0,0],[-.76,.5,.36],[.05,.5,.85],[.32,1.12,.26],0,.4),fim:Z([-.26,.96,.66],[-.5,.3,.8],[.05,.88,.45],[.38,1.2,.02],.08,.54)},curtaE:{prep:Z([.16,1.22,.32],[.55,.82,.05],[.15,-.3,-.95],[.32,1.15,.12],.5,.3),bate:Z([0,0,0],[.74,.5,.38],[.05,-.5,-.85],[.34,1.08,0],.3,.4),fim:Z([.1,.96,.66],[.5,.3,.8],[0,-.88,-.45],[.44,1.16,-.16],.16,.54)},bloqueio:{prep:Z([-.24,1.2,.44],[-.1,.98,.12],[0,0,1],[.12,1.12,.44],-.12,.34),bate:Z([0,0,0],[-.55,.8,.2],[.02,.06,1],[.26,1.12,.32],0,.36),fim:Z([-.26,1.2,.56],[-.35,.9,.24],[.02,.1,1],[.22,1.12,.34],0,.36)},bloqueioE:{prep:Z([.1,1.2,.44],[.4,.9,.12],[0,0,-1],[.2,1.14,.3],.22,.34),bate:Z([0,0,0],[.66,.72,.2],[0,-.06,-1],[.3,1.1,.12],.2,.36),fim:Z([.12,1.2,.56],[.5,.84,.24],[0,-.1,-1],[.3,1.1,.14],.18,.36)}};function a3(e,t,n,r,i=!1){if(i)return`saque`;if(e===`gancho`||e===`leque`)return e;let a=r>.05?`E`:``;return t===`lob`&&n<1.7?`lob${a}`:t===`curta`&&n>.7&&n<1.95?`curta${a}`:e===`alto`?`smash`:n<.8?`baixo${a}`:t===`bloqueio`?`bloqueio${a}`:n>1.5?a?`altaE`:`altaD`:a?`esquerda`:`direita`}var o3=Z([-.36,1.92,.12],[-.15,.98,.1],[0,0,1],[.34,1.42,.3],.1,-.12),s3=Z([-.34,1.02,.24],[-.34,.92,.06],[.25,.1,1],[.25,.98,.1],.12,0),c3=Z([-.27,.86,.14],[-.12,-.82,.5],[-1,0,-.2],[.27,.88,.1],0,.26),l3=Z([-.2,1.3,.52],[.12,.98,.16],[0,0,1],[.24,1.2,.5],-.05,.62),u3=Z([-.36,1.5,-.1],[.1,.95,-.28],[.7,.1,.7],[.26,1.62,.3],-.85,-.16),d3=Z([-.3,.98,.24],[.16,.5,.85],[-1,0,0],[.28,.98,.18],0,.1),f3=.4,p3=.23,m3=1.3,h3=5.13,g3=()=>({x:0,y:0,z:0,yaw:0,ponta:0,u:1,dur:.25,dx:0,dz:0,dyaw:0,px:0,pz:0,pyaw:0,desde:0,andou:0,ar:!1}),_3=`float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float dobras(vec3 r, float k){ vec3 q=vec3(abs(r.x)*13.+r.y*9.,r.y*8.-abs(r.x)*7.,r.z*11.); float a=1.-abs(2.*n3(q)-1.), b=1.-abs(2.*n3(q*2.1+7.)-1.); return k*(.0075*a*a+.0028*b*b); }
float musculo(vec3 r){ return .0016*n3(vec3(r.x*30.,r.y*9.,r.z*30.)); }`,v3=class{v;raiz=new si;raquete;escala;bones=[];extra=[];meias;torce;J;P;W;pais;vLoc=X();vCru=X();acel=X();yaw=0;pulo=0;humor=null;hD=X(-.2,1,.3);hE=X(.2,1,.3);rq=new cn;giroA=0;inclA=0;baixa=0;desl=X();olha=new G;wPrep=0;mao=`direita`;cai=!1;voo=0;pre=0;dirCai=X(1,0,0);split=9;pes=[g3(),g3()];raizAnt=X();comecou=!1;salto=0;sobra=0;giroB=0;cmd=-1;ultVisto=null;saida=X(0,0,1);de={h:X(),q:new cn,g:0,i:0,b:0};naMao=X();pisou=[!1,!1];peMundo=[X(),X()];constructor(e,t,n){this.v=t,this.J=e.juntas.map(e=>X(...e)),this.pais=e.pais,this.P=this.J.map(e=>e.clone()),this.W=this.J.map(()=>new cn),this.escala=t.altura/(t.corpo===`m`?1.8:1.735),this.J.forEach((t,n)=>{let r=new nc;r.position.copy(t),e.pais[n]>=0&&(r.position.sub(this.J[e.pais[n]]),this.bones[e.pais[n]].add(r)),this.bones.push(r)}),this.raiz.add(this.bones[0]),this.raiz.scale.setScalar(this.escala),this.meias=e.meias,this.torce=e.torce;for(let t=0;t<e.meias.length+e.torce.length;t++){let e=new nc;this.extra.push(e),this.raiz.add(e)}let r=[t.pele,t.camisa,t.short,t.detalhe,t.cabelo,t.labio,`#f3efe9`,`#12131b`,`#20222e`].map(e=>new q(e)),i=e.malhas.filter(e=>e.nome===`corpo`||t.pecas.includes(e.nome)),a=i.reduce((e,t)=>e+t.n,0),o=i.reduce((e,t)=>e+t.ni,0),s=new Uint16Array(a*2),c=new Float32Array(a*3),l=new Int8Array(a*3),u=new Uint8Array(a*3),d=new Uint8Array(a),f=new Uint8Array(a),p=new Uint8Array(a*4),m=new Uint8Array(a*4),h=a>65535?new Uint32Array(o):new Uint16Array(o),g=0,_=0,v=[.58,.82,.86,.8,.5,.42,.2,.12,.35],y=new q,b=new q(`#ff5a3c`);for(let n of i){if(c.set(n.pos,g*3),s.set(n.uv,g*2),n.nome.startsWith(`cabelo`)&&t.pecas.includes(`bone`)){let[t,r,i,a,o]=e.marcas.bone;for(let e=0;e<n.n;e++){let n=(g+e)*3,s=(c[n+1]-r)/a,l=c[n]/i,u=(c[n+2]-t)/o,d=w4(s,-.12,.06);if(d>0){let e=Math.hypot(l,Math.max(0,s),u),i=e>.93?1+(.93/e-1)*d:1;c[n]*=i,s>0&&(c[n+1]=r+(c[n+1]-r)*i),c[n+2]=t+(c[n+2]-t)*i}}}l.set(n.nor,g*3);for(let e=0;e<n.n;e++){let t=n.slot[e],i=n.ao[e]/255;if(y.copy(r[t]),t===0&&y.lerp(b,(1-i)*.22),y.multiplyScalar(.38+.62*i),y.convertLinearToSRGB(),u[(g+e)*3]=y.r*255,u[(g+e)*3+1]=y.g*255,u[(g+e)*3+2]=y.b*255,d[g+e]=v[t]*255,f[g+e]=t===1?255:t===2?128:0,n.pesos)for(let t=0;t<4;t++)p[(g+e)*4+t]=n.si[e*4+t],m[(g+e)*4+t]=n.sw[e*4+t];else p[(g+e)*4]=n.osso,m[(g+e)*4]=255}for(let e=0;e<n.ni;e++)h[_+e]=n.idx[e]+g;g+=n.n,_+=n.ni}let x=new mo;x.setAttribute(`position`,new Ca(c,3)),x.setAttribute(`normal`,new Ca(l,3,!0)),x.setAttribute(`color`,new Ca(u,3,!0)),x.setAttribute(`rug`,new Ca(d,1,!0)),x.setAttribute(`uv`,new Ca(s,2,!0)),x.setAttribute(`pano`,new Ca(f,1,!0)),x.setAttribute(`skinIndex`,new Ca(p,4)),x.setAttribute(`skinWeight`,new Ca(m,4,!0)),x.setIndex(new Ca(h,1));let S=new ef({vertexColors:!0,roughness:1,map:e.cor,normalMap:e.relevo,normalScale:new G(1.7,-1.7),alphaTest:.38,side:2}),C=function(e,t){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`alphabetic`,t&&(r.font=`600 40px 'Barlow Condensed', system-ui`,r.fillText(t.toUpperCase(),128,60,200)),r.font=`800 188px 'Barlow Condensed', system-ui`,r.fillText(e,128,t?214:200,210);let i=new rl(n);return i.anisotropy=4,i}(t.numero,t.corpo===`m`?t.nome:``),w=new q(t.camisa2),T=e.marcas,E=e=>e.toFixed(5),D=r[3];S.onBeforeCompile=e=>{e.uniforms.numTex={value:C},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float rug; attribute float pano; varying float vRug; varying float vPano; varying vec3 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRug = rug; vPano = pano; vRest = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vRug; varying float vPano; varying vec3 vRest; uniform sampler2D numTex;
`+_3).replace(`#include <color_fragment>`,`#include <color_fragment>
        diffuseColor.rgb = pow(vColor.rgb, vec3(2.2)) * tomTx.rgb * 2.0;
        vec2 uN = vec2(0.5 - vRest.x / 0.3, (vRest.y - ${E(T.yO-(t.corpo===`m`?.375:.25))}) / 0.3); float noNum = texture2D(numTex, uN).a * step(abs(uN.x - 0.5), 0.49) * step(abs(uN.y - 0.5), 0.49);
        { vec3 r = vRest; float X = abs(r.x), w = fwidth(r.y) + 0.0008, faixa = 0.0;
          if (vPano > 0.8) {
            float alto = smoothstep(${E(T.barra)}, ${E(T.yO-(t.corpo===`m`?.1:.02))}, r.y + 0.05 * sin(r.x * 9.0)), risco = step(0.5, fract((r.x * 0.8 + r.y) * 26.0)) * smoothstep(0.75, 0.2, alto);
            diffuseColor.rgb *= mix(vec3(${E(w.r)}, ${E(w.g)}, ${E(w.b)}) / max(vec3(${E(r[1].r)}, ${E(r[1].g)}, ${E(r[1].b)}), 0.012), vec3(1.0), alto) * (1.0 - 0.1 * risco);
            if (r.z < 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93), noNum);
            float mg = (X - ${E(T.bracoX)}) * ${E(T.ax)} + (r.y - ${E(T.bracoY)}) * ${E(T.ay)} - ${E(T.manga)};
            ${t.corpo===`m`?`faixa = smoothstep(-0.02 - w, -0.02 + w, mg) * step(${E(T.bracoX)}, X) * step(${E(T.bracoY-.27)}, r.y);
            float c = X * 0.55 + r.y - ${E(T.yO-.14)}; faixa = max(faixa, smoothstep(0.013 + w, 0.013 - w, abs(c)) * step(0.0, r.z) * step(X, ${E(T.bracoX+.02)}));
            faixa = max(faixa, smoothstep(0.004 + w, 0.004 - w, abs(c + 0.027)) * step(0.0, r.z) * step(X, ${E(T.bracoX+.02)}));`:`faixa = smoothstep(${E(T.barra+.02)} + w, ${E(T.barra+.02)} - w, r.y);`}
          } else if (vPano > 0.4 && vPano < 0.6) {
            ${t.corpo===`m`?`faixa = smoothstep(0.017 + w, 0.017 - w, abs(r.z + 0.004)) * step(0.1, X);`:`faixa = smoothstep(${E(T.yS+.022)} + w, ${E(T.yS+.022)} - w, r.y);`}
          }
          ${t.barba?`if (vPano < 0.2 && r.y > ${E(T.boca-.075)} && r.y < ${E(T.boca+.05)}) { float b = smoothstep(${E(T.boca+.024)}, ${E(T.boca+.012)}, r.y - max(0.0, X - 0.05) * 1.1) * smoothstep(${E(T.boca-.07)}, ${E(T.boca-.045)}, r.y) * smoothstep(0.85, 1.15, length(vec2(X / 0.027, (r.y - ${E(T.boca)}) / 0.0105))) * smoothstep(${E(T.olhoZ-.12)}, ${E(T.olhoZ-.08)}, r.z); diffuseColor.rgb *= 1.0 - b * ${E(t.barba)}; }`:``}
          // areia grudada nos pés e nas canelas, mais fraca para cima
          if (vPano < 0.2) { float g = sin(r.x * 190.0 + r.z * 70.0) * sin(r.y * 160.0 + r.x * 60.0) * sin(r.z * 210.0 - r.y * 50.0), s = smoothstep(0.34, 0.02, r.y + g * 0.1); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.45, 0.27), s * 0.55); }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${E(D.r)}, ${E(D.g)}, ${E(D.b)}) * 0.9, faixa); }`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
 vec4 tomTx = texture2D(map, vMapUv); diffuseColor.a = tomTx.a;
#else
 vec4 tomTx = vec4(0.5);
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        if (vPano > 0.4) { float H = dobras(vRest, vPano > 0.8 ? 0.55 : 0.4); vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float dt = dot(px, r1); normal = normalize(abs(dt) * normal - sign(dt) * (dFdx(H) * r1 + dFdy(H) * r2)); }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRug;`).replace(`#include <opaque_fragment>`,`float borda = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0); outgoingLight += borda * diffuseColor.rgb * vec3(0.55, 0.62, 0.8);`+(t.longe?` outgoingLight = outgoingLight * 1.2 + borda * vec3(0.26, 0.28, 0.32);`:``)+`
#include <opaque_fragment>`)},S.customProgramCacheKey=()=>`${t.corpo}${t.detalhe}${t.barba??0}${t.longe?`L`:``}`;let O=new tc(x,S);O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,O.bind(new oc([...this.bones,...this.extra],[...this.J,...[...e.meias,...e.torce].map((t,n)=>this.J[n<e.meias.length?t[1]:t[0]])].map(e=>new ir().makeTranslation(-e.x,-e.y,-e.z))),new ir),this.raiz.add(O),O.name=`atleta`,this.raquete=function(e,t){let n=new si,r=new su;r.moveTo(-.0155,u4),r.lineTo(.0155,u4),r.bezierCurveTo(.026,.112,.082,.158,.111,.222),r.bezierCurveTo(.122,.246,d4,.266,d4,f4),r.bezierCurveTo(d4,.36,.07,l4,0,l4),r.bezierCurveTo(-.07,l4,-.126,.36,-.126,f4),r.bezierCurveTo(-.126,.266,-.122,.246,-.111,.222),r.bezierCurveTo(-.082,.158,-.026,.112,-.0155,u4);for(let e of[1,-1])r.holes.push(p4([[.0065*e,.183],[.083*e,.2],[.066*e,.17],[.0335*e,.139]],.009));r.holes.push(p4([[0,.163],[.0215,.13],[.009,.1],[-.009,.1],[-.0215,.13]],.008));for(let[e,t]of m4()){let n=new ou;n.absellipse(e,t,.0058,.0058,0,Math.PI*2,!0),r.holes.push(n)}let i=new dd(r,{depth:.015000000000000001,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0028,bevelOffset:-.0028,bevelSegments:2,curveSegments:9});i.translate(0,0,-.007500000000000001);let a=i.attributes.position,o=i.attributes.uv;for(let e=0;e<a.count;e++){let t=_4(a.getX(e))/h4;o.setXY(e,a.getZ(e)>0?t:1-t,1-v4(a.getY(e))/g4)}let s=new _s(i,[new ef({map:function(e,t){let n=document.createElement(`canvas`);n.width=h4,n.height=g4;let r=n.getContext(`2d`),i=e=>{let t=new q(e);return t.r*.3+t.g*.6+t.b*.1>.55},a=r.createLinearGradient(0,0,h4*.5,g4);a.addColorStop(0,e[0]),a.addColorStop(.55,e[0]),a.addColorStop(1,e[1]),r.fillStyle=a,r.fillRect(0,0,h4,g4);let o=(e,t,n)=>{r.fillStyle=n,r.beginPath(),r.moveTo(-20,330+e),r.bezierCurveTo(150,170+e,330,110+e,540,60+e),r.lineTo(540,60+e+t),r.bezierCurveTo(330,120+e+t,160,190+e+t,-20,350+e+t),r.fill()};o(-150,74,e[1]),o(-62,13,`#ffffff`),o(265,13,`#ffffff`),o(292,60,i(e[1])?`#10121c`:e[1]),r.save(),r.beginPath(),r.ellipse(_4(0),v4(.291),118,142,0,0,7),r.fillStyle=`#ffffff`,r.fill(),r.beginPath(),r.ellipse(_4(0),v4(.291),109,133,0,0,7),r.clip(),r.fillStyle=`#0c0e1a`,r.fillRect(0,0,h4,g4);for(let e=0;e<g4;e+=10)for(let t=0;t<h4;t+=10)r.fillStyle=(t/10+e/10)%2?`#171a2b`:`#0f1220`,r.fillRect(t,e,10,10);if(r.restore(),t){let e=t.image,n=176*e.height/e.width;r.drawImage(e,_4(0)-88,v4(.291)-n/2,176,n)}let s=new rl(n);return s.colorSpace=lt,s.anisotropy=8,s}(e,t),roughness:.34,metalness:.05}),new ef({color:`#14161f`,roughness:.38,metalness:.25})]);s.castShadow=!0,n.add(s);let c=new pd([[0,-.094],[.0175,-.094],[.0192,-.09],[.0192,-.083],[.0168,-.076],[.0158,-.03],[.0158,.05],[.0165,.078]].map(([e,t])=>new G(e,t)),14),l=c.attributes.position,u=c.attributes.uv;for(let e=0;e<l.count;e++)u.setY(e,(l.getY(e)+.094)/.13);c.scale(1,1,.86);let d=new _s(c,new ef({map:function(){if(y4)return y4;let e=document.createElement(`canvas`);e.width=64,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#f1f1ec`,t.fillRect(0,0,64,256);for(let e=-1;e<9;e++){let n=e*32;for(let[e,r,i]of[[0,3,`#a9aaa8`],[3,5,`#d6d6d1`],[-4,3,`#ffffff`]])t.strokeStyle=i,t.lineWidth=r,t.beginPath(),t.moveTo(-2,n+e+33),t.lineTo(66,n+e-1),t.stroke()}return y4=new rl(e),y4.colorSpace=lt,y4.wrapS=y4.wrapT=pl,y4}(),roughness:.85}));d.castShadow=!0,n.add(d);let f=new _s(new ll(.0178,.0174,.013,14),new ef({color:`#14161f`,roughness:.5}));return f.position.y=.077,f.scale.z=.86,n.add(f),n}(t.raquete,n),this.raquete.scale.setScalar(1.12/this.escala),this.raquete.quaternion.setFromRotationMatrix(new ir().makeBasis(X(0,0,0).crossVectors(X(0,0,1),this.n0),X(0,0,1),this.n0)),this.raquete.position.set(...e.cabo).sub(this.J[10]).addScaledVector(this.n0,.014),this.bones[10].add(this.raquete),this.naMao.set(0,.285*(1.12/this.escala),0).applyQuaternion(this.raquete.quaternion).add(this.raquete.position).addScaledVector(this.n0,-.025),this.r0q=n3(X(0,0,1),this.n0,new cn).invert();let k=(e,t,n)=>n3(this.J[t].clone().sub(this.J[e]),n,new cn).invert(),A=X(0,0,-1),j=X(0,0,1);this.rest=[k(5,6,A),k(6,7,A),k(8,9,A),k(9,10,A),k(11,12,j),k(12,13,j),k(14,15,j),k(15,16,j)]}vai=0;rumo=1;n0=X(.766,-.643,0).normalize();r0q;rest;retrato=!1;reagir(e){this.humor={t:0,bom:e}}impulso(){this.split>.55&&(this.split=0)}neutro(){this.humor=null}ik(e,t,n,r){let i=this.P[e],a=this.J[e+1].distanceTo(this.J[e]),o=this.J[e+2].distanceTo(this.J[e+1]),s=t.clone().sub(i),c=s.length(),l=(a+o)*.996;c>l&&(s.multiplyScalar(l/c),c=l),c=Math.max(c,.12),s.normalize();let u=(a*a+c*c-o*o)/(2*a*c),d=Math.sqrt(Math.max(0,1-u*u)),f=n.clone().addScaledVector(s,-n.dot(s)).normalize(),p=i.clone().addScaledVector(s,u*a).addScaledVector(f,d*a),m=i.clone().addScaledVector(s,c);this.P[e+1].copy(p),this.P[e+2].copy(m),n3(p.clone().sub(i),f,this.W[e]).multiply(this.rest[r]),n3(m.clone().sub(p),f,this.W[e+1]).multiply(this.rest[r+1])}fk(e){let t=this.pais[e];this.P[e].copy(this.J[e]).sub(this.J[t]).applyQuaternion(this.W[t]).add(this.P[t])}atualizar(e,t,n,r,i,a,o){let s=e.jog[t],c=e=>1-Math.exp(-a*e),l=c(14),u=s.s>0?Math.PI:0,d=this.escala,f=Math.cos(u),p=e=>X((e.x-n)*f,e.y,(e.z-r)*f).divideScalar(d),m=X(s.vx*f,0,s.vz*f).divideScalar(d);if(a>0){let e=m.clone().sub(this.vCru).divideScalar(a).clampLength(0,14);this.acel.lerp(e,c(9)),this.vCru.copy(m)}this.vLoc.lerp(m,l);let h=this.vLoc.length(),g=w4(h,.25,1.4),_=h>.05?this.vLoc.clone().divideScalar(h):X(),v=Math.hypot(n-this.raizAnt.x,r-this.raizAnt.z)>.8||!this.comecou,y=X((n-this.raizAnt.x)*f,0,(r-this.raizAnt.z)*f).divideScalar(d);this.raizAnt.set(n,0,r);let b=h>1.4?sn.clamp(Math.atan2(this.vLoc.x,Math.max(.6,this.vLoc.z+1.9)),-1.05,1.05)*w4(h,1.4,3.2):0;this.yaw+=(b-this.yaw)*c(9),this.raiz.position.set(n,0,r),this.raiz.rotation.y=u;let x=s.raquetada,S=s.ultimo,C=S?o-S.t:9,w=e.placar.sacador===t,T=e.fase===`saque`&&w&&e.lance>=0,E=C>=0&&C<f3&&!!S.acertou,D=null,O=0,k=0,A=null;if(E)D=p(S.bola),S!==this.ultVisto&&(this.ultVisto=S,this.mao=a3(S.mao,S.tipo,S.bola.y,D.x,S.saque),this.saida.set(e.bola.v.x*f,e.bola.v.y,e.bola.v.z*f).normalize(),this.cai=!!S.cai,this.cai&&this.dirCai.set(D.x,0,D.z).normalize()),O=1;else if(T)this.mao=`saque`,k=1,x&&(D=p({x:s.x+s.s*.2,y:m3+h3*(x.tCont-e.lance)-4.905*(x.tCont-e.lance)**2,z:s.z-s.s*.38}));else if(e.fase===`jogo`&&e.ultimoGolpe!==t&&s.plano){let t=s.plano;A=p(t.bola),(this.wPrep<.3||x&&this.cmd!==x.tCmd)&&(this.mao=a3(t.mao,x?x.g.tipo:null,t.bola.y,x?A.x:(t.bola.x-t.x)*f));let n=this.mao===`smash`||this.mao===`gancho`?.85:.6;if(k=w4(1-(t.tc-o-.13)/n),x){let n=this.bolaEm(e,x.tCont),r=this.bolaEm(e,o);D=p(n&&r?{x:n.x+i.x-r.x,y:Math.max(.06,n.y+i.y-r.y),z:n.z+i.z-r.z}:t.bola),k=1,this.cmd!==x.tCmd&&(this.mao=a3(t.mao,x.g.tipo,D.y*d,D.x))}}if(x&&D&&!E){let e=sn.clamp(x.tCont-x.tCmd,.03,.15);O=sn.clamp(1-(x.tCont-o)/e,0,1),this.cmd!==x.tCmd&&O>0&&(this.cmd=x.tCmd,this.de.h.copy(this.hD),this.de.q.copy(this.rq),this.de.g=this.giroA,this.de.i=this.inclA,this.de.b=this.giroB,this.cai=!1,this.voo=0);let t=x.tCont-o,n=D.x-m.x*t,r=D.z-m.z*t;!this.cai&&!T&&this.mao!==`gancho`&&D.y*d<1.18&&Math.hypot(n,r)*d>1.33&&(this.cai=!0,this.dirCai.set(D.x,0,D.z).normalize())}this.wPrep=E?1:this.wPrep+(k-this.wPrep)*c(k>this.wPrep?13:6),this.humor&&(this.humor.t+=a,this.humor.t>2.4&&(this.humor=null));let j=i3[this.mao],ee=this.humor?w4(this.humor.t,.15,.5)*(1-w4(this.humor.t,2,2.4)):0,M=this.mao===`smash`||this.mao===`saque`,N=this.mao.startsWith(`bloqueio`)||this.mao.startsWith(`curta`),te=e.fase===`preparar`||e.fase===`fim`||e.fase===`acabou`?1:e.fase===`saque`&&!T?.35:this.retrato?1.25:0,ne=1-te*.75,P=this.wPrep,F=e=>({h:X(...e.h),q:n3(X(...e.a),X(...e.n),new cn),e:X(...e.e),g:e.giro,i:e.incl}),re=F(r3),I=(e,t)=>{if(t<=0)return;let n=F(e);re.h.lerp(n.h,t),re.q.slerp(n.q,t),re.e.lerp(n.e,t),re.g+=(n.g-re.g)*t,re.i+=(n.i-re.i)*t};I(d3,Math.max(Math.min(1,te)*.9,w4(h,2.2,3.6)*.45*(1-P)));let ie=e.fase===`jogo`?s.aposta||(o<s.virada?s.leu:0):0;if(this.vai+=(+!!ie-this.vai)*c(ie?11:6),ie&&(this.rumo=ie),I(this.rumo===1?l3:u3,this.vai*(1-P*.8)),I(j.prep,P),this.retrato&&I(s3,1),j.arma){let t=T?e.lance>0?.7-(o-e.lance):1:s.plano?s.plano.tc-o:1;I(j.arma,P*w4(.52-t,0,.32))}if((this.mao===`smash`||this.mao===`gancho`)&&A&&O<.5){let e=X(.17,1.42,.02),t=p(i).sub(e).normalize();t.y>.2&&re.e.lerp(e.addScaledVector(t,.56),P*.85)}ee>0&&I(this.humor.bom?o3:c3,ee);let L=!1,ae=n3(X(...j.bate.a),X(...j.bate.n),new cn),oe=D?D.clone().sub(this.naMao.clone().applyQuaternion(ae.clone().multiply(this.r0q))):null,se=re.g*.42;if(oe&&O>0&&!E){let e=O**1.55,t=Math.sin(Math.PI*e);L=!0,this.hD.lerpVectors(this.de.h,oe,e),M?(this.hD.y+=t*.08,this.hD.z-=t*.1):this.mao.startsWith(`lob`)?(this.hD.y-=t*.34,this.hD.z-=t*.12):this.mao.startsWith(`curta`)?(this.hD.y+=t*.13,this.hD.z-=t*.08):this.hD.z-=t*.05,this.rq.slerpQuaternions(this.de.q,ae,O**2.1),this.giroA=this.de.g+(j.bate.giro-this.de.g)*w4(O,0,.92),this.inclA=this.de.i+(j.bate.incl-this.de.i)*O,se=this.de.b+(j.bate.giro*.55-this.de.b)*w4(O,0,.6),this.giroB=se,this.hE.lerp(X(...j.bate.e),c(20))}else if(E){let e=1-(1-Math.min(1,Math.max(0,C-.01)/(N?.2:.3)))**2.3,t=F(j.fim);L=!0,t.h.add(this.desl);let n=oe.clone().addScaledVector(this.saida,N?.1:M?.34:.42);this.cai&&(t.h.copy(oe).addScaledVector(this.dirCai,.5),t.h.y=.16,n.copy(oe)),this.hD.copy(oe).multiplyScalar((1-e)**2).addScaledVector(n,2*e*(1-e)).addScaledVector(t.h,e*e),this.rq.slerpQuaternions(ae,t.q,this.cai?e*.2:w4(e)),this.giroA=j.bate.giro+(j.fim.giro-j.bate.giro)*w4(e),this.inclA=j.bate.incl+(j.fim.incl-j.bate.incl)*w4(e),se=j.bate.giro*.55+(j.fim.giro*.6-j.bate.giro*.55)*w4(e),this.giroB=se,this.hE.lerp(re.e.lerp(t.e,.8),c(12))}else{let e=c(C<1.1?8:15);this.hD.lerp(re.h.add(this.cai?this.desl:X()),e),this.rq.slerp(re.q,e),this.giroA+=(re.g-this.giroA)*e,this.inclA+=(re.i-this.inclA)*c(11),this.giroB+=(se-this.giroB)*c(11),this.hE.lerp(re.e,c(12))}let R=this.cai&&(x&&O>0&&!E||C<1.15),ce=R?E||!x?Math.min(1,this.voo+C*9)*(1-w4(C,.55,1)):w4(O):0;x&&!E&&(this.voo=ce),!R&&C>1.15&&!x&&(this.cai=!1);let le=R&&(!x||E)?w4(C,.03,.17)*(1-w4(C,.5,.95)):0,ue=R&&!x?w4(C,.42,.62)*(1-w4(C,.85,1.05)):0,de=0;if(A&&!E&&!T&&this.mao!==`gancho`){let e=s.plano,t=Math.max(0,e.tc-o),n=A.x-m.x*t,r=A.z-m.z*t,i=Math.hypot(n,r)*d;e.bola.y<1.3&&t<.3&&(de=w4(i,1.05,1.45)*w4(.3-t,0,.22),this.cai||this.dirCai.set(A.x,0,A.z).normalize())}this.pre+=(de-this.pre)*c(de>this.pre?22:9);let fe=Math.max(ce,this.pre*.5),pe=(E&&M?w4(C,.16,.26)*(1-w4(C,.32,.4))*.75:0)+({baixo:1,baixoE:1,leque:.9,lob:1,lobE:1,curta:.6,curtaE:.6,smash:.55,saque:.3,gancho:.25,bloqueio:.2,bloqueioE:.2}[this.mao]??.12)*P*(E?this.mao.startsWith(`curta`)?Math.max(0,1-Math.max(0,C-.22)/.25):Math.max(0,1-C/(this.mao.startsWith(`lob`)?.16:.3)):1);this.baixa+=(pe-this.baixa)*c(12);let me=M||this.mao===`gancho`,he=me&&D&&!R?E?Math.max(0,1-C/.16):w4(O,.1,1):0,ge=0;me&&D&&O>0&&!R&&(E||(this.salto=this.mao===`smash`?.2:this.mao===`saque`?.1:.04),ge=E?this.salto*Math.max(0,1-(C/p3)**2):this.salto*(1-(1-O)**2)),this.pulo=ge;let _e=e.jog[+(t===0)].raquetada;_e&&e.fase===`jogo`&&_e.tCont-o<.16&&this.impulso(),this.split+=a;let ve=this.split<.34&&e.fase===`jogo`&&!R?Math.sin(this.split/.34*Math.PI)*.06:0,ye=this.humor?.bom?Math.abs(Math.sin(this.humor.t*7.5))*.13*ee:0,be=this.pulo>.015||R;L&&O>0&&!E||(R&&!x?(this.desl.sub(y),C>.55&&this.desl.multiplyScalar(1-c(5))):this.desl.multiplyScalar(1-c(E?3.5:6))),this.pisou=[!1,!1],v&&(this.comecou=!0,this.desl.set(0,0,0)),this.passos(a,o,n,r,f,{vel:h,anda:g,dir:_,ativo:ne,w:P,noAr:be&&!(R&&C>.6&&!x),sacador:w&&(e.fase===`saque`||e.fase===`preparar`),jogando:e.fase===`jogo`,alcanca:A??(E?D:null),novo:v});let xe=Math.sin(o*2.1+t*2)*.006,Se=this.balanco(),Ce=(e,t,n)=>new cn().setFromEuler(new mr(e,t,n,`YXZ`)),we=(e,t)=>{let n=Math.hypot(e,t);return n<1e-5?new cn:new cn().setFromAxisAngle(X(t/n,0,-e/n),n)},Te=this.acel.x*.017+_.x*w4(h,1.5,3.6)*.07,Ee=this.acel.z*.017+_.z*w4(h,1.5,3.6)*.13,et=this.J[8].distanceTo(this.J[9])+this.J[9].distanceTo(this.J[10]),tt=this.J[11].distanceTo(this.J[12])+this.J[12].distanceTo(this.J[13]),nt=0,rt=this.P[0],it=this.J[0].y-(.085*ne+.03*g+this.baixa*.2+P*.03)*(1-he)+xe+this.pulo+ye+ve+Se*.028*g-this.pre*.1*(1-ce),at=this.hD.clone();L||(at.y+=(it-this.J[0].y)*.7,at.z-=this.peso()*.09*g*(1-P));let z=this.pes.map(e=>p({x:e.x,y:e.y,z:e.z})),ot=this.yaw*(1-P*.75);for(let e=0;e<(L?7:2);e++){let e=this.desl.x,t=this.desl.z,n=Math.hypot(e,t),r=n>.01?e/n*Math.min(.5,n*.75):0,i=n>.01?t/n*Math.min(.4,n*.6):0;if(rt.set(this.J[0].x+e,it+nt,this.J[0].z+t-.05*ne-this.inclA*.1),ce>0)rt.y+=((E||!x?.52-le*.36+ue*.16:.6)-rt.y)*ce;else if(!be)for(let e of[0,1]){if(this.pes[e].u<1)continue;let t=e?14:11,n=this.J[t].x-this.J[0].x,r=Math.hypot(rt.x+n-z[e].x,rt.z-z[e].z),i=Math.sqrt(Math.max(.05,(tt*.985)**2-Math.min(r,tt*.9)**2))+this.J[t+2].y+this.calcanhar(r)-(this.J[t].y-this.J[0].y);rt.y>i&&(rt.y=i)}let a=fe*1.18,o=(e,t)=>we((r+Te+this.dirCai.x*a)*e,(i+Ee+this.inclA*t+this.dirCai.z*a)*e),s=this.giroA*(1-ce*.6);this.W[0].copy(o(.42,.75)).multiply(Ce(0,ot+this.giroB*(1-ce*.6)+this.peso()*.12*g,0)),this.fk(1),this.W[1].copy(o(.75,.95)).multiply(Ce(0,ot*.85+this.giroB*.4+s*.6,0)),this.fk(2),this.W[2].copy(o(1,1)).multiply(Ce(0,ot*.6+s-this.peso()*.1*g,0));for(let e of[3,5,8])this.fk(e);if(!L)continue;let c=at.clone().sub(this.P[8]),l=c.length()-et*.985;if(l<=.001||(c.setLength(l*1.12),E&&C>.05))break;let u=this.cai?1.5:.75;this.desl.x+=c.x,this.desl.z+=c.z,this.desl.length()>u&&this.desl.setLength(u),c.y>0&&(be||D.y>2)&&!this.cai?(nt=Math.min(.5,nt+c.y),me&&(this.salto=Math.min(.5,this.salto+c.y))):c.y<0&&(nt=Math.max(-.45,nt+c.y))}E&&C<=.05?this.sobra=nt:nt===0&&(this.sobra*=1-c(9));let st=p(i).sub(this.P[3]),ct=this.humor&&!this.humor.bom?ee:0,B=sn.clamp(Math.atan2(st.x,Math.max(.2,st.z)),-1.1,1.1),lt=sn.clamp(-Math.atan2(st.y-.1,Math.hypot(st.x,st.z)+.2),-.75,.45);this.olha.x+=((ct?.55:lt)-this.olha.x)*l*.7,this.olha.y+=((ct?0:B)-this.olha.y)*l*.7;let ut=Ce(this.olha.x,this.olha.y,ct?Math.sin(o*5)*.05:0);this.W[3].copy(this.W[2]).slerp(Ce(this.olha.x,this.olha.y,0),.5),this.fk(4),this.W[4].copy(ut).slerp(this.W[2],ce*.45);for(let e of[0,1]){let t=e?14:11,i=e?-1:1,a=this.pes[e],o=z[e].clone(),s=a.ponta,c=a.yaw-u;if(o.y+=this.J[t+2].y,ce>0){let t=this.dirCai.clone().multiplyScalar(-.74+(e?0:.14)+ue*.5),a=rt.clone().add(t).add(X(i*.12,0,0));a.y=Math.max(.09,.34-le*.25+(e?.1:0)*(1-le)),o.lerp(a,ce),s=s*(1-ce)+1.1*ce,c=Math.atan2(this.dirCai.x,this.dirCai.z)*ce*.6,this.solta(e,n+o.x*f*d,r+o.z*f*d,u+c)}else if(be){let a=E?.45+.55*w4(C,0,.18):w4(O,.25,1)*.45,c=w4(this.pulo,.01,.07),l=X(this.J[t].x+rt.x-this.J[0].x+i*.05,0,rt.z);this.mao===`smash`?e?(l.z+=.42-a*.86,l.y=.42*(1-w4(a,0,.8))+.16*w4(a,.5,1)):(l.z+=-.12+a*.34,l.y=.05+.08*Math.sin(a*Math.PI)):(l.z+=-.1-(e?.1:0)+a*(e?-.12:.26),l.y=.03+(e?a*.12:0)),l.y+=this.pulo+this.J[t+2].y,o.lerp(l,c),s=.85*c*(e||a<.6?1:1-w4(a,.6,1)),this.solta(e,n+o.x*f*d,r+o.z*f*d,u+this.yaw+i*.2)}else if(a.u>=1){this.fk(t);let e=Math.hypot(this.P[t].x-o.x,this.P[t].z-o.z),n=(this.P[t].x-o.x)*Math.sin(c)+(this.P[t].z-o.z)*Math.cos(c)>0?this.calcanhar(e):0;o.y+=n,s=n*5.5}ye&&(o.y+=ye*.8),o.y+=ve;let l=X(i*.15+Math.sin(c)*.8,.05,1).addScaledVector(this.dirCai,ce*-.4);this.fk(t),this.ik(t,o,l,e?6:4);for(let n=0;n<5&&this.P[t+1].y<.05;n++)l.y+=.5,this.ik(t,o,l,e?6:4);this.W[t+2].copy(Ce(s,c,0)),this.peMundo[e].set(n+this.P[t+2].x*f*d,0,r+this.P[t+2].z*f*d)}let V=M&&!E?X(-.95,.25-O*.5,-.25):this.mao===`gancho`&&P>.5?X(-.6,.1,-.8):X(-.75,-.7,-.35);if(!L&&ot){let e=Math.cos(ot*(1-P)),t=Math.sin(ot*(1-P)),n=at.x,r=at.z;at.x=n*e+r*t,at.z=-n*t+r*e}L||at.add(this.desl),le>0&&!L&&(at.y=Math.max(.1,at.y*(1-le))),this.ik(8,at,V,2),this.W[10].copy(this.rq).multiply(this.r0q),!L&&P<1&&this.W[10].premultiply(Ce(0,ot*(1-P),0));let H=this.hE.clone();{let e=Math.cos(ot),t=Math.sin(ot),n=H.x,r=H.z;H.x=n*e+r*t,H.z=-n*t+r*e}if(H.y+=rt.y-this.J[0].y+.04,H.z+=this.peso()*.2*g*(1-P),H.add(this.desl),ce>0){let e=X(this.P[5].x+this.dirCai.x*.2+.18,.06,this.P[5].z+this.dirCai.z*.2+.12);H.lerp(e,Math.max(le,ce*.6))}if(e.fase===`preparar`&&w||e.fase===`saque`&&w){let t=p(e.lance<0||o-e.lance<.16?i:{x:s.x-s.s*.12,y:1.95-Math.max(0,o-e.lance-vy+.1)*2.5,z:s.z-s.s*.42});t.y-=.03,H.lerp(t.addScaledVector(X(0,-.8,-.35).normalize(),.075),e.fase===`preparar`?w4(e.tFase,.1,.5):1),this.hE.copy(H).sub(this.desl)}this.ik(5,H,X(.7,-.75,-.3),0),this.W[7].copy(this.W[6]),this.bones[0].position.copy(this.P[0]);let dt=new cn;for(let e=0;e<this.bones.length;e++){let t=this.pais[e];t<0?this.bones[e].quaternion.copy(this.W[e]):this.bones[e].quaternion.copy(dt.copy(this.W[t]).invert().multiply(this.W[e]))}this.meias.forEach(([e,t],n)=>{this.extra[n].position.copy(this.P[t]),this.extra[n].quaternion.slerpQuaternions(this.W[e],this.W[t],.5)}),this.torce.forEach(([e,t],n)=>{let r=this.extra[this.meias.length+n],i=this.J[t].clone().sub(this.J[e]).normalize(),a=dt.copy(this.W[e]).invert().multiply(this.W[t]),o=a.x*i.x+a.y*i.y+a.z*i.z,s=Math.hypot(o,a.w)||1;r.position.copy(this.P[e]),r.quaternion.copy(this.W[e]).multiply(new cn(i.x*o/s,i.y*o/s,i.z*o/s,a.w/s))})}bolaEm(e,t){let n=e.traj,r=e.queda;if(!r||n.length<2)return null;let i=n[n.length-1].t/Math.max(.01,r.t-e.tTraj),a=(t-e.tTraj)*i,o=1;for(;o<n.length-1&&n[o].t<a;)o++;let s=n[o-1],c=n[o],l=sn.clamp((a-s.t)/Math.max(1e-4,c.t-s.t),0,1);return{x:s.x+(c.x-s.x)*l,y:s.y+(c.y-s.y)*l,z:s.z+(c.z-s.z)*l}}peso(){let e=this.pes[0],t=this.pes[1];return(e.u<1?Math.sin((e.u-.5)*Math.PI):0)-(t.u<1?Math.sin((t.u-.5)*Math.PI):0)}balanco(){let e=Math.min(this.pes[0].u,this.pes[1].u);return e<1?Math.sin(e*Math.PI)-.5:-.5}calcanhar(e){return w4(e,.3,.72)*.13}solta(e,t,n,r){let i=this.pes[e];i.x=i.dx=i.px=t,i.z=i.dz=i.pz=n,i.y=0,i.yaw=i.dyaw=r,i.u=1,i.ponta=0,i.ar=!0}passos(e,t,n,r,i,a){let o=this.escala,s=a.alcanca?Math.sign(a.alcanca.x)||1:0,c=a.alcanca?sn.clamp(Math.hypot(a.alcanca.x,a.alcanca.z)-.62,0,.55)*a.w:0,l=i<0?Math.PI:0,u=(e,t)=>{let u=e?-1:1,d=this.mao===`saque`&&a.sacador?.12:.105+(.115*a.ativo+this.baixa*.1+a.w*.05)*(1-a.anda*.8),f=this.mao.endsWith(`E`)||this.mao===`esquerda`?e?.17:-.12:e?-.15:.18,p=X(u*d,0,-.03+(a.sacador?e?-.15:.1:f*a.w*(1-a.anda)));c>0&&u===s&&a.alcanca&&p.add(X(a.alcanca.x,0,a.alcanca.z).setLength(c*.95));let m=Math.sin(this.yaw*.8),h=Math.cos(this.yaw*.8),g=p.x*h+p.z*m,_=-p.x*m+p.z*h;return p.set(g+this.desl.x*.65,0,_+this.desl.z*.65).addScaledVector(this.vLoc,t),{x:n+p.x*i*o,z:r+p.z*i*o,yaw:l+this.yaw*.9+u*.24}};if(a.novo){for(let e of[0,1]){let t=u(e,0);this.solta(e,t.x,t.z,t.yaw),this.pes[e].ar=!1}return}if(a.noAr)return;let d=sn.clamp(.29-.034*a.vel,.16,.27),f=sn.clamp(.36-.05*a.vel,.17,.32),p=[0,0];for(let n of[0,1]){let r=this.pes[n];if(r.ar&&(r.ar=!1,this.pisou[n]=!0),r.u<1){if(r.u=Math.min(1,r.u+e/r.dur),r.u<.72){let e=u(n,(1-r.u)*r.dur+f*.5);r.px=e.x,r.pz=e.z,r.pyaw=e.yaw}let i=w4(r.u);r.x=r.dx+(r.px-r.dx)*i,r.z=r.dz+(r.pz-r.dz)*i,r.yaw=r.dyaw+(r.pyaw-r.dyaw)*i,r.y=Math.sin(Math.PI*r.u**.85)*(.07+.045*a.vel),r.ponta=Math.sin(r.u*Math.PI*1.15)*.75*(.35+a.anda*.65),r.u>=1&&(r.y=0,r.ponta=0,r.desde=t,a.vel>.8||r.andou>.25)&&(this.pisou[n]=!0)}else{let e=u(n,0);p[n]=Math.hypot(e.x-r.x,e.z-r.z)}}let m=p[0]>p[1]?0:1,h=this.pes[+!m],g=this.pes[m],_=.13+.14*a.anda+(a.w>.8&&!a.anda?.1:0),v=h.u>=1||a.vel>1.8&&h.u>.8,y=a.jogando&&a.w<.3&&t-Math.max(g.desde,h.desde)>.34&&h.u>=1;if(g.u>=1&&(p[m]>_&&v||p[m]>.62||y)){let e=y&&p[m]<=_?this.pes[0].desde<this.pes[1].desde?0:1:m,t=this.pes[e],n=u(e,d+f*.5);t.u=0,t.dur=d,t.dx=t.x,t.dz=t.z,t.dyaw=t.yaw,t.px=n.x,t.pz=n.z,t.pyaw=n.yaw,t.andou=Math.hypot(n.x-t.x,n.z-t.z)}}};function y3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=b3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=b3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function b3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ca(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var x3=`./`,S3,C3=new Map;async function w3(){return S3=await(await fetch(`${x3}patrocinadores.json`)).json()}var T3=e=>{let[t,n]=e.split(`/`),r=S3.marcas[t]?.[n];return r&&typeof r==`object`?r:{texto:`TURBO GAMES`,fundo:`#000020`}};async function E3(e,t,n,r,i,a,o=!0){let s=T3(t),c=s.imagem?await function(e){let t=C3.get(e);return t||(t=new Promise(t=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>{console.warn(`Logo não encontrado:`,e),t(null)},n.src=`${x3}marcas/${e}`}),C3.set(e,t)),t}(s.imagem):null,l=s.margem??.14;if(o&&(e.fillStyle=s.fundo,e.fillRect(n,r,i,a)),c){let t=Math.min(i*(1-l)/c.width,a*(1-l*1.6)/c.height);e.imageSmoothingQuality=`high`,e.drawImage(c,n+(i-c.width*t)/2,r+(a-c.height*t)/2,c.width*t,c.height*t)}else e.fillStyle=`#fff`,e.font=`700 ${a*.3}px system-ui`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(s.texto??S3.marcas[t.split(`/`)[0]]?.nome??``,n+i/2,r+a/2,i*.86)}async function e6(e,t,n,r=!1){let i=document.createElement(`canvas`);i.width=t,i.height=n,await E3(i.getContext(`2d`),e,0,0,t,n,!r);let a=new rl(i);return a.colorSpace=lt,a.anisotropy=8,a}var t6=(e,t=.94)=>new Eo({map:e,toneMapped:!1,color:new q(t,t,t)});function n6(e,t,n){let r=new Float32Array(e*e),i=n,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;for(let[n,i]of t){let t=Float32Array.from({length:n*n},a);for(let a=0;a<e;a++){let o=a/e*n,s=o|0,c=o-s,l=c*c*(3-2*c),u=s*n,d=(s+1)%n*n;for(let o=0;o<e;o++){let s=o/e*n,c=s|0,f=s-c,p=f*f*(3-2*f),m=(c+1)%n,h=t[u+c]+(t[u+m]-t[u+c])*p,g=t[d+c]+(t[d+m]-t[d+c])*p;r[a*e+o]+=(h+(g-h)*l-.5)*i}}}return r}var r6=new K(-.74,.5,-.24).normalize(),i6=`float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}`,a6=`vec3 ceu(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(1.5,.62,.26),vec3(1.15,.50,.42),smoothstep(0.,.035,h));c=mix(c,vec3(.42,.46,.82),smoothstep(.015,.085,h));c=mix(c,vec3(.12,.34,.80),smoothstep(.06,.2,h));c=mix(c,vec3(.05,.19,.55),smoothstep(.2,.7,h));float s=max(dot(normalize(vec3(d.x,max(d.y,0.),d.z)),normalize(vec3(-.30,.07,-.95))),0.);c+=vec3(1.,.52,.18)*(.55*pow(s,10.)+.8*pow(s,90.));return c;}`,o6=class{lista=[];add(e,t,n,r=[0,0,0],i=1){let a=e;a.index&&(a=a.toNonIndexed()),a.deleteAttribute(`uv`),a.applyMatrix4(new ir().compose(new K(...n),new cn().setFromEuler(new mr(...r)),new K(1,1,1)));let o=a.attributes.position.count,s=new q(t),c=new Float32Array(o*3);for(let e=0;e<o;e++){let t=.62+.38*Math.min(1,Math.max(0,a.attributes.position.getY(e)/.9));c.set([s.r*t,s.g*t,s.b*t],e*3)}a.setAttribute(`color`,new Ca(c,3)),this.lista.push(a)}caixa(e,t,n,r,i,a,o,s=0){this.add(new sl(e,t,n),r,[i,a,o],[0,s,0])}tubo(e,t,n,r,i,a,o=[0,0,0]){this.add(new ll(e,e,t,8),n,[r,i,a],o)}fechar(){let e=new _s(y3(this.lista),new ef({vertexColors:!0,roughness:.75}));return e.castShadow=!1,e.receiveShadow=!0,e}};async function s6(e,t,n){let r=new si,i=e.largura/2,a=t.arena,o={value:0},c={value:0},u={value:new K(0,1,0)},d=new yp(`#ffc582`,5.2);d.position.copy(r6).multiplyScalar(26),d.castShadow=!0,d.shadow.mapSize.setScalar(n===`baixa`?1024:2048);let f=d.shadow.camera;f.left=-9,f.right=9,f.top=10,f.bottom=-10,f.near=4,f.far=48,d.shadow.bias=-4e-4,d.shadow.normalBias=.02,d.shadow.radius=2.2,r.add(d,d.target);let p=function(){let e=new Td({side:1,depthWrite:!1,fog:!1,uniforms:{t:{value:0}},vertexShader:`varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 d; uniform float t; ${i6} ${a6} void main(){ vec3 n=normalize(d); vec3 c=ceu(n); if(n.y>.01){ vec2 q=n.xz/(n.y+.12); float f=fb(q*1.5+t*.006); float nu=smoothstep(.47,.78,f)*smoothstep(.02,.14,n.y); float lu=smoothstep(.45,.75,fb(q*1.5+t*.006+vec2(-.12,.1))); c=mix(c,mix(vec3(1.35,1.02,.78),vec3(.62,.50,.60),lu*.75),nu*.85);} gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});e.fragmentShader=e.fragmentShader.replace(`gl_FragColor=vec4(c,1.); #include`,`gl_FragColor=vec4(c,1.);
#include`);let t=new _s(new _d(1,24,16),e);return t.frustumCulled=!1,t.renderOrder=-10,t}();r.add(p);let{cor:m,normal:h}=function(e){let t=e/1024,n=n6(e,[[5,1.1],[12,1],[28,.7],[64,.42],[150,.22]],7),r=n6(e,[[512,1]],91),i=n6(e,[[4,1],[9,.6]],17),a=5,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;for(let r=0;r<1150;r++){let r=o()*e,i=o()*e,a=o()*6.28,s=(8+o()*o()*21)*t,c=(.25+o()*.75)*(s/24/t),l=Math.cos(a),u=Math.sin(a),d=1+o()*.9,f=(o()-.5)*.9,p=Math.ceil(s*1.9*d);for(let t=-p;t<=p;t++)for(let a=-p;a<=p;a++){let o=(a*l+t*u)/s,p=(-a*u+t*l)/s,m=o/d,h=(p+f*o*o*.3)*1.25,g=m*m+h*h;if(g<4){let o=(Math.floor(i+t)+e)%e*e+(Math.floor(r+a)+e)%e;n[o]=n[o]*(1-.3*Math.exp(-g*2.4))-c*Math.exp(-g*1.9)*(1+.5*m)+c*.3*Math.exp(-((g-1.9)**2)*1.6)*(1+.8*m)}}}let c=new Float32Array(e*e),u=Math.round(14*t);{let t=new Float32Array(e*e);for(let r=0;r<e;r++){let i=0;for(let t=-u;t<=u;t++)i+=n[r*e+(t+e)%e];for(let a=0;a<e;a++)t[r*e+a]=i,i+=n[r*e+(a+u+1)%e]-n[r*e+(a-u+e)%e]}for(let r=0;r<e;r++){let i=0;for(let n=-u;n<=u;n++)i+=t[(n+e)%e*e+r];for(let a=0;a<e;a++)c[a*e+r]=n[a*e+r]-i/(2*u+1)**2,i+=t[(a+u+1)%e*e+r]-t[(a-u+e)%e*e+r]}}let d=new Uint8Array(e*e*4),f=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let a=0;a<e;a++){let o=t*e+a,s=n[t*e+(a+1)%e]-n[t*e+(a+e-1)%e]+r[o]*.1,l=n[(t+1)%e*e+a]-n[(t+e-1)%e*e+a]+r[(o+77)%(e*e)]*.1,u=Math.hypot(s*7,l*7,1);f.set([128-s*7/u*127,128-l*7/u*127,128+127/u,255],o*4);let p=Math.max(-1,Math.min(.5,c[o]*.9)),m=.95+p*.17+r[o]*.15+i[o]*.05;d.set([Math.min(255,234*m),Math.min(255,211*m*(1+p*.05)),Math.min(255,180*m*(1+p*.12+i[o]*.05)),255],o*4)}let p=(t,n)=>{let r=new rc(t,e,e);return r.wrapS=r.wrapT=pl,r.magFilter=s,r.minFilter=l,r.generateMipmaps=!0,r.anisotropy=8,n&&(r.colorSpace=lt),r.needsUpdate=!0,r};return{cor:p(d,!0),normal:p(f,!1)}}(n===`alta`?1024:512),g=new ef({map:m,normalMap:h,roughness:.96,normalScale:new G(.62,.62)});g.onBeforeCompile=e=>{e.uniforms.sombraCoq={value:g.userData.sp},e.uniforms.rel=o,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D sombraCoq; uniform float rel; ${i6}`).replace(`#include <map_fragment>`,`vec4 a1=texture2D(map,vMapUv), a2=texture2D(map,vMapUv*.237+.37); diffuseColor.rgb*=mix(a1.rgb,a2.rgb,.3);
        float mc=fb(vW.xz*.42); diffuseColor.rgb*=.90+.2*mc;
        float qd=smoothstep(.0,.5,max(abs(vW.x)-${(i+.5).toFixed(2)},abs(vW.z)-8.6)); diffuseColor.rgb*=mix(vec3(1.05,1.03,1.),vec3(.93,.91,.90),qd);
        { vec2 u=vec2((vW.x+6.6)/6.6,(vW.z-1.2)/8.6); u+=.006*sin(rel*.8+u.yx*7.); vec2 u2=vec2((vW.x-2.9)/8.,(vW.z+9.)/9.)+.006*sin(rel*.7+u.yx*6.); vec2 q1=min(u,1.-u),q2=min(u2,1.-u2); float sc=max(texture2D(sombraCoq,u).a*smoothstep(.01,.14,min(q1.x,q1.y)),texture2D(sombraCoq,u2).a*smoothstep(.01,.14,min(q2.x,q2.y))); diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.60,.74),sc); }
        float molhada=smoothstep(-20.5,-25.5,vW.z+1.6*sin(vW.x*.2)); diffuseColor.rgb*=mix(vec3(1.),vec3(.60,.57,.56),molhada);`)};let _=new md(90,70),v=_.attributes.uv;for(let e=0;e<v.count;e++)v.setXY(e,v.getX(e)*90/6.7,v.getY(e)*70/6.7);let y=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=23,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;t.strokeStyle=t.fillStyle=`#000`,t.lineCap=`round`;for(let[e,n,i]of[[285,175,1],[170,350,.72]]){t.lineWidth=15*i,t.globalAlpha=.8,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(e-90,n-30,-10,n-120*i),t.stroke();for(let a=0;a<12;a++){let o=a/12*6.28+r()*.35,s=(125+r()*45)*i,c=Math.cos(o),l=Math.sin(o),u=(r()-.5)*.9;for(let r=3;r<26;r++){let a=r/26,o=e+(c-l*u*a)*s*a,d=n+(l+c*u*a)*s*a,f=34*i*Math.sin(Math.PI*Math.min(1,.12+a*.9));for(let e of[1,-1])t.lineWidth=4.6*i,t.beginPath(),t.moveTo(o,d),t.lineTo(o-l*e*f+c*f*.8,d+c*e*f+l*f*.8),t.stroke()}}}let i=document.createElement(`canvas`);i.width=i.height=256;let a=i.getContext(`2d`);for(let[t,n]of[[0,0],[1.4,0],[-1.4,0],[0,1.4],[0,-1.4],[1,1],[-1,-1],[1,-1],[-1,1]])a.globalAlpha=.2,a.drawImage(e,t*1.5,n*1.5,256,256);let o=new rl(i);return o.anisotropy=4,o}();g.userData.sp=y;let b=new _s(_,g);b.rotation.x=-Math.PI/2,b.position.z=5,b.receiveShadow=!0,r.add(b),r.add(function(){let e=new Td({uniforms:{t:{value:0}},vertexShader:`varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`varying vec3 w; uniform float t; ${i6} ${a6}
    void main(){ vec3 v=normalize(w-cameraPosition); float dist=length(w.xz-cameraPosition.xz); float k=1./(1.+dist*.02);
      vec2 p=w.xz; float e=.35; vec2 a=p*.32+vec2(t*.22,t*.3), b=p*.85-vec2(t*.35,-t*.16);
      float h0=ns(a)+.5*ns(b), hx=ns(a+vec2(e*.32,0.))+.5*ns(b+vec2(e*.85,0.)), hz=ns(a+vec2(0.,e*.32))+.5*ns(b+vec2(0.,e*.85));
      vec3 n=normalize(vec3((h0-hx)*.75*k+.0001,1.,(h0-hz)*1.1*k)); float fr=pow(1.-max(dot(n,-v),0.),4.);
      float praia=-w.z-27.; vec3 fundo=mix(vec3(.07,.50,.50),vec3(.01,.13,.27),smoothstep(0.,48.,praia));
      vec3 r=reflect(v,n); r.y=abs(r.y); vec3 c=mix(fundo,ceu(r),clamp(.06+fr*.3,0.,.3)); float cam=exp(-pow((atan(v.x,-v.z)+.3)*4.2,2.)); float br=ns(p*vec2(1.1,3.2)+t*.9)*ns(p*vec2(2.3,1.)-t*.7); c+=vec3(1.,.95,.85)*smoothstep(.82,.98,br+.25)*.5*k; c+=vec3(1.9,1.05,.45)*cam*(.03+1.3*smoothstep(.22,.5,ns(p*vec2(.5,2.2)+t*.8)*ns(p*vec2(1.2,.7)-t*.6)));
      float borda=praia+1.6*sin(w.x*.18+t*.35)+.9*sin(w.x*.41-t*.5); float onda=fract(borda*.075+t*.055); float esp=smoothstep(.86,1.,onda)*smoothstep(46.,8.,praia)*smoothstep(.32,.6,ns(p*vec2(.7,1.6)+t*.3)); esp=max(esp,smoothstep(2.6,.2,abs(borda-1.2))*smoothstep(.25,.6,ns(p*1.6+t*.4)));
      c=mix(c,vec3(.97,.99,1.),clamp(esp,0.,.92)); c=mix(c,vec3(.95,.62,.46),smoothstep(200.,700.,dist)*.4);
      gl_FragColor=vec4(c,smoothstep(-2.2,1.2,borda));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,transparent:!0}),t=new _s(new md(1400,700),e);return t.rotation.x=-Math.PI/2,t.position.set(0,.03,-374),t}());let x=r.children[r.children.length-1],S=new ef({color:`#1f3bff`,roughness:.55,emissive:`#0a1aa0`,emissiveIntensity:.35}),C=[new sl(.05,.012,16),new sl(.05,.012,16),new sl(e.largura,.012,.05),new sl(e.largura,.012,.05)];C[0].translate(-i+.025,.008,0),C[1].translate(i-.025,.008,0),C[2].translate(0,.008,-7.975),C[3].translate(0,.008,7.975);let w=new _s(y3(C),S);w.receiveShadow=!0,r.add(w);let T=new o6,E=i+pv.sobraPoste;for(let e of[1,-1])for(let t of[3,-3])T.caixa(.09,.03,.09,`#ffb000`,e*(i+.12),.015,t);let D=pv.telaRede,O=e.alturaRede-D,k=document.createElement(`canvas`);k.width=k.height=64;let A=k.getContext(`2d`);A.strokeStyle=`#fff`,A.lineWidth=6,A.strokeRect(0,0,64,64);let j=new rl(k);j.wrapS=j.wrapT=pl,j.repeat.set(Math.round(E*2/.065),Math.round(D/.065)),j.anisotropy=8;let ee={value:new En(0,1,0,-99)},M=new ef({color:`#0c1233`,alphaMap:j,transparent:!0,side:2,roughness:.9,depthWrite:!1}),N=e=>{e.onBeforeCompile=e=>{e.uniforms.imp=ee,e.uniforms.rel=o,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 imp; uniform float rel;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{float dt=rel-imp.w; if(dt>=0.&&dt<1.6){ vec2 dd=(position.xy-imp.xy); transformed.z+=imp.z*exp(-dot(dd,dd)*2.2)*exp(-dt*4.)*cos(dt*24.); } transformed.z+=sin(position.x*2.+rel*1.3)*.012*sin(position.y*1.8);}`)}};N(M);let te=new md(E*2,D,28,8);te.translate(0,O+D/2,0);let ne=new _s(te,M);r.add(ne);{let t=-r6.x/r6.y,n=-r6.z/r6.y,i=e.alturaRede,a=new Float32Array([-E+t*O,.011,n*O,E+t*O,.011,n*O,-E+t*i,.011,n*i,E+t*i,.011,n*i]),o=new mo;o.setAttribute(`position`,new Ca(a,3)),o.setAttribute(`uv`,new Ca(new Float32Array([0,0,1,0,0,1,1,1]),2)),o.setIndex([0,1,2,1,3,2]),r.add(new _s(o,new Eo({color:`#2a2238`,alphaMap:j,transparent:!0,opacity:.95,depthWrite:!1,side:2})))}let P=new ef({color:`#1f49ff`,roughness:.6,emissive:`#0a1aa0`,emissiveIntensity:.25});N(P);let F=E*2-.12,re=[new sl(E*2,.075,.02,28,1,1).translate(0,e.alturaRede-.0375,0),new sl(E*2,.06,.02,28,1,1).translate(0,O+.03,0)];for(let e of[1,-1])re.push(new sl(.06,D,.018,1,8,1).translate(e*F/2,O+D/2,0));let I=new _s(y3(re),P);I.castShadow=!0,r.add(I);for(let t of[1,-1])T.tubo(.045,e.alturaRede+.08,`#0b0c3a`,t*E,e.alturaRede/2+.04,0),T.add(new _d(.055,10,8),`#049cff`,[t*E,e.alturaRede+.1,0]),T.tubo(.13,e.alturaRede-.08,`#1f3fd0`,t*(E+.13),e.alturaRede/2-.04,0);let ie=async(e,t,n,i,a,o,s,c=-.12)=>{let l=await e6(e,768,Math.round(768*n/t)),u=new _s(new md(t,n),t6(l));u.position.set(i,a+n/2+.06,o),u.rotation.set(c,s,0,`YXZ`),r.add(u);let d=new sl(t+.05,n+.05,.05);T.add(d,`#14162b`,[i-Math.sin(s)*.035,a+n/2+.06,o-Math.cos(s)*.035],[0,0,0]),T.lista[T.lista.length-1].dispose(),T.lista.pop();let f=new sl(t+.05,n+.05,.05).toNonIndexed();f.applyMatrix4(new ir().compose(new K(i-Math.sin(s)*.04,a+n/2+.06,o-Math.cos(s)*.04),new cn().setFromEuler(new mr(c,s,0,`YXZ`)),new K(1,1,1))),T.add(f,`#1a1d3a`,[0,0,0])},L=[];a.placasFundo.forEach((e,t,n)=>L.push(ie(e,3.3,.86,(t-(n.length-1)/2)*3.42,0,-11.4,0))),a.placasEsquerda.forEach((e,t)=>L.push(ie(e,3.1,.8,-i-2.75,0,-8.9+t*3.25,Math.PI/2))),a.placasDireita.forEach((e,t)=>L.push(ie(e,3.1,.8,i+2.75,0,-8.9+t*3.25,-Math.PI/2))),await Promise.all(L);let ae=i+3.3,oe=[],se=11,R=()=>(se=se*16807%0x7fffffff)/0x7fffffff;for(let e of[1,-1]){for(let t=0;t<5;t++){let r=e*(ae+.4+t*.78),i=.45+t*.42;T.caixa(.78,.07,14.6,t%2?`#e9eef8`:`#dbe3f3`,r,i,-2.6),T.caixa(.06,.4,14.6,`#20285f`,r-e*.37,i-.2,-2.6);for(let t=0;t<24;t++)R()<(n===`baixa`?.5:.8)&&oe.push([r+e*.02,i+.12,-9.6+t*.6+R()*.12,e])}for(let t of[-9.9,4.7])for(let n=0;n<5;n++)T.caixa(.78,.45+n*.42,.06,`#1a2152`,e*(ae+.4+n*.78),(.45+n*.42)/2,t);for(let t of[-9.4,-2.6,4.2])T.tubo(.05,4.7,`#e8ecf6`,e*(ae+4.3),2.35,t),T.add(new sl(4.4,.07,.09),`#e8ecf6`,[e*(ae+2.3),4.35,t],[0,0,e*.1]);T.add(new sl(4.6,.04,14.8),`#f6f8ff`,[e*(ae+2.3),4.42,-2.6],[0,0,e*.1])}let ce=(await C4(`./modelos/publico.tbt`)).malhas,le=new ef({roughness:.85}),ue=new si;r.add(ue),le.onBeforeCompile=e=>{e.uniforms.rel=o,e.uniforms.animo=c,e.uniforms.bola=u,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float parte; attribute float sombra; attribute float eixo; attribute vec3 roupa; attribute vec3 pele; attribute float fas; uniform float rel; uniform float animo; uniform vec3 bola; varying vec3 vC;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
vec3 pI=instanceMatrix[3].xyz, dB=(bola-pI)*mat3(instanceMatrix); float olha=clamp(atan(dB.x,dB.z),-1.15,1.15)*step(.12,fract(fas*5.3))*uv.y, cO=cos(olha), sO=sin(olha); objectNormal.xz=vec2(cO*objectNormal.x+sO*objectNormal.z, cO*objectNormal.z-sO*objectNormal.x);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float a7=fract(fas*7.), a3=fract(fas*3.1); vec3 cab=a7<.34?vec3(.018,.013,.012):a7<.56?vec3(.075,.035,.016):a7<.68?vec3(.3,.17,.06):a7<.86?vec3(.8,.78,.74):roupa.zxy;
        vec3 baixo=a3<.3?vec3(.03,.045,.1):a3<.55?vec3(.6,.55,.46):a3<.8?vec3(.09,.16,.32):vec3(.035); vC=(parte<.5?pele:parte<1.5?roupa:parte<3.?baixo:cab)*(.35+.65*sombra);
        transformed.z-=eixo; transformed.xz=vec2(cO*transformed.x+sO*transformed.z, cO*transformed.z-sO*transformed.x); transformed.z+=eixo;
        float viva=clamp(animo*1.4-fract(fas*3.7)*.5,0.,1.), h=max(position.y,0.); transformed.x+=h*sin(rel*(.5+a3*.5)+fas*6.)*.022; transformed.z+=h*h*sin(rel*.8+fas*4.)*.012;
        float palma=sin(rel*(11.+a7*3.)+fas*9.); transformed.x+=uv.x*sign(position.x)*palma*.05*viva; transformed.y+=uv.x*viva*(.3+.1*sin(rel*(7.+a3*3.)+fas*5.))+abs(sin(rel*(5.+a7*2.)+fas*9.))*viva*.09*step(.5,a3);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vC;`).replace(`#include <color_fragment>`,`diffuseColor.rgb=vC;`)};let de=[`#f3f1ec`,`#3558c8`,`#e8705a`,`#e9c46a`,`#2a9d8f`,`#6d5bbf`,`#c23b4c`,`#8fbfe0`,`#1d2440`,`#e7b3c4`,`#f3f1ec`,`#dfe6ee`,`#3b4252`],fe=[`#e9bd98`,`#d09a72`,`#d8a880`,`#a66d49`,`#7a4b32`,`#5b3626`],pe=(e,t,n,r)=>{let i=ce.filter(t=>t.nome.startsWith(e)),a=i.map(()=>[]),o=-1;for(let e of t){let t=R()*i.length|0;t===o&&(t=(t+3)%i.length),o=t,a[t].push(e)}i.forEach((e,t)=>{let i=a[t],o=i.length;if(!o)return;let s=new mo,c=new Float32Array(o*3),l=new Float32Array(o*3),u=new Float32Array(o),d=new ir,f=new q;s.setAttribute(`position`,new Ca(e.pos,3)),s.setAttribute(`normal`,new Ca(e.nor,3,!0)),s.setAttribute(`uv`,new Ca(e.uv,2,!0)),s.setAttribute(`parte`,new Ca(e.slot,1)),s.setAttribute(`sombra`,new Ca(e.ao,1,!0)),s.setAttribute(`eixo`,new Ca(new Float32Array(e.n).fill(e.z??0),1)),s.setIndex(new Ca(e.idx,1));let p=new hc(s,le,o);i.forEach(([e,t,r,i,a],o)=>{d.compose(new K(e,t,r),new cn().setFromEuler(new mr(0,i,0)),new K(a*(.95+R()*.12),a,a)),p.setMatrixAt(o,d),f.set(de[R()*de.length|0]).multiplyScalar(n),c.set([f.r,f.g,f.b],o*3),f.set(fe[R()*fe.length|0]).multiplyScalar(.5+n/2),l.set([f.r,f.g,f.b],o*3),u[o]=R()*10}),s.setAttribute(`roupa`,new sc(c,3)),s.setAttribute(`pele`,new sc(l,3)),s.setAttribute(`fas`,new sc(u,1)),p.frustumCulled=!1,r.add(p)})};pe(`sentado`,oe.map(([e,t,n,r])=>[e,t-.02,n,-r*Math.PI/2+(R()-.5)*.45,.92+R()*.12]),.92,r);let me=[];for(let e=-8.2;e<7.8;){let t=1+(R()*3.4|0),r=-12.5-R()*3.4;for(let n=0;n<t;n++){let i=e+n*(.5+R()*.16),a=t>1?(n/(t-1)-.5)*-1.1:0;(i<-5.3||i>-1.5)&&i<7.8&&me.push([i,0,r-R()*.45,a+(R()-.5)*.5,.92+R()*.12])}e+=t*.58+.35+R()*(n===`baixa`?1.6:.8)}pe(`empe`,me,.7,ue);let he=document.createElement(`canvas`);he.width=1024,he.height=560;let ge=he.getContext(`2d`),_e=new rl(he);_e.colorSpace=lt,_e.anisotropy=8;let ve=new _s(new md(3.7,2.02),t6(_e,1));ve.position.set(3.55,3.15,-15.2),ve.rotation.y=-.1,r.add(ve),T.caixa(3.9000000000000004,2.22,.18,`#0d0f22`,3.5599999999999996,3.15,-15.319999999999999,-.1);for(let e of[-1,1])T.tubo(.06,4.66,`#c9d1e6`,3.55+e*2.0100000000000002,2.33,-15.25);T.tubo(.05,4.2,`#c9d1e6`,3.55,4.48,-15.25,[0,0,Math.PI/2]);let ye=null,be=0,xe=0,Se=async()=>{let e=ye;if(ge.fillStyle=`#05061a`,ge.fillRect(0,0,1024,560),await E3(ge,a.telao[xe%a.telao.length],0,0,1024,190),e){ge.fillStyle=`#131a4d`,ge.fillRect(0,190,1024,6);for(let t of[0,1]){let n=215+t*168;ge.fillStyle=t?`#0c1036`:`#11174a`,ge.fillRect(24,n,976,152),ge.textBaseline=`middle`,ge.textAlign=`left`,ge.fillStyle=`#fff`,ge.font=`800 78px system-ui`,ge.fillText(e.nomes[t].toUpperCase(),92,n+80,430),e.saca===t&&(ge.fillStyle=`#ffc21a`,ge.beginPath(),ge.arc(58,n+78,14,0,7),ge.fill()),ge.textAlign=`center`,ge.fillStyle=`#9fb2ff`,ge.font=`800 88px system-ui`,ge.fillText(String(e.games[t]),640,n+80),ge.fillStyle=`#ffc21a`,ge.fillText(e.pontos[t],860,n+80)}}_e.needsUpdate=!0};await Se();let Ce=1.55,we=new mo;{let e=2.35,t=[[-1.55,e,-1.55],[Ce,e,-1.55],[Ce,e,Ce],[-1.55,e,Ce]],n=[];for(let r=0;r<4;r++){let i=t[r],a=t[(r+1)%4];for(let t=0;t<6;t++){let r=(t,n)=>[n[0]*(1-t),e+1.15*t*t*(.35+.65*t)+0,n[2]*(1-t)],o=t/6,s=(t+1)/6,c=r(o,i),l=r(o,a),u=r(s,i),d=r(s,a);n.push(...l,...c,...u,...l,...u,...d)}}we.setAttribute(`position`,new Ea(n,3)),we.computeVertexNormals(),we.setAttribute(`uv`,new Ea(new Float32Array(n.length/3*2),2))}let Te=new _s(we,new ef({color:a.tenda.corLona,roughness:.7,side:2}));Te.position.set(-3.55,0,-15.4),r.add(Te);for(let e of[-1,1])for(let t of[-1,1])T.tubo(.045,2.4,`#f2f4fa`,-3.55+e*1.5,1.2,-15.4+t*1.5);let Ee=await e6(a.tenda.faixa,768,108);for(let[e,t,n]of[[0,Ce,0],[Ce,0,Math.PI/2]]){let i=new _s(new md(Ce*2,.43),t6(Ee));i.position.set(-3.55+e*1.01,2.17,-15.4+t*1.01),i.rotation.y=n,r.add(i)}let et=new _s(new md(1.45,1.75),t6(await e6(a.tenda.arte,440,531)));et.position.set(-4.1,1.08,-16.83),r.add(et),T.caixa(.86,1.9,.7,`#c8102e`,-2.75,.95,-15.1),T.caixa(.7,1.12,.03,`#10213a`,-2.75,.72,-14.74);for(let e=0;e<3;e++)T.caixa(.68,.02,.05,`#dfe9f5`,-2.75,.42+e*.34,-14.72);T.tubo(.012,.6,`#e8eef8`,-2.46,.8,-14.700000000000001);let tt=new _s(new md(.78,.5),t6(await e6(a.geladeira,312,200)));tt.position.set(-2.75,1.6,-14.735),r.add(tt);for(let[e,[t,n]]of[[-i-3.6,-11.9],[i+3.2,-11.9]].entries()){let i=await e6(a.bandeiras[e%a.bandeiras.length],256,640),s=new md(.8,2,8,8);s.translate(.4,0,0);let c=t6(i);c.side=2,c.onBeforeCompile=e=>{e.uniforms.rel=o,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float rel;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.z+=sin(position.x*5.-rel*3.4+position.y)*.09*position.x;`)};let l=new _s(s,c);l.position.set(t,2.35,n),r.add(l),T.tubo(.025,3.5,`#eef1f8`,t-.02,1.75,n)}let nt=-E-1.05;for(let[e,t]of[[-.35,-.3],[.35,-.3],[-.35,.3],[.35,.3]])T.tubo(.03,1.9,`#eef1f8`,nt+e,.95,t);T.caixa(.8,.06,.7,`#3d5bff`,nt,1.9,0),T.caixa(.06,.7,.7,`#3d5bff`,nt-.38,2.25,0);for(let e=1;e<5;e++)T.caixa(.04,.04,.62,`#cfd6ea`,nt+.36,e*.38,0);let rt=T.fechar();r.add(rt);let it=new ef({vertexColors:!0,roughness:.8,side:2});it.onBeforeCompile=e=>{e.uniforms.rel=o,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float bal; uniform float rel;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.x+=bal*bal*.11*sin(rel*1.1+position.y*.4); transformed.y+=bal*bal*.06*sin(rel*1.7+position.z*2.);`)};let at=[[-7.2,-17.6,6.2,1.1,3,0],[-9.4,-15.8,7.4,-.7,8,1],[6.7,-18.6,6.7,-1.2,21,2],[9.4,-16.4,7.9,.8,5,4],[-.6,-22.4,5.6,.7,77,3],[-12,-12,7,1,31,5],[12.4,-11,7.2,-1,12,1]].map(([e,t,n,r,i,a])=>{let o=function(e,t,n){let r=[],i=[],a=[],o=[],s=n,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=(e,t=1)=>{let n=new q(e).multiplyScalar(t);return[n.r,n.g,n.b]};for(let n=0;n<=14;n++){let a=n/14,s=a*e,c=t*a*a,u=.17*(1-a*.5)+(n===0?.09:0)+n%2*.012;for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.push(c+Math.cos(t)*u,s,Math.sin(t)*u),i.push(...l(n%2?`#a98a63`:`#8a6d4b`,.75+.25*Math.sin(t+2))),o.push(a*a*.4)}}for(let e=0;e<14;e++)for(let t=0;t<8;t++){let n=e*8+t,r=e*8+(t+1)%8;a.push(n,n+8,r,r,n+8,r+8)}for(let n=0;n<17;n++){let s=n/17*Math.PI*2*2.618,u=.95-n/17*1.35,d=2.3+c()*.7,f=Math.cos(s),p=Math.sin(s),m=e=>[d*e*(1-.12*e),u*d*e*.75-1.35*d*e*e*.62];for(let n=0;n<9;n++){let s=n/9,u=(n+.8)/9,d=.5*Math.sin(Math.PI*Math.min(1,.14+s*.92))+.04,[h,g]=m(s),[_,v]=m(u),[y,b]=m(Math.min(1,u+.09)),x=l(n%2?`#3f8f3f`:`#2f7a3a`,.85+c()*.35);for(let n of[1,-1]){let c=r.length/3,m=(i,a,o,s)=>{r.push(t+f*i-p*o*n,e+a+s,p*i+f*o*n)};m(h,g,0,0),m(_,v,0,0),m(y,b,d,-.2*d-.05),i.push(...x,...x,...l(`#79b356`,.95)),o.push(.4+s,.4+u,.7+u),a.push(c,c+1,c+2)}}}let u=new mo;return u.setAttribute(`position`,new Ea(r,3)),u.setAttribute(`color`,new Ea(i,3)),u.setAttribute(`bal`,new Ea(o,1)),u.setIndex(a),u.computeVertexNormals(),u}(n,r,i*97+3);return o.rotateY(a),o.translate(e,0,t),o});r.add(new _s(y3(at),it));let z=[],ot=[];for(let e=0;e<=60;e++){let t=-260+e/60*520,n=Math.max(0,16*Math.exp(-(((t+95)/46)**2))+10*Math.exp(-(((t+34)/26)**2))+13*Math.exp(-(((t-120)/40)**2))+2.2*Math.sin(t*.11)+1.2*Math.sin(t*.31)-1.5);z.push(t,0,0,t,n,0),e<60&&ot.push(e*2,e*2+2,e*2+1,e*2+1,e*2+2,e*2+3)}let st=new mo;st.setAttribute(`position`,new Ea(z,3)),st.setIndex(ot);let ct=new _s(st,new Eo({color:`#c79a8d`}));ct.position.set(0,0,-330),r.add(ct);{let e=st.clone(),t=e.attributes.position;for(let e=0;e<=60;e++){let n=-260+e/60*520,r=Math.max(0,25*Math.exp(-(((n-88)/38)**2))+17*Math.exp(-(((n-40)/22)**2))+30*Math.exp(-(((n+128)/44)**2))+1.6*Math.sin(n*.23)+1.1*Math.sin(n*.61)-2);t.setY(e*2+1,r)}e.computeVertexNormals();let n=new _s(e,new Td({vertexShader:`varying vec3 w; void main(){ w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 w; ${i6} void main(){ float n=fb(w.xy*vec2(.16,.3)); vec3 c=mix(vec3(.035,.10,.07),vec3(.22,.24,.10),smoothstep(.35,.75,n)); c=mix(vec3(.62,.42,.33),c,smoothstep(-2.,16.,w.y)*.62+.2); gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.position.set(0,-.4,-236),r.add(n)}{let e=[],t=[`#e8f0f7`,`#ff7a4d`,`#ffd166`,`#1fa7a0`,`#e24a5c`,`#3d6bff`];[[-6.4,-20.5],[-3.6,-22.6],[-.4,-21],[1.4,-23.6],[4.9,-21.8],[7.8,-20.6],[10.6,-22],[-9.4,-22.4],[-12.6,-20.8],[13.6,-20.4]].forEach(([n,r],i)=>{let a=new q(t[i%6]),o=new q(`#f4f1ea`),s=new ul(1.25,.5,12,1,!0).toNonIndexed(),c=s.attributes.position.count,l=new Float32Array(c*3);for(let e=0;e<c;e++){let t=Math.floor(e/6)%2?a:o;l.set([t.r,t.g,t.b],e*3)}s.setAttribute(`color`,new Ca(l,3)),s.rotateZ((i%3-1)*.1),s.translate(n,2.25,r),s.deleteAttribute(`uv`),e.push(s);let u=(t,n)=>{let r=t.toNonIndexed(),i=r.attributes.position.count,a=new q(n),o=new Float32Array(i*3);for(let e=0;e<i;e++)o.set([a.r,a.g,a.b],e*3);r.setAttribute(`color`,new Ca(o,3)),r.deleteAttribute(`uv`),e.push(r)};u(new ll(.03,.03,2.4,6).translate(n,1.2,r),`#f0ede6`);for(let e of[-.7,.7])u(new sl(.62,.08,1.1).translate(n+e,.34,r+.2),t[(i+2)%6]),u(new sl(.62,.8,.08).rotateX(-.5).translate(n+e,.68,r-.5),t[(i+2)%6])}),r.add(new _s(y3(e),new ef({vertexColors:!0,roughness:.8,side:2})))}let B=new mo;B.setAttribute(`position`,new Ea([.1,.6,0,.1,6,0,2.6,.6,0,-.1,.9,0,-.1,5,0,-1.7,.9,0,-1.9,.5,0,1.6,-.2,0,2.7,.5,0,-1.9,.5,0,-1.4,-.2,0,1.6,-.2,0],3));let ut=new Eo({color:`#fbfdff`,side:2}),V=[[-12,-120,1],[16,-170,1.2]].map(([e,t,n])=>{let i=new _s(B,ut);return i.position.set(e,.2,t),i.scale.setScalar(n),r.add(i),i});return{grupo:r,sol:d,publico:ue,atualizar(e,t,n){o.value=e,n&&u.value.lerp(n,1-Math.exp(-t*7)),p.material.uniforms.t.value=e,x.material.uniforms.t.value=e,c.value+=(0-c.value)*(1-Math.exp(-t*.75)),V.forEach((n,r)=>{n.position.x+=t*(r?-.25:.3),n.rotation.z=Math.sin(e*.8+r)*.04}),(be+=t)>9&&(be=0,xe++,Se())},placar(e){ye=e,Se()},torcida(e){c.value=Math.max(c.value,e)},bateuNaRede(e,t,n,r){ee.value.set(e,t,Math.min(.34,n*.02)*-1,r)}}}var c6=class{grupo=new si;bola;sombra;alvoQueda;anel;anelFixo;mira;setaCurta;setaPe;tSeta=9;rastro;hist=[];corRastro=new q(`#fff2b0`);forcaRastro=.5;rPos;rA;gr;peg;pi=0;ondas=[];constructor(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#ffd21f`,t.fillRect(0,0,128,64),t.fillStyle=`#ff8a14`,t.beginPath(),t.arc(32,32,13,0,7),t.arc(96,32,13,0,7),t.fill(),t.strokeStyle=`#fffbe6`,t.lineWidth=3,t.beginPath();for(let e=0;e<=128;e+=4){let n=32+17*Math.cos(e/128*Math.PI*4);e?t.lineTo(e,n):t.moveTo(e,n)}t.stroke();let n=new rl(e);n.colorSpace=lt,this.bola=new _s(new _d(1,18,12),new ef({map:n,roughness:.75,emissive:`#ffb300`,emissiveIntensity:.6})),this.bola.castShadow=!1;let r=(e,t,n,r=!1)=>{let i=new _s(n,new Eo({color:e,transparent:!0,opacity:t,depthWrite:!1,depthTest:!r,toneMapped:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.02,i},i=document.createElement(`canvas`);i.width=i.height=64;let a=i.getContext(`2d`),o=a.createRadialGradient(32,32,4,32,32,32);o.addColorStop(0,`rgba(30,18,8,.85)`),o.addColorStop(.55,`rgba(30,18,8,.55)`),o.addColorStop(1,`rgba(30,18,8,0)`),a.fillStyle=o,a.fillRect(0,0,64,64),this.sombra=new _s(new md(2,2),new Eo({map:new rl(i),transparent:!0,depthWrite:!1})),this.sombra.rotation.x=-Math.PI/2,this.sombra.position.y=.022,this.alvoQueda=r(`#ffffff`,.7,new hd(.2,.25,36)),this.mira=r(`#ffc21a`,.95,new hd(.24,.32,36)),this.mira.visible=!1,this.anel=new _s(new hd(.93,1,48),new Eo({color:`#fff`,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.anelFixo=new _s(new hd(.9,1,48),new Eo({color:`#fff`,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.anel.renderOrder=this.anelFixo.renderOrder=20;let s=(e,t)=>{let n=new _s(new gd(new su([[-1,.45],[0,-.45],[1,.45],[1,.95],[0,.05],[-1,.95]].map(([e,t])=>new G(e,t)))),new Eo({color:e,transparent:!0,depthWrite:!1,depthTest:!t,toneMapped:!1,side:2}));return n.visible=!1,n};this.setaCurta=s(`#ffd21f`,!0),this.setaCurta.renderOrder=21,this.setaPe=s(`#ffffff`,!1),this.setaPe.rotation.order=`YXZ`;let c=new mo;this.rPos=new Ca(new Float32Array(108),3),this.rA=new Ca(new Float32Array(36),1),c.setAttribute(`position`,this.rPos),c.setAttribute(`al`,this.rA);let l=[];for(let e=0;e<17;e++)l.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);c.setIndex(l),this.rastro=new _s(c,new Td({transparent:!0,depthWrite:!1,side:2,uniforms:{c:{value:this.corRastro}},vertexShader:`attribute float al; varying float a; void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 c; varying float a; void main(){gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`})),this.rastro.frustumCulled=!1;let u=new mo,d=new Ca(new Float32Array(780).fill(-5),3),f=new Ca(new Float32Array(260),1);u.setAttribute(`position`,d),u.setAttribute(`al`,f),this.gr={p:d,a:f,v:new Float32Array(780),vida:new Float32Array(260),i:0};let p=new el(u,new Td({transparent:!0,depthWrite:!1,uniforms:{px:{value:1}},vertexShader:`attribute float al; varying float a; uniform float px; void main(){a=al;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(34.+20.*(1.-al))/-q.z;}`,fragmentShader:`varying float a; void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.95,.84,.64,a*smoothstep(.5,.12,d)*.85);
#include <colorspace_fragment>
}`}));p.frustumCulled=!1,p.name=`areia`;let m=document.createElement(`canvas`);m.width=48,m.height=96;let h=m.getContext(`2d`),g=(e,t,n,r,i,a)=>{h.save(),h.translate(e,t),h.scale(n,r);let o=h.createRadialGradient(0,0,.45,0,0,1);o.addColorStop(0,`rgba(${i},${a})`),o.addColorStop(1,`rgba(${i},0)`),h.fillStyle=o,h.fillRect(-1,-1,2,2),h.restore()};g(26,50,20,42,`255,240,205`,.4),g(22,34,15,23,`110,76,40`,.62),g(22,73,12,17,`110,76,40`,.62),this.peg=new hc(new md(.17,.34),new Eo({map:new rl(m),transparent:!0,depthWrite:!1,opacity:.75}),220),this.peg.frustumCulled=!1;let _=new ir().makeTranslation(0,-9,0);for(let e=0;e<220;e++)this.peg.setMatrixAt(e,_);for(let e=0;e<6;e++){let e=new _s(new hd(.72,1,40),new Eo({color:`#fff`,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,side:2}));e.visible=!1,this.ondas.push({m:e,t:9,d:.35,r:.4}),this.grupo.add(e)}this.grupo.add(this.peg,this.sombra,this.alvoQueda,this.mira,p,this.rastro,this.bola,this.anelFixo,this.anel,this.setaCurta,this.setaPe)}cor(e,t){this.corRastro.set(e),this.forcaRastro=t}seta(e,t,n){this.setaPe.position.set(e,.035,t-n*.75),this.setaPe.rotation.set(-Math.PI/2,n===1?Math.PI:0,0),this.setaPe.userData.d=n,this.tSeta=0}limparRastro(){this.hist=[]}poeira(e,t,n,r,i,a=0,o=0){let s=this.gr;for(let c=0;c<r;c++){let r=s.i=(s.i+1)%s.vida.length,c=Math.random()*6.28,l=Math.random()*i;s.p.setXYZ(r,e+Math.cos(c)*.05,t,n+Math.sin(c)*.05),s.v.set([Math.cos(c)*l+a*Math.random(),(.6+Math.random())*i,Math.sin(c)*l+o*Math.random()],r*3),s.vida[r]=1}}pegada(e,t,n){this.pi=(this.pi+1)%220,this.peg.setMatrixAt(this.pi,new ir().compose(new K(e,.014+this.pi%9*4e-4,t),new cn().setFromEuler(new mr(-Math.PI/2,0,n+(Math.random()-.5)*.4)),new K(1,1,1))),this.peg.instanceMatrix.needsUpdate=!0}onda(e,t,n,r=!1,i=.32){let a=this.ondas.reduce((e,t)=>t.t/t.d>e.t/e.d?t:e);a.t=0,a.d=i,a.r=n,a.m.position.set(e.x,r?.03:e.y,e.z),a.m.material.color.set(t),a.m.userData.chao=r,a.m.visible=!0}atualizar(e){let{cam:t,pos:n,dt:r}=e,i=t.position.distanceTo(n),a=Math.max(.05,i*.0062*Math.tan(t.fov*Math.PI/360)/.36);this.bola.position.copy(n),this.bola.position.y=Math.max(n.y,a*.8),this.bola.scale.setScalar(a),this.bola.rotation.x+=e.w*e.dtSim,this.bola.rotation.y+=e.dtSim*2;let o=Math.max(0,n.y);this.sombra.position.set(n.x,.022,n.z),this.sombra.scale.setScalar(Math.max(.11,i*.0085)*(1+o*.13)),this.sombra.material.opacity=.95-Math.min(.45,o*.09);let s=this.alvoQueda;s.visible=!!e.queda?.mostrar,e.queda&&(s.position.set(e.queda.x,.026,e.queda.z),s.material.opacity=.85*e.guia),this.mira.visible=!!e.alvo,e.alvo&&this.mira.position.set(e.alvo.x,.03,e.alvo.z);let c=e.tempo,l=!!c&&e.guia>0&&c.falta<.6&&c.falta>-.12;if(this.anel.visible=this.anelFixo.visible=l,c&&l){let n=Math.max(0,c.falta),r=t.position.distanceTo(this.anel.position.set(c.p.x,c.p.y,c.p.z))*(.013+.008*e.guia);this.anelFixo.position.copy(this.anel.position);for(let e of[this.anel,this.anelFixo])e.quaternion.copy(t.quaternion);this.anelFixo.scale.setScalar(r),this.anel.scale.setScalar(r*(1+n*4.6));let i=Math.abs(c.falta)<.06,a=this.anel.material,o=this.anelFixo.material;a.color.set(i?`#3dff9a`:c.falta<0?`#ff6a4d`:`#ffffff`),o.color.copy(a.color);let s=Math.min(1,.35+e.guia);a.opacity=Math.min(1,(.6-n)*3)*s,o.opacity=(i?.9:.4*a.opacity)*s}let u=this.setaCurta;if(u.visible=l&&!!c.curta,c&&u.visible){let e=this.anelFixo.scale.x;u.quaternion.copy(t.quaternion),u.position.copy(this.anelFixo.position).add(new K(0,-e*2.5,0).applyQuaternion(t.quaternion)),u.scale.setScalar(e*.95),u.material.opacity=Math.min(1,(.6-c.falta)*4)}this.tSeta+=r;let d=this.setaPe;if(d.visible=this.tSeta<.5,d.visible){let e=this.tSeta/.5;d.scale.setScalar(.3),d.position.z-=d.userData.d*r*2.2,d.material.opacity=.8*(1-e*e)}e.viva&&e.dtSim>0?(this.hist.unshift(this.bola.position.clone()),this.hist.length>18&&this.hist.pop()):!e.viva&&this.hist.length&&this.hist.pop();let f=new K,p=new K,m=new K;for(let e=0;e<18;e++){let r=this.hist[Math.min(e,this.hist.length-1)]??n,i=this.hist[Math.min(e+1,this.hist.length-1)]??n;p.subVectors(r,i),p.lengthSq()<1e-8&&p.set(0,0,1),m.subVectors(t.position,r),f.crossVectors(p,m).normalize().multiplyScalar(a*.82*(1-e/18)),this.rPos.setXYZ(e*2,r.x+f.x,r.y+f.y,r.z+f.z),this.rPos.setXYZ(e*2+1,r.x-f.x,r.y-f.y,r.z-f.z);let o=this.hist.length>2?(1-e/18)**1.6*this.forcaRastro:0;this.rA.setX(e*2,o),this.rA.setX(e*2+1,o)}this.rPos.needsUpdate=this.rA.needsUpdate=!0;let h=this.gr;for(let e=0;e<h.vida.length;e++){if(h.vida[e]<=0)continue;h.vida[e]-=r*1.7,h.v[e*3+1]-=7*r;let t=1-r*2;h.v[e*3]*=t,h.v[e*3+2]*=t,h.p.setXYZ(e,h.p.getX(e)+h.v[e*3]*r,Math.max(.01,h.p.getY(e)+h.v[e*3+1]*r),h.p.getZ(e)+h.v[e*3+2]*r),h.a.setX(e,Math.max(0,h.vida[e]))}h.p.needsUpdate=h.a.needsUpdate=!0,this.grupo.getObjectByName(`areia`).material.uniforms.px.value=e.px;for(let e of this.ondas){if(!e.m.visible)continue;e.t+=r;let n=e.t/e.d;if(n>=1){e.m.visible=!1;continue}let i=1-(1-n)**3;e.m.scale.setScalar(.04+e.r*i),e.m.material.opacity=(1-n)*(e.m.userData.chao?.75:.5),e.m.userData.chao?e.m.rotation.set(-Math.PI/2,0,0):e.m.quaternion.copy(t.quaternion)}}},l6=[{id:`voce`,visual:{corpo:`m`,altura:1.8,pele:`#c98f68`,labio:`#b06a55`,cabelo:`#2b1b12`,nome:`Você`,numero:`10`,camisa:`#1f74ff`,camisa2:`#6d2bff`,short:`#f2f4fb`,detalhe:`#18d2ff`,pecas:[`cabeloCurto`,`bone`,`oculos`],raquete:[`#049cff`,`#5310ff`]}},{id:`duda`,visual:{corpo:`f`,altura:1.72,pele:`#d9a27c`,labio:`#c06a63`,cabelo:`#5a331c`,nome:`Duda`,numero:`7`,camisa:`#ff5a3a`,camisa2:`#ff9a2e`,short:`#1d2440`,detalhe:`#ffd166`,pecas:[`cabeloRabo`,`viseira`,`oculos`],raquete:[`#ff7a45`,`#ffce4a`]}},{id:`bento`,visual:{corpo:`m`,altura:1.86,barba:.75,pele:`#8a5638`,labio:`#7a4335`,cabelo:`#120c0a`,nome:`Bento`,numero:`23`,camisa:`#f0243f`,camisa2:`#6a0f3c`,short:`#15161f`,detalhe:`#ffd9a0`,pecas:[`cabeloCurto`,`oculos`],raquete:[`#15161f`,`#ff3b4e`]}},{id:`nina`,visual:{corpo:`f`,altura:1.68,pele:`#7d4c33`,labio:`#8a4540`,cabelo:`#17100d`,nome:`Nina`,numero:`11`,camisa:`#12b8a2`,camisa2:`#0a6f8a`,short:`#0d3b46`,detalhe:`#d8fff4`,pecas:[`cabeloTranca`,`viseira`],raquete:[`#1fb8a6`,`#d8fff4`]}},{id:`teo`,visual:{corpo:`m`,altura:1.79,pele:`#dcaa84`,labio:`#bd7565`,cabelo:`#7a4a22`,nome:`Téo`,numero:`8`,camisa:`#ffc02e`,camisa2:`#ff7a1e`,short:`#23314f`,detalhe:`#fff6dc`,pecas:[`cabeloCacheado`,`oculos`],raquete:[`#f2b632`,`#23314f`]}},{id:`lia`,visual:{corpo:`f`,altura:1.74,pele:`#eabf9f`,labio:`#c8736f`,cabelo:`#c99a56`,nome:`Lia`,numero:`5`,camisa:`#8a4dff`,camisa2:`#e0409a`,short:`#f3f1ff`,detalhe:`#2a1266`,pecas:[`cabeloRabo`,`bone`,`oculos`],raquete:[`#7f4dff`,`#f3f1ff`]}}],u6=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`;function d6(){let e=``;for(;e.length<6;){let[t]=crypto.getRandomValues(new Uint8Array(1));t<248&&(e+=u6[t%31])}return e}function f6(e){let t=(e||``).toUpperCase().replace(/[^A-Z0-9]/g,``);return t.length===6&&[...t].every(e=>`ABCDEFGHJKMNPQRSTUVWXYZ23456789`.includes(e))?t:``}var p6=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)&&e>=t&&e<=n?e:null,m6=(e,t,n)=>{let r=p6(e,t,n);return r!==null&&Number.isInteger(r)?r:null},h6=e=>typeof e==`object`&&!!e&&!Array.isArray(e),g6=(e,t)=>t.includes(e)?e:null,_6=class extends Error{},Q=e=>{if(e===null)throw new _6;return e},v6=[`ataque`,`lob`,`curta`,`bloqueio`],y6=[`direita`,`esquerda`,`alto`,`baixo`,`gancho`,`leque`],b6=[`perfeito`,`bom`,`cedo`,`tarde`],x6=[`relampago`,`curto`,`oficial`],S6=/^[A-Za-zÀ-ÿ -]{1,40}$/,C6=1e7,w6=(e,t)=>{if(!h6(e))throw new _6;return{x:-Q(p6(e.x,-t,t))+0,y:Q(p6(e.y,-t,t)),z:-Q(p6(e.z,-t,t))+0}};function T6(e){if(!h6(e))throw new _6;let t=Q(m6(e.n,0,C6)),n=Q(g6(e.t,[`L`,`S`,`F`,`G`,`A`]));if(n===`A`)return{n:t,t:n,d:Q(e.d===1||e.d===-1?e.d:null)};if(n===`L`||n===`F`)return{n:t,t:n};if(n===`S`){let r=e.g;if(!h6(r))throw new _6;return{n:t,t:n,c:Q(m6(e.c,0,240)),err:Q(p6(e.err,-2,2)),g:{tipo:Q(g6(r.tipo,v6)),mira:-Q(p6(r.mira,-2,2)),potencia:Q(p6(r.potencia,0,1.2)),curva:Q(p6(r.curva,-2,2)),...r.altura===void 0?{}:{altura:Q(p6(r.altura,-1,1))}}}}let r=e.b,i=e.m;if(!h6(r)||!h6(i)||typeof i.nome!=`string`||!S6.test(i.nome))throw new _6;let a={tipo:Q(g6(i.tipo,v6)),nome:i.nome,mao:Q(g6(i.mao,y6)),q:Q(g6(i.q,b6)),err:Q(p6(i.err,-2,2)),esforco:Q(p6(i.esforco,0,1)),potencia:Q(p6(i.potencia,0,1.2)),forcado:i.forcado===!0,bx:-Q(p6(i.bx,-1,1)),bz:Q(p6(i.bz,2,9)),cai:i.cai===!0};return{n:t,t:n,x:-Q(p6(e.x,-9,9)),z:-Q(p6(e.z,-14,14)),b:{p:w6(r.p,14),v:w6(r.v,60),w:w6(r.w,6)},m:a}}var E6=(e,t)=>{if(!Array.isArray(e)||e.length!==2)throw new _6;return[Q(m6(e[1],0,t)),Q(m6(e[0],0,t))]},eb=e=>+!Q(m6(e,0,1)),tb=e=>{if(!h6(e))throw new _6;return{diretos:Q(m6(e.diretos,0,9999)),erros:Q(m6(e.erros,0,9999)),perfeitos:Q(m6(e.perfeitos,0,99999)),golpes:Q(m6(e.golpes,0,99999)),maxKmh:Q(p6(e.maxKmh,0,400)),aces:Q(m6(e.aces,0,9999))}};function nb(e){if(!h6(e)||!Array.isArray(e.num)||e.num.length!==2)throw new _6;return{placar:function(e){if(!h6(e)||!h6(e.regras)||!Array.isArray(e.parciais)||e.parciais.length>3)throw new _6;let t=Q(m6(e.vencedor,-1,1)),n=Q(m6(e.tiebreak,0,10));if(![0,7,10].includes(n))throw new _6;return{regras:{formato:Q(g6(e.regras.formato,x6)),noAd:e.regras.noAd===!0},pontos:E6(e.pontos,999),games:E6(e.games,9),sets:E6(e.sets,3),parciais:e.parciais.map(e=>E6(e,999)),tiebreak:n,sacador:eb(e.sacador),abriuTB:eb(e.abriuTB),vencedor:t<0?-1:eb(t)}}(e.placar),pontos:Q(m6(e.pontos,0,9999)),num:[tb(e.num[1]),tb(e.num[0])],maior:Q(m6(e.maior,0,99999)),motivo:Q(g6(e.motivo,[`inicio`,`repete`,`revanche`])),preparo:Q(p6(e.preparo,.5,6))}}function rb(e,t){let n=+(t===0),r=e.vencedor<0?`x`:e.vencedor===t?`a`:`b`;return`${e.pontos[t]}-${e.pontos[n]}/${e.games[t]}-${e.games[n]}/${e.sets[t]}-${e.sets[n]}/${e.tiebreak}/${e.sacador===t?`a`:`b`}/${r}`}var ib=1/mv,ab=class{anfitriao;canal;T;m;ep=0;pt=1;querRevanche=0;outroQuer=0;motivo=`inicio`;calado=0;parado=0;rodadas=0;conflitos=[];sinc;saidaN=0;ult=[];recebidos=0;conf=-1;confEm=0;acum=0;caiu=!1;epDele=-1;relogio=0;sacaPrimeiro;ritmo=1;impasse=0;confAnt=-1;bateu=-1;bateuEm=0;volta=.15;mediu=!1;estimaVolta(e){!this.mediu&&e>0&&(this.volta=Y(e+.04,.03,.9))}constructor(e,t,n,r,i,a){this.anfitriao=e,this.canal=t,this.T=n,this.sacaPrimeiro=i%2?1:0,this.sinc=a?.s??{placar:cy({formato:r,noAd:!0},this.sacaPrimeiro),pontos:0,num:[ob(),ob()],maior:0,motivo:`inicio`,preparo:3},this.m=this.cria(),a&&(this.pt=a.pt),e&&this.comeca(this.sinc,a?a.ep+1:1+i%900)}get pronto(){return this.ep>0&&(!this.anfitriao||this.epDele===this.ep)}get fracao(){return Math.min(1,this.acum)}get retomada(){return{s:this.foto(),ep:this.ep,pt:this.pt}}get acabou(){return this.m.e.fase===`acabou`}cria(){let e=this.sinc,t=new f2(this.T,{semente:Math.random()*2**31|0,regras:e.placar.regras,sacador:e.placar.sacador,auto:[!0,!0],rede:{preparo:e.preparo,placar:e.placar,pontosJogados:e.pontos,num:e.num,maiorTroca:e.maior}});return e.placar.vencedor>=0&&(t.e.fase=`acabou`),t}comeca(e,t){this.sinc=e,this.ep=t,this.motivo=e.motivo,this.m=this.cria(),this.ult=[],this.saidaN=0,this.recebidos=0,this.conf=-1,this.acum=0,this.ritmo=1,this.parado=0,this.impasse=0,this.bateu=-1,this.promessa=0,this.pede=0,this.confirmou=!1,this.rodadas++}foto(){let e=this.m.e;return{placar:structuredClone(e.placar),pontos:e.pontosJogados,num:structuredClone(e.num),maior:e.maiorTroca,motivo:`repete`,preparo:2.6}}repete(e){this.anfitriao&&(this.conflitos.push(e),this.comeca(this.foto(),this.ep+1),this.manda(!0))}pedeRepetir(e){this.anfitriao?this.repete(e):this.ep&&(this.pede=this.ep,this.manda(!0))}revanche(){this.acabou&&(this.querRevanche=this.pt,this.manda(!0),this.talvezRevanche())}talvezRevanche(){this.anfitriao&&this.acabou&&this.querRevanche===this.pt&&this.outroQuer===this.pt&&(this.pt++,this.sacaPrimeiro=+!this.sacaPrimeiro,this.comeca({placar:cy(this.m.e.placar.regras,this.sacaPrimeiro),pontos:0,num:[ob(),ob()],maior:0,motivo:`revanche`,preparo:3},this.ep+1),this.manda(!0))}recebe(e,t=0){let n=function(e){try{if(!h6(e)||!Array.isArray(e.ev)||e.ev.length>10||typeof e.d!=`string`||e.d.length>60)return null;let t={ep:Q(m6(e.ep,0,99999)),n:Q(m6(e.n,0,C6)),x:-Q(p6(e.x,-9,9)),z:-Q(p6(e.z,-14,14)),k:Q(m6(e.k,0,C6)),ev:e.ev.map(T6),rp:Q(m6(e.rp,0,99999)),h:Q(m6(e.h,0,C6)),pj:Q(m6(e.pj,0,9999)),d:e.d,rv:Q(m6(e.rv,0,9999)),pt:Q(m6(e.pt,0,9999))};return t.ev.length>t.k?null:(e.s!==void 0&&(t.s=nb(e.s)),t)}catch(e){if(e instanceof _6)return null;throw e}}(e);if(!n)return;let r=this.caiu;if(this.calado=0,this.caiu=!1,this.epDele=n.ep,!this.anfitriao&&n.s&&n.ep>this.ep&&(this.pt=n.pt,this.comeca(n.s,n.ep)),n.pt===this.pt&&(this.outroQuer=n.rv),this.anfitriao&&this.confirmou&&(n.rp===this.ep||n.ep===0)){this.repete(n.ep?`pedido do convidado`:`convidado reabriu`);return}if(this.anfitriao&&(this.talvezRevanche(),r&&!this.acabou&&this.epDele===this.ep)){this.repete(`voltou da queda`);return}if(n.ep!==this.ep)return;this.confirmou=!0;let i=n.k-this.recebidos;i>n.ev.length?this.repete(`eventos perdidos`):(i>0&&(this.m.rede.fila.push(...n.ev.slice(n.ev.length-i)),this.recebidos=n.k),i>=0&&(this.promessa=Math.max(this.promessa,n.h)),i>=0&&n.n>this.conf&&(this.vao+=(Y(this.relogio-this.confEm,0,.2)-this.vao)*.08,this.conf=n.n,this.confEm=this.relogio-Y(t,0,.3),this.bateu>=0&&n.n>=this.bateu&&(this.mediu=!0,this.volta+=(Y(this.relogio-this.bateuEm-(n.n-this.bateu)*mv,0,1)-this.volta)*.4,this.bateu=-1),this.m.posicaoDoOutro(n.n,n.x,n.z)),this.anfitriao&&n.pj===this.m.e.pontosJogados&&n.d!==rb(this.m.e.placar,1)&&this.repete(`placar diferente`))}get sou(){let e=this.m.e;return(e.fase===`jogo`?+(e.ultimoGolpe===0):this.m.sacador)===0}get livre(){let e=this.m.e;return e.tick<this.m.golpeAvisado?!0:e.fase===`jogo`?e.bola.p.z>=-.9||e.tick<this.promessa:e.fase===`saque`&&e.lance>=0?e.t<e.lance+vy-.12:e.fase===`preparar`?e.tFase+mv<=this.m.rede.preparo:e.fase!==`saque`}ate(){let e=this.m.e;if(e.fase===`fim`)return(3.6-e.tFase)*ib;if(e.fase===`preparar`)return(this.m.rede.preparo-e.tFase)*ib;if(e.fase===`saque`&&e.lance>=0)return(e.lance+vy-.1-e.t)*ib;if(e.fase!==`jogo`)return 0;let t=e.jog[1],n=t.plano,r=t.raquetada?.tCont??(n&&n.tc>e.t?n.tc-.1:e.queda?.t??e.t);return Math.max(this.promessa+2-e.tick,(r-e.t)*ib+1)}velocidade(){let e=this.m.e;if(this.acabou)return 0;if(this.sou)return 1;if(this.m.golpeAvisado>e.tick)return 1.2;if(this.conf<0)return this.livre?.6:0;let t=(this.bateu>=0?this.bateu+(this.relogio-this.bateuEm-this.volta)*ib:this.conf+Math.min(.25,this.relogio-this.confEm)*ib)-this.folga-e.tick,n=this.ate();return t>0||n<3?Y(1+t/16,0,1.35):Y(n/Math.max(1,n-t),.3,1)}vao=.05;get folga(){return Y(6+this.vao*ib*.75,7,14)}promessa=0;avanca(e,t,n,r=()=>{}){if(e=Math.min(e,.1),this.relogio+=e,this.calado+=e,this.calado>2.5&&(this.caiu=!0),!this.pronto||this.acabou||this.pede)return this.temporiza(e),0;let i=this.velocidade();this.ritmo+=(i-this.ritmo)*(this.sou||i>this.ritmo?.5:.35),this.sou&&(this.ritmo=1),this.acum+=e*ib*this.ritmo;let a=0,o=gy,s=!1,c=this.ep;for(;this.acum>=1;){if(!this.sou&&!this.livre&&this.m.e.tick+1>this.conf){this.acum=Math.min(this.acum,1);break}this.acum--;let e=a===0?t():o;a===0&&(o={mx:e.mx,mz:e.mz,ev:[]}),r(),this.m.passo([e,gy]),a++,this.m.eventos.some(e=>e.t===`golpe`&&e.j===0)&&(this.bateu=this.m.e.tick,this.bateuEm=this.relogio);let i=this.m.rede.saida;if(i.length&&(this.saidaN+=i.length,this.ult.push(...i),this.ult=this.ult.slice(-8),i.length=0,s=!0),this.m.eventos.length&&n(this.m.eventos),this.m.rede.conflito){this.anfitriao?this.repete(this.m.rede.conflito):this.pede=this.ep;break}if(this.ep!==c||this.acabou)break}return s&&this.manda(!0),this.temporiza(e),this.parado=a?0:this.parado+e,this.anfitriao&&(a||this.conf!==this.confAnt?this.impasse=0:this.calado<1&&(this.impasse+=e),this.confAnt=this.conf,this.impasse>4&&(this.impasse=0,this.repete(`impasse `+JSON.stringify({f:this.m.e.fase,sac:this.m.sacador,u:this.m.e.ultimoGolpe,n:this.m.e.tick,c:this.conf,l:this.m.e.lance,z:this.m.e.bola.p.z,fila:this.m.rede.fila.map(e=>e.t+e.n)})))),a*mv}pede=0;confirmou=!1;proximoEnvio=0;temporiza(e){this.proximoEnvio-=e,this.proximoEnvio<=0&&(this.proximoEnvio=.025,this.manda(!1))}manda(e){let t=this.m.e,n=t.jog[0],r={ep:this.ep,rp:this.pede,n:t.tick,x:Math.round(n.x*1e3)/1e3,z:Math.round(n.z*1e3)/1e3,k:this.saidaN,ev:this.ult,h:this.m.rede.promessa,pj:t.pontosJogados,d:rb(t.placar,0),rv:this.querRevanche,pt:this.pt};this.anfitriao&&this.epDele!==this.ep&&(r.s=this.sinc),this.canal.envia(r,e)}},ob=()=>({diretos:0,erros:0,perfeitos:0,golpes:0,maxKmh:0,aces:0}),sb=new TextEncoder,cb=new TextDecoder,lb=e=>{let t=sb.encode(e);return[t.length>>8,t.length&255,...t]};function ub(e,t){let n=[],r=t.length;do{let e=r%128;(r=Math.floor(r/128))&&(e|=128),n.push(e)}while(r);let i=new Uint8Array(1+n.length+t.length);return i[0]=e,i.set(n,1),i.set(t,1+n.length),i}var db=class{url;topicos;aoChegar;aoAbrir;aberto=!1;atraso=999;pedi=0;ws=null;resto=new Uint8Array;pulso=0;volta=0;espera=700;fechado=!1;ultimo=0;constructor(e,t,n,r){this.url=e,this.topicos=t,this.aoChegar=n,this.aoAbrir=r,this.liga()}liga(){if(this.fechado)return;clearTimeout(this.volta);let e;try{e=new WebSocket(this.url,`mqtt`)}catch{this.cai();return}this.ws=e,e.binaryType=`arraybuffer`,this.resto=new Uint8Array;let t=window.setTimeout(()=>e.close(),8e3);e.onopen=()=>e.send(ub(16,[...lb(`MQTT`),4,2,0,30,...lb(`tbt${Math.random().toString(36).slice(2,14)}`)])),e.onmessage=n=>{n.data instanceof ArrayBuffer&&this.ws===e&&(this.ultimo=performance.now(),clearTimeout(t),this.le(new Uint8Array(n.data)))},e.onclose=e.onerror=()=>{clearTimeout(t),this.ws===e&&this.cai()}}cai(){let e=this.ws;this.ws=null,this.aberto=!1,clearInterval(this.pulso);try{e?.close()}catch{}this.fechado||(clearTimeout(this.volta),this.volta=window.setTimeout(()=>this.liga(),this.espera),this.espera=Math.min(8e3,this.espera*1.7))}toca(){this.pedi=performance.now(),this.ws?.send(ub(192,[]))}acorda(){if(this.espera=700,!this.ws)this.liga();else if(this.aberto){let e=this.ws,t=performance.now();try{e.send(ub(192,[]))}catch{this.cai();return}window.setTimeout(()=>{this.ws===e&&this.ultimo<t&&(this.cai(),this.liga())},2500)}}le(e){let t=new Uint8Array(this.resto.length+e.length);t.set(this.resto),t.set(e,this.resto.length);let n=0;for(;n+2<=t.length;){let e=0,r=1,i=n+1,a=!1;for(;i<t.length&&i<n+5;){let n=t[i++];if(e+=(n&127)*r,r*=128,!(n&128)){a=!0;break}}if(e>65536){this.cai();return}if(!a||i+e>t.length)break;let o=t[n]>>4,s=t.subarray(i,i+e);if(n=i+e,o===2){if(s[1]!==0){this.cai();return}this.ws.send(ub(130,[0,1,...this.topicos.flatMap(e=>[...lb(e),0])]))}else if(o===9)this.aberto=!0,this.espera=700,clearInterval(this.pulso),this.pulso=window.setInterval(()=>{performance.now()-this.ultimo>45e3?this.cai():this.toca()},12e3),this.toca(),this.aoAbrir(this);else if(o===13)this.pedi&&(this.atraso=performance.now()-this.pedi),this.pedi=0;else if(o===3&&e>2){let e=s[0]<<8|s[1],t=cb.decode(s.subarray(2,2+e));this.topicos.includes(t)&&this.aoChegar(t,s.slice(2+e))}}this.resto=t.slice(n)}publica(e,t,n=!1){if(!this.aberto||this.ws?.readyState!==1||this.ws.bufferedAmount>4e4)return!1;let r=lb(e),i=new Uint8Array(r.length+t.length);i.set(r),i.set(t,r.length);try{return this.ws.send(ub(n?49:48,i)),!0}catch{return!1}}fecha(){this.fechado=!0,clearTimeout(this.volta),clearInterval(this.pulso);let e=this.ws;this.ws=null,this.aberto=!1;try{e?.send(ub(224,[])),e?.close()}catch{}}},fb=`3dc4319608`,pb=[`wss://broker.hivemq.com:8884/mqtt`,`wss://broker.emqx.io:8084/mqtt`],mb=[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}],hb=27e5,gb=new TextEncoder,_b=new TextDecoder,vb=e=>Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``),yb=()=>vb(crypto.getRandomValues(new Uint8Array(8)));async function bb(e){let t=await crypto.subtle.importKey(`raw`,gb.encode(`tbt-sala-${e}`),`PBKDF2`,!1,[`deriveBits`]),n=new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,hash:`SHA-256`,salt:gb.encode(`turbo-beach-tennis`),iterations:12e4},t,384));return{topico:`tbt/${vb(n.slice(32,48))}`,chave:await crypto.subtle.importKey(`raw`,n.slice(0,32),`AES-GCM`,!1,[`encrypt`,`decrypt`])}}async function xb(e,t){let n=crypto.getRandomValues(new Uint8Array(12)),r=new Uint8Array(await crypto.subtle.encrypt({name:`AES-GCM`,iv:n},e,gb.encode(JSON.stringify(t)))),i=new Uint8Array(12+r.length);return i.set(n),i.set(r,12),i}async function Sb(e,t){if(t.length<29||t.length>4e4)return null;try{return JSON.parse(_b.decode(await crypto.subtle.decrypt({name:`AES-GCM`,iv:t.slice(0,12)},e,t.slice(12))))}catch{return null}}function Cb(e){return typeof e!=`object`||!e?null:typeof e.k==`string`&&e.k.length<12&&typeof e.de==`string`&&/^[0-9a-f]{16}$/.test(e.de)&&typeof e.n==`number`&&Number.isFinite(e.n)&&typeof e.v==`string`&&e.v.length<20?e:null}var wb=class{codigo;anfitriao;id;formato;avisa;chegaQ;teste;ouviD=-1e9;ouviR=-1e9;n=Date.now();ultQ=0;vistos=new Set;linhas=[];topico=``;chave=null;outro=``;fechada=!1;rel=[];pc=null;dc=null;oferta=0;tentaEm=0;guardados=[];filaPC=Promise.resolve();entrou=!1;jaAberta=!1;querComecar=!1;rodando=!1;ultRep=0;comecouEm=performance.now();disse=``;linhaEm=0;ping=0;quadros={direta:0,repasse:0};constructor(e,t,n,r,i,a,o={}){this.codigo=e,this.anfitriao=t,this.id=n,this.formato=r,this.avisa=i,this.chegaQ=a,this.teste=o,bb(e).then(e=>{if(this.fechada)return;this.topico=e.topico,this.chave=e.chave;let n=t?[`${e.topico}/a`]:[`${e.topico}/c`,`${e.topico}/s`];this.linhas=(o.servidores??pb).map(e=>new db(e,n,(e,t)=>this.bruto(e,t),()=>this.abriu()))}),this.rel.push(window.setInterval(()=>this.batida(),500))}get rota(){let e=performance.now();return e-this.ouviD<1200?`direta`:e-this.ouviR<3e3?`repasse`:`nenhuma`}get parceiro(){return this.outro}retoma(e){this.outro=/^[0-9a-f]{16}$/.test(e)?e:``,this.rodando=!!this.outro}get temLinha(){return this.linhas.some(e=>e.aberto)||this.dc?.readyState===`open`}abriu(){this.linhaEm||=performance.now(),this.anfitriao?(this.placa(),this.jaAberta||(this.jaAberta=!0,this.avisa({t:`aberta`}))):this.batida()}async placa(){if(!this.chave||this.fechada)return;let e=await xb(this.chave,{k:`placa`,de:this.id,n:Date.now(),v:fb,d:{com:this.outro,formato:this.formato}});for(let t of this.linhas)t.publica(`${this.topico}/s`,e,!0)}async bruto(e,t){if(!this.chave||this.fechada)return;let n=Cb(await Sb(this.chave,t));if(!n||n.de===this.id||this.fechada)return;let r=`${n.de}${n.n}`;this.vistos.has(r)||(this.vistos.add(r),this.vistos.size>4e3&&(this.vistos=new Set([...this.vistos].slice(2e3))),e.endsWith(`/s`)?n.k===`placa`&&!this.entrou&&Date.now()-n.n<hb&&this.viuPlaca(n):this.atrasa(()=>{(this.teste.rota!==`direta`||n.k!==`q`)&&(n.de===this.outro&&(this.ouviR=performance.now()),this.trata(n))},n.k===`q`))}atrasa(e,t){let{atraso:n=0,variacao:r=0,perda:i=0}=this.teste;t&&Math.random()<i||(n||r?setTimeout(()=>{this.fechada||e()},n+Math.random()*r):e())}viuPlaca(e){let t=e.d??{};e.v===`3dc4319608`?typeof t.com==`string`&&t.com&&t.com!==this.id?this.diz({t:`cheia`}):(this.existe=!0,window.setTimeout(()=>{!this.entrou&&!this.fechada&&this.diz({t:`dormindo`})},2500)):this.diz({t:`versao`})}existe=!1;diz(e){this.disse!==e.t&&(this.disse=e.t,this.avisa(e))}async manda(e,t,n=!0){let r={k:e,de:this.id,n:++this.n,v:fb,d:t};if(this.dc?.readyState===`open`)try{this.dc.send(JSON.stringify(r))}catch{}if(!this.chave||!this.linhas.length)return;let i=await xb(this.chave,r);this.publica(i,n)}publica(e,t){let n=`${this.topico}/${this.anfitriao?`c`:`a`}`;for(let r of[...this.linhas].sort((e,t)=>e.atraso-t.atraso))if(r.publica(n,e)&&!t)break}batida(){if(this.fechada)return;let e=performance.now();this.anfitriao?(this.outro&&!this.rodando&&this.manda(`ok`,{com:this.outro,formato:this.formato}),this.outro&&this.direto(e)):this.entrou&&this.rodando||(this.linhas.some(e=>e.aberto)?(this.manda(`oi`,{pronto:this.querComecar}),!this.entrou&&!this.existe&&e-this.linhaEm>7e3&&this.diz({t:`inexistente`})):e-this.comecouEm>12e3&&this.diz({t:`semRede`})),this.rodando&&this.manda(`ping`,{t:Math.round(e)},!1)}trata(e){if(this.fechada)return;let t=typeof e.d==`object`&&e.d!==null?e.d:{};if(this.anfitriao&&e.k===`oi`){if(e.v!==`3dc4319608`){this.manda(`versao`,{com:e.de}),this.outro||this.diz({t:`versao`});return}if(this.outro&&this.outro!==e.de){this.manda(`cheia`,{com:e.de});return}this.outro||(this.outro=e.de,this.disse=``,this.placa(),this.avisa({t:`chegou`})),this.ouviR=performance.now(),t.pronto===!0&&(this.rodando||(this.rodando=!0,this.avisa({t:`pronto`}))),this.rodando&&(this.tentaEm=0),this.manda(`ok`,{com:e.de,formato:this.formato})}else if(!this.anfitriao&&!this.entrou&&[`ok`,`cheia`,`versao`].includes(e.k)&&t.com===this.id){if(e.k===`cheia`)this.diz({t:`cheia`});else if(e.k===`versao`||e.v!==`3dc4319608`)this.diz({t:`versao`});else{let n=t.formato;if(n!==`relampago`&&n!==`curto`&&n!==`oficial`)return;this.outro=e.de,this.entrou=!0,this.formato=n,this.ouviR=performance.now(),this.avisa({t:`dentro`,formato:n})}}else if(e.de===this.outro)switch(e.k){case`q`:if(e.n<=this.ultQ)return;this.ultQ=e.n,this.anfitriao||(this.rodando=!0),this.chegaQ(e.d);break;case`ping`:typeof t.t==`number`&&Number.isFinite(t.t)&&this.manda(`pong`,{t:t.t},!1);break;case`pong`:if(typeof t.t==`number`){let e=performance.now()-t.t;e>=0&&e<5e3&&(this.ping=this.ping?this.ping*.7+e*.3:e)}break;case`tchau`:this.anfitriao&&!this.rodando&&(this.outro=``,this.placa()),this.avisa({t:`saiu`});break;case`fora`:this.avisa({t:`fora`});break;case`voltei`:this.avisa({t:`voltou`});break;case`sinal`:this.sinal(t)}}comecar(){this.querComecar=!0,this.batida()}envia(e,t){let n=performance.now(),r={k:`q`,de:this.id,n:++this.n,v:fb,d:e},i=this.dc?.readyState===`open`&&this.teste.rota!==`repasse`;if(i)try{this.dc.send(JSON.stringify(r)),this.quadros.direta++}catch{}i&&n-this.ouviD<700||!t&&n-this.ultRep<58||(this.ultRep=n,this.chave&&xb(this.chave,r).then(e=>{this.quadros.repasse++,this.publica(e,!0)}))}avisaFora(e){if(this.manda(e?`fora`:`voltei`),!e){for(let e of this.linhas)e.acorda();this.tentaEm=0}}religa(){for(let e of this.linhas)e.acorda();this.tentaEm=0}direto(e){if(this.teste.rota===`repasse`||typeof RTCPeerConnection>`u`||e-this.ouviD<2500||e<this.tentaEm)return;this.tentaEm=e+12e3,this.novaPC(++this.oferta||1);let t=this.pc;this.liga(t.createDataChannel(`j`,{ordered:!1,maxRetransmits:0})),t.createOffer().then(e=>t.setLocalDescription(e)).then(()=>this.manda(`sinal`,{r:this.oferta,sdp:t.localDescription.sdp,t:`offer`})).catch(()=>{})}novaPC(e){this.pc?.close(),this.oferta=e,this.guardados=[];let t=this.pc=new RTCPeerConnection({iceServers:this.teste.ice??mb,iceTransportPolicy:this.teste.politica});t.onicecandidate=n=>{n.candidate&&this.pc===t&&this.manda(`sinal`,{r:e,c:n.candidate.candidate,m:n.candidate.sdpMid})},t.ondatachannel=e=>{this.pc===t&&this.liga(e.channel)}}liga(e){this.dc=e,e.onopen=()=>{this.ping=0;try{e.send(JSON.stringify({k:`ola`,de:this.id,n:++this.n,v:fb}))}catch{}},e.onmessage=e=>{if(typeof e.data!=`string`||e.data.length>4e4)return;let t;try{t=JSON.parse(e.data)}catch{return}let n=Cb(t);n&&n.de===this.outro&&this.teste.rota!==`repasse`&&this.atrasa(()=>{this.ouviD=performance.now();let e=`${n.de}${n.n}`;this.vistos.has(e)||(this.vistos.add(e),this.trata(n))},n.k===`q`)}}sinal(e){if(this.teste.rota===`repasse`||typeof RTCPeerConnection>`u`)return;let t=e.r;typeof t==`number`&&Number.isFinite(t)&&(this.filaPC=this.filaPC.then(async()=>{if(typeof e.sdp==`string`&&e.sdp.length<2e4){if(!this.anfitriao&&e.t===`offer`){let n=this.guardR===t?this.guardados:[];this.novaPC(t);let r=this.pc;await r.setRemoteDescription({type:`offer`,sdp:e.sdp}),await r.setLocalDescription(await r.createAnswer()),this.manda(`sinal`,{r:t,sdp:r.localDescription.sdp,t:`answer`});for(let e of n)await r.addIceCandidate(e)}else if(this.anfitriao&&e.t===`answer`&&t===this.oferta&&this.pc?.signalingState===`have-local-offer`){await this.pc.setRemoteDescription({type:`answer`,sdp:e.sdp});for(let e of this.guardados.splice(0))await this.pc.addIceCandidate(e)}}else if(typeof e.c==`string`&&e.c.length<500){let n={candidate:e.c,sdpMid:typeof e.m==`string`?e.m.slice(0,10):`0`};t===this.oferta&&this.pc?.remoteDescription?await this.pc.addIceCandidate(n):(this.guardR!==t&&t!==this.oferta&&(this.guardados=[]),this.guardR=t,this.guardados.push(n),this.guardados.length>40&&this.guardados.shift())}}).catch(()=>{}))}guardR=-1;fecha(e=!0){if(this.fechada)return;if(e&&this.outro&&this.manda(`tchau`),this.anfitriao)for(let e of this.linhas)e.publica(`${this.topico}/s`,new Uint8Array,!0);this.fechada=!0,this.rel.forEach(clearInterval);let{linhas:t,pc:n}=this;window.setTimeout(()=>{t.forEach(e=>e.fecha()),n?.close()},400)}encerraJa(){if(this.dc?.readyState===`open`)try{this.dc.send(JSON.stringify({k:`fora`,de:this.id,n:++this.n,v:fb}))}catch{}}},Tb=`tbt-teste.sala`,Eb=e=>document.getElementById(e),e8={relampago:`partida rápida, até 7 pontos`,curto:`set curto, até 4 games`,oficial:`partida oficial, melhor de 3 sets`},t8=60,n8=class{j;teste;sala=null;d=null;tela=``;esperou=0;sumiu=0;acabouTudo=!1;salvo=0;foraEle=!1;constructor(e,t){this.j=e,this.teste=t,document.addEventListener(`visibilitychange`,()=>{this.sala&&(document.hidden?(this.sumiu=performance.now(),this.sala.avisaFora(!0),this.guarda()):(this.sala.avisaFora(!1),this.d?.pronto&&!this.d.acabou&&performance.now()-this.sumiu>700&&this.d.pedeRepetir(`tela`)))}),addEventListener(`online`,()=>this.sala?.religa()),addEventListener(`pagehide`,()=>{this.guarda(),this.sala?.encerraJa()}),Eb(`slIn`).addEventListener(`keydown`,e=>{e.key===`Enter`&&Eb(`slA`).click()})}get jogando(){return!!this.d?.pronto}mostra(e){this.tela=e.id,Eb(`slTit`).textContent=e.tit,Eb(`slTxt`).textContent=e.txt??``,Eb(`slTxt`).hidden=!e.txt,Eb(`slCod`).hidden=!e.codigo,Eb(`slCod`).textContent=e.codigo??``,Eb(`slForm`).hidden=!e.formato,Eb(`slDig`).hidden=!e.digita,Eb(`slGira`).hidden=!e.gira;for(let[t,n]of[[`slA`,e.a],[`slB`,e.b],[`slC`,e.c]]){let e=Eb(t);e.hidden=!n,n&&(e.textContent=n[0],e.onclick=()=>{this.j.clique(),n[1]()})}Eb(`sala`).hidden=!1}some(){this.tela=``,Eb(`sala`).hidden=!0,Eb(`slIn`).blur()}voltar=[`Voltar ao início`,()=>this.sair()];abre(){this.j.formatos(`slSeg`),this.mostra({id:`escolha`,tit:`Jogar online`,txt:`Você contra outra pessoa, cada um no seu celular.`,formato:!0,a:[`Criar sala`,()=>this.criar()],b:[`Tenho um código`,()=>this.digitar()],c:[`Voltar`,()=>this.some()]})}digitar(e=``){Eb(`slIn`).value=``,this.mostra({id:`digitar`,tit:`Entrar numa sala`,txt:e||`Digite o código de 6 letras e números que você recebeu.`,digita:!0,a:[`Entrar`,()=>{let e=f6(Eb(`slIn`).value);e?this.entrar(e):this.digitar(`Esse código não está completo ou tem um caractere que não usamos. São 6 letras e números.`)}],b:[`Voltar`,()=>this.abre()]}),Eb(`slIn`).focus()}criar(e=d6(),t){this.liga(new wb(e,!0,t?.id??yb(),t?.formato??this.j.formato(),e=>this.aviso(e),e=>this.d?.recebe(e),this.teste)),this.mostra({id:`criando`,tit:`Criando a sala`,txt:`Conectando.`,gira:!0,b:[`Cancelar`,()=>this.sair()]}),t?.r&&(this.sala.retoma(t.outro),this.d=new ab(!0,this.sala,this.j.T(),t.formato,0,t.r),this.mostra({id:`volta`,tit:`Voltando para a partida`,txt:`Procurando seu adversário.`,gira:!0,b:this.voltar}))}entrar(e,t){this.liga(new wb(e,!1,t?.id??yb(),`relampago`,e=>this.aviso(e),e=>this.d?.recebe(e),this.teste)),this.mostra({id:`entrando`,tit:`Entrando na sala`,codigo:e,txt:`Procurando quem te convidou.`,gira:!0,b:[`Cancelar`,()=>this.sair()]})}liga(e){this.sala?.fecha(),this.sala=e,this.d=null,this.acabouTudo=!1,this.esperou=0,this.foraEle=!1,this.guarda()}link(){return`${location.origin}${location.pathname.replace(/index\.html$/,``)}?sala=${this.sala.codigo}`}async convida(){let e=this.link(),t=`Bora jogar Turbo Beach Tennis? Toque no link para entrar na minha sala.`;if(navigator.share)try{await navigator.share({title:`Turbo Beach Tennis`,text:t,url:e});return}catch(e){if(e.name===`AbortError`)return}window.open(`https://wa.me/?text=${encodeURIComponent(`${t} ${e}`)}`,`_blank`,`noopener`)}async copia(){let e=this.link();try{await navigator.clipboard.writeText(e),Eb(`slB`).textContent=`Link copiado`,setTimeout(()=>{this.tela===`espera`&&(Eb(`slB`).textContent=`Copiar link`)},2e3)}catch{prompt(`Copie o link:`,e)}}espera(e=`Mande o convite e deixe esta tela aberta. A partida começa quando a outra pessoa entrar.`){this.mostra({id:`espera`,tit:`Sala criada`,codigo:this.sala.codigo,txt:e,a:[`Enviar convite`,()=>void this.convida()],b:[`Copiar link`,()=>void this.copia()],c:[`Cancelar`,()=>this.sair()]})}erro(e,t,n){this.mostra({id:`erro`,tit:e,txt:t,a:n??this.voltar,b:n?this.voltar:void 0})}aviso(e){let t=this.sala;if(t&&!this.acabouTudo)switch(e.t){case`aberta`:this.d||this.espera();break;case`chegou`:this.mostra({id:`chegou`,tit:`Seu adversário entrou`,txt:`A partida começa quando ele tocar em Começar.`,gira:!0,b:[`Cancelar`,()=>this.sair()]});break;case`pronto`:this.d=new ab(!0,t,this.j.T(),t.formato,Math.random()*2**30|0),this.guarda();break;case`dentro`:this.mostra({id:`dentro`,tit:`Você entrou na sala`,codigo:t.codigo,txt:`Vai ser ${e8[e.formato]}. Você é o jogador de baixo.`,a:[`Começar`,()=>{this.d=new ab(!1,t,this.j.T(),e.formato,0),t.comecar(),this.guarda(),this.mostra({id:`preparando`,tit:`Preparando a partida`,txt:`Só um instante.`,gira:!0,b:this.voltar})}],b:[`Ver controles`,()=>this.j.ajuda()],c:this.voltar});break;case`dormindo`:this.d||this.mostra({id:`dormindo`,tit:`A sala está aberta`,codigo:t.codigo,txt:`Quem te convidou saiu da tela do jogo. Peça para voltar ao jogo: você entra sozinho assim que ele voltar.`,gira:!0,b:this.voltar});break;case`inexistente`:this.erro(`Sala não encontrada`,`Não achamos a sala ${t.codigo}. Ela pode ter sido fechada. Confira o código ou peça um convite novo.`,[`Digitar outro código`,()=>{this.sair(),this.digitar()}]);break;case`cheia`:this.erro(`Sala cheia`,`Já tem duas pessoas nesta sala. Peça outro convite ou crie a sua.`,[`Criar minha sala`,()=>{this.sair(),this.criar()}]);break;case`versao`:this.erro(`Versões diferentes`,`Os dois celulares estão com versões diferentes do jogo. Fechem e abram o jogo de novo nos dois.`,[`Atualizar o jogo`,()=>{t.anfitriao&&this.sair(),location.reload()}]);break;case`semRede`:this.erro(`Sem conexão`,`Não conseguimos chegar à internet para achar a sala. Confira o Wi-Fi ou os dados móveis e tente de novo.`,[`Tentar de novo`,()=>{let e=t.codigo;this.sair(),this.entrar(e)}]);break;case`saiu`:this.d?.pronto?this.fim(`Seu adversário saiu`,`Ele encerrou a partida.`):t.anfitriao?(this.d=null,this.espera(`Quem tinha entrado saiu. A sala continua aberta para outra pessoa.`)):this.fim(`A sala foi fechada`,`Quem te convidou fechou a sala.`);break;case`fora`:this.foraEle=!0;break;case`voltou`:this.foraEle=!1}}fim(e,t){this.acabouTudo=!0,this.esquece(),this.erro(e,t)}conexao(){let e=this.sala;return!e||e.rota===`nenhuma`?``:`Conexão ${e.rota===`direta`?`direta`:`por servidor no exterior`}: ${Math.round(e.ping)} ms.`}confirmaSaida(){this.mostra({id:`sair`,tit:`Partida online`,txt:`A partida não para enquanto esta tela está aberta. ${this.conexao()}`,a:[`Continuar`,()=>this.some()],b:[`Sair da partida`,()=>this.sair()],c:[`Ver controles`,()=>this.j.ajuda()]})}sair(){let e=this.sala,t=!!this.d;if(this.sala=null,this.d=null,this.acabouTudo=!1,this.esquece(),e?.fecha(),this.some(),new URLSearchParams(location.search).has(`sala`)){let e=new URL(location.href);e.searchParams.delete(`sala`),history.replaceState(null,``,e)}t&&this.j.saiu()}vigia(e){let t=this.d,n=this.sala;if(!t||!n||this.acabouTudo||!n.temLinha&&!n.anfitriao&&!t.pronto)return;if(!t.pronto){[`preparando`,`chegou`,`volta`].includes(this.tela)&&(this.esperou+=e,this.esperou>t8&&this.fim(`Não deu para começar`,`O outro celular parou de responder.`));return}if([`preparando`,`chegou`,`volta`,`criando`,`espera`].includes(this.tela)&&(this.some(),this.esperou=0,this.j.comecou()),t.estimaVolta(n.ping/1e3),t.calado>2.5&&!t.acabou){this.esperou+=e;let t=Math.max(0,Math.ceil(t8-this.esperou));if(!t){this.fim(`A partida acabou`,`A conexão não voltou a tempo.`);return}let r=!navigator.onLine||!n.temLinha,i=r?`Você ficou sem internet`:this.foraEle?`Seu adversário saiu da tela`:`Conexão perdida`,a=`${r?`Tentando reconectar.`:`Esperando seu adversário voltar.`} O ponto recomeça quando a conexão voltar. ${t} s`;this.tela===`caiu`?(Eb(`slTit`).textContent=i,Eb(`slTxt`).textContent=a):this.mostra({id:`caiu`,tit:i,txt:a,gira:!0,b:[`Sair da partida`,()=>this.sair()]})}else this.esperou=0,this.tela===`caiu`&&this.some();let r=performance.now();r-this.salvo>2e3&&(this.salvo=r,this.guarda())}guarda(){let e=this.sala;if(e&&!this.acabouTudo)try{let t={codigo:e.codigo,anf:e.anfitriao,id:e.id,outro:e.parceiro,em:Date.now(),formato:e.formato,r:e.anfitriao&&this.d?.pronto?this.d.retomada:void 0};sessionStorage.setItem(Tb,JSON.stringify(t))}catch{}}esquece(){try{sessionStorage.removeItem(Tb)}catch{}}aoAbrir(){let e=new URLSearchParams(location.search).get(`sala`),t=f6(e??``),n=null;try{let e=JSON.parse(sessionStorage.getItem(Tb)??`null`);e&&f6(e.codigo)&&/^[0-9a-f]{16}$/.test(e.id)&&Date.now()-e.em<3e5&&(e.r&&={s:e.r.s,ep:e.r.ep|0,pt:e.r.pt|0},n=e)}catch{n=null}if(n?.r)try{nb(n.r.s)}catch{n.r=void 0}n&&(!e||n.codigo===t)?n.anf?this.criar(n.codigo,n):this.entrar(n.codigo,n):e!==null&&(t?this.entrar(t):this.erro(`Convite com defeito`,`O código deste link está incompleto. Peça para enviarem de novo.`))}},$=e=>document.getElementById(e),r8=(e,t)=>{try{let n=localStorage.getItem(i8(e));return n?{...t,...JSON.parse(n)}:t}catch{return t}},i8=e=>`tbt-teste.${e}`,a8=(e,t)=>{try{localStorage.setItem(i8(e),JSON.stringify(t))}catch{}},o8=[[`relampago`,`Rápida, até 7`],[`curto`,`Set curto`],[`oficial`,`Oficial`]],s8=[[`assistido`,`Assistido`,`Ele corre sozinho e perdoa mais o seu tempo. Você decide o golpe, a direção, a força e a hora.`],[`semi`,`Semi`,`Ele corre sozinho, mas arrastar o polegar esquerdo manda nele. O tamanho do gesto também muda um pouco a altura da bola.`],[`avancado`,`Avançado`,`Você corre com o polegar esquerdo e bate com o direito, sem ajuda no tempo. Gesto comprido manda alta e funda; curto, rasante.`]],c8=`Ele corre sozinho. Segure o dedo onde quer mandar a bola e solte na hora certa. Segurar mais dá mais força.`,l8=e=>`<svg viewBox="0 0 56 48">${e}</svg>`,u8=[l8(`<path d="M10 24h36" stroke-dasharray="3 5"/><path d="M28 18V5M22 10l6-6 6 6M28 30v13M22 38l6 6 6-6"/>`),`Subir ou recuar`,`Depois de bater, com a bola indo: deslize para cima para ir à rede, para baixo para ir ao fundo. É uma aposta: se ele ler, você demora a voltar.`],d8={longe:`Longe da rede: curta fica alta`,baixa:`Bola baixa: curta sobe demais`,alta:`Bola alta: melhor atacar`,forte:`Bola rápida: curta escapa`,torto:`Sem equilíbrio para a curta`},f8={gesto:[[l8(`<path d="M22 38 34 11M26 14l8-3 2 8"/>`),`Ataque`,`Deslize para cima. Incline para mirar. Bola alta vira smash; se ela passou por cima, gancho.`],u8,[l8(`<circle cx="28" cy="24" r="4"/><circle cx="28" cy="24" r="11" stroke-dasharray="3 5"/>`),`Bloqueio`,`Toque rápido. É o golpe mais seguro. No fundo da quadra vira leque.`],[l8(`<circle cx="28" cy="35" r="4"/><path d="M12 30C16 4 40 4 44 30M39 26l5 4 4-5"/>`),`Lob`,`Segure parado e solte: bola alta e funda. No saque, é o saque alto.`],[l8(`<path d="M28 10v26M22 30l6 7 6-7"/>`),`Curta`,`Deslize para baixo. Só fica boa perto da rede, com a bola mansa e na altura da fita: aí aparece uma setinha amarela.`],[l8(`<path d="M18 39C16 24 22 14 38 12M32 7l7 5-5 6"/>`),`Efeito`,`Faça o gesto em curva: a bola curva junto.`]],alvo:[[l8(`<path d="M10 40 18 8h20l8 32z"/><circle cx="33" cy="16" r="4"/>`),`Ataque`,`Segure no fundo da quadra dele e solte.`],u8,[l8(`<path d="M10 40 18 8h20l8 32z"/><path d="M20 18c4-9 12-9 14 0"/>`),`Lob`,`Toque rápido no fundo da quadra dele.`],[l8(`<path d="M10 40 18 8h20l8 32zM13 27h30"/><circle cx="26" cy="22" r="3"/>`),`Curta`,`Toque perto da rede, do lado dele.`],[l8(`<path d="M10 40 18 8h20l8 32zM13 27h30"/><circle cx="28" cy="34" r="3"/>`),`Bloqueio`,`Toque na sua metade da quadra.`]]},p8=[[`Padrão`,{}],[`Mais fácil`,{ritmo:.74,assistTiming:.5,assistRede:.95,janelaTiming:.26,iaErro:1.25}],[`Tempo real`,{ritmo:1}],[`Sem ajudas`,{assistTiming:0,assistRede:0,assistMov:0,compensaTela:0}],[`Trocas longas`,{alcance:1.3,velJogador:4.2,potencia:.95,pressao:.7,forcaSmash:.85}],[`Pancadaria`,{potencia:1.3,velJogador:4,topspin:1.5,forcaSmash:1.1}]],m8=1.12,h8=new class{T=fv(r8(`ajustes`,{}));pref=r8(`pref`,{rival:0,nivel:0,formato:`relampago`,controle:`assistido`,alvo:!1,som:!0,viuComo:!1,jogos:0});migraPref(){let e=this.pref;e.esquema&&(e.esquema===`dois`&&(e.controle=`semi`),e.esquema===`alvo`&&(e.alvo=!0),delete e.esquema,a8(`pref`,e)),e.controle in E2||(e.controle=`assistido`)}get porAlvo(){return this.pref.controle===`assistido`&&this.pref.alvo}aplicaControle(){let e=this.pref.controle;this.toque.esquema=((e,t)=>e===`assistido`?t?`alvo`:`polegar`:`dois`)(e,this.pref.alvo),this.toque.altura=[1,.5,0][E2[e]],this.m&&(this.m.e.jog[0].ajuda=E2[e])}on;noRede=!1;ptRede=0;get livre(){return this.modo===`menu`&&!this.noRede&&!this.on?.sala}Ton={...dv};get Tj(){return this.noRede?this.Ton:this.T}get riv(){return this.noRede?(this.on.sala?.codigo.charCodeAt(0)??0)%p2.length:this.pref.rival}treino=null;modo=`menu`;m;ia;som=new o4;toque;r;cena=new gi;cam=new gp(46,1,.1,900);arena;fx=new c6;bonecos=[];bEu;ant={b:new K,j:[{x:0,z:0},{x:0,z:0}]};bola=new K;acum=0;ultimo=0;congela=0;lento=1;lentoAte=0;treme=0;tVis=0;camP=new K(0,2,8);camA=new K(0,1,0);avisoT=0;golpeT=0;dpr=1;dprMax=2;tempos=[];esperaAdapt=2;quadros=0;piorQ=0;fps=0;msCpu=0;diag=!1;ctxDedo;dedoLimpo=!0;qual=`alta`;anguloMenu=0;pontosVistos=0;largArena=0;patro;vig=null;frase=``;progresso(e){document.querySelector(`.barra i`).style.width=`${e}%`}async iniciar(){let e=$(`tela`),t=navigator.deviceMemory??8;this.qual=t<=3||(navigator.hardwareConcurrency??8)<=4&&t<=4?`media`:`alta`;let n=new URLSearchParams(location.search).get(`q`);(n===`baixa`||n===`media`||n===`alta`)&&(this.qual=n),this.r=new cv({canvas:e,antialias:!0,powerPreference:`default`,stencil:!1}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,mm.tonemapping_pars_fragment=mm.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) {
    vec3 c = max(color, 0.0) * toneMappingExposure; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(mix(vec3(l), c, 1.1), 0.0);
    c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14); float k = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c *= mix(vec3(0.94, 0.99, 1.09), vec3(1.025, 1.0, 0.965), smoothstep(0.05, 0.6, k)); return clamp(c, 0.0, 1.0); }`),this.r.toneMapping=5,this.r.toneMappingExposure=.62,this.dprMax=Math.min(devicePixelRatio||1,this.qual===`baixa`?1.25:2),this.dpr=this.dprMax,e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.pausar()}),e.addEventListener(`webglcontextrestored`,()=>location.reload()),this.progresso(15);let[r,,]=await Promise.all([w3(),x4(`m`),x4(`f`),document.fonts?.ready]);this.patro=r,this.progresso(55);let i=await e6(r.arena.raquete,256,222,!0);this.arena=await s6(this.T,r,this.qual),this.largArena=this.T.largura+this.T.alturaRede*10,this.cena.add(this.arena.grupo,this.fx.grupo),this.progresso(80);let a=new hh(this.r),o=new gi,s=this.arena.grupo.children.find(e=>e.geometry?.type===`SphereGeometry`).clone();s.scale.setScalar(50),o.add(s);let c=new _s(new cl(60,24),new Eo({color:`#c99a62`}));c.rotation.x=-Math.PI/2,c.position.y=-2,o.add(c),this.cena.environment=a.fromScene(o,.03).texture,this.cena.environmentIntensity=1,a.dispose(),this.cena.fog=new hi(`#f0b98c`,70,460),this.bEu=new v3(await x4(`m`),l6[0].visual,i),this.cena.add(this.bEu.raiz);for(let e of l6.slice(1)){let t=new v3(await x4(e.visual.corpo),{...e.visual,altura:e.visual.altura*m8,longe:!0},i);t.raiz.visible=!1,this.cena.add(t.raiz),this.bonecos.push(t)}this.toque=new a4(e,()=>this.Tj,(e,t)=>this.noChao(e,t)),this.migraPref(),this.aplicaControle(),this.ctxDedo=$(`dedo`).getContext(`2d`),this.on=new n8({T:()=>this.Ton,formato:()=>this.pref.formato,formatos:e=>this.segFormato(e),clique:()=>this.som.clique(),comecou:()=>void this.comecar(!0),saiu:()=>{$(`fim`).hidden=!0,this.abreMenu()},ajuda:()=>this.abreComo(!1)},this.testeRede()),this.telas(),this.nova(),this.abreMenu(),this.redimensiona(),addEventListener(`resize`,()=>this.redimensiona()),(window.visualViewport??window).addEventListener(`resize`,()=>this.redimensiona()),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.noRede||this.pausar(),this.som.dormir()):(this.ultimo=0,this.pref.som&&this.som.acordar())});for(let e of[`pointerup`,`touchend`,`keydown`])addEventListener(e,()=>{this.pref.som&&this.som.acordar()},{passive:!0});this.som.silenciar(!this.pref.som),this.r.compile(this.cena,this.cam),this.progresso(100),$(`carga`).style.opacity=`0`,setTimeout(()=>$(`carga`).hidden=!0,500),new URLSearchParams(location.search).has(`teste`)&&(window.tbt=this),this.r.setAnimationLoop(e=>this.quadro(e/1e3)),new URLSearchParams(location.search).has(`ajustes`)&&this.abreAjustes(),this.on.aoAbrir()}testeRede(){let e=new URLSearchParams(location.search);if(!e.has(`teste`))return{};let t=t=>Math.max(0,Math.min(3e3,Number(e.get(t))||0)),n=e.get(`rota`);return{atraso:t(`atraso`),variacao:t(`variacao`),perda:Math.min(.9,t(`perda`)),rota:n===`repasse`||n===`direta`?n:void 0,politica:e.get(`ice`)===`relay`?`relay`:void 0}}segFormato(e){this.seg(e,o8,()=>this.pref.formato,e=>{this.pref.formato=e})}seg(e,t,n,r){let i=$(e),a=()=>{for(let e of Array.from(i.children))e.setAttribute(`aria-pressed`,String(e.dataset.v===n()))};i.replaceChildren(...t.map(([e,t])=>{let n=document.createElement(`button`);return n.textContent=t,n.dataset.v=e,n.onclick=()=>{this.som.clique(),r(e),a(),a8(`pref`,this.pref)},n})),a()}telas(){$(`versao`).textContent=`Versão 0.6.0 de teste, 3dc4`,this.seg(`sgNivel`,m2.map((e,t)=>[String(t),e===`Intermediário`?`Médio`:e===`Profissional`?`Pro`:e]),()=>String(this.pref.nivel),e=>{this.pref.nivel=+e}),this.segFormato(`sgFormato`),this.seg(`sgEsquema`,s8.map(([e,t])=>[e,t]),()=>this.pref.controle,e=>{this.pref.controle=e,this.aplicaControle(),this.pintaComo()}),this.seg(`sgAlvo`,[[`0`,`Por gesto`],[`1`,`Toque no alvo`]],()=>this.pref.alvo?`1`:`0`,e=>{this.pref.alvo=e===`1`,this.aplicaControle(),this.pintaComo()});let e=(e,t)=>{$(e).onclick=()=>{this.som.clique(),t()}},t=e=>{this.pref.rival=(this.pref.rival+e+p2.length)%p2.length,a8(`pref`,this.pref),this.pintaRival()};e(`rvAnt`,()=>t(-1)),e(`rvProx`,()=>t(1)),e(`btJogar`,()=>this.pref.viuComo?this.comecar():this.abreComo(!0)),e(`btControles`,()=>this.abreComo(!1)),e(`btPControles`,()=>this.abreComo(!1)),e(`btAjustes`,()=>this.abreAjustes()),e(`btPAjustes`,()=>{$(`pausa`).hidden=!0,this.abreAjustes()}),e(`btFAjustes`,()=>this.abreAjustes()),e(`btSom`,()=>{let e=this.pref.musica!==!1;this.pref.som?e?this.pref.musica=!1:this.pref.som=!1:(this.pref.som=!0,this.pref.musica=!0),a8(`pref`,this.pref),this.som.silenciar(!this.pref.som),this.pref.som&&(this.som.acordar(),this.som.ponto(!0)),this.pintaSom()}),this.pintaSom(),e(`btOnline`,()=>this.on.abre()),e(`btTreino`,()=>this.abreTreino()),e(`btTrVoltar`,()=>{$(`treinos`).hidden=!0,this.treino&&this.modo===`pausa`&&this.continuar()}),e(`btTrSeq`,()=>this.comecarTreino()),e(`btTrGolpes`,()=>{this.modo=`pausa`,this.toque.ligado=!1,this.toque.solta(),this.abreTreino()}),e(`btTrLado`,()=>{this.treino?.outroLado(),this.pintaLicao(),this.pintaRetorno(null)}),e(`btTrLento`,()=>{this.devagar=!this.devagar,$(`btTrLento`).setAttribute(`aria-pressed`,String(this.devagar))}),e(`btPular`,()=>{this.treino&&this.avisosTreino([this.treino.pular()])}),e(`btPausa`,()=>this.noRede?this.on.confirmaSaida():this.pausar()),e(`btVoltar`,()=>this.continuar()),e(`btReiniciar`,()=>{$(`pausa`).hidden=!0,this.treino?this.comecarTreino(this.treino.livre?this.treino.licao.id:void 0):this.comecar()}),e(`btSair`,()=>{$(`pausa`).hidden=!0,this.abreMenu()}),e(`btDeNovo`,()=>{this.noRede?this.on.d?.revanche():($(`fim`).hidden=!0,this.comecar())}),e(`btTrocar`,()=>{this.noRede?this.on.sair():($(`fim`).hidden=!0,this.abreMenu())}),e(`btFecha`,()=>{$(`ajustes`).hidden=!0,this.modo===`pausa`&&($(`pausa`).hidden=!1)}),this.montaAjustes()}devagar=!1;abreTreino(){$(`trLista`).replaceChildren(...w2.map(e=>{let t=document.createElement(`button`);return t.textContent=e.nome,t.onclick=()=>{this.som.clique(),this.comecarTreino(e.id)},t})),$(`treinos`).hidden=!1}comecarTreino(e){$(`treinos`).hidden=!0,this.comecar(!1).then(()=>{this.treino=new T2(this.m,!!e,e),this.devagar=!1,$(`btTrLento`).setAttribute(`aria-pressed`,`false`),this.pintaRetorno(null),this.pref.jogos--,a8(`pref`,this.pref),$(`placar`).hidden=!0,$(`licao`).hidden=!1,this.pref.viuComo=!0,this.pintaLicao()})}pintaLicao(){let e=this.treino;if(!e)return;let t=e.licao,n=this.porAlvo,r=f8[n?`alvo`:`gesto`].find(e=>e[1]==={ataque:`Ataque`,lob:`Lob`,curta:`Curta`,bloqueio:`Bloqueio`}[t.tipo]);$(`licao`).classList.toggle(`livre`,e.livre),$(`liBotoes`).hidden=!e.livre,$(`btPular`).hidden=e.livre,$(`btTrLado`).hidden=!e.temLados,$(`liNome`).textContent=t.nome,$(`liPasso`).textContent=e.livre?`${e.feitos} ${e.feitos===1?`certo`:`certos`}`:`${e.i+1} de ${w2.length}`,$(`liOque`).textContent=t.oque,$(`liIcone`).innerHTML=t.aposta?u8[0]:r[0],$(`liGesto`).textContent=t.id===`saque`?n?`Segure no fundo da quadra dele. Solte quando o anel fechar.`:`Segure o dedo. Quando o anel fechar, deslize para cima.`:t.id===`curta-certa`?n?`Setinha acesa: toque perto da rede.`:`Setinha acesa: deslize para baixo.`:t.id===`gancho`?n?`O mesmo ataque: segure no fundo e solte.`:`O mesmo gesto do ataque: deslize para cima.`:t.aposta?`Bola indo: deslize para ${t.aposta===1?`cima`:`baixo`}. Na volta, ataque.`:`${r[2].split(`. `)[0].replace(/\.$/,``)}.`,$(`liBolas`).replaceChildren(...Array.from({length:e.livre?0:2},(t,n)=>{let r=document.createElement(`i`);return r.className=n<e.feitos?`feito`:``,r}))}avisosTreino(e){for(let t of e)t.t===`retorno`?this.pintaRetorno(t.r):t.t===`certo`?(this.treino?.livre||this.aviso(`Isso!`,``,1.2),this.som.ponto(!0),this.bEu.reagir(!0),this.arena.torcida(.4),this.pintaLicao()):t.t===`dica`?this.treino?.livre||this.aviso(``,t.txt,1.6):t.t===`licao`?(this.som.clique(),this.pintaLicao()):this.fimTreino()}pintaRetorno(e){let t=$(`retorno`),n=this.treino;if(t.hidden=!n?.livre||!e,!n||!e)return;let r=this.Tj.largura,i=(e,t,n)=>Math.max(t,Math.min(n,e)).toFixed(1),a=n.historico.map((e,t)=>e.caiu?`<circle cx="${i((e=>40+e/r*56)(e.caiu.x),3,77)}" cy="${i((e=>88+e/8*76)(e.caiu.z),3,90)}" r="${t===n.historico.length-1?4.5:2.6}" fill="${e.dentro?`#3dff9a`:`#ff6a4d`}" opacity="${t===n.historico.length-1?1:.55}"/>`:``).join(``);$(`reMapa`).innerHTML=`<svg viewBox="0 0 80 92"><rect x="12" y="12" width="56" height="76"/><path d="M4 88h72"/>${a}</svg>`;let o=Math.round(Math.abs(e.err)*1e3),s=e.nome?[`${e.nome}, ${Math.round(e.kmh)} km/h`,o<8?`Toque na hora exata`:`Toque ${o} ms ${e.err<0?`cedo`:`tarde`}`,e.rede?`Parou na rede`:e.caiu?`Caiu a ${Math.abs(e.caiu.z).toFixed(1).replace(`.`,`,`)} m da rede, ${e.dentro?`dentro`:`fora`}`:``,this.porque(e)||(e.certo?``:e.dentro?n.licao.errado:``)]:[`Solte quando o anel fechar na bola`];$(`reTit`).textContent=e.nome?e.certo?{perfeito:`Perfeito`,bom:`Bom`,cedo:`Entrou, mas cedo`,tarde:`Entrou, mas tarde`}[e.q]:e.dentro?n.licao.aposta?n.licao.aposta===1?`Faltou subir`:`Faltou recuar`:`Outro golpe`:e.rede?`Na rede`:`Fora`:`Passou`,t.classList.toggle(`ruim`,!e.certo),$(`reTxt`).replaceChildren(...s.filter(Boolean).map(e=>{let t=document.createElement(`span`);return t.textContent=e,t})),this.pintaLicao()}porque(e){if(e.motivo)return d8[e.motivo];let t=e.impropria??0,n=e.torto??0;return t>.4&&t>=n?`Golpe difícil para esta bola`:n>.45?`Bateu fora de posição`:``}fimTreino(){this.modo=`fim`,this.toque.ligado=!1,this.toque.solta(),$(`hud`).hidden=!0,this.som.fanfarra(!0),this.bEu.reagir(!0),$(`fimTit`).textContent=`Treino completo!`,$(`fimParc`).textContent=`Você conhece os ${w2.length} golpes principais.`,$(`fimNum`).replaceChildren(),$(`btDeNovo`).textContent=`Jogar partida`,$(`btTrocar`).textContent=`Início`,$(`fim`).hidden=!1,this.vigilia(!1)}pintaSom(){$(`btSom`).textContent=this.pref.som?this.pref.musica===!1?`Só efeitos`:`Som e música`:`Sem som`}pintaRival(){let e=p2[this.pref.rival];$(`rvNome`).textContent=e.nome,$(`rvEstilo`).textContent=e.estilo,$(`rvFrase`).textContent=e.frase,$(`rvBarras`).innerHTML=[[`Força`,e.potencia],[`Defesa`,e.defesa],[`Precisão`,e.precisao],[`Tática`,e.tatica]].map(([e,t])=>`<div>${e}<i style="--v:${Math.round(t*100)}%"></i></div>`).join(``),this.bonecos.forEach((e,t)=>{e.raiz.visible=t===this.riv,e.neutro()}),this.anguloMenu=0}abreMenu(){this.modo=`menu`,this.noRede=!1,this.treino=null,$(`placar`).hidden=!1,$(`licao`).hidden=$(`retorno`).hidden=$(`treinos`).hidden=!0,this.segFormato(`sgFormato`),$(`lenta`).hidden=!0,$(`fimMsg`).hidden=!0,$(`btDeNovo`).textContent=`Jogar de novo`,$(`btTrocar`).textContent=`Trocar adversário`,$(`btFAjustes`).hidden=!1,this.toque.ligado=!1,this.toque.solta(),this.nova(),$(`menu`).hidden=!1,$(`hud`).hidden=!0,this.bEu.raiz.visible=!1,this.pintaRival(),this.vigilia(!1)}depoisComo=null;abreComo(e){this.pintaComo(),$(`como`).hidden=!1,$(`btComoOk`).textContent=e?`Jogar`:`Entendi`,this.depoisComo=e?()=>this.comecar():null,$(`btComoOk`).onclick=()=>{this.som.clique(),$(`como`).hidden=!0,this.pref.viuComo=!0,a8(`pref`,this.pref),this.depoisComo?.()}}pintaComo(){$(`sgAlvo`).hidden=this.pref.controle!==`assistido`,$(`esqTxt`).textContent=this.porAlvo?c8:s8.find(e=>e[0]===this.pref.controle)[2],$(`gestos`).innerHTML=f8[this.porAlvo?`alvo`:`gesto`].map(([e,t,n])=>`<li>${e}<div><b>${t}</b><span>${n}</span></div></li>`).join(``)}montaAjustes(){let e=$(`campos`);e.replaceChildren();let t=[];for(let n of lv){let r=document.createElement(`h3`);r.textContent=n.titulo,e.append(r);for(let r of n.campos){let n=document.createElement(`div`);n.className=`campo`;let i=`aj-${r.k}`;n.innerHTML=`<label for="${i}"><span></span><output></output></label><input type="range" id="${i}" min="${r.min}" max="${r.max}" step="${r.passo}"><small></small>`,n.querySelector(`span`).textContent=r.nome,n.querySelector(`small`).textContent=r.ajuda;let a=n.querySelector(`input`),o=n.querySelector(`output`),s=(String(r.passo).split(`.`)[1]??``).length,c=()=>{a.value=String(this.T[r.k]),o.textContent=this.T[r.k].toFixed(s).replace(`.`,`,`)+(r.un?` ${r.un}`:``),n.classList.toggle(`mudou`,Math.abs(this.T[r.k]-r.padrao)>1e-6)};a.oninput=()=>{this.T[r.k]=+a.value,c(),a8(`ajustes`,this.T)},t.push(c),e.append(n)}}let n=()=>t.forEach(e=>e()),r=(e,t)=>{Object.assign(this.T,e),a8(`ajustes`,this.T),n(),$(`ajMsg`).textContent=t};n(),$(`presets`).replaceChildren(...p8.map(([e,t])=>{let n=document.createElement(`button`);return n.textContent=e,n.onclick=()=>{this.som.clique(),r({...dv,...t},`Ajuste pronto aplicado: ${e}.`)},n})),$(`btPadrao`).onclick=()=>r({...dv},`Tudo voltou ao padrão.`),$(`btCopiar`).onclick=async()=>{let e=Object.fromEntries(uv.filter(e=>Math.abs(this.T[e.k]-e.padrao)>1e-6).map(e=>[e.k,+this.T[e.k].toFixed(4)])),t=JSON.stringify(e);try{await navigator.clipboard.writeText(t),$(`ajMsg`).textContent=`Copiado. Cole numa mensagem para guardar ou me enviar.`}catch{prompt(`Copie o texto abaixo:`,t)}},$(`btColar`).onclick=()=>{let e=prompt(`Cole aqui o texto dos ajustes:`);if(e)try{r(fv(JSON.parse(e)),`Ajustes colados.`)}catch{$(`ajMsg`).textContent=`Esse texto não é um ajuste válido. Copie de novo e tente outra vez.`}},$(`btDiag`).onclick=()=>{this.diag=!this.diag,$(`diag`).hidden=!this.diag,$(`btDiag`).textContent=this.diag?`Esconder medições`:`Mostrar medições`}}abreAjustes(){$(`ajustes`).hidden=!1}nova(){let e=Math.random()*2**31|0;this.m=new f2(this.T,{semente:e,regras:{formato:this.pref.formato,noAd:!0},auto:[!0,!1]}),this.ia=new y2(p2[this.pref.rival],this.pref.nivel,1,e,this.T),this.ia.preparar(this.m),this.acum=0,this.lento=1,this.lentoAte=0,this.congela=0,this.tVis=0,this.fixa(),this.fx.limparRastro()}async comecar(e=!1){if(this.treino=null,this.devagar=!1,$(`placar`).hidden=!1,$(`licao`).hidden=$(`retorno`).hidden=!0,$(`btDeNovo`).textContent=`Jogar de novo`,$(`btTrocar`).textContent=`Trocar adversário`,this.noRede=e,e){Object.assign(this.Ton,dv);for(let e of[`sensMira`,`gestoForte`,`tempoCarga`,`tempoToque`,`distGesto`,`curvaEfeito`,`compensaTela`,`alturaGesto`,`guia`,`dicaCurta`])this.Ton[e]=this.T[e]}let t=this.Tj.largura+this.Tj.alturaRede*10;if(Math.abs(t-this.largArena)>.001){let e=this.arena.grupo;this.arena=await s6(this.Tj,this.patro,this.qual),this.cena.remove(e),e.traverse(e=>{e.geometry?.dispose()}),this.cena.add(this.arena.grupo),this.largArena=t}if(e){let e=this.on.d;if(!e)return this.abreMenu();this.m=e.m,this.ptRede=e.pt,this.lento=1,this.congela=0,this.fixa(),this.fx.limparRastro(),this.nomeRede()}else this.nova();this.aplicaControle(),this.modo=`jogo`;for(let e of[`menu`,`fim`,`pausa`,`como`])$(e).hidden=!0;$(`hud`).hidden=!1;for(let e of this.bonecos)e.retrato=!1;this.bEu.raiz.visible=!0,this.bEu.neutro(),this.pintaRival(),this.toque.solta(),this.toque.ligado=!0,this.pontosVistos=0,this.pintaPlacar(),this.aviso(``,``),$(`golpe`).className=``,this.camP.set(0,6,18),this.vigilia(!0),this.pref.jogos++,a8(`pref`,this.pref),this.ultimo=0}voltar(){for(let[e,t]of[[`como`,`btComoOk`],[`ajustes`,`btFecha`],[`treinos`,`btTrVoltar`]])if(!$(e).hidden)return this.depoisComo=null,$(t).click(),!0;if(!$(`sala`).hidden){for(let e of[`slC`,`slB`])if(!$(e).hidden&&/Cancelar|Voltar/.test($(e).textContent??``)){$(e).click();break}return!0}return this.modo===`jogo`?($(`btPausa`).click(),!0):this.modo===`pausa`?(this.continuar(),!0):this.modo===`fim`&&($(`btTrocar`).click(),!0)}pausar(){this.modo===`jogo`&&(this.modo=`pausa`,this.toque.ligado=!1,this.toque.solta(),$(`pausa`).hidden=!1)}continuar(){this.modo===`pausa`&&($(`pausa`).hidden=!0,this.modo=`jogo`,this.toque.ligado=!0,this.ultimo=0)}async vigilia(e){try{e?this.vig??=await navigator.wakeLock?.request(`screen`)??null:(await this.vig?.release(),this.vig=null)}catch{this.vig=null}}nomes(){return[`Você`,this.noRede?`Rival`:p2[this.pref.rival].nome]}get dele(){return this.noRede?`do rival`:`de ${p2[this.pref.rival].nome}`}nomeRede(){$(`btDeNovo`).textContent=`Revanche`,$(`btTrocar`).textContent=`Sair da sala`,$(`btFAjustes`).hidden=!0,$(`fimMsg`).hidden=!0}pintaPlacar(){let e=this.m.e.placar,t=function(e){if(e.tiebreak)return[String(e.pontos[0]),String(e.pontos[1])];let[t,n]=e.pontos;return!e.regras.noAd&&t>=3&&n>=3?t===n?[`40`,`40`]:t>n?[`AD`,`–`]:[`–`,`AD`]:[hy[Math.min(3,t)],hy[Math.min(3,n)]]}(e),n=this.nomes(),r=e.regras.formato===`oficial`;for(let i of[0,1]){let a=document.querySelector(`.lin[data-l="${i}"]`);a.classList.toggle(`sacando`,e.sacador===i),a.querySelector(`.nm`).textContent=n[i],a.querySelector(`.sets`).textContent=r?String(e.sets[i]):``,a.querySelector(`.gm`).textContent=e.regras.formato===`relampago`?``:String(e.games[i]);let o=a.querySelector(`.pt`);o.textContent!==t[i]&&(o.textContent=t[i],o.classList.remove(`pula`),o.offsetWidth,o.classList.add(`pula`))}this.arena.placar({nomes:n,pontos:t,games:e.games,sets:e.sets,saca:e.sacador,rotulo:``})}aviso(e,t,n=1.6){let r=$(`aviso`);if(r.replaceChildren(),e){let t=document.createElement(`b`);t.textContent=e,r.append(t)}if(t){let e=document.createElement(`span`);e.textContent=t,r.append(e)}this.avisoT=n}eventos(e){let t=this.m.e,n=e=>sn.clamp(e/5,-.7,.7);for(let r of e)switch(r.t){case`golpe`:{r.saque&&($(`dica`).textContent=r.j===0&&this.frase&&this.pontosVistos<5?this.porAlvo?`Segure no alvo e solte quando o anel fechar na bola`:`Deslize para cima e solte quando o anel fechar na bola`:r.j===0?``:this.frase),this.ultG=r,r.j===0&&!r.saque&&!this.treino&&t.trocas>2&&(this.pref.apostas??0)<3&&(this.pref.dicasAposta??0)<6&&this.pref.jogos>1&&this.pontosVistos>1&&this.dicaPt!==this.pontosVistos&&(this.dicaPt=this.pontosVistos,this.pref.dicasAposta=(this.pref.dicasAposta??0)+1,a8(`pref`,this.pref),$(`dica`).textContent=`Bola indo? Deslize para cima e suba à rede, ou para baixo e recue`,this.dicaT=2.6);let e=sn.clamp((r.kmh-25)/80,0,1),i=r.j===0,a=r.q===`perfeito`;if(this.som.raquetada(e,n(r.p.x),i?0:.6,a&&i),this.fx.onda(r.p,`#ffffff`,.07+e*.16,!1,.16),this.fx.cor(a&&e>.35?i?`#6fd6ff`:`#ffb27a`:`#fff6cf`,.32+e*.5),this.fx.limparRastro(),(i?this.bonecos[this.riv]:this.bEu).impulso(),i){let t=$(`golpe`);t.className=`on ${r.q}`,t.replaceChildren();let n=document.createElement(`b`),i=document.createElement(`small`),o=r.forcado&&r.q!==`cedo`;o&&(t.className=`on tarde`),n.textContent=o?`Forte demais`:{perfeito:`Perfeito`,bom:`Bom`,cedo:`Cedo`,tarde:`Tarde`}[r.q],i.textContent=o?`Bola baixa pede menos força`:r.q!==`perfeito`&&this.porque(r)||`${r.nome.replace(/ (na paralela|cruzado)/,``)} · ${Math.round(r.kmh)} km/h`,this.treino?.livre?t.className=``:t.append(n,i),this.golpeT=1.05,a&&!r.forcado&&e>.55&&(this.noRede||(this.congela=.05),this.treme=.35)}else e>.7&&(this.treme=Math.max(this.treme,.18));if(r.esforco>.55){let e=t.jog[r.j];this.fx.poeira(e.x,.05,e.z,14,1.5,e.vx*.5,e.vz*.5)}break}case`antecipou`:{let e=t.jog[r.j];if(this.fx.poeira(e.x,.04,e.z,10,1.1,0,-r.d*e.s*1.2),this.som.passo(e.x/5,r.j===0?.9:.4),r.j)break;this.fx.seta(e.x,e.z,r.d);let n=$(`golpe`);n.className=`on vai`,n.innerHTML=`<b>${r.d===1?`Subindo`:`Recuando`}</b>`,this.golpeT=.75,this.treino||(this.pref.apostas=(this.pref.apostas??0)+1,$(`dica`).textContent=``);break}case`furou`:if(this.som.vento(.4),r.j===0){let e=$(`golpe`);e.className=`on tarde`,e.innerHTML=`<b>Passou</b><small>Solte o dedo um pouco antes</small>`,this.golpeT=1}break;case`rede`:this.som.rede(r.forca),this.arena.bateuNaRede(r.x,r.y,r.forca,this.tVis),r.passou&&this.arena.torcida(.3);break;case`chao`:this.som.areia(r.forca,n(r.x)),this.fx.poeira(r.x,.04,r.z,r.vale?22:5,.8+r.forca*.11),r.vale&&this.fx.onda({x:r.x,y:0,z:r.z},r.dentro?`#3dff9a`:`#ff5a3c`,.6,!0,.9);break;case`lancou`:this.som.vento(.1);break;case`segurou`:r.j===0&&this.aviso(``,`Bola segurada. Tente de novo: não conta como erro.`);break;case`novoPonto`:this.fx.limparRastro(),this.aviso(``,``),this.treino?$(`dica`).textContent=``:this.dicaSaque();break;case`ponto`:this.treino||this.fimDePonto(r)}}ultG=null;dicaPt=-1;dicaT=0;leitura(e){let t=this.ultG;if(e.motivo!==`direto`||!t||t.j!==e.j)return``;let n=e.leu[+(e.j===0)],r=e.j===0;return n===1&&t.tipo===`lob`?r?`Ele subiu e o seu lob passou`:`Você subiu e ele leu: lob`:n===-1&&(t.tipo===`curta`||t.tipo===`bloqueio`)?r?`Ele recuou e você deu a curta`:`Você recuou e a bola veio curta`:t.lido?r?`Boa leitura: você já estava lá`:`Ele leu a sua bola`:``}fimDePonto(e){let t=e.j===0,n=this.m.e.placar,r=this.nomes()[e.j];this.pontosVistos++;let i={direto:t?`Ponto seu!`:`Ponto ${this.dele}`,ace:`Ace!`,fora:`Fora!`,rede:`Na rede!`,saque:`Errou o saque`,errou:`Fora!`}[e.motivo],a=e.fatos[e.fatos.length-1],o=e.motivo===`direto`?``:`Ponto ${t?`seu`:this.dele}`;if(a===`game`||a===`set`)o=`${a===`set`?`Set`:`Game`} ${t?`seu`:this.dele}`;else if(a===`partida`)o=``;else{let t=function(e){let t=null,n=[`ponto`,`game`,`set`,`partida`];for(let r of[0,1]){let i=py(e,r).fatos,a=i[i.length-1];a&&a!==`ponto`&&(!t||n.indexOf(a)>n.indexOf(t.fato))&&(t={fato:a,de:r})}return t}(n);t?o=n.pontos[0]===3&&n.pontos[1]===3&&!n.tiebreak&&n.regras.noAd?`Iguais: ponto decisivo`:`${{ponto:``,game:`Ponto de game`,set:`Ponto de set`,partida:`Ponto da partida`}[t.fato]} para ${t.de===0?`você`:this.noRede?`o rival`:r}`:e.trocas>=10&&(o=`${e.trocas} golpes nesta troca!`)}a&&a!==`ponto`||(o=this.leitura(e)||o),this.aviso(i,o,2),this.pintaPlacar(),this.bEu.reagir(t),this.bonecos[this.riv].reagir(!t),this.som.ponto(t);let s=Math.min(1,.25+e.trocas*.06+(e.motivo===`direto`?.25:0)+(a===`ponto`?0:.35));t||e.motivo===`direto`?(this.arena.torcida(s*(t?1:.6)),this.som.aplauso(s*(t?1:.55))):this.som.lamento(),this.noRede?a===`partida`&&this.arena.torcida(1):(e.motivo===`direto`&&e.trocas>2&&(this.lento=.45,this.lentoAte=this.tVis+.35),a===`partida`&&(this.lento=.35,this.lentoAte=this.tVis+.8,this.arena.torcida(1)))}dicaSaque(){let e=this.m.sacador===0,t=this.pref.jogos<=3,n=this.porAlvo;this.frase=!t||this.pontosVistos>7?``:e?n?`Seu saque: segure no alvo e solte quando o anel fechar`:`Seu saque: segure, e deslize para cima quando o anel fechar`:this.pontosVistos<5?n?`Segure no alvo e solte quando o anel fechar na bola`:`Deslize para cima e solte quando o anel fechar na bola`:``,$(`dica`).textContent=this.frase}terminou(){if(this.modo!==`jogo`)return;let e=this.m.e,t=e.placar.vencedor===0;this.modo=`fim`,this.toque.ligado=!1,this.toque.solta(),$(`hud`).hidden=!0,this.som.fanfarra(t),t&&(this.som.aplauso(1),this.arena.torcida(1)),this.bEu.reagir(t),this.bonecos[this.riv].reagir(!t),$(`fimTit`).textContent=t?`Você venceu!`:this.noRede?`Seu rival venceu`:`${this.nomes()[1]} venceu`,$(`fimParc`).textContent=e.placar.parciais.map(e=>`${e[0]} x ${e[1]}`).join(`   `)+(this.noRede?` partida online. ${this.on.conexao()}`:` contra ${this.nomes()[1]}, ${m2[this.pref.nivel].toLowerCase()}`);let[n,r]=e.num,i=e=>`${Math.round(100*e.perfeitos/Math.max(1,e.golpes))}%`,a=[[n.diretos,`Pontos diretos`,r.diretos],[n.erros,`Erros`,r.erros],[i(n),`Golpes perfeitos`,i(r)],[`${Math.round(n.maxKmh)}`,`Golpe mais forte (km/h)`,`${Math.round(r.maxKmh)}`],[``,`Maior troca: ${e.maiorTroca} golpes`,``]];$(`fimNum`).replaceChildren(...a.map(e=>{let t=document.createElement(`tr`);for(let n of e){let e=document.createElement(`td`);e.textContent=String(n),t.append(e)}return t})),$(`fim`).hidden=!1,this.vigilia(!1)}fixa(){let e=this.m.e;this.ant.b.set(e.bola.p.x,e.bola.p.y,e.bola.p.z),e.jog.forEach((e,t)=>{this.ant.j[t].x=e.x,this.ant.j[t].z=e.z})}avanca(e){if(this.modo!==`jogo`)return 0;if(this.congela>0)return this.congela-=e,0;this.tVis>this.lentoAte&&(this.lento=1),this.acum+=Math.min(e,.1)*this.lento*(this.treino&&this.devagar?.45:1);let t=0;for(;this.acum>=mv;){this.acum-=mv,this.fixa();let e=t===0?this.toque.ler():{...this.manche};t===0&&(this.manche={mx:e.mx,mz:e.mz,ev:[]});let n=[];if(this.treino?n=this.treino.passo(e):this.m.passo([e,this.ia.pensar(this.m)]),t++,this.m.eventos.length&&this.eventos(this.m.eventos),n.length&&this.avisosTreino(n),this.modo!==`jogo`){this.acum=0;break}if(this.m.e.fase===`acabou`){this.terminou(),this.acum=0;break}if(this.congela>0)break}return t*mv}avancaRede(e){let t=this.on.d;if(!t||(this.on.vigia(e),!this.on.d))return 0;if(!this.noRede)return t.avanca(e,()=>gy,()=>{}),0;if(t.pt!==this.ptRede)return this.modo=`menu`,this.comecar(!0),0;let n=()=>{this.m!==t.m&&(this.m=t.m,this.aplicaControle(),this.fixa(),this.fx.limparRastro(),this.toque.solta(),this.pintaPlacar(),t.acabou||this.aviso(``,t.motivo===`repete`?`Repetindo o ponto`:``,1.6))};n();let r=0;if((this.modo===`jogo`||this.modo===`fim`)&&(r=t.avanca(e,()=>this.modo===`jogo`?this.toque.ler():gy,e=>{this.modo===`jogo`&&this.eventos(e)},()=>this.fixa())),n(),this.modo===`jogo`&&t.acabou&&this.terminou(),this.acum=t.fracao*mv,this.modo===`fim`){let e=t.querRevanche===t.pt,n=t.outroQuer===t.pt,r=$(`fimMsg`),i=t.calado>4;r.hidden=!e&&!n&&!i,r.textContent=i?`Seu rival não está mais com o jogo aberto.`:e?`Convite de revanche enviado. Esperando o rival aceitar.`:`Seu rival quer revanche!`,$(`btDeNovo`).textContent=e?`Esperando`:n?`Aceitar revanche`:`Revanche`}let i=this.on.sala;return $(`lenta`).hidden=!i||this.modo!==`jogo`||!(i.ping>650||t.calado>.9),r}manche={mx:0,mz:0,ev:[]};quadro(e){let t=this.ultimo?Math.min(.1,e-this.ultimo):1/60,n=this.ultimo?e-this.ultimo:0;this.ultimo=e,this.tVis+=t;let r=performance.now();this.adapta(n),this.som.fundo(this.pref.musica!==!1,this.modo===`jogo`);let i=this.on.d?this.avancaRede(t):this.avanca(t),a=this.m.e,o=this.modo===`menu`?1:Math.min(1,this.acum/mv),s=sn.lerp,c=a.t-mv+this.acum;this.bola.set(s(this.ant.b.x,a.bola.p.x,o),s(this.ant.b.y,a.bola.p.y,o),s(this.ant.b.z,a.bola.p.z,o));let l=a.jog.map((e,t)=>({x:s(this.ant.j[t].x,e.x,o),z:s(this.ant.j[t].z,e.z,o)})),u=this.bonecos[this.riv];if(this.modo===`menu`)this.menu3d(t,e,u);else if(this.modo===`fim`){let n=a.placar.vencedor===0;this.bEu.raiz.visible=n,u.raiz.visible=!n,this.menu3d(t,e,n?this.bEu:u)}else if(this.modo!==`pausa`){let e=this.congela>0?0:t*this.lento*(this.treino&&this.devagar?.45:1);this.bEu.atualizar(a,0,l[0].x,l[0].z,this.bola,e,c),u.atualizar(a,1,l[1].x,l[1].z,this.bola,e,c);for(let[e,t,n]of[[this.bEu,a.jog[0],1],[u,a.jog[1],.35]])for(let r of[0,1])if(e.pisou[r]){let i=e.peMundo[r],a=Math.hypot(t.vx,t.vz);this.fx.pegada(i.x,i.z,Math.atan2(-t.vx,-t.vz)+ +(a<1.5)),a>1.6&&this.fx.poeira(i.x,.03,i.z,4,.4+a*.16,t.vx*.25,t.vz*.25),this.som.passo(i.x/5,n*Math.min(1,a/3))}this.camera(t,l[0])}this.arena.publico.visible=this.modo!==`menu`&&this.modo!==`fim`,this.arena.atualizar(this.tVis,t,this.fx.bola.position),this.efeitos(t,i,c,a),this.r.render(this.cena,this.cam),this.dedo(),this.avisoT>0&&(this.avisoT-=t)<=0&&$(`aviso`).replaceChildren(),this.dicaT>0&&(this.dicaT-=t)<=0&&($(`dica`).textContent=``),this.golpeT>0&&(this.golpeT-=t)<=0&&$(`golpe`).classList.remove(`on`),this.msCpu=this.msCpu*.95+(performance.now()-r)*.05,this.diag&&this.quadros%15==0&&this.pintaDiag()}efeitos(e,t,n,r){let i=r.jog[0],a=this.modo===`jogo`||this.modo===`pausa`,o=null;a&&r.fase===`saque`&&this.m.sacador===0&&r.lance>=0&&!i.raquetada?o={p:this.bola,falta:r.lance+vy-_y-n}:a&&r.fase===`jogo`&&r.ultimoGolpe===1&&i.plano&&!i.raquetada&&i.plano.falta<1.2&&(o={p:i.plano.bola,falta:i.plano.tc-_y-n,curta:this.T.dicaCurta>0&&this.m.servePraCurta(0)});let s=r.queda,c=null;if(this.toque.esquema===`alvo`&&this.toque.gesto){let e=this.toque.gesto.pts[this.toque.gesto.pts.length-1],t=this.noChao(e.x,e.y);t&&(c={x:i4(t.x,t.z,9,this.Tj).mira*(this.Tj.largura/2-.32),z:sn.clamp(t.z,-7.6,7)})}this.fx.atualizar({cam:this.cam,pos:this.bola,w:Math.hypot(r.bola.v.z,r.bola.v.y)*2,viva:r.bolaViva,queda:s?{x:s.x,z:s.z,mostrar:a&&r.bolaViva&&r.ultimoGolpe===1&&!s.rede}:null,tempo:o,alvo:c,dt:this.modo===`pausa`?0:e,dtSim:t,px:this.r.domElement.height/844*1.6,guia:this.T.guia}),this.fx.grupo.visible=this.modo!==`menu`&&this.modo!==`fim`}menu3d(e,t,n){let r=-8.9,i={...this.m.e.jog[1],x:0,z:r,vx:0,vz:0,raquetada:null,plano:null},a={...this.m.e,jog:[this.m.e.jog[0],i]};this.anguloMenu+=e;let o=new K(1.9+Math.sin(t*.4)*.7,1.7,-3.9000000000000004);n.retrato=!0,n.atualizar({...a,fase:`jogo`,ultimoGolpe:1},1,0,r,o,e,t),n.raiz.rotation.y=-.42+Math.sin(t*.35)*.14;let s=this.cam.aspect<1,c=n===this.bEu?1:m8,l=(s?3.1:4.4)*c;this.camP.set((Math.sin(t*.1)*.2+.1)*c,1.5*c,r+l),this.camA.set((s?-.27:.5)*c,(s?.86:.95)*c,r),this.cam.fov=s?44:34,this.cam.position.copy(this.camP),this.cam.lookAt(this.camA),this.cam.updateProjectionMatrix()}camera(e,t){let n=this.cam.aspect,r=n<1,i=new K,a=new K;if(r){let e=Math.max(0,t.z-4.6),r=this.Tj.largura+1.35,o=this.T.camera*1.6,s=sn.lerp,c=s(12.5,10.1,o),l=this.m.e.jog[0].plano,u=this.m.e.jog[0],d=l&&this.m.e.ultimoGolpe===1?s(t.x,l.bola.x,.65):u.ultimo?.cai&&this.m.e.t<u.preso+.1?t.x+Math.sign(u.ultimo.bola.x-t.x||t.x)*1.5:t.x,f=o*Math.sign(d)*Math.max(0,Math.abs(d)-1.1);i.set(t.x*s(.4,.5,o)+f*1.05,s(4.45,3.75,o)+e*s(.12,.3,o),c+e*s(.5,.9,o)),a.set(t.x*s(.24,.3,o)+f*.62,s(.1,.25,o),s(-.1,-.6+e*.75,o)),this.cam.fov=sn.clamp(2*sn.RAD2DEG*Math.atan((r-.25*o)/2/(c+.4)/n),38,70)}else i.set(t.x*.35,3.9,14.1+Math.max(0,t.z-5)*.4),a.set(t.x*.2,.75,0),this.cam.fov=33;let o=this.m.e.jog[0].ultimo,s=1-Math.exp(-e*(5+1.5*this.T.camera+(o?.cai&&this.m.e.t<this.m.e.jog[0].preso+.1?5:0)));if(this.camP.lerp(i,s),this.camA.lerp(a,s),this.cam.position.copy(this.camP),this.treme>0){this.treme=Math.max(0,this.treme-e*2.4);let t=this.treme*.07;this.cam.position.x+=Math.sin(this.tVis*71)*t,this.cam.position.y+=Math.sin(this.tVis*83)*t}this.cam.lookAt(this.camA),this.cam.updateProjectionMatrix()}raio=new cm;noChao(e,t){this.raio.setFromCamera(new G(e/innerWidth*2-1,1-t/innerHeight*2),this.cam);let n=this.raio.ray.intersectPlane(new vo(new K(0,1,0),0),new K);return n?{x:n.x,z:Math.max(n.z,-9)}:{x:(e/innerWidth-.5)*6,z:-7}}dedo(){let e=this.ctxDedo,t=this.toque.gesto,n=this.toque.manche,r=this.toque.ultimoTrecho,i=performance.now()/1e3,a=r&&i-r.t<.25?r:null;if(!t&&!n&&!a){this.dedoLimpo||=(e.clearRect(0,0,innerWidth,innerHeight),!0);return}this.dedoLimpo=!1,e.clearRect(0,0,innerWidth,innerHeight);let o=t?.pts??a?.pts;if(o&&o.length>1){let n=t?1:1-(i-a.t)/.25,r=o[o.length-1].t;e.lineCap=`round`;for(let t=1;t<o.length;t++){let i=1-(r-o[t].t)/.3;i<=0||(e.strokeStyle=`rgba(255,255,255,${.75*i*n})`,e.lineWidth=3+9*i,e.beginPath(),e.moveTo(o[t-1].x,o[t-1].y),e.lineTo(o[t].x,o[t].y),e.stroke())}}if(t){let n=t.pts[t.pts.length-1],r=this.toque.carregado;e.lineWidth=5,e.strokeStyle=`rgba(0,0,32,.35)`,e.beginPath(),e.arc(n.x,n.y,44,0,7),e.stroke(),r>0&&(e.strokeStyle=r>=1?`#ffc21a`:`#fff`,e.beginPath(),e.arc(n.x,n.y,44,-Math.PI/2,-Math.PI/2+r*Math.PI*2),e.stroke())}n&&(e.fillStyle=`rgba(0,0,32,.28)`,e.beginPath(),e.arc(n.x0,n.y0,58,0,7),e.fill(),e.fillStyle=`rgba(255,255,255,.85)`,e.beginPath(),e.arc(n.x,n.y,25,0,7),e.fill())}redimensiona(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(this.dpr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix();let n=$(`dedo`),r=Math.min(2,devicePixelRatio||1);n.width=e*r,n.height=t*r,this.ctxDedo.setTransform(r,0,0,r,0,0),this.dedoLimpo=!0,this.esperaAdapt=1}adapta(e){if(this.quadros++,!e||e>.25||(this.piorQ=Math.max(this.piorQ,e),this.tempos.push(e),this.tempos.length<90))return;let t=this.tempos.slice().sort((e,t)=>e-t)[45],n=this.tempos.reduce((e,t)=>e+t,0);if(this.fps=90/n,this.tempos=[],!(this.esperaAdapt-->0||this.modo!==`jogo`)&&t>.0215&&this.dpr>1.05&&!this.semGanho){let e=this.ultMed;this.ultMed=t,e&&t>e*.94&&this.dpr<this.dprMax-.3?(this.dpr=this.dprMax,this.semGanho=!0):this.dpr=Math.max(1,this.dpr-.25),this.redimensiona()}}ultMed=0;semGanho=!1;pintaDiag(){let e=this.r.info,t=this.m.e;$(`diag`).textContent=`${this.fps.toFixed(0)} quadros/s  pior ${(this.piorQ*1e3).toFixed(0)} ms
cálculo ${this.msCpu.toFixed(1)} ms  resolução ${this.dpr.toFixed(2)}x
${e.render.calls} desenhos  ${(e.render.triangles/1e3).toFixed(0)} mil triângulos
troca ${t.trocas}  bola ${(Math.hypot(t.bola.v.x,t.bola.v.y,t.bola.v.z)*3.6).toFixed(0)} km/h
${innerWidth}x${innerHeight} ${this.qual}${this.on.sala?`
internet ${this.on.sala.rota} ${Math.round(this.on.sala.ping)} ms  repetidos ${this.on.d?.conflitos.length??0}`:``}`,this.quadros%300==0&&(this.piorQ=0)}medidas(){return{fps:this.fps,msCpu:this.msCpu,dpr:this.dpr,chamadas:this.r.info.render.calls,triangulos:this.r.info.render.triangles}}};h8.iniciar().then(()=>{{let e=h8,t=new URL(import.meta.url).pathname.split(`/`).pop(),n=0,r=async()=>{if(!(document.hidden||!e.livre||Date.now()-n<15e3)){n=Date.now();try{let n=await fetch(`./index.html`,{cache:`no-store`});if(!n.ok)return;let r=(await n.text()).match(/assets\/(index-[\w-]+\.js)/)?.[1];if(!r||r===t||sessionStorage.getItem(`tbt.trocou`)===r||!e.livre)return;sessionStorage.setItem(`tbt.trocou`,r),await fetch(`./`,{cache:`reload`}),location.reload()}catch{}}};r(),document.addEventListener(`visibilitychange`,()=>void r()),addEventListener(`pageshow`,()=>void r()),setInterval(()=>void r(),6e4)}}).catch(e=>{console.error(e);let t=document.getElementById(`cargaTxt`);t.textContent=`Não consegui abrir o jogo. Verifique a internet e recarregue a página.`}),`serviceWorker`in navigator&&addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).catch(()=>{}));