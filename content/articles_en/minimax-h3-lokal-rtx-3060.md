---
title: "MiniMax H3 Locally on an RTX 3060 (2026): AI Video with Sound in 4 Minutes"
description: "MiniMax H3 tested on 12 GB VRAM: a 5-second clip with stereo audio in 4 minutes. Full setup guide, real benchmarks, RAM requirements and when the cloud makes sense."
topic: "KI-TOOLS"
level: "INTERMEDIATE"
readTime: "13 MIN"
image: "/images/minimax-h3-lokal/hero.webp"
date: 2026-11-30
---

![MiniMax H3 locally on an RTX 3060: AI video with sound in 4 minutes](/images/minimax-h3-lokal/hero.webp)

According to the launch blog, MiniMax H3, the open video model that generates picture **and** sound in a single pass, even runs on an RTX 3060. No timing, no resolution, not a word about system RAM. **We tested it on exactly that card: a 5-second clip with stereo audio takes 4 minutes, as long as you have 32 GB of RAM and stay at 480p.** Here are all our measurements, the complete setup and the three pitfalls we ran into ourselves.

> 📌 **As of November 30, 2026** · ComfyUI portable 0.46.0 · NVIDIA Studio driver 621.14 · RTX 3060 12 GB · 32 GB DDR4 · NVMe SSD · Windows 10 · all numbers from our own test

