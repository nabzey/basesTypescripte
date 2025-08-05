"use strict";
//map donnes de cle a des valeurs
//Une Map est une collection clé → valeur :
var _a;
//Les clés peuvent être de n’importe quel type : string, number, boolean, objet, fonction, etc.
//Elle garde l’ordre d’insertion des éléments (contrairement aux objets).
//On accède aux données avec .set(), .get(), .has(), .delete(), .size, etc.
const Utilisateurs = new Map();
Utilisateurs.set(1, { nom: 'ALL', age: 22 }),
    Utilisateurs.set(2, { nom: 'fanta', age: 25 });
console.log(Utilisateurs.get(1).nom);
// Associer des valeurs à des objets (pas possible avec {})
const useer1 = { id: 1 };
const useer2 = { id: 2 };
const sessions = new Map();
sessions.set(useer1, 'connectee'),
    sessions.set(useer2, 'deconnectee'),
    console.log(sessions.get(useer1));
//Utiliser un tableau comme clé
const map = new Map();
const coor = [1, 2];
map.set(coor, "A");
console.log(map.get(coor));
//Stocker des paramètres dynamiques
const params = new Map();
params.set('theme', 'sombre');
params.set('couleur', 'noire');
console.log(params.get('sombre'));
//Remplacer un switch (comme une table d’action)
const actions = new Map();
actions.set("sauter", () => console.log("Vous sautez"));
actions.set("courir", () => console.log("Vous courez"));
const action = "sauter";
(_a = actions.get(action)) === null || _a === void 0 ? void 0 : _a();
//Utiliser dans une classe pour stocker des valeurs liées
class Banque {
    constructor() {
        this.comptes = new Map();
    }
    ajouterCompte(id, solde) {
        this.comptes.set(id, solde);
    }
    retirer(id, montant) {
        const solde = this.comptes.get(id) || 0;
        this.comptes.set(id, solde - montant);
    }
    afficherSolde(id) {
        console.log(`Solde de ${id} : ${this.comptes.get(id)}`);
    }
}
const b = new Banque();
b.ajouterCompte("abc123", 1000);
b.retirer("abc123", 150);
b.afficherSolde("abc123"); // 850
