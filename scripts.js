const colors = document.querySelectorAll('.color')
const svgBg = document.querySelector('.svgBg')

colors.forEach(color => {
    color.style.backgroundColor = color.getAttribute('data-color')
})

let pitchColor = "#195433"
const pitchColors = document.querySelectorAll('.color.pitch')
const pitchColorPicker = document.querySelector('#pitchColorPicker')
pitchColors.forEach(pColor => {
    pColor.addEventListener('click', (e) => {
        pitchColors.forEach(pC => pC.classList.remove('selected'))
        pitchColor = pColor.getAttribute('data-color')
        svgBg.style.fill = pitchColor
        pColor.classList.add('selected')
    })
})
pitchColorPicker.addEventListener('input', e => {
    pitchColor = e.currentTarget.value
    pitchColors.forEach(pC => pC.classList.remove('selected'))
    svgBg.style.fill = pitchColor
})

let homeColor = "#D4422C"
const homeColors = document.querySelectorAll('.color.home')
const homeBadge = document.querySelector('.badge.home')
const updateHomeBadge = () => {
    homeBadge.style.color = homeColor
    homeBadge.style.borderColor = homeColor
}
homeColors.forEach(hColor => {
    hColor.addEventListener('click', () => {
        homeColors.forEach(hC => hC.classList.remove('selected'))
        homeColor = hColor.getAttribute('data-color')
        updateHomeBadge()
        updateHomeFormation()
        hColor.classList.add('selected')
    })
})

let awayColor = "#236DB2"
const awayColors = document.querySelectorAll('.color.away')
const awayBadge = document.querySelector('.badge.away')
const updateAwayBadge = () => {
    awayBadge.style.color = awayColor
    awayBadge.style.borderColor = awayColor
}
awayColors.forEach(aColor => {
    aColor.addEventListener('click', () => {
        awayColors.forEach(aC => aC.classList.remove('selected'))
        awayColor = aColor.getAttribute('data-color')
        updateAwayBadge()
        updateAwayFormation()
        aColor.classList.add('selected')
    })
})

const goalieColors = document.querySelectorAll('.color.goalie')
goalieColors.forEach(gColor => {
    gColor.addEventListener('click', () => {
        goalieColors.forEach(gC => gC.classList.remove('selected'))
        goalieColor = gColor.getAttribute('data-color')
        updateAwayFormation()
        updateHomeFormation()
        gColor.classList.add('selected')
    })
})

let theme = 'dark'
const toggleTheme = () => {
    if(theme === 'light'){
        theme = 'dark'
        document.body.classList.remove('light')
    }else{
        theme = 'light'
        document.body.classList.add('light')
    }
}

const svg = document.querySelector('svg')

for(let i = 0; i < 30; i++){
    let line = document.createElementNS('http://www.w3.org/2000/svg','rect')
    line.setAttribute('x', String(i * 20))
    line.setAttribute('height', String(400))
    line.setAttribute('width', String(20))

    if(i % 2 === 0){
        continue
    }else{
        line.setAttribute('fill', "rgba(0,0,0,.1)")
    }
    svg.insertBefore(line ,svg.children[1])
}

let activeTool = null

const footer = document.querySelector('footer')

const updateFooter = () => {
    if(!activeTool)return footer.innerHTML = `Tool: none - pick a tool to begin`
    footer.innerHTML = `Tool: ${activeTool}`
}

const pickTool = (e) => {
    let target = e.currentTarget
    activeTool = target.getAttribute('class')
    updateFooter()
}

const tools = document.querySelectorAll('.toolbar div')
tools.forEach(tool => {
    tool.addEventListener('click', pickTool)
})

let goalieColor = "#FF8F13"
let homeFormation = ""
const homeFormationSelector = document.querySelector('.home-formation')

homeFormationSelector.addEventListener('change', e => {
    let homeSvgs = document.querySelectorAll('.homeSvg')
    homeSvgs.forEach(el => el.remove())
    homeFormation = e.currentTarget.value
    updateHomeRoster()
    updateHomeFormation()
})

