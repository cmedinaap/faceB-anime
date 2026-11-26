let button = document.querySelector(".principal")

console.log(button)

button.style.background = "red"

// ex 2 modifier la couleur du texte "monte le volume"

const mainTitle = document.querySelector(".main-title")

mainTitle.style.color = "red"

// ex 3 changer la taille d'ecriture du lien "info pratique"

const infoPratique = document.querySelector("#infos")

infosPratique.style.fontSize = "1px" 



const Button = document.querySelector(".principal")

button.addEventListener("click", () => {
    console.log("le bouton a ete clické")

    button.style.background = "red"
})

// ex 4

//quand je clique sur le bouton "allumer la scene"
//=> le background de l'element  html avec la classe ".platine" "red"

button.addEventListener("click", () => {
    console.log("ok pour le click")

    const elementAchanger = document.querySelector(".platine")

    elementAchanger.style.background = "red"


})