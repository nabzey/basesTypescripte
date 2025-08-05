"use strict";
// Ajout de comportement à une classe ou une propriété 
//on peut le faire dans une class
//dans ce cas le decoration se postionne en haut de la class
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
//****decorateur de class: modifier ou enrichir une classe entière****// 
function connexion(constructeur) {
    console.log('class cree', constructeur.name);
}
let Utilisateur = class Utilisateur {
    constructor(nom) {
        this.nom = nom;
    }
};
Utilisateur = __decorate([
    connexion
], Utilisateur);
//***Décorateur de méthode:intercepter, modifier ou logger les appels d’une méthode */
function ajouter(target, propertyName, descriptor) {
    const MethodOriginal = descriptor.value;
    descriptor.value = function (...args) {
        console.log('Method "${propertyName}" appele avec ', args);
        return MethodOriginal.apply(this, args);
    };
}
class calculatrice {
    additionner(a, b) {
        return a + b;
    }
}
__decorate([
    ajouter
], calculatrice.prototype, "additionner", null);
const cal = new calculatrice();
console.log(cal.additionner(2, 3));
function login(target, propertyName, descriptor) {
    console.log('ca peut se faire');
}
class verif {
    connecte(nom, prenom) {
        return nom + prenom;
    }
}
__decorate([
    login
], verif.prototype, "connecte", null);
const v = new verif();
console.log(v.connecte("zeynab", "ba"));
// ***Décorateur de propriété:📌 Sert à : intercepter l’accès ou marquer une propriété d’instance (champ).//
function propriété(target, propertyKey) {
    console.log(`Propriété décorée : ${propertyKey}`);
}
class propri {
    constructor() {
        this.solde = 1000;
    }
}
__decorate([
    propriété
], propri.prototype, "solde", void 0);
console.log(propri);
//***Décorateur de paramètre: Sert à  marquer un paramètre de méthode.//
function LogParametre(target, methodName, index) {
    console.log(`Paramètre décoré : méthode ${methodName}, index ${index}`);
}
class Examen {
    saluer(nom, prenom) {
        return `Bonjour ${nom} ${prenom}`;
    }
}
__decorate([
    __param(0, LogParametre)
], Examen.prototype, "saluer", null);
