"use strict";
// 1. Constructor, Méthodes et this:Le constructor initialise un objet. Le mot-clé this fait référence à l'instance en cours.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
class CompteBancaire {
    constructor(titulaire, soldeInitial) {
        this.titulaire = titulaire;
        this.solde = soldeInitial;
    }
    afficherSolde() {
        console.log(`${this.titulaire} a ${this.solde}€`);
    }
}
const compte = new CompteBancaire("Zeynab", 1000);
compte.afficherSolde(); // Zeynab a 1000€
//Encapsulation (private, public, protected)
class Compte {
    constructor(titulaire, solde) {
        this.titulaire = titulaire;
        this.solde = solde;
    }
    consulterSolde() {
        return this.solde;
    }
    miseAJourSolde(montant) {
        this.solde += montant;
    }
}
class Dev {
    constructor() {
        this.nom = "Ali";
    }
    travailler() {
        console.log("Code du TypeScript");
    }
}
// Classe Abstraite :Contient de la logique partielle.Doit être héritée.
class Animal {
    seDeplacer() {
        console.log("Je me déplace");
    }
}
class Chien extends Animal {
    parler() {
        console.log("Wouf !");
    }
}
// Génériques🔹 Concept :Les génériques permettent d’écrire du code réutilisable et typé dynamiquement.🔹 Exemple :
//Décorateurs :Les décorateurs permettent de modifier dynamiquement des classes, méthodes, propriétés.
function log(target, name, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`Appel de ${name} avec ${args}`);
        return original.apply(this, args);
    };
}
class uti {
    seConnecter(user) {
        console.log(`${user} connecté`);
    }
}
__decorate([
    log
], uti.prototype, "seConnecter", null);
new uti().seConnecter("Zeynab");
