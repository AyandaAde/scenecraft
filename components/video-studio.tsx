'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import * as stylex from '@stylexjs/stylex'
import dynamic from 'next/dynamic'
import { ArrowDownTrayIcon, ArrowUpTrayIcon, CheckIcon, ChevronDownIcon, FilmIcon, PlayIcon, PlusIcon, SparklesIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { HStack, Layout, LayoutContent, VStack } from '@astryxdesign/core/Layout'
import { Heading, Text } from '@astryxdesign/core/Text'
import type { VideoCompositionProps } from '@/components/video-composition'

const RemotionPreviewPlayer = dynamic(() => import('@/components/remotion-preview-player').then((module) => module.RemotionPreviewPlayer), { ssr: false })

const styles = stylex.create({
  page: { minHeight: '100vh', backgroundColor: 'var(--color-background-body)', color: 'var(--color-text-primary)' },
  shell: { width: '100%', maxWidth: 1600, marginInline: 'auto', paddingInline: 28, paddingBlock: 24, '@media (max-width: 700px)': { paddingInline: 16, paddingBlock: 16 } },
  nav: { minHeight: 48, borderBottomWidth: 1, borderBottomStyle: 'solid', borderBottomColor: 'var(--color-border)', paddingBottom: 18, marginBottom: 32 },
  brandIcon: { width: 34, height: 34, borderRadius: 11, display: 'grid', placeItems: 'center', backgroundColor: 'var(--color-background-orange)', color: 'var(--color-on-light)' },
  brandTitle: { fontSize: 18, fontWeight: 700, letterSpacing: '-0.04em' },
  navMuted: { color: 'var(--color-text-secondary)' },
  workArea: { display: 'grid', gridTemplateColumns: 'minmax(270px, 370px) minmax(0, 1fr)', alignItems: 'start', gap: 32, '@media (max-width: 900px)': { gridTemplateColumns: '1fr', gap: 24 } },
  leftPanel: { gap: 22 },
  heading: { fontSize: 32, lineHeight: 1.12, letterSpacing: '-0.045em', color: 'var(--color-text-primary)' },
  subheading: { color: 'var(--color-text-secondary)', lineHeight: 1.55 },
  fieldLabel: { fontSize: 12, fontWeight: 650, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--color-text-secondary)' },
  dropzone: { position: 'relative', minHeight: 144, borderRadius: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: 'var(--color-border-emphasized)', backgroundColor: 'var(--color-background-card)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 18, gap: 10, cursor: 'pointer', transition: 'border-color 150ms ease, background-color 150ms ease', ':hover': { borderColor: 'var(--color-border-orange)', backgroundColor: 'var(--color-background-muted)' } },
  uploadIcon: { color: 'var(--color-background-orange)', width: 23, height: 23 },
  inputFile: { position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' },
  formCard: { backgroundColor: 'var(--color-background-card)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' },
  prompt: { width: '100%', minHeight: 128, resize: 'vertical', backgroundColor: 'transparent', color: 'var(--color-text-primary)', borderWidth: 0, outlineStyle: 'none', font: 'inherit', fontSize: 14, lineHeight: 1.6, '::placeholder': { color: 'var(--color-text-placeholder)' } },
  textareaWrap: { borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', borderRadius: 12, backgroundColor: 'var(--color-background-surface)', padding: 14, ':focus-within': { borderColor: 'var(--color-border-orange)' } },
  select: { width: '100%', appearance: 'none', color: 'var(--color-text-primary)', backgroundColor: 'var(--color-background-surface)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', borderRadius: 10, padding: '12px 38px 12px 13px', fontSize: 14, outlineStyle: 'none' },
  selectWrap: { position: 'relative' },
  selectIcon: { position: 'absolute', right: 12, top: 12, color: 'var(--color-text-secondary)', pointerEvents: 'none', width: 18, height: 18 },
  durationRow: { display: 'flex', gap: 8 },
  durationButton: { flex: 1, borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', paddingBlock: 10, color: 'var(--color-text-secondary)', backgroundColor: 'transparent', cursor: 'pointer', fontSize: 13 },
  durationSelected: { borderColor: 'var(--color-border-orange)', color: 'var(--color-background-orange)', backgroundColor: 'var(--color-background-muted)' },
  customDurationInput: { width: '100%', borderRadius: 9, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', padding: '10px 12px', color: 'var(--color-text-primary)', backgroundColor: 'var(--color-background-surface)', fontSize: 14, outlineStyle: 'none', ':focus': { borderColor: 'var(--color-border-orange)' } },
  renderButton: { width: '100%', backgroundColor: 'var(--color-background-orange)', color: 'var(--color-on-light)', borderWidth: 0, borderRadius: 12, paddingBlock: 14, fontWeight: 700, cursor: 'pointer', fontSize: 15, ':hover': { backgroundColor: 'var(--color-border-orange)' }, ':disabled': { opacity: 0.55, cursor: 'not-allowed' } },
  message: { borderRadius: 10, backgroundColor: 'var(--color-background-muted)', borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', padding: 12, color: 'var(--color-text-primary)', lineHeight: 1.5 },
  previewColumn: { gap: 14, minWidth: 0 },
  previewTop: { minHeight: 40 },
  previewStage: { position: 'relative', width: '100%', aspectRatio: '16 / 9', overflow: 'hidden', borderRadius: 18, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', backgroundColor: 'var(--color-background-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  player: { width: '100%', height: '100%' },
  emptyPreview: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, color: 'var(--color-text-secondary)', textAlign: 'center', padding: 24 },
  emptyIcon: { width: 52, height: 52, borderRadius: 16, display: 'grid', placeItems: 'center', backgroundColor: 'var(--color-background-muted)', color: 'var(--color-background-orange)' },
  miniBadge: { position: 'absolute', left: 14, top: 14, zIndex: 2, borderRadius: 7, padding: '6px 9px', backgroundColor: 'var(--color-background-body)', color: 'var(--color-text-primary)', fontSize: 11 },
  timeline: { borderRadius: 14, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', backgroundColor: 'var(--color-background-card)', padding: 16 },
  timelineTrack: { display: 'flex', alignItems: 'center', gap: 10 },
  timelineThumb: { flex: 1, height: 34, borderRadius: 7, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border-orange)', backgroundColor: 'var(--color-background-muted)' },
  muted: { color: 'var(--color-text-secondary)' },
  outputBar: { borderRadius: 14, borderWidth: 1, borderStyle: 'solid', borderColor: 'var(--color-border)', backgroundColor: 'var(--color-background-card)', padding: 16 },
  outputLink: { display: 'inline-flex', gap: 8, alignItems: 'center', textDecoration: 'none', color: 'var(--color-background-orange)', fontWeight: 600 },
  removeButton: { borderWidth: 0, color: 'var(--color-text-secondary)', backgroundColor: 'transparent', cursor: 'pointer', padding: 4 },
  samplePrompt: { textAlign: 'left', color: 'var(--color-text-secondary)', borderWidth: 0, backgroundColor: 'transparent', padding: 0, fontSize: 12, cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'var(--color-border)', textUnderlineOffset: 3 },
})

function formatTimecode(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

const examplePrompts = [
  'Turn this into a warm, cinematic travel film with a title card.',
  'Make it feel like a quiet luxury campaign. Add a bold opening title.',
  'Create a dreamy recap with soft color and an understated headline.',
]

export function VideoStudio() {
  const [file, setFile] = useState<File | null>(null)
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState(10)
  const [customDuration, setCustomDuration] = useState(false)
  const [aspect, setAspect] = useState<'landscape' | 'portrait' | 'square'>('landscape')
  const [treatment, setTreatment] = useState<VideoCompositionProps['treatment']>('cinematic')
  const [rendering, setRendering] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [outputUrl, setOutputUrl] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const videoUrl = useMemo(() => file ? URL.createObjectURL(file) : '', [file])
  const dimensions = aspect === 'portrait' ? { width: 720, height: 1280 } : aspect === 'square' ? { width: 720, height: 720 } : { width: 1280, height: 720 }
  const fps = 30
  const composition = useMemo(() => ({ defaultProps: { videoSrc: '', prompt: '', treatment: 'cinematic' as const }, durationInFrames: duration * fps, fps, ...dimensions, id: 'prompted-video' }), [duration, dimensions.width, dimensions.height])

  useEffect(() => () => { if (videoUrl) URL.revokeObjectURL(videoUrl) }, [videoUrl])
  useEffect(() => () => { if (outputUrl) URL.revokeObjectURL(outputUrl) }, [outputUrl])

  function chooseFile(next: File | undefined) {
    setError('')
    setOutputUrl('')
    if (!next) return
    if (!next.type.startsWith('video/')) {
      setError('Choose a video file such as MP4, MOV, or WebM.')
      return
    }
    if (next.size > 500 * 1024 * 1024) {
      setError('This file is larger than the 500 MB upload limit.')
      return
    }
    setFile(next)
  }

  async function renderVideo() {
    if (!file || !videoUrl || !prompt.trim() || duration < 1) return
    setError('')
    setRendering(true)
    setProgress(0)
    if (outputUrl) URL.revokeObjectURL(outputUrl)
    setOutputUrl('')
    try {
      const [{ canRenderMediaOnWeb, renderMediaOnWeb }, { VideoComposition }] = await Promise.all([
        import('@remotion/web-renderer'),
        import('@/components/video-composition'),
      ])
      const support = await canRenderMediaOnWeb({ ...dimensions, container: 'mp4', videoCodec: 'h264' })
      if (!support.canRender) {
        throw new Error(support.issues.filter((issue) => issue.severity === 'error').map((issue) => issue.message).join(' '))
      }
      const result = await renderMediaOnWeb({
        composition: { ...composition, component: VideoComposition },
        inputProps: { videoSrc: videoUrl, prompt, treatment },
        videoCodec: 'h264',
        container: 'mp4',
        outputTarget: 'arraybuffer',
        onProgress: ({ progress: nextProgress }) => setProgress(Math.round(nextProgress * 100)),
      })
      const blob = await result.getBlob()
      setOutputUrl(URL.createObjectURL(blob))
      setProgress(100)
    } catch (renderError) {
      const reason = renderError instanceof Error ? renderError.message : 'The browser could not render this clip.'
      setError(reason.toLowerCase().includes('webcodecs') || reason.toLowerCase().includes('codec')
        ? 'MP4 rendering is not available in this browser. Try the latest version of Chrome, Firefox, or Safari.'
        : `Render failed: ${reason}`)
    } finally {
      setRendering(false)
    }
  }

  const title = file?.name ?? 'Drop in a sample video'
  const size = file ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : 'MP4, MOV, or WebM · up to 500 MB'

  return (
    <div {...stylex.props(styles.page)}>
      <Layout height="auto" contentWidth={1600} content={<LayoutContent padding={0}>
        <div {...stylex.props(styles.shell)}>
          <header {...stylex.props(styles.nav)}>
            <HStack justify="between" vAlign="center">
              <HStack gap={3} vAlign="center"><span {...stylex.props(styles.brandIcon)}><FilmIcon width={18} height={18} /></span><span {...stylex.props(styles.brandTitle)}>scene<span style={{ color: '#d9aa73' }}>craft</span></span><Badge label="BETA" /></HStack>
              <HStack gap={3} vAlign="center"><Text {...stylex.props(styles.navMuted)}>Your workspace</Text><span aria-hidden="true" style={{ width: 30, height: 30, borderRadius: 99, backgroundColor: 'var(--color-background-purple)', display: 'inline-block' }} /></HStack>
            </HStack>
          </header>
          <main {...stylex.props(styles.workArea)}>
            <VStack gap={6} xstyle={styles.leftPanel}>
              <VStack gap={2}>
                <Text {...stylex.props(styles.fieldLabel)}>New creation</Text>
                <Heading level={1} {...stylex.props(styles.heading)}>Make the next<br />frame yours.</Heading>
                <Text color="secondary" {...stylex.props(styles.subheading)}>Bring a clip. Describe the feeling. Get a finished video, ready to share.</Text>
              </VStack>
              <VStack gap={2}>
                <Text as="label" {...stylex.props(styles.fieldLabel)}>01 — Source video</Text>
                <label
                  {...stylex.props(styles.dropzone)}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault()
                    chooseFile(event.dataTransfer.files[0])
                  }}
                >
                  <input ref={inputRef} type="file" accept="video/*" aria-label="Upload a sample video" {...stylex.props(styles.inputFile)} onChange={(event) => chooseFile(event.currentTarget.files?.[0])} />
                  {file ? <><CheckIcon width={22} height={22} color="#d9aa73" /><Text weight="semibold">{title}</Text><Text color="secondary">{size}</Text></> : <><ArrowUpTrayIcon {...stylex.props(styles.uploadIcon)} /><Text weight="semibold">Choose a video or drop it here</Text><Text color="secondary">{size}</Text></>}
                </label>
                {file && <HStack gap={2} vAlign="center"><FilmIcon width={16} height={16} color="#d9aa73" /><Text color="secondary" maxLines={1}>{title}</Text><button type="button" aria-label="Remove uploaded video" {...stylex.props(styles.removeButton)} onClick={() => { setFile(null); if (inputRef.current) inputRef.current.value = '' }}><XMarkIcon width={16} height={16} /></button></HStack>}
              </VStack>
              <VStack gap={2}>
                <label {...stylex.props(styles.fieldLabel)} htmlFor="creative-prompt">02 — Your creative direction</label>
                <div {...stylex.props(styles.textareaWrap)}><textarea id="creative-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="A slow, golden-hour reveal. Add a confident title, keep the original audio…" maxLength={500} {...stylex.props(styles.prompt)} /></div>
                <HStack gap={2} vAlign="center"><SparklesIcon width={14} height={14} color="#d9aa73" /><Text color="secondary">Try a direction</Text></HStack>
                {examplePrompts.map((example) => <button key={example} type="button" {...stylex.props(styles.samplePrompt)} onClick={() => setPrompt(example)}>{example}</button>)}
              </VStack>
              <HStack gap={4}>
                <VStack gap={2} style={{ flex: 1 }}><label {...stylex.props(styles.fieldLabel)} htmlFor="aspect-ratio">Format</label><div {...stylex.props(styles.selectWrap)}><select id="aspect-ratio" value={aspect} onChange={(event) => setAspect(event.target.value as typeof aspect)} {...stylex.props(styles.select)}><option value="landscape">Landscape · 16:9</option><option value="portrait">Portrait · 9:16</option><option value="square">Square · 1:1</option></select><ChevronDownIcon {...stylex.props(styles.selectIcon)} /></div></VStack>
                <VStack gap={2} style={{ flex: 1 }}><label {...stylex.props(styles.fieldLabel)} htmlFor="treatment">Treatment</label><div {...stylex.props(styles.selectWrap)}><select id="treatment" value={treatment} onChange={(event) => setTreatment(event.target.value as typeof treatment)} {...stylex.props(styles.select)}><option value="cinematic">Cinematic</option><option value="clean">Clean</option><option value="dreamy">Dreamy</option></select><ChevronDownIcon {...stylex.props(styles.selectIcon)} /></div></VStack>
              </HStack>
              <VStack gap={2}>
                <Text {...stylex.props(styles.fieldLabel)}>Clip length</Text>
                <div {...stylex.props(styles.durationRow)}>{[5, 10, 15].map((seconds) => <button key={seconds} type="button" aria-pressed={!customDuration && duration === seconds} {...stylex.props(styles.durationButton, !customDuration && duration === seconds && styles.durationSelected)} onClick={() => { setDuration(seconds); setCustomDuration(false) }}>{seconds} sec</button>)}<button type="button" aria-pressed={customDuration} {...stylex.props(styles.durationButton, customDuration && styles.durationSelected)} onClick={() => setCustomDuration(true)}>Custom</button></div>
                {customDuration && <label {...stylex.props(styles.fieldLabel)} htmlFor="custom-duration">Custom length (0–60 seconds)<input id="custom-duration" type="number" min={0} max={60} step={1} value={duration} {...stylex.props(styles.customDurationInput)} onChange={(event) => { const value = Number(event.currentTarget.value); if (Number.isInteger(value) && value >= 0 && value <= 60) setDuration(value) }} /></label>}
                {customDuration && duration === 0 && <Text color="secondary" aria-live="polite">Choose at least 1 second to preview and render.</Text>}
              </VStack>
              <VStack gap={3}>
                <button type="button" disabled={!file || !prompt.trim() || rendering || duration < 1} {...stylex.props(styles.renderButton)} onClick={renderVideo}>{rendering ? `Rendering · ${progress}%` : outputUrl ? 'Render again' : 'Create my video'}</button>
                <Text color="secondary" justify="center">Rendered privately in your browser with Remotion</Text>
                {error && <div role="alert" {...stylex.props(styles.message)}>{error}</div>}
              </VStack>
            </VStack>
            <VStack gap={4} xstyle={styles.previewColumn}>
              <HStack justify="between" vAlign="center" xstyle={styles.previewTop}><VStack gap={1}><Heading level={2}>Canvas</Heading><Text color="secondary">Your composition, as it comes together</Text></VStack><Badge label={outputUrl ? 'READY TO DOWNLOAD' : file && duration > 0 ? 'LIVE PREVIEW' : duration === 0 ? 'LENGTH REQUIRED' : 'WAITING FOR CLIP'} /></HStack>
              <div {...stylex.props(styles.previewStage)}>
                {file && videoUrl && duration > 0 ? <><span {...stylex.props(styles.miniBadge)}>{aspect === 'portrait' ? '9:16' : aspect === 'square' ? '1:1' : '16:9'} <span aria-hidden="true">·</span> {treatment}</span><RemotionPreviewPlayer videoSrc={videoUrl} prompt={prompt || 'A moment, reimagined'} treatment={treatment} durationInFrames={duration * fps} fps={fps} width={dimensions.width} height={dimensions.height} /></> : <div {...stylex.props(styles.emptyPreview)}><span {...stylex.props(styles.emptyIcon)}><PlayIcon width={24} height={24} /></span><Text weight="semibold">{duration === 0 ? 'Set a clip length above zero' : 'Your preview lives here'}</Text><Text color="secondary">{duration === 0 ? 'A 0-second clip cannot be previewed or rendered.' : 'Upload a clip to see your Remotion composition in real time.'}</Text></div>}
              </div>
              <div {...stylex.props(styles.timeline)}>
                <HStack justify="between" vAlign="center" style={{ marginBottom: 12 }}><Text weight="semibold">Timeline</Text><Text color="secondary">{file ? `00:00 — ${formatTimecode(duration)}` : 'No clips yet'}</Text></HStack>
                <div {...stylex.props(styles.timelineTrack)}><Text color="secondary">00:00</Text><div {...stylex.props(styles.timelineThumb)} /><Text color="secondary">{formatTimecode(duration)}</Text></div>
                <HStack gap={2} vAlign="center" style={{ marginTop: 12 }}><PlusIcon width={14} height={14} color="#a49ea2" /><Text color="secondary">Your prompt becomes a title treatment in the composition</Text></HStack>
              </div>
              {outputUrl && <div {...stylex.props(styles.outputBar)}><HStack justify="between" vAlign="center"><VStack gap={1}><Text weight="semibold">Your video is ready</Text><Text color="secondary">MP4 · {aspect === 'portrait' ? '720 × 1280' : aspect === 'square' ? '720 × 720' : '1280 × 720'}</Text></VStack><a href={outputUrl} download="scenecraft-video.mp4" {...stylex.props(styles.outputLink)}><ArrowDownTrayIcon width={17} height={17} /> Download</a></HStack></div>}
              <Card padding={4} xstyle={styles.formCard}><HStack gap={3} vAlign="center"><SparklesIcon width={18} height={18} color="#d9aa73" /><Text color="secondary">Studio renders use your browser&apos;s WebCodecs support. Your source clip stays on this device.</Text></HStack></Card>
            </VStack>
          </main>
        </div>
      </LayoutContent>} />
    </div>
  )
}
