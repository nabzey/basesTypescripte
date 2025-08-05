"use strict";
function demoTypesFonctions() {
    // 1. FUNCTION typée
    function greet(name) {
        return `Bonjour, ${name}`;
    }
    console.log(greet("Ali"));
    function combine(a, b) {
        return a + b;
    }
    console.log(combine(2, 3)); // 5
    console.log(combine("a", "b")); // ab
    // 3. Boolean
    let isActive = true;
    console.log("Actif ?", isActive);
    // 4. Enum
    let Status;
    (function (Status) {
        Status[Status["SUCCESS"] = 0] = "SUCCESS";
        Status[Status["ERROR"] = 1] = "ERROR";
    })(Status || (Status = {}));
    let s = Status.SUCCESS;
    console.log("Statut :", s); // 0
    // 5. String
    let message = "Hello TypeScript";
    console.log(message);
    // 6. Union
    let id;
    id = 10;
    console.log("ID (number) :", id);
    id = "abc";
    console.log("ID (string) :", id);
    // 7. Never
    function throwError() {
        throw new Error("Erreur fatale");
    }
    // try { throwError(); } catch (e) { console.error(e); } // désactivé pour continuer l'exécution
    // 8. Fonction générique
    function identity(value) {
        return value;
    }
    console.log(identity("TS"));
    // 9. object
    let obj = { hello: "world" };
    console.log("Objet simple :", obj);
    let uid = "u123";
    console.log("UserId :", uid);
    // 11. Objet anonyme
    let user = {
        name: "Ali",
        age: 25,
    };
    console.log("User anonyme :", user);
    // 12. Type de retour
    function sum(a, b) {
        return a + b;
    }
    console.log("Somme :", sum(4, 6));
    // 13. Fn avec retour
    function getName() {
        return "Ali";
    }
    console.log("Nom :", getName());
    // 14. Fn sans retour
    function log(message) {
        console.log("Log :", message);
    }
    log("Ceci est un message");
    // 15. Array
    let names = ["Ali", "Fatou"];
    let scores = [10, 20];
    console.log("Noms :", names);
    console.log("Scores :", scores);
    const u = {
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
