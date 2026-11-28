import { useEffect, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Play, GraduationCap,
  Globe2, UsersRound, Trophy, Box, Lightbulb, Zap, Palette, FlaskConical,
  Cpu, BriefcaseBusiness, Instagram, Linkedin, Youtube, MoveRight, ChevronRight,
  Mail, MapPin, Phone, ArrowUp, CalendarDays, Clock3, CheckCircle2, XCircle, Building2, BookOpen, Dumbbell, Music2
} from 'lucide-react'


// Broken remote photos gracefully fall back to the supplied local hero artwork.
function Photo({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-[#18313a] via-[#34515a] to-[#ff4d1c] ${className}`} />
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
}

const photo = {
  hero: '/images/hero-portrait.png',
  campus: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85',
  engineering: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=85',
  business: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85',
  design: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85',
  science: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=85',
  work1: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85',
  work2: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
  work3: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85',
  work4: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
  work5: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
  work6: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
  work7: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85',
  work8: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=85',
  community: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=85',
  studio: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=85',
  atrium: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=85',
}
const programs = [
  { title: 'Engineering & Technology', desc: 'Build innovative solutions for real-world challenges.', img: photo.engineering, icon: Cpu, tag: '01' },
  { title: 'Business & Management', desc: 'Develop leadership skills for a global economy.', img: photo.business, icon: BriefcaseBusiness, tag: '02' },
  { title: 'Design & Creative Arts', desc: 'Turn your creativity into impactful careers.', img: photo.design, icon: Palette, tag: '03' },
  { title: 'Science & Research', desc: 'Discover, research and create a better tomorrow.', img: photo.science, icon: FlaskConical, tag: '04' },
  { title: 'Health & Life Sciences', desc: 'Improve wellbeing through evidence, care and discovery.', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=85', icon: UsersRound, tag: '05' },
  { title: 'Global Studies', desc: 'Understand cultures, policy and the world we share.', img: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&q=85', icon: Globe2, tag: '06' },
]
function Brand() {
  return <a href="#home" className="flex items-center gap-2.5" aria-label="Aurelia University home">
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-orange"><GraduationCap size={25} strokeWidth={1.8}/></span>
    <span className="font-display text-[14px] font-extrabold leading-[1.05] tracking-[.04em]">AURELIA<br/><span className="text-[10px] font-semibold tracking-[.22em]">UNIVERSITY</span></span>
  </a>
}

function Header({ onApply }) {
  const [open, setOpen] = useState(false)
  const links = [['Programs','#programs'],['Campus Life','#campus-life'],['About','#about'],['Admissions','#admissions']]
  return <header className="sticky top-0 z-50 border-b border-black/5 bg-paper/95 backdrop-blur-xl">
    <div className="container-wide flex h-[86px] items-center justify-between gap-5">
      <Brand/>
      <nav className="hidden items-center gap-6 lg:gap-7 md:flex">
        {links.map(([label, href]) => <a className="nav-link" href={href} key={label}>{label}</a>)}
      </nav>
      <div className="hidden items-center gap-4 md:flex">
        <a href="#contact" aria-label="Visit contact and language options" title="Contact / language options" className="grid h-11 w-11 place-items-center rounded-full border border-black/15 bg-white/70 transition hover:border-orange hover:bg-[#fff0e8] hover:text-orange"><Globe2 size={22} strokeWidth={2}/></a>
        <button type="button" onClick={onApply} className="orange-button apply-button !px-5 !py-3.5">Apply Now <ArrowRight size={14}/></button>
      </div>
      <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="border-t border-black/10 bg-paper px-6 py-4 md:hidden">
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="block border-b border-black/5 py-3 text-sm font-bold">{label}</a>)}
      <button type="button" onClick={() => { setOpen(false); onApply?.() }} className="orange-button apply-button mt-4">Apply Now <ArrowRight size={14}/></button>
    </nav>}
  </header>
}

function Hero() {
  return <section id="home" className="container-wide grid min-h-[720px] grid-cols-1 items-stretch gap-5 lg:grid-cols-[.76fr_1.24fr] lg:gap-6">
    <div className="flex flex-col justify-center py-10 pr-0 lg:py-14 lg:pr-2">
      <div className="eyebrow mb-5 flex items-center gap-3">A modern college for tomorrow <span className="h-px w-10 bg-orange/60"/></div>
      <h1 className="display-title max-w-[610px] text-[clamp(4rem,8.2vw,7.6rem)]">Ideas<br/>Deserve<br/>to Be Made<span className="text-orange">.</span></h1>
      <p className="mt-6 max-w-[390px] text-[15px] leading-[1.65] text-[#5e6265]">At Aurelia University, we empower learners, creators and innovators to build a brighter, more inclusive and sustainable tomorrow.</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a href="#programs" className="orange-button">Explore Programs <ArrowRight size={15}/></a>
        <a href="#story" className="inline-flex items-center gap-2.5 text-xs font-bold"><span className="grid h-10 w-10 place-items-center rounded-full border border-black/25 transition hover:border-orange hover:text-orange"><Play size={14} fill="currentColor"/></span> Watch campus film</a>
      </div>
      <div className="mt-10 grid max-w-[420px] grid-cols-3 border-t border-black/10 pt-5">
        {[['12K+','Students enrolled'],['250+','Expert faculty'],['30+','Programs offered']].map(([n,l]) => <div key={l} className="border-r border-black/10 last:border-0 first:pl-0 pl-5"><div className="font-display text-2xl font-extrabold tracking-tight">{n}</div><div className="mt-1 text-[10px] text-[#6c7073]">{l}</div></div>)}
      </div>
    </div>
    <div className="hero-image relative min-h-[520px] rounded-2xl lg:min-h-[760px]">
      <Photo src={photo.hero} alt="Creative student portrait against a vivid orange geometric background" className="absolute inset-0 object-cover object-[58%_center]"/>
      <div className="absolute inset-0 bg-gradient-to-r from-orange/30 via-transparent to-black/15"/>
      <div className="absolute bottom-6 left-6 z-10 max-w-[260px] rounded-xl border border-white/30 bg-black/30 p-5 text-white backdrop-blur-md sm:bottom-8 sm:left-8">
        <div className="eyebrow !text-white/80">The Aurelia mindset</div>
        <p className="mt-2 font-display text-2xl font-bold leading-tight">Learn boldly.<br/>Make a difference.</p>
      </div>
      <div className="absolute right-5 top-6 z-10 rotate-[-7deg] font-display text-3xl font-extrabold italic leading-[.95] text-white drop-shadow-md sm:right-8 sm:top-10 sm:text-5xl lg:right-10 lg:top-12 lg:text-6xl">Learn<br/>Create<br/><span className="hero-innovate">Innovate.</span></div>
      <div className="absolute right-6 bottom-7 z-10 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-white"><span className="h-px w-8 bg-white/80"/> Lucknow, India</div>
    </div>
  </section>
}

function SectionHeading({ eyebrow, title, link, href = '#programs' }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
    <div><div className="eyebrow mb-3">{eyebrow}</div><h2 className="section-title text-5xl sm:text-6xl">{title}</h2></div>
    {link && <a href={href} className="group inline-flex items-center gap-2 pb-1 text-xs font-bold text-orange">{link}<ArrowRight size={15} className="transition group-hover:translate-x-1"/></a>}
  </div>
}

function Programs() {
  return <section id="programs" className="programs-section flex items-center bg-[#f7f3ee] py-10 sm:py-12">
    <div className="container-wide">
      <SectionHeading eyebrow="Find your direction" title="Explore what you can become" link="View all programs" href="#admissions"/>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {programs.map(({title,desc,img,icon:Icon,tag}) => <a href="#admissions" key={title} className="program-card group overflow-hidden rounded-xl border border-black/[.06] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
          <div className="image-wrap relative h-32 sm:h-36"><Photo src={img} alt={title}/><span className="absolute left-3 top-3 rounded-md bg-paper/90 px-2 py-1 text-xs font-extrabold">{tag}</span></div>
          <div className="p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3"><h3 className="font-display text-lg font-extrabold leading-tight">{title}</h3><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#fff0e8] text-orange"><Icon size={18}/></span></div>
            <p className="mt-2 min-h-10 text-sm leading-relaxed text-[#686d70]">{desc}</p>
            <div className="mt-3 flex items-center justify-between text-sm font-bold text-orange">Discover program <ArrowUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></div>
          </div>
        </a>)}
      </div>
    </div>
  </section>
}

function About({ onTour }) {
  return <section id="about" className="about-section container-wide grid gap-6 py-12 sm:py-14 lg:grid-cols-[.68fr_1.32fr] lg:items-center lg:gap-7">
    <div className="max-w-[560px] lg:pr-2">
      <div className="eyebrow mb-4">A little about Aurelia</div>
      <h2 className="section-title text-5xl sm:text-6xl">A university for<br/>curious minds.</h2>
      <p className="mt-5 max-w-[540px] text-base leading-[1.8] text-[#606568] sm:text-lg">We bring ambitious people together to question what exists, imagine what’s next, and build work that matters. Here, your curiosity is the beginning of everything.</p>
      <div className="mt-7 grid grid-cols-3 gap-4">
        {[[GraduationCap,'World-class','education'],[Lightbulb,'Research &','innovation'],[UsersRound,'Inclusive','community']].map(([Icon,a,b]) => <div key={a} className="border-r border-black/10 pr-3 last:border-0"><Icon size={28} strokeWidth={1.6}/><p className="mt-3 text-sm font-bold">{a}<br/>{b}</p></div>)}
      </div>
      <a href="#story" className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-orange">Our story <ArrowRight size={15}/></a>
    </div>
    <div id="story" className="relative">
      <div className="about-campus-image h-[420px] overflow-hidden rounded-2xl sm:h-[560px] lg:h-[min(78vh,760px)]"><Photo src={photo.campus} alt="Modern university building surrounded by trees"/></div>
      <button type="button" onClick={onTour} className="absolute bottom-4 left-4 flex items-center gap-3 rounded-lg bg-white/95 p-3 text-left shadow-soft sm:bottom-6 sm:left-6 sm:p-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-orange text-white"><Play size={15} fill="currentColor"/></span><span><span className="block text-sm font-extrabold">See life at Aurelia</span><span className="mt-1 block text-xs text-gray-500">A campus built for possibility · 2:18</span></span>
      </button>
      <div className="absolute -bottom-5 right-4 max-w-[260px] rounded-xl bg-ink p-5 text-white shadow-soft sm:right-7 sm:max-w-[290px] sm:p-6"><div className="flex items-center gap-2 text-orange"><Globe2 size={19}/><span className="eyebrow !text-orange">Our mission</span></div><p className="mt-3 text-sm leading-relaxed text-white/80">To nurture talent, expand possibility and shape a more thoughtful, sustainable future.</p></div>
    </div>
  </section>
}


function AboutDetails() {
  const values = [
    { number: '01', title: 'Curiosity comes first', text: 'Ask better questions, challenge assumptions and stay open to new ways of seeing the world.', icon: Lightbulb },
    { number: '02', title: 'Make things that matter', text: 'Turn ideas into thoughtful projects through studios, research and hands-on collaboration.', icon: Palette },
    { number: '03', title: 'Grow together', text: 'Learn with people who bring different experiences, perspectives and ambitions to the table.', icon: UsersRound },
  ]
  return <section id="about-values" className="about-details-section bg-[#f7f3ee] py-20 sm:py-28 lg:py-32">
    <div className="container-wide">
      <div className="about-details-heading grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
        <div><div className="eyebrow mb-4">What makes Aurelia different</div><h2 className="section-title text-5xl sm:text-6xl xl:text-7xl">Built around<br/>curiosity<span className="text-orange">.</span></h2></div>
        <p className="max-w-2xl text-lg leading-[1.85] text-[#606568] sm:text-xl">Aurelia is more than a place to earn a degree. It is a place to explore boldly, learn by making, and find the people who help you see what is possible.</p>
      </div>
      <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
        {values.map(({number,title,text,icon:Icon}) => <article key={number} className="about-value-card group rounded-2xl border border-black/[.07] bg-white p-7 sm:p-9">
          <div className="flex items-center justify-between"><span className="font-display text-sm font-extrabold tracking-[.16em] text-orange">{number}</span><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#fff0e8] text-orange transition duration-300 group-hover:rotate-[-5deg] group-hover:scale-110"><Icon size={23}/></span></div>
          <h3 className="mt-8 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h3>
          <p className="mt-4 text-base leading-[1.8] text-[#686d70]">{text}</p>
        </article>)}
      </div>
      <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-[#686d70]">Big futures begin with small steps: a question, a conversation, a first project.</p>
        <a href="#admissions" className="inline-flex items-center gap-2 self-start text-sm font-extrabold text-orange transition hover:gap-3">Find your next step <ArrowRight size={16}/></a>
      </div>
    </div>
  </section>
}

function Community() {
  return <section id="community" className="overflow-hidden bg-orange text-ink">
    <div className="container-wide grid min-h-[250px] gap-7 py-10 md:grid-cols-[1fr_.8fr_.8fr] md:items-center md:py-0">
      <div><div className="mb-4 text-[10px] font-extrabold uppercase tracking-[.22em]">Better, together</div><h2 className="section-title text-5xl sm:text-6xl">A community<br/>of bold creatives.</h2></div>
      <div><p className="max-w-sm text-sm leading-relaxed text-black/75">A place where curious minds, diverse perspectives and creative disciplines come together to shape a more imaginative world.</p><a href="#admissions" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold">Find your people <ArrowRight size={16}/></a></div>
      <div className="relative hidden h-[210px] self-end md:block"><Photo className="rounded-t-[150px] object-cover" src={photo.community} alt="Students collaborating around a table"/></div>
    </div>
  </section>
}

function Learning() {
  const perks = [
    [Box,'Studios that inspire','Purpose-built studios, maker spaces and labs for hands-on discovery.'],
    [UsersRound,'Industry connected','Learn from practitioners and collaborate with creative teams.'],
    [Zap,'Ideas into impact','Turn your ideas into real projects that make a difference.'],
  ]
  return <section className="container-wide py-16 sm:py-20">
    <div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr] lg:items-center">
      <div><div className="eyebrow mb-4">Learn by doing</div><h2 className="section-title text-5xl sm:text-6xl">Learn<br/>by making.</h2><p className="mt-5 max-w-sm text-sm leading-[1.8] text-[#62676a]">Ideas move from concept to creation here. Work on real projects, collaborate across disciplines and build a portfolio that matters.</p><a href="#programs" className="orange-button mt-6">Discover our approach <ArrowRight size={15}/></a></div>
      <div className="group relative h-[300px] overflow-hidden rounded-xl sm:h-[390px]"><Photo src={photo.studio} alt="Students working together in a creative studio"/><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"/><a href="#admissions" className="absolute inset-0 flex items-center justify-center" aria-label="Explore the campus"><span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink shadow-xl transition group-hover:scale-110"><Play size={19} fill="currentColor"/></span></a><div className="absolute bottom-5 left-5 text-white"><div className="text-sm font-extrabold">A day inside Aurelia</div><div className="mt-1 text-[10px] text-white/75">Where ideas become something real</div></div></div>
    </div>
    <div className="mt-12 grid gap-7 border-t border-black/10 pt-8 md:grid-cols-3">
      {perks.map(([Icon,title,desc]) => <div className="flex gap-4" key={title}><span className="text-orange"><Icon size={30} strokeWidth={1.6}/></span><div><h3 className="font-display text-base font-extrabold">{title}</h3><p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6b7072]">{desc}</p></div></div>)}
    </div>
  </section>
}


function CampusLife() {
  const items = [
    { title: 'Find your people', desc: 'Join clubs, build friendships and make the campus your own.', img: photo.community, label: '50+ student clubs' },
    { title: 'Make room to move', desc: 'Recharge with sports, wellness spaces and open-air campus life.', img: photo.atrium, label: 'A campus that moves' },
    { title: 'Create beyond class', desc: 'Exhibitions, showcases and events put your work in the world.', img: photo.studio, label: 'Always something happening' },
  ]
  return <section id="campus-life" className="bg-[#f7f3ee] py-16 sm:py-20">
    <div className="container-wide">
      <SectionHeading eyebrow="Beyond the classroom" title="A campus full of possibility" link="Explore campus life" href="#admissions"/>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, i) => <article key={item.title} className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
          <div className="image-wrap relative h-56"><Photo src={item.img} alt={item.title}/><span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider">{item.label}</span></div>
          <div className="p-5"><div className="mb-3 text-xs font-extrabold text-orange">0{i + 1} / CAMPUS LIFE</div><h3 className="font-display text-2xl font-extrabold tracking-tight">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#686d70]">{item.desc}</p><a href="#admissions" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold">Discover more <ArrowRight size={15} className="transition group-hover:translate-x-1"/></a></div>
        </article>)}
      </div>
    </div>
  </section>
}

