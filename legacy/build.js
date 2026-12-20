// node build.js  -> generates legacy/<game>/index.html from ../<game>/index.html (ES5 via Babel)
const fs=require('fs'),path=require('path'),babel=require(process.env.BABEL_DIR+'/node_modules/@babel/core');
const root=path.join(__dirname,'..'),games=['bugs','laser','mouse','fish','butterflies','birds','yarn','fireflies'];
for(const g of games){
  let h=fs.readFileSync(path.join(root,g,'index.html'),'utf8');
  h=h.replace(/<script>([\s\S]*?)<\/script>/g,(m,code)=>{
    code=code.replace("const FX=['⭐','🧀','✨'];","const FX=['+1','+1','+1'];");
    const out=babel.transformSync(code,{presets:[[require.resolve(process.env.BABEL_DIR+'/node_modules/@babel/preset-env'),{targets:{android:'4.0'},modules:false}]],sourceType:'script',compact:false}).code;
    return '<script>'+out+'</script>';});
  h=h.replace(/☰ ?/g,'').replace(/[\u2728\u2B50]|[\uD83C-\uD83E][\uDC00-\uDFFF]|\\u2728|\\uD83[C-E]\\u[dD][c-fC-F][0-9a-fA-F]{2}/g,'Score:');
  h=h.replace(/href="\.\.\/"/g,'href="../index.html"').replace(/location\.href\s*=\s*['"]\.\.\/['"]/g,'location.href="../index.html"');
  h=h.replace('<script>','<script src="../poly.js"></script>\n<script>');
  h=h.replace(/100vw/g,'100%').replace(/100vh/g,'100%').replace(/#fffc/g,'rgba(255,255,255,.8)').replace(/user-select:none/g,'-webkit-user-select:none;user-select:none');
  fs.mkdirSync(path.join(__dirname,g),{recursive:true});fs.writeFileSync(path.join(__dirname,g,'index.html'),h);
  console.log(g,h.length);
}
