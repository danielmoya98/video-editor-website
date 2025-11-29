"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"
import VideoModal from "./video-modal"

const portfolioItems = [
  {
    id: 1,
    title: "Nike Campaign - 2024",
    category: "Commercial",
    image: "/nike-campaign-video-vertical-format.jpg",
    videoUrl: "https://example.com/videos/nike-campaign.mp4",
    duration: "0:45",
  },
  {
    id: 2,
    title: "Tech Startup Launch",
    category: "Promotional",
    image: "/tech-startup-launch-vertical-video.jpg",
    videoUrl: "https://example.com/videos/tech-launch.mp4",
    duration: "1:20",
  },
  {
    id: 3,
    title: "Fashion Brand Reel",
    category: "Social Media",
    image: "/fashion-brand-instagram-reel.jpg",
    videoUrl: "https://example.com/videos/fashion-reel.mp4",
    duration: "0:30",
  },
  {
    id: 4,
    title: "Music Artist Promotion",
    category: "Music Video",
    image: "/music-artist-promotion-video.jpg",
    videoUrl: "https://example.com/videos/music-promo.mp4",
    duration: "1:15",
  },
  {
    id: 5,
    title: "Product Launch - TikTok",
    category: "Social Media",
    image: "/product-launch-tiktok-vertical-video.jpg",
    videoUrl: "https://example.com/videos/product-tiktok.mp4",
    duration: "0:28",
  },
  {
    id: 6,
    title: "Documentary Short",
    category: "Documentary",
    image: "/documentary-short-form-video.jpg",
    videoUrl: "https://example.com/videos/documentary.mp4",
    duration: "2:45",
  },
]

export default function Portfolio() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const [selectedVideo, setSelectedVideo] = useState<(typeof portfolioItems)[0] | null>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemsRef.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1 && !visibleItems.includes(index)) {
              setVisibleItems((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item)
    })

    return () => observer.disconnect()
  }, [visibleItems])

  return (
    <>
      <section id="portfolio" className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-20 animate-fade-in-up">
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
              PORTAFOLIO
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 sm:mb-6">
              Mis Trabajos
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent mt-2">
                Recientes
              </span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Proyectos que demuestran creatividad, técnica y dedicación al detalle en cada segundo de video
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {portfolioItems.map((item, index) => {
              const isVisible = visibleItems.includes(index)

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemsRef.current[index] = el
                  }}
                  className={`opacity-0 ${isVisible ? "animate-scale-in" : ""}`}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div
                    onClick={() => setSelectedVideo(item)}
                    className="relative group overflow-hidden rounded-xl aspect-[9/16] cursor-pointer h-full"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-out"
                      style={{
                        backgroundImage: `url(${item.image})`,
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/80 group-hover:from-black/10 group-hover:to-black/90 transition-all duration-500" />

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 sm:w-20 h-16 sm:h-20 bg-accent/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-2xl backdrop-blur-sm">
                        <Play className="w-8 sm:w-10 h-8 sm:h-10 text-background fill-background ml-1" />
                      </div>
                    </div>

                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4 px-2 sm:px-3 py-0.5 sm:py-1 bg-black/60 backdrop-blur rounded-full text-xs sm:text-sm font-semibold text-foreground">
                      {item.duration}
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="space-y-1 sm:space-y-2">
                        <p className="text-xs font-bold text-accent uppercase tracking-widest">{item.category}</p>
                        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-foreground leading-tight">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-12 sm:mt-20 text-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <p className="text-muted-foreground text-base sm:text-lg mb-4 sm:mb-6">
              ¿Ves potencial en tu proyecto? Iniciemos una conversación
            </p>
            <a
              href="#contact"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-accent text-accent-foreground font-bold rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
            >
              Contactame Ahora
            </a>
          </div>
        </div>
      </section>

      {selectedVideo && (
        <VideoModal
          isOpen={selectedVideo !== null}
          onClose={() => setSelectedVideo(null)}
          videoUrl={selectedVideo.videoUrl}
          title={selectedVideo.title}
        />
      )}
    </>
  )
}
