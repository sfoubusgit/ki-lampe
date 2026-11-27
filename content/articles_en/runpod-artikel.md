---
title: "How to Set Up ComfyUI on RunPod (2026): Network Volume Guide & Real Costs"
description: "ComfyUI in the cloud in under 4 minutes: step by step on RunPod with a Network Volume and an RTX 4090 – real measurements, 3.4 seconds per image, full test run for $0.28."
topic: "KI-TOOLS"
level: "BEGINNER"
readTime: "11 MIN"
image: "/images/runpod-hero.webp"
date: 2026-11-27
---

![How to set up ComfyUI on RunPod – Network Volume guide with real costs](/images/runpod-hero.webp)

Your PC has 8 or 12 GB of VRAM, but FLUX.2, Krea 2 or Wan 2.2 want more. **Instead of buying a new graphics card, you rent an RTX 4090 for $0.89 per hour and pay only for the minutes you actually work.** We ran the whole setup ourselves: ComfyUI was up in 3 minutes 40 seconds, an image took 3.4 seconds, and the entire test cost $0.28.

> 📌 **As of November 27, 2026** · RunPod template "ComfyUI 0.45.0" (template 2.5.0, CUDA 13.2) · RTX 4090 (24 GB) · data center EU-RO-1 · all numbers from our own test run

**What you'll get:**
- When your own GPU is enough and when the cloud pays off
- Real costs per hour, per image and for our complete test run
- A Network Volume, so your models stay stored permanently
- ComfyUI running, 19 GB of models downloaded in under a minute, your first image
- The typical beginner mistakes and how to avoid them
- Shutting the pod down cleanly without wasting a cent

---

## Local or cloud? How to decide

We test every KI-Lampe tutorial on an **RTX 3060 with 12 GB**, and a lot runs fine there. The cloud pays off exactly where local patience or VRAM runs out.

| Task | Local, 12 GB | Local, 8 GB | Use RunPod? |
|---|---|---|---|
| SDXL images | ✅ smooth | ✅ workable | no |
| Krea 2 (12B) | ✅ ~53 s per image (measured) | ❌ | for batches, yes |
| Z-Image Turbo | ✅ runs | ⚠️ tight | for batches, yes (3.4 s per image on the 4090) |
| AI video (Wan 2.2, 14B) | ⚠️ very slow | ❌ | **yes** |
| LoRA training | ⚠️ borderline | ❌ | **yes** |
| 50+ images in one go | ⚠️ hours | ❌ | **yes** |

🔑 **Key point:** Experiment locally, produce in the cloud. Video, training and large batches are where RunPod pays for itself immediately.

## What does RunPod really cost?

RunPod bills **per millisecond**. You top up credit and pay only while a pod is running, plus a few cents for storage.

| Item | Price (read live, EU-RO-1) |
|---|---|
| RTX 4090 (24 GB) with Network Volume | **$0.89/h** + $0.021/h container disk = **$0.91/h** |
| RTX PRO 4500 | $0.72/h |
| RTX 5090 | $1.39/h |
| RTX PRO 6000 (96 GB) | $2.69/h |
| Network Volume | $0.07 per GB per month → 50 GB = **$3.50/month** |
| Global Volume | **first 100 GB free**, then $0.09/GB |

This is what we measured in our test:

| Measurement from our test | Result |
|---|---|
| First start until ComfyUI is ready | **3 min 40 s** |
| Downloading 19.3 GB of models | **under 1 minute** (677 MB/s) |
| First image incl. loading the models | under 60 s |
| **Every further image** (1024 × 1024, 8 steps) | **3.4 seconds** |
| Cost per image | **≈ 0.09 US cents**, about 1,150 images per dollar of pure compute |
| **Complete test run** (19 min pod + volume) | **$0.28** |

⚠️ **Watch out:** Cheaper prices like "RTX 4090 from $0.34/h" apply to the *Community Cloud* without a Network Volume. With persistent storage, as in this guide, you pay the Secure Cloud price.

[[CLOUD_CTA]]

## Step 1: Create an account and add credit