function NewsEvents() {
  const news = [
    { date: '24 OCT', type: 'EVENT', title: 'Aurelia Creative Futures Week', desc: 'A week of talks, workshops and ideas in motion.', img: photo.studio },
    { date: '02 NOV', type: 'CAMPUS', title: 'Open Campus Experience', desc: 'Meet faculty, explore studios and find your next step.', img: photo.campus },
    { date: '12 NOV', type: 'STUDENT LIFE', title: 'Student Showcase Night', desc: 'Celebrate projects made by our next generation of creators.', img: photo.work1 },
  ]
  return <section id="news" className="container-wide py-20 sm:py-28">
    <SectionHeading eyebrow="What's happening" title="Notes from Aurelia" link="View all updates" href="#contact"/>
    <div className="grid gap-6 md:grid-cols-3">
      {news.map(n => <article key={n.title} className="news-card overflow-hidden rounded-2xl border border-black/[.07] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="image-wrap relative h-60 lg:h-72"><Photo src={n.img} alt={n.title}/><span className="absolute left-4 top-4 rounded-md bg-paper px-3 py-2 text-[10px] font-extrabold">{n.date}</span></div>
        <div className="flex min-h-[230px] flex-col p-6 lg:p-7"><div className="eyebrow !text-[10px]">{n.type}</div><h3 className="mt-3 font-display text-2xl font-extrabold leading-tight">{n.title}</h3><p className="mt-3 flex-1 text-base leading-relaxed text-[#686d70]">{n.desc}</p><a href="#admissions" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-orange">Read story <ArrowUpRight size={14}/></a></div>
      </article>)}
    </div>
  </section>
}

