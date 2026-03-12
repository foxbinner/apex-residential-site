# 📁 Videos Folder

Place your skyscraper aerial/drone video here.

## Supported formats

| Format  | Notes                                       |
| ------- | ------------------------------------------- |
| `.mp4`  | **Recommended** — universal browser support |
| `.webm` | Smaller file size, great as a fallback      |

The `<video>` tag in `index.html` already references both `skyline.mp4` and `skyline.webm`.

## How to use

1. Drop your video file(s) into this folder.
2. Name them `skyline.mp4` and/or `skyline.webm`.
3. Run `pnpm dev` — the video will autoplay muted in the background.

## Recommended free sources

- [Pexels Videos](https://www.pexels.com/videos/) — search "aerial skyscraper" or "city drone"
- [Pixabay Videos](https://pixabay.com/videos/) — free commercial use
- [Coverr](https://coverr.co/) — high-quality background videos

## Tips for best results

- Use a video that is **at least 1920×1080**.
- Keep the file **under 15 MB** for fast page loads.
- Compress with [HandBrake](https://handbrake.fr/) or ffmpeg:
  ```bash
  ffmpeg -i input.mp4 -vcodec libx264 -crf 28 -preset slow -an skyline.mp4
  ```
  (`-an` strips audio since the video is muted on the page)
