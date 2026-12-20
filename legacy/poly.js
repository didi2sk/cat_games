/* Compatibility shims for very old browsers (Android 4.x). ES5 only. */
(function(){
  var F=!!window.__forceLegacy;
  var P=CanvasRenderingContext2D.prototype;
  if(!Array.from||F)Array.from=function(a,f){var o=[],n=a.length!=null?a.length:0,i;if(a.length==null&&typeof a==='object'&&a.length===undefined){n=0;}for(i=0;i<n;i++)o.push(f?f(a[i],i):a[i]);return o;};
  if(!Math.hypot||F)Math.hypot=function(){var s=0,i;for(i=0;i<arguments.length;i++)s+=arguments[i]*arguments[i];return Math.sqrt(s);};
  if(!Math.sign||F)Math.sign=function(x){x=+x;return x>0?1:x<0?-1:x;};
  if(!Math.imul||F)Math.imul=function(a,b){var ah=(a>>>16)&65535,al=a&65535,bh=(b>>>16)&65535,bl=b&65535;return((al*bl)+(((ah*bl+al*bh)<<16)>>>0)|0);};
  if(!Math.trunc)Math.trunc=function(x){return x<0?Math.ceil(x):Math.floor(x);};
  if(!Math.log2)Math.log2=function(x){return Math.log(x)/Math.LN2;};
  if(!Math.log10)Math.log10=function(x){return Math.log(x)/Math.LN10;};
  if(!Math.cbrt)Math.cbrt=function(x){return x<0?-Math.pow(-x,1/3):Math.pow(x,1/3);};
  if(!Math.tanh)Math.tanh=function(x){var a=Math.exp(x),b=Math.exp(-x);return a===Infinity?1:b===Infinity?-1:(a-b)/(a+b);};
  if(!Number.isFinite)Number.isFinite=function(v){return typeof v==='number'&&isFinite(v);};
  if(!Number.isNaN)Number.isNaN=function(v){return v!==v;};
  if(!Array.isArray)Array.isArray=function(a){return Object.prototype.toString.call(a)==='[object Array]';};
  if(!Object.assign)Object.assign=function(t){for(var i=1;i<arguments.length;i++){var s=arguments[i];for(var k in s)if(Object.prototype.hasOwnProperty.call(s,k))t[k]=s[k];}return t;};
  if(!window.performance)window.performance={};
  if(!performance.now)performance.now=function(){return +new Date();};
  if(!window.requestAnimationFrame)window.requestAnimationFrame=window.webkitRequestAnimationFrame||function(f){return setTimeout(function(){f(+new Date());},16);};
  if(!window.AudioContext)window.AudioContext=window.webkitAudioContext;
  // fullscreen is not available: make the calls harmless
  var E=Element.prototype;
  if(!E.requestFullscreen)E.requestFullscreen=E.webkitRequestFullscreen||E.mozRequestFullScreen||function(){};
  if(!document.exitFullscreen)document.exitFullscreen=document.webkitExitFullscreen||function(){};
  // low resolution canvas = much faster on an old tablet
  try{Object.defineProperty(window,'devicePixelRatio',{value:1,configurable:true});}catch(e){}
  if(!P.setLineDash)P.setLineDash=function(){};
  if(!P.getLineDash)P.getLineDash=function(){return [];};
  // show errors on screen so problems on the tablet can be diagnosed
  window.onerror=function(m,u,l){var d=document.getElementById('__err');if(!d){d=document.createElement('div');d.id='__err';d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99;background:#000c;color:#ff8;font:14px monospace;padding:6px;white-space:pre-wrap';(document.body||document.documentElement).appendChild(d);}d.textContent+=m+' ('+String(u).split('/').slice(-2).join('/')+':'+l+')\n';};
  // canvas ellipse
  if(!P.ellipse||F)P.ellipse=function(x,y,rx,ry,rot,a0,a1,ccw){
    this.save();this.translate(x,y);this.rotate(rot);this.scale(rx,ry);this.arc(0,0,1,a0,a1,ccw);this.restore();};
  if(!P.roundRect||F)P.roundRect=function(x,y,w,h,r){
    if(r&&r.length)r=r[0];r=Math.min(r||0,w/2,h/2);
    this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();};
  // Path2D from an SVG path string (absolute M L C Q Z only)
  if(!window.Path2D||F){
    var Path=function(d){this.ops=[];if(d){var t=d.match(/[MLCQZ]|-?[0-9.]+/g)||[],i=0,c,n;
      while(i<t.length){c=t[i++];n={M:2,L:2,C:6,Q:4,Z:0}[c];var a=[];for(var k=0;k<n;k++)a.push(parseFloat(t[i++]));
        this.ops.push([{M:'moveTo',L:'lineTo',C:'bezierCurveTo',Q:'quadraticCurveTo',Z:'closePath'}[c],a]);}}};
    window.Path2D=Path;
    var replay=function(ctx,p){ctx.beginPath();for(var i=0;i<p.ops.length;i++)ctx[p.ops[i][0]].apply(ctx,p.ops[i][1]);};
    ['fill','stroke','clip'].forEach(function(m){var o=P[m];P[m]=function(p){if(p&&p.ops){replay(this,p);o.call(this);}else o.apply(this,arguments);};});
  }
  // pattern transforms are not available: patterns just stay untransformed
  if(!window.DOMMatrix)window.DOMMatrix=function(){this.a=1;this.d=1;this.translateSelf=this.scaleSelf=this.rotateSelf=function(){return this;};this.translate=this.scale=this.rotate=this.multiply=function(){return this;};};
  // pointer events -> touch/mouse
  var add=window.addEventListener,hasPtr=!!window.PointerEvent&&!F;
  if(!hasPtr)window.addEventListener=function(type,fn,opt){
    if(type==='pointerdown'||type==='pointermove'){
      var mk=function(e){var t=(e.touches&&e.touches[0])||(e.changedTouches&&e.changedTouches[0])||e;
        return {clientX:t.clientX,clientY:t.clientY,x:t.clientX,y:t.clientY,pointerType:e.touches?'touch':'mouse',preventDefault:function(){e.preventDefault&&e.preventDefault();},target:e.target};};
      var tn=type==='pointerdown'?'touchstart':'touchmove',mn=type==='pointerdown'?'mousedown':'mousemove',last=0;
      add.call(window,tn,function(e){last=+new Date();fn(mk(e));e.preventDefault();},false);
      add.call(window,mn,function(e){if(+new Date()-last<700)return;fn(mk(e));},false);
      return;}
    return add.call(window,type,fn,opt);};
})();
