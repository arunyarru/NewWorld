import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Heart, Music2, RotateCcw, X } from 'lucide-react'
import { content } from './content'

const sections = ['Owl Post', 'Birthday', 'Her Magic', 'Letters', 'Our Story', 'Birthday Wish']
const stars = Array.from({length: 34}, (_, i) => ({ left: `${(i * 47 + 9) % 100}%`, top: `${(i * 71 + 5) % 100}%`, delay: `${(i % 9) * -.6}s`, size: i % 5 === 0 ? '3px' : '2px' }))
type Screen = 0 | 1 | 2 | 3 | 4 | 5

export default function App() {
  const [screen, setScreen] = useState<Screen>(0)
  const [opened, setOpened] = useState(false)
  const [reason, setReason] = useState<number | null>(null)
  const [letter, setLetter] = useState<number | null>(null)
  const [memory, setMemory] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [music, setMusic] = useState(false)
  const [unlocked, setUnlocked] = useState(0)

  useEffect(() => {
    const saved = Number(localStorage.getItem('birthday-sister-progress') || '0')
    if (saved > 0 && saved <= 5) { setUnlocked(saved); setScreen(saved as Screen) }
  }, [])
  useEffect(() => {
    if (!music) return
    const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return
    const context = new AudioCtor()
    void context.resume()
    const gain = context.createGain()
    gain.gain.value = 0.018
    gain.connect(context.destination)
    const tones = [110, 164.81, 220].map((frequency, index) => {
      const oscillator = context.createOscillator()
      const toneGain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      toneGain.gain.value = index === 0 ? 0.65 : 0.23
      oscillator.connect(toneGain); toneGain.connect(gain); oscillator.start()
      return oscillator
    })
    return () => { tones.forEach(tone => tone.stop()); void context.close() }
  }, [music])
  const go = (next: Screen) => {
    setScreen(next); setUnlocked(p => { const value = Math.max(p, next); localStorage.setItem('birthday-sister-progress', String(value)); return value })
    setReason(null); setLetter(null); setMemory(null)
    window.scrollTo({top: 0, behavior: 'smooth'})
  }
  const replay = () => { localStorage.removeItem('birthday-sister-progress'); setUnlocked(0); setScreen(0); setOpened(false); setRevealed(false); setReason(null); setLetter(null); setMemory(null) }
  const next = () => go(Math.min(screen + 1, 5) as Screen)

  return <MotionConfig reducedMotion="user"><main className="universe">
    <div className="sky" aria-hidden="true">{stars.map((s,i)=><i key={i} className="speck" style={{left:s.left,top:s.top,animationDelay:s.delay,width:s.size,height:s.size}} />)}<div className="nebula nebula-one"/><div className="nebula nebula-two"/></div>
    <header className="topbar">
      <button className="brand" onClick={replay} aria-label="Replay the birthday card"><span className="brand-mark"><BookOpen size={16}/></span><span>Birthday Owl Post</span></button>
      <div className="top-actions"><span className="journey-label">{sections[screen]} <span className="journey-count">{String(screen + 1).padStart(2,'0')} / 06</span></span><button className={`icon-button ${music?'is-on':''}`} aria-label={music?'Turn music off':'Turn music on'} title={music?'Music on':'Music off'} onClick={()=>setMusic(!music)}><Music2 size={17}/><span className="music-state">{music?'ON':'OFF'}</span></button></div>
    </header>
    <Progress screen={screen} unlocked={unlocked} go={go}/>
    <AnimatePresence mode="wait">
      <motion.section key={screen} className={`screen screen-${screen}`} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.48,ease:[.22,.61,.36,1]}}>
        {screen===0 && <Envelope opened={opened} onOpen={()=>setOpened(true)} onEnter={()=>go(1)}/>}
        {screen===1 && <Welcome onNext={next}/>}
        {screen===2 && <Adore selected={reason} setSelected={setReason} onNext={next}/>}
        {screen===3 && <Letters selected={letter} setSelected={setLetter} onNext={next}/>}
        {screen===4 && <Memories selected={memory} setSelected={setMemory} onNext={next}/>}
        {screen===5 && <Surprise revealed={revealed} setRevealed={setRevealed} replay={replay}/>}
      </motion.section>
    </AnimatePresence>
    <footer className="footer"><span>delivered with sibling-level affection</span><span className="footer-dot">✦</span><span>for {content.recipient}</span></footer>
  </main></MotionConfig>
}

