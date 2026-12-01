---
title: "MiniMax H3 on RunPod (2026): AI Video with Sound for 1.5 Cents per Clip"
description: "MiniMax H3 in the cloud: step by step on RunPod with an RTX 4090. Tested: a 5-second clip with sound in 60 seconds, models in 2 minutes, whole test $0.71."
topic: "KI-TOOLS"
level: "BEGINNER"
readTime: "11 MIN"
image: "/images/minimax-h3-runpod/hero.webp"
date: 2026-11-30
---

![MiniMax H3 on RunPod: AI video with sound for 1.5 cents per clip](/images/minimax-h3-runpod/hero.webp)

MiniMax H3 generates video and sound in a single pass, but it needs 42 GB of models and 32 GB of RAM. **On a rented RTX 4090, a 5-second clip with sound takes 60 seconds and costs about 1.5 cents.** We ran the whole thing ourselves, including the mistake most people will hit: a password that's too short, which silently stops ComfyUI from starting.

> 📌 **As of November 30, 2026** · RunPod template "ComfyUI 0.45.0" (template 2.5.0, CUDA 13.2) · RTX 4090 (24 GB) · $0.91/h · all numbers from our own test run

**What you'll get:**
- Costs up front: per hour, per clip, for the whole test
- Starting a pod and protecting yourself from runaway costs
- The 12-character rule ComfyUI won't start without
- 39 GB of models in 2 minutes with one click
- Your first clip at 480p and 768p with real timings
- Shutting the pod down cleanly

---

## What does it cost?

| Item | Price |
|---|---|
| RTX 4090 (24 GB VRAM, 31 GB RAM) | $0.89/h |
| Container storage 150 GB | $0.021/h |
| **Pod total** | **$0.91/h**, billed per millisecond |
| 480p clip, 5 s (60 s compute) | ≈ 1.5 cents |
| 768p clip, 5 s (2.7 min compute) | ≈ 4 cents |
| 10 test clips at 480p + 1 final 768p clip | ≈ 20 cents |
| **Our complete test** (46 min incl. troubleshooting) | **$0.71** |

🔑 **Key point:** You pay for the pod's uptime, not for compute time. Spend 20 minutes tweaking a prompt and you pay for those 20 minutes.

### Cloud or your own PC?

| Situation | Recommendation |
|---|---|
| No NVIDIA card, a laptop or a Mac | cloud |
| Less than 32 GB of RAM | cloud |
| Working a lot at 768p | cloud (6× faster than an RTX 3060) |
| Slow internet (42 GB of models) | cloud (download happens in the data center) |
| The occasional 480p clip, with 12 GB VRAM and 32 GB RAM | local, see [MiniMax H3 on an RTX 3060](/article/minimax-h3-lokal-rtx-3060) |

New to RunPod? Account, credit and storage options are covered in our [RunPod basics article](/article/runpod-artikel).

[[CLOUD_CTA]]

## Step 1: Start a pod

1. In RunPod, open **Pods** on the left and click **Deploy**.
2. Pick the **ComfyUI** template (version 0.45.0 for us).
3. Choose the **RTX 4090**. The hourly price shows on the right.

![RunPod deploy page with the ComfyUI template and an RTX 4090 at $0.91 per hour](/images/minimax-h3-runpod/01_deploy.webp)

You don't need a network volume for a one-off test. The 150 GB of container storage fits the 42 GB of models and is deleted when you terminate.

## Step 2: Set a password (at least 12 characters!)

The current ComfyUI template protects the web UI with a password and won't start without one.

1. Click **Set overrides** and enter a password for both `COMFYUI_PASSWORD` and `FILEBROWSER_PASSWORD`.
2. If you get the error "Max README length is 10000 characters": close the dialog, click **Deploy Pod** and add the password afterwards via **⋮ → Edit Pod**.

⚠️ **Warning: at least 12 characters.** With our first password (7 characters) the pod ran, but ComfyUI never started. The page only said "Waiting for service to respond", with no error message. The start script treats a shorter password as "not set" and skips ComfyUI.

![RunPod template start script: COMFYUI_PASSWORD_MIN_LENGTH=12](/images/minimax-h3-runpod/02_passwort_12_zeichen.webp)

## Step 3: Add an automatic stop

RunPod has no dollar limit. The "Usage Limits" page only caps the number of GPUs running at once. So a forgotten pod doesn't run all night, add a self-destruct timer:

1. On the pod, click **Connect → Web Terminal → Start → Connect**.
2. Paste this line and press Enter:

```
nohup sh -c "sleep 3600 && runpodctl stop pod $RUNPOD_POD_ID" > /dev/null 2>&1 &
```

The pod stops itself after 60 minutes.

