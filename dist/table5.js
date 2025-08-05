"use strict";
//generique cree un code reutilisable qui fonctionne avec n'importe quel type
function regarder(value) {
    return value;
}
regarder("salut"); //r est un type generique
regarder(22);
let userid = 12;
const Use = { name: "zeyzey", age: 0 };
let res = "succes";
const perso = { name: "ali", age: 20 };
// Type Guards :Des fonctions ou vérifications qui permettent de déterminer le type réel d’une variable à l’exécution
function printf(value) {
    if (typeof value === "string") {
        console.log("bien", value.toUpperCase());
    }
    else {
        console.log("nbre", value.toFixed(2));
    }
}
//callback :Une fonction passée en paramètre à une autre fonction, souvent appelée après une action.
function avoir(name, callback) {
    callback(`SALUT ${name}`);
}
avoir("salut", (msg) => console.log(msg));
//function flechees:syntaxe courte pour ecrire des functions anonymes
const add = (a, b) => a + b;
const cor = { port: 3000 };
//unknow: verifie le type avant de l'utilser
let value = "texte";
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
//typeof : vérifie le type primitif,in : vérifie si une clé est présente dans un objet,instanceof : vérifie si une variable est une instance d’une classe 
