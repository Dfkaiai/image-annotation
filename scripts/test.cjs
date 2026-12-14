const {execFileSync}=require('node:child_process'),path=require('node:path');
execFileSync(process.execPath,[path.resolve('node_modules/typescript/bin/tsc'),'src/persistence.ts','--target','ES2022','--module','commonjs','--skipLibCheck','--outDir','.test-build'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/persistence.test.cjs'],{stdio:'inherit'});
