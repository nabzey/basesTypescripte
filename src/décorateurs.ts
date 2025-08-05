// Ajout de comportement à une classe ou une propriété 
//on peut le faire dans une class
//dans ce cas le decoration se postionne en haut de la class


//****decorateur de class: modifier ou enrichir une classe entière****// 
function connexion (constructeur: Function){
 
console.log('class cree', constructeur.name);
}

@connexion
class Utilisateur{
 constructor (public nom:string){}
}

//***Décorateur de méthode:intercepter, modifier ou logger les appels d’une méthode */
function ajouter(target:any ,propertyName:string, descriptor:PropertyDescriptor){

      const MethodOriginal = descriptor.value ;

      descriptor.value= function (...args:any[]){
        console.log('Method "${propertyName}" appele avec ',args);
        return MethodOriginal.apply(this, args)
      }
}

class calculatrice{
  @ajouter
  additionner(a:number ,b:number){
    return a+b;
  }
}
const cal= new calculatrice();
console.log(cal.additionner(2,3))

function login(target:any, propertyName:string, descriptor:PropertyDescriptor){
    console.log('ca peut se faire')
}

class verif {
    @login
    connecte(nom:string, prenom:string){
      return nom + prenom;
    }
}
const v = new verif();
console.log(v.connecte("zeynab", "ba"))



// ***Décorateur de propriété:📌 Sert à : intercepter l’accès ou marquer une propriété d’instance (champ).//

function propriété (target: any, propertyKey: string){
    console.log(`Propriété décorée : ${propertyKey}`)
}

class propri{
  @propriété
  solde = 1000;
}
console.log(propri)


//***Décorateur de paramètre: Sert à  marquer un paramètre de méthode.//

function LogParametre(target: any, methodName: string, index: number) {
  console.log(`Paramètre décoré : méthode ${methodName}, index ${index}`);
}
class Examen {
  saluer(@LogParametre nom: string, prenom: string) {
    return `Bonjour ${nom} ${prenom}`;
  }
}


