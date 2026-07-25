// let name = "abdelilah" ;
// let age = 22 ;

// if (age >= 18) {
//     console.log ("majeur") ;
// } 
// else {
//     console.log ("mineur");
// }

// function sayHello (name) {
//     return "bonjeur" + name ;
// }   
// console.log (sayHello("abdelilah") );



let note = [12,15,11,9];

for (let i = 0 ; i < note.length ; i++ ) {
    console.log (note([i]));
}


//variable 
let nom = "ali";
let age =22 ;
const pi = 3.14;

// conditions

if (age >= 18) {
    console.log ('majeur');
}
else {
    console.log ("Mineur");
}


//loops

for (let i = 1 ; i <= 5 ; i++) {
    console.log(i);
}

//function

function somme (a,b) {
    return a+b ;
}

console.log (somme(5,4));

// 2 jointure grouop by limite  
//tableau objet tbe9 3lih map foreach 
// abstracte heriter joj dyal function abstract 
//array sum foreach redius 
//interface class ibsract statique 
// double join 

//arrays
let note = [12,8,5,18];
console.log (note[0]); // 12
console.log (note.length); // 4

// objects 

let etudiant = {
    nom : "Ali",
    age: 20 ,
    note : 15
} ;
console.log (etudiant.nom);

//array of objects 
let etudiant = [
    { nom : "ali" , note : 15  } ,
     {nom : "abdi" , note : 12} ,
     {nom : "mohamed" , note : 5} 
] ;

for (let i = 0 ; i < etudiant.length ; i++ ) {
    console.log (etudiant[i].nom);
}

//variables → conditions → loops → functions → arrays → objects → array of objects

let produits = [
    {nom:"pc",prix : 5000 , quantite : 2},
    { nom: "Souris", prix: 100, quantite: 5 }
] ;




// classique / native
// for
// if / else
// function
// array[i] 

let notes = [12,15,8,17];
let somme = 0 ;

for (let i = 0 ; i < notes.length ; i++) {
    somme = somme + notes[i] ;
}
console.log(somme);


// prédéfinies 

push()
pop()
length
find()
filter()
map()
reduce()
includes()

let notes = [12,15,8,17];
let notesValides = notes.filter (note => note >= 10); //tereje3 li kber men 10
console.log (notesValides);


//Afficher les produits dont le prix est supérieur à 100

let produits = [
  { nom: "PC", prix: 5000 },
  { nom: "Souris", prix: 80 },
  { nom: "Clavier", prix: 150 }
];

for (let i = 0 ; i < produits.length ; i++) {
    if (produits[i].prix > 100) {
        console.log (produits[i]);
    }
}


let produits = [ { nom: "PC", prix: 5000 },
  { nom: "Souris", prix: 80 },
  { nom: "Clavier", prix: 150 } ] ;

  let produitsSup = produits








// exercice 1 

function sumArray (arr) {
    let somme = [2,4,6] ;

    for (i = 0 ; i < somme.length ; i++) {
          somme = somme + arr[i] ;
    }
    return sumArray ;
}

function sumArray (arr) { 
    return arr.reduce ((total,number) => {
        return arr ;
    })
}









// const fruits = [
//   {  name: "apple", color: "red", calories: 95 },
//   {  name: "orange", color: "orange", calories: 45 },
//   {  name: "banana", color: "yellow", calories: 105 },
//   {  name: "coconut", color: "white", calories: 159 },
//   {  name: "pineaple", color: "yellow", calories: 37 },
// ];

// fruits[0].name;
 
// fruits.push ({name : "grapges", color : "purpale" , calories : 62});  // push katzid element f array 
// console.log(fruits);

// console.log(fruits[0].name);
// console.log(fruits[4].name);
// console.log(fruits[0].calories);

//fruits.pop(); //chuf pop smo kadir w 3la machet kat7ayed element ster men array 

//fruits.splice(1,2); // kay7ayed ster element b t7did b index 0 hewa appl w 1 hewa orange w 2 hya banana 
//console.log(fruits);


