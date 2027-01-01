import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowRight, Music2, RotateCcw, X } from 'lucide-react'
import { content } from './content'

const chapters = ['The postcard', 'A soft landing', 'Little wishes', 'Small notes', 'Our friendship', 'A fresh start']
const flakes = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 37 + 8) % 100}%`, delay: `${-(i % 13) * 0.83}s`, duration: `${9 + (i % 8) * 1.7}s`, size: `${2 + (i % 4)}px`, drift: `${((i * 19) % 70) - 35}px`,
}))
type Chapter = 0 | 1 | 2 | 3 | 4 | 5

export default function App() {
  const [chapter, setChapter] = useState<Chapter>(0)
  const [unlocked, setUnlocked] = useState(0)
  const [opened, setOpened] = useState(false)
  const [wish, setWish] = useState<number | null>(null)
  const [note, setNote] = useState<number | null>(null)
  const [moment, setMoment] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [music, setMusic] = useState(false)

  useEffect(() => {
    const saved = Number(localStorage.getItem('new-year-friend-progress') || 0)
    if (saved > 0 && saved < chapters.length) { setUnlocked(saved); setChapter(saved as Chapter) }
  }, [])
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
    const audio = new AudioCtor()
    void audio.resume()
    const master = audio.createGain(); master.gain.value = 0.014; master.connect(audio.destination)
    const tones = [146.83, 220, 293.66].map((frequency, index) => {
      const oscillator = audio.createOscillator(); const volume = audio.createGain()
      oscillator.type = index === 0 ? 'sine' : 'triangle'; oscillator.frequency.value = frequency; volume.gain.value = index === 0 ? 0.55 : 0.16
      oscillator.connect(volume); volume.connect(master); oscillator.start(); return oscillator
    })
    return () => { tones.forEach(tone => tone.stop()); void audio.close() }
  }, [music])

  const go = (next: Chapter) => {
    setChapter(next)
    setUnlocked(previous => { const value = Math.max(previous, next); localStorage.setItem('new-year-friend-progress', String(value)); return value })
    setWish(null); setNote(null); setMoment(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const next = () => go(Math.min(chapter + 1, 5) as Chapter)
  const replay = () => {
    localStorage.removeItem('new-year-friend-progress'); setChapter(0); setUnlocked(0); setOpened(false); setWish(null); setNote(null); setMoment(null); setRevealed(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <MotionConfig reducedMotion="user"><main className="new-year-app">
    <div className="winter-sky" aria-hidden="true">
      <div className="sky-glow glow-left"/><div className="sky-glow glow-right"/><div className="winter-moon"/>
      {flakes.map((flake, i) => <i key={i} className="snowflake" style={{ left: flake.left, animationDelay: flake.delay, animationDuration: flake.duration, width: flake.size, height: flake.size, '--drift': flake.drift } as React.CSSProperties}/>) }
      <div className="winter-ridge ridge-back"/><div className="winter-ridge ridge-front"/>
    </div>
    <header className="new-year-topbar">
      <button className="wordmark" onClick={replay} aria-label="Restart the New Year card"><span className="wordmark-mark">✳</span><span>{content.recipient}’s little New Year</span></button>
      <div className="topbar-tools"><span className="chapter-label">{chapters[chapter]}<small>{String(chapter + 1).padStart(2, '0')} / 06</small></span><button className={`music-toggle ${music ? 'playing' : ''}`} onClick={() => setMusic(!music)} aria-label={music ? 'Turn ambient music off' : 'Turn ambient music on'}><Music2 size={16}/><span>{music ? 'SOUND ON' : 'SOUND OFF'}</span></button></div>
    </header>
    <Progress chapter={chapter} unlocked={unlocked} go={go}/>
    <AnimatePresence mode="wait">
      <motion.section key={chapter} className={`chapter chapter-${chapter}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .48, ease: [.22, .61, .36, 1] }}>
        {chapter === 0 && <Cover opened={opened} onOpen={() => setOpened(true)} onNext={() => go(1)}/>}
        {chapter === 1 && <Landing onNext={next}/>}
        {chapter === 2 && <Wishes selected={wish} setSelected={setWish} onNext={next}/>}
        {chapter === 3 && <Notes selected={note} setSelected={setNote} onNext={next}/>}
        {chapter === 4 && <Friendship selected={moment} setSelected={setMoment} onNext={next}/>}
        {chapter === 5 && <Finale revealed={revealed} setRevealed={setRevealed} replay={replay}/>}
      </motion.section>
    </AnimatePresence>
    <footer className="new-year-footer"><span>from your friend, {content.sender}</span><span>✧</span><span>for {content.recipient}, always in your corner</span></footer>
  </main></MotionConfig>
}

