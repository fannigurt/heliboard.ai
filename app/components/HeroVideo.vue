<script setup lang="ts">
// Looping background video for the hero.
// The clip's first and last frames differ, so instead of a hard `loop` cut we fade the video out over its
// last second onto the poster (which is frame 0), restart, and fade back in. One file, one download, no seam.
// Poster only (no video request at all) for reduced motion, Save-Data and slow connections.
const props = withDefaults(defineProps<{
  src: string
  poster: string
  /** Seconds of fade at the end of each pass. */
  fade?: number
}>(), { fade: 1.2 })

const root = ref<HTMLElement>()
const video = ref<HTMLVideoElement>()
const enabled = ref(false)

const FADE_IN = 0.4
let raf = 0
let inView = true
let cleanup: (() => void)[] = []

function tick() {
  const v = video.value
  if (!v) return
  if (v.duration) {
    const t = v.currentTime
    v.style.opacity = String(Math.max(0, Math.min(1, t / FADE_IN, (v.duration - t) / props.fade)))
  }
  raf = requestAnimationFrame(tick)
}

function play() {
  const v = video.value
  if (!v || !inView || document.hidden) return
  v.play().catch(() => { /* autoplay refused: the poster stays */ })
}

function onMeta() {
  if (video.value) video.value.muted = true
  play()
}

function onPlaying() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(tick)
}

function onPause() {
  cancelAnimationFrame(raf)
}

function onEnded() {
  const v = video.value
  if (!v) return
  v.style.opacity = '0'
  v.currentTime = 0
  play()
}

onMounted(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean, effectiveType?: string } }).connection
  const slow = conn?.saveData || ['slow-2g', '2g', '3g'].includes(conn?.effectiveType ?? '')
  if (slow) return

  enabled.value = !motion.matches
  const onMotion = () => {
    enabled.value = !motion.matches
    if (motion.matches) video.value?.pause()
    else nextTick(play)
  }
  motion.addEventListener('change', onMotion)

  // Pause while the hero is off screen or the tab is hidden, to save battery and CPU.
  const io = new IntersectionObserver(([entry]) => {
    inView = !!entry?.isIntersecting
    if (inView) play()
    else video.value?.pause()
  })
  if (root.value) io.observe(root.value)

  const onVisibility = () => (document.hidden ? video.value?.pause() : play())
  document.addEventListener('visibilitychange', onVisibility)

  cleanup = [
    () => motion.removeEventListener('change', onMotion),
    () => io.disconnect(),
    () => document.removeEventListener('visibilitychange', onVisibility)
  ]
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  cleanup.forEach(fn => fn())
})

useHead({ link: [{ rel: 'preconnect', href: new URL(props.src).origin }] })
</script>

<template>
  <div ref="root" aria-hidden="true" class="hero-video pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[1080px] overflow-hidden select-none">
    <img
      :src="poster"
      alt=""
      decoding="async"
      fetchpriority="low"
      class="hero-video-media absolute inset-0 size-full object-cover"
    >
    <video
      v-if="enabled"
      ref="video"
      :src="src"
      muted
      autoplay
      playsinline
      disablepictureinpicture
      disableremoteplayback
      preload="auto"
      tabindex="-1"
      class="hero-video-media absolute inset-0 size-full object-cover opacity-0"
      @loadedmetadata="onMeta"
      @playing="onPlaying"
      @pause="onPause"
      @ended="onEnded"
    />
    <!-- Scrim: washes the footage toward the page color so the headline keeps full contrast in light and dark mode. -->
    <!-- One even wash across the whole width, so the city reads the same on the left and the right. -->
    <div class="absolute inset-0 bg-default/55 dark:bg-default/50" />
    <div class="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-default/70 to-transparent" />
  </div>
</template>

<style scoped>
/* Fade the footage into the page well before the app window, so the product stays the focus. */
.hero-video {
  mask-image: linear-gradient(to bottom, #000 0%, #000 50%, transparent 82%);
}

.hero-video-media {
  object-position: 50% 40%;
  filter: saturate(0.55) contrast(1.05);
}

:global(.dark) .hero-video-media {
  filter: saturate(0.8) brightness(0.85);
}
</style>
