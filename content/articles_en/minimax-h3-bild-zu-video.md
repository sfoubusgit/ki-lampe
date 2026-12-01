---
title: "MiniMax H3 Image-to-Video (2026): Animate Your Own AI Images, with Sound"
description: "How to animate your own images with MiniMax H3 in ComfyUI: start image, prompt recipe, start and end frame. Tested on an RTX 3060: 4 minutes per clip with sound."
topic: "KI-TOOLS"
level: "INTERMEDIATE"
readTime: "10 MIN"
image: "/images/minimax-h3-bild-zu-video/hero.webp"
date: 2026-11-30
---

![MiniMax H3 image-to-video: animate your own AI images, with sound](/images/minimax-h3-bild-zu-video/hero.webp)

Text-to-video invents a new scene every time. **With image-to-video you hand MiniMax H3 your own image, and it brings exactly that subject to life, matching sound included.** We animated two of our own posters, one in watercolor, one in picture-book style. Both kept their style, and each clip took 4 minutes on an RTX 3060.

> 📌 **As of November 30, 2026** · ComfyUI 0.46.0 · template "MiniMax H3: Image to Video" · RTX 3060 12 GB · 32 GB RAM · Turbo LoRA (8 steps)

**What you'll get:**
- What you need on top of part 1 (almost nothing)
- Preparing the start image, including portrait format for Reels
- The prompt recipe that keeps your image's style intact
- Start and end frame: H3 as a transition between two images
- Benchmarks at 480p and 768p

---

## Requirements

You need the setup from part 1: [MiniMax H3 locally](/article/minimax-h3-lokal-rtx-3060) or [MiniMax H3 on RunPod](/article/minimax-h3-runpod). **Image-to-video uses exactly the same five model files.** The only new thing is a node that loads your image.

## Step 1: Prepare the start image

H3 takes over the format and composition of your start image. Resize it to a suitable size first:

| Format | Size (480p class) | Size (768p class) | Use |
|---|---|---|---|
| Portrait 2:3 | 512×768 | 768×1152 | Reels, Pinterest, posters |
| Landscape 16:9 | 864×480 | 1344×768 | YouTube, blog |
| Square | 640×640 | 768×768 | feed posts |

💡 **Tip:** Both sides must be divisible by 32. Resize the image to exactly this size so the video matches your subject precisely.

🔑 **Key point:** A portrait start image gives you the Reel format for free. No cropping needed afterwards for Instagram or Pinterest.

## Step 2: Load the template

1. In ComfyUI, open **Templates** on the left.
2. Search **MiniMax H3 Image** and pick **"MiniMax H3: Image to Video"**.
3. In the **Load Image** node, click **choose file to upload** and select your image.
4. In the **Resolution Selector**, pick the aspect ratio of your image, for a portrait poster **"2:3 (Portrait Photo)"**. `megapixels` 0.40 gives 512×768.
5. In the main node, set `turbo_mode` to **true** and replace the sample prompt with your own.

![MiniMax H3 image-to-video template with a loaded start image and turbo_mode true](/images/minimax-h3-bild-zu-video/06_template_startbild.webp)

⚠️ **Warning:** Out of the box the template is set to **1:1 (Square)** and `turbo_mode` **false**. If the aspect ratio doesn't match your image, the video won't match your subject either.

## Step 3: The prompt recipe

The key difference from text-to-video: **you don't describe the image, you describe what happens in it.** The template shows the formula; we boiled it down to four building blocks:

| Building block | Example |
|---|---|
| 1. Lock the style | "keeping the exact painterly watercolor style, colors and composition of image 1" |
| 2. Starting point | "The scene opens exactly on image 1." |
| 3. Motion | "The crane slowly spreads its wings and lifts off …" |
| 4. Sound | "Audio: soft wind, crystal chimes, a quiet choir …" |

In the prompt you refer to the image as `<Picture 1>`. Our full prompt for the crane:

