const questionDescription = document.querySelectorAll(".question-description")
const btns = document.querySelectorAll(".q-img")






btns.forEach( btn => {
    btn.addEventListener("click", (e) => {

        const nextEl =(e.target.parentElement.nextElementSibling)
        if(!nextEl.classList.contains("hidden")){
            nextEl.classList.add("hidden")
            btn.src ="assets/images/icon-plus.svg"
            return
        }

        btn.src ="assets/images/icon-minus.svg"
        nextEl.classList.remove("hidden")
        
    })
})
