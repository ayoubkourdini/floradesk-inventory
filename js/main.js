import { loadPlants } from "./api.js";
import { renderPlants } from "./ui.js";

async function init() {
    await loadPlants()
    renderPlants()
}
init()