const updateHomeFormation = () => {
    document.querySelectorAll('.homeSvg').forEach(hS => hS.remove())
    if(homeFormation === '')return
    for(let i = 0; i <= 10; i++){
        let player

        let textNum = document.createElementNS('http://www.w3.org/2000/svg','text')
        textNum.innerHTML = String(i + 1)
        textNum.setAttribute('stroke',"white")
        textNum.setAttribute('fill',"white")
        textNum.classList.add('text-small', 'homeSvg')

        let textName = document.createElementNS('http://www.w3.org/2000/svg','text')
        textName.innerHTML = homePlayers[i]
        textName.setAttribute('stroke',"white")
        textName.setAttribute('fill',"white")
        textName.classList.add('text-name', 'homeSvg')

        if(i === 0){
            player = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
            player.setAttribute('rx',String(5))
            player.setAttribute('ry',String(5))
            player.setAttribute('fill', goalieColor)
            player.setAttribute('width',String(20))
            player.setAttribute('height',String(20))

        }else{
            player = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
            player.setAttribute('fill', homeColor)
            player.setAttribute('r', String(10))
        }
        player.classList.add('homeSvg')
        player.setAttribute('stroke',"white")

        if(homeFormation === '4-4-2'){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                    textName.setAttribute('x',String(130 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 10) + 20))
                }else if(i < 9){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 70))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 70) + 5))
                    textName.setAttribute('x',String(260 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) + 70) + 20))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 80))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 80 + 5))
                    textName.setAttribute('x',String(400 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 80 + 20))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(40))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(homeFormation === "4-3-3"){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                    textName.setAttribute('x',String(130 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 10) + 20))
                }else if(i < 8){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 30))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 30) + 5))
                    textName.setAttribute('x',String(260 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) + 30) + 20))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 120))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 120 + 5))
                    textName.setAttribute('x',String(400 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 120 + 20))

                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(40))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(homeFormation === "3-5-2"){
            if(i !== 0){
                if(i < 4){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) + 30))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) + 30) + 5))
                    textName.setAttribute('x',String(130 - 15))
                    textName.setAttribute('y',String(((i * 82.5) + 30) + 15))
                }else if(i < 9){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 5) * 82.5) + 35))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 5) * 82.5) + 35) + 5))
                    textName.setAttribute('x',String(260 - 15))
                    textName.setAttribute('y',String((((i % 5) * 82.5) + 35) + 20))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 90))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 90 + 5))
                    textName.setAttribute('x',String(400 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 90 + 20))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(40))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(homeFormation === "4-5-1"){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                    textName.setAttribute('x',String(130 - 10))
                    textName.setAttribute('y',String(((i * 82.5) - 10) + 20))
                }else if(i < 10){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 5) * 82.5) + 35))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 5) * 82.5) + 35) + 5))
                    textName.setAttribute('x',String(260 - 20))
                    textName.setAttribute('y',String((((i % 5) * 82.5) + 35) + 20))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 45))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 45 + 5))
                    textName.setAttribute('x',String(400 - 12))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 45 + 20))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(40))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(homeFormation === "3-4-3"){
            if(i !== 0){
                if(i < 4){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) + 30))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) + 30) + 5))
                    textName.setAttribute('x',String(130 - 15))
                    textName.setAttribute('y',String(((i * 82.5) + 30) + 15))
                }else if(i < 8){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 65))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 65) + 5))
                    textName.setAttribute('x',String(260 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) + 65) + 15))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 130))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 130 + 5))
                    textName.setAttribute('x',String(400 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 130 + 15))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(40))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(homeFormation === "5-3-2"){
            if(i !== 0){
                if(i < 6){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) - 50))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 50) + 5))
                    textName.setAttribute('x',String(130 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 50) + 15))
                }else if(i < 9){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 3) * 82.5) + 115))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 3) * 82.5) + 115) + 5))
                    textName.setAttribute('x',String(260 - 15))
                    textName.setAttribute('y',String((((i % 3) * 82.5) + 115) + 15))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 85))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 85 + 5))
                    textName.setAttribute('x',String(400 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 85 + 15))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(40))
                textName.setAttribute('y',String(190 + 30))
            }
        }

        svg.appendChild(player)
        svg.appendChild(textNum)
        svg.appendChild(textName)

    }
}

const awayFormationSelector = document.querySelector('.away-formation')
let awayFormation = ""
awayFormationSelector.addEventListener('change', e => {
    let awaySvgs = document.querySelectorAll('.awaySvg')
    awaySvgs.forEach(el => el.remove())
    awayFormation = e.currentTarget.value
    updateAwayFormation()
    updateAwayRoster()
})

