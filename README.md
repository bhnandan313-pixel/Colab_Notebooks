<div align="center">

#  *∞*  🧪 Colab_Notebooks 

### ⚡ Run powerful Qwen LLMs from Google Colab — one click, no local setup ⚡

**Self-hosted LLM notebooks for Google Colab GPUs** — pick a notebook, hit *Open in Colab*, run all cells,
and get a private, OpenAI-compatible API with a Web Chat UI served over a secure HTTPS tunnel.

Learn how to run the **Qwen3.8-27B Vision** and **Qwen4-35B-A3B OBLITERATED** large language models on
**Google Colab** for free — no local GPU and no installation required. These ready-to-run Jupyter notebooks
serve Qwen models from a Colab GPU runtime (G4, H100, A100, or L4) behind an OpenAI-compatible API.

[![Google Colab](https://img.shields.io/badge/Google%20Colab-Ready-F9AB00?style=for-the-badge&logo=googlecolab&logoColor=white)](https://colab.research.google.com/)
[![Notebooks](https://img.shields.io/badge/Notebooks-2-6C3CE9?style=for-the-badge&logo=jupyter&logoColor=white)](#-notebooks)
[![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![GPU](https://img.shields.io/badge/GPU-G4%20%C2%B7%20H100%20%C2%B7%20A100%20%C2%B7%20L4-00A67E?style=for-the-badge&logo=nvidia&logoColor=white)](#%EF%B8%8F-recommended-colab-runtime)

[![GitHub stars](https://img.shields.io/github/stars/bhnandan313-pixel/Colab_Notebooks?style=social)](https://github.com/bhnandan313-pixel/Colab_Notebooks/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/bhnandan313-pixel/Colab_Notebooks?style=social)](https://github.com/bhnandan313-pixel/Colab_Notebooks/commits/main)

</div>

---

## 📚 Notebooks

| Notebook | What it does | Model | Best for |
|---|---|---|---|
| [`notebooks/Qwen4_35B_OBLITERATED_Colab_Hoster.ipynb`](notebooks/Qwen4_35B_OBLITERATED_Colab_Hoster.ipynb) | Turnkey Colab GPU hoster for a 35B MoE model (3B active) with hybrid Gated DeltaNet + sparse attention, native MTP and 1M context | [`OBLITERATUS/Qwen4-35B-A3B-OBLITERATED`](https://huggingface.co/OBLITERATUS/Qwen4-35B-A3B-OBLITERATED) | Fast text generation, coding, and Claude Code via the Anthropic Messages API |
| [`∞_Qwen3_8_27_B__{vision}__model.ipynb`](<#%E2%88%9E_Qwen3_8_27_B__%7Bvision%7D__model.ipynb>) | Turnkey Colab GPU hoster for a 27B dense **vision-language** model — image & video understanding, 262K native / 1M YaRN context | [`Qwen/Qwen3.8-27B`](https://huggingface.co/Qwen/Qwen3.8-27B) | Multimodal chat, image/video understanding, and vision APIs |

<div align="center">

### ▶️ Open a notebook in Colab

[![Open Qwen4 Hoster in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/bhnandan313-pixel/Colab_Notebooks/blob/main/notebooks/Qwen4_35B_OBLITERATED_Colab_Hoster.ipynb)
&nbsp;&nbsp;
[![Open Qwen3.8 Vision in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/bhnandan313-pixel/Colab_Notebooks/blob/main/%E2%88%9E_Qwen3_8_27_B__%7Bvision%7D__model.ipynb)

</div>

---

## 🚀 Quick start

> **Three steps and you're serving a model** 🎉

1. **🖥️ Pick your GPU** — In Colab, go to `Runtime → Change runtime type` and select a **G4 / H100 / A100 / L4 GPU** (enable **High-RAM** on `A100`/`L4`).
2. **▶️ Run all cells** — Click *Open in Colab* above, then `Runtime → Run all`. Each notebook auto-detects your GPU and downloads **only the weights that fit it**.
3. **🔗 Use your API** — The notebook spins up the engine, prints your API key and a **live HTTPS URL** (Cloudflare tunnel) with an OpenAI-compatible endpoint + built-in Web Chat UI.

No installs, no Docker, no local GPU needed — Colab does the heavy lifting. 💪

---

## 🖥️ Recommended Colab runtime

| GPU | VRAM | Notes |
|---|---|---|
| **G4** | 96 GB | 🏆 Full firepower — BF16 / vLLM with vision |
| **H100** | 80 GB | ⚡ Fastest inference, BF16 / vLLM ready |
| **A100** | 80 GB / 40 GB | Versatile — enable **High-RAM** |
| **L4** | 24 GB | 💡 Budget-friendly — quantized GGUF builds |

---

## ✨ What's inside every notebook

- 🌐 **OpenAI-compatible API** — `/v1/chat/completions`, `/v1/completions`, `/v1/models`
- 🤖 **Anthropic Messages API** — `/v1/messages`, so tools like Claude Code can plug straight in
- 💬 **Built-in Web Chat UI** — chat with your model right from the browser
- 🔒 **Instant HTTPS Cloudflare Tunnel** — a shareable URL, no port-forwarding
- 🎯 **Selective weight staging** — downloads only the artifact sized for *your* GPU (not the whole 100+ GB repo)
- ⚡ **Prebuilt CUDA `llama-server`** — ~60–90s cold boot, with optional vLLM on big GPUs
- 🛡️ **3-layer compute-unit guardrails** — auto-unassigns on idle / max TTL / unhealthy engine so you don't burn Colab units 🔥🚫
- 🔑 **Secrets-safe by design** — reads keys from Colab Secrets (🔑 key icon, left sidebar) and auto-generates a strong API key if `QWEN_API_KEY` is unset; keys are never written to notebook outputs

---

## 📁 Repository structure

```
Colab_Notebooks/
├── ∞_Qwen3_8_27_B__{vision}__model.ipynb      # Qwen3.8-27B Vision hoster
├── notebooks/
│   └── Qwen4_35B_OBLITERATED_Colab_Hoster.ipynb  # Qwen4-35B-A3B hoster
└── README.md
```

---

## ❓ Frequently asked questions

<details>
<summary><b>Can I run Qwen on Google Colab without a local GPU?</b></summary>

Yes. Open either notebook in Google Colab, select a GPU runtime, and run all cells. The model runs entirely on Colab's GPU — your own computer only needs a browser.

</details>

<details>
<summary><b>Which Colab GPU do I need for Qwen4-35B-A3B OBLITERATED?</b></summary>

G4 (96 GB) or H100 (80 GB) give the best experience, while A100 (80 GB / 40 GB) and L4 (24 GB) also work. The notebook detects your GPU automatically and downloads only the matching model artifact (Q4_K_M, Q8_0, or BF16), so you never download more than your GPU can use.

</details>

<details>
<summary><b>Which notebook should I choose — Qwen4 or Qwen3.8 Vision?</b></summary>

Choose **Qwen4-35B-A3B-OBLITERATED** for fast text generation and coding. Choose **Qwen3.8-27B Vision** if you need image or video understanding in addition to text (multimodal chat).

</details>

<details>
<summary><b>Do I need to install anything before running these notebooks?</b></summary>

No. There is nothing to install locally — no Docker, no drivers, no setup. Click *Open in Colab*, set the GPU runtime, and run all cells. The notebook handles the rest.

</details>

<details>
<summary><b>Is the hosted API OpenAI-compatible? Can tools like Claude Code connect?</b></summary>

Yes. Every notebook serves OpenAI-compatible endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) plus the Anthropic Messages API (`/v1/messages`), so existing chat clients and coding tools can connect to your Colab-hosted model over its secure HTTPS URL.

</details>

<details>
<summary><b>How do I keep my API key safe?</b></summary>

Add secrets in Colab's Secrets panel (🔑 key icon in the left sidebar) — for example `QWEN_API_KEY`. The notebooks read secrets from there and never write keys into notebook outputs; if you set none, a strong API key is generated automatically for the session.

</details>

---

## ⚠️ Good to know

- Colab GPU runtimes and compute units are subject to Google's availability and limits — sessions are temporary, so re-run the notebook to get a fresh URL each time.
- Mounting Google Drive (optional, inside the notebooks) lets weights persist across restarts instead of re-downloading.
- Treat your printed API key and tunnel URL like a password while a session is live.

---

<div align="center">

### ⭐ Found this useful? Star the repo!

[![GitHub stars](https://img.shields.io/github/stars/bhnandan313-pixel/Colab_Notebooks?style=social)](https://github.com/bhnandan313-pixel/Colab_Notebooks/stargazers)
&nbsp;
[![Open in Colab](https://img.shields.io/badge/Open%20in-Google%20Colab-F9AB00?style=social&logo=googlecolab&logoColor=white)](https://colab.research.google.com/github/bhnandan313-pixel/Colab_Notebooks/blob/main/notebooks/Qwen4_35B_OBLITERATED_Colab_Hoster.ipynb)

*Made for Colab 🧪 — happy hosting!* 🚀

</div>
