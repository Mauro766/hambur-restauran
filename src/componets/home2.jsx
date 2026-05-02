import { useRef, useLayoutEffect, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import "../css/index.css"
import "../css/chedar-anim.css"

gsap.registerPlugin(ScrollTrigger);

export default function Home2({ targetRef }) {
    const cheddarRef = useRef(null);

    // Preload sequence images to prevent flickering
    useEffect(() => {
        for (let i = 1; i <= 11; i++) {
            const img = new Image();
            img.src = `/Chedar/${i}.png`;
        }
    }, []);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const cheddar = cheddarRef.current;
            if (!cheddar) return;

            const cheddarAnim = { frame: 1 };

            gsap.to(cheddarAnim, {
                frame: 10,
                snap: "frame", // Snaps to integer values (1, 2, 3...)
                scrollTrigger: {
                    trigger: ".home2-container",
                    start: "top 80%", // Empieza un poco después de que aparece
                    end: "top 20%",   // Termina antes de que llegue arriba
                    scrub: 0.5,       // Scrub suave
                },
                onUpdate: () => {
                    cheddar.src = `/Chedar/${cheddarAnim.frame}.png`;
                }
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <>
            <div className="home2-container">
                <section className="section-content">
                    <div className="chedaranim-container">
                        <img ref={cheddarRef} className="chedaranim" src="/Chedar/1.png" alt="Cheddar animation" />
                    </div>
                    <img ref={targetRef} src="/img.png" alt="" />
                    <div className="text-content">
                        <h1 className="title">Sabor Auténtico</h1>
                        <p className="description">
                            Nuestras hamburguesas están hechas con los ingredientes más frescos
                            y una pasión inigualable por el sabor.
                        </p>
                        <button className="cta-button">Ver Menú</button>
                    </div>
                </section>
            </div>
        </>
    )
}