1. Sign up via **[this RunPod link](https://runpod.io?ref=jo7pk601)** (referral link: supports KI-Lampe and costs you nothing extra).
2. Open **Billing → Billing & usage** on the left.
3. The quick picks start at $150. To start small, click **"Other"** and enter **$10**. That covers many hours.

![RunPod billing: add credit, small amounts via "Other"](/images/runpod-artikel/02_billing.webp)
**Screenshot:** "Current spend rate" always shows what you're paying per hour right now.

## Step 2: Pick a storage type – Network Volume vs. Global Volume

A pod is a rented computer: terminate it and everything on it is gone, including 20 GB of models. **A volume is a drive that stays.** You attach it to every new pod and your models are right there.

Under **Storage → Create volume** RunPod offers two types:

| | Network Volume | Global Volume |
|---|---|---|
| Usable in | one data center | all data centers |
| Price | $0.07/GB per month | first 100 GB free, then $0.09/GB |
| Strength | frequent writes (install, outputs, training) | reading models |
| **For ComfyUI** | ✅ proven, what we tested | 💡 money-saver for pure model storage |

![RunPod: choose Network Volume or Global Volume](/images/runpod-artikel/03_volume_typ.webp)
**Screenshot:** Choose "Network volume". ComfyUI writes a lot, and that's exactly what this type is built for.

## Step 3: Data center, name and size

1. **GPU first:** click **RTX 4090** in the GPU list on the right. The data centers get filtered.
2. Pick a data center with "Medium" or "High" availability (ours: **EU-RO-1**).
3. Name it, e.g. `comfyui`. Size: **50 GB** fits ComfyUI plus two or three large models; for video, go for 100 GB.
4. Click **Create network volume**.

![RunPod Network Volume: data center EU-RO-1 and size](/images/runpod-artikel/04_volume_groesse.webp)
**Screenshot:** RunPod calculates the monthly price live at the bottom.

💡 **Tip:** A volume can be enlarged later but not shrunk. Start with 50 GB.

## Step 4: Configure the pod with the ComfyUI template

1. On your volume's page, click **"Configure Pod with volume"**.
2. Under **Workload**, "PyTorch" is preselected. Type **ComfyUI** into the search and pick the version marked **"Current"** (0.45.0 for us). Older ones are marked "Deprecated".
3. Under **Compute**, click the **RTX 4090** tile, **GPU count 1**, **On-Demand**.
4. Check "Deploying" on the right: ComfyUI, 1× RTX 4090, about $0.91/h.

![RunPod ComfyUI template: pick the "Current" version](/images/runpod-artikel/07_template.webp)
**Screenshot:** Always take the version marked "Current".

![RunPod pod configuration: RTX 4090, On-Demand, Network Volume at /workspace](/images/runpod-artikel/08_konfiguration.webp)
**Screenshot:** Your volume is mounted automatically at `/workspace`.

🔑 **Key point:** The "Container disk" is **erased** on terminate. Only what lives under `/workspace` persists.

## Step 5: Deploy, and a little patience on the first start

Click **Deploy Pod**. Billing starts now. Open the pod and go to the **Logs** tab.

On the very first start, RunPod copies ComfyUI onto your volume. The logs say "still copying…". **ComfyUI stays closed until then, and that's normal.** For us everything was ready after 3 minutes 40 seconds ("ComfyUI is READY on port 8188").

![RunPod logs: first start copies ComfyUI to the Network Volume](/images/runpod-artikel/09_logs_kopie.webp)
**Screenshot:** "First-time setup: copying ComfyUI…". Just wait.

![RunPod logs: ComfyUI is READY on port 8188](/images/runpod-artikel/10_logs_bereit.webp)
**Screenshot:** From this line on, ComfyUI is reachable. On the next start, the copy is skipped.

## Step 6: Open ComfyUI

1. Switch to the pod's **Connect** tab.
2. Click the link at **Port 8188 → ComfyUI**. (8080 = FileBrowser, 8888 = JupyterLab.)

![RunPod Connect: port 8188 ComfyUI, 8080 FileBrowser, 8888 JupyterLab](/images/runpod-artikel/11_connect.webp)
**Screenshot:** All three services must show "Ready".

📌 **Note:** The URL is public, but the template **protects ComfyUI with a password** (variable `COMFYUI_PASSWORD`). The link in your console lets you straight in; strangers can't.

## Step 7: Download models and create your first image

ComfyUI opens with the template gallery. For the test, pick **"Z-Image-Turbo: Text to Image"**. The model is fast and free for commercial use (Apache 2.0).

The template needs three models (19.3 GB in total):

| File | Folder | Size |
|---|---|---|
| `z_image_turbo_bf16.safetensors` | diffusion_models | 11.46 GB |
| `qwen_3_4b.safetensors` | text_encoders | 7.49 GB |
| `ae.safetensors` | vae | 0.32 GB |

1. "Missing Models" appears on the right. Click the blue **"Download to Pod"** button.
2. Wait for the progress to finish. Our download ran at 677 MB/s, everything was there in under a minute.
3. Click **"Refresh Page"**. Only then does ComfyUI see the new files.
4. Click **Run** at the top.

![ComfyUI on RunPod: Missing Models with "Download to Pod"](/images/runpod-artikel/12_fehlende_modelle.webp)
**Screenshot:** The blue button downloads straight into the cloud.

⚠️ **Watch out:** Right next to it sits **"Download all (19.2 GB)"**. That button downloads the models to **your own PC**, which is exactly what you don't want here.

![ComfyUI on RunPod: download at 677 MB/s](/images/runpod-artikel/13_download.webp)
**Screenshot:** 11.5 GB in seconds. At home that takes half an hour or more, depending on your connection.

![First image with Z-Image Turbo in ComfyUI on RunPod](/images/runpod-artikel/14_erstes_bild.webp)
**Screenshot:** The first image, done in under a minute including model loading.

![Z-Image Turbo sample image generated on a RunPod RTX 4090](/images/runpod-artikel/17_beispielbild_z_image.webp)
**Screenshot:** Our test result, 1024 × 1024, 8 steps.

Every further image took **3.4 seconds**. The exact time is in the pod's **Logs** ("Prompt executed in 3.39 seconds").

![RunPod logs: Prompt executed in 3.39 seconds](/images/runpod-artikel/15_zeit_pro_bild.webp)
**Screenshot:** Our measurement and the basis for the cost per image.

## Where do the files live?

Everything under `/workspace` sits on your volume and survives every pod:

```
📁 /workspace/runpod-slim/ComfyUI
├── 📁 models
│   ├── 📁 diffusion_models   ← Z-Image, FLUX, Krea 2, Wan 2.2
│   ├── 📁 text_encoders      ← Qwen, T5, CLIP
│   ├── 📁 vae
│   ├── 📁 loras
│   └── 📁 upscale_models
├── 📁 custom_nodes           ← preinstalled: KJNodes, Civicomfy, RunpodDirect
└── 📁 output                 ← your images
```

💡 **Tip:** Use the preinstalled **Civicomfy** node to pull CivitAI models straight into the pod. For anything else, enable the **Web terminal** in the Connect tab and download:

```bash
cd /workspace/runpod-slim/ComfyUI/models/diffusion_models
wget -c "MODEL-URL"
```

## Step 8: Shut the pod down without wasting money

1. Open **Pods** → click **⋮** in your pod's row → **Stop Pod**. GPU cost drops to $0.00/h immediately.
2. Click **⋮** again → **Terminate Pod** → confirm.

![RunPod: Terminate Pod – the Network Volume is kept](/images/runpod-artikel/16_terminate.webp)
**Screenshot:** "Terminate" deletes the pod and everything except your Network Volume.

| Cost trap | What happens | How to avoid it |
|---|---|---|
| Pod runs overnight | 8 h × $0.91 ≈ $7.30 for nothing | **Stop + Terminate** after every session |
| Stopped, not terminated | The pod's storage keeps billing | With a volume, always **Terminate** |
| Forgotten volume | $3.50/month for 50 GB | Delete volumes you no longer need under **Storage** |
| Wrong download button | 19 GB land on your PC | Always **"Download to Pod"** |

🔑 **Key point:** With a Network Volume, **Terminate** is your friend: pod gone, models stay.

[[CLOUD_CTA]]

## Next time: back up faster

**Storage → your volume → Configure Pod with volume →** same template, same GPU → **Deploy → Connect → Port 8188.** ComfyUI, models and images are still there, and the first copy is skipped.

**Updating ComfyUI:** RunPod ships new ComfyUI versions as new template versions. On your next deploy, just pick the version marked "Current" again; update individual nodes via the ComfyUI Manager.

## Who is RunPod for?

- **Yes:** you want AI video (Wan 2.2), LoRA training or large batches. Or you only have a laptop.
- **Yes, now and then:** you work locally but occasionally need more VRAM.
- **Probably not:** you make the odd SDXL image and own a 12 GB card.

## Conclusion

You've set up ComfyUI in the cloud: persistent storage, ready in minutes, billed per millisecond. **Our complete test run cost $0.28; one image costs less than a tenth of a cent.** That makes every KI-Lampe tutorial work without a high-end GPU of your own.

**Keep going:**
- [Change a photo background with Flux Kontext](/article/foto-hintergrund-aendern-flux-kontext): try it right on your pod
- [Flux Kontext: change clothes in ComfyUI](/article/flux-kontext-kleidung-aendern-comfyui)
- [Set up Flux locally](/article/comfyui-flux-lokal-einrichten), if you'd rather start locally
- [Stable Diffusion without a GPU](/article/stable-diffusion-auf-cpu-nutzen-komplette-anleitung-ohne-gpu) as the budget route

👉 **[Create your RunPod account and start with $10](https://runpod.io?ref=jo7pk601)**
