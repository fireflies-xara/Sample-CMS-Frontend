import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, CheckCircle, X, Brain, Sparkles, Users, Heart, Play, Pause } from 'lucide-react'
import { mockContent, type ContentItem, formatFileSize } from '../../data/mockContent'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

// ─── Constants ───────────────────────────────────────────────────────────────
const GENDERS = ['Male', 'Female', 'Transgender'] as const
const EMOTIONS = ['Happy', 'Neutral', 'Excited', 'Sad', 'Angry', 'Surprised'] as const
const ACCEPTED = 'video/mp4,video/quicktime,video/x-msvideo,video/webm,image/jpeg,image/jpg,image/png,image/gif'

// ─── File Metadata ───────────────────────────────────────────────────────────
interface FileMeta {
  file: File
  name: string
  contentType: 'VIDEO' | 'IMAGE' | 'GIF'
  fileSize: string
  fileSizeBytes: number
  resolution: string
  duration: number | null
  durationStr: string
  previewUrl: string
}

function detectType(file: File): 'VIDEO' | 'IMAGE' | 'GIF' {
  if (file.type === 'image/gif') return 'GIF'
  if (file.type.startsWith('video')) return 'VIDEO'
  return 'IMAGE'
}

function generateBase64Thumbnail(file: File): Promise<string> {
  return new Promise((resolve) => {
    if (file.type.startsWith('video')) {
      // Extract first frame from video
      const video = document.createElement('video')
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      
      video.onloadedmetadata = () => {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        video.currentTime = 0
      }
      
      video.onseeked = () => {
        if (ctx) {
          ctx.drawImage(video, 0, 0)
          const base64 = canvas.toDataURL('image/jpeg', 0.8)
          resolve(base64)
        } else {
          resolve('')
        }
      }
      
      video.onerror = () => resolve('')
      video.src = URL.createObjectURL(file)
    } else {
      // Convert image to base64
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string || '')
      reader.onerror = () => resolve('')
      reader.readAsDataURL(file)
    }
  })
}

function extractMeta(file: File): Promise<FileMeta> {
  return new Promise((resolve) => {
    const base: Omit<FileMeta, 'resolution' | 'duration' | 'durationStr' | 'previewUrl'> = {
      file,
      name: file.name.replace(/\.[^.]+$/, ''),
      contentType: detectType(file),
      fileSize: formatFileSize(file.size),
      fileSizeBytes: file.size,
    }
    const previewUrl = URL.createObjectURL(file)

    if (file.type.startsWith('video')) {
      const video = document.createElement('video')
      video.preload = 'metadata'
      video.onloadedmetadata = () => {
        resolve({
          ...base,
          resolution: `${video.videoWidth} x ${video.videoHeight}`,
          duration: Math.round(video.duration),
          durationStr: `${Math.round(video.duration)} Seconds`,
          previewUrl,
        })
      }
      video.onerror = () => resolve({ ...base, resolution: '—', duration: null, durationStr: '—', previewUrl })
      video.src = previewUrl
    } else {
      const img = new window.Image()
      img.onload = () => resolve({ ...base, resolution: `${img.naturalWidth} x ${img.naturalHeight}`, duration: null, durationStr: '—', previewUrl })
      img.onerror = () => resolve({ ...base, resolution: '—', duration: null, durationStr: '—', previewUrl })
      img.src = previewUrl
    }
  })
}

