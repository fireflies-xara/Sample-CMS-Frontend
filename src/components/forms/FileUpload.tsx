import React, { useRef, useState } from 'react'
import { UploadCloud, X, FileImage, FileVideo, FileCode } from 'lucide-react'
import { clsx } from 'clsx'

interface FileUploadProps {
  accept?: string
  onFile?: (file: File) => void
  label?: string
}

export const FileUpload: React.FC<FileUploadProps> = ({
  accept = 'image/*,video/*',
  onFile,
  label = 'Upload file',
}) => {
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (f: File) => {
    setFile(f)
    onFile?.(f)
  }

  const iconForType = (type: string) => {
    if (type.startsWith('image/')) return <FileImage className="w-6 h-6 text-blue-400" />
    if (type.startsWith('video/')) return <FileVideo className="w-6 h-6 text-purple-400" />
    return <FileCode className="w-6 h-6 text-green-400" />
  }

  return (
    <div className="flex flex-col gap-2">
      {label && <p className="text-sm font-medium text-gray-300">{label}</p>}
      <div
        className={clsx(
          'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors',
          dragging ? 'border-brand-400 bg-brand-500/10' : 'border-dark-400 hover:border-brand-500/50 bg-dark-600/50'
        )}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
        />
        {file ? (
          <div className="flex flex-col items-center gap-2">
            {iconForType(file.type)}
            <p className="text-sm text-gray-200 font-medium">{file.name}</p>
            <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            <button
              onClick={(e) => { e.stopPropagation(); setFile(null) }}
              className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 mt-1"
            >
              <X className="w-3 h-3" /> Remove
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <UploadCloud className="w-8 h-8" />
            <p className="text-sm">Drag & drop or <span className="text-brand-400 font-medium">browse</span></p>
            <p className="text-xs text-gray-500">Supports IMAGE, VIDEO, HTML</p>
          </div>
        )}
      </div>
    </div>
  )
}
