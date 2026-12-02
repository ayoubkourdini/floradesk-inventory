export function validerPlante(donnees){
    const regexNom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/
    const regexQuantite = /^\d+$/
    const regexPrix = /^\d+([.,]\d{1,2})?$/
    const regexImage = /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i

    const erreurs = {}
    if(!regexNom.test(donnees.name)){
        erreurs.name = "Le nom doit contenir entre 2 et 40 caractères valides."
    }

    if(!regexQuantite.test(donnees.quantity)){
        erreurs.quantity = "La quantité doit être un nombre entier positif ou égal à zéro."
    }

    if(Number(donnees.price) <= 0 || !regexPrix.test(donnees.price)){
        erreurs.price = "Le prix doit être supérieur à 0 et contenir au maximum 2 décimales."
    }

    if(donnees.image!== "" && !regexImage.test(donnees.image)){
        erreurs.image = "L'URL de l'image doit être valide et se terminer par une extension d'image."
    }

    if(donnees.category === ""){
        erreurs.category = "Veuillez choisir une catégorie."
    }

    if(donnees.exposition === ""){
        erreurs.exposition = "Veuillez choisir une exposition."
    }

    return erreurs
}