// ─── Chip Select ─────────────────────────────────────────────────────────────
function ChipSelect({ options, selected, onToggle }: { options: readonly string[]; selected: string[]; onToggle: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button key={opt} type="button" onClick={() => onToggle(opt)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${selected.includes(opt) ? 'bg-brand-500/20 border-brand-500/50 text-brand-400' : 'bg-dark-600 border-dark-400 text-gray-400 hover:border-dark-300'}`}>
          {opt}
        </button>
      ))}
    </div>
  )
}

// ─── Video Player Preview ────────────────────────────────────────────────────
function VideoPreview({ src, onOpenModal }: { src: string; onOpenModal: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  
  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (ref.current) { 
      playing ? ref.current.pause() : ref.current.play()
      setPlaying(!playing) 
    }
  }

  const handleMouseEnter = () => {
    if (ref.current) {
      ref.current.muted = true
      ref.current.loop = true
      ref.current.play()
      setPlaying(true)
    }
  }

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.pause()
      ref.current.currentTime = 0
      setPlaying(false)
    }
  }

  return (
    <div 
      className="relative rounded-xl overflow-hidden bg-black group cursor-pointer" 
      onClick={onOpenModal}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video ref={ref} src={src} className="w-full max-h-64 object-contain" onEnded={() => setPlaying(false)} />
      <div className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity ${playing ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center" onClick={toggle}>
          {playing ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
        </div>
      </div>
    </div>
  )
}

// ─── Fullscreen Modal ────────────────────────────────────────────────────────
function FullscreenModal({ isOpen, onClose, content }: { isOpen: boolean; onClose: () => void; content: FileMeta | null }) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen || !content) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        
        <div onClick={(e) => e.stopPropagation()}>
          {content.contentType === 'VIDEO' ? (
            <video 
              src={content.previewUrl} 
              controls 
              autoPlay 
              className="max-w-full max-h-full rounded-lg"
            />
          ) : (
            <img 
              src={content.previewUrl} 
              alt={content.name} 
              className="max-w-full max-h-full rounded-lg object-contain"
            />
          )}
        </div>
      </div>
    </div>
  )
}
export const ContentUploadPage: React.FC = () => {
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [meta, setMeta] = useState<FileMeta | null>(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  // Editable fields
  const [contentName, setContentName] = useState('')
  const [description, setDescription] = useState('')

  // Targeting
  const [targetingEnabled, setTargetingEnabled] = useState(false)
  const [genders, setGenders] = useState<string[]>([])
  const [minAge, setMinAge] = useState(18)
  const [maxAge, setMaxAge] = useState(35)
  const [emotions, setEmotions] = useState<string[]>([])
  const [aiEnabled, setAiEnabled] = useState(true)

  const toggleArr = (val: string, setter: React.Dispatch<React.SetStateAction<string[]>>) =>
    setter((prev) => prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val])

  const handleFile = async (file: File) => {
    const m = await extractMeta(file)
    setMeta(m)
    setContentName(m.name)
  }

  const addFile = (fileList: FileList | null) => { if (fileList?.[0]) handleFile(fileList[0]) }
  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); setDragging(false); addFile(e.dataTransfer.files) }
  const clearFile = () => { if (meta) URL.revokeObjectURL(meta.previewUrl); setMeta(null); setContentName(''); setDescription('') }

  const handleUpload = async () => {
    if (!meta) return
    setUploading(true)
    
    // Generate base64 thumbnail
    const thumbnailBase64 = await generateBase64Thumbnail(meta.file)
    
    for (let p = 0; p <= 100; p += 5) { await new Promise((r) => setTimeout(r, 40)); setProgress(p) }
    // Store to mock data (in-memory only)
    const now = new Date()
    const newItem: ContentItem = {
      id: `cnt-${Date.now()}`,
      name: contentName || meta.name,
      categoryId: '',
      categoryName: '',
      description,
      contentType: meta.contentType,
      fileName: meta.file.name,
      fileSize: meta.fileSizeBytes,
      resolution: meta.resolution,
      duration: meta.duration,
      thumbnailUrl: thumbnailBase64,
      status: 'ACTIVE',
      createdAt: now.toISOString().slice(0, 10),
      createdTime: now.toTimeString().slice(0, 5),
      targeting: targetingEnabled ? { genders, minAge, maxAge, emotions, aiMatchingEnabled: aiEnabled } : null,
    }
    mockContent.unshift(newItem)
    setUploading(false)
    setDone(true)
  }

  if (done) {
    return (
      <PageWrapper title="Upload Complete">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-emerald-500/15 rounded-2xl flex items-center justify-center mb-4"><CheckCircle className="w-8 h-8 text-emerald-400" /></div>
          <h2 className="text-xl font-bold text-white mb-2">Content Uploaded Successfully</h2>
          <p className="text-gray-400 mb-2"><span className="text-gray-200">{contentName}</span> has been uploaded</p>
          {targetingEnabled && <p className="text-xs text-brand-400 flex items-center gap-1.5 mb-4"><Brain className="w-3.5 h-3.5" />Audience targeting configured</p>}
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => { setDone(false); clearFile(); setTargetingEnabled(false); setGenders([]); setEmotions([]); setProgress(0) }}>Upload Another</Button>
            <Button onClick={() => navigate('/content')}>View Library</Button>
          </div>
        </div>
      </PageWrapper>
    )
  }

  // ─── STEP 1: File Selection (no file yet) ─────────────────────────────────
  if (!meta) {
    return (
      <PageWrapper title="Upload Content" subtitle="Add new content to your library">
        <div className="max-w-2xl mx-auto">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-16 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all ${dragging ? 'border-brand-500 bg-brand-500/5 scale-[1.01]' : 'border-dark-400 hover:border-brand-500/50 hover:bg-dark-700/50'}`}
          >
            <div className="w-16 h-16 bg-dark-600 rounded-2xl flex items-center justify-center">
              <Upload className="w-8 h-8 text-gray-400" />
            </div>
            <div className="text-center">
              <p className="text-lg font-medium text-gray-200">Drag & drop your file here</p>
              <p className="text-sm text-gray-500 mt-1">or click to browse</p>
            </div>
            <div className="flex gap-2 mt-2">
              {['MP4', 'MOV', 'AVI', 'WebM', 'JPG', 'PNG', 'GIF'].map((f) => (
                <span key={f} className="px-2 py-0.5 rounded bg-dark-600 text-[10px] text-gray-500 font-medium">{f}</span>
              ))}
            </div>
          </div>
          <input ref={fileRef} type="file" className="hidden" accept={ACCEPTED} onChange={(e) => addFile(e.target.files)} />
        </div>
      </PageWrapper>
    )
  }

  // ─── STEP 2 & 3: Preview + Details + Targeting ────────────────────────────
  return (
    <PageWrapper title="Upload Content" subtitle="Review and configure your content">
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* LEFT: Preview (3 cols) */}
        <div className="xl:col-span-3 flex flex-col gap-4">
          {/* File Preview */}
          <Card title="File Preview" action={<button onClick={clearFile} className="text-gray-500 hover:text-red-400 text-xs flex items-center gap-1"><X className="w-3.5 h-3.5" />Remove</button>}>
            {meta.contentType === 'VIDEO' ? (
              <VideoPreview src={meta.previewUrl} onOpenModal={() => setModalOpen(true)} />
            ) : (
              <div 
                className="rounded-xl overflow-hidden bg-dark-600 flex items-center justify-center cursor-pointer"
                onClick={() => setModalOpen(true)}
              >
                <img src={meta.previewUrl} alt={meta.name} className="max-h-72 object-contain" />
              </div>
            )}
          </Card>

          {/* Content Details (Auto-filled) */}
          <Card title="Content Details">
            <div className="flex flex-col gap-4">
              <Input label="Content Name" value={contentName} onChange={(e) => setContentName(e.target.value)} placeholder="Content name" />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-300">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional description…" rows={2}
                  className="w-full rounded-lg border border-dark-400 bg-dark-600 text-gray-100 placeholder-gray-500 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" />
              </div>
              {/* Read-only metadata */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-dark-600/50 rounded-lg"><p className="text-[10px] text-gray-500 uppercase tracking-wider">Content Type</p><p className="text-sm text-gray-200 font-medium mt-0.5">{meta.contentType}</p></div>
                <div className="p-3 bg-dark-600/50 rounded-lg"><p className="text-[10px] text-gray-500 uppercase tracking-wider">File Size</p><p className="text-sm text-gray-200 font-medium mt-0.5">{meta.fileSize}</p></div>
                <div className="p-3 bg-dark-600/50 rounded-lg"><p className="text-[10px] text-gray-500 uppercase tracking-wider">Resolution</p><p className="text-sm text-gray-200 font-medium mt-0.5">{meta.resolution}</p></div>
                <div className="p-3 bg-dark-600/50 rounded-lg"><p className="text-[10px] text-gray-500 uppercase tracking-wider">Duration</p><p className="text-sm text-gray-200 font-medium mt-0.5">{meta.durationStr}</p></div>
                <div className="p-3 bg-dark-600/50 rounded-lg"><p className="text-[10px] text-gray-500 uppercase tracking-wider">Created Date & Time</p><p className="text-sm text-gray-200 font-medium mt-0.5">{new Date().toLocaleDateString()} {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p></div>
                <div className="p-3 bg-dark-600/50 rounded-lg"><p className="text-[10px] text-gray-500 uppercase tracking-wider">Status</p><p className="text-sm text-emerald-400 font-medium mt-0.5">ACTIVE</p></div>
              </div>
            </div>
          </Card>
        </div>

        {/* RIGHT: Targeting + Upload (2 cols) */}
        <div className="xl:col-span-2 flex flex-col gap-4">

          {/* Audience Targeting */}
          <div className="bg-dark-700 border border-dark-500/60 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-dark-500/50">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-brand-400" />
                <span className="text-sm font-semibold text-white">Audience Targeting</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={targetingEnabled} onChange={(e) => setTargetingEnabled(e.target.checked)} className="sr-only peer" />
                <div className="w-9 h-5 bg-dark-400 peer-checked:bg-brand-500 rounded-full peer after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4"></div>
              </label>
            </div>
            {targetingEnabled && (
              <div className="p-5 flex flex-col gap-5">
                {/* Gender */}
                <div>
                  <div className="flex items-center gap-2 mb-2"><Users className="w-3.5 h-3.5 text-gray-400" /><span className="text-xs font-medium text-gray-300">Target Gender</span></div>
                  <ChipSelect options={GENDERS} selected={genders} onToggle={(v) => toggleArr(v, setGenders)} />
                </div>
                {/* Age Range */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-300">Target Age</span>
                    <span className="text-xs font-semibold text-brand-400">{minAge} Years – {maxAge} Years</span>
                  </div>
                  <div className="relative h-8 flex items-center">
                    {/* Track background */}
                    <div className="absolute h-2 w-full bg-dark-500 rounded-full" />
                    {/* Active range */}
                    <div className="absolute h-2 bg-brand-500/40 rounded-full" style={{ left: `${minAge}%`, width: `${maxAge - minAge}%` }} />
                    {/* Min slider */}
                    <input type="range" min={0} max={95} value={minAge} onChange={(e) => { const v = parseInt(e.target.value); if (v < maxAge - 1) setMinAge(v) }}
                      className="absolute w-full h-2 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-500 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-dark-700 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10" />
                    {/* Max slider */}
                    <input type="range" min={5} max={100} value={maxAge} onChange={(e) => { const v = parseInt(e.target.value); if (v > minAge + 1) setMaxAge(v) }}
                      className="absolute w-full h-2 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-500 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-dark-700 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10" />
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-600 mt-1"><span>1 Year</span><span>95 Years</span></div>
                </div>
                {/* Emotions */}
                <div>
                  <div className="flex items-center gap-2 mb-2"><Heart className="w-3.5 h-3.5 text-gray-400" /><span className="text-xs font-medium text-gray-300">Target Emotions</span></div>
                  <ChipSelect options={EMOTIONS} selected={emotions} onToggle={(v) => toggleArr(v, setEmotions)} />
                </div>
                {/* AI Toggle */}
                <div className="flex items-center justify-between p-3 bg-dark-600/50 rounded-xl border border-dark-400/40">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-400" />
                    <span className="text-xs text-gray-200">AI Content Matching</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={aiEnabled} onChange={(e) => setAiEnabled(e.target.checked)} className="sr-only peer" />
                    <div className="w-9 h-5 bg-dark-400 peer-checked:bg-brand-500 rounded-full peer after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4"></div>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Upload Button */}
          <div className="flex flex-col gap-2">
            {uploading && (
              <div className="w-full h-2 bg-dark-500 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full transition-all duration-100" style={{ width: `${progress}%` }} />
              </div>
            )}
            <Button onClick={handleUpload} loading={uploading} disabled={!meta} leftIcon={<Upload className="w-4 h-4" />} size="lg" className="w-full">
              Upload Content
            </Button>
            <Button variant="secondary" onClick={() => navigate('/content')} className="w-full">Cancel</Button>
          </div>
        </div>
      </div>
      
      <FullscreenModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        content={meta} 
      />
    </PageWrapper>
  )
}
