"use strict";
//let et const ont une portée de bloc (block scope)
//Déclarée dans un bloc {},Pas re-déclarable dans le même bloc,Plus sûre que var
//************************
//*var a une portée de fonction (function scope) dey niew si function binieup sou kheusse declare wou
// Déclarée dans toute la fonction (ou globale si en dehors).
// Re-déclarable.
// Pas de blocage par les blocs {}.
// Peut être utilisée avant déclaration (hoisting).)
//****************
//const est non réaffectable
//Comme let, mais la valeur ne peut pas changer.
//Obligé d'initialiser immédiatement
//Pour les objets/arrays, le contenu peut changer, mais pas la référence
//***************************************
// | Mot-clé | Portée           | Re-déclarable | Modifiable     | Hoisting                          |
// | ------- | ---------------- | ------------- | -------------- | --------------------------------- |
// | `var`   | Fonction/globale | ✅ Oui         | ✅ Oui          | ✅ Oui (valeur = undefined)        |
// | `let`   | Bloc `{}`        | ❌ Non         | ✅ Oui          | ✅ Oui (mais pas utilisable avant) |
// | `const` | Bloc `{}`        | ❌ Non         | ❌ Non (valeur) | ✅ Oui (mais pas utilisable avant) |
//  */