function StudentVoices() {
  const voices = [
    { quote: 'I came here with ideas and left with the confidence to actually build them. The studio culture changed how I think.', name: 'Riya Sharma', course: 'Design & Creative Arts', year: 'Class of 2026', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80' },
    { quote: 'Faculty push you to ask better questions. You learn by doing, sharing your work, and having the courage to try again.', name: 'Arjun Verma', course: 'Engineering & Technology', year: 'Class of 2025', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80' },
    { quote: 'There is always someone to collaborate with and a new opportunity to explore. It feels like a community that wants you to grow.', name: 'Sneha Khan', course: 'Business & Management', year: 'Class of 2026', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&q=80' },
  ]
  return <section id="student-voices" className="relative overflow-hidden bg-[#fff0e8] py-16 sm:py-20">
    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[48px] border-orange/10" />
    <div className="container-wide relative">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div><div className="eyebrow mb-3">Student voices · Real experiences</div><h2 className="section-title text-5xl sm:text-6xl">Made better,<br className="hidden sm:block"/> together<span className="text-orange">.</span></h2></div>
        <p className="max-w-md text-base leading-relaxed text-[#62676a]">Aurelia is more than a place to study. It’s where students find their people, test big ideas and discover what they’re capable of.</p>
      </div>
      <div className="mb-7 grid grid-cols-3 gap-3 rounded-xl bg-ink p-5 text-white sm:p-7">
        {[['92%','feel part of a community'],['40+','student-led clubs'],['1 goal','help you grow']].map(([n,l])=><div key={l} className="border-r border-white/15 pr-3 last:border-0"><div className="font-display text-2xl font-extrabold text-orange sm:text-3xl">{n}</div><p className="mt-1 text-xs leading-relaxed text-white/65 sm:text-sm">{l}</p></div>)}
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {voices.map((v, i) => <article key={v.name} className="group flex min-h-[300px] flex-col rounded-2xl border border-orange/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
          <div className="flex items-center justify-between"><span className="rounded-full bg-[#fff0e8] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-orange">Student story 0{i+1}</span><div className="text-sm tracking-[2px] text-orange">★★★★★</div></div>
          <div className="mt-5 font-display text-5xl leading-none text-orange">“</div><p className="mt-1 flex-1 text-base leading-[1.8] text-[#505659]">{v.quote}</p>
          <div className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5"><img src={v.img} alt={v.name} loading="lazy" className="h-14 w-14 rounded-full object-cover ring-2 ring-[#fff0e8]"/><div className="min-w-0"><div className="text-sm font-extrabold">{v.name}</div><div className="mt-1 text-xs text-[#777b7d]">{v.course}</div><div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-orange">{v.year}</div></div></div>
        </article>)}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-orange/15 bg-white/70 p-5"><p className="text-sm font-bold">Your story could be next.</p><a href="#admissions" className="inline-flex items-center gap-2 text-sm font-extrabold text-orange">Start your Aurelia journey <ArrowRight size={16}/></a></div>
    </div>
  </section>
}

function Futures() {
  const pathways = [
    { icon: Trophy, number: '01', title: 'Scholarships & support', text: 'Explore merit-based awards, financial guidance and the support available while you study.', action: 'Ask about scholarships', href: '#admissions' },
    { icon: BriefcaseBusiness, number: '02', title: 'Careers that keep growing', text: 'Build practical experience through career guidance, internships and industry-connected learning.', action: 'Talk to admissions', href: '#admissions' },
    { icon: UsersRound, number: '03', title: 'A lifelong alumni network', text: 'Stay connected to a community of curious people, mentors and future collaborators.', action: 'Meet the community', href: '#student-voices' },
  ]
  return <section id="careers" className="bg-[#182b32] py-16 text-white sm:py-24 lg:py-28">
    <div className="container-wide">
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
        <div><div className="eyebrow mb-4 !text-[#ffd166]">Beyond graduation</div><h2 className="section-title text-5xl sm:text-6xl xl:text-7xl">Your next chapter<br/>has room to grow<span className="text-[#ffd166]">.</span></h2></div>
        <p className="max-w-2xl text-base leading-[1.9] text-white/70 sm:text-lg">Aurelia is designed around more than a qualification. Find the guidance, opportunities and people that help you make your learning count long after the classroom.</p>
      </div>
      <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
        {pathways.map(({icon:Icon,number,title,text,action,href})=><article key={number} className="group rounded-2xl border border-white/15 bg-white/[.045] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#ffd166]/60 hover:bg-white/[.08] sm:p-8">
          <div className="flex items-center justify-between"><span className="text-xs font-extrabold tracking-[.2em] text-[#ffd166]">{number} / PATHWAYS</span><Icon size={25} className="text-[#ffd166] transition group-hover:scale-110"/></div>
          <h3 className="mt-9 font-display text-2xl font-extrabold sm:text-3xl">{title}</h3><p className="mt-4 min-h-20 text-sm leading-[1.8] text-white/65">{text}</p>
          <a href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#ffd166]">{action}<ArrowRight size={16} className="transition group-hover:translate-x-1"/></a>
        </article>)}
      </div>
      <p className="mt-6 text-xs text-white/45">Scholarship availability and career outcomes should be confirmed with the admissions team; details may vary by programme and intake.</p>
    </div>
  </section>
}

function Admissions({ onApply, onTour }) {
  const steps = [
    { number: '01', title: 'Tell us what inspires you', detail: 'Choose a programme that matches your curiosity.' },
    { number: '02', title: 'Meet your people', detail: 'Talk with our admissions team and explore your options.' },
    { number: '03', title: 'Make your next move', detail: 'Get clear guidance on the steps ahead.' },
  ]
  return <section id="admissions" className="admissions-section grid bg-[#f4eee7] lg:grid-cols-[1.02fr_.98fr]">
    <div className="admissions-photo relative min-h-[360px] overflow-hidden lg:min-h-[690px]">
      <Photo src={photo.atrium} alt="Sunlit university atrium with students" className="absolute inset-0"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#101619]/75 via-transparent to-[#101619]/5"/>
      <div className="absolute bottom-7 left-6 right-6 text-white sm:bottom-10 sm:left-10 sm:right-10">
        <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.18em] backdrop-blur">Your future starts with a visit</span>
        <p className="mt-4 max-w-lg font-display text-3xl font-extrabold leading-tight sm:text-4xl">See the spaces where your next big idea can take shape.</p>
      </div>
    </div>
    <div className="admissions-copy flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 lg:px-[clamp(2rem,5vw,6rem)] lg:py-16">
      <div className="eyebrow mb-4">Your next chapter</div>
      <h2 className="section-title text-5xl sm:text-6xl xl:text-7xl">Your ideas<br/>start here<span className="text-orange">.</span></h2>
      <p className="mt-5 max-w-xl text-base leading-[1.8] text-[#62676a] sm:text-lg">Bring your curiosity. Find your people. Build the future you want to see. Your Aurelia journey begins with one small step — and we’ll help you take it.</p>
      <div className="mt-7 flex flex-wrap gap-3"><button type="button" onClick={onApply} className="orange-button apply-button">Start your application <ArrowRight size={17}/></button><button type="button" onClick={onTour} className="outline-button">Book a campus tour <CalendarDays size={16}/></button></div>
      <div className="admissions-steps mt-9 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {steps.map(step => <div key={step.number} className="admissions-step rounded-xl border border-[#dcd3c9] bg-white/75 p-4 sm:p-4">
          <span className="font-display text-sm font-extrabold text-orange">{step.number}</span>
          <h3 className="mt-2 text-sm font-extrabold leading-snug text-[#101619]">{step.title}</h3>
          <p className="mt-2 text-xs leading-relaxed text-[#686d70]">{step.detail}</p>
        </div>)}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-[#777b7d]"><CheckCircle2 size={14} className="shrink-0 text-emerald-700"/> No payment required to enquire. Our team will guide you through the next steps.</p>
    </div>
  </section>
}

function CampusFacilities({ onTour }) {
  const facilities = [
    { icon: BookOpen, title: 'A library built for discovery', desc: 'Quiet study zones, collaborative tables and resources for your next big question.', img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85', tag: 'STUDY & RESEARCH' },
    { icon: Building2, title: 'Spaces to make things happen', desc: 'Flexible classrooms, project rooms and creative studios that make teamwork natural.', img: photo.studio, tag: 'LEARN BY DOING' },
    { icon: Dumbbell, title: 'A campus that moves with you', desc: 'Make room for wellbeing, recreation and time to reset between classes.', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85', tag: 'WELLBEING' },
  ]
  return <section id="campus-facilities" className="bg-white py-16 sm:py-20">
    <div className="container-wide">
      <SectionHeading eyebrow="Your campus, your way" title="Room to learn. Space to belong." link="Plan your visit" href="#admissions"/>
      <div className="grid gap-5 md:grid-cols-3">
        {facilities.map(({icon:Icon,title,desc,img,tag})=><article key={title} className="group overflow-hidden rounded-2xl border border-black/[.07] bg-[#fffdf9] transition hover:-translate-y-1 hover:shadow-soft"><div className="image-wrap relative h-56 sm:h-64"><Photo src={img} alt={title}/><span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-[10px] font-extrabold tracking-[.13em]">{tag}</span></div><div className="p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff0e8] text-orange"><Icon size={21}/></span><h3 className="mt-4 font-display text-2xl font-extrabold leading-tight">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[#686d70]">{desc}</p><button type="button" onClick={onTour} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-orange">See it for yourself <ArrowRight size={15}/></button></div></article>)}
      </div>
    </div>
  </section>
}

function ActionModal({ mode, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', program: 'Engineering & Technology', date: '', time: '11:00 AM', level: 'Undergraduate', message: '' })
  if (!mode) return null
  const isTour = mode === 'tour'
  const update = e => setForm(current => ({ ...current, [e.target.name]: e.target.value }))
  const submit = async e => {
    e.preventDefault(); setSaving(true); setError('')
    const apiBase = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api').replace(/\/$/, '')
    const payload = { kind: isTour ? 'tour' : 'application', name: form.name, email: form.email, phone: form.phone, program: form.program, level: form.level, preferred_date: form.date || null, preferred_time: form.time || '', message: form.message }
    try {
      const response = await fetch(`${apiBase}/leads/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) { const first = Object.values(data).flat()[0]; throw new Error(first || 'Could not submit your request. Please try again.') }
      setSubmitted(true)
    } catch (err) { setError(err.message || 'Could not reach the admissions server. Check that the backend is running.') }
    finally { setSaving(false) }
  }
  return <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="action-modal-title" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-paper shadow-2xl">
      <div className="flex items-start justify-between gap-4 bg-ink px-6 py-6 text-white sm:px-8"><div><div className="eyebrow !text-orange">Aurelia University</div><h2 id="action-modal-title" className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{isTour ? 'Plan your campus visit.' : 'Start your application.'}</h2><p className="mt-2 text-sm text-white/65">{isTour ? 'Choose a day and time that works for you.' : 'Tell us a little about yourself and your study interests.'}</p></div><button type="button" onClick={onClose} aria-label="Close form" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 hover:bg-white/10"><X size={20}/></button></div>
      {submitted ? <div className="px-6 py-12 text-center sm:px-10"><span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle2 size={32}/></span><h3 className="mt-5 font-display text-3xl font-extrabold">{isTour ? 'Tour request saved!' : 'Application enquiry saved!'}</h3><p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#62676a]">Your request has been saved. The admissions team can review it in the admin portal. This demo does not send an email confirmation.</p><button type="button" onClick={onClose} className="orange-button mt-6">Done <ArrowRight size={15}/></button></div> : <form onSubmit={submit} className="grid gap-4 px-6 py-6 sm:grid-cols-2 sm:px-8 sm:py-8">
        <label className="block text-sm font-bold">Full name<input required name="name" value={form.name} onChange={update} placeholder="Your full name" autoComplete="name" className="form-field mt-2"/></label>
        <label className="block text-sm font-bold">Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" className="form-field mt-2"/></label>
        <label className="block text-sm font-bold">Phone number<input required type="tel" name="phone" value={form.phone} onChange={update} placeholder="+91 98765 43210" autoComplete="tel" pattern="[+0-9() -]{8,18}" className="form-field mt-2"/></label>
        <label className="block text-sm font-bold">Program of interest<select name="program" value={form.program} onChange={update} className="form-field mt-2">{programs.map(x=><option key={x.title}>{x.title}</option>)}</select></label>
        {isTour ? <><label className="block text-sm font-bold">Preferred visit date<input required type="date" name="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={update} className="form-field mt-2"/></label><label className="block text-sm font-bold">Preferred time<select name="time" value={form.time} onChange={update} className="form-field mt-2">{['10:00 AM','11:00 AM','12:00 PM','02:00 PM','03:00 PM','04:00 PM'].map(t=><option key={t}>{t}</option>)}</select></label></> : <label className="block text-sm font-bold">Study level<select name="level" value={form.level} onChange={update} className="form-field mt-2"><option>Undergraduate</option><option>Postgraduate</option><option>Short course</option></select></label>}
        <label className="block text-sm font-bold sm:col-span-2">{isTour ? 'Anything we should know? (optional)' : 'Questions or notes (optional)'}<textarea name="message" value={form.message} onChange={update} rows="3" placeholder={isTour ? 'Visitors joining you, accessibility needs…' : 'Tell us about your interests…'} className="form-field mt-2 resize-y"/></label>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">{error && <p role="alert" className="w-full rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}<p className="flex items-center gap-2 text-xs text-[#777b7d]"><Clock3 size={14}/> Takes about 1 minute</p><button type="submit" disabled={saving} className="orange-button disabled:cursor-wait disabled:opacity-60">{saving ? 'Sending…' : isTour ? 'Request campus tour' : 'Send application enquiry'} <ArrowRight size={15}/></button></div>
      </form>}
    </div>
  </div>
}

function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const submit = async e => { e.preventDefault(); setMessage(''); const apiBase = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api').replace(/\/$/, ''); try { const response = await fetch(`${apiBase}/newsletter/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(Object.values(data).flat()[0] || 'Subscription failed. Please try again.'); setMessage('You’re subscribed. Thanks for staying in the loop!'); setEmail(''); } catch (err) { setMessage(err.message || 'Could not connect to the newsletter service.'); } }
  return <footer id="contact" className="site-footer bg-[#101619] text-white">
    <div className="footer-callout">
      <div className="container-wide flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10">
        <div><div className="eyebrow !text-[#ffd166]">Curiosity looks good on you</div><h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">Ready to make something matter?</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">Explore your options, meet the community and find the place where your ideas can grow.</p></div>
        <button type="button" onClick={() => document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' })} className="footer-cta inline-flex shrink-0 items-center justify-center gap-3 rounded-lg px-5 py-4 text-sm font-extrabold">Explore admissions <ArrowRight size={17}/></button>
      </div>
    </div>
    <div className="container-wide grid gap-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.25fr_.8fr_.9fr_1.2fr] lg:gap-12">
      <div className="footer-brand-col"><Brand/><p className="mt-5 max-w-xs text-sm leading-[1.8] text-white/60">A university for the next generation of curious thinkers, makers and change-makers. Learn boldly, create generously, and shape what comes next.</p><div className="mt-6 flex gap-3">{[[Instagram,'Instagram'],[Linkedin,'LinkedIn'],[Youtube,'YouTube']].map(([Icon,label])=><a key={label} href="#contact" aria-label={label} className="rounded-full border border-white/20 p-3 text-white/75 transition hover:border-[#ffd166] hover:text-[#ffd166]"><Icon size={17}/></a>)}</div></div>
      <div><h3 className="footer-heading mb-5">Explore</h3>{[['Our story','#about'],['Programs','#programs'],['Campus life','#campus-life'],['Admissions','#admissions']].map(([t,h])=><a key={t} href={h} className="footer-link mb-3 block text-sm text-white/60 transition hover:text-[#ffd166]">{t}</a>)}</div>
      <div><h3 className="footer-heading mb-5">Student resources</h3>{[['Student portal','/portal'],['Scholarships','#careers'],['Careers & alumni','#careers'],['Library','#campus-facilities'],['Clubs & communities','#community']].map(([t,h])=><a key={t} href={h} className="footer-link mb-3 block text-sm text-white/60 transition hover:text-[#ffd166]">{t}</a>)}</div>
      <div className="footer-newsletter"><h3 className="footer-heading mb-4">Stay in the loop</h3><p className="mb-5 text-sm leading-[1.8] text-white/60">Fresh ideas, campus stories and upcoming events — straight to your inbox.</p><form onSubmit={submit} className="footer-email-form flex rounded-lg border border-white/20 bg-white/[.04] p-1.5 focus-within:border-[#ffd166]"><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" aria-label="Your email address" className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-white/35"/><button type="submit" className="rounded-md bg-[#ff4d1c] px-4 text-white transition hover:bg-[#e83b0e]" aria-label="Subscribe"><ArrowRight size={18}/></button></form>{message && <p role="status" className="mt-3 text-xs text-[#ffd166]">{message}</p>}<div className="mt-6 space-y-3 text-sm leading-relaxed text-white/60"><p className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-[#ffd166]"/><span>Knowledge Park, Lucknow, India</span></p><p className="flex items-start gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-[#ffd166]"/><span>hello@aureliauniversity.edu.in</span></p><p className="flex items-start gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-[#ffd166]"/><span>+91 522 123 4567</span></p></div></div>
    </div>
    <div className="border-t border-white/10"><div className="container-wide flex flex-col gap-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 Aurelia University. All rights reserved.</span><div className="flex flex-wrap gap-x-6 gap-y-2"><a href="#contact" className="transition hover:text-white">Privacy</a><a href="#contact" className="transition hover:text-white">Terms</a><a href="#home" className="transition hover:text-[#ffd166]">Back to top ↑</a></div></div></div>
  </footer>
}
function App() {
  const [modal, setModal] = useState(null)
  useEffect(() => {
    const targets = document.querySelectorAll('main > section, .program-card, .news-card, #student-voices article, #campus-facilities article, #careers article, .admissions-step, .about-value-card')
    targets.forEach((element) => element.classList.add('scroll-reveal'))
    if (!('IntersectionObserver' in window)) {
      targets.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    targets.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return <div className="overflow-hidden">
    <Header onApply={() => setModal('apply')}/>
    <main><Hero/><Programs/><About onTour={() => setModal('tour')}/><AboutDetails/><Community/><Learning/><CampusLife/><CampusFacilities onTour={() => setModal('tour')}/><NewsEvents/><StudentVoices/><Futures/><Admissions onApply={() => setModal('apply')} onTour={() => setModal('tour')}/></main>
    <Footer/>
    <ActionModal key={modal || 'closed'} mode={modal} onClose={() => setModal(null)}/>
    <a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-lg transition hover:bg-orange"><ArrowUp size={17}/></a>
  </div>
}
export default App
