"use client"

import { useEffect } from "react"
import { X } from "lucide-react"

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoUrl: string
  title: string
}

export default function VideoModal({ isOpen, onClose, videoUrl, title }: VideoModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
      return () => {
        document.removeEventListener("keydown", handleEscape)
        document.body.style.overflow = "unset"
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300" />

      {/* Modal Content */}
      <div
        className="relative w-full h-full md:w-11/12 md:h-auto md:max-w-4xl md:aspect-video animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 md:top-4 md:right-4 p-2 rounded-full bg-background/50 hover:bg-background text-foreground transition-colors duration-200 z-10"
          aria-label="Cerrar video"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Video Container */}
        <div className="relative w-full h-full rounded-lg overflow-hidden bg-black">
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-full h-full object-cover"
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>

        {/* Video Title */}
        <div className="mt-4 md:hidden">
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
        </div>
      </div>
    </div>
  )
}
