import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { RESUME_URL } from '../data/portfolio'

export default function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])
  // Many mobile browsers cannot show a PDF inside a page.
  const canEmbed = navigator.pdfViewerEnabled
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="Resume preview"
      className="m-auto w-[min(92vw,56rem)] border border-line bg-card p-0 text-ink backdrop:bg-black/70">
      <div className="flex items-center justify-between gap-2 border-b border-line p-2">
        <a className="btn" href={RESUME_URL} target="_blank" rel="noreferrer"><ExternalLink className="size-4" /> Open</a>
        <button className="btn ml-auto" onClick={onClose} aria-label="Close preview"><X className="size-4" /></button>
      </div>
      {open && (canEmbed
        ? <iframe src={RESUME_URL} title="Resume PDF" className="h-[75dvh] w-full" />
        : <p className="p-6 text-sm">This browser can't show PDFs inside the page. Use Open above.</p>)}
    </dialog>
  )
}