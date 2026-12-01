'use client'

import { Player } from '@remotion/player'
import { VideoComposition, type VideoCompositionProps } from '@/components/video-composition'

export function RemotionPreviewPlayer({
  videoSrc,
  prompt,
  treatment,
  durationInFrames,
  width,
  height,
  fps,
}: VideoCompositionProps & {
  durationInFrames: number
  width: number
  height: number
  fps: number
}) {
  return (
    <Player
      component={VideoComposition}
      inputProps={{ videoSrc, prompt, treatment }}
      durationInFrames={durationInFrames}
      fps={fps}
      compositionWidth={width}
      compositionHeight={height}
      controls
      clickToPlay
      style={{ width: '100%', height: '100%' }}
    />
  )
}
