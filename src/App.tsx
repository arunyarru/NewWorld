import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowDown, Heart, Music2, RotateCcw, Sparkles } from 'lucide-react'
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
  const [revealed, setRevealed] = useState(false)
  const [music, setMusic] = useState(false)
  useEffect(() => {
    if (!music) return
    const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return
    const audio = new AudioCtor(); void audio.resume()
    const master = audio.createGain(); master.gain.value = .012; master.connect(audio.destination)
    const tones = [174.61, 261.63, 349.23].map((frequency, index) => { const osc = audio.createOscillator(); const gain = audio.createGain(); osc.type = 'sine'; osc.frequency.value = frequency; gain.gain.value = index === 0 ? .52 : .14; osc.connect(gain); gain.connect(master); osc.start(); return osc })
    return () => { tones.forEach(tone => tone.stop()); void audio.close() }
  }, [music])
  const restart = () => { setAnimal(null); setWish(null); setRevealed(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const toWishes = () => document.getElementById('wishes')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return <MotionConfig reducedMotion="user"><main className={`new-year-app ${revealed ? 'is-celebrating' : ''}`}>
    <div className="winter-sky" aria-hidden="true"><div className="sky-glow glow-left"/><div className="sky-glow glow-right"/><div className="winter-moon"/>{snowfall.map((flake, i) => <i key={i} className="snowflake" style={{ left: flake.left, animationDelay: flake.delay, animationDuration: flake.duration, width: flake.size, height: flake.size, '--drift': flake.drift } as React.CSSProperties}/>)}<div className="winter-ridge ridge-back"/><div className="winter-ridge ridge-front"/></div>
    <header className="new-year-topbar"><button className="wordmark" onClick={restart} aria-label="Back to the top"><span className="wordmark-mark">✳</span><span>A little light for {content.year}</span></button><button className={`music-toggle ${music ? 'playing' : ''}`} onClick={() => setMusic(!music)} aria-label={music ? 'Turn ambient sound off' : 'Turn ambient sound on'}><Music2 size={16}/><span>{music ? 'SOUND ON' : 'SOUND OFF'}</span></button></header>

    <section className="new-year-hero">
      <div className="hero-fireworks" aria-hidden="true"><i className="firework firework-one"/><i className="firework firework-two"/><i className="firework firework-three"/><i className="firework firework-four"/></div>
      <motion.div className="hero-copy-wrap" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <div className="hero-kicker"><span/> A LITTLE NEW YEAR WISH <span/></div>
        <p className="hero-pretitle">For you, {content.recipient}.</p>
        <h1>Happy New Year,<br/><em>{content.recipient}.</em></h1>
        <p className="hero-description">May 2027 bring you more good days,<br/>more laughter, and lovely little surprises.</p>
      </motion.div>

      <motion.div className="critter-playground" initial={{ opacity: 0, scale: .94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .12, duration: .7 }} aria-label="A snowy playground where four little animals play">
        <div className="playground-sky"><div className="playground-moon"/><span className="play-star star-a">✦</span><span className="play-star star-b">✧</span><span className="play-star star-c">✦</span><span className="play-star star-d">✧</span></div>
        <div className="play-hill hill-one"/><div className="play-hill hill-two"/>
        <span className="play-ball">✹</span>
        {animals.map((creature, index) => <motion.button key={creature.name} className={`play-animal ${creature.color} ${animal === index ? 'animal-picked' : ''}`} onClick={() => setAnimal(animal === index ? null : index)} aria-label={`Meet ${creature.name}`} whileTap={{ scale: 1.16, rotate: 0 }} animate={{ y: [0, index % 2 ? -5 : -8, 0], x: [0, index % 2 ? -3 : 3, 0], rotate: [index % 2 ? 2 : -2, index % 2 ? -2 : 2, index % 2 ? 2 : -2] }} transition={{ duration: 2.1 + index * .35, repeat: Infinity, ease: 'easeInOut', delay: index * -.4 }}>
          <span className="animal-face">{creature.face}</span><span className="animal-name">{creature.name.split(' ')[0]}</span>
        </motion.button>)}
        <AnimatePresence>{animal !== null && <motion.div className="animal-bubble" key={animal} initial={{ opacity: 0, scale: .8, y: 5 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .8 }}><strong>{animals[animal].name}</strong><span>{animals[animal].line}</span></motion.div>}</AnimatePresence>
      <div className="playground-label"><span>VISALAKSHI’S HAPPY PLACE</span><span>tap a tiny pal</span></div>
      </motion.div>
      <button className="scroll-nudge" onClick={toWishes}>A small note for you <ArrowDown size={15}/></button>
    </section>

    <section className="gentle-note paper-section">
      <div className="section-stamp"><span>JUST<br/>FOR<br/>YOU</span><i>✳</i></div>
      <div className="section-kicker">A LITTLE WISH FOR YOUR YEAR</div>
      <h2>May 2027 feel<br/><em>lighter and brighter.</em></h2>
      <p>{content.intro}</p>
      <div className="note-divider"><span/>✧<span/></div>
      <p className="soft-line">Wishing you a year that gives you lots of little reasons to smile.</p>
    </section>

    <section id="wishes" className="wish-section">
      <div className="section-kicker light-kicker"><span>✦</span> LITTLE GOOD THINGS FOR 2027 <span>✦</span></div>
      <h2>May the year bring<br/><em>more room for good.</em></h2>
      <p className="section-lead">Tap any tiny lantern. Keep the wishes you need.</p>
      <div className="wish-grid">{content.wishes.map((item, index) => <motion.button key={item.title} className={`wish-tile ${wish === index ? 'wish-selected' : ''}`} onClick={() => setWish(wish === index ? null : index)} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: (index % 4) * .07, duration: .42 }}><span className="wish-icon">{['☾', '♡', '✳', '☀', '☁', '✦', '↗', '❋'][index]}</span><strong>{item.title}</strong><AnimatePresence>{wish === index && <motion.p initial={{ opacity: 0, height: 0, y: 4 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: 4 }}>{item.text}</motion.p>}</AnimatePresence></motion.button>)}</div>
    </section>

    <section className="year-end-section">
      <div className="year-end-glow"><Sparkles size={24}/></div>
      <div className="final-fireworks" aria-hidden="true"><i className="firework firework-one"/><i className="firework firework-two"/><i className="firework firework-three"/></div>
      {!revealed ? <><div className="section-kicker light-kicker">A FINAL LITTLE WISH</div><h2>Let’s leave a light<br/><em>on for 2027.</em></h2><p className="section-lead">Press when you’re ready. Absolutely no countdown required.</p><button className="year-reveal" onClick={() => setRevealed(true)}>Send a little hope <Sparkles size={16}/></button></> : <motion.div className="year-revealed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><div className="celebration-burst" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => { const angle = i * 11.25 * Math.PI / 180; return <i key={i} style={{ '--i': i, '--dx': `${Math.cos(angle) * 185}px`, '--dy': `${Math.sin(angle) * 155}px` } as React.CSSProperties}>✦</i> })}</div><div className="big-year">{content.year}</div><p className="final-message">{content.finalMessage}</p><p className="final-line">“{content.finalLine}”</p><p className="final-signoff">{content.closing}</p><p className="final-sender">{content.sender} <Heart size={16} fill="currentColor"/></p></motion.div>}
      <button className="start-over" onClick={restart}><RotateCcw size={13}/> Start over</button>
    </section>

    <footer className="new-year-footer"><span>with a big New Year smile from Arun</span><span>✧</span><span>Happy 2027, {content.recipient}</span></footer>
  </main></MotionConfig>
}
