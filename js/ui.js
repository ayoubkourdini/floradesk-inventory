import { plants } from "./state.js";

const plantsGrid = document.getElementById("plants-grid")
const weatherResult = document.getElementById("meteo-resultat")


export function renderPlants (liste = plants){
    plantsGrid.innerHTML = ""
    if( liste.length === 0){
        plantsGrid.textContent = "Aucune plante dans l'inventaire"
        return
    }
    liste.forEach(plant => {
       const carte = document.createElement("div")
       carte.dataset.id = plant.id
       const img = document.createElement("img")
       img.src = plant.image
       img.className = "w-full h-40 object-cover rounded-lg mb-3"
       carte.appendChild(img)
       const title = document.createElement("h3")
       title.textContent = plant.name
       title.className = "text-lg font-bold text-stone-800 mb-3"
       carte.appendChild(title)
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
            "bg-red-500","text-white","text-xs","font-bold","px-2","py-1","rounded-full","block","w-fit","mt-2","mb-2"
        );
        carte.appendChild(badge)
       }
       const editBtn = document.createElement("button")
       editBtn.dataset.action = "edit"
       editBtn.textContent = "Modifier"
       editBtn.className = "bg-[#355c4a] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#294333] transition cursor-pointer"

       const deleteBtn = document.createElement("button")
       deleteBtn.dataset.action = "delete"
       deleteBtn.textContent = "Delete"
       deleteBtn.className = "bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#294333] transition cursor-pointer ml-2"

       carte.className = "bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition"
       carte.appendChild(editBtn)
       carte.appendChild(deleteBtn)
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

export function renderWeather(weather){
    weatherResult.textContent = "Température : " + weather.temperature_2m + " °C" + " Précipitations : " + weather.precipitation + " mm" + " Vitesse du vent : " + weather.wind_speed_10m + " km/h"
}