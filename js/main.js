import { loadPlants, getCoordinates, getWeather} from "./api.js";
import { renderPlants, afficherKpis, renderWeather } from "./ui.js";
import { plants } from "./state.js";
import { validerPlante, validerChamp } from "./validation.js";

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
const erreurMessage = document.getElementById("erreur-message")

const rechercheInput = document.getElementById("recherche")
const filtreCategorie = document.getElementById("filtre-categorie")
const triSelect = document.getElementById("tri")

// const weatherSection = document.getElementById("meteo")
const villeInput = document.getElementById("ville")
const weatherResult = document.getElementById("meteo-resultat")
const weatherForm = document.getElementById("weather-form") 

function gererValidationChamp(input){
    const fieldName = input.name
    const value = input.value
    const messageErreur = validerChamp(fieldName, value)
    let elementErreur;
    
   switch (fieldName) {
    case "nom":
        elementErreur = erreurNom;
        break;
    case "categorie":
        elementErreur = erreurCategorie;
        break;
    case "exposition":
        elementErreur = erreurExposition;
        break;
    case "quantite":
        elementErreur = erreurQuantite;
        break;
    case "prix":
        elementErreur = erreurPrix;
        break;
    case "image":
        elementErreur = erreurImage;
        break;
    default:
        return;
}

elementErreur.textContent = messageErreur
console.log(fieldName);
}

[nomInput, quantiteInput, prixInput, imageInput].forEach(input => {
    input.addEventListener("input", () => {
        gererValidationChamp(input);
    });
});

[categorieInput, expositionInput].forEach(input => {
    input.addEventListener("change", () => {
        gererValidationChamp(input);
    });
});

rechercheInput.addEventListener("input", () => {
   const texteRecherche =  rechercheInput.value.toLowerCase().trim()
   const plantsFiltres =  plants.filter((plant) => plant.name.toLowerCase().trim().includes(texteRecherche))
   renderPlants(plantsFiltres)
})

filtreCategorie.addEventListener("change", () => {
    const selectedCetegorie = filtreCategorie.value
    if(selectedCetegorie === ""){
        renderPlants()
    }else {
        const filtredCategories = plants.filter((plante) => {
            return plante.category === selectedCetegorie
        })
        renderPlants(filtredCategories)
    }
})

triSelect.addEventListener("change", () => {
    const selectTri = triSelect.value
    if(selectTri === ""){
        renderPlants()
    }else {
        const valeurTri = [...plants].sort((a, b) => {
            switch (selectTri) {
                case "nom-asc":
                    return a.name.localeCompare(b.name);
                case "nom-desc":
                    return b.name.localeCompare(a.name)
                case "prix-asc":
                    return a.price-b.price
                case "prix-desc":
                    return b.price-a.price
                case "quantite":
                    return a.quantity-b.quantity
            }
        })
        renderPlants(valeurTri)
    }
})

weatherForm.addEventListener("submit", async (event)=> {
    event.preventDefault()
    const ville = villeInput.value.toLowerCase().trim()
    if(ville === ""){
        weatherResult.textContent =  "Veuillez saisir le nom d'une ville."
        return
    }
    try {
        const coordinates = await getCoordinates(ville)
        if (!coordinates || coordinates.name.toLowerCase() !== ville) {
            weatherResult.textContent = "Ville introuvable. Veuillez saisir un nom de ville valide."
            return
        }
        const weather = await getWeather(coordinates.latitude, coordinates.longitude)

        if(!weather){
            weatherResult.textContent = "Impossible de récupérer les données météorologiques. Vérifiez votre connexion Internet et réessayez."
            return
        }
        renderWeather(weather)
    }catch (error){
        console.error(error)
        weatherResult.textContent = "Une erreur inattendue s'est produite."
     }
})


