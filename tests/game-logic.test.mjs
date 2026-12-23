import { test } from 'node:test'
import assert from 'node:assert/strict'
import { legalMove, shufflePairs, START, GOAL, SYMBOLS } from '../lib/game-logic.mjs'
test('rejects wraparound, obstacles, out-of-range and diagonal movement',()=>{
  for(const [from,to] of [[4,5],[0,1],[0,-1],[8,14],[24,25],[0,0],[0,7]]) assert.equal(legalMove(from,to), false)
})
test('logic circuit has a viable route',()=>{
  const queue=[START];const seen=new Set(queue)
  while(queue.length) { const here=queue.shift(); for(const there of [here-5,here-1,here+1,here+5]) if(legalMove(here,there)&&!seen.has(there)){seen.add(there);queue.push(there)} }
  assert.ok(seen.has(GOAL))
})
test('shuffled deck contains exactly two cards per term',()=>{
  const cards=shufflePairs(()=>0.42)
  assert.equal(cards.length,12)
  SYMBOLS.forEach(s=>assert.equal(cards.filter(c=>c===s).length,2))
})
