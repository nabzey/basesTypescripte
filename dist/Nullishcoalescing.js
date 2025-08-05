"use strict";
//il retour la valeur null ou undifined ,?? retourne la droite seulement si la gauche est nulle ou undefined.
//permet de fournir une valeur par défaut seulement si une valeur est null ou undefined.
let nom = null;
let resultat = nom;
console.log(resultat);
let age = 0;
let result = age !== null && age !== void 0 ? age : 19;
console.log(result);
let ville;
let region = ville !== null && ville !== void 0 ? ville : 'dakar';
console.log(region);
