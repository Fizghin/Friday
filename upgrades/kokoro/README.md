# Friday voice upgrade (experimental)
This overlay targets the pinned AnaaySampat Android submodule, preserving its MIT licence. Kokoro-js is Apache-2.0.
From Friday root:
1. git submodule update --init --recursive android
2. node upgrades/kokoro/apply.mjs
3. cd android/jarvis-studio-gui
4. npm install
5. Follow upstream Android build instructions.
Default voice bm_george, speed 0.93, Q8 WASM. Initial model and voice download needs internet; offline cache behavior must be tested on Android. Existing device TTS is fallback. A developer can set localStorage key friday-tts to system to bypass Kokoro; no settings UI yet. Stop/mute cancels playback and suppresses stale generation, but cannot abort in-flight inference. Check WebView WASM, CSP, playback/autoplay, latency and offline caching before release. This is uncompiled integration code, not a verified APK.
