'use client'

import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import Zoom from 'react-medium-image-zoom'
import styles from './ResearchShowcases.module.css'

const studies = [
  {
    id: 'tibet',
    region: 'Southeastern Tibet',
    method: 'Receiver function adjoint tomography',
    title: 'The Moho beneath the Red River Fault',
    finding: 'P-wave receiver functions from a dense seismic array reveal an eastward dip in the Moho beneath the Red River Fault and low-velocity zones extending from the lower crust into the uppermost mantle.',
    journal: 'Geophysical Research Letters',
    year: 2023,
    article: 'https://doi.org/10.1029/2023GL104077',
    figure: {
      url: '/rfker.jpg',
      width: 3276,
      height: 1469,
      alt: 'Model geometry, receiver function waveforms, and sensitivity kernels for P-wave velocity, S-wave velocity, and density.',
      caption: 'Receiver function sensitivity kernels',
    },
  },
  {
    id: 'mongolia',
    region: 'Central Mongolia',
    method: 'Joint full-waveform adjoint tomography',
    title: 'Partial melt beneath the Hangay Dome',
    finding: 'A joint inversion of receiver functions and ambient noise images low-velocity zones beneath the Hangay Dome. The model points to a crustal magma reservoir and partial melting in the lithospheric mantle.',
    journal: 'Earth and Planetary Science Letters',
    year: 2025,
    article: 'https://doi.org/10.1016/j.epsl.2024.119137',
    figure: {
      url: '/jointat.jpg',
      width: 1560,
      height: 1757,
      alt: 'Cross sections beneath Orkhon volcano showing shear-wave velocity, velocity perturbation, and velocity gradient down to 100 km.',
      caption: 'Shear-wave velocity beneath Orkhon volcano',
    },
  },
]

export default function ResearchShowcases() {
  const [{ selected, previous, direction }, setSlide] = useState({
    selected: 0,
    previous: -1,
    direction: 'next',
  })
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const count = studies.length

  function move(offset: number) {
    if (count < 2 || offset === 0) return
    setSlide(({ selected }) => ({
      previous: selected,
      selected: (selected + offset + count) % count,
      direction: offset > 0 ? 'next' : 'previous',
    }))
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const offsets: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      Home: -selected,
      End: count - 1 - selected,
    }
    if (!(event.key in offsets)) return
    event.preventDefault()
    move(offsets[event.key])
  }

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    // Touches inside the portalled zoom dialog also bubble through this carousel.
    if (!event.currentTarget.contains(event.target as Node)) {
      touchStart.current = null
      return
    }
    const touch = event.touches[0]
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
  }

  function finishSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current
    touchStart.current = null
    if (!start || count < 2) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return
    if (event.cancelable) event.preventDefault()
    move(dx < 0 ? 1 : -1)
  }

  if (count === 0) return null

  return (
    <section className={styles.section} id="showcases" aria-labelledby="showcase-title" aria-roledescription="carousel">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="showcase-title">Research showcases</h2>
          {count > 1 && (
            <div className={styles.controls} role="group" aria-label="Browse studies" onKeyDown={navigate}>
              <span className={styles.counter} role="status" aria-atomic="true">
                <span aria-hidden="true"><b>{selected + 1}</b> / {count}</span>
                <span className="sr-only">{`Study ${selected + 1} of ${count}, ${studies[selected].region}`}</span>
              </span>
              <button type="button" aria-label="Previous study" aria-controls="showcase-slides" onClick={() => move(-1)}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next study" aria-controls="showcase-slides" onClick={() => move(1)}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <div
          id="showcase-slides"
          className={styles.viewport}
          data-direction={direction}
          onTouchStart={startSwipe}
          onTouchEnd={finishSwipe}
          onTouchCancel={() => { touchStart.current = null }}
        >
          {studies.map((study, index) => (
            <article
              key={study.id}
              className={styles.panel}
              id={`showcase-${study.id}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}, ${study.region}`}
              aria-hidden={index !== selected}
              inert={index !== selected}
              hidden={index !== selected && index !== previous}
              data-motion={previous === -1 ? undefined : index === selected ? 'enter' : 'leave'}
            >
              <div className={styles.copy}>
                <p className={styles.method}><strong>{study.region}</strong> · {study.method}</p>
                <h3>{study.title}</h3>
                <p className={styles.finding}>{study.finding}</p>
                <p className={styles.citation}>
                  <cite>{study.journal}</cite> · {study.year}
                </p>
                <a className={styles.articleLink} href={study.article} aria-label={`Read the ${study.region} study`}>
                  Read study <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <figure className={styles.figure}>
                <div className={styles.plate}>
                  <Zoom
                    zoomImg={{ src: study.figure.url, srcSet: study.figure.url }}
                    zoomMargin={8}
                    IconUnzoom={X}
                    a11yNameButtonZoom="Enlarge figure"
                    a11yNameButtonUnzoom="Close enlarged figure"
                    classDialog={styles.zoomDialog}
                  >
                    <Image
                      src={study.figure.url}
                      width={study.figure.width}
                      height={study.figure.height}
                      sizes="(max-width: 760px) 92vw, (max-width: 1310px) 53vw, 700px"
                      alt={study.figure.alt}
                    />
                  </Zoom>
                </div>
                <figcaption>{study.figure.caption}</figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
