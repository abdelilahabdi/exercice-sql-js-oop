let scores =[1450,2100,1820,990]; // Résultat attendu : 2100

let max = scores [0] ;


for (let i = 0 ; i < scores.length ; i++) {
    let sco = scores[i] ;
    
    if (sco > max) {
        max = sco ;
    }
    
        
    
}
console.log (max) ;


///  1 exercice kherej name li active 

const users = [
  { id: 1, name: "Alice", isActive: true },
  { id: 2, name: "Bob", isActive: false },
  { id: 3, name: "Charlie", isActive: true }
];

let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i] ;
    
   if (user.isActive === true) {
       result.push(user.name) ;
   }
    
        
    
}
console.log (result) ;



// exercice 2  


const users = [
  { firstName: "John", lastName: "Doe", age: 22 },
  { firstName: "Jane", lastName: "Smith", age: 15 }
];


let result = [] ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users[i] ;
    
    
      result.push( {
          fullName : user.firstName + " " + user.lastName ,
          isAdult : user.age >= 18   //  15 >= 18 false
        
      }) ;
  
    
        
    
}
console.log (result) ;


// exercice 3



const fruits = ["apple", "banana", "apple", "orange", "banana"];

let result = {} ;

for (let i = 0 ; i < fruits.length ; i++) {
    let frui = fruits[i] ;
    let key = frui ;
    
      if (result[key] === undefined) {
          result[key] = 1 ;
          
      }else {
          result[key] ++ ;
      }
  
    

}
console.log (result) ;


// exercice 4

const students = [
  { name: "Sara", email: "sara@test.com" },
  { name: "Leo", email: "leo@test.com" },
  { name: "Mia", email: "mia@test.com" }
];


let result = [] ;

for (let i = 0 ; i < students.length ; i++) {
    let std = students[i] ;
   
    
      result.push(std.email) ;
  
    

}
console.log (result) ;



//exercice 5

const products = [
  { name: "Laptop", category: "Electronics" },
  { name: "Phone", category: "Electronics" },
  { name: "Table", category: "Furniture" }
];



let result = {} ;

for (let i = 0 ; i < products.length ; i++) {
    let pro = products[i] ;
   
   
   if (result[pro.category] === undefined) {
       
       result[pro.category] = [] ;
      
    } 
    
    result[pro.category].push(pro.name) ;
   }
    
      
  

console.log (result) ;


// exercice 6 

const products = [
  { id: 1, name: "Keyboard", price: 50 },
  { id: 2, name: "Mouse", price: 25 }
];



let result = {} ;

for (let i = 0 ; i < products.length ; i++) {
    let pro = products[i] ;
   
   
    
    result [pro.id] = pro ;
    
}
      
  

console.log (result) ;


// exercice 7 

const products = [
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 20 },
  { name: "Keyboard", price: 80 }
];




let result = [] ;

for (let i = 0 ; i < products.length ; i++) {
    let pro = products[i] ;
   
   
    if (pro.price > 50) {
        result.push(pro) ;
    }
   
    
}
      
  

console.log (result) ;



// exercice 8

const users = [
  { name: "Tom", age: 17 },
  { name: "Sara", age: 22 }
];



let result = [] ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users[i] ;
   
   
    result.push({
        name : user.name ,
        age : user.age ,
        isAdult : user.age >= 18 
    }) ;
   
    
}
      
  

console.log (result) ;


/// exercice 9 


const numbers = [1, 2, 2, 3, 4, 4, 5];


let result = [] ;

for (let i = 0 ; i < numbers.length ; i++) {
    let num = numbers[i] ;
    
   
   
   if ( result.includes(num) === false ) {
       result.push(num) ;
   };
    
    
   
    
}
      
  

console.log (result) ;


//exercice 10 

const cart = [
  { product: "Laptop", price: 1000, quantity: 1 },
  { product: "Mouse", price: 25, quantity: 2 }
];



let total = 0 ;

for (let i = 0 ; i < cart.length ; i++) {
    let car = cart[i] ;
    
   
   
   total = total + car.price ;
    
    
}
      
 
console.log (total) ;


//exercice 11

const users = [
  { name: "Sam", age: 30 },
  { name: "Alex", age: 20 },
  { name: "Mia", age: 25 }
];






