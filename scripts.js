const colors = document.querySelectorAll('.color')

colors.forEach(color => {
    color.style.backgroundColor = color.getAttribute('data-color')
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
        homeColor = hColor.getAttribute('data-color')
        updateHomeBadge()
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
        awayColor = aColor.getAttribute('data-color')
        updateAwayBadge()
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

let oddGreen = "#195433"
let evenGreen = "#144e30"

let pitchColor = "#195433"

for(let i = 0; i < 30; i++){
    let line = document.createElementNS('http://www.w3.org/2000/svg','rect')
    line.setAttribute('x', String(i * 20))
    line.setAttribute('height', String(400))
    line.setAttribute('width', String(20))

    if(i % 2 === 0){
        continue
    }else{
        line.setAttribute('fill', evenGreen)
    }
    svg.prepend(line)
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

const homeFormationSelector = document.querySelector('.home-formation')

homeFormationSelector.addEventListener('change', e => {
    let homeSvgs = document.querySelectorAll('.homeSvg')
    homeSvgs.forEach(el => el.remove())
    let formation = e.currentTarget.value

    if(formation === '')return

    for(let i = 0; i <= 10; i++){
        let player
        let textNum = document.createElementNS('http://www.w3.org/2000/svg','text')
        textNum.innerHTML = String(i + 1)
        textNum.setAttribute('stroke',"white")
        textNum.setAttribute('fill',"white")
        textNum.classList.add('text-small', 'homeSvg')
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

        if(formation === '4-4-2'){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                }else if(i < 9){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 70))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 70) + 5))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 80))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 80 + 5))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
            }
        }else if(formation === "4-3-3"){
            if(i !== 0){
                if(i < 5){
                    player.setAttribute('cx',String(130))
                    player.setAttribute('cy',String((i * 82.5) - 10))
                    textNum.setAttribute('x',String(130 - 5))
                    textNum.setAttribute('y',String(((i * 82.5) - 10) + 5))
                }else if(i < 8){
                    player.setAttribute('cx',String(260))
                    player.setAttribute('cy',String(((i % 4) * 82.5) + 30))
                    textNum.setAttribute('x',String(260 - 5))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) + 30) + 5))
                }else{
                    player.setAttribute('cx',String(400))
                    player.setAttribute('cy',String((((i % 4) * 82.5) - 10) + 120))
                    textNum.setAttribute('x',String(400 - 7))
                    textNum.setAttribute('y',String((((i % 4) * 82.5) - 10) + 120 + 5))
                }

            }else{
                player.setAttribute('x',String(40))
                player.setAttribute('y',String(190))
                textNum.setAttribute('x',String(40 + 5))
                textNum.setAttribute('y',String(190 + 15))
            }
        }

        svg.appendChild(player)
        svg.appendChild(textNum)


    }
})