// 1. Constructor, Méthodes et this:Le constructor initialise un objet. Le mot-clé this fait référence à l'instance en cours.

class CompteBancaire {
  titulaire: string;
  solde: number;

  constructor(titulaire: string, soldeInitial: number) {
    this.titulaire = titulaire;
    this.solde = soldeInitial;
  }

  afficherSolde(): void {
    console.log(`${this.titulaire} a ${this.solde}€`);
  }
}

const compte = new CompteBancaire("Zeynab", 1000);
compte.afficherSolde(); // Zeynab a 1000€

//Encapsulation (private, public, protected)
class Compte {
  public titulaire: string;
  private solde: number;

  constructor(titulaire: string, solde: number) {
    this.titulaire = titulaire;
    this.solde = solde;
  }

  public consulterSolde(): number {
    return this.solde;
  }

  private miseAJourSolde(montant: number) {
    this.solde += montant;
  }
}

//Interfaces vs Classes Abstraites: Interface :Sert de contrat.Ne contient pas de logique.
interface Employe {
  nom: string;
  travailler(): void;
}

class Dev implements Employe {
  nom = "Ali";
  travailler() {
    console.log("Code du TypeScript");
  }
}

// Classe Abstraite :Contient de la logique partielle.Doit être héritée.

abstract class Animal {
  abstract parler(): void;

  seDeplacer() {
    console.log("Je me déplace");
  }
}

class Chien extends Animal {
  parler() {
    console.log("Wouf !");
  }
}

// Génériques🔹 Concept :Les génériques permettent d’écrire du code réutilisable et typé dynamiquement.🔹 Exemple :


//Décorateurs :Les décorateurs permettent de modifier dynamiquement des classes, méthodes, propriétés.

function log(target: any, name: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`Appel de ${name} avec ${args}`);
    return original.apply(this, args);
  };
}

class uti {
  @log
  seConnecter(user: string) {
    console.log(`${user} connecté`);
  }
}
new uti().seConnecter("Zeynab");

