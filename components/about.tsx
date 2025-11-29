"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.3 }
        )

        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section id="about" className="py-20 bg-card/50" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT CONTENT */}
                    <div className={`${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
                        <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-6">
                            Soy <span className="text-accent">Daniel</span>, Tu Editor Creativo
                        </h2>

                        <p className="text-lg text-muted-foreground mb-4">
                            Edito videos desde que soy niño. Lo que empezó como un hobby se
                            convirtió en una habilidad que he perfeccionado durante años.
                            Hoy doy el siguiente paso: ayudar a creadores, marcas y emprendedores
                            a transformar sus ideas en contenido que realmente funciona.
                        </p>

                        <p className="text-lg text-muted-foreground mb-8">
                            Me especializo en contenido vertical (Reels, TikTok, Shorts),
                            vlogs, videos largos y material publicitario. Mi estilo combina
                            edición moderna, sonido bien trabajado, transiciones virales
                            y una narrativa rápida optimizada para retener la atención desde
                            el primer segundo.
                        </p>

                        {/* SKILLS */}
                        <div className="space-y-4 mb-8">
                            {[
                                "Edición para Reels, TikTok y YouTube Shorts",
                                "Edición de vlogs y contenido largo",
                                "Sound design y efectos de sonido profesionales",
                                "Transiciones y efectos estilo CapCut virales",
                                "Miniaturización y ritmo estilo MrBeast",
                                "Videos publicitarios y contenido UGC",
                                "Trabajo con Premiere Pro, After Effects y CapCut Desktop",
                            ].map((skill, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                        <span className="text-accent-foreground text-sm font-bold">✓</span>
                                    </div>
                                    <p className="text-foreground">{skill}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div
                        className={`relative h-96 rounded-2xl overflow-hidden ${
                            isVisible ? "animate-slide-in-right" : "opacity-0"
                        }`}
                        style={{
                            backgroundImage: "url('/daniel_ai.png')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    </div>

                </div>
            </div>
        </section>
    )
}
