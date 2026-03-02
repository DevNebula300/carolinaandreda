import { useEffect, useRef } from 'react'
import Header from '../components/Header'
import HeroOverlay from '../components/HeroOverlay'

export default function Home() {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = contentRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.scroll-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-visible')
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="page" ref={contentRef}>
      <Header />

      {/* Hero: static background + distorted text overlay */}
      <section className="hero">
        <img
          src="/poem.png"
          alt=""
          className="hero__bg"
          aria-hidden
        />
        <HeroOverlay />
      </section>

      {/* ── Event Details + Poem ── */}
      <section className="content-section scroll-reveal">
        <div className="content-inner">
          {/* Botanical art column */}
          <div className="botanical-col">
            <img
              src="/botanical.png"
              alt="Floripondio botanical illustration"
              className="botanical-img"
            />
          </div>

          {/* Text column */}
          <div className="text-col">
            <div className="event-details">
              <span className="event-details__date">25.10.25</span>
              <span className="event-details__venue">PARQUE QUETZALCOATL</span>
              <span className="event-details__time">11:00 AM – 9:30 PM</span>
            </div>

            {/* monogram.png = handwritten poem image (1500×2210) */}
            <img
              src="/monogram.png"
              alt="Las estrellas se alinearon para encontrarnos, y hoy se alinean para celebrar nuestro amor. Gracias por tu parte del tejido de nuestra historia. Los amamos."
              className="poem-img"
            />
          </div>
        </div>
      </section>

      {/* ── Google Maps section ── */}
      <section className="maps-section scroll-reveal">
        <h2>GOOGLE MAPS</h2>
        <a
          href="https://www.google.com/maps/search/Parque+Quetzalcoatl+Naucalpan"
          target="_blank"
          rel="noopener noreferrer"
          className="maps-venue-link"
        >
          PARQUE QUETZALCÓATL
        </a>
        <a
          href="https://www.google.com/maps/search/Parque+Quetzalcoatl+Naucalpan"
          target="_blank"
          rel="noopener noreferrer"
          className="maps-link"
        >
          Te recordamos que esté link es la única manera de llegar
        </a>
        <p className="maps-text">
          No busques el parque en google maps ni en waze porque te va a mandar por otro lado. El
          lugar se encuentra a aproximademente una hora de la condesa y ya casi al llegar tienes
          que pasar por un pueblo y unas calles chiquitas, sigue google maps y vas a llegar a una
          reja de malla en donde encontrarás el estacionamiento.
        </p>
      </section>

      {/* ── Footer ── */}
      <footer className="footer-section scroll-reveal">
        <p className="footer-title">
          LOVE CELEBRATION<br />
          INSIDE A LUCID DREAM
        </p>
        <p className="footer-subtitle">
          NUESTRA FELICIDAD SE MULTIPLICA CUANDO COMPARTIMOS NUESTRO AMOR CON LAS
          PERSONAS QUE MÁS AMAMOS, GRACIAS POR COMPARTIR ESTE DÍA CON NOSOTRAS.
        </p>
        {/* danysof4.png = WS monogram, inverted to show on white background */}
        <img
          src="/danysof4.png"
          alt="WS monogram"
          className="footer-monogram"
        />
      </footer>
    </div>
  )
}