//foreach   afficher name objet fruit l kul fruit ndiro function li katred nida2 foreach 
// fruits.forEach (fruit => console.log(fruit));  //afficher ga3 setora
//fruits.forEach (fruit => console.log(fruit.name)); //afficher gha name
//fruits.forEach (fruit => console.log(fruit.color)); 
//fruits.forEach (fruit => console.log(fruit.calories)); 


//// map

// const  fruitName = fruits.map(fruit => fruit.name);
// const fruitColor = fruits.map(fruit => fruit.color);
// console.log (fruitName);  //kaydir array yjib fiha gha smya 
// console.log (fruitColor);






// const fruitCalories = fruits.map (fruit => fruit.calories);
// console.log(fruitCalories);




/// filter()

//const yellowFruits = fruits.filter(fruit => fruit.color === "yellow" );
//console.log (yellowFruits);
// const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
// console.log (lowCalFruits);

// const highCalFruits = fruits.filter(fruit => fruit.calories > 100);
// console.log (highCalFruits);





///// reduce 

//const maxFruit = fruits.reduce((accumulator,element)) ;
//const maxFruit = fruits.reduce((max,fruit) => fruit.calories > max.calories ? fruit : max ) ;

//console.log(maxFruit);  // kanjibo ster li f array fih akber valuer dyal calories




// const minFruit = fruits.reduce((min,fruit)=>fruit.calories < min.calories ? fruit : min );

// console.log(minFruit);  
//  console.log(minFruit.calories); // reduce te9der trej3na gha valeur w7da 


//filter katbghi chi ra9em kbir wla sghir kadir condition
// let products = [
//   {  name: "product a",  price: 100 },
//   {  name: "product b",  price: 120 },
//   {  name: "product c",  price: 140 },
//   {  name: "product d",  price: 80 },
//   {  name: "product y",  price: 50 },
//   {  name: "product x",  price: 560 },
// ];

// let filterProduct = products.filter(prd => prd.price >150);

// console.log(filterProduct);


// map tjib gha smya wla price


// let mapProduct = products.map(prd=> prd.name);
// console.log(mapProduct);

//find

// let findProduct = products.find(prd => prd.price === 50 );
// console.log(findProduct);  // tjib array li fiha f price 50


// foreach

//let forProduct = products.forEach(prd=> console.log(prd.name));


//every pour cheaker element f array wach katwafe9 m3a wa7ed chart mo3ayan
// let everyProduct = products.every(prd => prd.price > 100 );
// console.log(everyProduct); 


// let everyProduct = products.every(prd => prd.price > 100 );
// console.log(everyProduct); 


// const announcements = [
//   { id: 1, title: "Phone lost", status: "active" },
//   { id: 2, title: "Bag found", status: "resolved" },
//   { id: 3, title: "Keys lost", status: "active" }
// ];

// for (let i = 0 ; i < announcements.length ; i++) {

//   console.log(announcements[i]);
// }


// for (let i = 0; i < announcements.length; i++) {
//   let announcement = announcements[i];

//   console.log(announcement.title);
// }

// if (announcement.status === "active") {
//   console.log("هذا الإعلان active");
// }

//حسب شحال من إعلان active

// let count = 0;

// for (let i = 0; i < announcements.length; i++) {
//   let announcement = announcements[i];

//   if (announcement.status === "active") {
//     count++;
//   }
// }

// console.log(count);













































//ex 1
// const announcements = [
//   { id: 1, title: "Phone lost", event_year: 2023, reports_count: 2 },
//   { id: 2, title: "Bag found", event_year: 2024, reports_count: 5 },
//   { id: 3, title: "Keys lost", event_year: 2025, reports_count: 1 },
//   { id: 4, title: "Watch found", event_year: 2026, reports_count: 4 },
//   { id: 5, title: "Card lost", event_year: 2022, reports_count: 3 },
// ];

// const avgAnnonc = announcements.filter(avg => avg.event_year >= 2024 );