function Progress({ chapter, unlocked, go }: { chapter: number; unlocked: number; go: (next: Chapter) => void }) {
  return <nav className="chapter-progress" aria-label="New Year card chapters">{chapters.map((title, index) => <button key={title} className={`chapter-stop ${chapter === index ? 'current' : ''} ${index <= unlocked ? 'available' : ''}`} onClick={() => index <= unlocked && go(index as Chapter)} aria-label={`${title}${index > unlocked ? ', locked' : ''}`} disabled={index > unlocked}><span/><small>{title}</small></button>)}</nav>
}
function Ornament({ children }: { children: React.ReactNode }) { return <div className="page-ornament"><i/> {children} <i/></div> }
function NextButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) { return <button className="next-button" onClick={onClick}>{children}<ArrowRight size={16}/></button> }

function Cover({ opened, onOpen, onNext }: { opened: boolean; onOpen: () => void; onNext: () => void }) {
  return <div className="cover-page">
    <Ornament>POSTMARKED AT MIDNIGHT</Ornament>
    <h1>A little light<br/><em>for the year ahead.</em></h1>
    <p className="cover-intro">A New Year note for {content.recipient}, from the friend who’s glad you’re here.</p>
    <button className={`postcard ${opened ? 'unfolded' : ''}`} onClick={opened ? onNext : onOpen} aria-label={opened ? 'Continue into the New Year card' : 'Open the New Year postcard'}>
      <span className="postcard-back"><span>{content.year}</span><i>✳</i><small>one page at a time</small></span>
      <span className="postcard-face"><span className="postcard-stamp">A<br/>NEW<br/>YEAR</span><span className="postcard-stars">✧　✦　✧</span><span className="postcard-title">For {content.recipient}</span><span className="postcard-subtitle">a small wish for softer days</span><span className="postcard-seal">✳</span></span>
    </button>
    <AnimatePresence mode="wait">{opened ? <motion.div className="cover-unsealed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><p>Nothing to prove tonight. Just turn the page.</p><NextButton onClick={onNext}>Open your New Year note</NextButton></motion.div> : <p className="tap-hint"><span/>tap to open<span/></p>}</AnimatePresence>
  </div>
}

function Landing({ onNext }: { onNext: () => void }) {
  return <article className="message-page">
    <Ornament>A NOTE FOR RIGHT NOW</Ornament>
    <div className="message-snowglobe" aria-hidden="true"><div className="globe-halo"/><span className="globe-spark spark-one">✳</span><span className="globe-spark spark-two">✦</span><span className="globe-spark spark-three">✧</span><div className="tiny-lantern"><span/></div><div className="globe-base"/></div>
    <h2>You made it<br/><em>through 2026.</em></h2>
    <p className="message-copy">{content.intro}</p>
    <p className="quiet-aside">You don’t have to solve the whole year tonight. Just take the next small step, whenever you’re ready.</p>
    <NextButton onClick={onNext}>A few wishes for you</NextButton>
  </article>
}

function Wishes({ selected, setSelected, onNext }: { selected: number | null; setSelected: (value: number | null) => void; onNext: () => void }) {
  const positions = [['50%', '4%'], ['76%', '15%'], ['91%', '43%'], ['76%', '72%'], ['50%', '88%'], ['24%', '72%'], ['9%', '43%'], ['24%', '15%']]
  return <section className="wish-page">
    <Ornament>SMALL THINGS I HOPE FIND YOU</Ornament>
    <h2>May 2027 bring<br/><em>a little more of this.</em></h2>
    <p className="page-subtitle">Pick a little light. Keep any wish you need.</p>
    <div className="wish-orbit"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 7 L76 16 L91 43 L76 72 L50 89 L24 72 L9 43 L24 16 Z"/></svg>{content.wishes.map((item, index) => <button key={item.title} className={`wish-star ${selected === index ? 'chosen' : ''}`} style={{ left: positions[index][0], top: positions[index][1] }} onClick={() => setSelected(selected === index ? null : index)} aria-label={`Wish: ${item.title}`}><span>✦</span><small>{String(index + 1).padStart(2, '0')}</small></button>)}</div>
    <AnimatePresence mode="wait">{selected === null ? <motion.p className="wish-caption" key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Eight small hopes, no pressure to do them all at once.</motion.p> : <motion.article className="wish-card" key={selected} initial={{ opacity: 0, y: 12, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}><small>A LITTLE WISH FOR YOU</small><h3>{content.wishes[selected].title}</h3><p>{content.wishes[selected].text}</p><button className="tiny-close" onClick={() => setSelected(null)} aria-label="Close wish"><X size={15}/></button></motion.article>}</AnimatePresence>
    <NextButton onClick={onNext}>A note from your friend</NextButton>
  </section>
}

function Notes({ selected, setSelected, onNext }: { selected: number | null; setSelected: (value: number | null) => void; onNext: () => void }) {
  return <section className="notes-page">
    <Ornament>OPEN WHENEVER YOU LIKE</Ornament><h2>Three small notes<br/><em>to keep nearby.</em></h2><p className="page-subtitle">No big advice. Just a friend in your corner.</p>
    <div className="note-grid">{content.notes.map((item, index) => <motion.button key={item.title} className="note-tile" onClick={() => setSelected(index)} initial={{ opacity: 0, y: 15, rotate: index === 1 ? 0 : index === 0 ? -1.5 : 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: index * .1, duration: .48 }}><span className="note-index">0{index + 1}</span><span className="note-mark">✳</span><strong>{item.title}</strong><small>{item.tag}</small><span className="note-open">open note <ArrowRight size={13}/></span></motion.button>)}</div>
    <NextButton onClick={onNext}>A little look back</NextButton>
    <AnimatePresence>{selected !== null && <motion.div className="note-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.article className="open-note" initial={{ y: 20, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: .97 }} onClick={event => event.stopPropagation()}><button className="note-close" onClick={() => setSelected(null)} aria-label="Close note"><X size={18}/></button><small>{content.notes[selected].tag}</small><h3>{content.notes[selected].title}</h3><div className="note-rule"/><p>{content.notes[selected].body}</p><span className="note-signoff">— {content.sender}</span></motion.article></motion.div>}</AnimatePresence>
  </section>
}

function Friendship({ selected, setSelected, onNext }: { selected: number | null; setSelected: (value: number | null) => void; onNext: () => void }) {
  const positions = [['11%', '43%'], ['31%', '12%'], ['52%', '38%'], ['77%', '14%'], ['89%', '61%'], ['58%', '84%']]
  return <section className="friendship-page">
    <Ornament>A LITTLE THREAD THROUGH THE INTERNET</Ornament><h2>Two years of<br/><em>finding each other here.</em></h2><p className="page-subtitle">Tap a light in our tiny corner of the internet.</p>
    <div className="friend-map"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M11 43 L31 12 L52 38 L77 14 L89 61 L58 84 L33 69 L11 43 M31 12 L33 69 M52 38 L58 84"/></svg>{content.moments.map((item, index) => <button key={item.title} className={`map-star ${selected === index ? 'selected' : ''}`} style={{ left: positions[index][0], top: positions[index][1] }} onClick={() => setSelected(selected === index ? null : index)} aria-label={`Friendship memory: ${item.title}`}><span>✦</span><small>{String(index + 1).padStart(2, '0')}</small></button>)}</div>
    <AnimatePresence mode="wait">{selected === null ? <p className="map-caption" key="empty">A friendship can travel a long way through a screen.</p> : <motion.article className="moment-card" key={selected} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><small>{content.moments[selected].date}</small><h3>{content.moments[selected].title}</h3><p>{content.moments[selected].text}</p><button className="tiny-close" onClick={() => setSelected(null)} aria-label="Close friendship memory"><X size={15}/></button></motion.article>}</AnimatePresence>
    <NextButton onClick={onNext}>Send the year ahead</NextButton>
  </section>
}

function Finale({ revealed, setRevealed, replay }: { revealed: boolean; setRevealed: (value: boolean) => void; replay: () => void }) {
  return <section className="final-page">
    <Ornament>WHEN THE CLOCK TURNS</Ornament>
    <AnimatePresence mode="wait">{!revealed ? <motion.div className="final-before" key="before" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}><div className="new-year-orb"><span>✳</span></div><h2>One last little wish<br/><em>for you, {content.recipient}.</em></h2><p className="page-subtitle">Ready to let the new year in?</p><button className="reveal-button" onClick={() => setRevealed(true)}>Open {content.year} <span>✦</span></button></motion.div> : <motion.div className="final-after" key="after" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }}><div className="new-year-orb celebrating"><span>{content.year}</span><i>✦</i><i>✧</i></div><p className="final-message">{content.finalMessage}</p><p className="final-line">“{content.finalLine}”</p><div className="final-flourish"><span/>✳<span/></div><p className="final-signoff">{content.closing}</p><p className="final-sender">{content.sender}</p><button className="replay-link" onClick={replay}><RotateCcw size={14}/> Read it again</button></motion.div>}</AnimatePresence>
  </section>
}
