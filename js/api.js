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

export async function getCoordinates(ville) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&format=json`
    try {
         const response = await fetch(url)
         if(!response.ok){
            throw new Error("Impossible de récupérer les coordonnées de cette ville. Vérifiez votre connexion Internet et réessayez")
         }
         const data = await response.json()
         if(data.results && data.results.length > 0) {
            return data.results[0]
         }else {
            return null
         }
    } catch (error) {
        console.error(error)
        return null 
    }
}

export async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`
    try {
        const response = await fetch(url)
        if(!response.ok){
            throw new Error("Impossible de récupérer les données météorologiques. Vérifiez votre connexion Internet et réessayez.")
        }
        const data = await response.json()
        if(data.current){
            return data.current
        }else {
            return null
        }
    } catch (error) {
        console.error(error)
        return null
    }
}