```
Ethereal painted fantasy film. The woman and the crystalline white crane from <Picture 1> in their original scene, keeping the exact painterly watercolor style, colors and composition of image 1. The scene opens exactly on image 1. The crane slowly spreads its translucent iridescent wings and lifts off from her shoulder in a graceful wingbeat, scattering glittering prism shards that drift through the air. Her long silver hair and flowing robe ripple softly in the wind; she calmly turns her head to follow the crane. Her face stays calm and consistent. Slow gentle camera push-in.

Audio: soft wind, delicate glassy wing flutters and crystal chimes as the shards scatter, a quiet ethereal choir and harp melody underneath.

No text, subtitles, logos or watermarks.
```

🔑 **Key point:** Faces are the trickiest part of image-to-video. The line "Her face stays calm and consistent" plus calm motion keeps them stable; in our test the face stayed recognizably the same in every frame.

## Result 1: watercolor poster

![Start image on the left, four frames on the right: the crane takes off (512×768)](/images/minimax-h3-bild-zu-video/01_kranich_480p.webp)

The crane spreads its wings and flies off, hair and crystal shards drift along. The poster's watercolor look holds in every frame.

At 768×1152 (13.2 minutes) it gets even better: the crane flies over her, she looks up and follows it with her eyes.

![Four frames at 768×1152: the crane flies over her](/images/minimax-h3-bild-zu-video/04_kranich_768p.webp)

## Result 2: picture-book illustration

![Start image on the left, four frames on the right: laughing, cutting cheese, reaching for bread](/images/minimax-h3-bild-zu-video/02_kaesetisch_480p.webp)

Prompt core: both laugh, he cuts the cheese, she reaches for the bread. Sound: laughter, the knife, birds, a fiddle. H3 delivers all of it. One weak spot: small details like the berries flicker for a few frames.

## Start and end frame: a transition between two images

Connect a second **Load Image** to the `last_frame` input. H3 then generates the motion **between** both images. We linked two posters from the same series: the crane dissolves into shards that turn into butterflies.

![Start and end frame: crane and butterflies from the same poster series](/images/minimax-h3-bild-zu-video/05_start_und_endbild.webp)

![Four frames of the transition: the crane dissolves into shards that become butterflies](/images/minimax-h3-bild-zu-video/03_uebergang_kranich_schmetterlinge.webp)

In the prompt, describe the transformation and the destination: "… until it ends exactly on image 2." At 4.3 minutes, a transition costs barely more than a regular clip.

## Benchmarks

| Test | Size | Time (RTX 3060) |
|---|---|---|
| Crane | 512×768 | **4.0 min** |
| Cheese table | 512×768 | 4.0 min |
| Start and end frame | 512×768 | 4.3 min |
| Crane | 768×1152 | 13.2 min |

Peak VRAM 11.6 GB, peak RAM just under 31 GB, the same as text-to-video.

## If it doesn't work

| Problem | Likely cause | Fix |
|---|---|---|
| Style drifts toward photorealism | style not locked | add building block 1, name the style precisely |
| First frame differs from the image | starting point missing | "The scene opens exactly on image 1" |
| Face distorts | strong head movement | "face stays calm and consistent", calmer motion |
| Video doesn't match the image framing | wrong aspect ratio in the Resolution Selector | match the image's aspect ratio, resize the image exactly |
| Small details flicker | limit at 480p | render at 768p |

⚠️ **License:** Commercial use of the videos requires the MiniMax license (via Comfy). And the start image has to be yours, of course.

## Verdict

**Image-to-video is the mode where H3 gets genuinely useful for artists.** You set the subject and the style, H3 adds motion and sound. For Reels from your own posters, 4 minutes per attempt at 480p is enough. The final 768p clip takes the 3060 just over 13 minutes; a rented RTX 4090 handles comparable sizes in about 3 minutes (see [part 1 on RunPod](/article/minimax-h3-runpod)).

[[CLOUD_CTA]]

**Your next steps:**
- [MiniMax H3 locally on an RTX 3060](/article/minimax-h3-lokal-rtx-3060)
- [MiniMax H3 on RunPod](/article/minimax-h3-runpod)