**What you'll get:**
- Three test runs with time, VRAM and RAM per clip
- 480p vs. 768p, Turbo vs. standard
- The real minimum hardware (the bottleneck isn't the GPU)
- Step by step: driver, ComfyUI, 42 GB of models, first clip
- A troubleshooting table for the typical startup errors
- Local or cloud: the decision table

---

## Test results at a glance

| Test | Resolution | Steps | Time per clip | Sec. per step | VRAM | Peak RAM |
|---|---|---|---|---|---|---|
| 1 | 864×480 | 8 (Turbo) | **4.0 min** | 25 | 11.6 GB | 30.7 GB |
| 2 | 864×480 | 20 (standard) | 8.4 min | 23.5 | 11.7 GB | 29.8 GB |
| 3 | 1344×768 | 8 (Turbo) | 15.7 min | ~110 | 11.6 GB | **32.0 GB** |

All clips: 5.2 seconds (124 frames), 24 fps, stereo audio, same prompt, same seed. Times run from click to finished MP4, including model loading.

🔑 **Key point:** H3 runs on 12 GB of VRAM. The bottleneck is system RAM: at 768p all 32 GB were in use.

## What MiniMax H3 can do

| Feature | Value |
|---|---|
| Modes | text-to-video, image-to-video, reference-to-video |
| Resolution | up to ~768p short side (16:9 = 1344×768) |
| Length | up to ~15 seconds at 24 fps |
| Audio | stereo: dialogue, sound effects, music, synced to the picture |
| Open weights | since August 3, 2026, native in ComfyUI |
| License | free to run locally; **commercial use of the videos requires a MiniMax license** (sold through Comfy) |

## The test clip: lamp, cat, rain

Our prompt asks for a lamp switching on in a dark workshop, a sleeping cat waking up, plus a click, purring, rain and piano.

![Four frames from the MiniMax H3 test clip at 480p: the lamp switches on, the cat wakes up](/images/minimax-h3-lokal/05_frames_480p_turbo.webp)

H3 keeps the order: darkness first, then light, then the cat wakes up and looks into the light. The sounds land on the action. For an open model on a mid-range card, that's remarkable.

## 480p or 768p?

![MiniMax H3 compared: 480p on the left, 768p on the right, last frame of each](/images/minimax-h3-lokal/06_vergleich_480p_768p.webp)

Same prompt, same seed, yet a different cat: at a different resolution H3 reinvents the scene. So compare the level of detail, not the subject.

768p shows raindrops on the window, individual pencils and the sketches in the book. At 480p those details blur. The price: 2.5 times the pixels make every step 4.4 times slower, turning 4 minutes into almost 16.

💡 **Tip:** Dial in prompt and motion at 480p with Turbo, 4 minutes per attempt. Render only your best seed once at 768p.

## Turbo or standard?

The Turbo LoRA cuts the run from 20 to 8 steps. **At 480p we see no quality loss, and the time halves.** The standard version looks a bit calmer, the Turbo version more contrasty. On a 3060 there's no reason to switch Turbo off.

![MiniMax H3 at 480p: Turbo with 8 steps on the left, standard with 20 steps on the right](/images/minimax-h3-lokal/07_vergleich_turbo_standard.webp)

## The hardware you really need

| Component | Enough | Tight | Not enough |
|---|---|---|---|
| VRAM | 12 GB (tested) | 8 GB (not tested) | – |
| RAM | 32 GB for 480p | 32 GB for 768p | 16 GB |
| Storage | NVMe SSD, 50 GB free | hard drive: loading takes minutes | – |
| Driver | NVIDIA 580 or newer (CUDA 13) | – | 560 series: crash on startup |

Why does 12 GB of VRAM work for a 21 GB model? ComfyUI loads it block by block ("dynamic VRAM loading"). Whatever isn't needed right now waits in system RAM. That's why RAM usage grows with resolution, not VRAM usage.

⚠️ **Warning:** Close browser tabs, games and launchers during a 768p run. Once RAM is full, Windows swaps to disk and the run takes many times longer.

## Guide: set up MiniMax H3 locally

Plan for 20 minutes of work plus download time. On our connection (~5 MB/s) the 42 GB of models took about 3 hours.

### Step 1: Update your NVIDIA driver

Our first launch crashed immediately. ComfyUI 0.46 ships PyTorch for CUDA 13, and our driver 560.94 only supported CUDA 12.6.

1. Open [NVIDIA's driver search](https://www.nvidia.com/en-us/drivers/).
2. Select **GeForce → GeForce RTX 30 Series → GeForce RTX 3060 → Windows 10 64-bit → Studio Driver** and click **Search**.
3. Download the latest driver (~1 GB) and run it.
4. Choose **NVIDIA Graphics Driver**, then **Custom**, and tick **Perform a clean installation**.
5. Restart your PC.

Then check in a command prompt:

```
nvidia-smi
```

The top right must show **CUDA Version: 13.x**.

### Step 2: Download and extract ComfyUI portable

Install H3 in a **separate folder**, not into your existing ComfyUI. That keeps your other workflows and extensions untouched. New to ComfyUI? Our guide [Install Flux.1 Dev with ComfyUI](/article/comfyui-flux-lokal-einrichten) covers the basics.

1. Download `ComfyUI_windows_portable_nvidia.7z` from the [ComfyUI releases page](https://github.com/Comfy-Org/ComfyUI/releases) (2.1 GB).
2. Extract it with [7-Zip](https://www.7-zip.org/) to `C:\ComfyUI_H3`.

⚠️ **Warning:** Windows' built-in extractor fails on this file ("LZMA codec is unsupported"). Use 7-Zip.

### Step 3: Download the models (42 GB)

All files live in the Hugging Face repo [Comfy-Org/MiniMax-H3](https://huggingface.co/Comfy-Org/MiniMax-H3).

| File | Size | Target folder |
|---|---|---|
| `minimax_h3_fl2va_pruned_int8_convrot.safetensors` | 20.97 GB | `models/diffusion_models` |
| `qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors` | 15.69 GB | `models/text_encoders` |
| `minimax_h3_video_vae_int8_convrot.safetensors` | 2.81 GB | `models/vae` |
| `minimax_h3_audio_vae_fp32.safetensors` | 0.61 GB | `models/vae` |
| `minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors` | 1.96 GB | `models/loras` |

```
📁 C:\ComfyUI_H3\ComfyUI_windows_portable\ComfyUI\models
├── 📁 diffusion_models
│   └── minimax_h3_fl2va_pruned_int8_convrot.safetensors
├── 📁 text_encoders
│   └── qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors
├── 📁 vae
│   ├── minimax_h3_video_vae_int8_convrot.safetensors
│   └── minimax_h3_audio_vae_fp32.safetensors
└── 📁 loras
    └── minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors
```

💡 **Tip:** Large Hugging Face downloads like to break off or silently stall. One of ours sat at 0 MB/s for two days without an error message. With `curl` (built into Windows) you can resume any time. Repeat the line until the file reaches its full size:

```
curl -L -C - -o minimax_h3_fl2va_pruned_int8_convrot.safetensors https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_fl2va_pruned_int8_convrot.safetensors
```

For the other files, swap the file name and folder in the URL (e.g. `.../resolve/main/vae/minimax_h3_audio_vae_fp32.safetensors`).

### Step 4: Start ComfyUI and load the H3 template

1. Double-click `run_nvidia_gpu.bat` in the `ComfyUI_windows_portable` folder.
2. Your browser opens `http://127.0.0.1:8188`.
3. Click **Templates** in the left sidebar.
4. Type **MiniMax H3 Text** into the search field at the top right and click **"MiniMax H3: Text to Video"**.

![ComfyUI template dialog showing the MiniMax H3 templates](/images/minimax-h3-lokal/01_template_suche.webp)

The template opens in a new tab. It expects exactly the file names from the table. If everything is in place, there's no missing-models warning.

![The loaded MiniMax H3 template in ComfyUI 0.46 with notes, Resolution Selector and main node](/images/minimax-h3-lokal/02_template_geladen.webp)

### Step 5: Generate your first clip

The template comes fully wired. All controls sit in the **"Image to Video (MiniMax H3)"** node. Don't let the name confuse you: without a start image the same node does text-to-video. Resolution is set in the **"Resolution Selector"** to its left. For the RTX 3060:

| Setting | Where | Value for the 3060 | Why |
|---|---|---|---|
| `turbo_mode` | main node | **true** (default: false) | halves the time, no visible loss |
| `megapixels` | Resolution Selector | **0.40** (= 864×480, preset) | 4 instead of 16 minutes per clip |
| `duration` | main node | **5.0** (preset) | gives 124 frames |

⚠️ **Warning:** `turbo_mode` is set to **false** in the template. Flip the switch, otherwise H3 runs 20 steps and takes twice as long.

Our test prompt to try:

```
Cozy cinematic look, warm practical lighting: a small desk lamp switches on in a dark workshop at night, its warm light slowly spreading over old books, a sketchbook and a sleeping cat. The cat wakes up, stretches and looks into the light. Slow gentle push-in, shallow depth of field, soft film grain.

Audio: the click of the lamp switch, a quiet electric hum, the cat purring softly, light rain outside the window, a calm piano melody underneath.

No text, subtitles, logos or watermarks.
```

Replace the sample prompt in the large text box with your own and click **Run** at the top right. A progress bar appears in the top right corner.

![MiniMax H3 template with turbo_mode true while generating](/images/minimax-h3-lokal/03_einstellungen_turbo.webp)

After a little over 4 minutes the **Save Video** node plays the clip with sound right there. The file is saved to `ComfyUI\output\video`. Through the UI, with the browser open, our run took 4.7 minutes.

![Finished MiniMax H3 clip in ComfyUI's Save Video node](/images/minimax-h3-lokal/04_ergebnis_clip.webp)

🔑 **Key point:** Describe the sound in its own "Audio:" paragraph. H3 places effects, music and voices when they happen on screen.

Only need a voice without video, say for narration? A much smaller model does that: [Install Vibe Voice in ComfyUI](/article/so-installierst-du-vibe-voice-in-comfyui-dein-einstieg-in-die-open-source-sprachsynthese).

## If it won't start: errors and fixes

| Error | Cause | Fix |
|---|---|---|
| ComfyUI crashes on startup: `cudaErrorNotSupported` or "access violation" | driver too old for CUDA 13 | driver 580 or newer (step 1) |
| "LZMA codec is unsupported" when extracting | Windows' extractor can't handle this .7z | use 7-Zip |
| Download stalls, no error message | Hugging Face connection hangs | resume with `curl -L -C -` |
| "missing models" warning in the template | file in the wrong folder or renamed | check the folder tree from step 3 |
| PC becomes extremely slow at 768p | RAM full, Windows swaps | close other programs, use 480p or the cloud |

## Local or cloud?

| Situation | Local (RTX 3060) | Cloud (RunPod) |
|---|---|---|
| A few clips to experiment | ✅ free, 4 min per clip | unnecessary |
| Many attempts at 768p | ⚠️ 16 min per clip | ✅ much faster |
| Only 16 GB of RAM | ❌ | ✅ |
| Longer clips (10–15 s) | ⚠️ not tested by us, RAM limit | ✅ |
| Selling the videos | MiniMax license required | MiniMax license required |

[[CLOUD_CTA]]

## Verdict: the promise holds, with an asterisk

**MiniMax H3 runs on an RTX 3060, and it's usefully fast.** 4 minutes for a 5-second clip with sound is a strong result on a mid-range card. The asterisk: the real minimum is 32 GB of RAM, a current driver and patience for the 42 GB download. If you work at 768p a lot or have less RAM, the cloud is the better deal.

**Your next steps:**
- [MiniMax H3 on RunPod](/article/minimax-h3-runpod): the same clips in the cloud, 768p in 2.7 instead of 16 minutes
- [Set up ComfyUI on RunPod](/article/runpod-artikel): cloud basics with real costs
- Part 2 of the series: [image-to-video with MiniMax H3](/article/minimax-h3-bild-zu-video): animate your own images
