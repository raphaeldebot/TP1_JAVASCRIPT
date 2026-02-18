// Ce devoir vise à comprendre et manipuler les trois opérateurs logiques fondamentaux (ET, OU, NON). Vous apprendrez à combiner des conditions pour créer une logique de décision simple dans vos scripts.

// **Instructions:**
// 1. Créez trois variables : 'age' (un nombre), 'possedePermis' (un booléen) et 'estFatigue' (un booléen).
// 2. Utilisez l'opérateur '&&' (ET) pour vérifier si une personne peut conduire : elle doit avoir plus de 18 ans ET posséder son permis.
// 3. Utilisez l'opérateur '||' (OU) pour vérifier si une personne doit faire une pause : elle doit faire une pause si elle est fatiguée OU si elle n'a pas son permis (car elle ne peut pas conduire).
// 4. Utilisez l'opérateur '!' (NON) pour inverser la valeur de 'estFatigue' et l'afficher dans la console.
// 5. Affichez les résultats de chaque vérification à l'aide de 'console.log()'.

// **Indices:**
// 1. L'opérateur '&&' ne renvoie 'true' que si TOUTES les conditions sont vraies.
// 2. L'opérateur '||' renvoie 'true' si AU MOINS UNE des conditions est vraie.
// 3. L'opérateur '!' transforme 'true' en 'false' et vice-versa.

let age = 25
let possedePermis = true
let estFatigue = true

if(age >= 18 && possedePermis ){
    console.log("Vous pouvez conduire")
} else if(age >= 18 && !possedePermis || estFatigue){
    console.log("Vous ne pouvez pas conduire")
}