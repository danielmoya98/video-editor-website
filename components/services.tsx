"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {Film, Palette, Music, Sparkles, Youtube} from "lucide-react"

const services = [
    {
        icon: Film,
        title: "Edición de Reels y TikToks",
        description:
            "Edición rápida, creativa y optimizada para retener atención desde el primer segundo. Perfecto para creadores, emprendedores y marcas.",
        features: [
            "Transiciones modernas estilo CapCut",
            "Ritmo dinámico y cortes precisos",
            "Sincronización perfecta con música viral",
        ],
    },
    {
        icon: Youtube,
        title: "Shorts para YouTube",
        description:
            "Contenido vertical con estructura narrativa, buen timing y ritmo envolvente. Ideal si querés maximizar visualizaciones y watch time.",
        features: [
            "Narrativa rápida",
            "Subtítulos dinámicos y legibles",
            "Optimización para retención",
        ],
    },
    {
        icon: Palette,
        title: "Color y Estilo Visual",
        description:
            "Ajustes de color y estética para lograr un look coherente, limpio y profesional sin complicar tu producción.",
        features: [
            "Corrección de color básica",
            "Looks estéticos personalizados",
            "Consistencia visual en todo el video",
        ],
    },
    {
        icon: Sparkles,
        title: "Efectos y Edición Creativa",
        description:
            "Efectos modernos, texto animado, zooms dinámicos y mejoras visuales inspiradas en videos virales.",
        features: [
            "Efectos estilo CapCut",
            "Sound design atractivo",
            "Motion ligero y transiciones suaves",
        ],
    },
]

export default function Services() {
    const [visibleItems, setVisibleItems] = useState<number[]>([])
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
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
            { threshold: 0.1 }
        )

        itemsRef.current.forEach((item) => {
            if (item) observer.observe(item)
        })

        return () => observer.disconnect()
    }, [visibleItems])

    return (
        <section id="services" className="py-16 sm:py-24 bg-gradient-to-b from-background to-card/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-12 sm:mb-20 animate-fade-in-up">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 text-accent font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
            SERVICIOS
          </span>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 sm:mb-6">
                        ¿Cómo Puedo
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
              Ayudarte?
            </span>
                    </h2>

                    <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Servicios diseñados para crear contenido moderno, atractivo y pensado para la era del video vertical.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon
                        const isVisible = visibleItems.includes(index)

                        return (
                            <div
                                key={index}
                                ref={(el) => { itemsRef.current[index] = el }}
                                className={`opacity-0 ${isVisible ? "animate-scale-in" : ""}`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <Card className="bg-gradient-to-br from-card to-card/50 border border-border hover:border-accent/50 transition-all duration-300 h-full group cursor-pointer hover:shadow-2xl hover:shadow-accent/20 overflow-hidden relative">

                                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <CardHeader className="relative z-10">
                                        <div className="w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-accent/30 to-secondary/20 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-all duration-300">
                                            <Icon className="w-6 sm:w-7 h-6 sm:h-7 text-accent" />
                                        </div>

                                        <CardTitle className="text-lg sm:text-xl lg:text-2xl group-hover:text-accent transition-colors duration-300">
                                            {service.title}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent className="relative z-10 space-y-3 sm:space-y-4">
                                        <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                                            {service.description}
                                        </p>

                                        <div
                                            className={`space-y-2 overflow-hidden transition-all duration-500 ${
                                                hoveredIndex === index ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
                                            }`}
                                        >
                                            {service.features.map((feature, idx) => (
                                                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-white">
                                                    <div className="w-2 h-2 rounded-full bg-white flex-shrink-0" />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>

                                </Card>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}
