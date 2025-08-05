"use strict";
//Primitif : copié (ex: number, string,number,boolean,null,undefined)
let original = 5;
let copie = original;
let x = 10;
let y = 10;
y = 20;
console.log(y);
//Référence : partagé (objet, array,funct[])
let c = { prenom: 'awa' };
let d = c;
d.prenom = 'astou';
console.log(d.prenom);
let fleur = ['ba', 'zeynab'];
let part = fleur;
part[0] = 'faye';
part[1] = 'adji';
console.log(part);
