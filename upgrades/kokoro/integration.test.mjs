import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../../android/jarvis-studio-gui/',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
test('overlay is installed once and preserves fallback',()=>{
 const src=read('src/brain/platform/webspeech.ts');
 assert.equal((src.match(/import \{ speakKokoro, stopKokoro \}/g)||[]).length,1);
 assert.ok(src.includes('await speakKokoro(clean)'));
 assert.ok(src.includes('stopKokoro();'));
 assert.ok(src.includes('nativeSpeak(clean)'));
 assert.ok(JSON.parse(read('package.json')).dependencies['kokoro-js']);
});
test('voice configuration',()=>{
 const src=read('src/brain/platform/kokoro.ts');
 assert.ok(src.includes('bm_george'));
 assert.ok(src.includes('speed:0.93'));
 assert.ok(src.includes('device:"wasm"'));
});
