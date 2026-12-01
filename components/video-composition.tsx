'use client'

import { Video } from '@remotion/media'
import { AbsoluteFill } from 'remotion'

export type VideoCompositionProps = {
  videoSrc: string
  prompt: string
  treatment: 'cinematic' | 'clean' | 'dreamy'
}

const treatments = {
  cinematic: { shade: 'linear-gradient(180deg, transparent 42%, var(--color-overlay) 100%)', accent: 'var(--color-background-orange)' },
  clean: { shade: 'linear-gradient(180deg, transparent 46%, var(--color-overlay) 100%)', accent: 'var(--color-text-primary)' },
  dreamy: { shade: 'linear-gradient(180deg, var(--color-background-purple), var(--color-background-body))', accent: 'var(--color-text-primary)' },
}

export function VideoComposition({ videoSrc, prompt, treatment }: VideoCompositionProps) {
  const words = prompt.trim().split(/\s+/).filter(Boolean)
  const title = words.slice(0, 8).join(' ').replace(/[.,!?;:]$/, '') || 'A moment, reimagined'
  const theme = treatments[treatment]

  return (
    <AbsoluteFill style={{ backgroundColor: 'var(--color-background-body)', overflow: 'hidden' }}>
      <Video src={videoSrc} loop objectFit="cover" style={{ width: '100%', height: '100%' }} />
      <AbsoluteFill style={{ background: theme.shade }} />
      <AbsoluteFill style={{ justifyContent: 'flex-end', padding: '7%', color: 'var(--color-text-primary)', fontFamily: 'Arial, sans-serif' }}>
        <div style={{ color: theme.accent, fontSize: '2.2cqw', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>A new perspective</div>
        <div style={{ maxWidth: '88%', marginTop: '1.2cqw', fontSize: '6.2cqw', fontWeight: 700, lineHeight: 1.04, letterSpacing: '-0.045em', textWrap: 'balance' }}>{title}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
