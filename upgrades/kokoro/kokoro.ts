import { KokoroTTS } from "kokoro-js";
let model: ReturnType<typeof KokoroTTS.from_pretrained> | undefined;
let generation = 0;
let playing: HTMLAudioElement | undefined;
let finish: (() => void) | undefined;
export function stopKokoro() {
  generation++;
  playing?.pause();
  finish?.();
}
export async function speakKokoro(text: string): Promise<boolean> {
  stopKokoro();
  const mine = generation;
  try {
    model ??= KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {dtype:"q8", device:"wasm"});
    const tts = await model;
    if(mine !== generation) return true;
    const chunks = text.match(/[^.!?;]+[.!?;]*|[.!?;]+/g) ?? [text];
    for (const sentence of chunks) {
      for (const part of sentence.match(/.{1,220}(?:\s|$)|\S{1,220}/gs) ?? [sentence]) {
        if(mine !== generation) return true;
        if(!part.trim()) continue;
        const audio = await tts.generate(part.trim(), {voice:"bm_george", speed:0.93});
        if(mine !== generation) return true;
        const url = URL.createObjectURL(audio.toBlob());
        try {
          await new Promise<void>((resolve,reject)=>{
            const a = new Audio(url);
            playing = a;
            const cleanup = () => { clearTimeout(timer); a.onended=null; a.onerror=null; playing=undefined; finish=undefined; };
            const done = () => {cleanup();resolve();};
            const fail = () => {a.pause();cleanup();reject(new Error("Kokoro playback failed"));};
            const timer = setTimeout(fail,120000);
            finish=done;
            a.onended=done;
            a.onerror=fail;
            a.play().catch(fail);
          });
        } finally {URL.revokeObjectURL(url);}
      }
    }
    return true;
  } catch (error) {
    if(mine !== generation) return true;
    model=undefined;
    console.warn("Kokoro unavailable; using device TTS",error);
    return false;
  }
}
