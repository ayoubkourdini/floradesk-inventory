import { plants } from "./state.js";

const plantsGrid = document.getElementById("plants-grid")

export function renderPlants (){
    plantsGrid.innerHTML = ""
    plants.forEach(plant => {
       const carte = document.createElement("div")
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