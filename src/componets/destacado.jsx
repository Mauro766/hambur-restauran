import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "./card"
import "../css/destacados.css"

gsap.registerPlugin(ScrollTrigger);

export default function Destacado() {
    const containerRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Animar todas las cartas dentro del contenedor con un efecto en cascada (stagger)
            gsap.fromTo(".card-container", 
                { opacity: 0, y: 100 }, 
                {
                    opacity: 1, 
                    y: 0, 
                    duration: 0.8,
                    stagger: 0.2, // Tiempo entre la animación de cada tarjeta
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%", // Cuando el borde superior del contenedor toca el 85% de la pantalla
                        toggleActions: "play none none reverse" // Se reproduce al entrar, se reversa al salir hacia arriba
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const cards = [
        {
            id: 1,
            image: "/1.png",
            title: "Hamburguesa",
            subtitle: "Doble carne",
            price: "$20.000",
        },
        {
            id: 2,
            image: "/img.png",
            title: "Hamburguesa 2",
            subtitle: "Triple carne",
            price: "$25.000",
            tag: "MAS POPULAR"
        },
        {
            id: 3,
            image: "/2.webp",
            title: "Hamburguesa 2",
            subtitle: "Triple carne",
            price: "$25.000",
        },
    ];

    return (
        <>
            <section className="sectionA" ref={containerRef}>
                <h2>Mas pedido</h2>
                <div className="cards-wrapper">
                    {cards.map((card) => (
                        <Card
                            key={card.id}
                            image={card.image}
                            title={card.title}
                            subtitle={card.subtitle}
                            price={card.price}
                            tag={card.tag}
                        />
                    ))}
                </div>

            </section>
        </>
    );
}