import Image from "next/image";
import BrandSketch from "@/components/BrandSketch";
import { CopyEmail, ThemeToggle } from "@/components/Controls";
import SkillGraph from "@/components/SkillGraph";
import Slabs from "@/components/Slabs";
import SymptomDemo from "@/components/SymptomDemo";
import TenantDemo from "@/components/TenantDemo";
import { experience, profile, projects, skills, type Project } from "@/data/content";
import { siteUrl } from "@/lib/site";

const outside = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Story({ p, big = false, wide = false }: { p: Project; big?: boolean; wide?: boolean }) {
  return (
    <div className={wide ? "grid gap-x-16 lg:grid-cols-2 lg:items-end" : ""}>
      <div>
      <h3 className={`${big ? "text-5xl sm:text-7xl" : "text-4xl sm:text-5xl"} font-bold tracking-tight`}>{p.name}</h3>
      <p className="mt-3 max-w-[30ch] text-xl leading-snug font-medium sm:text-2xl">{p.line}</p>
      </div>
      <div>
      <p className="mt-4 max-w-[60ch] text-muted">{p.body}</p>
      <p className="mt-4 max-w-[60ch] text-sm font-medium">{p.stack.join(", ")}</p>
      {p.href && <p className="mt-5"><a className="link font-semibold" href={p.href} {...outside(p.href)}>{p.linkLabel}<span className="sr-only"> ({p.name}, opens in a new tab)</span></a></p>}
      </div>
    </div>
  );
}
const Shot = ({ p }: { p: Project }) =>
  p.image ? <Image {...p.image} alt={p.image.alt} className="mt-10 h-auto w-full rounded-xl border border-line" /> : null;

export default function Home() {
  const { novique, autimate, quickchat, medbook, connectgraph, clinic } = projects;
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role, url: siteUrl,
    email: `mailto:${profile.email}`, sameAs: [profile.github, profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
    award: "Special Award, Women Empowerment category, Alibaba Cloud AI Hackathon Pakistan 2026",
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a href="#main" className="button fixed top-2 left-2 z-20 -translate-y-20 focus:translate-y-0">Skip to content</a>
      <header className="no-print sticky top-0 z-10 border-b border-line bg-bg">
        <nav className="wrap flex h-16 items-center gap-1 max-[380px]:gap-0" aria-label="Main">
          <a href="#main" className="mr-auto font-display text-lg font-bold tracking-tight">Mohsin<span className="max-sm:hidden"> Behzad</span></a>
          {[["Work", "#work"], ["Experience", "#experience"], ["Contact", "#contact"]].map(([t, h]) => (
            <a key={h} href={h} className="flex h-11 items-center rounded-lg px-2.5 font-medium text-muted hover:text-fg max-[380px]:px-1.5 max-[380px]:text-sm sm:px-3">{t}</a>
          ))}
          <ThemeToggle />
        </nav>
      </header>

      <main id="main">
        <section className="wrap grid gap-10 py-10 lg:h-[calc(100svh-4rem)] lg:max-h-[58rem] lg:min-h-[40rem] lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="flex flex-col justify-center">
            <h1 className="text-6xl leading-[0.92] font-extrabold tracking-[-0.04em] sm:text-7xl xl:text-8xl">Mohsin Behzad</h1>
            <p className="mt-6 font-display text-2xl font-semibold text-accent">Software engineer in Islamabad</p>
            <p className="mt-3 max-w-[38ch] text-xl leading-relaxed">{profile.summary}</p>
            <p className="mt-4 max-w-[46ch] text-muted">Winner of a $1,000 Special Award at the Alibaba Cloud AI Hackathon Pakistan 2026.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="button" href="#work">See my work</a>
              {profile.cv && <a className="button-quiet" href={profile.cv} download>Download CV</a>}
              <a className="button-quiet" href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </div>
          <div className="h-[38rem] lg:h-auto lg:min-h-0"><SkillGraph /></div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="wrap pt-16 sm:pt-24">
            <h2 id="work-title" className="max-w-[18ch] text-4xl font-bold tracking-tight sm:text-5xl">Work you can try right here</h2>
          </div>

          <article id="novique" className="wrap py-14 sm:py-20">
            <div className="grid items-start gap-10"><Story p={novique} big wide />{novique.image ? <Shot p={novique} /> : <BrandSketch />}</div>
          </article>

          <article id="autimate" className="relative overflow-hidden border-y border-line bg-panel">
            <Slabs className="absolute inset-y-0 right-0 h-full w-full opacity-30 lg:w-1/2 lg:opacity-100" />
            <div className="wrap relative py-16 sm:py-24">
              <div className="max-w-xl"><Story p={autimate} big /></div>
              <Shot p={autimate} />
            </div>
          </article>

          <article id="quickchat" className="wrap grid grid-cols-1 items-center gap-10 py-16 sm:py-24 lg:grid-cols-[4fr_6fr] lg:gap-16">
            <Story p={quickchat} /><TenantDemo />
          </article>

          <article id="medbook" className="wrap grid items-center gap-10 border-t border-line py-16 sm:py-24 lg:grid-cols-[6fr_5fr] lg:gap-16">
            <div className="rounded-2xl border border-line bg-panel p-6 max-lg:order-2 sm:p-10"><SymptomDemo /></div><Story p={medbook} />
          </article>

          <div className="wrap grid gap-14 border-t border-line py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
            <article id="connectgraph"><Story p={connectgraph} /></article>
            <article id="clinic"><Story p={clinic} /></article>
          </div>
        </section>

        <section id="experience" className="border-t border-line bg-panel" aria-labelledby="exp-title">
          <div className="wrap py-16 sm:py-24">
            <h2 id="exp-title" className="text-4xl font-bold tracking-tight sm:text-5xl">Experience</h2>
            <ul className="mt-10 divide-y divide-line">
              {experience.map((e) => (
                <li key={e.org} className="grid gap-x-12 gap-y-2 py-6 md:grid-cols-[2fr_3fr]">
                  <div><h3 className="text-xl font-semibold">{e.role}</h3><p className="text-muted">{e.org}</p><p className="text-sm text-muted">{e.dates}</p></div>
                  <p className="max-w-[60ch]">{e.did}</p>
                </li>
              ))}
            </ul>
            <p className="border-t border-line pt-6">Bachelor&rsquo;s in Computer Science, COMSATS University Islamabad.</p>
            <h2 className="mt-20 text-3xl font-bold tracking-tight">Everything I work with</h2>
            <dl className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {skills.map((s) => <div key={s.area}><dt className="font-semibold">{s.area}</dt><dd className="mt-1 text-muted">{s.items}</dd></div>)}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="relative overflow-hidden border-t border-line">
        <Slabs className="absolute inset-y-0 right-0 h-full w-full opacity-30 lg:w-1/2 lg:opacity-100" />
        <div className="wrap relative py-20 sm:py-28">
          <h2 className="max-w-[12ch] text-5xl font-extrabold tracking-[-0.03em] sm:text-7xl">Let&rsquo;s build something</h2>
          <p className="mt-5 text-lg"><a className="link" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="button" href={`mailto:${profile.email}`}>Email me</a>
            <CopyEmail email={profile.email} />
            <a className="button-quiet bg-bg" href={profile.linkedin} {...outside(profile.linkedin)}>LinkedIn</a>
            <a className="button-quiet bg-bg" href={profile.github} {...outside(profile.github)}>GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}
