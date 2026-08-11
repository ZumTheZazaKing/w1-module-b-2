const exportSvg= document.querySelector('.export-svg')
const exportPng = document.querySelector('.export-png')

exportSvg.addEventListener('click', ()=>{
    const clone = svg.cloneNode(true)

    const styles = document.createElementNS('http://www.w3.org/2000/svg', 'style')
    styles.textContent = `
        .text-small { font: italic 13px sans-serif; }
        .text-name { font: 8px sans-serif; stroke-width: 0.1; }
    `
    clone.appendChild(styles)

    const svgString = new XMLSerializer().serializeToString(clone)
    const blob = new Blob([svgString], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'export.svg'
    link.click()
    URL.revokeObjectURL(url)
})

exportPng.addEventListener('click', ()=>{
    const clone = svg.cloneNode(true)

    const styles = document.createElementNS('http://www.w3.org/2000/svg', 'style')
    styles.textContent = `
        .text-small { font: italic 13px sans-serif; }
        .text-name { font: 8px sans-serif; stroke-width: 0.1; }
    `
    clone.appendChild(styles)

    const svgString = new XMLSerializer().serializeToString(clone)
    const blob = new Blob([svgString], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)

    const img = new Image()
    img.onload = ()=>{
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = 600
        canvas.height = 400

        ctx.drawImage(img,0,0,canvas.width,canvas.height)

        const pngUrl = canvas.toDataURL('image/png')
        const link = document.createElement('a')
        link.href = pngUrl
        link.download = 'export.png'
        link.click()
        URL.revokeObjectURL(url)
    }
    img.src = url
})