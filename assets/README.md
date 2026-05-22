# 🎮 MI-BLA - Jeu de Mémoire du Marché de Dantokpa

## 📖 Vue d'ensemble

**MI-BLA** est un jeu 2D de gestion de mémoire et de rapidité inspiré du célèbre **Marché de Dantokpa** à Cotonou, Bénin.

### 🎯 Concept du jeu
Le joueur incarne un **vendeur sur un comptoir de marché** et doit :
- **Mémoriser** une commande affichée temporairement
- **Reproduire** exactement la séquence de produits demandée
- **Servir les clients** le plus rapidement possible
- **Progresser** à travers 4 niveaux avec difficulté croissante

---

## 📦 Fichiers fournis

### Version 1 (Originale - avec emojis)
```
marché.html          →  Structure HTML
marché.css           →  Styles CSS
marché.js            →  Logique du jeu
```

### Version 2 (Optimisée - avec support PNG) ⭐ **RECOMMANDÉE**
```
marché-v2.html       →  Structure HTML améliorée
marché-v2.css        →  Styles CSS production-grade
marché-v2.js         →  Logique du jeu avec emojis (par défaut)
marché-v2-template.js → Template prêt pour vos images PNG
```

### Documentation
```
GUIDE_IMAGES_PNG.md  →  Guide complet d'intégration PNG
README.md            →  Ce fichier
```

---

## 🚀 Démarrage rapide

### Pour jouer avec des emojis (immédiatement)
1. Ouvrez `marché-v2.html` dans votre navigateur
2. Cliquez sur "🎮 Démarrer le Jeu"
3. **Amusez-vous !** 🎉

### Pour intégrer vos images PNG
1. Consultez le **GUIDE_IMAGES_PNG.md**
2. Suivez les étapes pour remplacer les emojis
3. Testez dans votre navigateur

---

## 🎮 Règles du jeu

### Phase 1 : Affichage (3 secondes)
```
✅ Un client arrive au comptoir
✅ La commande s'affiche sur le comptoir
✅ Le joueur mémorise la séquence
✅ Après 3 secondes → la commande disparaît
```

### Phase 2 : Reconstruction (20 secondes)
```
✅ Le client dit "Reconstitue ma commande !"
✅ Les produits apparaissent en ordre aléatoire
✅ Le joueur clique sur chaque produit dans le bon ordre
✅ Si correct → +100 points × niveau → Client suivant
✅ Si incorrect → Message d'erreur → Réessayer
✅ Si timeout → ⏰ Temps écoulé → Réessayer
```

### Progression des niveaux
| Niveau | Temps Mémorisation | Temps Réponse | Clients | Points |
|--------|-------------------|---------------|---------|--------|
| 1      | 3 secondes        | 20 secondes   | 5       | 100    |
| 2      | 2,5 secondes      | 18 secondes   | 6       | 200    |
| 3      | 2 secondes        | 16 secondes   | 7       | 300    |
| 4      | 1,5 secondes      | 15 secondes   | 8       | 400    |

---

## 🖼️ Intégration des images PNG

### Structure de dossiers recommandée
```
votre-projet/
├── marché-v2.html
├── marché-v2.css
├── marché-v2.js  (ou marché-v2-template.js)
└── images/
    ├── comptoir.png
    └── produits/
        ├── salade.png
        ├── tomate.png
        ├── concombre.png
        ├── avocat.png
        ├── sauce.png
        ├── pain.png
        ├── viande.png
        ├── poulet.png
        ├── fromage.png
        ├── oignon.png
        └── tortilla.png
```

### Modification du JavaScript

#### Option 1 : Directement dans le code
Ouvrez `marché-v2.js` et modifiez :

```javascript
const products = [
    {
        name: "Salade Fraîche",
        items: [
            { name: "Salade", image: "images/produits/salade.png" },  // ← Chemin PNG
            { name: "Tomate", image: "images/produits/tomate.png" },  // ← Chemin PNG
            // ... etc
        ]
    }
];
```

#### Option 2 : Utiliser le template
1. Remplacez `marché-v2.js` par `marché-v2-template.js`
2. Modifiez la section `IMAGE_PATHS` :

```javascript
const IMAGE_PATHS = {
    comptoir: "images/comptoir.png",  // ← Votre image comptoir
    produits: {
        salade: "images/produits/salade.png",
        tomate: "images/produits/tomate.png",
        // ... etc
    }
};
```

#### Option 3 : Charger dynamiquement
Ajouter au début du `marché-v2.js` :

```javascript
// Au démarrage du jeu
function startGame() {
    // Charger l'image du comptoir
    setCounterImage("images/comptoir.png");
    
    // Charger les images des produits
    changeProductImage("Salade", "images/produits/salade.png");
    changeProductImage("Tomate", "images/produits/tomate.png");
    // ... etc
    
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('game').classList.remove('game-hidden');
    nextCustomer();
}
```

