import { Download, Eye } from 'lucide-react'

/** "View" (opens the PDF in a new tab) and "Download" buttons for a file in /public/downloads. */
export default function PdfActions({ file, name, variant = 'gold', viewOnly = false, className = '' }: { file: string; name: string; variant?: 'primary' | 'ghost' | 'gold'; viewOnly?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a href={file} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant}`}><Eye size={16} aria-hidden /> View {name}</a>
      {!viewOnly && <a href={file} download className="btn btn-ghost"><Download size={16} aria-hidden /> Download</a>}
    </div>
  )
}
