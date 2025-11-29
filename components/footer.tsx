export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-card border-t border-border py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* TOP GRID */}
                <div className="grid md:grid-cols-4 gap-8 mb-12">

                    {/* BRAND */}
                    <div>
                        <h3 className="text-lg font-bold text-accent mb-4">DANIEL</h3>
                        <p className="text-sm text-muted-foreground">
                            Transformando videos en historias cautivadoras desde 2022.
                        </p>
                    </div>

                    {/* SERVICES */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Servicios</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">

                            <li className="hover:text-accent transition-colors">Reels / TikTok</li>
                            <li className="hover:text-accent transition-colors">YouTube Shorts</li>
                            <li className="hover:text-accent transition-colors">Edición de Vlogs</li>
                            <li className="hover:text-accent transition-colors">Transiciones virales</li>
                            <li className="hover:text-accent transition-colors">Miniaturas estilo MrBeast</li>

                        </ul>
                    </div>

                    {/* LINKS */}
                    <div><h4 className="font-semibold text-foreground mb-4">Enlaces</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#home" className="hover:text-accent transition-colors">Inicio</a></li>
                            <li><a href="#portfolio" className="hover:text-accent transition-colors">Portafolio</a></li>
                            <li><a href="#about" className="hover:text-accent transition-colors">Sobre Mí</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Contacto</a></li>
                        </ul>
                    </div>

                    {/* SOCIALS */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Redes Sociales</h4>

                        <div className="flex gap-4">
                            {[
                                {file: "instagram-icon.svg", label: "Instagram"},
                                // {file: "facebook.svg", label: "Facebook"},
                                // {file: "youtube-icon.svg", label: "YouTube"},
                            ].map((social) => (
                                <div
                                    key={social.label}
                                    title={social.label}
                                    className="
                    w-11 h-11 bg-white rounded-xl border border-border
                    flex items-center justify-center hover:bg-neutral-100
                    transition-all duration-300 hover:shadow-md
                  "
                                >
                                    <img src={social.file} alt={social.label} className="w-6 h-6 object-contain"/>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* BOTTOM AREA */}
                <div
                    className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
                    <p>© {currentYear} Daniel - Video Editor. Todos los derechos reservados.</p>

                    <div className="flex gap-6 mt-4 sm:mt-0">
                        <span className="hover:text-foreground transition-colors cursor-default">Privacidad</span>
                        <span className="hover:text-foreground transition-colors cursor-default">Términos</span>
                        <span className="hover:text-foreground transition-colors cursor-default">Cookies</span>
                    </div>
                </div>

            </div>
        </footer>
    )
}
