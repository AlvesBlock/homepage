import { test, expect } from '@playwright/test'

test('Portuguese portfolio loads and switches to English and dark mode', async({page})=>{
  const errors:string[]=[]; page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/')
  await expect(page.getByRole('heading',{level:1})).toHaveText('Tecnologia que resolve desafios reais.')
  await expect(page).toHaveTitle('Carlos Henrique Alves | Engenharia de Software')
  await expect(page.locator('link[rel=icon]')).toHaveAttribute('href','/favicon.png?v=2')
  expect((await page.request.get('/favicon.png?v=2')).ok()).toBe(true)
  await expect(page.getByRole('link',{name:'Google Play'}).first()).toHaveAttribute('href',/id=rio.gm.flor_de_maria/)
  await expect(page.locator('.game-card')).toHaveCount(2)
  await expect(page.locator('img').first()).toHaveJSProperty('complete',true)
  await page.getByRole('button',{name:'Alternar tema'}).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
  await page.getByRole('link',{name:'English version'}).click()
  await expect(page.locator('html')).toHaveAttribute('lang','en')
  await expect(page.getByRole('heading',{level:1})).toHaveText('Technology that solves real challenges.')
  await expect(page).toHaveTitle('Carlos Henrique Alves | Software Engineering')
  expect(errors).toEqual([])
})

test('logic circuit can be completed, then reset',async({page})=>{
  await page.goto('/')
  const moves=['Baixo','Baixo','Baixo','Direita','Direita','Baixo','Direita','Direita']
  for(const name of moves) await page.getByRole('button',{name,exact:true}).click()
  await expect(page.getByText('Circuito concluído!')).toBeVisible()
  await page.getByRole('button',{name:'Reiniciar circuito'}).click()
  await expect(page.locator('.game-card').first().locator('.game-status strong')).toHaveText('0')
})

test('memory starts, flips two cards, counts attempts and resets', async({page})=>{
  await page.goto('/')
  await page.getByRole('button',{name:'Iniciar jogo'}).click()
  await expect(page.locator('.memory-cell')).toHaveCount(12)
  await page.getByRole('button',{name:'Carta 1',exact:true}).click()
  await expect(page.locator('.memory-cell.flipped')).toHaveCount(1)
  await page.getByRole('button',{name:'Carta 2',exact:true}).click()
  await expect(page.getByText('Tentativas 1')).toBeVisible()
  await page.getByRole('button',{name:'Reiniciar memória'}).click()
  await expect(page.getByText('Tentativas 0')).toBeVisible()
  await expect(page.locator('.memory-cell.flipped')).toHaveCount(0)
})

test('mobile has no horizontal overflow and hero/references are visible',async({page})=>{
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  await expect(page.getByRole('heading',{level:1})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  await expect(page.getByRole('heading',{name:'Developer Lab'})).toBeVisible()
  await page.getByRole('link',{name:'English version'}).click()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})

test('responsive layouts remain readable in both languages and both themes', async({page})=>{
  for(const path of ['/','/en/']){
    await page.goto(path)
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:900})
      for(const theme of ['light','dark']){
        await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme)
        expect(await page.evaluate(()=>document.documentElement.scrollWidth), `${path} ${width}px ${theme}`).toBeLessThanOrEqual(width)
        await expect(page.getByRole('heading',{level:1})).toBeVisible()
        await expect(page.locator('.portrait-frame img')).toBeVisible()
        const headerContact=page.locator('.header-actions .button-small')
        const mobileContact=page.locator('.mobile-contact')
        if(width<=820){await expect(mobileContact).toBeVisible();await expect(headerContact).toBeHidden()}
        else{await expect(headerContact).toBeVisible();await expect(mobileContact).toBeHidden()}
      }
    }
  }
})
