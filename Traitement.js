const produits = [
{ nom: "Clavier", prix: 250, stock: 10 },
{ nom: "Souris", prix: 120, stock: 0 },
{ nom: "Écran", prix: 1800, stock: 5 },
{ nom: "Casque", prix: 350, stock: 8 },
{ nom: "Webcam", prix: 450, stock: 0 },
];

function afficherProduit(produits){
    console.log("Nom :",produits.nom);
    console.log("Prix :",produits.prix);
    console.log("Stock :",produits.stock);
    
}


function afficherSiDisponible(produit) {
    if (produit.stock > 0) {
        console.log(produit.nom, "est disponible");
    } else {
        console.log(produit.nom, "est indisponible");
    }
}


function afficherAvecReduction(produit) {
    let prixReduit = produit.prix * 0.9;

    console.log("Produit :", produit.nom);
    console.log("Prix initial :", produit.prix);
    console.log("Prix après réduction :", prixReduit);
}


function parcourirProduits(produits, callback) {
    for (let i = 0; i < produits.length; i++) {
        callback(produits[i]);
    }
}
parcourirProduits(produits, afficherProduit);
parcourirProduits(produits, afficherAvecReduction);
parcourirProduits(produits, afficherSiDisponible);

function filtrerProduits(produits, condition){
    let tab=[];
    for (let i = 0; i < produits.length; i++) {
        if (condition(produits[i])) {
            tab.push(produits[i]);
        }
    }

    return tab;
}
const disponibles = filtrerProduits(produits, (p) => p.stock > 0);
console.log(disponibles);
const moins500 = filtrerProduits(produits, (p) => p.prix < 500);
console.log(moins500);
const rupture = filtrerProduits(produits, (p) => p.stock === 0);
console.log(rupture);
function transformerProduits(produits, callback){
    let tab = [];

    for (let i = 0; i < produits.length; i++) {
        tab.push(callback(produits[i]));
    }

    return tab ;
}
const noms = transformerProduits(produits, (p) => p.nom);
console.log(noms);
const prixReduits = transformerProduits(produits, (p) => p.prix * 0.8);
console.log(prixReduits);
const valeursStock = transformerProduits(produits, (p) => p.prix * p.stock);
console.log(valeursStock);
function estDisponible(produit) {
    return produit.stock > 0;
}

const resultat1 = filtrerProduits(produits, estDisponible);
console.log(resultat1);
const disponible = function(produit) {
    return produit.stock > 0;
};

const resultat2 = filtrerProduits(produits, disponible);
console.log(resultat2);
const disponibleFleche = (produit) => produit.stock > 0;

const resultat3 = filtrerProduits(produits, disponibleFleche);
console.log(resultat3);
produits.forEach((p) => {
    console.log(p.nom, p.prix, p.stock);
});
const produitsDisponibles= produits.filter((p) => p.stock > 0);

console.log(disponibles);
const nom = produits.map((p) => p.nom);

console.log(noms);
const nomsProduits = produits
    .filter((p) => p.stock > 0 && p.prix < 500)
    .map((p) => p.nom);

console.log(nomsProduits);