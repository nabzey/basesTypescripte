function demoTypesFonctions() {
  // 1. FUNCTION typée
  function greet(name: string): string {
    return `Bonjour, ${name}`;
  }
  console.log(greet("Ali"));

  // 2. Surcharge de fonction
  function combine(a: number, b: number): number;
  function combine(a: string, b: string): string;
  function combine(a: any, b: any): any {
    return a + b;
  }
  console.log(combine(2, 3));       // 5
  console.log(combine("a", "b"));   // ab

  // 3. Boolean
  let isActive: boolean = true;
  console.log("Actif ?", isActive);

  // 4. Enum
  enum Status {
    SUCCESS,
    ERROR,
  }
  let s: Status = Status.SUCCESS;
  console.log("Statut :", s); // 0

  // 5. String
  let message: string = "Hello TypeScript";
  console.log(message);

  // 6. Union
  let id: number | string;
  id = 10;
  console.log("ID (number) :", id);
  id = "abc";
  console.log("ID (string) :", id);

  // 7. Never
  function throwError(): never {
    throw new Error("Erreur fatale");
  }
  // try { throwError(); } catch (e) { console.error(e); } // désactivé pour continuer l'exécution

  // 8. Fonction générique
  function identity<T>(value: T): T {
    return value;
  }
  console.log(identity<string>("TS"));

  // 9. object
  let obj: object = { hello: "world" };
  console.log("Objet simple :", obj);

  // 10. Alias
  type UserId = string | number;
  let uid: UserId = "u123";
  console.log("UserId :", uid);

  // 11. Objet anonyme
  let user: { name: string; age: number } = {
    name: "Ali",
    age: 25,
  };
  console.log("User anonyme :", user);

  // 12. Type de retour
  function sum(a: number, b: number): number {
    return a + b;
  }
  console.log("Somme :", sum(4, 6));

  // 13. Fn avec retour
  function getName(): string {
    return "Ali";
  }
  console.log("Nom :", getName());

  // 14. Fn sans retour
  function log(message: string): void {
    console.log("Log :", message);
  }
  log("Ceci est un message");

  // 15. Array
  let names: string[] = ["Ali", "Fatou"];
  let scores: Array<number> = [10, 20];
  console.log("Noms :", names);
  console.log("Scores :", scores);

  // 16. Objet imbriqué
  type Address = {
    city: string;
    country: string;
  };
  type User = {
    name: string;
    address: Address;
  };
  const u: User = {
    name: "Ali",
    address: {
      city: "Dakar",
      country: "Sénégal",
    },
  };
  console.log("Utilisateur imbriqué :", u);

  // 17. find()
  const users = [{ id: 1 }, { id: 2 }];
  const found = users.find(u => u.id === 2);
  console.log("Utilisateur trouvé :", found);
}