for (let i = 0 ; i < users.length ; i++) {
    for (let j = 0  ; j < users.length ; j++)
    
    if (users [i].age < users [j].age ) {
    let temp = users [i] ;
    users [i] = users [j] ;
    users [j] = temp ;
    
   
    }
   
    
    
}
      
 
console.log (users) ;




//// or 




const users = [
  { name: "Sam", age: 30 },
  { name: "Alex", age: 20 },
  { name: "Mia", age: 25 }
];






for (let i = 0 ; i < users.length ; i++) {
    for (let j = i + 1  ; j < users.length ; j++)
    
    if (users [i].age > users [j].age ) {
    let temp = users [i] ;
    users [i] = users [j] ;
    users [j] = temp ;  
    
   
    }
   
    
    
}
      
 
console.log (users) ;

// exercice 12 


const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" }
];

const scores = [
  { id: 1, score: 90 },
  { id: 2, score: 75 }
];

let result = [];

for (let i = 0; i < users.length; i++) {
    let user = users[i];

    for (let j = 0; j < scores.length; j++) {
        let score = scores[j];

        if (user.id === score.id) {

            result.push({
                id: user.id,
                name: user.name,
                score: score.score
            });

        }
    }
}

console.log(result);


// exercice 13 


const students = [
  { name: "Eva", score: 85 },
  { name: "Leo", score: 92 },
  { name: "Mia", score: 78 }
];


let max = students [0];

for (let i = 0; i < students.length; i++) {
    let std = students[i];

 if (std.score > max.score ) {
     max = std ;
 }
}

console.log(max);


// exercice 14

const tags = ["html", "css", "javascript"];

let result = [];

for (let i = 0; i < tags.length; i++) {
    
    let tag = tags [i] ;
    result.push(tag.toUpperCase());
}

console.log(result);


// exercice 15

const numbers = [1, 2, 3, 4, 5, 6];

let odd = [] ;
let even = [] ;

for (let i = 0; i < numbers.length; i++) {
    
    let num = numbers [i] ;
    
    if (num % 2 === 0) {
        even.push(num) ;
    }
    else {
        odd.push(num) ;
    }
}

console.log( "odd : ", odd , "even : " , even) ;


// exercice 16 

const users = [
  { firstName: "John", lastName: "Doe" },
  { firstName: "Jane", lastName: "Smith" }
];

let result = [];

for (let i = 0; i < users.length; i++) {
    let user = users[i];

    result.push(
        user.firstName.toLowerCase() + "." + user.lastName.toLowerCase()
    );
}

console.log(result);


// exercice 17

const people = [
  { name: "Tom", age: 15 },
  { name: "Sara", age: 22 },
  { name: "Mike", age: 17 },
  { name: "Lina", age: 30 }
];


let adults = 0 ;
let minors = 0 ;


for (let i = 0; i < people.length; i++) {
    
    let peop = people [i] ;
    
    if (peop.age >= 18) {
        adults++ ;
    }
    else {
        minors ++ ;
    }
}

console.log( "minors : ", minors , "adults : " , adults) ;


// exercice 18

const arrays = [[1, 2], [3, 4], [5, 6]];


let result = [] ;


for (let i = 0; i < arrays.length; i++) {
    
    for (let j = 0; j < arrays[i].length; j++) {
    
    
    
    result.push(arrays[i][j]) ;
    }
}

console.log(result) ;


//exrcice 19


const products = [
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 25 }
];

let result = [];

for (let i = 0; i < products.length; i++) {

    let product = products[i];

    result.push(product.name + " - $" + product.price);

}

console.log(result);


// exercice 20 


const roles = {
    admin: "John",
    editor: "Sara",
    user: "Mike"
};

let result = {};

for (let key in roles) {

    result[roles[key]] = key;

}

console.log(result);


/// autre exercice 


const notes =[12,8,15,17,9];

let total = 0 ;
let count =  0 ;
let result = {} ;
let resultat ;



for(let i =0 ; i < notes.length ; i++) {
    let not = notes [i] ;
    
        total = total + not ;
        count ++ ;
}


let avg = total / count ;

if (avg >= 10) {
    resultat = "reussite" ;
} else {
    resultat = "echoer" ;
}
 result = {
    moyenne : avg ,
    resultat : resultat
};
console.log(result) ;