// const total = avgAnnonc.reduce((sum,element)=> {
//   return sum + element.reports_count;
// },0);  
// const avg = total /avgAnnonc.length ;
// console.log(avg);


//ex 2

// const announcements = [
//   { id: 1, title: "Phone lost", status: "active", reports_count: 2 },
//   { id: 2, title: "Bag found", status: "resolved", reports_count: 1 },
//   { id: 3, title: "Keys lost", status: "active", reports_count: 4 },
//   { id: 4, title: "Watch found", status: "resolved", reports_count: 3 },
//   { id: 5, title: "Card lost", status: "active", reports_count: 1 },
// ];

// const sumAnn = announcements.filter(sum => sum.status === "active");
 
// const total = sumAnn.reduce((acc,element) => {  //acc total mo2a9at b7al sendo9 kanzido fih 9yam   w element hada hewa objet dyal daba li kankhedmo 3lih 
//   return acc + element.reports_count;  
// },0);  // 0 bdya dyal acc    acc = 0   element.report_count = 2    return 0+2 = 2  daba acc wla 2 ...
// 
// console.log(total);


//const sum = total + sumAnn.length ;




// const users = [
//   { id: 1, name: "Amine", role: "user", is_active: true },
//   { id: 2, name: "Sara", role: "admin", is_active: true },
//   { id: 3, name: "Yassine", role: "user", is_active: false },
//   { id: 4, name: "Hajar", role: "user", is_active: false },
// ];

// const activeUser = users.filter (item => item.is_active === true);
// const inactivUser = users.filter (item => item.is_active === false);
// const result = {
//   active : activeUser , 
//   inactive : inactivUser
// };
// console.log (result);


// const announcements = [
//   { id: 1, title: "Phone lost", messages_count: 3 },
//   { id: 2, title: "Bag found", messages_count: 0 },
//   { id: 3, title: "Keys lost", messages_count: 2 },
//   { id: 4, title: "Watch found", messages_count: 5 },
// ];

// const annonc = announcements.filter(item => item.messages_count >0);
// const sum = annonc.reduce((total,element) => {
//       return total + element.messages_count ;

// }, 0);  // 0 dyal item


// const result = {
//   total : sum ,
//   count : annonc.length
// } ;
// console.log(result);



// const announcements = [
//   { id: 1, user: "Amine", title: "Phone lost" },
//   { id: 2, user: "Sara", title: "Bag found" },
//   { id: 3, user: "Amine", title: "Keys lost" },
//   { id: 4, user: "Yassine", title: "Watch found" },
//   { id: 5, user: "Amine", title: "Card lost" },
//   { id: 6, user: "Sara", title: "Wallet found" },
// ];

// const annonc = announcements.reduce((total,element) => {
//   let user = element.user ;


//   if (total [user] === undefined) {
//     total [user] = 0 ;
//   }

//   total [user] = total [user] + 1 ;

//   return total ;
//   } , {} );
// console.log (annonc) ;



// const announcements = [
//   { id: 1, user: "Amine", title: "Phone lost" },
//   { id: 2, user: "Sara", title: "Bag found" },
//   { id: 3, user: "Amine", title: "Keys lost" },
//   { id: 4, user: "Yassine", title: "Watch found" },
//   { id: 5, user: "Amine", title: "Card lost" },
//   { id: 6, user: "Sara", title: "Wallet found" },
// ];

// const  result = {} ;

// announcements.forEach (item => {
//   let user = item.user ;

//   if (result[user] === undefined ) {
//     result [user] = 1 ;
//   } else {
//     result [user] ++ ;
//   }
// })
// console.log (result);


// const result = {} ;

// announcements.forEach (item => {
//   let user = item.user ;

//   if (result[user] === undefined) {
//     result [user] = 1 ;
//   } else {
//     result [user] ++ ;
//   }
// })
// console.log (result) ;

