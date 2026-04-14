// ======= 1 Methode de création d'objet : Object Literal =======

let car = {
    height: "long", // height est une propriété de l'objet car
    color: "red" // color est une propriété de l'objet car
};

console.log(car.height); // Affiche: long
console.log(car.color); // Affiche: red

// ======= 2 Methode de création d'objet : Function Constructor =======
function Car(height,color){
    this.height = height; // this fait référence à l'instance de la fonction constructeur qui prend les valeurs de height
    this.color = color; // this fait référence à l'instance de la fonction constructeur qui prend les valeurs de color
}
let myCar = new Car("midium", "green"); // a partir de la fonction constructeur Car, je crée une instance myCar qui prend les valeurs de height et color
console.log(myCar.height); // Affiche: midium
console.log(myCar.color); // Affiche: green



// ======= 3 Methode de création d'objet : Class =======
class Car{ // Car est le nom de ma classe
    constructor(height,color){ // Le constructeur est une méthode spéciale pour créer et initialiser un objet créé à partir d'une classe. 
        this.height = height; // this fait référence à l'instance de la classe qui prend les valeurs de height
        this.color = color; // this fait référence à l'instance de la classe qui prend les valeurs de color
    }
    getHeight(){ // getHeight est une méthode de la classe Car qui affiche la hauteur de la voiture
        console.log(this.height);
    }
    getColor(){ // getColor est une méthode de la classe Car qui affiche la couleur de la voiture
        console.log(this.color);
    }

}

let myCar2 = new Car("small","blue"); // A partir de la classe Car, je crée une instance myCar qui prend les valeurs de height et color
myCar2.getColor(); // Affiche: blue







class Document{ // je viens de créer une classe Document
    constructor(titre, nombreDePages, auteur){ 
        // Je  vais definir les propriétés de ma classe Document dans le constructeur
        this.titre = titre; // this fait référence à l'instance de la classe qui prend les valeurs de titre
        this.nombreDePages = nombreDePages; // this fait référence à l'instance de la classe qui prend les valeurs de nombreDePages
        this.auteur = auteur; // this fait référence à l'instance de la classe qui prend les valeurs de auteur
    }
    // Je vais définir les méthodes de ma classe Document
    Description(){
        console.log("Le titre du document est " , this.titre);
        console.log("L'auteur du document est " , this.auteur);
        console.log("Le nombre de pages du document est " , this.nombreDePages);

    }
}

let monDocument = new Document("Le Petit Prince", 96, "Antoine de Saint-Exupéry");  // A partir de la classe Document, je crée une instance monDocument qui prend les valeurs de titre, nombreDePages et auteur
monDocument.Description(); // Affiche: Le titre du document est Le Petit Prince, L'auteur du document est Antoine de Saint-Exupéry, Le nombre de pages du document est 96



    









/*crée une classe  getAuteur()=> Affiche l'getAuteur
*getTitre() => affiche le titre
*/

class Film{
    constructor(titre, auteur){
        this.titre = titre;
        this.auteur = auteur;
    }
    getAuteur(){
        console.log(this.auteur);
    }
    getTitre(){
        console.log(this.titre);
    }
}

let monFilm = new Film("Inception", "Christopher Nolan");
monFilm.getAuteur(); // Affiche: Christopher Nolan
monFilm.getTitre(); // Affiche: Inception