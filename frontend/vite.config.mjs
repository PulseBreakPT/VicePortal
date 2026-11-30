import { defineConfig, transformWithOxc } from 'vite';
import { fileURLToPath } from 'node:url';
const src=fileURLToPath(new URL('./src/',import.meta.url));
export default defineConfig(({command})=>{
 const publicUrl=command==='build'?(process.env.PUBLIC_URL||'/VicePortal'):'';
 const base=publicUrl.replace(/\/$/,'')+'/';
 return {
  base,
  resolve:{alias:{'@':src},dedupe:['react','react-dom']},
  define:{'process.env.PUBLIC_URL':JSON.stringify(base==='/'?'':base.slice(0,-1))},
  plugins:[{
   name:'vice-legacy-jsx',
   enforce:'pre',
   async transform(code,id){
    const file=id.split('?')[0];
    if(!file.startsWith(src)||!file.endsWith('.js')||file.endsWith('.test.js'))return;
    return transformWithOxc(code,file,{lang:'jsx',jsx:{runtime:'automatic'}});
   }
  }],
  optimizeDeps:{noDiscovery:true,include:['react','react-dom/client','react/jsx-runtime','react-router-dom','framer-motion','lenis','lucide-react','@tanstack/react-query']},
  build:{outDir:'build',assetsDir:'static',manifest:'vite-manifest.json',sourcemap:false,emptyOutDir:true,target:['chrome87','firefox78','safari14'],cssTarget:'chrome87'},
 };
});
