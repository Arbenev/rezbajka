import type Hls from 'hls.js'
import { useEffect, useRef } from 'react'

export function useHlsVideo(src: string, fallbackSrc: string) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null
    let cancelled = false

    const playSafely = () => {
      video.play().catch(() => {
        // Autoplay can be blocked until the tab is interacted with; ignore.
      })
    }

    const switchToFallback = () => {
      if (video.currentSrc.includes(fallbackSrc)) return
      hls?.destroy()
      video.src = fallbackSrc
      playSafely()
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
      video.addEventListener('loadedmetadata', playSafely, { once: true })
      video.addEventListener('error', switchToFallback, { once: true })
    } else {
      import('hls.js').then(({ default: HlsClass }) => {
        if (cancelled) return

        if (!HlsClass.isSupported()) {
          switchToFallback()
          return
        }

        hls = new HlsClass({ enableWorker: true, maxBufferLength: 30 })
        hls.loadSource(src)
        hls.attachMedia(video)
        hls.on(HlsClass.Events.ERROR, (_event, data) => {
          if (data.fatal) switchToFallback()
        })
        hls.on(HlsClass.Events.MANIFEST_PARSED, playSafely)
      })
    }

    return () => {
      cancelled = true
      hls?.destroy()
    }
  }, [src, fallbackSrc])

  return videoRef
}
