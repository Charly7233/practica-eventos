const boton = document.getElementById (`btn`)

const form = document.getElementById (`grafitti`)

form.addEventListener(`submit`, (event) =>{
    event.preventDefault()
})

const text = document.getElementById (`texto`)

/* if (text == "") return; 
 */
/* const div = document.createElement ("div")

div.classList.add("grafittibox", "w-[300px]", "h-[300px]", "bg-green-200")

const wall = document.getElementById (`wall`)
wall.appendChild(div) */

boton.addEventListener(`click`, () =>{
    const texto = document.getElementById("texto").value
    const div = document.createElement ("div")
    div.classList.add("grafittibox", "w-[300px]", "h-[300px]", "bg-green-200", "relative")
    const wall = document.getElementById (`wall`)
    div.textContent = texto
    wall.appendChild(div)
    const color = document.getElementById("color").value
    div.style.backgroundColor=color
    const cerrarbtn = document.createElement("span")
    cerrarbtn.classList.add("absolute", "start-[95%]", "text-xl")
    cerrarbtn.textContent = "X"
    div.appendChild(cerrarbtn)
    cerrarbtn.addEventListener("click", () =>{
        div.remove()
    })
    const style = document.querySelector(`input[name="style"]:checked`).value
    div.classList.add(style)

})
/* 
cerrarbtn.addEventListener("click", () =>{
    wall.remove()
})

const div = document.getElementsByClassName("grafittibox")
div.appendChild(cerrarbtn) */