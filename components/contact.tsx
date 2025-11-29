"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Send, Check, XCircle } from "lucide-react"

import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select"

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null)
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
    })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(false)
        setSubmitted(false)

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            if (!res.ok) throw new Error("Error al enviar")

            setSubmitted(true)
            setFormData({ name: "", email: "", phone: "", service: "", message: "" })
        } catch {
            setError(true)
        } finally {
            setLoading(false)
            setTimeout(() => {
                setSubmitted(false)
                setError(false)
            }, 4000)
        }
    }

    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-background to-card/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* HEADER */}
                <div className="text-center mb-20 animate-fade-in-up">

                    <span className="
                        inline-block px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm
                        border border-white/10 text-white font-semibold text-sm tracking-wide mb-4">
                        CONTACTO
                    </span>

                    <h2 className="text-5xl sm:text-6xl font-black text-foreground mb-6">
                        Trabajemos
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
                            Juntos
                        </span>
                    </h2>

                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Cuéntame sobre tu proyecto y hagamos magia con video
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-16">

                    {/* LEFT COLUMN */}
                    <div className="space-y-10 animate-slide-in-left">
                        <h3 className="text-2xl font-bold mb-4">Información de Contacto</h3>

                        {/* CONTACT INFO */}
                        {[
                            { icon: Phone, label: "Teléfono", value: "+591 61200869", color: "from-blue-500 to-cyan-500" },
                            { icon: Mail, label: "Email", value: "danielmoyaedits@gmail.com", color: "from-purple-500 to-pink-500" },
                            { icon: MapPin, label: "Ubicación", value: "Sucre, BO", color: "from-orange-500 to-red-500" },
                        ].map((contact, index) => {
                            const ContactIcon = contact.icon
                            return (
                                <div key={index} className="flex gap-4 items-center">
                                    <div className={`w-12 h-12 bg-gradient-to-br ${contact.color} rounded-lg flex items-center justify-center`}>
                                        <ContactIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">{contact.label}</p>
                                        <p className="text-lg font-semibold">{contact.value}</p>
                                    </div>
                                </div>
                            )
                        })}

                        {/* SOCIAL MEDIA SECTION */}
                        <div className="pt-6">
                            <h4 className="text-lg font-bold mb-4">Mis Redes</h4>

                            <div className="flex gap-4">

                                {[
                                    { file: "/instagram-icon.svg", link: "https://instagram.com", label: "Instagram" },
                                    // { file: "/facebook.svg", link: "https://tiktok.com", label: "TikTok" },
                                    // { file: "/youtube-icon.svg", link: "https://youtube.com", label: "YouTube" },
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.link}
                                        target="_blank"
                                        className="
                                            w-12 h-12 bg-white rounded-xl border border-border
                                            flex items-center justify-center
                                            hover:scale-110 hover:shadow-lg
                                            transition-all duration-300
                                        "
                                    >
                                        <img
                                            src={social.file}
                                            alt={social.label}
                                            className="w-6 h-6 object-contain"
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* FORM */}
                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 animate-slide-in-right">

                        {/* SUCCESS */}
                        {submitted && (
                            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-3">
                                <Check className="w-5 h-5 text-green-500" />
                                <p className="text-green-500 font-semibold">Mensaje enviado exitosamente!</p>
                            </div>
                        )}

                        {/* ERROR */}
                        {error && (
                            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3">
                                <XCircle className="w-5 h-5 text-red-500" />
                                <p className="text-red-500 font-semibold">Hubo un error. Intenta nuevamente.</p>
                            </div>
                        )}

                        {/* NAME */}
                        <div>
                            <label className="block text-sm font-semibold mb-3">Nombre Completo</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg focus:ring-2 focus:ring-accent"
                                placeholder="Tu nombre"
                            />
                        </div>

                        {/* EMAIL + PHONE */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold mb-3">Email</label>
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg focus:ring-2 focus:ring-accent"
                                    placeholder="tu@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-3">Teléfono</label>
                                <input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg focus:ring-2 focus:ring-accent"
                                    placeholder="+591 60000000"
                                />
                            </div>
                        </div>

                        {/* SERVICE SELECT */}
                        <div>
                            <label className="block text-sm font-semibold mb-3">Tipo de Servicio</label>

                            <Select
                                onValueChange={(value) => setFormData((prev) => ({ ...prev, service: value }))}
                            >
                                <SelectTrigger className="w-full bg-card/50 border border-border rounded-lg px-4 py-3">
                                    <SelectValue placeholder="Selecciona un servicio" />
                                </SelectTrigger>

                                <SelectContent className="bg-black text-white border border-border">
                                    <SelectItem value="reels">Reels / TikTok</SelectItem>
                                    <SelectItem value="shorts">YouTube Shorts</SelectItem>
                                    <SelectItem value="vlogs">Edición de Vlogs / Contenido Largo</SelectItem>
                                    <SelectItem value="sound">Sound Design / Efectos de Sonido</SelectItem>
                                    <SelectItem value="transitions">Transiciones virales</SelectItem>
                                    <SelectItem value="thumbnails">Miniaturas estilo MrBeast</SelectItem>
                                    <SelectItem value="other">Otro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* MESSAGE */}
                        <div>
                            <label className="block text-sm font-semibold mb-3">Mensaje</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={5}
                                required
                                className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg focus:ring-2 focus:ring-accent resize-none"
                                placeholder="Cuéntame sobre tu proyecto..."
                            />
                        </div>

                        {/* BUTTON */}
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-white text-black text-lg font-semibold py-6 rounded-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                        >
                            {loading ? "Enviando..." : (
                                <>
                                    <Send className="w-5 h-5 text-black" />
                                    Enviar Mensaje
                                </>
                            )}
                        </Button>

                    </form>
                </div>
            </div>
        </section>
    )
}