plantsGrid.addEventListener("click", (e) => {
    if(e.target.closest('[data-action="edit"]')){
        const editButton = e.target.closest('[data-action="edit"]')
        const carteCliquee = editButton.closest("div")
        const plantId = carteCliquee.dataset.id
        const plantToEdit = plants.find((plant)=>{
            return plant.id === plantId
        })
        if(!plantToEdit){
            succesMessage.textContent = ""
            erreurMessage.textContent = "plante introuvable. Impossible de modifier cette plante."
            plantForm.reset()
            plantIdEnModification = null
            return
        }
            erreurMessage.textContent = ""
            succesMessage.textContent = "";
            nomInput.value = plantToEdit.name
            categorieInput.value = plantToEdit.category
            expositionInput.value = plantToEdit.exposition
            quantiteInput.value = plantToEdit.quantity
            prixInput.value = plantToEdit.price
            imageInput.value = plantToEdit.image
            plantIdEnModification = plantToEdit.id
    }
})

plantsGrid.addEventListener("click", (e) => {
    let deleteButton;
    if(e.target.closest('[data-action="delete"]')) {
        deleteButton = e.target.closest('[data-action="delete"]')
        const carteCliquee = deleteButton.closest("div")
        const plantId = carteCliquee.dataset.id
        const plantToDelete = plants.find((plant) => {
            return plant.id === plantId
        })
        if(!plantToDelete){
            succesMessage.textContent = ""
            erreurMessage.textContent = "plante introuvable. Impossible de supprimer cette plante."
            return
        }
            erreurMessage.textContent = ""
            succesMessage.textContent = ""
            const plantIndex = plants.indexOf(plantToDelete)
            plants.splice(plantIndex, 1)
            succesMessage.textContent = "Plante supprimée."
            if(plantToDelete.id === plantIdEnModification){
                plantForm.reset()
                plantIdEnModification = null
            }
            renderPlants()
            afficherKpis()
    }
})

plantForm.addEventListener("submit", (event) => {
    event.preventDefault()
    succesMessage.textContent = "";
    erreurMessage.textContent = "";
    [erreurNom, erreurCategorie, erreurExposition, erreurQuantite, erreurPrix, erreurImage].forEach(erreur => erreur.textContent = "")
    const newPlant = {}

    newPlant.name = nomInput.value.trim()
    newPlant.category = categorieInput.value.trim()
    newPlant.exposition = expositionInput.value.trim()
    newPlant.quantity = quantiteInput.value
    newPlant.price = prixInput.value
    newPlant.image = imageInput.value.trim()

    const erreurs = validerPlante(newPlant)
    
    if(Object.keys(erreurs).length > 0){
        erreurNom.textContent = erreurs.name
        erreurCategorie.textContent = erreurs.category
        erreurExposition.textContent = erreurs.exposition
        erreurQuantite.textContent = erreurs.quantity
        erreurPrix.textContent = erreurs.price
        erreurImage.textContent = erreurs.image
        return
    }

    newPlant.price = Number(newPlant.price.replace(",", "."))
    newPlant.quantity = Number(newPlant.quantity)

    if(plantIdEnModification === null){
        let id

        do {
            id = crypto.randomUUID()
        } while (plants.some(plant => plant.id === id))
        newPlant.id = id
        plants.push(newPlant)
        succesMessage.textContent = "Plante ajoutée."
    }else {
        const plantToUpdate = plants.find((plant) => plant.id === plantIdEnModification)
        if (!plantToUpdate) {
            succesMessage.textContent = ""
            erreurMessage.textContent = "plante introuvable."
            plantForm.reset()
            plantIdEnModification = null
            return
        } else {
        plantToUpdate.name = newPlant.name
        plantToUpdate.category = newPlant.category 
        plantToUpdate.exposition = newPlant.exposition 
        plantToUpdate.quantity = newPlant.quantity
        plantToUpdate.price = newPlant.price
        plantToUpdate.image = newPlant.image 
        succesMessage.textContent = "Plante modifiée."
        }
    }
    
   
    renderPlants()
    afficherKpis()
    plantForm.reset()
    plantIdEnModification = null
})