💡 **Tip:** "Edit Pod" restarts the pod and wipes the timer. Set it only once the password is right.

## Step 4: Open ComfyUI and load the H3 template

1. **Connect → ComfyUI (port 8188)**. Your browser asks for a username and password: any name, password = your `COMFYUI_PASSWORD`.
2. **Templates** on the left, search **MiniMax H3 Text**, then **"MiniMax H3: Text to Video"**.
3. **"5 issues found"** appears at the top right: those are the missing models.

![MiniMax H3 template on RunPod showing 5 issues found](/images/minimax-h3-runpod/03_template_issues.webp)

## Step 5: Load 39 GB of models in 2 minutes

1. Click **View details** on the notice.
2. Click **Download to Pod (5)**.

![Missing Models panel with the Download to Pod button](/images/minimax-h3-runpod/04_download_to_pod.webp)

⚠️ **Don't click "Download all".** That downloads the 39 GB to your own PC instead of the pod.

Our download ran at **380 MB/s**. After about 2 minutes all five files were there. At home, the same files took us three hours.

![Download progress at 379 MB/s inside the pod](/images/minimax-h3-runpod/05_download_380mbs.webp)

## Step 6: Generate your first clip

In the **"Image to Video (MiniMax H3)"** node, set:

| Setting | Value | Effect |
|---|---|---|
| `turbo_mode` | **true** (default: false) | 8 instead of 20 steps |
| `megapixels` (Resolution Selector) | 0.40 = 864×480, 0.98 = 1344×768 | resolution |
| `duration` | 5.0 | 124 frames |

Paste a prompt and click **Run**. Our test prompt:

```
Cozy cinematic look, warm practical lighting: a small desk lamp switches on in a dark workshop at night, its warm light slowly spreading over old books, a sketchbook and a sleeping cat. The cat wakes up, stretches and looks into the light. Slow gentle push-in, shallow depth of field, soft film grain.

Audio: the click of the lamp switch, a quiet electric hum, the cat purring softly, light rain outside the window, a calm piano melody underneath.

No text, subtitles, logos or watermarks.
```

![Finished 768p clip in the Save Video node on RunPod](/images/minimax-h3-runpod/06_ergebnis_768p.webp)

## Our measurements

| | RTX 4090 (RunPod) | RTX 3060 (local) |
|---|---|---|
| Loading models | ~2 min | ~3 h |
| 480p Turbo | **60 s** (incl. model loading) | 4.0 min |
| 768p Turbo | **2.7 min** | 15.7 min |
| Cost per clip | ~1.5 / ~4 cents | 0 (electricity) |

![Measured run times in the pod: 59.9 s for 480p and 164 s for 768p](/images/minimax-h3-runpod/07_terminal_zeiten.webp)

The first run includes loading the models into VRAM. At 768p the 4090 is six times as fast as our 3060, at 480p four times.

The local numbers and the full home setup are in [MiniMax H3 locally on an RTX 3060](/article/minimax-h3-lokal-rtx-3060).

## Step 7: Shut the pod down

1. **Pods → ⋮ → Stop Pod**.
2. **⋮ → Terminate Pod**. Only this removes the storage too, so nothing keeps costing.
3. Check: the pod list is empty and your balance stops changing.

Save your videos first: right-click the video → **Save video as**.

## Errors and fixes

| Problem | Cause | Fix |
|---|---|---|
| "Waiting for service to respond", even after minutes | password shorter than 12 characters | set a 12+ character password via Edit Pod |
| "Max README length is 10000 characters" | bug in the overrides dialog | deploy, then ⋮ → Edit Pod |
| 39 GB land in your own Downloads folder | "Download all" instead of "Download to Pod" | cancel the browser download, use "Download to Pod" |
| Auto-stop timer gone | Edit Pod restarted the pod | paste the command into the terminal again |
| Password shows in the address bar (`?token=`) | login via link token | blur screenshots before sharing |

⚠️ **License:** Commercial use of H3 videos requires a MiniMax license (sold through Comfy). Trying it out is free.

## Verdict

**For a few cents per clip, RunPod turns any laptop into an H3 workstation.** Setup takes ten minutes once you know the 12-character rule. With the auto-stop and a terminate at the end, costs stay in the cents: our whole test, troubleshooting included, cost $0.71.

[[CLOUD_CTA]]

**Your next steps:**
- [MiniMax H3 locally on an RTX 3060](/article/minimax-h3-lokal-rtx-3060): the free option at home
- [Set up ComfyUI on RunPod](/article/runpod-artikel): network volume, if you'll use it often
- Part 2 of the series: [image-to-video with MiniMax H3](/article/minimax-h3-bild-zu-video): animate your own images
