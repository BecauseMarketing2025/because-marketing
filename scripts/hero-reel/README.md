# Hero reel

`reel.html` lays out the timeline (case study clips from public/work, logo reveals, result numbers).
`render.cjs` steps it frame by frame in Playwright (24 fps) into `frames/`. Edit the `file:///` path and the
`R` constant in reel.html to this repo's absolute path before running.

Encode:

    ffmpeg -framerate 24 -i frames/f%04d.jpg -c:v libvpx-vp9 -crf 44 -b:v 0 -row-mt 1 -pix_fmt yuv420p -an public/reel/hero-reel.webm
    ffmpeg -framerate 24 -i frames/f%04d.jpg -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart -an public/reel/hero-reel.mp4
    ffmpeg -i frames/f0024.jpg -c:v libwebp -quality 55 public/reel/hero-reel-poster.webp
