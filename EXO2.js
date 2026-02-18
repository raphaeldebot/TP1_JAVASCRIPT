// Dans cet exercice, vous allez créer un script capable d'analyser l'âge d'un client à l'entrée d'une boîte de nuit. L'objectif est de pratiquer les variables, les types de données et les structures conditionnelles (if/else).

// **Instructions:**
// 1. Créez une variable nommée 'ageClient' et affectez-lui une valeur numérique (ex: 17).
// 2. Écrivez une structure conditionnelle 'if/else' pour vérifier si l'âge est supérieur ou égal à 18.
// 3. Si le client est majeur, affichez dans la console : 'Bienvenue dans la discothèque !'.
// 4. Si le client est mineur, affichez dans la console : 'Désolé, vous êtes trop jeune pour entrer.'.
// 5. Bonus : Ajoutez une vérification supplémentaire pour vérifier si le client a exactement 18 ans et affichez 'Félicitations pour votre majorité, entrez gratuitement !'.

// **Indices:**
// 1. Utilisez l'opérateur '>=' ou '>' pour comparer l'âge.
// 2. N'oubliez pas les parenthèses autour de la condition du 'if'.
// 3. Pour comparer l'égalité exacte (bonus), utilisez le triple égal '==='.

let ageClient = 17

if (ageClient === 18){
    console.log("Félicitations pour votre majorité, entrez gratuitement !")
} else if (ageClient >= 18){
    console.log("Bienvenue dans la discotèque !")
} else{
    console.log("Désolé, vous êtes trop jeune pour entrer.")
}

