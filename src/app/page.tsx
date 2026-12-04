import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Activity, ArrowUpRight, BookOpen, Cpu, Download, FileText, Github, Layers3 } from 'lucide-react'
import ResearchShowcases from '@/components/ResearchShowcases'
import ThemeToggler from '@/components/ThemeToggler'
import styles from './home.module.css'

export const metadata: Metadata = {
  title: { absolute: 'SpecFWAT | Full-waveform adjoint tomography' },
  description: 'Explore SpecFWAT, a SPECFEM3D-based package for lithospheric imaging, its research applications, and the published software paper.',
}

const paperPdf = '/papers/xu-et-al-2027-specfwat.pdf'
const paperDoi = 'https://doi.org/10.1016/j.cageo.2026.106304'

const capabilities = [
  {
    icon: Activity,
    title: 'Seismic observations',
    description: 'Combine ambient noise, local earthquakes, and teleseismic data. Measure teleseismic misfit with waveform differences, receiver functions, or cross-convolution.',
    href: '/docs/preparation/data',
    link: 'Prepare waveform data',
  },
  {
    icon: Layers3,
    title: 'Model parameters',
    description: 'Invert for P- and S-wave speeds and density, or include azimuthal anisotropy. Update parameters together or alternate between parameter groups.',
    href: '/docs/inversion/strategy',
    link: 'Explore inversion strategies',
  },
  {
    icon: Cpu,
    title: 'Simulation and compute',
    description: 'Run SPECFEM3D simulations on CPUs or GPUs. The modular Fortran code builds with CMake and uses HDF5 models, SAC waveforms, and YAML configuration.',
    href: '/docs/installation/config',
    link: 'Configure the build',
  },
]

export default function IndexPage() {
  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.intro}>
              <p className={styles.kicker}><span aria-hidden="true" /> Open-source seismology</p>
              <h1 id="home-title">SpecFWAT</h1>
              <p className={styles.subtitle}>Full-waveform adjoint tomography</p>
              <p className={styles.lede}>Image the crust and upper mantle with SPECFEM3D. Bring ambient noise, local earthquakes, and teleseismic waveforms into an uniform inversion workflow.</p>
              <div className={styles.actions}>
                <Link href="/docs" className={styles.primary}><BookOpen size={18} aria-hidden="true" /> Get started</Link>
                <a href="https://github.com/xumi1993/SpecFWAT" className={styles.secondary}><Github size={18} aria-hidden="true" /> GitHub</a>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <Image
                src="/hangay-velocity-model.webp"
                width={797}
                height={422}
                sizes="(max-width: 760px) 92vw, (max-width: 1340px) 48vw, 622px"
                priority
                alt="Three-dimensional model beneath the Hangay Dome. Red low-velocity bodies below the surface mark the interpreted magma reservoir."
              />
              <figcaption>
                <div>
                  <strong>Hangay Dome, Mongolia</strong>
                  <span>3D S-wave velocity model</span>
                </div>
                <a href={paperPdf + '#page=12'} aria-label="View figure 13d in the paper by Xu et al.">Xu et al. · Fig. 13d <ArrowUpRight size={14} aria-hidden="true" /></a>
              </figcaption>
            </figure>
          </div>
          <div className={styles.heroFooter}>
            <nav aria-label="On this page">
              <a href="#publication">Publication</a>
              <a href="#showcases">Research showcases</a>
              <a href="#capabilities">Capabilities</a>
            </nav>
            <ThemeToggler />
          </div>
        </div>
      </section>

      <section className={styles.publication} id="publication" aria-labelledby="paper-title">
        <div className={styles.container}>
          <div className={styles.paperGrid}>
            <div className={styles.paperBody}>
              <p className={styles.paperLabel}><FileText size={16} aria-hidden="true" /> Package paper</p>
              <h2 id="paper-title">SpecFWAT: SPECFEM3D-based full-waveform adjoint tomography package for high-resolution lithospheric imaging</h2>
              <p className={styles.byline}>Mijian Xu et al. · <cite>Computers &amp; Geosciences</cite> 219 (2027), 106304</p>
              <p className={styles.pubDate}>Published online 11 November 2026</p>
            </div>
            <div className={styles.paperLinks}>
              <a href={paperPdf} download className={styles.download}><Download size={17} aria-hidden="true" /> Download PDF <span>5 MB</span></a>
              <a href={paperDoi} className={styles.doi}>View journal article <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <ResearchShowcases />

      <section className={styles.capabilities} id="capabilities" aria-labelledby="capabilities-title">
        <div className={styles.container}>
          <h2 id="capabilities-title">Package capabilities</h2>
          <div className={styles.capabilityGrid}>
            {capabilities.map(({ icon: Icon, title, description, href, link }) => (
              <div className={styles.capability} key={title}>
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <Link href={href}>{link} <ArrowUpRight size={15} aria-hidden="true" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
