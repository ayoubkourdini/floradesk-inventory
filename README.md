# FloraDesk – Gestion de pépinière

## Présentation

FloraDesk est une application web qui permet de gérer facilement les plantes d'une pépinière.

Elle permet de suivre le stock, de gérer les plantes et de consulter la météo d'une ville.

## Fonctionnalités

### 1. Gestion des plantes
- Ajouter une plante.
- Afficher la liste des plantes.
- Modifier les informations d'une plante.
- Supprimer une plante.

### 2. Gestion du stock
- Voir la quantité de chaque plante.
- Afficher une alerte lorsque la quantité est inférieure ou égale à 5.

### 3. Recherche et tri
- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les plantes.

### 4. Chiffres clés
- Nombre de plantes.
- Quantité totale en stock.
- Valeur totale du stock.

### 5. Météo
- Rechercher une ville.
- Voir la température.
- Voir les précipitations.
- Voir la vitesse du vent.

## Technologies utilisées

- **HTML5** : structure de la page.
- **Tailwind CSS** : design de l'application.
- **JavaScript Vanilla** : fonctionnement du site.
- **JSON** : données des plantes.
- **Fetch API** : récupération des données.
- **Open-Meteo API** : informations météo.
- **Git et GitHub** : gestion du projet.

## Organisation des fichiers

```text
floradesk-inventory/
│
├── js/
│   ├── api.js
│   ├── main.js
│   ├── state.js
│   ├── ui.js
│   └── validation.js
│
├── index.html
├── plants.json
└── README.md
```

## Installation et lancement

1. Télécharger ou cloner le projet.
2. Ouvrir le dossier dans Visual Studio Code.
3. Installer l'extension Live Server.
4. Ouvrir `index.html` avec Live Server.
5. Utiliser l'application dans le navigateur.

**Remarque :** Live Server est nécessaire pour charger correctement le fichier JSON avec Fetch API. Une connexion Internet est nécessaire pour utiliser la météo.

## Auteur

**Ayoub Kourdini**

YouCode Safi – 2026/2027

## Projet

Projet individuel réalisé dans le cadre de la formation à YouCode.