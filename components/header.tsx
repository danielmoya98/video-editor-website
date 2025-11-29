"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)
    const [closing, setClosing] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const navItems = [
        { label: "Inicio", href: "#home" },
        { label: "Servicios", href: "#services" },
        { label: "Portafolio", href: "#portfolio" },
        { label: "Sobre Mí", href: "#about" },
        { label: "Contacto", href: "#contact" },
    ]

    // Detectar scroll
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 10)
        }

        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    const closeMenu = () => {
        setClosing(true)
        setTimeout(() => {
            setIsOpen(false)
            setClosing(false)
        }, 250)
    }

    return (
        <>
            <div className="relative w-full h-screen overflow-hidden" id="home">
                {/* Background Video */}
                <video
                    autoPlay
                    muted
                    loop
                    className="absolute inset-0 w-full h-full object-cover"
                    poster="/daniel_ai.png"
                >
                    <source src="/hero-video-bg.mp4" type="video/mp4" />
                </video>

                {/* Cinematic gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />

                {/* HEADER */}
                <header
                    className={`
            fixed top-0 left-0 right-0 z-50
            transition-all duration-300
            ${scrolled ? "bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-lg" : "bg-transparent"}
          `}
                >
                    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16 sm:h-20">
                            {/* Logo */}
                            <a
                                href="#home"
                                className="text-xl sm:text-2xl font-black text-white tracking-wider"
                            >
                                DANIEL
                            </a>

                            {/* Desktop Nav */}
                            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                                {navItems.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="text-xs sm:text-sm font-medium text-white hover:text-accent transition"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </nav>

                            {/* Desktop Button */}
                            <div className="hidden md:block">
                                <a href="#contact">
                                    <Button className="bg-white text-black hover:bg-white/90 font-semibold px-6 py-2 rounded-lg shadow-lg">
                                        Contrátame
                                    </Button>
                                </a>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                className="md:hidden p-2 hover:bg-white/10 rounded-lg transition"
                                onClick={() => setIsOpen(true)}
                            >
                                <Menu className="w-6 h-6 text-white" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* ⭐ MOBILE MENU WITH SMOOTH ANIMATION ⭐ */}
                {isOpen && (
                    <>
                        {/* BACKDROP */}
                        <div
                            className={`
                fixed inset-0 bg-black/50 backdrop-blur-sm z-40
                ${closing ? "animate-fade-out" : "animate-fade-in"}
              `}
                            onClick={closeMenu}
                        />

                        {/* PANEL */}
                        <div
                            className={`
                fixed top-0 left-0 right-0 z-50
                bg-black/90 backdrop-blur-xl
                border-b border-white/10 px-6 py-6 rounded-b-2xl shadow-xl
                ${closing ? "animate-slide-up" : "animate-slide-down"}
              `}
                        >
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-lg font-black text-white tracking-wider">DANIEL</span>
                                <button
                                    className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-xl hover:bg-white/10 transition"
                                    onClick={closeMenu}
                                >
                                    <X className="w-6 h-6 text-white" />
                                </button>
                            </div>

                            <div className="flex flex-col gap-4">
                                {navItems.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        onClick={closeMenu}
                                        className="text-white text-sm font-semibold py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition"
                                    >
                                        {item.label}
                                    </a>
                                ))}

                                <a href="#contact" onClick={closeMenu}>
                                    <Button className="w-full bg-white text-black font-semibold px-4 py-3 rounded-lg shadow-md">
                                        Contrátame
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </>
                )}

                {/* HERO CONTENT */}
                <div className="relative h-full flex items-center justify-center z-10 px-4">
                    <div className="text-center max-w-4xl">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight drop-shadow-lg mb-6">
                            Elevá tu contenido con <span className="text-accent">edición profesional</span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md mb-8">
                            Transformo tus ideas en videos virales optimizados para Reels,
                            TikTok, YouTube Shorts y campañas publicitarias que generan resultados reales.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="#portfolio" className="w-full sm:w-auto">
                                <Button className="bg-white text-black hover:bg-white/90 px-8 py-3 text-lg font-semibold rounded-lg shadow-lg w-full">
                                    Ver trabajos
                                </Button>
                            </a>

                            <a href="#contact" className="w-full sm:w-auto">
                                <Button
                                    variant="outline"
                                    className="px-8 py-3 text-lg font-semibold rounded-lg text-white border-white bg-black/20 backdrop-blur-sm w-full"
                                >
                                    Quiero contratarte
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                    <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </>
    )
}
