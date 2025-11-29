"use client"

import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { useState, useEffect } from "react"

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [fade, setFade] = useState(true)

    const testimonials = [
        {
            name: "Legahzy",
            role: "Creador de contenido",
            company: "Gaming & Reels",
            image: "/legahzy-avatar.png",
            socials: {
                ig: "https://instagram.com/legahzy",
                tk: "https://tiktok.com/@legahzy",
                yt: "https://youtube.com/@legahzy",
                fb: null,
            },
            text: "Las ediciones de Daniel me levantaron los Shorts y TikToks. El ritmo, los efectos y los cortes funcionan perfecto para gaming. Muy profesional.",
            rating: 5,
        },
        {
            name: "Rugido Libertario News",
            role: "Creador de noticias",
            company: "Análisis político argentino",
            image: "/rugido-avatar.png",
            socials: {
                ig: null,
                tk: null,
                yt: "https://www.youtube.com/@Rugido_Libertario_News",
                fb: "facebook.com/profile.php?id=61584131032859",
            },
            text: "Si hacés contenido político, necesitás edición con impacto. Daniel clava el timing y las frases clave. Mis reels ahora retienen muchísimo más.",
            rating: 5,
        },
        {
            name: "Garra Salvaje News",
            role: "Creador de contenido político",
            company: "Actualidad & controversia",
            image: "/garra-avatar.png",
            socials: {
                ig: null,
                tk: null,
                yt: "https://www.youtube.com/@Garra_Salvaje_News",
                fb: null,
            },
            text: "Edición agresiva, dinámica y perfecta para contenido incendiario. Gracias a Daniel varios videos se hicieron virales. Entiende muy bien el estilo polémico.",
            rating: 5,
        },
        {
            name: "Mente Indomable",
            role: "Narrador",
            company: "Historias de superación",
            image: "/mente-avatar.png",
            socials: {
                ig: null,
                tk: null,
                yt: "https://youtube.com/@mente_indomable-s8d?si=OJz9Q85cT3A9I-X8",
                fb: "facebook.com/profile.php?id=61583977050701",
            },
            text: "Daniel logró exactamente lo que buscaba: emoción, música, ritmo y estética. Mis videos ahora conectan mucho más y la retención subió muchísimo.",
            rating: 5,
        },
        {
            name: "Debate al Hueso",
            role: "Contenido polémico",
            company: "Debates y actualidad",
            image: "/debate-avatar.jpg",
            socials: {
                ig: "instagram.com/debate_al_hueso",
                tk: null,
                yt: "https://www.youtube.com/@Debate_al_Hueso",
                fb: "facebook.com/profile.php?id=61584052616795",
            },
            text: "Edición al estilo TV: cortes rápidos, foco en las frases fuertes y tensión constante. Perfecto para contenidos intensos y debates picantes.",
            rating: 5,
        },
    ]

    /* AUTO-PLAY */
    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false)
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % testimonials.length)
                setFade(true)
            }, 300)
        }, 6000)

        return () => clearInterval(interval)
    }, [])

    const nextTestimonial = () => {
        setFade(false)
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length)
            setFade(true)
        }, 300)
    }

    const prevTestimonial = () => {
        setFade(false)
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
            setFade(true)
        }, 300)
    }

    /* ICONOS CONDICIONALES */
    const renderSocialIcons = (socials: any) => {
        const icons = []

        if (socials.ig) {
            icons.push(
                <a
                    key="ig"
                    href={socials.ig}
                    target="_blank"
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md hover:scale-110 transition"
                >
                    <img src="/instagram-icon.svg" className="w-6 h-6" />
                </a>
            )
        }

        if (socials.tk) {
            icons.push(
                <a
                    key="tk"
                    href={socials.tk}
                    target="_blank"
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md hover:scale-110 transition"
                >
                    <img src="/tiktok-icon.svg" className="w-6 h-6" />
                </a>
            )
        }

        if (socials.yt) {
            icons.push(
                <a
                    key="yt"
                    href={socials.yt}
                    target="_blank"
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md hover:scale-110 transition"
                >
                    <img src="/youtube-icon.svg" className="w-6 h-6" />
                </a>
            )
        }

        if (socials.fb) {
            icons.push(
                <a
                    key="fb"
                    href={socials.fb}
                    target="_blank"
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md hover:scale-110 transition"
                >
                    <img src="/facebook.svg" className="w-6 h-6" />
                </a>
            )
        }

        return icons
    }

    return (
        <section id="testimonials" className="py-24 bg-gradient-to-b from-card/30 to-background">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* HEADER */}
                <div className="text-center mb-16 animate-fade-in-up">
                    <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
                        TESTIMONIOS
                    </span>

                    <h2 className="text-5xl sm:text-6xl font-black text-foreground mb-6">
                        Lo que dicen los
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
                            Creadores
                        </span>
                    </h2>
                </div>

                {/* CARD */}
                <div className="relative select-none">
                    <div className={`transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}>
                        <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-8 sm:p-12 hover:shadow-2xl transition-all duration-300">

                            {/* STARS */}
                            <div className="flex gap-1 mb-6">
                                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                                ))}
                            </div>

                            {/* TEXT */}
                            <p className="text-xl sm:text-2xl font-semibold text-foreground mb-8 leading-relaxed italic">
                                "{testimonials[currentIndex].text}"
                            </p>

                            {/* USER + SOCIALS */}
                            <div className="flex items-center justify-between">

                                {/* USER INFO */}
                                <div className="flex items-center gap-4">
                                    <img
                                        src={testimonials[currentIndex].image}
                                        alt={testimonials[currentIndex].name}
                                        className="w-16 h-16 rounded-full border-2 border-accent/30 object-cover"
                                    />
                                    <div>
                                        <h4 className="font-bold text-lg text-foreground">
                                            {testimonials[currentIndex].name}
                                        </h4>
                                        <p className="text-sm text-muted-foreground">
                                            {testimonials[currentIndex].role}
                                        </p>
                                        <p className="text-xs text-accent font-semibold">
                                            {testimonials[currentIndex].company}
                                        </p>
                                    </div>
                                </div>

                                {/* SOCIAL ICONS */}
                                <div className="flex gap-3">
                                    {renderSocialIcons(testimonials[currentIndex].socials)}
                                </div>

                            </div>

                        </div>
                    </div>

                    {/* DOTS + ARROWS */}
                    <div className="flex justify-between items-center mt-8">

                        {/* DOTS */}
                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setFade(false)
                                        setTimeout(() => {
                                            setCurrentIndex(index)
                                            setFade(true)
                                        }, 300)
                                    }}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        index === currentIndex ? "bg-accent w-8" : "bg-border w-2 hover:bg-border/80"
                                    }`}
                                />
                            ))}
                        </div>

                        {/* ARROWS */}
                        <div className="flex gap-4">
                            <button
                                onClick={prevTestimonial}
                                className="p-3 bg-card/50 hover:bg-card border border-border rounded-lg transition-all duration-300 hover:border-accent/50 hover:scale-110"
                            >
                                <ChevronLeft className="w-5 h-5 text-accent" />
                            </button>

                            <button
                                onClick={nextTestimonial}
                                className="p-3 bg-gradient-to-r from-accent/20 to-secondary/20 hover:from-accent/30 hover:to-secondary/30 border border-accent/30 rounded-lg transition-all duration-300 hover:scale-110"
                            >
                                <ChevronRight className="w-5 h-5 text-accent" />
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}
