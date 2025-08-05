//generique cree un code reutilisable qui fonctionne avec n'importe quel type

function regarder<r>(value: r):r{
    return value
}
regarder<string>("salut"); //r est un type generique
regarder<number>(22)

//type alias :donne un nom a un type personnalise
type ID = string | number; let userid:ID=12;

//interface definit la forme d'un objet:proprietes,types etc
//Avantage : les interfaces peuvent être étendues (extends) ou fusionnées automatiquement.
interface use{
    name:string;
    age:number
} const Use: use ={name:"zeyzey",age:0};

// Union (|) et Intersection (&)//Union (|):zccepte lunou l'autre//Intersection (&):combine +sieurs en un seul

type result = "succes"|"error"; let res: result ="succes";
type A={name:string};type B={age:number};type C= A&B; const perso : C ={name:"ali",age:20}

// Type Guards :Des fonctions ou vérifications qui permettent de déterminer le type réel d’une variable à l’exécution

function printf(value: string | number){
    if(typeof value==="string"){
        console.log("bien", value.toUpperCase())
    }else {
        console.log("nbre",value.toFixed(2))
    }
}

//callback :Une fonction passée en paramètre à une autre fonction, souvent appelée après une action.
function avoir(name:string , callback:(message:string)=>void){
callback(`SALUT ${name}`);
}avoir("salut",(msg)=>console.log(msg))

//function flechees:syntaxe courte pour ecrire des functions anonymes
const add = (a:number, b:number):number =>a+b;

//readonly:empeche la modification d'une propriete apres sa creation
interface core{
    readonly port :number;
}const cor: core ={port : 3000};

//unknow: verifie le type avant de l'utilser
let value : unknown ="texte";
if(typeof value === "string"){console.log(value.toUpperCase())}
//typeof : vérifie le type primitif,in : vérifie si une clé est présente dans un objet,instanceof : vérifie si une variable est une instance d’une classe 
