"use client"

import { Button } from "@/components/ui/button"
import { Check, Zap } from "lucide-react"

export default function Pricing() {
    const packages = [
        {
            name: "Básico",
            description: "Ideal para creadores que recién empiezan",
            price: "$8",
            period: "por video",
            features: [
                "Edición de video vertical 9:16 (hasta 20–30s)",
                "Cortes limpios + ritmo básico",
                "Subtítulos simples",
                "Corrección de color ligera",
                "1 revisión incluida",
                "Entrega en 48–72 hs",
                "Formato MP4 Full HD",
            ],
            popular: false,
            gradient: "from-white/5 to-white/0",
            borderGlow: "shadow-[0_0_25px_rgba(255,255,255,0.15)]",
            borderColor: "border-white/10",
        },
        {
            name: "Intermedio",
            description: "El más elegido — calidad + buen precio",
            price: "$15",
            period: "por video",
            features: [
                "Edición profesional estilo viral",
                "Efectos tipo CapCut (zooms, shakes, motion)",
                "Subtítulos dinámicos + emojis",
                "Sound design básico",
                "Corrección de color mejorada",
                "2 revisiones incluidas",
                "Entrega en 24–48 hs",
                "Optimizado para Reels, TikTok y Shorts",
            ],
            popular: true,
            gradient: "from-accent/20 to-secondary/20",
            borderGlow: "shadow-[0_0_35px_rgba(255,121,198,0.3)]",
            borderColor: "border-accent/40",
        },
        {
            name: "Full Viral",
            description: "Para marcas o creadores que buscan impacto",
            price: "$25",
            period: "por video",
            features: [
                "Edición completa estilo viral + storytelling",
                "Transiciones avanzadas estilo creador top",
                "Subtítulos dinámicos premium",
                "Sound design + efectos de audio",
                "Corrección de color mejorada",
                "3 revisiones",
                "Entrega prioritaria en 24 hs",
                "Miniaturas incluidas si se requiere",
            ],
            popular: false,
            gradient: "from-white/5 to-white/0",
            borderGlow: "shadow-[0_0_30px_rgba(255,255,255,0.2)]",
            borderColor: "border-white/10",
        },
    ]

    return (
        <section id="pricing" className="py-20 bg-gradient-to-b from-background to-card/20">
            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER */}
                <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-sm mb-4">
            PRECIOS TRANSPARENTES
          </span>

                    <h2 className="text-5xl font-black text-white mb-4">
                        Paquetes de{" "}
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              Edición
            </span>
                    </h2>

                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Calidad profesional adaptada a tu presupuesto.
                    </p>
                </div>

                {/* PRICING CARDS */}
                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <div
                            key={index}
                            className={`relative p-8 rounded-2xl border ${pkg.borderColor}
              bg-gradient-to-br ${pkg.gradient} backdrop-blur-sm
              transition-all duration-300 animate-fade-in-up group
              hover:${pkg.borderColor} hover:shadow-xl hover:${pkg.borderGlow}
              hover:border-accent/60`}
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >

                            {/* Popular Badge */}
                            {pkg.popular && (
                                <span className="absolute top-0 right-0 bg-gradient-to-r from-accent to-secondary text-accent-foreground px-4 py-1 rounded-bl-xl text-sm font-bold">
                  MÁS ELEGIDO
                </span>
                            )}

                            <h3 className="text-2xl font-black text-white mb-2">{pkg.name}</h3>
                            <p className="text-muted-foreground mb-6">{pkg.description}</p>

                            <div className="mb-8">
                                <div className="text-4xl font-black text-white">
                                    {pkg.price}
                                    <span className="text-lg text-muted-foreground font-normal"> {pkg.period}</span>
                                </div>
                            </div>

                            {/* BUTTON */}
                            <Button
                                className={`w-full py-6 text-lg font-bold mb-8 transition-all duration-300 ${
                                    pkg.popular
                                        ? "bg-gradient-to-r from-accent to-secondary text-accent-foreground hover:opacity-90"
                                        : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                                }`}
                                asChild
                            >
                                <a href="#contact">Contratar Ahora</a>
                            </Button>

                            {/* FEATURES */}
                            <div className="space-y-4">
                                {pkg.features.map((feature, i) => (
                                    <p key={i} className="flex items-start gap-3 text-sm text-white/90">
                                        <Check className="w-5 h-5 text-accent flex-shrink-0" />
                                        {feature}
                                    </p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* BENEFITS */}
                <div className="mt-20 grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Zap, title: "Entrega Rápida", desc: "Desde 24 hs según el paquete" },
                        { icon: Check, title: "Edición Profesional", desc: "Optimizado para viralizar" },
                        { icon: Zap, title: "Atención Personalizada", desc: "Te acompaño en todo el proceso" },
                    ].map((item, idx) => {
                        const Icon = item.icon
                        return (
                            <div
                                key={idx}
                                className="p-6 bg-card/40 border border-white/10 rounded-xl backdrop-blur-sm hover:border-accent/40 transition-all duration-300"
                            >
                                <Icon className="w-8 h-8 text-accent mx-auto mb-4" />
                                <h4 className="font-bold text-white text-lg mb-2">{item.title}</h4>
                                <p className="text-muted-foreground text-sm">{item.desc}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
