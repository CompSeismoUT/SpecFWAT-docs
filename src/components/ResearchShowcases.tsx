'use client'

import { ArrowUpRight, Maximize2 } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState, type KeyboardEvent } from 'react'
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
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = {
      ArrowRight: (index + 1) % studies.length,
      ArrowLeft: (index - 1 + studies.length) % studies.length,
      Home: 0,
      End: studies.length - 1,
    }[event.key]
    if (nextIndex === undefined) return
    event.preventDefault()
    setSelected(nextIndex)
    tabs.current[nextIndex]?.focus()
  }

  return (
    <section className={styles.section} id="showcases" aria-labelledby="showcase-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="showcase-title">Research showcases</h2>
          <div className={styles.tabs} role="tablist" aria-label="Study region">
            {studies.map((study, index) => (
              <button
                key={study.id}
                id={`showcase-tab-${study.id}`}
                type="button"
                role="tab"
                aria-selected={selected === index}
                aria-controls={`showcase-${study.id}`}
                tabIndex={selected === index ? 0 : -1}
                ref={element => { tabs.current[index] = element }}
                onClick={() => setSelected(index)}
                onKeyDown={event => navigate(event, index)}
              >
                {study.region}
              </button>
            ))}
          </div>
        </div>
        {studies.map((study, index) => (
          <article
            key={study.id}
            className={styles.panel}
            role="tabpanel"
            id={`showcase-${study.id}`}
            aria-labelledby={`showcase-tab-${study.id}`}
            hidden={index !== selected}
          >
            <div className={styles.copy}>
              <p className={styles.method}>{study.method}</p>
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
              <a
                className={styles.plate}
                href={study.figure.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full-resolution figure in a new tab: ${study.figure.caption}`}
              >
                <Image
                  src={study.figure.url}
                  width={study.figure.width}
                  height={study.figure.height}
                  sizes="(max-width: 760px) 92vw, (max-width: 1310px) 53vw, 700px"
                  alt={study.figure.alt}
                />
                <span className={styles.expand} aria-hidden="true"><Maximize2 size={15} /></span>
              </a>
              <figcaption>{study.figure.caption}</figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  )
}
