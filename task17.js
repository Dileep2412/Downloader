let btn = document.querySelector('button')
let h2 = document.querySelector('h2')
let inner = document.querySelector('.inner')
var grow=0
btn.addEventListener('click',()=>{
    btn.style.pointerEvents='none'

    let num = 50+ Math.floor(Math.random()*50)
    var init = setInterval(()=>{
        grow++
        h2.innerHTML=grow+"%"
        inner.style.width=grow+"%"
    },num);

    setTimeout(() => {
        clearInterval(init)
        btn.innerHTML="Downloaded"
        btn.style.opacity="0.5"
    },num*100);
})