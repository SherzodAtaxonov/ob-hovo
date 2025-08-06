let inp = document.getElementById('inp')
let btn = document.getElementById('btn')
let text = document.querySelector('.text')
btn.addEventListener('submit', (e)=>{
    e.preventDefault()  
    let val= inp.value
    getData(val)
    text.classList.remove('hiden')
})