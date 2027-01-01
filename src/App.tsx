import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowDown, Heart, Music2, RotateCcw, Sparkles, X } from 'lucide-react'
import { content } from './content'

const snowfall = Array.from({ length: 54 }, (_, i) => ({
  left: `${(i * 43 + 5) % 100}%`, delay: `${-(i % 17) * .92}s`, duration: `${10 + (i % 7) * 1.8}s`, size: `${2 + (i % 3)}px`, drift: `${((i * 23) % 82) - 41}px`,
}))
const animals = [
  { name: 'Pip the panda', face: '🐼', line: 'Official snack inspector.', color: 'panda' },
  { name: 'Miso the cat', face: '🐱', line: 'Here to sit on your worries.', color: 'cat' },
  { name: 'Bean the fox', face: '🦊', line: 'Expert in tiny adventures.', color: 'fox' },
  { name: 'Mochi the bunny', face: '🐰', line: 'Bringing one soft little hop.', color: 'bunny' },
]

export default function App() {
  const [animal, setAnimal] = useState<number | null>(null)
  const [wish, setWish] = useState<number | null>(null)
  const [note, setNote] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [music, setMusic] = useState(false)
  const finishRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (note === null) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setNote(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [note])
  useEffect(() => {
    if (!music) return
    const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return
    const audio = new AudioCtor(); void audio.resume()
    const master = audio.createGain(); master.gain.value = .012; master.connect(audio.destination)
    const tones = [174.61, 261.63, 349.23].map((frequency, index) => { const osc = audio.createOscillator(); const gain = audio.createGain(); osc.type = 'sine'; osc.frequency.value = frequency; gain.gain.value = index === 0 ? .52 : .14; osc.connect(gain); gain.connect(master); osc.start(); return osc })
    return () => { tones.forEach(tone => tone.stop()); void audio.close() }
  }, [music])
  const restart = () => { setAnimal(null); setWish(null); setNote(null); setRevealed(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const toWishes = () => document.getElementById('wishes')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return <MotionConfig reducedMotion="user"><main className="new-year-app">
    <div className="winter-sky" aria-hidden="true"><div className="sky-glow glow-left"/><div className="sky-glow glow-right"/><div className="winter-moon"/>{snowfall.map((flake, i) => <i key={i} className="snowflake" style={{ left: flake.left, animationDelay: flake.delay, animationDuration: flake.duration, width: flake.size, height: flake.size, '--drift': flake.drift } as React.CSSProperties}/>)}<div className="winter-ridge ridge-back"/><div className="winter-ridge ridge-front"/></div>
    <header className="new-year-topbar"><button className="wordmark" onClick={restart} aria-label="Back to the top"><span className="wordmark-mark">✳</span><span>A little light for {content.year}</span></button><button className={`music-toggle ${music ? 'playing' : ''}`} onClick={() => setMusic(!music)} aria-label={music ? 'Turn ambient sound off' : 'Turn ambient sound on'}><Music2 size={16}/><span>{music ? 'SOUND ON' : 'SOUND OFF'}</span></button></header>

    <section className="new-year-hero">
      <motion.div className="hero-copy-wrap" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <div className="hero-kicker"><span/> A FRIENDSHIP POSTCARD · JANUARY 1 <span/></div>
        <p className="hero-pretitle">Hey, {content.recipient}.</p>
        <h1>The year can<br/><em>be gentler.</em></h1>
        <p className="hero-description">A little New Year note from your friend, Arun.<br/>No resolutions. No pressure. Just a cozy minute for you.</p>
      </motion.div>

      <motion.div className="critter-playground" initial={{ opacity: 0, scale: .94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .12, duration: .7 }} aria-label="A snowy playground where four little animals play">
        <div className="playground-sky"><div className="playground-moon"/><span className="play-star star-a">✦</span><span className="play-star star-b">✧</span><span className="play-star star-c">✦</span><span className="play-star star-d">✧</span></div>
        <div className="play-hill hill-one"/><div className="play-hill hill-two"/>
        <motion.span className="play-ball" animate={{ x: [0, 90, 155, 240, 310, 370, 310, 240, 155, 90, 0], y: [0, -13, 0, -10, 0, -12, 0, -10, 0, -12, 0], rotate: [0, 180, 360, 540, 720, 900, 1080, 1260, 1440, 1620, 1800] }} transition={{ duration: 13, repeat: Infinity, ease: 'linear' }}>✹</motion.span>
        {animals.map((creature, index) => <motion.button key={creature.name} className={`play-animal ${creature.color} ${animal === index ? 'animal-picked' : ''}`} onClick={() => setAnimal(animal === index ? null : index)} aria-label={`Meet ${creature.name}`} animate={{ y: [0, index % 2 ? -5 : -8, 0], rotate: [index % 2 ? 2 : -2, index % 2 ? -2 : 2, index % 2 ? 2 : -2] }} transition={{ duration: 2.1 + index * .35, repeat: Infinity, ease: 'easeInOut', delay: index * -.4 }}>
          <span className="animal-face">{creature.face}</span><span className="animal-name">{creature.name.split(' ')[0]}</span>
        </motion.button>)}
        <AnimatePresence>{animal !== null && <motion.div className="animal-bubble" key={animal} initial={{ opacity: 0, scale: .8, y: 5 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .8 }}><strong>{animals[animal].name}</strong><span>{animals[animal].line}</span></motion.div>}</AnimatePresence>
        <div className="playground-label"><span>THE SMALL JOY ZONE</span><span>tap a tiny pal</span></div>
      </motion.div>
      <button className="scroll-nudge" onClick={toWishes}>A small note for you <ArrowDown size={15}/></button>
    </section>

    <section className="gentle-note paper-section">
      <div className="section-stamp"><span>JUST<br/>FOR<br/>YOU</span><i>✳</i></div>
      <div className="section-kicker">FIRST, A SMALL REMINDER</div>
      <h2>You made it here.<br/><em>That counts.</em></h2>
      <p>{content.intro}</p>
      <div className="note-divider"><span/>✧<span/></div>
      <p className="soft-line">You don’t have to feel magically fixed just because the calendar changed. We can start with a breath, a snack, and one okay-ish day.</p>
    </section>

    <section id="wishes" className="wish-section">
      <div className="section-kicker light-kicker"><span>✦</span> SOME LITTLE THINGS FOR 2027 <span>✦</span></div>
      <h2>May the year bring<br/><em>more room for good.</em></h2>
      <p className="section-lead">Tap any tiny lantern. Keep the wishes you need.</p>
      <div className="wish-grid">{content.wishes.map((item, index) => <motion.button key={item.title} className={`wish-tile ${wish === index ? 'wish-selected' : ''}`} onClick={() => setWish(wish === index ? null : index)} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: (index % 4) * .07, duration: .42 }}><span className="wish-icon">{['☾', '♡', '✳', '☀', '☁', '✦', '↗', '❋'][index]}</span><strong>{item.title}</strong><AnimatePresence>{wish === index && <motion.p initial={{ opacity: 0, height: 0, y: 4 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: 4 }}>{item.text}</motion.p>}</AnimatePresence></motion.button>)}</div>
    </section>

    <section className="friendship-section paper-section">
      <div className="section-kicker">OUR VERY ONLINE LITTLE STORY</div>
      <h2>Two years ago,<br/><em>we found each other.</em></h2>
      <p className="section-lead">One hello in a huge internet. Now I’m grateful you’re part of my life.</p>
      <div className="friendship-thread" aria-hidden="true"><span/><i>✳</i><span/><i>♡</i><span/><i>✦</i><span/></div>
      <div className="story-stack">{content.moments.slice(0, 3).map((item, index) => <button key={item.title} className={`story-slip slip-${index}`} onClick={() => setNote(index)}><span className="slip-date">{item.date}</span><strong>{item.title}</strong><span className="slip-arrow">↗</span></button>)}</div>
      <p className="friendship-aside">Still happy we crossed paths. Still here for the animal dispatches.</p>
    </section>

    <section ref={finishRef} className="year-end-section">
      <div className="year-end-glow"><Sparkles size={24}/></div>
      {!revealed ? <><div className="section-kicker light-kicker">A FINAL LITTLE WISH</div><h2>Let’s leave a light<br/><em>on for 2027.</em></h2><p className="section-lead">Press when you’re ready. Absolutely no countdown required.</p><button className="year-reveal" onClick={() => setRevealed(true)}>Send a little hope <Sparkles size={16}/></button></> : <motion.div className="year-revealed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><div className="celebration-burst" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => { const angle = i * 15 * Math.PI / 180; return <i key={i} style={{ '--i': i, '--dx': `${Math.cos(angle) * 185}px`, '--dy': `${Math.sin(angle) * 155}px` } as React.CSSProperties}>✦</i> })}</div><div className="big-year">{content.year}</div><p className="final-message">{content.finalMessage}</p><p className="final-line">“{content.finalLine}”</p><p className="final-signoff">{content.closing}</p><p className="final-sender">{content.sender} <Heart size={16} fill="currentColor"/></p></motion.div>}
      <button className="start-over" onClick={restart}><RotateCcw size={13}/> Start over</button>
    </section>

    <footer className="new-year-footer"><span>made with care by Arun</span><span>✧</span><span>a soft start, whenever you’re ready</span></footer>

    <AnimatePresence>{note !== null && <motion.div className="story-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setNote(null)}><motion.article className="story-modal" initial={{ y: 18, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 10, scale: .97 }} onClick={event => event.stopPropagation()}><button className="story-close" onClick={() => setNote(null)} aria-label="Close friendship note"><X size={18}/></button><span>{content.moments[note].date}</span><h3>{content.moments[note].title}</h3><p>{content.moments[note].text}</p></motion.article></motion.div>}</AnimatePresence>
  </main></MotionConfig>
}