const updateAwayFormation = () => {
    document.querySelectorAll('.awaySvg').forEach(aS => aS.remove())
    if(awayFormation === '')return

    for(let i = 0; i <= 10; i++){
        let player
        let textNum = document.createElementNS('http://www.w3.org/2000/svg','text')

        textNum.innerHTML = String(i + 1)
        textNum.setAttribute('stroke',"white")
        textNum.setAttribute('fill',"white")
        textNum.classList.add('text-small', 'awaySvg')

        let textName = document.createElementNS('http://www.w3.org/2000/svg','text')
        textName.innerHTML = awayPlayers[i]
        textName.setAttribute('stroke',"white")
        textName.setAttribute('fill',"white")
        textName.classList.add('text-name', 'awaySvg')

        if(i === 0){
            player = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
            player.setAttribute('rx',String(5))
            player.setAttribute('ry',String(5))
            player.setAttribute('fill', goalieColor)
            player.setAttribute('width',String(20))
            player.setAttribute('height',String(20))

        }else{
            player = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
            player.setAttribute('fill', awayColor)
            player.setAttribute('r', String(10))
        }
        player.classList.add('awaySvg')
        player.setAttribute('stroke',"white")

        if(awayFormation === '4-4-2'){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(470))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(470 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                    textName.setAttribute('x',String(470 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 10) + 15))
                }else if(i < 9){
                    player.setAttribute('cx',String(340))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 70))
                    textNum.setAttribute('x',String(340 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 70) + 5))
                    textName.setAttribute('x',String(340 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) + 70) + 15))
                }else{
                    player.setAttribute('cx',String(200))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 80))
                    textNum.setAttribute('x',String(200 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 80 + 5))
                    textName.setAttribute('x',String(200 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 80 + 15))
                }

            }else{
                player.setAttribute('x',String(540))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(540 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(540 - 15))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(awayFormation === "4-3-3"){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(470))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(470 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                    textName.setAttribute('x',String(470 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 10) + 15))
                }else if(i < 8){
                    player.setAttribute('cx',String(340))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 30))
                    textNum.setAttribute('x',String(340 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 30) + 5))
                    textName.setAttribute('x',String(340 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) + 30) + 15))
                }else{
                    player.setAttribute('cx',String(200))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 120))
                    textNum.setAttribute('x',String(200 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 120 + 5))
                    textName.setAttribute('x',String(200 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 120 + 15))
                }

            }else{
                player.setAttribute('x',String(540))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(540 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(540 - 15))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(awayFormation === "3-5-2"){
            if(i !== 0){
                if(i < 4){
                    player.setAttribute('cx',String(470))
                    player.setAttribute('cy',String((i * 82.5) + 30))
                    textNum.setAttribute('x',String(470 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) + 30) + 5))
                    textName.setAttribute('x',String(470 - 15))
                    textName.setAttribute('y',String(((i * 82.5) + 30) + 15))
                }else if(i < 9){
                    player.setAttribute('cx',String(340))
                    player.setAttribute('cy',String(((i % 5) * 82.5) + 35))
                    textNum.setAttribute('x',String(340 - 5))
                    textNum.setAttribute('y',String((((i % 5) * 82.5) + 35) + 5))
                    textName.setAttribute('x',String(340 - 15))
                    textName.setAttribute('y',String((((i % 5) * 82.5) + 35) + 15))
                }else{
                    player.setAttribute('cx',String(200))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 90))
                    textNum.setAttribute('x',String(200 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 90 + 5))
                    textName.setAttribute('x',String(200 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 90 + 15))
                }

            }else{
                player.setAttribute('x',String(540))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(540 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(540 - 15))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(awayFormation === "4-5-1"){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(470))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(470 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                    textName.setAttribute('x',String(470 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 10) + 15))
                }else if(i < 10){
                    player.setAttribute('cx',String(340))
                    player.setAttribute('cy',String(((i % 5) * 82.5) + 35))
                    textNum.setAttribute('x',String(340 - 5))
                    textNum.setAttribute('y',String((((i % 5) * 82.5) + 35) + 5))
                    textName.setAttribute('x',String(340 - 15))
                    textName.setAttribute('y',String((((i % 5) * 82.5) + 35) + 15))
                }else{
                    player.setAttribute('cx',String(200))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 45))
                    textNum.setAttribute('x',String(200 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 45 + 5))
                    textName.setAttribute('x',String(200 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 45 + 15))
                }

            }else{
                player.setAttribute('x',String(540))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(540 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(540 - 15))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(awayFormation === "3-4-3"){
            if(i !== 0){
                if(i < 4){
                    player.setAttribute('cx',String(470))
                    player.setAttribute('cy',String((i * 82.5) + 30))
                    textNum.setAttribute('x',String(470 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) + 30) + 5))
                    textName.setAttribute('x',String(470 - 15))
                    textName.setAttribute('y',String(((i * 82.5) + 30) + 15))
                }else if(i < 8){
                    player.setAttribute('cx',String(340))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 65))
                    textNum.setAttribute('x',String(340 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 65) + 5))
                    textName.setAttribute('x',String(340 - 15))
                    textName.setAttribute('y',String((((i % 4) * 82.5) + 65) + 15))
                }else{
                    player.setAttribute('cx',String(200))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 130))
                    textNum.setAttribute('x',String(200 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 130 + 5))
                    textName.setAttribute('x',String(200 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 130 + 15))
                }

            }else{
                player.setAttribute('x',String(540))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(540 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(540 - 15))
                textName.setAttribute('y',String(190 + 30))
            }
        }else if(awayFormation === "5-3-2"){
            if(i !== 0){
                if(i < 6){
                    player.setAttribute('cx',String(470))
                    player.setAttribute('cy',String((i * 82.5) - 50))
                    textNum.setAttribute('x',String(470 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 50) + 5))
                    textName.setAttribute('x',String(470 - 15))
                    textName.setAttribute('y',String(((i * 82.5) - 50) + 15))
                }else if(i < 9){
                    player.setAttribute('cx',String(340))
                    player.setAttribute('cy',String(((i % 3) * 82.5) + 115))
                    textNum.setAttribute('x',String(340 - 5))
                    textNum.setAttribute('y',String((((i % 3) * 82.5) + 115) + 5))
                    textName.setAttribute('x',String(340 - 15))
                    textName.setAttribute('y',String((((i % 3) * 82.5) + 115) + 15))
                }else{
                    player.setAttribute('cx',String(200))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 85))
                    textNum.setAttribute('x',String(200 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 85 + 5))
                    textName.setAttribute('x',String(200 - 17))
                    textName.setAttribute('y',String((((i % 4) * 82.5) - 10) + 85 + 15))
                }

            }else{
                player.setAttribute('x',String(540))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(540 + 5))
                textNum.setAttribute('y',String(190 + 15))
                textName.setAttribute('x',String(540 - 15))
                textName.setAttribute('y',String(190 + 30))
            }
        }

        svg.appendChild(player)
        svg.appendChild(textNum)
        svg.appendChild(textName)

    }
}

