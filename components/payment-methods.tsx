"use client"

import { useState } from "react"
import { X, Copy } from "lucide-react"

export default function PaymentMethods() {
    const [selectedMethod, setSelectedMethod] = useState<null | any>(null)

    const methods = [
        {
            name: "Airtm",
            description: "Pagos Internacionales",
            icon: "/world-svgrepo-com.svg",
            details: (
                <div className="space-y-6 text-left">

                    {/* Enlace directo */}
                    <div>
                        <p className="font-semibold text-lg mb-1">🌍 Airtm – Pago Internacional Seguro</p>
                        <p className="text-sm text-muted-foreground mb-3">
                            Puedes pagarme usando mi enlace directo, mi usuario o escaneando el QR.
                        </p>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Enlace directo:</label>
                            <CopyBox value="airtm.me/daniel40shk569" />
                        </div>

                        <div className="space-y-2 mt-3">
                            <label className="text-sm font-medium">Usuario:</label>
                            <CopyBox value="daniel40shk569" />
                        </div>
                    </div>

                    {/* QR */}
                    <div>
                        <p className="font-semibold text-lg mb-2">Código QR:</p>
                        <img
                            src="/qr-airtm.png"
                            alt="Airtm QR"
                            className="w-40 mx-auto rounded-lg shadow-md"
                        />
                    </div>

                    {/* Cuenta bancaria USA */}
                    <div className="space-y-3">
                        <p className="font-semibold text-lg">Cuenta bancaria en USA (Airtm):</p>

                        <div>
                            <label className="text-sm font-medium">Banco:</label>
                            <CopyBox value="Lead Bank" copyDisabled />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Cuenta:</label>
                            <CopyBox value="217730917874" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Routing:</label>
                            <CopyBox value="101019644" />
                        </div>
                    </div>

                </div>
            ),
        },
        {
            name: "Mercado Pago",
            description: "Para pagos nacionales en Argentina",
            icon: "/flag-for-argentina-svgrepo-com.svg",
            details: (
                <div className="space-y-6 text-left">
                    <p className="font-semibold text-lg">🇦🇷 Pago mediante Mercado Pago</p>

                    <div>
                        <label className="text-sm font-medium">Alias:</label>
                        <CopyBox value="daniel.mp2000" />
                    </div>

                    <div>
                        <label className="text-sm font-medium">CVU:</label>
                        <CopyBox value="0000003100046910240473" />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Celular:</label>
                        <CopyBox value="+549160363849" />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Email:</label>
                        <CopyBox value="moyacarlos09@gmail.com" />
                    </div>
                </div>
            ),
        },
        {
            name: "Bancos de Bolivia",
            description: "Seguro, rápido y sin complicaciones",
            icon: "/bolivia-svgrepo-com.svg",
            details: (
                <div className="space-y-6 text-left">
                    <p className="font-semibold text-lg mb-2">🇧🇴 Transferencias en Bolivia</p>

                    <div>
                        <label className="text-sm font-medium">Banco Económico (QR):</label>
                        <img src="/qr-banco-economico.png" className="w-48 mx-auto rounded-lg shadow-md mt-2" />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Cuenta:</label>
                        <CopyBox value="509913085" />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Titular:</label>
                        <CopyBox value="Carlos Daniel Moya Julio" copyDisabled />
                    </div>
                </div>
            ),
        },
    ]

    return (
        <section className="py-16 bg-card/50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-black text-foreground mb-2">Métodos de Pago Aceptados</h3>
                    <p className="text-muted-foreground">Elige el que sea más cómodo para ti</p>
                </div>

                {/* Payment Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    {methods.map((method, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedMethod(method)}
                            className="
                p-8 bg-gradient-to-br from-card to-card/50 w-full
                border border-border rounded-xl
                hover:shadow-lg hover:border-accent/50
                transition-all duration-300 animate-fade-in-up text-center
              "
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center mx-auto mb-4">
                                <img src={method.icon} className="w-10 h-10 object-contain" />
                            </div>

                            <h4 className="font-bold text-lg text-foreground mb-2">{method.name}</h4>
                            <p className="text-sm text-muted-foreground">{method.description}</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* MODAL */}
            {selectedMethod && (
                <>
                    {/* BACKDROP */}
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                        onClick={() => setSelectedMethod(null)}
                    />

                    {/* MODAL PANEL */}
                    <div
                        className="
              fixed top-1/2 left-1/2 z-50
              -translate-x-1/2 -translate-y-1/2
              bg-card border border-border rounded-2xl shadow-2xl
              w-[90%] max-w-lg max-h-[85vh]
              p-6 flex flex-col
              animate-scale-in
            "
                    >
                        {/* CLOSE */}
                        <button
                            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full transition"
                            onClick={() => setSelectedMethod(null)}
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>

                        {/* ICON + TITLE */}
                        <div className="text-center flex-shrink-0">
                            <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-4">
                                <img src={selectedMethod.icon} className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">{selectedMethod.name}</h3>
                        </div>

                        {/* SCROLLABLE CONTENT */}
                        <div className="overflow-y-auto pr-2 mt-4 flex-1 text-foreground">
                            {selectedMethod.details}
                        </div>
                    </div>
                </>
            )}
        </section>
    )
}

/* -----------------------------------------
   REUSABLE COPY COMPONENT
----------------------------------------- */

function CopyBox({ value, copyDisabled = false }: { value: string; copyDisabled?: boolean }) {
    return (
        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-3 py-2">
            <span className="text-sm">{value}</span>

            {!copyDisabled && (
                <button
                    onClick={() => navigator.clipboard.writeText(value)}
                    className="p-1 hover:bg-white/10 rounded transition"
                >
                    <Copy className="w-4 h-4 text-white" />
                </button>
            )}
        </div>
    )
}
