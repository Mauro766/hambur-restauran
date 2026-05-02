import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../css/footer.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Animar las columnas del footer cuando entran en pantalla
            gsap.fromTo(".footer-column", 
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top bottom", // Trigger as soon as it enters the viewport
                        toggleActions: "play none none reverse"
                    }
                }
            );

            // Animar la línea y el texto inferior
            gsap.fromTo(".footer-bottom", 
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 1,
                    delay: 0.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top bottom",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer className="footer" ref={footerRef}>
            <div className="footer-content">
                {/* Columna 1: Marca y descripción */}
                <div className="footer-column">
                    <img src="/DonCOCO-Claro.png" alt="Don COCO Logo" className="footer-logo" />
                    <p>
                        Llevando el auténtico sabor de las hamburguesas artesanales directamente a tu mesa. 
                        Ingredientes frescos, pasión inigualable.
                    </p>
                    <div className="footer-socials">
                        <a href="#" className="social-icon">Fb</a>
                        <a href="#" className="social-icon">Ig</a>
                        <a href="#" className="social-icon">Tw</a>
                    </div>
                </div>

                {/* Columna 2: Enlaces Rápidos */}
                <div className="footer-column">
                    <h3>Explorar</h3>
                    <ul className="footer-links">
                        <li><a href="#">Inicio</a></li>
                        <li><a href="#">Nuestro Menú</a></li>
                        <li><a href="#">Sobre Nosotros</a></li>
                        <li><a href="#">Contacto</a></li>
                    </ul>
                </div>

                {/* Columna 3: Horarios y Contacto */}
                <div className="footer-column">
                    <h3>Visítanos</h3>
                    <p>
                        <strong>Dirección:</strong><br />
                        Calle Falsa 123, Ciudad<br /><br />
                        <strong>Horarios:</strong><br />
                        Lun - Dom: 11:00 AM - 11:00 PM<br /><br />
                        <strong>Teléfono:</strong><br />
                        +1 234 567 8900
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Don COCO. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
}
