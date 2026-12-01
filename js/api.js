import { plants } from "./state.js";

export async function loadPlants() {
    try {
        const response = await fetch("plants.json")
        if(!response.ok) {
            throw new Error("Impossible de charger plants")
        }
        const data = await response.json()
        plants.push(...data.plants)
        return true
    } catch (error) {
        console.error("Échec du chargement : ", error)
        return false
    }   
}