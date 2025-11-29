"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    const faqs = [
        {
            question: "¿Cuál es el tiempo de entrega típico?",
            answer:
                "Reels y Shorts simples: 24–48 hs. Ediciones con efectos virales, zooms y transiciones: 2–4 días. Videos más complejos, vlogs o storytelling: 4–7 días. También ofrezco entrega express de 12–24 hs.",
        },
        {
            question: "¿Cuántas revisiones incluye cada paquete?",
            answer:
                "Básico: 1 revisión. Intermedio: 2 revisiones. Full Viral: 3 revisiones. También ofrezco revisiones adicionales si las necesitás.",
        },
        {
            question: "¿Cómo te envío los clips o el material?",
            answer:
                "Podés enviarlos por Google Drive, WeTransfer, Dropbox o un enlace directo. Acepto archivos sueltos, carpetas completas o proyectos prearmados. Yo me encargo del resto.",
        },
        {
            question: "¿Qué formatos de video aceptás?",
            answer:
                "MP4, MOV, MKV, AVI y más. Trabajo sin problemas con videos 4K, Full HD y formatos verticales 9:16 ideales para TikTok, Reels y YouTube Shorts.",
        },
        {
            question: "¿Podés editar videos largos como podcasts o vlogs?",
            answer:
                "Sí. También edito vlogs, contenido largo, entrevistas, podcasts y videos para YouTube. Puedo entregar versiones cortas (reels) extraídas del video largo.",
        },
        {
            question: "¿Hacés subtítulos dinámicos estilo TikTok?",
            answer:
                "Sí. Subtítulos dinámicos, emojis, resaltes, palabras clave, efectos tipo CapCut, resaltados de audio y estilos virales modernos. Todo personalizado a tu marca o canal.",
        },
        {
            question: "¿Incluye edición de sonido?",
            answer:
                "Sí. Limpieza de audio, sound design básico, efectos, transiciones sonoras y mezcla para que el clip se sienta más profesional.",
        },
        {
            question: "¿Podés crear miniaturas estilo MrBeast o thumbnails llamativos?",
            answer:
                "Sí. Diseño thumbnails para YouTube, Reels y TikTok con estilos virales modernos, colores fuertes, recortes precisos y tipografía profesional.",
        },
        {
            question: "¿Ofrecés trabajo mensual o por volumen?",
            answer:
                "Sí. Tengo planes mensuales para creadores que suben contenido diario o semanal. Incluyen precios reducidos, prioridad y soporte directo.",
        },
        {
            question: "¿Cómo es tu proceso de trabajo?",
            answer:
                "1) Me enviás tu material. 2) Te muestro un primer borrador. 3) Hacemos revisiones. 4) Entrega final optimizada para la plataforma que elijas. Todo el flujo es rápido y ordenado.",
        },
        {
            question: "¿Tenés política de reembolso?",
            answer:
                "Podés solicitar reembolso dentro de los primeros 2 días si el trabajo no comenzó. Una vez entregado el primer borrador, no se devuelve el monto ya que el proceso de edición está en marcha.",
        },
    ]

    return (
        <section id="faq" className="py-16 sm:py-24 bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* HEADER */}
                <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 text-accent font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
            DUDAS FRECUENTES
          </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4 sm:mb-6">
                        Preguntas
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              Frecuentes
            </span>
                    </h2>
                </div>

                {/* FAQ LIST */}
                <div className="space-y-3 sm:space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-4 sm:p-6 bg-card/50 hover:bg-card/80 border border-border rounded-xl transition-all duration-300 hover:border-accent/50 group"
                            >
                <span className="text-base sm:text-lg font-semibold text-foreground text-left">
                  {faq.question}
                </span>

                                <ChevronDown
                                    className={`w-5 sm:w-6 h-5 sm:h-6 text-accent transition-transform duration-300 ${
                                        openIndex === index ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {openIndex === index && (
                                <div className="px-4 sm:px-6 py-3 sm:py-4 bg-card/30 border-x border-b border-border/50 rounded-b-xl animate-in slide-in-from-top-2 duration-300">
                                    <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-gradient-to-r from-accent/10 to-secondary/10 rounded-2xl border border-accent/20 animate-fade-in-up">
                    <p className="text-center text-sm sm:text-base text-foreground">
                        ¿Tenés otra pregunta sobre precios, tiempos o tu proyecto en particular?{" "}
                        <a
                            href="#contact"
                            className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300"
                        >
                            Hablame directamente desde el formulario
                        </a>{" "}
                        y te respondo en menos de 24 horas.
                    </p>
                </div>

            </div>
        </section>
    )
}
