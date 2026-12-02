import { plants } from "./state.js";

const plantsGrid = document.getElementById("plants-grid")

export function renderPlants (){
    plantsGrid.innerHTML = ""
    if( plants.length === 0){
        plantsGrid.textContent = "Aucune plante dans l'inventaire"
        return
    }
    plants.forEach(plant => {
       const carte = document.createElement("div")
       carte.dataset.id = plant.id
       carte.textContent = plant.name
       const img = document.createElement("img")
       img.src = plant.image
       img.className = "w-full h-40 object-cover rounded-lg mb-3"
       carte.appendChild(img)
       const category = document.createElement("p")
       category.textContent = plant.category
       carte.appendChild(category)
       const price = document.createElement("p")
       price.textContent = "prix: " + plant.price + " DH"
       carte.appendChild(price)
       const stock = document.createElement("p")
       stock.textContent = "Quantité: " + plant.quantity
       carte.appendChild(stock)
       if(plant.quantity <= 5){
        const badge = document.createElement("span")
        badge.textContent = "Stock critique"
        badge.classList.add(
            "bg-red-500",
            "text-white",
            "text-xs",
            "font-bold",
            "px-2",
            "py-1",
            "rounded-full"
        );
        carte.appendChild(badge)
       }
       carte.className = "bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition"
       plantsGrid.appendChild(carte)
    });
}

function calculerKpis(liste){
    const References  =  liste.reduce((total, plant) => {
        return total + 1
    }, 0)

    const unitesEnStock = liste.reduce((total, plant) => {
        return total + plant.quantity
    }, 0)

    const valeurInventaire = liste.reduce((total, plant) => {
        return total + (plant.quantity * plant.price)
    }, 0)

    return {
        References,
        unitesEnStock,
        valeurInventaire
    }

}

export function afficherKpis(){
    const referencesElement = document.getElementById("kpi-references")
    const unitesElement = document.getElementById("kpi-quantite")
    const valeurElement = document.getElementById("kpi-valeur")
    const kpis = calculerKpis(plants)

    referencesElement.textContent = kpis.References
    unitesElement.textContent = kpis.unitesEnStock
    valeurElement.textContent = kpis.valeurInventaire
}