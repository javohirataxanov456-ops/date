let sana = document.querySelector('.sana')
let vaqt = document.querySelector('.vaqt')

setInterval(()=>{
    let date = new Date()
    
    let kun = date.getDate() < 10 ? "0" + date.getDate() : date.getDate()
    
    let oy = date.getMonth()+1 < 10 ? "0" + (date.getMonth() + 1):date.getMonth() + 1
    
    let yil = date.getFullYear()
    
    let soat = date.getHours() < 10 ? "0" + date.getHours() : date.getHours()
    
    let minut = date.getMinutes() <10 ? "0" + date.getMinutes() : date.getMinutes()
    
    let sekund = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds()

    sana.textContent = `${kun}.${oy}.${yil}`
    vaqt.textContent = `${soat}.${minut}.${sekund}`

},1000)
