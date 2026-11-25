# Animasi 3D

Proyek animasi 3D buat video — Three.js (3D) + Motion (animasi) + Tone.js (musik/suara).

## Yang sudah terpasang

- `git` 2.43.0 + `gh` (GitHub CLI) 2.102.0 — login GitHub pakai `gh auth login`
- `node` v24 + `npm` 10
- `three` 0.187.0 — objek & scene 3D
- `motion` 14.14.0 — animasi (pengganti framer-motion)
- `tone` 15.1.22 — musik & efek suara (Tone.js)
- `vite` 8.3.8 — jalankan & preview animasi di browser
- `ffmpeg` 8.1.2 — nanti buat gabung frame jadi video

## Cara jalanin

```bash
cd ~/workspace/animasi-3d
npm run dev
```

Buka http://localhost:5173 — ada simpul torus 3D yang muter, warnanya ganti-ganti,
klik layar buat bunyi, seret buat muter kamera.

## File

- `index.html` — halaman utama
- `src/main.js` — scene 3D starter (ganti/isi dengan adegan videonya)

## Rencana jadi video

1. Bikin adegan di `src/main.js` (karakter, gerakan, kamera, musik).
2. Rekam frame-nya (headless browser / screen record) → gambar per frame.
3. `ffmpeg` gabungin frame + audio jadi `.mp4` vertikal 720x1280 buat Reels/Shorts.

## GitHub

Repo: `bagas1218/animasi-3d` (dibuat setelah `gh auth login` berhasil).
