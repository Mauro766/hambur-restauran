import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import Home from '../componets/home'
import Home2 from '../componets/home2'
import Header from '../componets/header'
import Destacados from '../componets/destacado'
import AllProducto from '../componets/allProducto'
import Footer from '../componets/footer'

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from 'lenis'; // Import Lenis for smooth scroll
import "../css/index.css"
import "../css/main.css"

gsap.registerPlugin(ScrollTrigger);

function App() {
  const imageRef = useRef(null);
  const targetRef = useRef(null);
  const priceRef = useRef(null);
  const textRef = useRef(null);
  const mderRef = useRef(null);
  const [isDarkBg, setIsDarkBg] = useState(false);

  // Prevent browser from restoring scroll position on reload, which breaks GSAP calculations
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Refresh ScrollTrigger after all images load to ensure correct dimensions
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // Reducido de 1.8 a 1.2 para que el scroll responda más rápido
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const img = imageRef.current;
      const target = targetRef.current;
      const price = priceRef.current;
      const text = textRef.current;
      const mder = mderRef.current;

      if (img && target) {
        gsap.set(target, { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".main",
            start: "top top",
            end: "bottom top",
            scrub: 0.5, // Reducido de 1.5 a 0.5 para que la animación siga más de cerca el scroll
            invalidateOnRefresh: true,
          }
        });

        tl.to(img, {
          x: () => {
            const imgRect = img.getBoundingClientRect();
            const targetRect = target.getBoundingClientRect();
            const imgCenterX = imgRect.left + imgRect.width / 2;
            const targetCenterX = targetRect.left + targetRect.width / 2;
            return targetCenterX - imgCenterX;
          },
          y: () => {
            const imgRect = img.getBoundingClientRect();
            const targetRect = target.getBoundingClientRect();
            const imgCenterY = imgRect.top + imgRect.height / 2;
            const targetCenterY = targetRect.top + targetRect.height / 2;
            return targetCenterY - imgCenterY;
          },
          scale: () => target.offsetWidth / img.offsetWidth,
          ease: "none"
        });

        if (text) {
          tl.to(text, {
            x: -window.innerWidth, // Mover hacia la izquierda (fuera de la pantalla)
            opacity: 0,
            ease: "none"
          }, "<"); // Empezar al mismo tiempo que la animación anterior
        }
        if (mder) {
          tl.to(mder, {
            x: window.innerWidth, // Mejor usar el ancho de la ventana para asegurar que salga
            opacity: 0,
            ease: "none"
          }, "<"); // Empezar al mismo tiempo que la animación anterior
        }
        if (price) {
          tl.to(price, {
            x: window.innerWidth, // Mover hacia la derecha (fuera de la pantalla)
            opacity: 0,
            ease: "none"
          }, "<"); // Empezar al mismo tiempo que la animación anterior
        }
      }

      // Detection for AllProducto section to change header icons
      ScrollTrigger.create({
        trigger: ".sectionAll",
        start: "top 80px", // When the top of the section reaches the header height approx
        onEnter: () => setIsDarkBg(true),
        onLeaveBack: () => setIsDarkBg(false),
      });
      
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="app-container">
      <Header isDarkBg={isDarkBg} />
      <Home imageRef={imageRef} priceRef={priceRef} textRef={textRef} mderRef={mderRef}/>

      <Home2 targetRef={targetRef} />
      <Destacados />
      <AllProducto/>
      <Footer />
    </div>
  )
}

export default App
