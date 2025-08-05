"use strict";
// La destructuration, c’est une façon rapide de 
// prendre des données d’un tableau ou d’un objet, et de les mettre directement dans des variables.
let tableau = ["Zeynab", "Ba"];
let [school, level] = tableau;
console.log(school);
console.log(level);
let person = {
    prenom: "Zeynab",
    live: "Ba",
    age: 22
};
let { prenom, live } = person;
console.log(prenom);
console.log(live);