const homeRosterTab = document.querySelector('.tabcontent.home')
let defaultMsg = "<small>No players yet. Pick a formation above</small>"
let homePlayers = ["","","","","","","","","","",""]
const addToHomePlayerInputs = () => {
    const homePlayerInputs = document.querySelectorAll('.home-player-input')
    homePlayerInputs.forEach((hPI,i) => {
        hPI.addEventListener('input', () => {
            homePlayers[i] = hPI.value
            updateHomeFormation()
        })
    })
}
const updateHomeRoster = () => {
    homeRosterTab.innerHTML = ''
    if(homeFormation === "")return homeRosterTab.innerHTML = defaultMsg
    // homePlayers = ["","","","","","","","","","",""]
    homePlayers.forEach((player,i) => {
        const cardDiv = document.createElement('div')
        cardDiv.classList.add('card')
        cardDiv.innerHTML = `
            <div>${i + 1}</div>
            <div><input onchange="" type="text" data-idx="${i}" class="home-player-input" placeholder="Player name" value="${homePlayers[i]}"></div>
        `
        homeRosterTab.appendChild(cardDiv)

    })
    addToHomePlayerInputs()
}

const awayRosterTab = document.querySelector('.tabcontent.away')
let awayPlayers = ["","","","","","","","","","",""];
const addToAwayPlayerInputs = () => {
    const awayPlayerInputs = document.querySelectorAll('.away-player-input')
    awayPlayerInputs.forEach((hPI,i) => {
        hPI.addEventListener('input', () => {
            awayPlayers[i] = hPI.value
            updateAwayFormation()
        })
    })
}
const updateAwayRoster = () => {
    awayRosterTab.innerHTML = ''
    if(awayFormation === "")return awayRosterTab.innerHTML = defaultMsg
    // awayPlayers = ["","","","","","","","","","",""]
    awayPlayers.forEach((player,i) => {
        const cardDiv = document.createElement('div')
        cardDiv.classList.add('card')
        cardDiv.innerHTML = `
            <div>${i + 1}</div>
            <div><input type="text" data-idx="${i}" class="away-player-input" placeholder="Player name" value="${awayPlayers[i]}"></div>
        `
        awayRosterTab.appendChild(cardDiv)
    })
    addToAwayPlayerInputs()
}