// const announcements = [
//   { id: 1, title: "Phone lost", reports_count: 2, seuil: 3 },
//   { id: 2, title: "Bag found", reports_count: 5, seuil: 3 },
//   { id: 3, title: "Keys lost", reports_count: 1, seuil: 2 },
//   { id: 4, title: "Watch found", reports_count: 4, seuil: 5 },
// ];


// const ann = announcements.filter(item => item.reports_count < item.seuil);

// const result = ann.map(item => item.reports_count + (item.reports_count * 0.2 ));

// console.log(result);



// const announcements = [
//   { id: 1, title: "Phone lost", location: "Nador" },
//   { id: 2, title: "Bag found", location: "Casablanca" },
//   { id: 3, title: "Keys lost", location: "Nador" },
//   { id: 4, title: "Watch found", location: "Rabat" },
//   { id: 5, title: "Card lost", location: "Nador" },
//   { id: 6, title: "Wallet found", location: "Casablanca" },
// ];

// let reslt = {} ;

// announcements.forEach (item => {
//   let key = item.location ;

//   if (reslt[key] === undefined ) {
//     reslt [key] = 1 ;
//   } else {
//     reslt [key] ++ ;
//   }

// })
// console.log (reslt);

// const messages = [
//   { id: 1, sender: "Amine", receiver: "Sara", announcement_id: 1 },
//   { id: 2, sender: "Sara", receiver: "Amine", announcement_id: 1 },
//   { id: 3, sender: "Amine", receiver: "Yassine", announcement_id: 2 },
//   { id: 4, sender: "Hajar", receiver: "Amine", announcement_id: 3 },
//   { id: 5, sender: "Amine", receiver: "Hajar", announcement_id: 3 },
// ];


// let result = {} ;

// messages.forEach (item => {
//   let key = item.sender ;

//   if (result[key] === undefined) {
//     result[key] = 1;

//   } else {
//     result [key] ++ ;
//   }
// })
// console.log (result) ;



// const reports = [
//   { id: 1, user: "Ahmed", status: "pending" },
//   { id: 2, user: "Sara", status: "reviewed" },
//   { id: 3, user: "Ahmed", status: "pending" },
//   { id: 4, user: "Ahmed", status: "reviewed" },
//   { id: 5, user: "Yassine", status: "pending" },
// ];

// const rep = reports.filter(item => item.user === "Ahmed" && item.status === "pending");


// console.log (rep.length);


// const announcements = [
//   { id: 1, title: "Phone lost", status: "resolved" },
//   { id: 2, title: "Bag found", status: "resolved" },
//   { id: 3, title: "Keys lost", status: "active" },
//   { id: 4, title: "Watch found", status: "active" },
// ];

// const ann = announcements.findIndex(item => item.status === "active");
// console.log(ann);


// const announcements = [
//   { id: 1, title: "Phone lost", event_year: 2023, reports_count: 2 },
//   { id: 2, title: "Bag found", event_year: 2024, reports_count: 5 },
//   { id: 3, title: "Keys lost", event_year: 2025, reports_count: 1 },
//   { id: 4, title: "Watch found", event_year: 2026, reports_count: 4 },
//   { id: 5, title: "Card lost", event_year: 2022, reports_count: 3 },
// ];


// const avrg = announcements.filter(item => item.event_year >= 2024);
// const total = avrg.reduce((acc,element)=> {
//   return acc + element.reports_count ;

  
// }, 0);

// const avg = total / avrg.length ;
// console.log(avg);








// const todayTransactions = [
//   { id: 1, startup: "s1", montant: 20000, status: "high" },
//   { id: 2, startup: "s1", montant: 13000, status: "low" },
//   { id: 3, startup: "s2", montant: 7500, status: "low" },
//   { id: 4, startup: "s3", montant: 37000, status: "high" },
//   { id: 5, startup: "s2", montant: 41000, status: "high" },
// ];
// function result(arr, status) {
//   let total = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].status === status) {
//       total += arr[i].montant;
//     }
//   }
//   return total;
// }
// console.log(result(todayTransactions, "high"));


