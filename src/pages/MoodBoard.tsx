import type { CSSProperties } from 'react'
import { useEffect, useRef } from 'react'
import Header from '../components/Header'

// Local gallery images – you can replace / add more in /public
const images = [
  { src: '/danysof5.png', alt: 'Mood board reference 1' },
  { src: '/botanical.png', alt: 'Mood board reference 2' },
  { src: '/parque.png', alt: 'Mood board reference 3' },
  { src: '/danysof5.png', alt: 'Mood board reference 4' },
  { src: '/botanical.png', alt: 'Mood board reference 5' },
  { src: '/parque.png', alt: 'Mood board reference 6' },
  { src: '/danysof5.png', alt: 'Mood board reference 7' },
  { src: '/botanical.png', alt: 'Mood board reference 8' },
  { src: '/parque.png', alt: 'Mood board reference 9' },
  { src: '/danysof5.png', alt: 'Mood board reference 10' },
  { src: '/botanical.png', alt: 'Mood board reference 11' },
  { src: '/parque.png', alt: 'Mood board reference 12' },
]

export default function MoodBoard() {
  const galleryRef = useRef<HTMLDivElement | null>(null)

  // Reveal-on-scroll animation for gallery items (bottom-to-top)
  useEffect(() => {
    const root = galleryRef.current
    if (!root) return

    const items = Array.from(
      root.querySelectorAll<HTMLDivElement>('.mood-gallery__item')
    )

    if (!items.length) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    )

    items.forEach(item => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="page mood-board-page">
      <Header />

      {/* Intro block, matching /dress-code layout */}
      <section className="mood-intro">
        <h1 className="mood-intro__title">MOOD BOARD</h1>
        <p className="mood-intro__text">
          ESTE ES UN ESPACIO PARA DIVERTIRNOS, JUGAR Y EXPRESAR NUESTRA
          AUTENTICIDAD A TRAVÉS DE LA ROPA, ACCESORIOS, TEXTURAS Y COLORES.
          NUESTRA VISIÓN ES CREAR UNA ATMÓSFERA LLENA DE COLORES, FORMAS,
          TEXTURAS Y AUTENTICIDAD, EL CIELO ES EL LÍMITE!!!
        </p>
        <p className="mood-intro__note">
          Todo el tiempo vamos a estar en el pasto y en algunos momentos en
          superficies irregulares, te recomendamos no traer tacones ni zapatos
          incómodos. También, puede hacer frío en la noche, te recomendamos
          tomar esto en cuenta.
        </p>
      </section>

      {/* Vertical mood gallery with smooth scroll reveal */}
      <section className="mood-gallery" ref={galleryRef}>
        {images.map((img, index) => (
          <div
            key={`${img.src}-${index}`}
            className="mood-gallery__item"
            style={{ '--index': index } as CSSProperties}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="mood-gallery__image"
            />
          </div>
        ))}
      </section>
    </div>
  )
}
