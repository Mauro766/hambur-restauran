import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import "../css/index.css"
import "../css/main.css"

export default function Home({ imageRef, priceRef, textRef, mderRef}) {
    
    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });
            
            // Animaciones de entrada secuenciales
            tl.fromTo(textRef.current, 
                { x: -100, opacity: 0 }, 
                { x: 0, opacity: 1, delay: 0.2 }
            )
            .fromTo(imageRef.current, 
                { scale: 0.8, opacity: 0, rotation: -10 }, 
                { scale: 1, opacity: 1, rotation: 0 }, 
                "-=0.6" // Se solapa con la anterior
            )
            .fromTo(mderRef.current, 
                { x: 100, opacity: 0 }, 
                { x: 0, opacity: 1 }, 
                "-=0.8"
            )
            .fromTo(priceRef.current, 
                { scale: 0, opacity: 0, rotation: 45 }, 
                { scale: 1, opacity: 1, rotation: 0, ease: "back.out(1.5)" }, 
                "-=0.5"
            );
        });

        return () => ctx.revert();
    }, [imageRef, priceRef, textRef, mderRef]);

    return (
        <>
            <main className="main">
                <div className="text-left" ref={textRef}>
                    <h1 className="title">EL SABOR QUE BUSCAS</h1>
                    <p className="description">Emparedado de carne picada al que se le han ido añadiendo poco a poco diversos atributos: condimentos, guarniciones y otros</p>
                  {/*  <button className="cta-button">PEDIR AHORA</button> */}
                </div>
                <div>
                   <img className='hero-img' ref={imageRef} src="/hamburhd.png" />
                </div>
                <div className="MD-img">
                    <img src="/manoDerecha.png" ref={mderRef} alt="manoDerecha" className='mano-img' />
                </div>
                <div className="precio" ref={priceRef}>
                    <p>$23.900</p>
                </div>
                <section className="next"></section>
            </main>
        </>
    )
}