import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "../css/header.css"

export default function Header({ isDarkBg }) {
    const headerRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Animar el logo, los links y los iconos bajando en cascada
            gsap.fromTo([".logo", "nav a", ".icon"], 
                { y: -50, opacity: 0 }, 
                { 
                    y: 0, 
                    opacity: 1, 
                    duration: 0.8, 
                    stagger: 0.1, 
                    ease: "power3.out",
                    delay: 0.1 // Un pequeño delay para que arranque junto con la animacion del Home
                }
            );
        }, headerRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            <header className="header" ref={headerRef}>
                <img 
                    className="logo" 
                    src={isDarkBg ? "/DonCOCO-Claro.png" : "/DonCOCO.png"} 
                    alt="logo" 
                />
                <nav>
                    <a href="#" style={{ color: isDarkBg ? "#ffa64d" : "#452600" }}>Home</a>
                    <a href="#" style={{ color: isDarkBg ? "#ffa64d" : "#452600" }}>Menu</a>
                    <a href="#" style={{ color: isDarkBg ? "#ffa64d" : "#452600" }}>Service</a>
                    <div className="btn-container">
                       <img 
                            className="icon" 
                            src={isDarkBg ? "/Shopping-card-piel.png" : "/Shoppingcart.svg"} 
                            alt="busqueda" 
                       />
                       <img 
                            className="icon" 
                            src={isDarkBg ? "/user-claro.png" : "/User.svg"} 
                            alt="carrito" 
                       />
                    </div>
                </nav>

            </header>
        </>
    )
}