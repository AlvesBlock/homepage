'use client'
import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, Cpu, Flag, Gamepad2, Grid3X3, RotateCcw, Zap } from 'lucide-react'
import type { Locale } from '@/lib/content'
import { BLOCKS, GOAL, START, legalMove, shufflePairs } from '@/lib/game-logic.mjs'

function Circuit({locale}: {locale: Locale}) {
  const t = (pt: string,en: string) => locale === 'pt' ? pt : en
  const [position, setPosition] = useState(START)
  const [moves, setMoves] = useState(0)
  const done = position === GOAL
  const move = (target: number) => {
    if (!done && legalMove(position,target)) { setPosition(target); setMoves(n=>n+1) }
  }
  const controls = [[-5, ArrowUp, t('Cima','Up')], [-1, ArrowLeft, t('Esquerda','Left')], [1, ArrowRight, t('Direita','Right')], [5, ArrowDown, t('Baixo','Down')]] as const
  return <article className="game-card">
    <div className="game-heading"><div className="game-icon"><Zap size={22}/></div><div><h3>{t('Circuito lógico','Logic Circuit')}</h3><p>{t('Encontre o caminho até o destino.','Find your way to the destination.')}</p></div><button className="icon-button game-reset" aria-label={t('Reiniciar circuito','Reset circuit')} title={t('Reiniciar','Reset')} onClick={()=>{setPosition(START);setMoves(0)}}><RotateCcw size={19}/></button></div>
    <div className="game-status"><span>{t('Movimentos','Moves')} <strong>{moves}</strong></span><span aria-live="polite" className={done ? 'game-won' : ''}>{done ? t('Circuito concluído!','Circuit completed!') : t('Em jogo','In progress')}</span></div>
    <div className="circuit-grid" tabIndex={0} role="group" aria-label={t('Tabuleiro do circuito','Circuit board')} onKeyDown={event => { const offsets: Record<string,number> = {ArrowUp:-5,ArrowDown:5,ArrowLeft:-1,ArrowRight:1}; if (event.key in offsets) {event.preventDefault();move(position + offsets[event.key])} }}>
      {Array.from({length:25},(_, i)=> <button type="button" key={i} aria-label={i === position ? t('Posição atual','Current position') : i === GOAL ? t('Destino','Goal') : BLOCKS.includes(i) ? t('Bloqueio','Blocked') : t('Casa','Tile')+' '+(i+1)} className={'circuit-cell'+(i===position?' current':'')+(BLOCKS.includes(i)?' blocked':'')+(i===GOAL?' goal':'')+(legalMove(position,i)&&!done?' reachable':'')} disabled={done || !legalMove(position,i)} onClick={()=>move(i)}>{i===position ? (done?<Check size={24}/>:<Cpu size={23}/>) : i===GOAL ? <Flag size={20}/> : BLOCKS.includes(i) ? <span className="block-pattern"/> : null}</button>)}
    </div>
    <div className="direction-row">{controls.map(([offset,Icon,label])=><button key={label} type="button" aria-label={label} className="direction-button" disabled={done||!legalMove(position,position+offset)} onClick={()=>move(position+offset)}><Icon size={18}/></button>)}</div>
    <p className="game-instruction">{t('Toque em uma casa adjacente, use os controles ou as setas do teclado com o tabuleiro em foco.','Tap an adjacent tile, use the controls, or press the arrow keys with the board focused.')}</p>
  </article>
}
function Memory({locale}: {locale: Locale}) {
  const t = (pt: string,en: string) => locale === 'pt'?pt:en
  const [deck,setDeck] = useState<string[]>([])
  const [open,setOpen] = useState<number[]>([])
  const [matches,setMatches] = useState<number[]>([])
  const [attempts,setAttempts] = useState(0)
  const completed = deck.length > 0 && matches.length === deck.length
  const start = () => { setDeck(shufflePairs());setOpen([]);setMatches([]);setAttempts(0) }
  useEffect(()=>{
    if(open.length!==2) return
    const [a,b]=open
    const equal = deck[a] === deck[b]
    const timer = window.setTimeout(()=>{
      if(equal) setMatches(prev=>[...prev,a,b])
      setOpen([])
    },equal?240:750)
    return ()=>window.clearTimeout(timer)
  },[open,deck])
  return <article className="game-card">
    <div className="game-heading"><div className="game-icon"><Grid3X3 size={22}/></div><div><h3>{t('Memória Tech','Tech Memory')}</h3><p>{t('Encontre os seis pares de tecnologia.','Find all six technology pairs.')}</p></div><button className="icon-button game-reset" aria-label={t('Reiniciar memória','Reset memory')} title={t('Reiniciar','Reset')} onClick={start}><RotateCcw size={19}/></button></div>
    <div className="game-status"><span>{t('Pares','Pairs')} <strong>{matches.length/2}/6</strong></span><span aria-live="polite" className={completed?'game-won':''}>{completed?t('Desafio concluído!','Challenge completed!'):t('Tentativas','Attempts')+' '+attempts}</span></div>
    {deck.length ? <div className="memory-grid">{deck.map((symbol,i)=>{
      const visible=open.includes(i)||matches.includes(i);const matched=matches.includes(i)
      return <button key={i} type="button" className={'memory-cell'+(visible?' flipped':'')+(matched?' matched':'')} disabled={matched||open.includes(i)||open.length>=2} aria-label={visible?symbol+(matched?t(', par encontrado',', matched'):''):t('Carta','Card')+' '+(i+1)} onClick={()=>{if(open.length===1)setAttempts(a=>a+1);setOpen(prev=>[...prev,i])}}>{visible?symbol:<span><Gamepad2 size={24}/></span>}</button>
    })}</div>:<div className="memory-start"><div className="memory-preview">{['API','SQL','GO','AI','RUST','WEB'].map((s,i)=><span key={s}>{i%2===0?s:'?'}</span>)}</div><button className="button" onClick={start}>{t('Iniciar jogo','Start game')} <ArrowRight size={18}/></button></div>}
    <p className="game-instruction">{t('Vire duas cartas por vez. Encontre os pares com o menor número de tentativas.','Flip two cards at a time. Match the pairs in as few attempts as possible.')}</p>
  </article>
}
// New original games may be added as isolated components in this registry.
const games = [{id:'logic-circuit',Component:Circuit},{id:'tech-memory',Component:Memory}]
export default function GameLab({locale}:{locale:Locale}){return <div className="games-grid">{games.map(({id,Component})=><Component key={id} locale={locale}/>)}</div>}
