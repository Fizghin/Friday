import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here=path.dirname(fileURLToPath(import.meta.url));
const app=path.resolve(here,'../../android/jarvis-studio-gui');
const platform=path.join(app,'src/brain/platform');
const file=path.join(platform,'webspeech.ts');
let src=readFileSync(file,'utf8');
if(!src.includes('import { speakKokoro')) {
 const anchor='    if (!clean) return;';
 const stop='  stop(): Promise<void> {';
 if(!src.includes(anchor)||!src.includes(stop)) throw new Error('Upstream changed; review integration manually');
 src='import { speakKokoro, stopKokoro } from "./kokoro";\n'+src;
 src=src.replace(anchor,anchor+'\n    if (localStorage.getItem("friday-tts") !== "system") {\n      if (await speakKokoro(clean)) return;\n    }');
 src=src.replace(stop,stop+'\n    stopKokoro();');
 writeFileSync(file,src);
}
copyFileSync(path.join(here,'kokoro.ts'),path.join(platform,'kokoro.ts'));
const pkg=path.join(app,'package.json');
const p=JSON.parse(readFileSync(pkg,'utf8'));
p.dependencies={...p.dependencies,"kokoro-js":"1.2.1"};
writeFileSync(pkg,JSON.stringify(p,null,2)+'\n');
console.log('Kokoro overlay installed. Install dependencies and build using upstream Android instructions.');