---

## 🎨 Design visuel

### Palette de couleurs
```
Bleu primaire:  #4a9eff
Bleu clair:     #a0d8ff
Orange accent:  #ff9800
Vert succès:    #4caf50
Bois marron:    #8B5A2B
Crème:          #fffbeb
Bordure:        #3c2f1e
```

### Typographie
- **Titre**: Sans-serif bold (2.8-3.5rem)
- **Corps**: Segoe UI / Tahoma
- **Emojis**: Support natif

### Animations
- Slide in/out pour les sections
- Scale pour les objets interactifs
- Pulse pour les boutons
- Pop in pour les alertes

---

## 📱 Responsive

Le jeu est **entièrement responsive** :
- ✅ Desktop (1200px+)
- ✅ Tablette (768px-1200px)
- ✅ Mobile (480px-768px)
- ✅ Petit mobile (<480px)

---

## 🔊 Système de feedback

### Alertes visuelles
```javascript
✅ "✅ Bravo ! Commande parfaite !"    → Succès (vert)
❌ "❌ Mauvais ordre ! Réessaie."      → Erreur (rouge)
⏰ "⏰ Temps écoulé !"                   → Timeout (orange)
🎉 "🎉 Niveau 2 Débloqué !"            → Levelup (bleu)
```

### Interface en temps réel
- Score actualisé immédiatement
- Compteur de clients
- Numéro de niveau
- Barre de timer progressive

---

## 🛠️ Configuration avancée

### Modifier la difficulté

Dans le JavaScript, modifiez :

```javascript
gameState.difficulty = {
    1: { memoryTime: 3, playTime: 20, customers: 5 },
    2: { memoryTime: 2.5, playTime: 18, customers: 6 },
    3: { memoryTime: 2, playTime: 16, customers: 7 },
    4: { memoryTime: 1.5, playTime: 15, customers: 8 }
};
```

### Ajouter plus de produits

```javascript
const products = [
    {
        name: "Nouvelle Commande",
        items: [
            { name: "Produit1", image: "path/to/image1.png" },
            { name: "Produit2", image: "path/to/image2.png" },
            // ... ajouter jusqu'à 8 produits par commande
        ]
    }
    // ... ajouter plus de commandes
];
```

### Modifier les points

```javascript
// Dans checkOrder(), modifier :
gameState.score += 100 * gameState.level;  // ← Change le multiplicateur
```

---

## 🐛 Troubleshooting

### Les images PNG ne s'affichent pas
```
✓ Vérifiez le chemin : "images/produits/salade.png" existe ?
✓ Ouvrez la console (F12) pour voir les erreurs
✓ Essayez une URL absolue : "https://exemple.com/salade.png"
✓ Vérifiez que le fichier est en .png (pas .jpg ou .gif)
```

### Le jeu ne démarre pas
```
✓ Ouvrez la console (F12) → onglet "Console"
✓ Cherchez les erreurs JavaScript
✓ Vérifiez que tous les fichiers (.html, .css, .js) sont dans le même dossier
✓ Testez sur un serveur local (pas en file://)
```

### Les produits ne s'affichent pas sur le comptoir
```
✓ Vérifiez que displayItemsOnCounter() est appelée
✓ Vérifiez que le conteneur #counter-items existe
✓ Consultez la console du navigateur pour les erreurs
```

### Les images sont mal alignées
```
✓ Ajustez la taille CSS dans marché-v2.css :
  .counter-item-image { width: 120px; height: 120px; }
  .element-image { width: 110px; height: 110px; }
✓ Utilisez object-fit: contain pour les images qui ne remplissent pas le carré
```

---

## 📊 Statistiques du jeu

Le jeu suit :
- **Score** : Points accumulés (100 × niveau par client)
- **Clients** : Nombre de clients servis dans le niveau actuel
- **Niveau** : Niveau actuel (1-4)
- **Temps** : Timer pour chaque phase

---

## 🎓 Apprentissages

Ce jeu utilise :
- **HTML5** : Structure sémantique
- **CSS3** : Grilles, flexbox, animations, gradients
- **JavaScript ES6** : Classes, arrow functions, template literals
- **Game Loop** : État et mise à jour en temps réel
- **Responsive Design** : Media queries pour tous les écrans

---

## 📄 Licence

Ce projet est fourni à titre d'exemple éducatif. Libre d'utilisation et modification.

---

## 💬 Questions ?

Consultez les fichiers :
- `GUIDE_IMAGES_PNG.md` → Guide détaillé des images
- `marché-v2-template.js` → Template bien commenté
- Console du navigateur (F12) → Messages de debug

---

## 🎉 Bon jeu !

**MI-BLA** est prêt à vous offrir une expérience de mémoire amusante et addictive.
Remplacez les emojis par vos images PNG pour personnaliser le marché.

🛍️ *Bienvenue au Marché de Dantokpa !* 🛍️
