"use strict";
//A : dans une function:
function afficher(User, cle) {
    return User[cle];
}
const User = { name: 'Hadja', lastname: 12 };
console.log(User, 'name');
//2:typeof Permet d’utiliser un type existant d’une variable pour typer une autre.
const config = { port: 8000, secure: true };
function conneion(options) {
    console.log(`Port: ${options.port}, Secure :${options.secure}`);
}
console.log({ port: 8001, secure: false });
//3: in — Vérifier la présence d'une propriété 
//Utilisé comme type guard pour vérifier si une propriété existe dans un objet.
function choix(objet) {
    return 'name' in objet;
}
console.log(choix({ name: 'zeynab' }));
//4: instanceof  Vérifie si un objet est instance d’une classe
class legumme {
}
class carotte extends legumme {
}
function estcarotte(p) {
    return p instanceof carotte;
}
console.log(estcarotte(new carotte()));
//************************************************** */
//B : dans une class 
class affiche {
    constructor() {
        this.donnee = { name: 'Hadjaratou', lastname: 12 };
    }
    get(cle) {
        return this.donnee[cle];
    }
}
const aff = new affiche();
console.log(aff.get("lastname"));
class Config {
    constructor() {
        this.settings = { url: "localhost", port: 8080 };
    }
    update(newSettings) {
        this.settings = newSettings;
    }
}
class choixx {
    constructor(name) {
        this.name = name;
    }
    static hasNom(objet) {
        return 'name' in objet;
    }
}
///************************************ */
//forEach, every, some (itérations & tests):parcoutrir le tabelau, retourne true si 
//tous les elements du tableau son vari,retourne vrai si au moins un element respecte la
//la condition
const tab = [1, 2, 3];
tab.forEach(x => console.log(x));
console.log(tab.every(x => x > 0));
console.log(tab.some(x => x > 2));
class Nombres {
    constructor(valeurs) {
        this.valeurs = valeurs;
    }
    afficher() {
        this.valeurs.forEach(v => console.log(v));
    }
    tousPositifs() {
        return this.valeurs.every(v => v > 0);
    }
}
// filter, map, reduce (transformation): retourne un nouveau tableau,
//reduit un tableau en une seule valeur
const valeurss = [1, 2, 3, 4];
const pairs = valeurss.filter(n => n % 2 === 0);
const doublés = valeurss.map(n => n * 2);
const somme = valeurss.reduce((acc, n) => acc + n, 0);
class Calculatrice {
    constructor(donnees) {
        this.donnees = donnees;
    }
    somme() {
        return this.donnees.reduce((acc, val) => acc + val, 0);
    }
}
// sort, splice, concat: trie les elements du tableau,ajouter*supprime
//ou remplace un element du tableau, fusionne les elements
const t = [4, 1, 3];
t.sort();
t.splice(1, 1);
const fusion = t.concat([10, 11]);
class Liste {
    constructor(items) {
        this.items = items;
    }
    trier() {
        return this.items.sort();
    }
    ajouter(...autres) {
        this.items = this.items.concat(autres);
    }
}
//shift, unshift, pop (début/fin tableau):supprime le premier element du tableau
//ajoute +sieurs element au debut du tableau, supprime le dernier element du tabelau
const p = [10, 20];
p.unshift(5);
p.pop();
p.shift();
class fichier {
    constructor() {
        this.elements = [];
    }
    ajouterDebut(val) {
        this.elements.unshift(val);
    }
    retirerFin() {
        return this.elements.pop();
    }
}
//➤ join, lastIndexOf : convertit un tableau a une chaine de caractere
//test si un objet est une instance d'une class ou d'un constructeur
class Journal {
    constructor(logs) {
        this.logs = logs;
    }
    afficher() {
        return this.logs.join("\n");
    }
    dernierLog(nom) {
        return this.logs.lastIndexOf(nom);
    }
}
