import { loadPlants } from "./api.js";
import { renderPlants, afficherKpis } from "./ui.js";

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