function Progress({screen,unlocked,go}:{screen:number,unlocked:number,go:(n:Screen)=>void}) {return <nav className="progress" aria-label="Your journey">{sections.map((name,i)=><button key={name} className={`progress-step ${i===screen?'active':''} ${i<=unlocked?'unlocked':''}`} onClick={()=>i<=unlocked&&go(i as Screen)} aria-label={`${name}${i<=unlocked?'':' (locked)'}`} disabled={i>unlocked}><span className="progress-dot"/><span className="progress-name">{name}</span></button>)}</nav>}
function Eyebrow({children}:{children:React.ReactNode}) {return <div className="eyebrow"><span/> {children} <span/></div>}
function Button({children,onClick,secondary=false}:{children:React.ReactNode,onClick:()=>void,secondary?:boolean}) {return <button className={`cta ${secondary?'secondary':''}`} onClick={onClick}>{children}<ArrowRight size={16}/></button>}

function Envelope({opened,onOpen,onEnter}:{opened:boolean,onOpen:()=>void,onEnter:()=>void}) {return <div className="hero envelope-hero">
  <Eyebrow>an enchanted birthday edition</Eyebrow><h1 className="hero-title">A storybook made<br/><em>especially for Hastee.</em></h1><p className="hero-copy">Some birthdays deserve more than a message.<br/><span>Your next chapter is waiting inside.</span></p>
  <div className="book-wrap">
    <button className={`birthday-book ${opened?'opened':''}`} onClick={opened?onEnter:onOpen} aria-label={opened?'Enter Hastee’s birthday story':'Open Hastee’s birthday storybook'}>
      <span className="book-pages page-back"/><span className="book-pages page-front"/>
      <span className="book-cover"><span className="cover-topline">A little book of birthday magic</span><span className="cover-sigil">✦</span><span className="cover-age">XIX</span><span className="cover-title">The marvelous<br/>mischief of Hastee</span><span className="cover-rule"/><span className="cover-byline">An honorary sister edition</span></span>
    </button>
  </div>
  <AnimatePresence>{opened?<motion.div className="reveal-note" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><p className="reveal-title">Happy 19th, Hastee—my honorary little sister!</p><Button onClick={onEnter}>Open your birthday magic</Button></motion.div>:<p className="hint"><span className="hint-line"/> tap to open <span className="hint-line"/></p>}</AnimatePresence>
</div>}

function Welcome({onNext}:{onNext:()=>void}) {return <div className="hero welcome-hero"><div className="moon-orbit"><div className="moon"/><span className="orbit-star star-a">✦</span><span className="orbit-star star-b">✧</span><span className="orbit-star star-c">✦</span></div><Eyebrow>level {content.age} · birthday unlocked</Eyebrow><h1 className="hero-title welcome-title">Happy {content.age}th birthday,<br/><em>{content.recipient}!</em></h1><p className="name-script sibling-title">my honorary little sister</p><p className="hero-copy">Two years ago, we met online. Somehow you went from a name on a screen to family—and one of my favorite people.</p><Button onClick={onNext}>Let the birthday magic begin</Button><p className="micro-note">{content.intro}</p></div>}

function Adore({selected,setSelected,onNext}:{selected:number|null,setSelected:(n:number|null)=>void,onNext:()=>void}) {return <div className="section-wrap adore-wrap"><Eyebrow>birthday witch appreciation society</Eyebrow><h2 className="section-title">Things that make you<br/><em>legendary</em></h2><p className="section-copy">Tap a star. It contains a highly classified compliment.</p>
  <div className="star-field">{content.reasons.map((item,i)=>{const positions=[['50%','5%'],['75%','13%'],['91%','39%'],['75%','68%'],['50%','83%'],['24%','68%'],['9%','39%'],['26%','13%']];return <button key={item.title} className={`reason-star pos-${i} ${selected===i?'selected':''}`} style={{left:positions[i%8][0],top:positions[i%8][1]}} onClick={()=>setSelected(selected===i?null:i)} aria-label={`Read reason ${i+1}: ${item.title}`}><span className="star-core">✦</span><span className="star-label">{String(i+1).padStart(2,'0')}</span></button>})}<svg className="star-lines" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 L76 15 L91 40 L75 69 L50 84 L25 69 L9 40 L25 15 Z"/></svg></div>
  <AnimatePresence mode="wait">{selected!==null?<motion.article className="reason-card" key={selected} initial={{opacity:0,y:12,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8}}><span className="card-kicker">birthday compliment · {String(selected+1).padStart(2,'0')}</span><h3>{content.reasons[selected].title}</h3><p>“{content.reasons[selected].text}”</p><button className="close-inline" onClick={()=>setSelected(null)} aria-label="Close compliment"><X size={15}/></button></motion.article>:<div className="empty-card">Eight facts. Absolutely no exaggeration. Probably.</div>}</AnimatePresence>
  <Button onClick={onNext} secondary>Open your birthday letters</Button></div>}

