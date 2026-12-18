import { execFileSync } from 'node:child_process'

// Match the original CSS framing in the upright 3000 × 4000 photo.
const crop = 'crop=938:938:1616:957:exact=1'

for (const width of [384, 768]) {
  execFileSync('ffmpeg', [
    '-v', 'error', '-y', '-i', 'assets/profile.jpg',
    '-vf', `${crop},scale=${width}:${width}:flags=lanczos,format=yuv420p`,
    '-map_metadata', '-1', '-c:v', 'libwebp', '-quality', '88',
    `public/profile-${width}.webp`,
  ], { stdio: 'inherit' })
}
