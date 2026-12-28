import { pageMeta } from '@/lib/metadata'
import Link from 'next/link'
import Image from 'next/image'
import { Sculpture } from '@/components/Sculpture'
import { ProjectObject } from '@/components/Objects'
import { Arrow } from '@/components/Arrow'
import { Entry, Magnet, Reading, Strip, StackCard } from '@/components/Motion'
import { facts, principles, profile, roles } from '@/data/profile'
import { projects } from '@/data/projects'

export const metadata = pageMeta()

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <Image
          className="desert"
          priority
          unoptimized
          src="/desert.webp"
          fill
          alt="Wind lifts sand from the crests of orange dunes beneath a dark sky."
        />
        <h1>{profile.name}</h1>
        <Sculpture />
        <div className="hero-bottom">
          <p>{profile.intro}</p>
          <a className="cue small" href="#facts">
            <Arrow angle={135} />
            Scroll
          </a>
          <Magnet href="#contact" className="pill">
            Contact me <Arrow />
          </Magnet>
        </div>
      </section>
      <dl className="facts wrap" id="facts">
        {facts.map(([value, label], i) => (
          <Entry key={label} delay={i * 80}>
            <dt className="small">{label}</dt>
            <dd>{value}</dd>
          </Entry>
        ))}
      </dl>
      <div className="gallery" aria-hidden="true">
        {[
          ['dawn', 'orbit', 'crest', 'open', 'dusk', 'relic'],
          ['open', 'crest', 'relic', 'dusk', 'orbit', 'dawn'],
        ].map((strip, i) => (
          <Strip key={i} reverse={i === 1}>
            {strip.concat(strip).map((item, j) => (
              <div key={j} className={'tile ' + item}>
                {['orbit', 'open', 'relic'].includes(item) && (
                  <Image unoptimized width={480} height={480} alt="" src={'/' + item + '.webp'} />
                )}
              </div>
            ))}
          </Strip>
        ))}
      </div>
      <section className="about wrap" id="about">
        <div className="small location">{profile.city}</div>
        <h2>
          About <em>me</em>
        </h2>
        <Reading
          text={profile.studies + ' I’m in the class of 2030 and a candidate for FRM Part I.'}
        />
        <Magnet href="#work" className="pill">
          View projects <Arrow angle={90} />
        </Magnet>
      </section>
      <section id="experience" className="panel light">
        <div className="wrap">
          <h2>Experience</h2>
          <ol>
            {roles.map((role, i) => (
              <li key={role.company}>
                <Entry delay={i * 60} className="role">
                  <div className="small">
                    <time dateTime={role.date}>{role.start}</time> — Present
                  </div>
                  <div>
                    <h3>{role.company}</h3>
                    <div>{role.title}</div>
                    {'body' in role && <p>{role.body}</p>}
                  </div>
                </Entry>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="work" className="panel dark">
        <div className="wrap">
          <h2>
            Selected <em>work</em>
          </h2>
          <div className="cards">
            {projects.map((project, i) => (
              <StackCard key={project.slug} index={i} count={projects.length}>
                <Link href={'/work/' + project.slug} className="project">
                  <div className="small">
                    <b>0{i + 1}</b> &nbsp; / &nbsp; {project.category}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="object">
                    <ProjectObject id={project.slug} />
                  </div>
                  <div className="case-link">
                    View case study <Arrow />
                  </div>
                </Link>
              </StackCard>
            ))}
          </div>
          <p className="mt-8 small">Other work &nbsp; / &nbsp; {profile.otherWork}</p>
        </div>
      </section>
      <section id="thinking" className="wrap">
        <h2>
          How I <em>think</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {principles.map(([title, text], i) => (
            <Entry key={title} delay={i * 100}>
              <b className="small">0{i + 1}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </Entry>
          ))}
        </div>
      </section>
    </main>
  )
}
