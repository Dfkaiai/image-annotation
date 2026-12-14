const fs=require('node:fs'),path=require('node:path'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..'),widget=process.argv.includes('--widget'),serve=process.argv.includes('--serve');
const outdir=path.join(root,widget?'dist-widget':'dist');
async function main(){
 let manifest;
 if(widget){
  const file=path.join(root,'app.json');
  if(!fs.existsSync(file))throw Error('Copy app.json.example to app.json and configure your own Feishu app.');
  manifest=JSON.parse(fs.readFileSync(file,'utf8'));
  if(!manifest.appID||!manifest.blockTypeID||/YOUR_/.test(JSON.stringify(manifest)))throw Error('Configure your own appID and blockTypeID in ignored app.json.');
 }
 fs.rmSync(outdir,{recursive:true,force:true});fs.mkdirSync(outdir,{recursive:true});
 fs.copyFileSync(path.join(root,'src/index.html'),path.join(outdir,'index.html'));
 fs.copyFileSync(path.join(root,'LICENSE'),path.join(outdir,'LICENSE'));
 fs.copyFileSync(path.join(root,'THIRD_PARTY_NOTICES.md'),path.join(outdir,'THIRD_PARTY_NOTICES.md'));
 fs.cpSync(path.join(root,'licenses'),path.join(outdir,'licenses'),{recursive:true});
 if(widget){
  // Same offlineWeb manifest schema as Lark's MIT-licensed webpack helper; no CLI/session access.
  fs.writeFileSync(path.join(outdir,'project.config.json'),JSON.stringify({appid:manifest.appID,projectname:manifest.projectName,blocks:['index']},null,2));
  fs.writeFileSync(path.join(outdir,'index.json'),JSON.stringify({blockTypeID:manifest.blockTypeID,blockRenderType:'offlineWeb',offlineWebConfig:{initialHeight:manifest.initialHeight,contributes:manifest.contributes}},null,2));
 }
 const options={absWorkingDir:root,entryPoints:{main:'src/index.tsx'},bundle:true,outdir,platform:'browser',format:'iife',target:'es2022',jsx:'automatic',minify:!serve,legalComments:'eof',alias:{'@annotation/bridge':path.join(root,widget?'src/bridge.feishu.ts':'src/bridge.local.ts')},define:{'process.env.NODE_ENV':JSON.stringify(serve?'development':'production')},logLevel:'info'};
 if(!serve){await esbuild.build(options);return;}
 const ctx=await esbuild.context(options);await ctx.rebuild();
 await ctx.serve({host:'127.0.0.1',port:5173,servedir:outdir});
 console.log('Preview: http://127.0.0.1:5173/ (Ctrl+C to stop; refresh to rebuild)');
 for(const signal of ['SIGINT','SIGTERM'])process.once(signal,async()=>{await ctx.dispose();process.exit(0);});
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
