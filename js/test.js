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

//Allumer la scene 

// 1 creer une variable "scene" qui selectionne dans lz DOM
// l'element qui a l'id "#scene"
let scene = document.querrySelector("#scene")

console.log(scene)

//2 l'element créer une variable #interrupteur qui selectionne dans le DOM
//l'element qui a l'id  "#interrupteur"
let interrupteur = document.querySelector("#interrupteur")
console.log(interrupteur)
// 3 créer une variable "text" qui slectionne 
//l'element qui a l'id "#libelle-scene"
let text = document.querySelector("#libelle-scene")
console.log(texte)

// 4 creer un ecouteur de type "click" sur l'element "interrupteur"
interrupteur.addEventListener("click", () => {
    console.log("j'ai été claqué")

    scene.classList.add("allumee")
})
//5 ajouter la classe "allume" a l'élèment "interrupteur"

