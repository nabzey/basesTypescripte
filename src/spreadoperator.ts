const fruits= ['pomme' , 'bannane'];
const legumes= ['choux', 'aubergine'];
const aliments=[...fruits, ...legumes];
console.log(aliments);
// permet fusionner deux tableau

const user= {nom:'ba',prenom:'zeynab'};
const profil= {ref:'dev web/mobile'};
const admin= {...user,...profil};
console.log(admin);

//fusionner les objets

const personne={nom:'ba',prenom:'zeynab'};
const modifier={...personne,prenom:'soumaya'}
console.log(modifier)

//permet de mofier une propriete

function addition ( a:number ,b:number , c:number){
    return a+b+c;
}
const valeurs=[2,3,1];
// console.log(addition(...valeurs));

//functions avec +isieurs arguments func(...array)	Envoie les éléments un par un à une fonction

const ecole = {class:'cm2',maitre:'monsieur',description:{eleves:'30',moyen:'9'}}
const daara = {...ecole};
daara.description.eleves='20';
console.log(ecole);

// ca depend si niveau bigua beug modifer sou fek par ref dou change mais sou fek linek si ref/rek(descript.eleve) defay change