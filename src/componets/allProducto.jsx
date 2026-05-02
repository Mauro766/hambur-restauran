import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "./card"
import "../css/allProductos.css"
import '../css/card.css';

gsap.registerPlugin(ScrollTrigger);

export default function allProducto() {
    const containerRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(".card-container", 
                { opacity: 0, y: 100 }, 
                {
                    opacity: 1, 
                    y: 0, 
                    duration: 0.8,
                    stagger: 0.15, // Slightly faster stagger for more cards
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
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
        {
            id: 4,
            image: "/1.png",
            title: "Hamburguesa",
            subtitle: "Doble carne",
            price: "$20.000",
        },
        {
            id: 5,
            image: "/img.png",
            title: "Hamburguesa 2",
            subtitle: "Triple carne",
            price: "$25.000",
           
        },
        {
            id: 6,
            image: "/2.webp",
            title: "Hamburguesa 2",
            subtitle: "Triple carne",
            price: "$25.000",
        }
    ];

    return (
        <>
            <section className="sectionAll" ref={containerRef}>
                <h2>Lo nuestro</h2>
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