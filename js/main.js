import { loadPlants } from "./api.js";
import { renderPlants, afficherKpis } from "./ui.js";
import { plants } from "./state.js";
import { validerPlante } from "./validation.js";

const plantsGrid = document.getElementById("plants-grid")

async function init() {
    plantsGrid.innerHTML = "Chargement..."
    const success = await loadPlants()
    if(!success){
        plantsGrid.textContent = "Impossible de charger les plantes."
        return
    }
    renderPlants()
    afficherKpis()

}
init()


const plantForm = document.getElementById("plant-form")
const nomInput = document.getElementById("nom")
const categorieInput = document.getElementById("categorie")
const expositionInput = document.getElementById("exposition")
const quantiteInput = document.getElementById("quantite")
const prixInput = document.getElementById("prix")
const imageInput = document.getElementById("image")

let plantIdEnModification = null;

const erreurNom = document.getElementById("erreur-nom")
const erreurCategorie = document.getElementById("erreur-categorie")
const erreurExposition = document.getElementById("erreur-exposition")
const erreurQuantite = document.getElementById("erreur-quantite")
const erreurPrix = document.getElementById("erreur-prix")
const erreurImage = document.getElementById("erreur-image")

const succesMessage = document.getElementById("success-message")

plantsGrid.addEventListener("click", (e) => {
    let editButton;
    if(e.target.closest('[data-action="edit"]')){
        editButton = e.target.closest('[data-action="edit"]')
        const carteCliquee = editButton.closest("div")
        const plantId = carteCliquee.dataset.id
        const plantToEdit = plants.find((plant)=>{
            return plant.id === plantId
        })
        console.log(plantToEdit)
        nomInput.value = plantToEdit.name
        categorieInput.value = plantToEdit.category
        expositionInput.value = plantToEdit.exposition
        quantiteInput.value = plantToEdit.quantity
        prixInput.value = plantToEdit.price
        imageInput.value = plantToEdit.image
        plantIdEnModification = plantToEdit.id
    }
})

plantForm.addEventListener("submit", (event) => {
    event.preventDefault()
    succesMessage.textContent = "";
    [erreurNom, erreurCategorie, erreurExposition, erreurQuantite, erreurPrix, erreurImage].forEach(erreur => erreur.textContent = "")
    const newPlant = {}

    newPlant.name = nomInput.value.trim()
    newPlant.category = categorieInput.value.trim()
    newPlant.exposition = expositionInput.value.trim()
    newPlant.quantity = quantiteInput.value
    newPlant.price = prixInput.value
    newPlant.image = imageInput.value.trim()

    const erreurs = validerPlante(newPlant)
    console.log(erreurs)
    if(Object.keys(erreurs).length > 0){
        erreurNom.textContent = erreurs.name
        erreurCategorie.textContent = erreurs.category
        erreurExposition.textContent = erreurs.exposition
        erreurQuantite.textContent = erreurs.quantity
        erreurPrix.textContent = erreurs.price
        erreurImage.textContent = erreurs.image
        return
    }

    if(plantIdEnModification === null){
        let id

        do {
            id = crypto.randomUUID()
        } while (plants.some(plant => plant.id === id))
        newPlant.id = id
        plants.push(newPlant)
    }else {
        const plantToUpdate = plants.find((plant) => plant.id === plantIdEnModification)
        plantToUpdate.name = newPlant.name
        plantToUpdate.category = newPlant.category 
        plantToUpdate.exposition = newPlant.exposition 
        plantToUpdate.quantity = Number(newPlant.quantity)
        plantToUpdate.price = Number(newPlant.price.replace(",", "."))
        plantToUpdate.image = newPlant.image 
    }
    
    newPlant.price = Number(newPlant.price.replace(",", "."))
    newPlant.quantity = Number(newPlant.quantity)
    succesMessage.textContent = "Plante ajoutée."
    renderPlants()
    afficherKpis()
    plantForm.reset()
})