function Letters({selected,setSelected,onNext}:{selected:number|null,setSelected:(n:number|null)=>void,onNext:()=>void}) {return <div className="section-wrap letters-wrap"><Eyebrow>sealed with birthday magic</Eyebrow><h2 className="section-title">A few words<br/><em>for your 19th</em></h2><p className="section-copy">Official notices from your online big bro.</p><div className="letters-grid">{content.letters.map((l,i)=><motion.button key={l.title} className="letter-card" onClick={()=>setSelected(i)} initial={{opacity:0,y:18,rotate:i===1?0:i===0?-2:2}} animate={{opacity:1,y:0,rotate:0}} transition={{delay:i*.12,duration:.58,ease:[.22,.61,.36,1]}}><span className="letter-number">0{i+1}</span><span className="paper-icon"><span/></span><span className="letter-card-title">{l.title}</span><span className="letter-card-tag">{l.tag}</span><span className="letter-open">Unseal <ArrowRight size={13}/></span></motion.button>)}</div><Button onClick={onNext} secondary>Revisit our story</Button>
  <AnimatePresence>{selected!==null&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><motion.article className="letter-modal" initial={{opacity:0,y:20,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:14,scale:.97}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close letter"><X size={18}/></button><span className="letter-modal-tag">{content.letters[selected].tag}</span><h3>{content.letters[selected].title}</h3><div className="paper-rule"/><p>{content.letters[selected].body}</p><span className="signed">Yours, {content.sender} <Heart size={13}/></span></motion.article></motion.div>}</AnimatePresence>
  </div>}

function Memories({selected,setSelected,onNext}:{selected:number|null,setSelected:(n:number|null)=>void,onNext:()=>void}) {return <div className="section-wrap memories-wrap"><Eyebrow>two years of unexpected magic</Eyebrow><h2 className="section-title">From online hello<br/>to <em>little sister</em></h2><p className="section-copy">A tiny timeline of how you became family.</p><div className="memory-scene"><svg className="memory-lines" viewBox="0 0 100 100" aria-hidden="true"><path d="M12 36 L34 13 L55 37 L81 18 L88 60 L61 83 L34 70 L12 36 M34 13 L34 70 M55 37 L61 83"/></svg>{content.memories.map((m,i)=>{const p=[['12%','36%'],['34%','13%'],['55%','37%'],['81%','18%'],['88%','60%'],['61%','83%']][i];return <button key={m.title} className={`memory-star ${selected===i?'selected':''}`} style={{left:p[0],top:p[1]}} onClick={()=>setSelected(selected===i?null:i)} aria-label={`Story moment: ${m.title}`}><span>✦</span><small>0{i+1}</small></button>})}</div>
  <AnimatePresence mode="wait">{selected!==null?<motion.article className="memory-card" key={selected} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}}><div className="memory-image">{content.memories[selected].image?<img src={content.memories[selected].image} alt={content.memories[selected].title}/>:<span className="photo-fallback"><Heart size={22}/><small>a moment to keep</small></span>}</div><div className="memory-content"><span className="card-kicker">{content.memories[selected].date}</span><h3>{content.memories[selected].title}</h3><p>{content.memories[selected].text}</p></div><button className="close-inline" onClick={()=>setSelected(null)} aria-label="Close story moment"><X size={15}/></button></motion.article>:<div className="memory-hint">Tap a star to travel through the timeline</div>}</AnimatePresence><Button onClick={onNext} secondary>See your birthday wish</Button></div>}

function Surprise({revealed,setRevealed,replay}:{revealed:boolean,setRevealed:(n:boolean)=>void,replay:()=>void}) {return <div className="hero surprise-hero"><Eyebrow>the birthday finale</Eyebrow><AnimatePresence mode="wait">{!revealed?<motion.div key="before" className="surprise-before" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,y:-10}}><div className="heart-aura"><Heart size={54}/><span>✦</span></div><h2 className="hero-title">One last birthday spell<br/><em>before the cake disappears...</em></h2><p className="hero-copy">No wand required. Probably.</p><Button onClick={()=>setRevealed(true)}>Cast the birthday wish</Button></motion.div>:<motion.div key="after" className="surprise-after" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8}}><div className="heart-aura glowing"><Heart size={61} fill="currentColor"/><span>✦</span><i>✧</i><div className="heart-sparkles" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i}>✦</span>)}</div></div><p className="final-message">{content.finalMessage}</p><p className="final-line">“{content.finalLine}”</p><div className="final-divider"><span/> <Heart size={13} fill="currentColor"/> <span/></div><p className="closing">{content.closing}</p><p className="signature">{content.sender}</p><p className="flirty-aside">P.S. I reserve the right to keep calling you a lovable idiot. <span>♡</span></p><button className="replay-button" onClick={replay}><RotateCcw size={14}/> Replay your birthday magic</button></motion.div>}</AnimatePresence></div>}
